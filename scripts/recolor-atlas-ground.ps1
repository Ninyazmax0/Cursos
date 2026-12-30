param(
  [string]$Entrada = 'C:\Users\steve\Documents\verdadera-academia\assets\neurohuerto\src\assets\world-atlas.png',
  [string]$Salida  = 'C:\Users\steve\Documents\verdadera-academia\assets\img\curso\game\world-atlas-piedra.png',
  [double]$FilaSuelo = 157
)

Add-Type -AssemblyName System.Drawing

$dir = Split-Path -Parent $Salida
if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }

$src = New-Object System.Drawing.Bitmap($Entrada)
$bmp = New-Object System.Drawing.Bitmap($src.Width, $src.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$gfx = [System.Drawing.Graphics]::FromImage($bmp)
$gfx.DrawImage($src, 0, 0)
$gfx.Dispose()

$rec = New-Object System.Drawing.Rectangle(0, 0, $src.Width, $src.Height)
$data = $bmp.LockBits($rec, [System.Drawing.Imaging.ImageLockMode]::ReadWrite, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$bytes = New-Object byte[] ($data.Stride * $data.Height)
[System.Runtime.InteropServices.Marshal]::Copy($data.Scan0, $bytes, 0, $bytes.Length)

$cambiados = 0
$alto = [int]$FilaSuelo
for ($y = 0; $y -lt $alto; $y++) {
  for ($x = 0; $x -lt $src.Width; $x++) {
    $i = $y * $data.Stride + $x * 4
    $a = $bytes[$i + 3]
    if ($a -lt 8) { continue }
    $r = $bytes[$i + 2] / 255.0
    $g = $bytes[$i + 1] / 255.0
    $b = $bytes[$i] / 255.0
    $max = [Math]::Max($r, [Math]::Max($g, $b))
    $min = [Math]::Min($r, [Math]::Min($g, $b))
    $delta = $max - $min
    if ($delta -lt 0.001) { continue }
    $sat = $delta / $max
    if ($sat -lt 0.14) { continue }
    if ($max -eq $r) { $hue = 60 * (((($g - $b) / $delta) % 6 + 6) % 6) }
    elseif ($max -eq $g) { $hue = 60 * ((($b - $r) / $delta) + 2) }
    else { $hue = 60 * ((($r - $g) / $delta) + 4) }
    if ($hue -lt 70 -or $hue -gt 175) { continue }

    $light = ($max + $min) / 2
    $s2 = [Math]::Min(0.22, $sat * 0.35)
    $l2 = [Math]::Max(0.16, [Math]::Min(0.46, $light * 0.62))
    $hue2 = 218

    $c = (1 - [Math]::Abs((2 * $l2) - 1)) * $s2
    $xx = $c * (1 - [Math]::Abs((($hue2 / 60) % 2) - 1))
    $m = $l2 - $c / 2
    switch ([Math]::Floor($hue2 / 60)) {
      3 { $rr = 0; $gg = $xx; $bb = $c }
      4 { $rr = $xx; $gg = 0; $bb = $c }
      default { $rr = $xx; $gg = 0; $bb = $c }
    }
    $bytes[$i + 2] = [Math]::Round(($rr + $m) * 255)
    $bytes[$i + 1] = [Math]::Round(($gg + $m) * 255)
    $bytes[$i] = [Math]::Round(($bb + $m) * 255)
    $cambiados++
  }
}

[System.Runtime.InteropServices.Marshal]::Copy($bytes, 0, $data.Scan0, $bytes.Length)
$bmp.UnlockBits($data)
$bmp.Save($Salida, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
$src.Dispose()

Write-Output ("piedra aplicada a {0} px -> {1}" -f $cambiados, $Salida)
