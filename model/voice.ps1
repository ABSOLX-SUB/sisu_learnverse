Add-Type -AssemblyName System.Speech
Add-Type -ReferencedAssemblies System.Speech -TypeDefinition @'
using System;
using System.Speech.Synthesis;
using System.Collections.Generic;
public class TutorSpeech {
 public static int[][] Render(string text, string path, int voice) {
  var events=new List<int[]>();
  using(var engine=new SpeechSynthesizer()) {
   engine.SelectVoice(voice==0?"Microsoft David Desktop":"Microsoft Zira Desktop");
   engine.Rate=-1;
   engine.VisemeReached+=(s,e)=> events.Add(new int[]{(int)e.AudioPosition.TotalMilliseconds,e.Viseme});
   // Match System.Speech's 16 kHz timestamp clock before encoding.
   engine.SetOutputToWaveFile(path, new System.Speech.AudioFormat.SpeechAudioFormatInfo(
    16000, System.Speech.AudioFormat.AudioBitsPerSample.Sixteen, System.Speech.AudioFormat.AudioChannel.Mono));
   engine.Speak(text);
  }
  return events.ToArray();
 }
}
'@
