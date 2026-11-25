# Smooth Gallery Motion

A Codex skill for smooth image galleries and card transitions. Give each card a clear moment of focus as it slides in, grows, shrinks back, and settles into place.

![Taste Studio cards slide into focus one by one, then settle into a nine-card grid](assets/readme/gallery-demo.gif)

*Excerpt from the Taste Studio motion study.* [View the final frame](assets/readme/gallery-still.png)

## Install

With Node.js 22.20 or later, install the skill for Codex across projects:

```sh
npx skills add https://github.com/Annabelle0726/smooth-gallery-motion.git --skill smooth-gallery-motion --agent codex --global
```

Omit `--global` to install it for the current project only. See the [Skills CLI](https://github.com/vercel-labs/skills) for more options.

For a manual install, clone the repository into your Codex skills directory:

```sh
git clone https://github.com/Annabelle0726/smooth-gallery-motion.git ~/.agents/skills/smooth-gallery-motion
```

On Windows PowerShell, use `"$HOME/.agents/skills/smooth-gallery-motion"` as the destination.

## Use in Codex

Once installed, try:

> Use $smooth-gallery-motion to bring each card into focus, leave a small gap between cards, and settle the whole set into a grid.

For an existing animation, share the source and specify which timings or audio cues should stay fixed.

## What it handles

- **Focus and release** — Start scaling as a card slows into position. Let it shrink back as the next card moves in.
- **Smooth handoffs** — Match speed across card positions during continuous motion. Recalculate gaps as card widths change.
- **Grid landing** — Move each visible card from its current position and size to its grid slot, with a small stagger if needed.

## Reuse the curves

The [JavaScript module](assets/motion-curves.mjs) has no runtime dependencies. It provides curves for easing in and out, stopping at a slot, and passing through a slot without a speed jump.

```js
import { easeInOut } from './assets/motion-curves.mjs';

const progress = 0.5; // Normalized time from 0 to 1
const scale = 1 + 0.15 * easeInOut(progress, 0.38, 0.42);
```

[Skill instructions](SKILL.md) · [Timing and layout notes](references/timing-and-layout.md)

## License

[MIT](LICENSE)
