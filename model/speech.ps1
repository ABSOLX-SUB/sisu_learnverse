# Windows desktop speech synthesis with timestamped visemes for the local demo.
param([string]$Encoder='ffmpeg')
$ErrorActionPreference='Stop'
Set-Location (Split-Path -Parent $PSScriptRoot)
. (Join-Path $PSScriptRoot 'voice.ps1')
$jobs=@'
import {teachers} from './src/faculty.js';
import {courses} from './src/subjects.js';
const jobs=teachers.map(t=>['intro'+t.id,t.voice,'Hi, I am '+t.name.split(' ')[0]+'. '+t.intro]);
for(const s of courses.filter(c=>c.syllabus==='local'))for(let v=0;v<2;v++)for(const kind of ['question','explain']){
 const text=s[kind].replace('y = 9 − (x − 3)²','y equals nine minus the square of x minus three').replaceAll('18 g','18 grams').replaceAll('54 g','54 grams').replaceAll('km/h','kilometres per hour').replaceAll('km ','kilometres ').replaceAll('°',' degrees');
 jobs.push([s.id+v+kind,v,text]);
}
console.log(JSON.stringify(jobs))
'@
[Console]::OutputEncoding=[System.Text.UTF8Encoding]::new($false)
$OutputEncoding=[Console]::OutputEncoding
$items=($jobs | node --input-type=module -) | ConvertFrom-Json
$tmp=Join-Path $env:TEMP ('sisu-'+[guid]::NewGuid()+'.wav')
$clips=@{}
foreach ($row in $items) {
 $path='assets/voice-'+$row[0]+'.mp3'
 $marks=[TutorSpeech]::Render($row[2],$tmp,$row[1])
 if (!$marks.Length) {throw 'Missing visemes'}
 & $Encoder -loglevel error -y -i $tmp -ar 22050 -b:a 48k ('public/'+$path)
 if ($LASTEXITCODE -ne 0) {throw 'Encoding failed'}
 $clips[$row[0]]=@{src=$path; marks=$marks}
}
Remove-Item -LiteralPath $tmp
$clips|ConvertTo-Json -Depth 7 -Compress|Set-Content -Encoding ASCII src/voices.json
