# Protect your privacy and prevent doxxing on stream

This is general education, not legal advice. Local emergency procedures and platform menus change; check the official pages linked below.

Doxxing rarely happens from one giant mistake. It usually happens when strangers piece together small clues from your webcam, desktop, and photos. In this lesson, you will audit your stream scene for leaks, strip GPS metadata from photos on Windows, prepare anti-harassment chat tools, and learn how swatting awareness and local registries work.

## Spot visual leaks in your room and on your screen

Before you go live or record a screen share, check both your camera background and your desktop for small clues:

- **Windows and outside views:** Street signs, neighbor houses, skylines, and even daylight angles can narrow down a city or street.
- **Reflections:** Eyeglasses, glossy monitors, glass picture frames, and shiny microphones can mirror your screen or room.
- **Mail, packages, and logos:** Shipping labels, envelopes, school shirts, and work badges often show names, addresses, or towns.
- **Desktop leaks:** Open browser tabs, incoming desktop notifications, visible Wi-Fi network names, city weather or time widgets, and a Windows username that uses your real full name.

![Labelled diagram of a streamer setup highlighting six common visual privacy leaks to fix before going live](media/stream-privacy-checklist.svg)

## Strip GPS metadata (EXIF) from photos before posting

Photos taken on phones and cameras can store **EXIF metadata**, including exact **GPS coordinates**, timestamps, and device details. Removing location data protects both you and anyone else in the picture.

Do **not** rely on social media platforms to strip metadata for you. Consumer-tech guides such as [CHOICE](https://www.choice.com.au/consumers-and-data/protecting-your-data/data-privacy-and-safety/articles/how-to-remove-photo-metadata) warn that relying on a platform is not a safe privacy strategy, and visual clues in the image still matter.

Remove photo metadata on Windows before uploading ([PCWorld](https://www.pcworld.com/article/3043529/how-to-use-windows-to-wipe-your-location-data-from-a-photo.html)):

1. Right-click the photo file in Windows File Explorer and click **Properties**.
2. Open the **Details** tab.
3. Click **Remove Properties and Personal Information** at the bottom.
4. Choose to create a copy with all possible properties removed (or remove selected properties such as GPS), then click **OK**.
5. On your phone, turn off location tagging in camera settings so GPS is not saved in the first place (on iPhone, the Photos app also lets you remove location from existing photos).

![Step-by-step diagram showing how to remove EXIF GPS metadata on Windows and turn off camera location tagging](media/exif-strip-flow.svg)

## Prepare anti-harassment chat and comment tools

Do not wait until a raid or harassment wave hits to look for safety buttons. Set them up while you are offline:

- **Twitch Shield Mode:** According to published Twitch guides, **Shield Mode** lets you or your mods turn on several protections at once (such as follower-only or sub-only chat, verification, and stronger AutoMod). Turn it on in chat with `/shield` and off with `/shieldoff`, or use the shield button in Stream Manager or Mod View. Verify current Shield Mode options in the Twitch Safety Center, as menus can change.
- **Twitch blocked terms and AutoMod:** Standing blocked terms are set in **Creator Dashboard -> Settings -> Moderation**. You can use the wildcard character `*` to catch word variants, and a common starting point is **AutoMod level 2**.
- **YouTube comment moderation:** Under [YouTube Help: Learn about comment settings](https://support.google.com/youtube/answer/9483359), you can set comments to **None**, **Basic** (hold potentially inappropriate comments), **Strict** (hold a broader range), or **Hold all**. Blocked words hold matching comments under the **Held** tab, apply across your channel, and stay in YouTube Studio for up to **60 days** unless you approve them.

## Swatting awareness and local registries

**Swatting** is a fake 911 call made to send armed police to someone's home. The strongest defense is prevention: never leak your address, city, or personal details on stream or in photos, and never engage with trolls who threaten to swat.

Some cities run opt-in non-emergency programs so at-risk residents can flag their address with local 911 centers. Keep the exact facts straight:

- **Seattle example (2018-2019 reports):** In October 2018, Seattle Police launched a free, confidential opt-in anti-swatting registry built on **Smart911** and **Rave Facility** ([Engadget](https://www.engadget.com/2018-10-02-swatting-seattle-police.html)). Those reports are from 2018-2019; whether Seattle's program is still active in 2026 was not confirmed in this lesson's source check, and this lesson found **no national registry that the public can join**. The FBI has run a national swatting database since May 2023, but it is for police agencies to share reports, not for signing up your address.
- **Police still respond to every call:** Registering does **not** mean police skip 911 calls to your home. Officers still respond, though dispatchers can call the registered number ahead to check whether the report is real.
- **Check locally:** Look up your own city or county police **non-emergency** phone number (never call 911 for general questions) to ask whether they use Smart911 or a local opt-in registry.

## Try it: Scene Leak Audit and Private Safety Plan

Keep all notes for this exercise private on your own computer or on paper. **Never type your real address or phone number into Zero Academy.**

1. Open your normal stream scene in OBS (offline) and take one local screenshot.
2. Check the screenshot against this list: windows, reflections, mail or packages, school or work logos, open browser tabs, desktop notifications, Wi-Fi name, city weather/time widgets, and your Windows username. Fix anything you spot.
3. Take one test photo with your phone, copy it to Windows, and strip its metadata via **Properties -> Details -> Remove Properties and Personal Information**. Re-open **Details** to verify GPS data is gone.
4. Write a short offline household safety plan: make sure everyone in your home knows what streaming is, note your local police non-emergency number, and agree on calm steps if police ever arrive (follow instructions, keep hands visible, explain calmly).

## Common mistakes

- **Posting "just got home" photos in real time**, which connects your schedule and location.
- **Showing an unboxing before removing the shipping label.** Viewers can pause a VOD and read tiny text.
- **Screen-sharing with desktop notifications turned on.** Turn on Windows Do Not Disturb before going live.
- **Assuming a local registry stops police from coming to the door.** Officers still respond to every emergency call.
