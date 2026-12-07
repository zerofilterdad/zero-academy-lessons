# Shape your voice with EQ, noise suppression, gates, and de-essing

Once your mic placement and room are solid, free software filters clean up leftover hum, keyboard clicks, muddy lows, and sharp S sounds. You do not need paid plugins to sound clear. This lesson explains EQ, noise suppression, gates, expanders, and de-essing in plain English across OBS Studio, Audacity, and DaVinci Resolve Fairlight Free.

## Plain-English EQ: shape tone by frequency

An **equalizer (EQ)** is a volume control split by pitch (frequency). It lets you turn down muddy bass or harsh highs without changing the volume of your entire voice.

Use this vocal frequency map as a starting point (community guideline, not a strict rule):

- **70 to 100 Hz (High-Pass Filter / Low Cut):** Cuts low rumble from air conditioners, desk bumps, and footsteps where speech carries no useful clarity.
- **150 to 300 Hz (Warmth and Mud):** Cutting **2 to 3 dB** here cleans up boxy or muddy room buildup.
- **2 to 5 kHz (Presence and Clarity):** A gentle boost of **+1 to +2 dB** helps speech stand out. Boosting too much causes ear fatigue.
- **5 to 8 kHz (Sibilance):** The zone where sharp S, Sh, and T sounds live.

![Vocal EQ frequency map from 20 Hz to 16 kHz highlighting rumble cut, mud cut, presence boost, and sibilance](media/vocal-eq-map.svg)

Where to find free EQ in your tools:

1. **OBS Studio:** Add the built-in **3-Band Equalizer** (Low, Mid, High) for quick adjustments, or load free VST2 plugins like **ReaEQ** (from ReaPlugs) or **TDR Nova** for full control.
2. **Audacity:** Open `Effect -> EQ and Filters -> Filter Curve EQ`, plus `High-Pass Filter`.
3. **DaVinci Resolve Fairlight (Free):** Open the built-in 6-band parametric **Track EQ** on any channel strip in the Mixer.

## Noise suppression vs. noise gate vs. expander

These three cleanup filters solve different problems. Picking the right one prevents choppy or robotic audio.

- **Noise Suppression:** Works continuously to remove steady background noise (PC fans, AC hum) even while you are speaking. In OBS Studio, the built-in **Noise Suppression** filter gives you **RNNoise** (higher quality, slightly more CPU) and **Speex** (lower CPU). Pushing suppression too hard makes voices sound metallic or cuts quiet syllables.
- **Noise Gate:** Acts like an automatic mute switch. When your voice drops below the **Close Threshold**, the mic mutes completely. When you speak louder than the **Open Threshold**, it opens again. Gates are best for blocking sudden noises like keyboard and mouse clicks between sentences, but tight settings can sound choppy.
- **Expander:** A smoother, gentler cousin of the Noise Gate. Instead of slamming the mic shut to total silence, it turns quiet background noise down gradually by a set **Ratio** (such as **2:1** or **3:1**). This keeps natural breaths and sentence endings intact.

![Comparison of Noise Suppression, Noise Gate hard mute, and Expander smooth reduction](media/gate-vs-expander.svg)

## Tame harsh S sounds with a free de-esser

**Sibilance** is the piercing hiss on S, Sh, and T sounds, usually sitting between **5 and 8 kHz**. A **de-esser** watches only that narrow high-frequency band and ducks it down for a split second when an S spikes, leaving the rest of your voice bright and natural.

Free ways to de-ess in each tool:

1. **OBS Studio:** OBS does not have a built-in de-esser. Add the **VST 2.x Plug-in** filter and load a free VST2 plugin such as **TDR Nova** (set one narrow dynamic band at 5 to 8 kHz) or **ReaPlugs ReaComp** (set its detector high-pass and low-pass filters to focus on 5 to 10 kHz).
2. **Audacity:** Supports modern **VST3** real-time effects such as free **TDR Nova** or **Techivation T-De-Esser 2**, plus community Nyquist de-esser scripts.
3. **DaVinci Resolve Fairlight (Free):** Insert `Fairlight FX -> De-Esser`, which is fully included in the Free edition. Choose Speech mode, use the Listen toggle to locate the sharp S frequency, and adjust Tolerance or Threshold until the hiss softens.

## Common mistakes

- **Making huge EQ boosts instead of small cuts:** Cutting 2 to 3 dB of mud at 150 to 300 Hz usually sounds cleaner than boosting highs by +8 dB.
- **Using a Noise Gate to fix loud PC fans:** A gate only hides fan noise when you stop talking, so the fan jumps back in every time you speak. Use gentle **Noise Suppression** first for steady hum.
- **Over-de-essing until you sound like you have a lisp:** Only reduce the sharp 5 to 8 kHz spike enough to feel comfortable on headphones.
- **Adjusting filters without listening to a recording:** Always record a 20-second sample and listen back on headphones to catch metallic artifacts or clipped word endings.

## Try it

Build and test a basic cleanup setup in OBS Studio, Audacity, or DaVinci Resolve Fairlight Free.

1. Record or monitor a 20-second voice test that includes a pause (with room noise and keyboard typing) and a sentence with several S sounds, such as "Six simple settings sound smooth."
2. Turn on a **High-Pass Filter** around **70 to 100 Hz** to remove low rumble.
3. If your voice sounds boxy, cut **2 to 3 dB** in the **150 to 300 Hz** area.
4. Add gentle **Noise Suppression** (RNNoise in OBS) for steady fan noise, then test an **Expander** at **2:1** or **3:1** for pauses between sentences.
5. Listen on headphones. If your S sounds pierce your ears, test a free de-esser (Fairlight FX De-Esser, TDR Nova, or Techivation T-De-Esser 2) until the S sounds smooth without dulling your voice.

Complete the checklist under **Try it** below, then mark this lesson done.
