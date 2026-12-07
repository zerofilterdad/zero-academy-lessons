# Cut fast on the DaVinci Resolve Edit page

Clicking toolbar icons with a mouse makes editing slow. Learning nine keyboard shortcuts on the Edit page cuts your editing time in half and keeps your hands in one place. This lesson walks through the core playback, splitting, ripple delete, and trim tools.

Note: The default shortcuts below come from community cheat sheets (the official Blackmagic shortcut PDF is outdated). Always confirm or customize any key under `DaVinci Resolve > Keyboard Customization`.

## Navigate faster with J, K, L, I, and O

Stop dragging the playhead across the timeline for every check. Keep your right hand on **J, K, and L** and your left hand near **A, B, and T**.

![Keyboard map highlighting DaVinci Resolve Edit page shortcuts: J, K, L, I, O, B, A, T, N, and Shift+Backspace](media/resolve-shortcuts-map.svg)

1. Press **L** to play forward. Press **L** again to play at double speed and scan dead air quickly.
2. Press **K** to pause immediately.
3. Press **J** to play backward. Press **J** repeatedly to rewind faster.
4. Press **I** to mark an **In** point and **O** to mark an **Out** point when selecting a range in the Source Viewer or timeline.

## Split clips with Blade (B) or playhead split

Once you spot a pause or mistake, slice the clip cleanly so you can remove only the bad section.

1. Move the playhead to the start of the pause.
2. Press **Ctrl+B** (Windows) or **Cmd+B** (Mac) to split the clip right at the playhead without switching tools.
3. Or press **B** to switch to the **Blade tool**, click where you want to cut, and then press **A** right away to return to **Selection mode**.

## Close gaps with Ripple Delete

Pressing plain **Backspace** removes a selected clip and leaves an empty black hole behind. **Ripple Delete** removes the clip and pulls everything to the right forward to close the gap.

![Before and after diagram of a timeline showing plain Delete leaving a gap versus Ripple Delete closing the gap automatically](media/ripple-delete-timeline.svg)

1. Make sure you are in Selection mode (**A**).
2. Click the piece of dead air you cut out.
3. Press **Shift+Backspace** on Windows (or **Shift+Delete** on Mac). One older guide lists plain Delete on some setups, so verify in `DaVinci Resolve > Keyboard Customization` if needed.
4. Watch the clips to the right slide left and lock together with no black frame between them.

## Fine-tune edits with Trim, Dynamic Trim, and Snapping

Sometimes a cut is two frames too early or too late. Use Resolve's trim tools instead of re-cutting the whole clip.

1. Press **T** to enter **Trim Edit mode**. Drag a cut edge to ripple, roll, slip, or slide the edit point without leaving gaps.
2. Press **W** to toggle **Dynamic Trim**, which lets you trim smoothly using **J, K, and L** while watching playback.
3. Press **N** to toggle **Snapping** on or off. Keep snapping on when aligning cuts so clips lock cleanly, and turn it off when you need tiny freehand moves.
4. Select a clip or edit point and press **comma** (`,`) or **period** (`.`) to nudge it one frame left or right.

## Try it

Practice cutting dead air until the shortcuts feel automatic.

1. Record a free 5-minute talking clip on your phone or webcam and drop it onto a Resolve Edit timeline.
2. Play through at double speed with **L**, pause with **K**, and split around every long pause or "um" using **Ctrl+B** (or **Cmd+B**).
3. Select each bad section in Selection mode (**A**) and remove it with **Shift+Backspace** (Windows) or **Shift+Delete** (Mac).
4. Aim to cut 20 to 30 percent of the total runtime, then play back from start to finish to verify there are no black gaps.

## Common mistakes

- **Using plain Backspace:** Leaves silent black gaps that you have to drag closed by hand.
- **Staying in Blade mode:** Clicking a clip to move it slices it instead. Make pressing **A** after **B** a habit.
- **Turning off Linked Selection by accident:** Moving video without its audio puts speech out of sync.
- **Assuming shortcuts never change:** If a key behaves differently on your keyboard, check `DaVinci Resolve > Keyboard Customization`.
