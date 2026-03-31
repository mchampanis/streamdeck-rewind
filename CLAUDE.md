# streamdeck-rewind

Stream Deck plugin for controlling the [rewind](https://github.com/mchampanis/rewind) rolling audio buffer daemon.

## Architecture

TypeScript Stream Deck plugin (Node.js runtime) that communicates with rewind via its CLI (`rewind.exe <command>`). The CLI connects to the daemon's named pipe (`\\.\pipe\rewind`) and returns JSON responses.

```
src/
  plugin.ts              Entry point, action registration
  rewind-client.ts       Wrapper around child_process exec of rewind.exe
  actions/
    clip.ts              Capture last N seconds from ring buffer
    clip-voice.ts        VAD-trimmed capture
    play-stop.ts         Play/stop toggle
    save.ts              Save active clip as WAV
    effect.ts            Apply yassify preset to active clip
```

## Rewind IPC Commands Used

| Command | Purpose |
|---------|---------|
| `rewind status` | Poll daemon state (clip active, playing, buffer health) |
| `rewind clip <duration>` | Snapshot last N seconds |
| `rewind clip voice <duration>` | VAD-trimmed snapshot |
| `rewind play` | Play active clip |
| `rewind stop` | Stop playback |
| `rewind save` | Save active clip as WAV |
| `rewind yassify <preset>` | Apply effect preset |

## Build

```
npm install
npm run build           # Build plugin to .sdPlugin/bin/
npm run watch           # Build + watch for changes
```

## Dependencies

- `@elgato/streamdeck` -- Stream Deck SDK
- `@elgato/cli` -- dev tooling (scaffolding, packaging)
