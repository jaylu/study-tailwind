export default {
  slug: 'typography',
  concepts: [
    'Tailwind\'s font size scale goes from `text-xs` (12 px) to `text-9xl` (128 px). For blog content the most useful sizes are `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, and `text-3xl`.',
    'Font weight runs from `font-thin` (100) through `font-normal` (400) to `font-black` (900). `font-semibold` and `font-bold` cover most UI needs.',
    'Line height (`leading-`) and letter spacing (`tracking-`) fine-tune readability. Long paragraphs need `leading-relaxed`; display headings look better with `leading-tight`.',
    '`line-clamp-{n}` truncates text to N lines with an ellipsis — essential for card excerpts.',
  ],
  steps: [
    {
      title: 'Start with unstyled article content',
      explanation: 'All text uses the browser default — same size, same weight everywhere. Hard to scan.',
      code: `<article class="max-w-2xl mx-auto px-4 py-8">
  <span>Technology</span>
  <h1>Getting started with Tailwind CSS</h1>
  <p>June 1, 2025 · 5 min read · by Ada Lovelace</p>
  <p>Tailwind CSS is a utility-first CSS framework that lets you build designs directly in your HTML without writing custom CSS rules.</p>
  <blockquote>Tailwind changed how I think about styling. I don't miss CSS files at all.</blockquote>
  <p>Unlike traditional frameworks that give you pre-built components, Tailwind provides low-level utilities that you compose yourself.</p>
</article>`,
    },
    {
      title: 'Style the category label',
      explanation: '`uppercase tracking-widest text-xs text-indigo-500 font-semibold` turns a plain span into an eyebrow label — small, spaced, colored.',
      code: `<article class="max-w-2xl mx-auto px-4 py-8 space-y-4">
  <span class="uppercase tracking-widest text-xs text-indigo-500 font-semibold">Technology</span>
  <h1>Getting started with Tailwind CSS</h1>
  <p>June 1, 2025 · 5 min read · by Ada Lovelace</p>
  <p>Tailwind CSS is a utility-first CSS framework that lets you build designs directly in your HTML without writing custom CSS rules.</p>
  <blockquote>Tailwind changed how I think about styling. I don't miss CSS files at all.</blockquote>
  <p>Unlike traditional frameworks that give you pre-built components, Tailwind provides low-level utilities that you compose yourself.</p>
</article>`,
    },
    {
      title: 'Style the heading',
      explanation: '`text-3xl font-bold leading-tight text-gray-900` makes the title large, heavy, and tight — the leading reduces the gap between wrapped lines.',
      code: `<article class="max-w-2xl mx-auto px-4 py-8 space-y-4">
  <span class="uppercase tracking-widest text-xs text-indigo-500 font-semibold">Technology</span>
  <h1 class="text-3xl font-bold leading-tight text-gray-900">Getting started with Tailwind CSS</h1>
  <p>June 1, 2025 · 5 min read · by Ada Lovelace</p>
  <p>Tailwind CSS is a utility-first CSS framework that lets you build designs directly in your HTML without writing custom CSS rules.</p>
  <blockquote>Tailwind changed how I think about styling. I don't miss CSS files at all.</blockquote>
  <p>Unlike traditional frameworks that give you pre-built components, Tailwind provides low-level utilities that you compose yourself.</p>
</article>`,
    },
    {
      title: 'Style the meta line',
      explanation: '`text-sm text-gray-500` dials the meta info back — smaller and gray so it doesn\'t compete with the heading.',
      code: `<article class="max-w-2xl mx-auto px-4 py-8 space-y-4">
  <span class="uppercase tracking-widest text-xs text-indigo-500 font-semibold">Technology</span>
  <h1 class="text-3xl font-bold leading-tight text-gray-900">Getting started with Tailwind CSS</h1>
  <p class="text-sm text-gray-500">June 1, 2025 · 5 min read · by Ada Lovelace</p>
  <p>Tailwind CSS is a utility-first CSS framework that lets you build designs directly in your HTML without writing custom CSS rules.</p>
  <blockquote>Tailwind changed how I think about styling. I don't miss CSS files at all.</blockquote>
  <p>Unlike traditional frameworks that give you pre-built components, Tailwind provides low-level utilities that you compose yourself.</p>
</article>`,
    },
    {
      title: 'Style body paragraphs',
      explanation: '`text-base leading-relaxed text-gray-700` gives body text a comfortable rhythm. `leading-relaxed` (1.625) is more open than the default 1.5.',
      code: `<article class="max-w-2xl mx-auto px-4 py-8 space-y-4">
  <span class="uppercase tracking-widest text-xs text-indigo-500 font-semibold">Technology</span>
  <h1 class="text-3xl font-bold leading-tight text-gray-900">Getting started with Tailwind CSS</h1>
  <p class="text-sm text-gray-500">June 1, 2025 · 5 min read · by Ada Lovelace</p>
  <p class="text-base leading-relaxed text-gray-700">Tailwind CSS is a utility-first CSS framework that lets you build designs directly in your HTML without writing custom CSS rules.</p>
  <blockquote>Tailwind changed how I think about styling. I don't miss CSS files at all.</blockquote>
  <p class="text-base leading-relaxed text-gray-700">Unlike traditional frameworks that give you pre-built components, Tailwind provides low-level utilities that you compose yourself.</p>
</article>`,
    },
    {
      title: 'Style the blockquote',
      explanation: '`text-lg italic text-gray-600 border-l-4 border-indigo-400 pl-4` creates a classic pull-quote: larger, italic, with a colored left accent bar.',
      code: `<article class="max-w-2xl mx-auto px-4 py-8 space-y-4">
  <span class="uppercase tracking-widest text-xs text-indigo-500 font-semibold">Technology</span>
  <h1 class="text-3xl font-bold leading-tight text-gray-900">Getting started with Tailwind CSS</h1>
  <p class="text-sm text-gray-500">June 1, 2025 · 5 min read · by Ada Lovelace</p>
  <p class="text-base leading-relaxed text-gray-700">Tailwind CSS is a utility-first CSS framework that lets you build designs directly in your HTML without writing custom CSS rules.</p>
  <blockquote class="text-lg italic text-gray-600 border-l-4 border-indigo-400 pl-4">Tailwind changed how I think about styling. I don't miss CSS files at all.</blockquote>
  <p class="text-base leading-relaxed text-gray-700">Unlike traditional frameworks that give you pre-built components, Tailwind provides low-level utilities that you compose yourself.</p>
</article>`,
    },
  ],
  classes: [
    { name: 'text-3xl', effect: '30 px font size', css: 'font-size: 1.875rem' },
    { name: 'font-bold', effect: 'Bold weight (700)', css: 'font-weight: 700' },
    { name: 'leading-tight', effect: '1.25 line height', css: 'line-height: 1.25' },
    { name: 'leading-relaxed', effect: '1.625 line height', css: 'line-height: 1.625' },
    { name: 'tracking-widest', effect: '0.1em letter spacing', css: 'letter-spacing: 0.1em' },
    { name: 'text-gray-500', effect: 'Medium gray text', css: 'color: #6b7280' },
    { name: 'italic', effect: 'Italic style', css: 'font-style: italic' },
    { name: 'uppercase', effect: 'All caps', css: 'text-transform: uppercase' },
    { name: 'line-clamp-2', effect: 'Clamp to 2 lines', css: '-webkit-line-clamp: 2' },
    { name: 'border-l-4', effect: '4 px left border', css: 'border-left-width: 4px' },
  ],
  starter: `<article class="max-w-2xl mx-auto px-4 py-8">
  <span>Technology</span>
  <h1>Getting started with Tailwind CSS</h1>
  <p>June 1, 2025 · 5 min read · by Ada Lovelace</p>
  <p>Tailwind CSS is a utility-first CSS framework that lets you build designs directly in your HTML without writing custom CSS rules.</p>
  <blockquote>Tailwind changed how I think about styling. I don't miss CSS files at all.</blockquote>
  <p>Unlike traditional frameworks that give you pre-built components, Tailwind provides low-level utilities that you compose yourself.</p>
</article>`,
  solution: `<article class="max-w-2xl mx-auto px-4 py-8 space-y-4">
  <span class="uppercase tracking-widest text-xs text-indigo-500 font-semibold">Technology</span>
  <h1 class="text-3xl font-bold leading-tight text-gray-900">Getting started with Tailwind CSS</h1>
  <p class="text-sm text-gray-500">June 1, 2025 · 5 min read · by Ada Lovelace</p>
  <p class="text-base leading-relaxed text-gray-700">Tailwind CSS is a utility-first CSS framework that lets you build designs directly in your HTML without writing custom CSS rules.</p>
  <blockquote class="text-lg italic text-gray-600 border-l-4 border-indigo-400 pl-4">Tailwind changed how I think about styling. I don't miss CSS files at all.</blockquote>
  <p class="text-base leading-relaxed text-gray-700">Unlike traditional frameworks that give you pre-built components, Tailwind provides low-level utilities that you compose yourself.</p>
</article>`,
  challenge: {
    description: 'Add a "Reading time" badge next to the meta line: a small pill that says "5 min read" with an indigo background and white text.',
    hint: 'Use `inline-flex items-center text-xs font-medium bg-indigo-100 text-indigo-600 rounded-full px-2 py-0.5` on a `<span>`.',
    starter: `<article class="max-w-2xl mx-auto px-4 py-8 space-y-4">
  <span class="uppercase tracking-widest text-xs text-indigo-500 font-semibold">Technology</span>
  <h1 class="text-3xl font-bold leading-tight text-gray-900">Getting started with Tailwind CSS</h1>
  <div class="flex items-center gap-3">
    <p class="text-sm text-gray-500">June 1, 2025 · by Ada Lovelace</p>
    <span>5 min read</span>
  </div>
  <p class="text-base leading-relaxed text-gray-700">Tailwind CSS is a utility-first CSS framework.</p>
</article>`,
  },
}
