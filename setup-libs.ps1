
$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path

$Base = Join-Path $Root "vendor/three"

$Version = "0.170.0"

$CDN = "https://cdn.jsdelivr.net/npm/three@$Version"


$Files = @(

    @{
        Url = "$CDN/build/three.module.js"
        Path = "$Base/three.module.js"
    },

    @{
        Url = "$CDN/examples/jsm/controls/OrbitControls.js"
        Path = "$Base/addons/controls/OrbitControls.js"
    },

    @{
        Url = "$CDN/examples/jsm/loaders/GLTFLoader.js"
        Path = "$Base/addons/loaders/GLTFLoader.js"
    },

    @{
        Url = "$CDN/examples/jsm/utils/BufferGeometryUtils.js"
        Path = "$Base/addons/utils/BufferGeometryUtils.js"
    }

)


foreach ($File in $Files) {

    $Directory = Split-Path -Parent $File.Path

    New-Item `
        -ItemType Directory `
        -Force `
        -Path $Directory | Out-Null


    Write-Host ""
    Write-Host "Downloading: $($File.Url)" -ForegroundColor Cyan

    Invoke-WebRequest `
        -Uri $File.Url `
        -OutFile $File.Path

    Write-Host "Downloaded successfully!" -ForegroundColor Green

}


Write-Host ""
Write-Host "===================================="
Write-Host "THREE.JS INSTALLED SUCCESSFULLY"
Write-Host "YOUR PROJECT IS READY FOR OFFLINE USE"
Write-Host "====================================" -ForegroundColor Green
