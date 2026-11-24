Add-Type -AssemblyName System.Drawing

function New-PsyIcon([int]$size) {
  $bmp = New-Object System.Drawing.Bitmap $size, $size
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.Clear([System.Drawing.Color]::Transparent)

  $s = $size / 32.0
  $radius = 8 * $s
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $radius * 2
  $path.AddArc(0, 0, $d, $d, 180, 90)
  $path.AddArc($size - $d, 0, $d, $d, 270, 90)
  $path.AddArc($size - $d, $size - $d, $d, $d, 0, 90)
  $path.AddArc(0, $size - $d, $d, $d, 90, 90)
  $path.CloseFigure()

  $brush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 63, 91, 82))
  $g.FillPath($brush, $path)

  $stroke = [System.Drawing.Color]::FromArgb(255, 249, 246, 241)
  $width = [single]([Math]::Max(1.8, 2.3 * $s))
  $pen = New-Object System.Drawing.Pen($stroke, $width)
  $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round

  $g.DrawLine($pen, (16 * $s), (7.2 * $s), (16 * $s), (24.8 * $s))
  $g.DrawBezier(
    $pen,
    (16 * $s), (11.4 * $s),
    (13.2 * $s), (6.8 * $s),
    (8.4 * $s), (8.4 * $s),
    (7.2 * $s), (13.2 * $s)
  )
  $g.DrawBezier(
    $pen,
    (16 * $s), (11.4 * $s),
    (18.8 * $s), (6.8 * $s),
    (23.6 * $s), (8.4 * $s),
    (24.8 * $s), (13.2 * $s)
  )

  $pen.Dispose()
  $brush.Dispose()
  $path.Dispose()
  $g.Dispose()
  return $bmp
}

$root = Split-Path -Parent $PSScriptRoot
$png32Path = Join-Path $root 'public\favicon-32.png'
$png180Path = Join-Path $root 'public\icons\apple-touch-icon.png'
$icoPath = Join-Path $root 'public\favicon.ico'

$bmp32 = New-PsyIcon 32
$bmp180 = New-PsyIcon 180
$bmp32.Save($png32Path, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp180.Save($png180Path, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp32.Dispose()
$bmp180.Dispose()

$pngBytes = [System.IO.File]::ReadAllBytes($png32Path)
$fs = [System.IO.File]::Create($icoPath)
$bw = New-Object System.IO.BinaryWriter $fs
$bw.Write([UInt16]0)
$bw.Write([UInt16]1)
$bw.Write([UInt16]1)
$bw.Write([byte]32)
$bw.Write([byte]32)
$bw.Write([byte]0)
$bw.Write([byte]0)
$bw.Write([UInt16]1)
$bw.Write([UInt16]32)
$bw.Write([UInt32]$pngBytes.Length)
$bw.Write([UInt32]22)
$bw.Write($pngBytes)
$bw.Flush()
$bw.Dispose()
$fs.Dispose()

Write-Output "favicon generated"

