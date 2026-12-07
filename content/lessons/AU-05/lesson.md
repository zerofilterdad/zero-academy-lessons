# Record and clean up voiceovers in free tools

Recorded voiceovers give you full control over cleanup, pacing, and loudness before anyone hears them. You can get clean, broadcast-ready results using 100% free software. This lesson walks you through recording prep and two complete free cleanup workflows: **Audacity** and **DaVinci Resolve Fairlight Free**.

## Prep your recording before clicking Record

Two small habits before you read your script save huge headaches during editing (official spec and vendor guidance):

1. **Record in WAV (uncompressed PCM) at 48 kHz, 24-bit:** Using **48 kHz** matches standard video and YouTube audio sample rates so you avoid conversion glitches later. Uncompressed WAV keeps every detail intact while you edit.
2. **Capture 5 to 10 seconds of silent room tone:** Press Record, stay completely still and quiet for 5 to 10 seconds, then start speaking. You need this clean sample of room noise to train Noise Reduction tools and patch awkward edits naturally.

![Six-step free voiceover cleanup workflow showing Room Tone, Noise Reduction, EQ, De-Esser, Compressor, Loudness Normalization, and Limiter](media/voiceover-cleanup-workflow.svg)

## Free Workflow A: Clean up voiceover in Audacity

Audacity is free, local, and lightweight. Follow these six steps in order:

1. **Noise Reduction:** Highlight **2 to 5 seconds** of pure room tone at the start of your track. Open `Effect -> Noise Removal and Repair -> Noise Reduction` and click **Get Noise Profile**. Next, press `Ctrl+A` to select the whole track, reopen **Noise Reduction**, and apply it gently. Heavy reduction creates watery, metallic artifacts.
2. **EQ Cleanup:** Open `Effect -> EQ and Filters -> High-Pass Filter` around **80 Hz** to remove low rumble. Use `Filter Curve EQ` to gently trim muddy low-mids if needed.
3. **De-Esser (optional):** If your S sounds feel sharp, load a free **VST3** real-time effect like **TDR Nova** or **Techivation T-De-Esser 2** in Audacity's real-time effects rack.
4. **Compression:** Open `Effect -> Volume and Compression -> Compressor` to smooth out loud and quiet phrases.
5. **Loudness Normalization:** Open `Effect -> Volume and Compression -> Loudness Normalization`. Choose **Perceived Loudness** and set your target LUFS (for example, **-16 LUFS** for podcasts or **-14 LUFS** for YouTube). Keep **Normalize stereo channels independently** unchecked for voice.
6. **Final Limiter:** Open `Effect -> Volume and Compression -> Limiter` and set the ceiling to **-1.0 dB** (or **-1.5 dB**) so peaks never clip during MP3 or AAC export.

## Free Workflow B: Clean up voiceover in DaVinci Resolve Fairlight (Free)

If you already edit video in DaVinci Resolve Free, you can clean your voiceover right on the **Fairlight** page without leaving the app:

1. **Track EQ (Free):** Open the channel strip **EQ** on your voice track, enable the High-Pass Filter around **80 Hz**, and cut boxy low-mids if needed.
2. **Manual Noise Reduction (Free):** Insert `Fairlight FX -> Noise Reduction` and use **Manual / Learn** mode on your silent room-tone section.
3. **De-Esser (Free):** Insert `Fairlight FX -> De-Esser` (fully included in the Free edition) if S sounds are harsh.
4. **Dynamics (Free):** Open the channel strip **Dynamics** to enable a gentle **Expander/Gate** and **Compressor**. Put a **Limiter** on the **Main** bus.
5. **Loudness Verification (Free):** Watch Fairlight's built-in **Loudness Meter** (included in Free) to verify Integrated LUFS and True Peak before exporting on the **Deliver** page, which also supports audio loudness normalization on export.

**Free vs. Paid boundary:** DaVinci Resolve's one-knob AI **Voice Isolation** (powered by DaVinci Neural Engine) is **DaVinci Resolve Studio ONLY** (paid). On the Free edition, it is locked or watermarked. Stick to **Fairlight FX Noise Reduction (Manual / Learn)** on the Free tier.

## Common mistakes

- **Recording directly to MP3 instead of WAV:** Editing compressed MP3 files loses quality every time you re-save. Record and edit in 48 kHz, 24-bit WAV, then export your delivery format at the very end.
- **Skipping the room-tone sample:** Trying to grab a noise profile from a tiny gap between breaths often captures part of your voice and makes Noise Reduction sound robotic.
- **Running Loudness Normalization after the Limiter:** Normalization can push peaks back past -1.0 dB if you run it last. Always run your **Limiter** after Loudness Normalization in Audacity (or verify True Peak on the Fairlight Loudness Meter).

## Try it

Record and polish a 30-second voiceover in either **Audacity** or **DaVinci Resolve Fairlight Free**.

1. Set your recording format to **48 kHz, 24-bit WAV**.
2. Press Record, stay silent for **5 to 10 seconds** (room tone), and then read three short paragraphs at a steady pace.
3. Run the 6-step cleanup chain: Noise Reduction (using your room tone), ~80 Hz High-Pass Filter, optional free De-Esser, Compression, Loudness Normalization (-16 LUFS or -14 LUFS), and a final Limiter at **-1.0 to -1.5 dB**.
4. Export your finished file and compare it against your raw recording on headphones.

Complete the checklist under **Try it** below, then mark this lesson done.
