param([int]$Port=8765,[switch]$Browser)
$ErrorActionPreference='Stop'
$root=Split-Path -Parent $PSScriptRoot
$game=Join-Path $root 'excel-enterprise-3d'
if (!(Get-Command python -ErrorAction SilentlyContinue)) {throw 'Install Python 3 and add to PATH.'}
if (!(Get-Command node -ErrorAction SilentlyContinue)) {throw 'Install Node.js LTS.'}
function Assert-Exit { if($LASTEXITCODE -ne 0){throw "Command failed: $LASTEXITCODE"} }
function Install-NpmAsset($Package,$Archive,$Member,$Target) {
 if(Test-Path $Target){return}
 $tmp=Join-Path ([System.IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
 New-Item -ItemType Directory -Path $tmp | Out-Null
 try {
  & npm.cmd pack $Package --silent --pack-destination $tmp; Assert-Exit
  & tar.exe -xzf (Join-Path $tmp $Archive) -C $tmp $Member; Assert-Exit
  Copy-Item (Join-Path $tmp $Member) $Target
 } finally {Remove-Item $tmp -Recurse -Force}
}
Install-NpmAsset 'three@0.160.1' 'three-0.160.1.tgz' 'package/build/three.module.js' (Join-Path $game 'three.module.js')
Install-NpmAsset 'peerjs@1.5.4' 'peerjs-1.5.4.tgz' 'package/dist/peerjs.min.js' (Join-Path $game 'peerjs.min.js')
$xlsx=Join-Path $game 'xlsx.full.min.js'
if(!(Test-Path $xlsx)){Invoke-WebRequest -UseBasicParsing 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js' -OutFile "$xlsx.part";Move-Item "$xlsx.part" $xlsx -Force}
& node (Join-Path $root 'tests/capstone-qa.mjs'); Assert-Exit
& node --check (Join-Path $root 'proyecto-empresa/project.mjs'); Assert-Exit
$url="http://127.0.0.1:$Port/"
# Never attach to an unknown server that occupies the port.
$listener=New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback,$Port)
try{$listener.Start()}catch{throw "Port $Port already in use. Choose -Port 8766."}finally{$listener.Stop()}
$p=Start-Process python -ArgumentList @('-m','http.server',"$Port",'--bind','127.0.0.1') -WorkingDirectory $root -PassThru -WindowStyle Minimized
try{
 $ok=$false
 for($i=0;$i -lt 30;$i++){
  if($p.HasExited){throw 'Local server terminated.'}
  try{if((Invoke-WebRequest -UseBasicParsing $url -TimeoutSec 2).StatusCode -eq 200){$ok=$true;break}}catch{}
  Start-Sleep -Milliseconds 300
 }
 if(!$ok){throw 'Local server did not respond.'}
 $edge=@("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe","$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe")|Where-Object {Test-Path $_}|Select-Object -First 1
 if(!$Browser -and $edge){Start-Process $edge -ArgumentList "--app=$url"}else{Start-Process $url}
 Write-Host "TI8 local: $url"
 Write-Host 'Press Enter to stop the local server.'
 [void](Read-Host)
}finally{if(!$p.HasExited){Stop-Process -Id $p.Id}}
