# Smooth your voice with compression and a limiter

When you whisper during a tense moment and then laugh loudly five seconds later, viewers constantly reach for their volume slider. A **compressor** evens out those jumps automatically, and a **limiter** acts as a safety ceiling so sudden shouts never clip. This lesson explains every knob in plain English and shows the exact order to stack your filters.

## Plain-English compressor controls

A **compressor** is an automatic volume fader. Whenever your voice gets louder than a trigger point, it turns the peak down smoothly. That keeps your quiet words audible over game audio or music while stopping loud bursts from blasting viewers' ears.

Here are the five main controls and beginner starting values for speech (community guidelines, not strict platform rules):

- **Threshold (dB):** The volume level where compression starts. Try **-18 dB to -20 dB** for normal speech.
- **Ratio:** How strongly the compressor reduces audio above the threshold. A **3:1** ratio means that if your voice goes 3 dB above the threshold, only 1 dB comes out.
- **Attack (ms):** How fast the compressor reacts when a loud sound hits. A fast **2 to 6 ms** catches sudden shouts and laughs.
- **Release (ms):** How fast the compressor lets go after your voice drops back down. **60 to 120 ms** sounds natural for speech.
- **Output / Make-Up Gain:** Turns the smoothed voice back up after peaks have been tamed.

You have a free compressor built into **OBS Studio** (`Compressor` filter), **Audacity** (`Effect -> Volume and Compression -> Compressor`), and **DaVinci Resolve Fairlight Free** (channel strip **Dynamics**).

## Add a limiter as your final safety net

A **limiter** is a brick-wall ceiling. It works like an ultra-fast, very high-ratio compressor that refuses to let audio cross your chosen maximum level.

Follow two vendor-backed rules for every limiter:

1. **Always place the Limiter last** in your filter chain. If you put EQ or compressor make-up gain after a limiter, they can push peaks back up to 0 dBFS and clip.
2. **Leave ceiling headroom below 0 dBFS:** Set the ceiling to **-1.0 dB to -2.0 dB** (or **-2 dB to -6 dB** in live OBS safety chains). That margin prevents **inter-sample peaks** and distortion when platforms encode your audio into AAC, MP3, or Opus.

![Before and after waveform showing compression at 3:1 ratio, make-up gain, and brick-wall limiter ceiling](media/compression-and-limiting.svg)

## Put your live filters in the right order

Filter order changes how your voice sounds because each filter feeds the next one. For example, if you compress before removing fan noise, the compressor will make the fan louder during pauses.

Use this widely recommended 6-step order for live voice chains in OBS Studio (community guideline):

1. **Noise Suppression:** Remove steady fan or AC hum first so later filters do not boost it.
2. **Noise Gate or Expander:** Quiet down clicks and pauses between sentences.
3. **EQ:** Cut low rumble (70 to 100 Hz) and boxy mud (150 to 300 Hz), then shape clarity.
4. **De-Esser (optional VST):** Place after EQ so any high-frequency EQ boost does not bring harsh S sounds back.
5. **Compressor:** Even out quiet phrases and loud laughs.
6. **Limiter:** Always last, locking a hard safety ceiling against clipping.

![Six-step live voice filter chain from Noise Suppression through Gate or Expander, EQ, De-Esser, Compressor, and Limiter](media/live-filter-chain.svg)

## Common mistakes

- **Skipping hardware gain staging because you have a limiter:** A software limiter cannot fix audio that already clipped inside your microphone or audio interface preamp. Fix hardware gain first.
- **Setting Threshold too low:** If the compressor is always working hard even when you speak softly, your voice sounds flat and tired, and background room noise swells up between words.
- **Putting the Limiter above the Compressor:** Make-up gain from the compressor will push straight past your ceiling. Keep the Limiter at the very bottom.
- **Setting the Limiter ceiling at 0.0 dB:** Lossy streaming and video codecs can still clip right at 0.0 dB. Stay at **-1.0 to -2.0 dB** or lower.

## Try it

Build and test the full 6-step voice chain in OBS Studio (or test Compressor + Limiter in Audacity or Fairlight Free).

1. Open your Microphone filter list and arrange your filters in order: Noise Suppression, Expander (or Gate), EQ, optional De-Esser, Compressor, and Limiter at the bottom.
2. On the **Compressor**, start with Threshold **-18 dB**, Ratio **3:1**, Attack **4 ms**, Release **80 ms**, and Output Gain **0 dB** (raise slightly only if normal speech looks quiet).
3. On the **Limiter**, set Threshold/Ceiling to **-2.0 dB** (or **-1.0 dB** for edited voiceover).
4. Record a 20-second clip with a quiet sentence, a normal sentence, and a loud laugh.
5. Watch the meter and listen back on headphones: normal speech should feel steady and easy to hear, and the loud laugh should never hit 0 dBFS.

Complete the checklist under **Try it** below, then mark this lesson done.
