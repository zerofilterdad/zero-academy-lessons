# Clean up audio in DaVinci Resolve Fairlight

Viewers will forgive average camera quality, but they click away fast when audio is too quiet, harsh, or drowned out by music. Resolve's **Fairlight** page gives you free mixing tools to fix voice levels, tame background noise, and duck music under speech. This lesson shows a practical free-version workflow.

## Normalize your voice clips first

Start by bringing your spoken clips into a consistent loudness range before adding effects. Menu wording can shift between Resolve versions, so if a label differs in your build, check the Help menu or official manual.

1. Select your voice clips on the **Edit** or **Fairlight** page.
2. Open `Clip > Normalize Audio Levels` (or right-click the clips and choose **Normalize Audio Levels**).
3. Choose **Sample Peak** at about **-3 dBFS** for a quick, safe level, or pick the loudness mode targeting **-14 LUFS** if your build offers it.
4. Play back the clips and watch the meters. Never let the meter hit red (0 dB), which causes **clipping** distortion.

## Understand the -14 LUFS guideline

You will hear creators talk about **-14 LUFS** everywhere. It is important to know what it actually is.

![Loudness meter scale showing -24 LUFS as too quiet, -14 LUFS as the YouTube-friendly creator guideline, -9 LUFS as squashed, and a -1 dBTP true peak ceiling](media/loudness-lufs-scale.svg)

- **Guideline, not an official YouTube rule:** YouTube's official upload encoding page says nothing about LUFS loudness. The -14 LUFS target is a widely used **creator convention**, not a published YouTube spec.
- **Why creators aim near -14 LUFS:** Creator guides note that YouTube turns down videos that are louder than about -14 LUFS, while it does not boost quieter videos. Aiming near **-14 LUFS integrated** with a **true peak of -1 dBTP or lower** keeps your video consistent and clean.
- **Set your meter:** Open `Project Settings > Fairlight` to check your target loudness level, then open the **Loudness** meter on the Fairlight page and play a representative spoken section to read the integrated value.

## Clean voice with free Fairlight tools (no Voice Isolation needed)

DaVinci Resolve's AI **Voice Isolation** and dialogue separation tools are confirmed **Studio-only**. In the free version, use Fairlight's built-in **EQ** and **Dynamics** instead.

1. Switch to the **Fairlight** page and open the **Mixer** on the right.
2. Double-click the **EQ** box on your voice track to gently trim low-end desk rumble or harsh room resonance.
3. Double-click the **Dynamics** box on the same track.
4. Turn on the **Compressor** to gently tame loud shouts and even out quiet words.
5. Turn on the **Expander** (or Gate) to lower quiet room hum during the pauses between sentences. Keep it gentle so the start of words does not cut off.

## Balance and duck background music

Your voice should always be the loudest, clearest element in the mix.

- Place dialogue on its own track (such as A1) and royalty-free background music on a separate track (such as A2).
- Pull the music fader down so the music bed sits roughly **-20 to -30 dB** underneath your voice.
- **Music ducking** automatically lowers the music whenever you speak. In Fairlight, this is done with **sidechain compression** on the music track keyed (triggered) from the dialogue track. Exact sidechain controls vary slightly by Resolve build, so check the Help menu or official manual if the Send/Listen buttons look different in your version.

## Try it

Mix a short spoken test so you can see and hear the loudness meter working.

1. Record 1 minute of natural speech on your mic and drop it onto a Resolve timeline.
2. Select the clip and run `Clip > Normalize Audio Levels`.
3. Open the **Fairlight** page, turn on the **Loudness** meter, and play a 20-second spoken section.
4. Adjust your track or main bus fader until the integrated reading sits near **-14 LUFS** and peaks stay at or below **-1 dBTP**.
5. Add a gentle **Compressor** and **Expander** in Fairlight Dynamics, then listen on headphones to confirm the voice sounds clean and smooth.

## Common mistakes

- **Ignoring red meters:** Once audio clips above 0 dB, distortion is baked into the export. Keep peaks at or below -1 dBTP.
- **Hunting for Voice Isolation in Free:** Voice Isolation is Studio-only. Rely on good mic placement plus Fairlight's free EQ and Expander.
- **Mixing music too loud:** If viewers have to strain to hear your words over the beat, pull the music down further.
- **Treating -14 LUFS as a strict law:** It is a practical creator guideline. Use your ears and your meter together.
