# Design System Strategy: The Code-Slinging Creative

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Digital Curator."** 

This system moves beyond the standard "developer portfolio" template by blending the rigorous, logical structure of a high-end IDE with the expressive, editorial layout of a premium tech journal. We are bridging the gap between Alchie Tagudin’s professional engineering prowess (inspired by GitHub’s clarity) and his creative soul (reflected in warmer, human-centric tones). 

To achieve this, the design system rejects rigid, symmetrical grids in favor of **Intentional Asymmetry**. We use large typographic scales and overlapping "glass" containers to create a sense of motion and depth. This isn't just a site; it's a curated workspace that feels both technically indestructible and aesthetically inviting.

---

## 2. Colors
Our palette balances the "Pro-Tech" slate with "Creative Warmth."

*   **Primary (`#000000`) & Slates:** Represent the terminal, the code, and the foundation.
*   **Secondary (`#006e23`) & Tertiary (`#ffb77d`):** These are the "sparks" of creativity. Use the vibrant green for action and growth; use the warm amber/tertiary tones for highlights and human elements.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to define sections. Traditional borders create visual noise that feels dated. Instead:
*   **Background Shifts:** Transition from `surface` (`#f8f9fb`) to `surface-container-low` (`#f2f4f6`) to define content blocks.
*   **Tonal Transitions:** Use subtle shifts in the surface palette to guide the eye.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of materials. 
*   **Base:** `surface`
*   **Sectioning:** `surface-container`
*   **Interactive Cards:** `surface-container-lowest` (pure white `#ffffff`) to make them "pop" forward.
*   **Nesting:** When placing an element inside a card, use `surface-container-high` to create a recessed, "etched" look for code snippets or metadata.

### The "Glass & Gradient" Rule
To elevate the "Code-Slinging Creative" aesthetic:
*   **Glassmorphism:** For navigation bars or floating action buttons, use `surface` at 70% opacity with a `20px` backdrop-blur. 
*   **Signature Gradients:** For primary CTAs or Hero backgrounds, use a subtle linear gradient from `primary` (`#000000`) to `primary_container` (`#171c22`) at a 135-degree angle. This adds a "lithic" depth that flat black cannot provide.

---

## 3. Typography
The typography is an editorial dialogue between logic and expression.

*   **Display & Headlines (Space Grotesk):** This is our "Tech-Brutalist" voice. Its geometric, slightly quirky terminals represent the "Slinging" in the creative process. Use `display-lg` for impactful hero statements with tight letter-spacing (-0.02em).
*   **Titles & Body (Manrope):** A modern sans-serif that balances readability with a friendly, open curve. It provides the "Professional" warmth.
*   **Labels (Inter):** Reserved for metadata and micro-copy. It is high-utility and neutral, mimicking the functional feel of a code editor.

---

## 4. Elevation & Depth
Depth is achieved through **Tonal Layering**, not structural lines.

### The Layering Principle
Hierarchy is defined by "Luminance Stacking." A `surface-container-lowest` card sitting on a `surface-container-low` background creates a natural, soft lift. This mimics the way light hits fine stationery.

### Ambient Shadows
When an element must float (e.g., a "Pinned Project" card), use a signature ambient shadow:
*   **Shadow Value:** `0px 12px 32px rgba(25, 28, 30, 0.04)`
*   **Color Tinting:** Never use pure grey. Use a 4% opacity version of the `on-surface` color to ensure the shadow feels like part of the environment.

### The "Ghost Border" Fallback
If an element lacks sufficient contrast (e.g., a white card on a light grey background for accessibility), use a **Ghost Border**:
*   **Spec:** `outline-variant` at 15% opacity. It should be felt, not seen.

---

## 5. Components

### Buttons
*   **Primary:** `primary` background with `on-primary` text. Use `DEFAULT` (8px) rounding. No shadow.
*   **Secondary (Creative):** `secondary_container` background with `on-secondary-container` text. This is for the "Playful" actions.
*   **Tertiary:** Transparent background with a `Ghost Border`.

### Cards & Lists
*   **Rule:** Forbid divider lines.
*   **Separation:** Use `spacing-8` or `spacing-10` to let content breathe.
*   **Project Cards:** Use `surface-container-lowest` with an `Ambient Shadow` on hover. The "playful" element comes from a `2px` bottom-accent of `tertiary_fixed`.

### Chips (Tags)
*   **Selection Chips:** Use `secondary_fixed` for a tech-focused green "active" state.
*   **Filter Chips:** Use `surface-container-highest` with `label-md` typography. Roundness should be `full` to contrast against the moderate rounding of cards.

### Input Fields
*   **Styling:** Instead of a full box, use a `surface-container-low` background with a `2px` bottom-only stroke in `outline-variant`. On focus, the stroke transitions to `secondary` (green).

---

## 6. Do's and Don'ts

### Do
*   **Do** embrace whitespace. A "High-End Editorial" look requires the content to have room to "own" its area.
*   **Do** use asymmetrical layouts. For example, a hero image might be offset 10% to the right of the headline to create visual tension.
*   **Do** use the `secondary` green for code-related highlights (e.g., git contribution dots or syntax highlighting).

### Don'ts
*   **Don't** use 100% black text on pure white. Use `on-surface` (`#191c1e`) on `surface` to reduce eye strain and feel more premium.
*   **Don't** use "Default" shadows. If the shadow is harsh or dark, it breaks the "Curator" aesthetic.
*   **Don't** use 1px dividers. If you feel the need for a line, try using a wider gap (Spacing 12) or a subtle background color change instead.
*   **Don't** use "vibrant green" for everything. Use it sparingly as a surgical accent to guide the user's eye to the most important creative "spark."