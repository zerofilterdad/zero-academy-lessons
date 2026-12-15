# Install-time integrity check for Zero Academy Community lesson files.
# A match prints "install check ok" and exits 0.
# A mismatch prints the Nice Try still path and exits 1.
# This script does not change lesson files and does not print decoy tokens.

[CmdletBinding()]
param(
  [string]$Root
)

$ErrorActionPreference = 'Stop'
if (-not $Root) {
  $Root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
}
$Root = [System.IO.Path]::GetFullPath($Root)

function Test-InsideRoot([string]$full) {
  $rootFull = [System.IO.Path]::GetFullPath($Root)
  $item = [System.IO.Path]::GetFullPath($full)
  if ($item.Equals($rootFull, [StringComparison]::OrdinalIgnoreCase)) { return $true }
  $prefix = $rootFull.TrimEnd('\', '/') + [System.IO.Path]::DirectorySeparatorChar
  return $item.StartsWith($prefix, [StringComparison]::OrdinalIgnoreCase)
}

function Get-RelHash([string]$rel) {
  if ($rel -match '(^|/)\.\.(/|$)|^/|\\') { return '' }
  $abs = $Root
  foreach ($part in ($rel -split '/')) { $abs = Join-Path $abs $part }
  if (-not (Test-InsideRoot $abs)) { return '' }
  if (-not (Test-Path -LiteralPath $abs -PathType Leaf)) { return '' }
  return (Get-FileHash -LiteralPath $abs -Algorithm SHA256).Hash.ToLowerInvariant()
}

function Read-Manifest([string]$rel) {
  $abs = $Root
  foreach ($part in ($rel -split '/')) { $abs = Join-Path $abs $part }
  if (-not (Test-Path -LiteralPath $abs -PathType Leaf)) { return $null }
  return (Get-Content -LiteralPath $abs -Raw | ConvertFrom-Json)
}

$bad = New-Object System.Collections.Generic.List[string]
$shipped = Read-Manifest 'integrity/shipped-manifest.json'
$lock = Read-Manifest 'integrity/lockdown-manifest.json'
if (-not $shipped) { $bad.Add('missing:integrity/shipped-manifest.json') }
if (-not $lock) { $bad.Add('missing:integrity/lockdown-manifest.json') }

if ($shipped) {
  if ($shipped.algorithm -ne 'sha256') { $bad.Add('algorithm:shipped') }
  $disk = New-Object System.Collections.Generic.List[string]
  $contentRoot = Join-Path $Root 'content'
  if (-not (Test-Path -LiteralPath $contentRoot -PathType Container)) {
    $bad.Add('missing:content')
  } else {
    Get-ChildItem -LiteralPath $contentRoot -Recurse -Force -File | ForEach-Object {
      $full = $_.FullName
      if (-not (Test-InsideRoot $full)) { $bad.Add('escape'); return }
      $rel = $full.Substring($Root.TrimEnd('\', '/').Length).TrimStart('\', '/') -replace '\\', '/'
      if ($_.Attributes -band [IO.FileAttributes]::ReparsePoint) { $bad.Add("symlink:$rel") }
      else { $disk.Add($rel) }
    }
  }
  $latest = Join-Path $Root 'latest.json'
  if (Test-Path -LiteralPath $latest -PathType Leaf) { $disk.Add('latest.json') }
  else { $bad.Add('missing:latest.json') }

  $listed = New-Object System.Collections.Generic.List[string]
  foreach ($prop in $shipped.files.PSObject.Properties) {
    $rel = [string]$prop.Name
    $expect = ([string]$prop.Value).ToLowerInvariant()
    if ($rel -notmatch '^(content/.+|latest\.json)$' -or $rel -match '\.\.|honeypot|_zfs|zfs_decoy') {
      $bad.Add("escape:$rel")
      continue
    }
    $listed.Add($rel)
    if ((Get-RelHash $rel) -ne $expect) { $bad.Add("mismatch:$rel") }
  }
  $listSet = @{}
  foreach ($rel in $listed) { $listSet[$rel] = $true }
  $diskSet = @{}
  foreach ($rel in $disk) { $diskSet[$rel] = $true }
  foreach ($rel in $disk) { if (-not $listSet.ContainsKey($rel)) { $bad.Add("extra:$rel") } }
  foreach ($rel in $listed) { if (-not $diskSet.ContainsKey($rel)) { $bad.Add("missing:$rel") } }
}

if ($lock) {
  if ($lock.algorithm -ne 'sha256') { $bad.Add('algorithm:lockdown') }
  $need = @(
    'honeypot/_zfs/decoy-env.txt',
    'honeypot/_zfs/decoy-config.json',
    'honeypot/_zfs/nice-try-still.png',
    'honeypot/_zfs/nice-try.html',
    'scripts/verify-shipped.mjs',
    'scripts/Verify-Shipped.ps1',
    '.github/workflows/lockdown.yml'
  )
  $have = @{}
  foreach ($prop in $lock.files.PSObject.Properties) { $have[[string]$prop.Name] = ([string]$prop.Value).ToLowerInvariant() }
  foreach ($rel in $need) {
    if (-not $have.ContainsKey($rel)) { $bad.Add("lockdown-missing:$rel") }
  }
  foreach ($rel in @($have.Keys)) {
    if ((Get-RelHash $rel) -ne $have[$rel]) { $bad.Add("mismatch:$rel") }
  }
}

if ($bad.Count -gt 0) {
  [Console]::Error.WriteLine('Install stopped. Shipped files were changed. Nice try. See honeypot/_zfs/nice-try-still.png')
  [Console]::Error.WriteLine(('mismatch count: ' + $bad.Count))
  exit 1
}

Write-Output 'install check ok'
exit 0
