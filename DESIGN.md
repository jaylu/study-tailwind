# TailwindPath — Learning Website Design

## Overview

A hands-on Tailwind CSS learning website for developers with basic CSS knowledge. The learner builds a **single blog site** across 14 chapters — each chapter adds one real piece. A side-by-side playground lets them experiment immediately in every chapter.

---

## Tech Stack

| Concern | Choice | Reason |
|---------|--------|--------|
| Framework | Vue 3 (Composition API) | Component model, reactivity, scoped styles |
| Build tool | Vite | Fast HMR, zero config, good Vue integration |
| Styling | Tailwind CSS via PostCSS plugin | Dogfooding — site is styled with Tailwind itself |
| Router | Vue Router 4 | Hash-mode for static hosting |
| Editor | CodeMirror 6 | Syntax highlight, lightweight, no framework deps |
| Preview | Sandboxed `<iframe>` + Tailwind CDN | Isolated rendering, no style bleed |
| Persistence | `localStorage` via composable | No backend needed |
| Hosting | Static (GitHub Pages / Netlify) | Vite `build` output |

---

## Project File Layout

```
study-tailwind/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.js
    ├── App.vue                        ← shell: top bar + router-view
    ├── router/
    │   └── index.js                   ← route definitions
    ├── views/
    │   ├── HomeView.vue               ← landing page
    │   ├── LearnView.vue              ← chapter index
    │   ├── ChapterView.vue            ← dynamic chapter page
    │   └── PlaygroundView.vue         ← standalone playground
    ├── components/
    │   ├── layout/
    │   │   ├── AppHeader.vue          ← top nav bar (logo, links, dark toggle)
    │   │   └── ChapterSidebar.vue     ← collapsible chapter list with progress
    │   ├── chapter/
    │   │   ├── LessonPanel.vue        ← left panel on chapter page
    │   │   ├── StepBlock.vue          ← numbered step with before/after code
    │   │   ├── ClassTable.vue         ← class | effect | CSS equivalent table
    │   │   └── ChallengeBlock.vue     ← challenge task + "load in playground" btn
    │   └── playground/
    │       ├── PlaygroundPanel.vue    ← editor + preview + toolbar
    │       ├── CodeEditor.vue         ← CodeMirror 6 wrapper
    │       └── PreviewFrame.vue       ← sandboxed iframe, re-renders on input
    ├── composables/
    │   ├── useProgress.js             ← read/write chapter completion to localStorage
    │   ├── usePlayground.js           ← editor content, iframe refresh, reset, copy
    │   └── useDarkMode.js             ← toggle class on <html>, persist preference
    ├── data/
    │   ├── chapters.js                ← metadata array (slug, title, time, etc.)
    │   └── chapters/
    │       ├── 01-utility-first.js
    │       ├── 02-spacing.js
    │       ├── 03-typography.js
    │       ├── 04-colors.js
    │       ├── 05-flexbox.js
    │       ├── 06-grid.js
    │       ├── 07-header.js
    │       ├── 08-hero.js
    │       ├── 09-card.js
    │       ├── 10-card-grid.js
    │       ├── 11-footer.js
    │       ├── 12-table.js
    │       ├── 13-menu.js
    │       └── 14-responsive.js
    └── assets/
        └── main.css                   ← @tailwind base/components/utilities
```

---

## Routing

| Path | View | Notes |
|------|------|-------|
| `/` | HomeView | Landing page |
| `/learn` | LearnView | Chapter index |
| `/learn/:slug` | ChapterView | `slug` maps to chapter data file |
| `/playground` | PlaygroundView | Standalone, blank starter |

Vue Router in hash mode (`createWebHashHistory`) so the built output works from any static host without server config.

---

## Chapter Data Shape

Each file in `src/data/chapters/` exports an object:

```js
export default {
  slug: 'header',
  title: 'Building the Header',
  summary: 'Add a sticky top navigation bar with a logo and nav links.',
  estimatedMinutes: 12,
  // HTML pre-loaded into the playground when this chapter opens
  starter: `<header>...</header>`,
  // What the playground should look like after all steps are done
  solution: `<header class="sticky top-0 ...">...</header>`,
  concepts: [
    // plain text paragraphs or markdown strings
  ],
  steps: [
    {
      title: 'Make it a flex row',
      explanation: '...',
      before: `<header>\n  <span>My Blog</span>\n</header>`,
      after:  `<header class="flex justify-between items-center">\n  <span>My Blog</span>\n</header>`,
    },
  ],
  classes: [
    { name: 'sticky top-0', effect: 'Sticks to top on scroll', css: 'position: sticky; top: 0' },
  ],
  challenge: {
    description: 'Change the nav link hover color to rose-500. Add a third nav link "Archive".',
    hint: 'Use `hover:text-rose-500` on each <a> and duplicate one link element.',
  },
}
```

---

## Page Layouts

### Chapter Page

```
┌────────────────────────────────────────────────────────────────┐
│  AppHeader: Logo · Learn · Playground · ☀/☾                   │
├──────────┬─────────────────────────┬──────────────────────────┤
│ Sidebar  │  Lesson Panel           │  Playground Panel        │
│ (collap- │  (scrollable)           │  (sticky, right half)    │
│ sible)   │                         │                          │
│          │  Goal                   │  ┌─ Editor ────────────┐ │
│ ○ Ch 1   │  ─────────────          │  │  CodeMirror         │ │
│ ○ Ch 2   │  Concept                │  │  (HTML + classes)   │ │
│ ● Ch 6 ← │  ─────────────          │  └─────────────────────┘ │
│ ○ Ch 7   │  Step 1                 │  ┌─ Preview ───────────┐ │
│ ...      │  Step 2                 │  │  <iframe sandbox>   │ │
│          │  ...                    │  │                     │ │
│          │  Key Classes table      │  └─────────────────────┘ │
│          │  ─────────────          │  [Reset] [Copy] [⛶]      │
│          │  Challenge              │                          │
│          │  ─────────────          │                          │
│          │  [Load challenge →]     │                          │
│          │                         │                          │
│          │  [✓ Mark complete]      │                          │
├──────────┴─────────────────────────┴──────────────────────────┤
│  ← Prev chapter                              Next chapter →   │
└────────────────────────────────────────────────────────────────┘
```

### Playground iframe

The `PreviewFrame` component writes this into the iframe `srcdoc`:

```html
<!doctype html>
<html>
<head>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>body { padding: 1.5rem; }</style>
</head>
<body>
  <!-- editor content injected here -->
</body>
</html>
```

Re-render is debounced 300 ms on every editor keystroke.

---

## Component Responsibilities

### `useProgress.js`
- `isComplete(slug)` → boolean
- `markComplete(slug)` → saves to localStorage
- `completedCount` → computed, drives progress bar on `/learn`

### `usePlayground.js`
- `code` ref — current editor content
- `reset(starterCode)` — restores chapter starter
- `loadChallenge(challengeCode)` — swaps in challenge snippet
- `copyToClipboard()` — copies `code.value`

### `useDarkMode.js`
- Adds/removes `dark` class on `<html>`
- Persists to localStorage

---

## Visual Design Tokens

| Element | Tailwind classes |
|---------|-----------------|
| Page background | `bg-gray-50 dark:bg-gray-950` |
| Card / panel | `bg-white dark:bg-gray-900 rounded-xl shadow-sm` |
| Primary button | `bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2` |
| Secondary button | `border border-gray-300 hover:bg-gray-50 rounded-lg px-4 py-2` |
| Code block | `bg-gray-100 dark:bg-gray-800 font-mono text-sm rounded-lg p-4` |
| Progress bar fill | `bg-indigo-500 h-1.5 rounded-full transition-all` |
| Complete badge | `bg-green-100 text-green-700 text-xs font-medium rounded-full px-2 py-0.5` |
| Chapter number | `text-indigo-500 font-mono text-xs` |
| Step connector | `border-l-2 border-gray-200 dark:border-gray-700 ml-3 pl-6` |

---

## Chapter Detail Plans

---

### Chapter 1 — Utility-First Thinking
**Slug**: `utility-first` · **Time**: ~8 min

**Goal**: Understand the mental shift from writing CSS files to writing utility classes directly in HTML.

**Concepts**:
- Traditional CSS: you name things, write rules in a `.css` file, then apply class names in HTML. Naming is hard; the stylesheet grows over time.
- Utility-first: Tailwind gives you a complete set of single-purpose classes. You compose them in place. No naming, no switching files.
- The tradeoff: HTML looks busier, but you gain speed and avoid the growing-CSS-file problem.
- Tailwind's design scale: every spacing, font size, and color comes from a predefined scale that keeps designs consistent.

**Steps**:
1. Show a plain `<button>` — no styles. Run it in the playground.
2. Add `bg-indigo-600 text-white` — instant color.
3. Add `px-4 py-2 rounded-lg` — padding and shape.
4. Add `font-semibold hover:bg-indigo-700 transition-colors` — weight and hover state.
5. Compare the final 4-class button to the equivalent 10-line CSS block side by side.

**Key classes**:
| Class | Effect | CSS equivalent |
|-------|--------|----------------|
| `bg-indigo-600` | Background color | `background-color: #4f46e5` |
| `text-white` | Text color | `color: #fff` |
| `px-4 py-2` | Horizontal/vertical padding | `padding: 0.5rem 1rem` |
| `rounded-lg` | Rounded corners | `border-radius: 0.5rem` |
| `hover:bg-indigo-700` | Darker bg on hover | `&:hover { background-color: #4338ca }` |
| `transition-colors` | Animate color changes | `transition: color, background-color 150ms` |

**Starter snippet**: `<button>Subscribe</button>`

**Challenge**: Style a second button as an "outline" variant: white background, indigo border and text, hover fills it with indigo.

---

### Chapter 2 — Spacing & the Box Model
**Slug**: `spacing` · **Time**: ~10 min

**Goal**: Control all whitespace on the blog page — margin, padding, width, and max-width — using Tailwind's spacing scale.

**Concepts**:
- Tailwind's spacing scale: each unit = 4 px. So `p-4` = `padding: 16px`, `m-2` = `margin: 8px`.
- Shorthand axes: `px`/`py` for horizontal/vertical, `pt`/`pr`/`pb`/`pl` for individual sides.
- `w-full`, `max-w-4xl`, `mx-auto` — how to center a content column.
- `space-y-4` — shortcut to add vertical gap between direct children without touching each child.

**Steps**:
1. Start with a bare `<article>` containing a heading and two paragraphs — everything squished together.
2. Add `max-w-2xl mx-auto` to the article — content column appears.
3. Add `px-4 py-8` — breathing room inside.
4. Add `space-y-4` — paragraphs gain vertical rhythm.
5. Add `mb-2` to the heading to separate it from the first paragraph.

**Key classes**:
| Class | Effect | CSS equivalent |
|-------|--------|----------------|
| `p-4` | 16 px padding all sides | `padding: 1rem` |
| `px-4` | 16 px left+right | `padding-left/right: 1rem` |
| `py-8` | 32 px top+bottom | `padding-top/bottom: 2rem` |
| `mx-auto` | Center horizontally | `margin: 0 auto` |
| `max-w-2xl` | Max width 672 px | `max-width: 42rem` |
| `space-y-4` | 16 px gap between children | `> * + * { margin-top: 1rem }` |
| `w-full` | Fill parent width | `width: 100%` |

**Starter snippet**: Plain article with heading + 2 paragraphs, no classes.

**Challenge**: Wrap the article in a `<main>` with `py-16`. Add a `<section class="...">` with 24 px padding and a gray background around the second paragraph.

---

### Chapter 3 — Typography
**Slug**: `typography` · **Time**: ~12 min

**Goal**: Style the blog's text — headings, body copy, and meta info — using Tailwind's type scale.

**Concepts**:
- Font size scale: `text-xs` (12 px) up to `text-9xl` (128 px). Common picks: `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, `text-3xl`.
- Font weight: `font-normal`, `font-medium`, `font-semibold`, `font-bold`.
- Line height: `leading-tight`, `leading-snug`, `leading-normal`, `leading-relaxed`, `leading-loose`.
- Letter spacing: `tracking-tight`, `tracking-normal`, `tracking-wide`, `tracking-widest`.
- Text alignment: `text-left`, `text-center`, `text-right`.
- `truncate`, `line-clamp-2` — overflow control.

**Steps**:
1. Start with an unstyled article page (title, date, author, body text).
2. Style the title: `text-3xl font-bold leading-tight`.
3. Style the date + author line: `text-sm text-gray-500 mt-2`.
4. Add `text-base leading-relaxed text-gray-700` to body paragraphs.
5. Add a blockquote with `text-lg italic text-gray-600 border-l-4 border-indigo-400 pl-4`.
6. Add `uppercase tracking-widest text-xs text-indigo-500` to a category label.

**Key classes**:
| Class | Effect | CSS equivalent |
|-------|--------|----------------|
| `text-3xl` | 30 px font size | `font-size: 1.875rem` |
| `font-bold` | Bold weight | `font-weight: 700` |
| `leading-relaxed` | 1.625 line height | `line-height: 1.625` |
| `tracking-widest` | Wide letter spacing | `letter-spacing: 0.1em` |
| `text-gray-500` | Medium gray text | `color: #6b7280` |
| `line-clamp-2` | Clamp to 2 lines | `-webkit-line-clamp: 2` |
| `italic` | Italic style | `font-style: italic` |

**Starter snippet**: Article with title, date, author, 3 body paragraphs, a blockquote — all plain text, no classes.

**Challenge**: Add a "Reading time" badge (`5 min read`) using `text-xs font-medium bg-indigo-50 text-indigo-600 rounded-full px-2 py-0.5`.

---

### Chapter 4 — Colors & Backgrounds
**Slug**: `colors` · **Time**: ~10 min

**Goal**: Apply Tailwind's color palette to text, backgrounds, and borders across the blog.

**Concepts**:
- Tailwind's palette: named colors (gray, red, orange, amber, yellow, lime, green, emerald, teal, cyan, sky, blue, indigo, violet, purple, fuchsia, pink, rose) each with shades 50–950.
- Shade logic: 50 = near-white, 500 = mid, 900/950 = near-black.
- Applying to: `text-{color}-{shade}`, `bg-{color}-{shade}`, `border-{color}-{shade}`, `ring-{color}-{shade}`.
- Opacity modifier: `bg-indigo-500/20` = 20% opacity indigo background.
- Gradient: `bg-gradient-to-r from-indigo-500 to-purple-500`.

**Steps**:
1. Start with the article from Ch 3. Add `bg-gray-50` to the page body.
2. Apply `bg-white` to the article card — now it "lifts" off the gray bg.
3. Add `border border-gray-200` to the article card.
4. Style the category badge with `bg-indigo-100 text-indigo-700`.
5. Add a `bg-gradient-to-br from-indigo-600 to-purple-600 text-white` hero banner above the article.
6. Show the `/20` opacity modifier on a colored background section.

**Key classes**:
| Class | Effect | CSS equivalent |
|-------|--------|----------------|
| `bg-gray-50` | Very light gray bg | `background-color: #f9fafb` |
| `text-indigo-600` | Indigo text | `color: #4f46e5` |
| `border-gray-200` | Light gray border | `border-color: #e5e7eb` |
| `bg-indigo-500/20` | 20% opacity indigo | `background-color: rgb(99 102 241 / 0.2)` |
| `bg-gradient-to-r` | Left→right gradient | `background-image: linear-gradient(to right, ...)` |
| `from-indigo-500` | Gradient start color | (part of gradient shorthand) |
| `to-purple-500` | Gradient end color | (part of gradient shorthand) |

**Starter snippet**: Article page from Ch 3 output, no color classes yet.

**Challenge**: Create a "featured" banner with an amber gradient (`from-amber-400 to-orange-500`), white text, and a subtle ring: `ring-2 ring-white/30`.

---

### Chapter 5 — Flexbox
**Slug**: `flexbox` · **Time**: ~14 min

**Goal**: Use Flexbox utilities to arrange elements in rows and columns throughout the blog.

**Concepts**:
- `flex` enables flexbox; children become flex items.
- Main axis: controlled by `justify-{start|end|center|between|around|evenly}`.
- Cross axis: controlled by `items-{start|end|center|baseline|stretch}`.
- `flex-col` flips to vertical main axis.
- `gap-{n}` replaces margin hacks between flex items.
- `flex-1` makes a child grow to fill available space; `flex-none` prevents growing.
- `flex-wrap` allows items to wrap to next line.
- `order-{n}` changes visual order without changing DOM order.

**Steps**:
1. Build an author row (avatar + name/bio block) using `flex items-center gap-3`.
2. Build a tag list using `flex flex-wrap gap-2`.
3. Build a "post meta" bar (left: author, right: date + read time) using `flex justify-between items-center`.
4. Build a two-column layout (sidebar + content) using `flex gap-8`.
5. Make the sidebar `w-64 flex-none` and the content `flex-1`.
6. Demonstrate `flex-col` for a vertical card layout.

**Key classes**:
| Class | Effect | CSS equivalent |
|-------|--------|----------------|
| `flex` | Flex container | `display: flex` |
| `flex-col` | Vertical direction | `flex-direction: column` |
| `justify-between` | Space items apart | `justify-content: space-between` |
| `items-center` | Vertical center | `align-items: center` |
| `gap-4` | 16 px gap between items | `gap: 1rem` |
| `flex-1` | Grow to fill space | `flex: 1 1 0%` |
| `flex-none` | No growing/shrinking | `flex: none` |
| `flex-wrap` | Wrap to next line | `flex-wrap: wrap` |

**Starter snippet**: Author section and tag list — plain divs and spans.

**Challenge**: Build a "social share" row with icons on the left and a "Copy link" button pushed to the far right using `flex justify-between`.

---

### Chapter 6 — Grid
**Slug**: `grid` · **Time**: ~12 min

**Goal**: Create multi-column grid layouts for the blog's post listings and sidebar widgets.

**Concepts**:
- `grid` enables CSS Grid; `grid-cols-{n}` defines column count.
- `gap-{n}` sets both row and column gap; `gap-x-{n}` / `gap-y-{n}` for separate axes.
- `col-span-{n}` makes an item span multiple columns.
- `grid-cols-[auto_1fr]` — arbitrary grid template for mixed-size columns.
- When to use Grid vs Flexbox: Grid for 2D layouts (rows AND columns), Flex for 1D (row OR column).

**Steps**:
1. Start with a flat list of 6 post cards as `<article>` elements.
2. Wrap in `grid grid-cols-3 gap-6` — three-column grid appears.
3. Make the first card a featured post spanning 3 columns: `col-span-3`.
4. Build a sidebar layout: `grid grid-cols-[1fr_280px] gap-8` — asymmetric columns.
5. Demonstrate `gap-x-8 gap-y-6` for independent row/column gaps.

**Key classes**:
| Class | Effect | CSS equivalent |
|-------|--------|----------------|
| `grid` | Grid container | `display: grid` |
| `grid-cols-3` | 3 equal columns | `grid-template-columns: repeat(3, minmax(0, 1fr))` |
| `col-span-2` | Item spans 2 cols | `grid-column: span 2 / span 2` |
| `gap-6` | 24 px row + col gap | `gap: 1.5rem` |
| `gap-x-8` | 32 px column gap only | `column-gap: 2rem` |
| `gap-y-4` | 16 px row gap only | `row-gap: 1rem` |

**Starter snippet**: 6 plain `<article>` elements with a title and excerpt, no layout.

**Challenge**: Make one article `col-span-2 row-span-2` to create a large featured article that occupies the space of four cards.

---

### Chapter 7 — Building the Header
**Slug**: `header` · **Time**: ~12 min

**Goal**: Build a sticky top navigation bar with a logo on the left, nav links in the center, and a CTA button on the right.

**Concepts**:
- `sticky top-0 z-10` keeps the header fixed at the top as content scrolls.
- `bg-white/90 backdrop-blur-sm` creates a frosted-glass effect.
- `border-b border-gray-100` adds a subtle separator line.
- `max-w-5xl mx-auto` constrains the inner content width.
- `hover:text-indigo-600 transition-colors duration-150` — smooth hover effect on links.

**Steps**:
1. Add bare `<header>` with logo span and `<nav>` containing 3 links — no styles.
2. Add `sticky top-0 z-10 border-b border-gray-100` to header.
3. Add `bg-white/90 backdrop-blur-sm` — frosted glass.
4. Add `max-w-5xl mx-auto flex justify-between items-center px-6 py-4` to inner wrapper.
5. Style logo: `text-xl font-bold text-indigo-600`.
6. Style nav: `flex gap-8 text-sm font-medium text-gray-600` with `hover:text-gray-900 transition-colors` on each link.
7. Add a CTA button: `bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors`.

**Key classes**:
| Class | Effect | CSS equivalent |
|-------|--------|----------------|
| `sticky top-0` | Sticks at top on scroll | `position: sticky; top: 0` |
| `z-10` | Stacking layer | `z-index: 10` |
| `bg-white/90` | 90% opaque white | `background-color: rgb(255 255 255 / 0.9)` |
| `backdrop-blur-sm` | Frosted-glass blur | `backdrop-filter: blur(4px)` |
| `border-b` | Bottom border only | `border-bottom-width: 1px` |

**Starter snippet**: Bare `<header>` with logo text and 3 unstyled nav links + a button.

**Challenge**: Add an active state to the "Blog" link using `text-indigo-600 font-semibold`. Add a notification dot using a `relative` wrapper and an `absolute -top-1 -right-1` red dot.

---

### Chapter 8 — Hero Section
**Slug**: `hero` · **Time**: ~10 min

**Goal**: Build a centered hero section at the top of the blog homepage with a headline, subtitle, and two CTA buttons.

**Concepts**:
- `text-center` for centered content blocks.
- Large responsive type: `text-4xl font-bold` going up to `text-6xl`.
- `py-24` / `py-32` — generous vertical breathing room.
- `max-w-2xl mx-auto` constrains the text to a readable width even on wide screens.
- `bg-gradient-to-br` for a colorful background.
- Stacking buttons: `flex gap-4 justify-center flex-wrap`.
- `ring-2 ring-white/30` — a glassy button border effect.

**Steps**:
1. Add a `<section>` with a heading, subtitle, and 2 buttons — no styles.
2. Add `py-24 text-center` to the section.
3. Apply gradient: `bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500`.
4. Add `text-white` to the section; style headline `text-5xl font-bold leading-tight`.
5. Style subtitle: `mt-4 text-lg text-indigo-100 max-w-xl mx-auto`.
6. Style primary button: `bg-white text-indigo-600 font-semibold px-6 py-3 rounded-xl hover:bg-indigo-50 transition-colors`.
7. Style secondary button: `border-2 border-white/40 text-white px-6 py-3 rounded-xl hover:bg-white/10 transition-colors`.
8. Wrap buttons in `flex gap-4 justify-center mt-8`.

**Key classes**:
| Class | Effect | CSS equivalent |
|-------|--------|----------------|
| `py-24` | 96 px top+bottom | `padding-top/bottom: 6rem` |
| `text-center` | Center text | `text-align: center` |
| `text-5xl` | 48 px font size | `font-size: 3rem` |
| `leading-tight` | 1.25 line height | `line-height: 1.25` |
| `via-purple-600` | Gradient midpoint | (part of gradient) |
| `border-white/40` | 40% opacity white border | `border-color: rgb(255 255 255 / 0.4)` |

**Starter snippet**: `<section>` with an `<h1>`, `<p>`, and two `<a>` elements — no styling.

**Challenge**: Add a small pill badge above the headline (`bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full`) that says "Now in beta".

---

### Chapter 9 — Blog Post Card
**Slug**: `card` · **Time**: ~14 min

**Goal**: Build a reusable blog post card with a cover image, category badge, title, excerpt, and author row.

**Concepts**:
- `rounded-xl overflow-hidden` — rounded corners with image fill.
- `shadow-sm hover:shadow-md transition-shadow` — interactive elevation.
- `aspect-video` — forces a 16:9 image without knowing its dimensions.
- `object-cover` — prevents image distortion inside the aspect-ratio box.
- `group` and `group-hover:` — parent-triggered child transitions (e.g. title underline on card hover).
- Stacking content with `flex flex-col` and `flex-1` to push the author row to the bottom.

**Steps**:
1. Start with a bare `<article>` containing an `<img>`, badge, title, excerpt, and author row.
2. Add `rounded-xl overflow-hidden shadow-sm bg-white` to the article.
3. Wrap image in a `div` with `aspect-video overflow-hidden`; add `w-full h-full object-cover` to `<img>`.
4. Add `hover:scale-105 transition-transform duration-300` to the image for a zoom effect on hover.
5. Add `p-5 flex flex-col gap-3` to the content area.
6. Style badge: `text-xs font-semibold uppercase tracking-widest text-indigo-600`.
7. Style title: `text-lg font-bold leading-snug text-gray-900 group-hover:text-indigo-600 transition-colors`.
8. Add `group` to the `<article>` to enable `group-hover:` on the title.
9. Style excerpt: `text-sm text-gray-600 line-clamp-2`.
10. Build author row with `flex items-center gap-2 mt-auto`.

**Key classes**:
| Class | Effect | CSS equivalent |
|-------|--------|----------------|
| `rounded-xl` | 12 px border radius | `border-radius: 0.75rem` |
| `overflow-hidden` | Clip children to bounds | `overflow: hidden` |
| `aspect-video` | 16:9 aspect ratio | `aspect-ratio: 16 / 9` |
| `object-cover` | Fill without distorting | `object-fit: cover` |
| `group` | Marks parent for group-hover | (no CSS output; enables `group-hover:`) |
| `group-hover:text-indigo-600` | Color when parent hovered | `group:hover .child { color: ... }` |
| `line-clamp-2` | Max 2 lines, ellipsis | `-webkit-line-clamp: 2` |
| `mt-auto` | Push to bottom of flex | `margin-top: auto` |

**Starter snippet**: One plain `<article>` with all sub-elements but no classes.

**Challenge**: Add a "read time" badge in the card header area (`absolute top-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-md`) positioned relative to the image container.

---

### Chapter 10 — Card Grid
**Slug**: `card-grid` · **Time**: ~10 min

**Goal**: Arrange multiple blog post cards into a responsive grid that adapts from one column on mobile to three on desktop.

**Concepts**:
- Combining `grid` with responsive prefixes: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.
- `gap-6` for consistent gutters.
- Featured card: `md:col-span-2` makes one card wider on medium screens.
- `grid-rows-[auto]` — letting rows size to content.
- Introduction to how responsive prefixes work (mobile-first, min-width breakpoints).

**Steps**:
1. Copy 6 cards from Ch 9 into a wrapper `<div>`.
2. Add `grid grid-cols-1 gap-6` — stacked column.
3. Add `md:grid-cols-2` — two columns on medium+.
4. Add `lg:grid-cols-3` — three columns on large+.
5. Give the first card `md:col-span-2 lg:col-span-1` — featured on md, normal on lg.
6. Add `max-w-6xl mx-auto px-4` to the wrapper for page margins.

**Key classes**:
| Class | Effect | CSS equivalent |
|-------|--------|----------------|
| `grid-cols-1` | Single column | `grid-template-columns: repeat(1, ...)` |
| `md:grid-cols-2` | 2 cols at ≥768 px | `@media (min-width: 768px) { grid-template-columns: repeat(2, ...) }` |
| `lg:grid-cols-3` | 3 cols at ≥1024 px | (same pattern at 1024 px) |
| `md:col-span-2` | Span 2 cols on md+ | `@media (min-width: 768px) { grid-column: span 2 }` |

**Starter snippet**: 6 styled cards from Ch 9 inside a plain `<div>`.

**Challenge**: Add a "Load more" button below the grid, centered with `flex justify-center mt-8`.

---

### Chapter 11 — Footer
**Slug**: `footer` · **Time**: ~12 min

**Goal**: Build a multi-column footer with links, a newsletter signup, and a copyright bar.

**Concepts**:
- `grid grid-cols-2 md:grid-cols-4` — responsive footer columns.
- `border-t border-gray-200` — footer separator.
- `bg-gray-900 text-gray-300` — dark footer on a light page.
- `text-sm space-y-2` — compact link list spacing.
- `hover:text-white transition-colors` — subtle link hover on dark background.
- Inline form layout: `flex gap-2` for input + button side by side.

**Steps**:
1. Add bare `<footer>` with 4 column groups: About, Blog, Company, Newsletter.
2. Add `bg-gray-900 text-gray-300` to the footer.
3. Add `max-w-6xl mx-auto px-6 py-16` to the inner container.
4. Add `grid grid-cols-2 md:grid-cols-4 gap-8` to the columns wrapper.
5. Style each column heading: `text-white font-semibold text-sm mb-4`.
6. Style each link list: `space-y-2 text-sm`.
7. Style links: `hover:text-white transition-colors`.
8. Build newsletter row: `<input>` + `<button>` in `flex gap-2`; input `bg-gray-800 rounded-lg px-4 py-2 text-sm flex-1`.
9. Add a `border-t border-gray-800 mt-12 pt-8 flex justify-between` copyright bar.

**Key classes**:
| Class | Effect | CSS equivalent |
|-------|--------|----------------|
| `grid-cols-4` | 4 equal columns | `grid-template-columns: repeat(4, ...)` |
| `bg-gray-900` | Very dark background | `background-color: #111827` |
| `space-y-2` | 8 px gap between children | `> * + * { margin-top: 0.5rem }` |
| `border-t` | Top border only | `border-top-width: 1px` |
| `border-gray-800` | Dark border | `border-color: #1f2937` |

**Starter snippet**: `<footer>` with plain column lists and an email input, no styles.

**Challenge**: Make the About column span 2 columns on md+: `md:col-span-2`. Adjust the grid to `md:grid-cols-5` to accommodate.

---

### Chapter 12 — Data Table
**Slug**: `table` · **Time**: ~10 min

**Goal**: Build a styled data table showing blog post analytics (title, views, comments, date).

**Concepts**:
- `table-auto w-full` — full-width table, column widths fit content.
- `border-collapse` — merge adjacent borders.
- `text-left` on `<th>` — left-align headers.
- `divide-y divide-gray-200` on `<tbody>` — row separators without explicit borders.
- `even:bg-gray-50` — zebra striping.
- `hover:bg-indigo-50` on `<tr>` — row highlight.
- Padding on cells: `px-4 py-3`.

**Steps**:
1. Build a plain `<table>` with `<thead>` and 5 `<tbody>` rows.
2. Add `w-full table-auto` to the table; wrap in `overflow-hidden rounded-xl border border-gray-200`.
3. Style `<thead>`: `bg-gray-50 text-xs uppercase tracking-wider text-gray-500`.
4. Add `px-4 py-3 text-left` to each `<th>`.
5. Add `divide-y divide-gray-200` to `<tbody>`.
6. Add `even:bg-gray-50 hover:bg-indigo-50 transition-colors` to each `<tr>`.
7. Style cells: `px-4 py-3 text-sm text-gray-700`.
8. Add a colored `<span>` badge in the status column using `bg-green-100 text-green-700`.

**Key classes**:
| Class | Effect | CSS equivalent |
|-------|--------|----------------|
| `table-auto` | Columns fit content | `table-layout: auto` |
| `divide-y` | Horizontal lines between children | `> * + * { border-top: ... }` |
| `divide-gray-200` | Color for divide lines | (pairs with `divide-y`) |
| `even:bg-gray-50` | Alternate row shading | `tr:nth-child(even) { background: ... }` |
| `hover:bg-indigo-50` | Row highlight on hover | `tr:hover { background: ... }` |

**Starter snippet**: Plain `<table>` with 5 rows of post data, no styling.

**Challenge**: Add a "Views" column with a bar chart inline: a `div` inside the cell with `bg-indigo-400 h-2 rounded-full` whose `style="width: X%"` matches the view count.

---

### Chapter 13 — Dropdown Menu
**Slug**: `menu` · **Time**: ~14 min

**Goal**: Build a hover-activated dropdown navigation menu using Tailwind's `group` and positioning utilities.

**Concepts**:
- `relative` on the trigger container; `absolute` on the dropdown positions it relative to its parent.
- `top-full left-0` — positions dropdown just below the trigger.
- `group` on the trigger; `group-hover:block` on the dropdown — CSS-only hover show/hide.
- `hidden` hides the dropdown by default.
- `opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all` — animated entrance.
- `shadow-lg ring-1 ring-black/5` — realistic dropdown shadow.
- `z-50` — ensures dropdown renders above other content.
- `min-w-48` — prevents dropdown from being too narrow.
- `rounded-xl overflow-hidden` on the dropdown panel.

**Steps**:
1. Build a plain nav with a "Topics" link that has a hidden child `<ul>`.
2. Add `relative` to the `"Topics"` `<li>`.
3. Add `group` to the same `<li>`.
4. Style the `<ul>` as a dropdown: `absolute top-full left-0 hidden group-hover:block min-w-48 bg-white rounded-xl shadow-lg ring-1 ring-black/5 py-1 z-50`.
5. Add animation: replace `hidden group-hover:block` with `opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto translate-y-1 group-hover:translate-y-0 transition-all duration-150`.
6. Style dropdown items: `px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2`.
7. Add a divider: `border-t border-gray-100 my-1`.

**Key classes**:
| Class | Effect | CSS equivalent |
|-------|--------|----------------|
| `relative` | Position anchor | `position: relative` |
| `absolute top-full` | Below the parent | `position: absolute; top: 100%` |
| `group` | Hover group parent | (enables `group-hover:` on descendants) |
| `group-hover:block` | Show on parent hover | `.group:hover .target { display: block }` |
| `hidden` | Display none | `display: none` |
| `z-50` | High stacking order | `z-index: 50` |
| `ring-1 ring-black/5` | Subtle outline | `box-shadow: 0 0 0 1px rgb(0 0 0 / 0.05)` |
| `shadow-lg` | Strong drop shadow | `box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1)` |

**Starter snippet**: A nav with "Home", "Topics" (no dropdown), "About" — flat, no styles.

**Challenge**: Add a second nested category "Design" to the dropdown with a small colored dot (`w-2 h-2 rounded-full bg-pink-400`) before the label.

---

### Chapter 14 — Responsive Design
**Slug**: `responsive` · **Time**: ~15 min

**Goal**: Make the entire blog layout — header, hero, card grid, footer — adapt cleanly to mobile, tablet, and desktop.

**Concepts**:
- Tailwind is mobile-first: unprefixed classes apply at all sizes; `sm:`, `md:`, `lg:`, `xl:`, `2xl:` override at breakpoints.
  - `sm`: 640 px · `md`: 768 px · `lg`: 1024 px · `xl`: 1280 px · `2xl`: 1536 px
- `hidden md:block` — hide on mobile, show on md+.
- `md:hidden` — show on mobile, hide on md+.
- Responsive spacing: `py-12 md:py-24` — smaller padding on mobile.
- Responsive type: `text-3xl md:text-5xl` — scale up on larger screens.
- Responsive grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.
- Hamburger menu pattern: show icon on mobile (`md:hidden`), show nav on md+ (`hidden md:flex`).

**Steps**:
1. Start with the fully built desktop blog from previous chapters.
2. Audit the header: hide nav links on mobile with `hidden md:flex`; add a hamburger `button` with `md:hidden`.
3. Fix the hero: `py-12 md:py-24 text-3xl md:text-5xl`.
4. Fix card grid: add `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.
5. Fix footer: `grid-cols-1 sm:grid-cols-2 md:grid-cols-4`.
6. Fix sidebar layout: `flex-col md:flex-row` on the main content wrapper.
7. Add `px-4 md:px-6 lg:px-8` for responsive horizontal padding.
8. Show how to use browser DevTools to test breakpoints.

**Key classes**:
| Class | Effect | CSS equivalent |
|-------|--------|----------------|
| `hidden md:flex` | Hide on mobile, flex on md+ | `@media (min-width:768px) { display: flex }` |
| `md:hidden` | Show on mobile, hide on md+ | `@media (min-width:768px) { display: none }` |
| `text-3xl md:text-5xl` | Responsive font size | `font-size: 1.875rem` → 3rem at md+ |
| `py-12 md:py-24` | Responsive padding | `6rem` padding at md+ |
| `flex-col md:flex-row` | Stack → row at md+ | `flex-direction` responsive |

**Starter snippet**: The complete blog page built across chapters 7–11, desktop-only layout.

**Challenge**: Add a dark "sticky CTA" bar that appears only on mobile (`md:hidden`) at the bottom of the viewport: `fixed bottom-0 inset-x-0 bg-indigo-600 text-white flex justify-between items-center px-4 py-3 z-50`.

---

## Implementation Phases

### Phase 1 — Scaffold (Week 1)
- Init Vite + Vue 3 + Tailwind CSS project
- Set up Vue Router with all routes
- Build `AppHeader`, `ChapterSidebar`, chapter page shell
- Build `PlaygroundPanel` (CodeMirror editor + iframe preview working)
- Build `HomeView` and `LearnView` with static chapter list
- Wire up `useProgress` and `useDarkMode`

### Phase 2 — Chapter content (Week 2–3)
- Write all 14 chapter data files
- Build `StepBlock`, `ClassTable`, `ChallengeBlock` components
- Wire up per-chapter starter snippets in playground
- "Load challenge" button populates editor with challenge starter

### Phase 3 — Polish (Week 4)
- Dark mode across all components
- Mobile responsive sidebar (slide-in drawer on small screens)
- Share link for standalone playground (encode HTML as URL hash)
- Progress percentage on `/learn` page
- Keyboard navigation between chapters (← → arrow keys)
- SEO meta tags per chapter

---

## Development Commands

```bash
# setup
npm create vite@latest study-tailwind -- --template vue
cd study-tailwind
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install vue-router@4
npm install codemirror @codemirror/lang-html @codemirror/theme-one-dark

# dev
npm run dev

# build
npm run build
```
