# Mix voice, game audio, music, and sound effects

Even a crystal-clear microphone gets buried if explosions, Discord chat, or background music fight for the same space. Mixing is simply deciding what should sit in front and giving every other sound its own lane. This lesson covers multi-track splitting, volume hierarchy, free auto-ducking, and sound effect layering.

## Split your sources onto separate tracks first

Never dump every desktop sound into one undivided track if you plan to edit later or balance live.

1. In **OBS Studio** on Windows, add native **Application Audio Capture** sources to separate **Game**, **Discord / Voice Chat**, **Music**, and **Alerts** onto their own mixer channels.
2. Open `Edit -> Advanced Audio Properties`.
3. Assign separate **Audio Tracks (1 to 6)** for multi-track MKV or MP4 recording (for example, Track 1 for full stream mix, Track 2 for Mic only, Track 3 for Game only, Track 4 for Discord, Track 5 for Music).

When tracks are split, you can mute an awkward music clip or turn down a loud explosion in editing without touching your voice.

## Follow a clear volume hierarchy

These peak-meter numbers are starting-point **community guidelines** for OBS Studio, not official platform specs. Always check your balance with a 2-minute test recording on both headphones and phone speakers.

- **Voice (Microphone):** Primary focus. Average speech around **-18 dB to -12 dB**, peaks up to **-6 dB**, hard-limited at **-1 to -2 dB**.
- **Game Audio:** Roughly **6 to 10 dB quieter** than voice (typically **-20 dB to -15 dB** peaks) so explosions and in-game dialogue do not drown out your commentary.
- **Voice Chat (Discord) and Alerts:** Roughly **-20 dB to -25 dB** so teammates and alerts stay audible without startling viewers.
- **Background Music (BGM):** Deep background texture at **-25 dB to -30 dB** (or even lower under narration).

![Audio mixing hierarchy showing Voice, Game Audio, Discord and Alerts, and Background Music levels plus sidechain ducking](media/mix-hierarchy-meters.svg)

## Set up free auto-ducking (sidechain compression)

**Sidechain compression (auto-ducking)** lowers your music or game audio by a few dB only while you are speaking, then smoothly brings it back up when you pause.

**In OBS Studio (free, built-in):**

1. Add a **Compressor** filter to the **Game** or **Music** source (do **not** put it on your Microphone).
2. Set **Sidechain/Ducking Source** to your **Microphone**.
3. Start with a gentle **Ratio** (**2:1 to 4:1**), moderate **Threshold** (**-25 dB to -30 dB**), fast **Attack** (**10 to 20 ms**), and smooth **Release** (**300 to 500 ms**) so the music breathes smoothly instead of pumping abruptly.

**In DaVinci Resolve Fairlight (free, built-in):**

1. On your **Voice** track channel strip **Dynamics**, turn on **Send** under Sidechain.
2. On your **Music** track channel strip **Dynamics**, enable the **Compressor** and turn on **Listen** (sidechain receive).
3. Adjust Threshold, Ratio, Attack, and Release so the music ducks cleanly whenever narration plays.

## Layer sound effects and check licenses

Strong sound effects rarely come from a single raw file (community guideline). Try the **three-layer principle**:

1. **Transient / Impact:** The crisp click or hit that grabs attention.
2. **Body / Weight:** The mid- and low-frequency punch that gives it size.
3. **Tail / Texture:** A whoosh, air, or subtle decay that blends it into the scene.

If a sound effect clashes with your narration, use **frequency carving**: apply a gentle EQ dip in the **1 to 4 kHz** vocal clarity range on the SFX bus instead of simply turning the whole sound effect way down.

Before publishing any music or SFX, check the **license terms**. Know the difference between **CC0 (Public Domain)**, **CC-BY (attribution required)**, and **personal-use-only** assets. The **YouTube Audio Library** (inside YouTube Studio) and **CC0-filtered Freesound** assets are common $0 starting points.

## Common mistakes

- **Mixing only on bass-heavy headphones:** A mix that sounds balanced on big headphones can sound muddy or too quiet on phone speakers. Always test on both.
- **Putting the ducking compressor on the mic:** That ducks your own voice instead of the music. Always attach the sidechain compressor to the track you want turned down.
- **Skipping license checks on free sound packs:** "Free to download" does not always mean free for commercial videos or livestreams. Verify CC0 or license rules before uploading.

## Try it

Build a balanced test mix in OBS Studio or DaVinci Resolve Fairlight Free.

1. Split your Microphone and at least one other source (Game Audio or Background Music) onto separate tracks.
2. Set your Voice average near **-18 to -12 dB**, Game near **-20 to -15 dB**, and Music near **-25 to -30 dB**.
3. Add sidechain auto-ducking to your Music or Game track triggered by your Microphone (2:1 to 4:1 ratio, 10 to 20 ms attack, 300 to 500 ms release).
4. Record a 2-minute test clip with normal talking, quiet pauses, and gameplay or music.
5. Listen back on headphones and on phone speakers to confirm your voice stays clear and the ducking feels smooth.

Complete the checklist under **Try it** below, then mark this lesson done.
