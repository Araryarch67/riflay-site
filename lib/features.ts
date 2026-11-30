/**
 * Every feature, as the Features table in Riflay's README lists it. "Where" uses the README's words:
 * "Computers" means Windows, macOS and Linux; "All" means every app.
 */
export type Feature = { name: string; what: string; where: string };
export type Area = {
  id: string;
  name: string;
  icon: string;
  features: Feature[];
};

export const AREAS: Area[] = [
  {
    id: "library",
    name: "Library",
    icon: "library_music",
    features: [
      {
        name: "Local files and YouTube Music together",
        what: "One library and one playlist for both; no account needed, sign in only to sync.",
        where: "All",
      },
      {
        name: "Formats",
        what: "FLAC, ALAC, WavPack, APE, MP3, Ogg, Opus, WAV, AIFF, DSD (DSF / DSDIFF), SACD ISO and cue sheets.",
        where: "All",
      },
      {
        name: "Local File Explorer & Auto-Scan",
        what: "Browse device music by folder with breadcrumbs, add folders, or auto-scan every permitted music directory in one tap.",
        where: "All",
      },
      {
        name: "Folder watching",
        what: "Songs added to or removed from your music folders show up on their own.",
        where: "All",
      },
      {
        name: "Smart playlists & builder",
        what: "Most played, Recently added, Recently played, Lossless and custom rule-based smart playlists.",
        where: "All",
      },
      {
        name: "Lossless check",
        what: "Inspects spectral frequency cutoffs to spot fake or upsampled FLAC files.",
        where: "Native apps",
      },
      {
        name: "ReplayGain scanner",
        what: "Measures and writes track/album loudness tags across your local library.",
        where: "Native apps",
      },
      {
        name: "Batch lyrics downloader",
        what: "Fetches synced .lrc sidecar files for your library in one batch.",
        where: "Native apps",
      },
      {
        name: "Duplicate finder",
        what: "Finds the same song in more than one file and keeps the best copy.",
        where: "All",
      },
      {
        name: "Tag editor",
        what: "Edits title, artist, album and cover; only the fields you change are written.",
        where: "All",
      },
      {
        name: "Import playlists",
        what: "From Spotify, Apple Music, Deezer, TIDAL or NetEase Cloud Music.",
        where: "All",
      },
      {
        name: "Spotify import",
        what: "Brings your playlists, Liked Songs and albums over.",
        where: "All",
      },
    ],
  },
  {
    id: "streaming",
    name: "Streaming",
    icon: "graphic_eq",
    features: [
      {
        name: "YouTube Music",
        what: "Search, home, radio, likes and your library, with Sign in with Google.",
        where: "All",
      },
      {
        name: "SoundCloud",
        what: "Search songs, artists and playlists; related tracks for autoplay. Off until you turn it on.",
        where: "All",
      },
      {
        name: "Monochrome",
        what: "Optional FLAC music search, downloads, track and collection links, and public playlist imports.",
        where: "All · downloads on native apps",
      },
      {
        name: "Smart merge",
        what: "Keeps YouTube Music's details and plays a matching lossless file or Monochrome stream; YouTube when there is none.",
        where: "Native apps",
      },
      {
        name: "Local title matching",
        what: "Recognizes bilingual titles such as きゃぴ Kyapi and Kyapi, formatting differences and small typos, with artist, duration and recording checks.",
        where: "Native apps",
      },
      {
        name: "Network proxy",
        what: "Optional HTTP proxy for app HTTP requests and yt-dlp, with domain bypass rules. Local devices stay direct; server cooldowns still apply.",
        where: "Native apps",
      },
      {
        name: "Source verification",
        what: "Opens a provider's verification page when needed and retries the waiting downloads after a successful grant. Session expiry is controlled by the provider.",
        where: "Native apps",
      },
      {
        name: "SpotiFLAC extensions",
        what: "Install .sflx extensions; each provider becomes a Search filter with its own settings and downloads.",
        where: "Native apps",
      },
      {
        name: "Spotify library & playback",
        what: "Sign in to Spotify to see your Liked Songs and playlists right inside Your Library and play them directly across every platform.",
        where: "All",
      },
      {
        name: "Music videos",
        what: "Watch a song's video in step with it, or use it as the Now Playing background.",
        where: "All",
      },
      {
        name: "Video timing",
        what: "Move the music video earlier or later in half-second steps. Timing is saved for each audio source and video.",
        where: "Native apps",
      },
      {
        name: "Video cache",
        what: "Keeps fetched video chunks on disk for seeking and replay, with a 384 MiB limit and automatic cleanup.",
        where: "Native apps",
      },
      {
        name: "Lyrics-based video sync",
        what: "Matches a local recording's timed lyrics to the YouTube song when enough lines agree, preserving the music video's intro.",
        where: "Native apps · matching timed lyrics required",
      },
      {
        name: "OpenSubsonic & Navidrome",
        what: "Connect your own Subsonic-compatible music server to stream and browse your collection anywhere.",
        where: "All",
      },
      {
        name: "Jellyfin",
        what: "Stream your self-hosted Jellyfin music library right alongside local files and YouTube Music.",
        where: "All",
      },
      {
        name: "Internet radio",
        what: "Browse and play live internet radio stations from around the world.",
        where: "All",
      },
      {
        name: "Spotify Canvas",
        what: "The looping video Spotify shows with a song, in Video mode.",
        where: "All",
      },
    ],
  },
  {
    id: "downloads",
    name: "Downloads",
    icon: "download",
    features: [
      {
        name: "Download songs",
        what: "Choose the format, quality and folder.",
        where: "All",
      },
      {
        name: "Download source",
        what: "Download a YouTube Music song from another source: pick the provider, then the matching recording.",
        where: "Native apps",
      },
      {
        name: "Download with MV",
        what: "Keeps the song's music video beside it, to watch offline.",
        where: "All",
      },
    ],
  },
  {
    id: "hifi",
    name: "Hi-fi output",
    icon: "speaker",
    features: [
      {
        name: "Bit-perfect mode",
        what: "Sends the file to the DAC untouched, no mixing or resampling.",
        where: "Computers · Android 14+ with a USB DAC",
      },
      {
        name: "Exclusive mode",
        what: "Takes over the device so the system mixer can't resample.",
        where: "Windows, macOS",
      },
      {
        name: "ASIO",
        what: "Low-latency output to pro audio interfaces.",
        where: "Windows",
      },
      {
        name: "Native DSD (DoP)",
        what: "DSD goes to your DAC as it is.",
        where: "Computers · Android 14+ with a USB DAC",
      },
      {
        name: "USB DAC / Direct USB",
        what: "Plays to a USB DAC directly, on any phone.",
        where: "Android",
      },
      {
        name: "Signal path",
        what: "Shows every stage from the file to the speaker.",
        where: "All",
      },
    ],
  },
  {
    id: "sound",
    name: "Sound effects",
    icon: "equalizer",
    features: [
      {
        name: "Audio Lab",
        what: "All-in-one visual DSP studio combining parametric EQ, AutoEQ, crossfeed and room correction.",
        where: "All",
      },
      {
        name: "Device audio profiles",
        what: "Automatically switches EQ and DSP presets whenever you plug in or connect a specific headphone or DAC.",
        where: "Native apps",
      },
      {
        name: "Equalizer",
        what: "Bands and presets of your own.",
        where: "All",
      },
      {
        name: "AutoEQ",
        what: "Sets the equalizer for your headphones or IEM from their measurement.",
        where: "All",
      },
      {
        name: "Volume leveling",
        what: "Keeps songs at the same loudness.",
        where: "All",
      },
      {
        name: "Virtual speakers (HRTF)",
        what: "Speakers in a room on headphones, up to a 7.1 room.",
        where: "All",
      },
      {
        name: "Crossfeed",
        what: "Makes headphones sound more like speakers.",
        where: "All",
      },
      {
        name: "Room correction",
        what: "Loads an impulse response, for example from REW.",
        where: "All",
      },
      {
        name: "Audio plugins",
        what: "VST, LV2 and CLAP plugins through Carla.",
        where: "Computers",
      },
      {
        name: "Mono audio, Skip silence",
        what: "Both channels in one; silent intros, outros and gaps cut short.",
        where: "All",
      },
    ],
  },
  {
    id: "playback",
    name: "Playback",
    icon: "play_circle",
    features: [
      {
        name: "Autoplay, gapless, crossfade",
        what: "Keeps the music going, with or without gaps.",
        where: "All",
      },
      {
        name: "Sleep timer",
        what: "The music fades out, then stops.",
        where: "All",
      },
      {
        name: "Riflay Connect",
        what: "Control playback remotely or turn another desktop/phone into a synced receiver.",
        where: "All",
      },
      {
        name: "Karaoke & Vocal Remover",
        what: "Real-time stem separation to lower or mute vocals while you sing along.",
        where: "Native apps",
      },
      {
        name: "A-B loop",
        what: "Mark any section of a track to loop seamlessly for practice or study.",
        where: "All",
      },
      {
        name: "Music alarm",
        what: "Wake up gently to your favorite song or playlist with gradual fade-in.",
        where: "Android",
      },
      {
        name: "Car Mode & Android Auto",
        what: "Large distraction-free driving controls plus full Android Auto head-unit integration.",
        where: "Android",
      },
      {
        name: "Casting",
        what: "To TVs, speakers and receivers with DLNA or AirPlay.",
        where: "Computers, phones",
      },
      {
        name: "Listen together, Tebak Lagu & Blend",
        what: "Listen in sync over Wi-Fi or the internet with room chat, multiplayer Tebak Lagu (1s › 10s › 30s › Full), Taste Match compatibility score, and 1-tap Blend playlists.",
        where: "All",
      },
      {
        name: "Discovery Swipe & Music Gacha",
        what: "Swipe through chorus previews Tinder-style to build playlists, or roll the dice on a 20-space Gacha board with automatic follow-up playback.",
        where: "All",
      },
      {
        name: "Smart Queue Sort & Custom Song Tags",
        what: "Sort upcoming queues by energy ramp-up, wind-down, duration or artist, and tag songs with #coding, #gym or #hujan to filter into instant queues.",
        where: "All",
      },
      {
        name: "Music Calendar & Blind ABX Test",
        what: "GitHub-style listening heatmap to replay any past day, plus an audiophile Blind ABX test (lossless vs MP3/AAC/Opus) with exact p-value statistics.",
        where: "All",
      },
    ],
  },
  {
    id: "lyrics",
    name: "Lyrics",
    icon: "lyrics",
    features: [
      {
        name: "Synced lyrics",
        what: "Follow every word, from LRCLIB, Better Lyrics, Kugou, NetEase, Musixmatch, QQ, Megalobiz, Genius and lyrics.ovh.",
        where: "All",
      },
      {
        name: "Pronunciation and translation",
        what: "Read along in lyrics you can't read.",
        where: "All",
      },
      {
        name: "Your own lyrics",
        what: "Use an .lrc file or the song's embedded lyrics, or edit them.",
        where: "All",
      },
      {
        name: "Floating & Lock Screen lyrics",
        what: "Keep synced lyrics floating over other apps or displayed cleanly over the lock screen.",
        where: "Android",
      },
      {
        name: "Live Chords, Chord Sheet & Metronome",
        what: "Auto-detected chords over synced lyrics for local and streamed songs, full-screen auto-scroll Chord Sheet with live transpose/capo, Guitar & Piano diagrams, and a tap-tempo BPM metronome.",
        where: "All",
      },
      {
        name: "Lyrics Vocab Flashcards",
        what: "Tap any word in synced lyrics to translate on the spot and save it to your interactive flip-card vocabulary deck.",
        where: "All",
      },
      {
        name: "Lyric cards & Poster Studio",
        what: "Share lyric cards or craft music posters with on-device subject cutout, zoom mode and accurate layer depth.",
        where: "All",
      },
    ],
  },
  {
    id: "nowplaying",
    name: "Now Playing",
    icon: "tune",
    features: [
      {
        name: "Build your own player",
        what: "Pick the cover, top, buttons, progress bar, controls and bottom row one by one.",
        where: "All",
      },
      {
        name: "Presets",
        what: "Classic, Stacked, Liquid Stacked, Kawaii and Liquid Kawaii.",
        where: "All",
      },
      {
        name: "Liquid glass",
        what: "Glass controls, and a glass tab bar on phones that shrinks as you scroll.",
        where: "All",
      },
      {
        name: "Visualizer",
        what: "Bars, dots, line, mirror, orbit, peaks, petals, pulse, twin waves and wave.",
        where: "All",
      },
      {
        name: "Backgrounds",
        what: "Plain colour, blurred cover, the music video, or black.",
        where: "All",
      },
      {
        name: "Full screen",
        what: "A full-screen player with lyrics.",
        where: "All",
      },
    ],
  },
  {
    id: "look",
    name: "Look & feel",
    icon: "palette",
    features: [
      {
        name: "Themes",
        what: "Dynamic (from the song's cover), Monochrome, Catppuccin, Everforest, Everblush, Nord, Gruvbox, Tokyo Night, Dracula, Rosé Pine, Custom and Matugen; dark, light or the system's.",
        where: "All",
      },
      {
        name: "Material 3 pages",
        what: "Search, Settings and the extension pages follow Material 3, in your theme's colours.",
        where: "All",
      },
      {
        name: "Layout & App Icons",
        what: "9 phone bottom bar styles with fluid drag-scrubbing, desktop bar styles, corners, density, and a visual preview picker for 8 launcher icons.",
        where: "All",
      },
      {
        name: "Language and text",
        what: "English, Indonesian and Japanese; text size and any font on your device.",
        where: "All",
      },
    ],
  },
  {
    id: "stats",
    name: "Stats",
    icon: "insights",
    features: [
      {
        name: "Listening stats",
        what: "Top songs, artists and albums, kept on your device.",
        where: "All",
      },
      {
        name: "Riflay Wrap",
        what: "Your month in music, ready to share.",
        where: "All",
      },
      {
        name: "Last.fm and ListenBrainz",
        what: "Adds the songs you play to your profile there, even offline.",
        where: "All",
      },
      {
        name: "Discord",
        what: "Shows what you play on your Discord profile.",
        where: "Computers",
      },
    ],
  },
  {
    id: "device",
    name: "Your device",
    icon: "devices",
    features: [
      {
        name: "Performance modes",
        what: "Lightweight, Balanced and Heavy.",
        where: "All",
      },
      {
        name: "Media controls",
        what: "Notification, Control Center and MPRIS.",
        where: "All",
      },
      {
        name: "Mini player and island",
        what: "A small window on top, or an island at the top of the screen, floating or docked.",
        where: "Computers",
      },
      {
        name: "Tray icon",
        what: "Close to the tray and control Riflay from its menu.",
        where: "Computers",
      },
      {
        name: "Backup and restore",
        what: "Your settings, playlists and history in one file.",
        where: "All",
      },
      {
        name: "Settings search",
        what: "Find any setting by name, with a live preview that stays in view while you change it.",
        where: "All",
      },
      {
        name: "Riflay CLI & TUI",
        what: "Control the player from a terminal or AI agent (JSON output), or browse and play in the fast Rust TUI.",
        where: "Computers",
      },
      {
        name: "Riflay Web",
        what: "YouTube Music in a browser, through its own proxy.",
        where: "Web",
      },
    ],
  },
];

export const FEATURE_COUNT = AREAS.reduce((n, a) => n + a.features.length, 0);
