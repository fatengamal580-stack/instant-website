<#
 Creates one private deal page: d/<slug>.html  ->  https://<site>/d/<slug>
 Each deal is a separate static file with an unguessable slug. Nothing links to it and no list of deals exists on the site.
 Usage:
   .\tools\new-deal.ps1 -Client "Acme Corp" -Sections "co,trust" -Programs "2,3" -Lang ar -Message "Hello team"
 Sections: uni, co, b2b, stu, trust.  Programs: numbers 1-18 (see /tracks).
#>
param(
  [Parameter(Mandatory)][string]$Client,
  [string]$Sections = "",
  [string]$Programs = "",
  [ValidateSet("en","ar")][string]$Lang = "en",
  [string]$Message = ""
)
$secList = @($Sections -split "[,; ]+" | Where-Object { $_ })
$progList = @($Programs -split "[,; ]+" | Where-Object { $_ } | ForEach-Object { [int]$_ })
$valid = "uni","co","b2b","stu","trust"
foreach ($s in $secList) { if ($valid -notcontains $s) { throw "Unknown section '$s'. Use: $($valid -join ', ')" } }
foreach ($p in $progList) { if ($p -lt 1 -or $p -gt 18) { throw "Program $p out of range (1-18)" } }
if (-not $secList -and -not $progList) { throw "Pick at least one section or program." }

$root = Split-Path $PSScriptRoot -Parent
$tpl = Get-Content (Join-Path $PSScriptRoot "deal-template.html") -Raw -Encoding UTF8
$rng = [Security.Cryptography.RandomNumberGenerator]::Create()
$bytes = New-Object byte[] 12; $rng.GetBytes($bytes)
$rand = (($bytes | ForEach-Object { "abcdefghijklmnopqrstuvwxyz0123456789"[$_ % 36] }) -join "")
$name = ($Client.ToLower() -replace "[^a-z0-9]+", "-").Trim("-"); if ($name.Length -gt 20) { $name = $name.Substring(0,20).Trim("-") }
$slug = if ($name) { "$name-$rand" } else { $rand }

$cfg = [ordered]@{ c = $Client; m = $Message; s = ($secList -join ","); p = ($progList -join ",") } | ConvertTo-Json -Compress
$data = [uri]::EscapeDataString($cfg)
$html = $tpl.Replace("{{DATA}}", $data).Replace("{{LANG}}", $Lang).Replace("{{TITLE}}", "A proposal from INSTANT")
$dir = Join-Path $root "d"; New-Item -ItemType Directory -Force $dir | Out-Null
$file = Join-Path $dir "$slug.html"
[IO.File]::WriteAllText($file, $html, (New-Object Text.UTF8Encoding($false)))
Write-Host "Created d/$slug.html"
Write-Host "Link: /d/$slug   (full: https://instant-website-wheat.vercel.app/d/$slug)"
