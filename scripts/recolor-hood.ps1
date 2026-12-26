param(
  [string]$Entrada = 'C:\Users\steve\Documents\verdadera-academia\assets\neurohuerto\src\assets\explorer-walk.png',
  [string]$Salida  = 'C:\Users\steve\Documents\verdadera-academia\assets\img\curso\game\explorer-walk-rojo.png',
  [double]$HueMin = 128,
  [double]$HueMax = 198,
  [double]$HueDestino = 347,
  [double]$SMin = 0.16
)

Add-Type -AssemblyName System.Drawing

$dir = Split-Path -Parent $Salida
if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }

$src = New-Object System.Drawing.Bitmap($Entrada)
$bmp = New-Object System.Drawing.Bitmap($src.Width, $src.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$rec = New-Object System.Drawing.Rectangle(0, 0, $src.Width, $src.Height)
$gfx = [System.Drawing.Graphics]::FromImage($bmp)
$gfx.DrawImage($src, 0, 0)
$gfx.Dispose()

$data = $bmp.LockBits($rec, [System.Drawing.Imaging.ImageLockMode]::ReadWrite, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$bytes = New-Object byte[] ($data.Stride * $data.Height)
[System.Runtime.InteropServices.Marshal]::Copy($data.Scan0, $bytes, 0, $bytes.Length)

$cambiados = 0
for ($i = 0; $i -lt $bytes.Length; $i += 4) {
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
  if ($sat -lt $SMin) { continue }
  if ($max -eq $r) { $hue = 60 * (((($g - $b) / $delta) % 6 + 6) % 6) }
  elseif ($max -eq $g) { $hue = 60 * ((($b - $r) / $delta) + 2) }
  else { $hue = 60 * ((($r - $g) / $delta) + 4) }
  if ($hue -lt $HueMin -or $hue -gt $HueMax) { continue }

  $light = ($max + $min) / 2
  $hue2 = $HueDestino
  $s2 = [Math]::Min(1.0, $sat * 1.05)
  $l2 = [Math]::Min(0.92, $light * 0.96)

  $c = (1 - [Math]::Abs((2 * $l2) - 1)) * $s2
  $x = $c * (1 - [Math]::Abs((($hue2 / 60) % 2) - 1))
  $m = $l2 - $c / 2
  switch ([Math]::Floor($hue2 / 60)) {
    0 { $rr = $c; $gg = $x; $bb = 0 }
    1 { $rr = $x; $gg = $c; $bb = 0 }
    2 { $rr = 0; $gg = $c; $bb = $x }
    3 { $rr = 0; $gg = $x; $bb = $c }
    4 { $rr = $x; $gg = 0; $bb = $c }
    default { $rr = $c; $gg = 0; $bb = $x }
  }
  $bytes[$i + 2] = [Math]::Round(($rr + $m) * 255)
  $bytes[$i + 1] = [Math]::Round(($gg + $m) * 255)
  $bytes[$i] = [Math]::Round(($bb + $m) * 255)
  $cambiados++
}

[System.Runtime.InteropServices.Marshal]::Copy($bytes, 0, $data.Scan0, $bytes.Length)
$bmp.UnlockBits($data)
$bmp.Save($Salida, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
$src.Dispose()

Write-Output ("recoloreados: {0} -> {1}" -f $cambiados, $Salida)
