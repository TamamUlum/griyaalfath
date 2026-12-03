Add-Type -AssemblyName System.IO.Compression.FileSystem

function Extract-DocxText ($path, $outPath) {
    $zip = [System.IO.Compression.ZipFile]::OpenRead($path)
    $entry = $zip.Entries | Where-Object { $_.FullName -eq 'word/document.xml' }
    $stream = $entry.Open()
    $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::UTF8)
    $xml = $reader.ReadToEnd()
    $reader.Close()
    $stream.Close()
    $zip.Dispose()

    # Convert w:p to newline and strip XML tags
    $xml = $xml -replace '<w:p[ >]', "`n"
    $text = $xml -replace '<[^>]+>', ''
    $text = [System.Net.WebUtility]::HtmlDecode($text)
    Set-Content -Path $outPath -Value $text -Encoding UTF8
    Write-Host "Extracted $path to $outPath ($($text.Length) chars)"
}

Extract-DocxText "D:\Downloads\Alfath Plafon PVC Solo\Griya Alfath\Struktur Website Griya Alfath_Struktur_Website_Griya_Alfath_Master.docx" "scripts/struktur_master.txt"
Extract-DocxText "D:\Downloads\Alfath Plafon PVC Solo\Griya Alfath\Strategi Keyword Gurita Griya Alfath_Strategi_Keyword_Gurita_Griya_Alfath.docx" "scripts/strategi_keyword.txt"
Extract-DocxText "D:\Downloads\Alfath Plafon PVC Solo\Griya Alfath\Master Strategic Playbook - Griya Alfath Group (Enterprise Edition)_Master_Strategic_Playbook_Griya_Alfath_Enterprise.docx" "scripts/master_playbook.txt"
