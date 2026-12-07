# Choose a microphone, place it right, and set gain

Good audio starts before you touch a single software filter. If you pick the right microphone type, aim it away from room noise, and set your gain cleanly, your voice will sound clear in any free app. This lesson walks you through mic types, polar patterns, distance, pop filters, and gain staging.

## Dynamic vs. condenser microphones

Most creator microphones fall into two groups: **dynamic** and **condenser**. Knowing which one you have explains why your mic sounds the way it does.

- **Dynamic microphones (moving-coil):** A small wire coil attached to a diaphragm moves inside a magnetic field. They need **no external power** (no +48V phantom power). They are rugged, handle loud voices without distorting, and pick up less distant room noise. Vendor guides recommend dynamic mics for untreated rooms, loud speakers, and live streaming.
- **Condenser microphones (capacitor):** A thin diaphragm sits next to a charged metal plate. XLR condensers need **+48V phantom power** from an audio interface or mixer, while USB condensers draw power from the USB port. They capture faster detail and brighter highs, which also means they pick up more room echo, PC fans, and keyboard clicks in untreated rooms.

## Aim the cardioid polar pattern

A **polar pattern** is the shape of space around a microphone where it hears sound best. Most streaming and podcast mics use a **cardioid** (heart-shaped) pattern. Both dynamic and condenser mics can be cardioid.

- **0 degrees (front):** Maximum sensitivity. Point this side at your mouth.
- **180 degrees (rear):** Maximum rejection, called the **null point**.

Use the 180-degree null to block noise for free.

1. Find the loudest steady noise in your room, such as a PC tower fan, air vent, or mechanical keyboard.
2. Turn your microphone stand or boom arm so the **rear (180 degrees)** of the mic points directly at that noise source.
3. Sit directly in front of the capsule at 0 degrees.

![Cardioid polar pattern showing 0 degree pickup in front, 180 degree null behind, and close mic spacing](media/cardioid-polar-pattern.svg)

## Control distance, proximity effect, and plosives

How close you sit changes both tone and clarity.

When you speak within about **12 inches (30 cm)** of a directional mic like a cardioid, bass frequencies get louder. This is called the **proximity effect**. It does not happen on omnidirectional mics. A little proximity effect adds warmth to a thin voice. Too much makes your voice boomy and muddy.

Follow vendor guidance and creator starting points for spacing:

1. **Set mic distance:** Vendor guides place close-miked speech at **2 to 6 inches (5 to 15 cm)**. As a community guideline, keep dynamic mics closer (**2 to 4 inches**) and condensers slightly further (**4 to 6 inches**) to reduce harshness.
2. **Block plosives:** Hard P, B, and T bursts of air hit the diaphragm and cause a loud thump. Place a pop filter **2 to 4 inches (5 to 10 cm)** in front of the mic capsule, and speak **2 to 3 inches** behind the filter.
3. **Use an off-axis angle:** If you do not have a pop filter, angle the mic **30 to 45 degrees** to the side of your mouth so air bursts pass across the capsule instead of straight into it.

## Set hardware gain cleanly

**Gain staging** means setting your volume level cleanly at every step of your signal chain: `Voice -> Mic -> Preamp/Interface -> Software`.

Software meters measure loudness in **dBFS** (decibels relative to full scale), where **0 dBFS** is the absolute ceiling.

1. Open your recording or streaming software (such as OBS Studio or Audacity) and watch the microphone meter.
2. Speak at your normal volume at your normal mic distance.
3. Turn the hardware **gain knob** on your USB mic or audio interface until normal speech averages **-18 dBFS to -12 dBFS** (community guideline).
4. Laugh or speak as loudly as you would during an exciting moment. Adjust the gain knob so loud peaks reach around **-6 dBFS** and never touch **0 dBFS**.

![Signal chain and dBFS gain staging meter showing noise floor, target speech zone, peak limit, and clipping](media/gain-staging-meter.svg)

Both extremes ruin recordings:

- **Gain too low:** Your voice sits close to the background hiss. Turning it up later in software boosts the hiss along with your voice.
- **Gain too high:** Peaks hit **0 dBFS** and flatten into harsh **digital clipping**. Severe clipping destroys the waveform and cannot be cleanly repaired later.

## Common mistakes

- **Treating all mics the same:** Putting a condenser mic far across the desk picks up the whole room. Move the mic closer before you blame the mic.
- **Confusing mic type with polar pattern:** Dynamic does not automatically mean cardioid, and condenser does not mean omnidirectional. Check your mic's spec sheet.
- **Setting gain in a quiet whisper:** If you set gain while speaking softly, your first real laugh will clip at 0 dBFS. Always test at your loudest natural voice.
- **Turning on +48V phantom power without knowing why:** Condenser XLR mics require +48V, while moving-coil dynamic mics do not need it.

## Try it

Do a 60-second mic placement and gain check right now with free software like OBS Studio or Audacity.

1. Check whether your mic is dynamic or condenser, and confirm it is cardioid.
2. Point the back (180 degrees) of the mic toward your PC fan or keyboard.
3. Set the mic 2 to 6 inches from your mouth, with a pop filter or a 30 to 45 degree angle.
4. Record 20 seconds of normal speech and 5 seconds of a loud laugh while watching the meter.
5. Adjust hardware gain until normal speech sits around **-18 to -12 dBFS** and loud peaks stay near **-6 dBFS**. Listen back on headphones to confirm there are no P-pops or crackling distortion.

Complete the checklist under **Try it** below, then mark this lesson done.
