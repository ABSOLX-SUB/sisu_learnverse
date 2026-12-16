$ErrorActionPreference='Stop'
. (Join-Path $PSScriptRoot 'voice.ps1')
$data=[Text.Encoding]::UTF8.GetString([Convert]::FromBase64String([Console]::ReadLine())) | ConvertFrom-Json
$tmp=Join-Path $env:TEMP ('sisu-'+[guid]::NewGuid()+'.wav')
try {
 $marks=[TutorSpeech]::Render($data.text,$tmp,$data.voice)
 $src="data:audio/wav;base64,"+[Convert]::ToBase64String([IO.File]::ReadAllBytes($tmp))
 [Console]::WriteLine((@{marks=$marks; src=$src} | ConvertTo-Json -Depth 5 -Compress))
} finally {
 if (Test-Path -LiteralPath $tmp) { Remove-Item -LiteralPath $tmp }
}
