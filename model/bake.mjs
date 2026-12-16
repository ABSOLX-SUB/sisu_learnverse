import { speechTrack, articulation, acting } from '../src/performance.js';
import clips from '../src/voices.json' with { type: 'json' };
console.log(
  JSON.stringify(
    Array.from({ length: 10 }, (_, id) => {
      const track = speechTrack(clips['intro' + id].marks);
      return Array.from({ length: Math.ceil(track.at(-1).at * 0.03) + 80 }, (_, frame) => {
        const ms = ((frame - 6) * 1000) / 30;
        return acting(frame / 30, id, articulation(track, ms), ms > 0 && ms < track.at(-1).at);
      });
    }),
  ),
);
