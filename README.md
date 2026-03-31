# streamdeck-rewind

Stream Deck plugin for [rewind](https://github.com/mchampanis/rewind), a rolling audio buffer daemon for Windows.

Capture, remix, and replay audio clips directly from your Stream Deck.

## Actions

- **Clip** -- capture the last N seconds of audio (configurable duration)
- **Clip Voice** -- VAD-trimmed capture (silence removed)
- **Play/Stop** -- toggle playback of the active clip
- **Save** -- save the active clip as a WAV file
- **Effect** -- apply a yassify preset to the active clip (configurable preset name)

## Requirements

- Windows 10/11
- Stream Deck 6.9+
- [rewind](https://github.com/mchampanis/rewind) daemon running
- `rewind.exe` on PATH or at `%LOCALAPPDATA%\rewind\rewind.exe`

## Install

Download the latest `.streamDeckPlugin` from [Releases](https://github.com/mchampanis/streamdeck-rewind/releases) and double-click to install.

## Development

```bash
npm install
npm run build
```

## License

MIT
