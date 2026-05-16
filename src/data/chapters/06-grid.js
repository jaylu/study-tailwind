export default {
  slug: 'grid',
  concepts: [
    '`grid` enables CSS Grid. Unlike Flexbox (one axis), Grid controls rows AND columns simultaneously.',
    '`grid-cols-{n}` creates N equal-width columns. `gap-{n}` sets the gutter between both rows and columns.',
    '`col-span-{n}` makes an item stretch across multiple columns — useful for featured posts.',
    'Use Grid when you need precise 2D control (both axes). Use Flexbox for single-row/column arrangements where items just flow.',
  ],
  steps: [
    {
      title: 'Flat list of cards',
      explanation: 'Six articles stacked vertically. No layout yet.',
      code: `<div class="max-w-5xl mx-auto p-6">
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Getting started with Tailwind</h2>
    <p class="text-sm text-gray-500 mt-1">Utility-first CSS for modern web apps.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Mastering Flexbox</h2>
    <p class="text-sm text-gray-500 mt-1">Alignment and layout made simple.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">CSS Grid deep dive</h2>
    <p class="text-sm text-gray-500 mt-1">Two-dimensional layouts with ease.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Dark mode with Tailwind</h2>
    <p class="text-sm text-gray-500 mt-1">Toggle themes without extra CSS.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Typography best practices</h2>
    <p class="text-sm text-gray-500 mt-1">Readable text at any scale.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Color theory for devs</h2>
    <p class="text-sm text-gray-500 mt-1">Pick colors that actually work together.</p>
  </article>
</div>`,
    },
    {
      title: 'Apply a 3-column grid',
      explanation: 'Add `grid grid-cols-3 gap-6` to the wrapper. All six cards snap into a clean 3-column grid with 24 px gutters.',
      code: `<div class="max-w-5xl mx-auto p-6 grid grid-cols-3 gap-6">
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Getting started with Tailwind</h2>
    <p class="text-sm text-gray-500 mt-1">Utility-first CSS for modern web apps.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Mastering Flexbox</h2>
    <p class="text-sm text-gray-500 mt-1">Alignment and layout made simple.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">CSS Grid deep dive</h2>
    <p class="text-sm text-gray-500 mt-1">Two-dimensional layouts with ease.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Dark mode with Tailwind</h2>
    <p class="text-sm text-gray-500 mt-1">Toggle themes without extra CSS.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Typography best practices</h2>
    <p class="text-sm text-gray-500 mt-1">Readable text at any scale.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Color theory for devs</h2>
    <p class="text-sm text-gray-500 mt-1">Pick colors that actually work together.</p>
  </article>
</div>`,
    },
    {
      title: 'Feature the first card with col-span-3',
      explanation: '`col-span-3` makes the first card span all three columns. Add `bg-indigo-50 border-indigo-200` to visually distinguish it as the featured post.',
      code: `<div class="max-w-5xl mx-auto p-6 grid grid-cols-3 gap-6">
  <article class="col-span-3 bg-indigo-50 rounded-xl p-6 shadow-sm border border-indigo-200">
    <span class="text-xs font-semibold text-indigo-600 uppercase tracking-wider">Featured</span>
    <h2 class="font-bold text-gray-900 text-xl mt-1">Getting started with Tailwind</h2>
    <p class="text-sm text-gray-600 mt-1">The complete guide to utility-first CSS for modern web apps. Start here if you're new.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Mastering Flexbox</h2>
    <p class="text-sm text-gray-500 mt-1">Alignment and layout made simple.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">CSS Grid deep dive</h2>
    <p class="text-sm text-gray-500 mt-1">Two-dimensional layouts with ease.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Dark mode with Tailwind</h2>
    <p class="text-sm text-gray-500 mt-1">Toggle themes without extra CSS.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Typography best practices</h2>
    <p class="text-sm text-gray-500 mt-1">Readable text at any scale.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Color theory for devs</h2>
    <p class="text-sm text-gray-500 mt-1">Pick colors that actually work together.</p>
  </article>
</div>`,
    },
  ],
  classes: [
    { name: 'grid', effect: 'Grid container', css: 'display: grid' },
    { name: 'grid-cols-3', effect: '3 equal columns', css: 'grid-template-columns: repeat(3, minmax(0, 1fr))' },
    { name: 'col-span-2', effect: 'Item spans 2 columns', css: 'grid-column: span 2 / span 2' },
    { name: 'col-span-3', effect: 'Item spans 3 columns', css: 'grid-column: span 3 / span 3' },
    { name: 'gap-6', effect: '24 px row & column gap', css: 'gap: 1.5rem' },
    { name: 'gap-x-8', effect: '32 px column gap only', css: 'column-gap: 2rem' },
    { name: 'gap-y-4', effect: '16 px row gap only', css: 'row-gap: 1rem' },
  ],
  starter: `<div class="max-w-5xl mx-auto p-6">
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Getting started with Tailwind</h2>
    <p class="text-sm text-gray-500 mt-1">Utility-first CSS for modern web apps.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Mastering Flexbox</h2>
    <p class="text-sm text-gray-500 mt-1">Alignment and layout made simple.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">CSS Grid deep dive</h2>
    <p class="text-sm text-gray-500 mt-1">Two-dimensional layouts with ease.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Dark mode with Tailwind</h2>
    <p class="text-sm text-gray-500 mt-1">Toggle themes without extra CSS.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Typography best practices</h2>
    <p class="text-sm text-gray-500 mt-1">Readable text at any scale.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Color theory for devs</h2>
    <p class="text-sm text-gray-500 mt-1">Pick colors that actually work together.</p>
  </article>
</div>`,
  solution: `<div class="max-w-5xl mx-auto p-6 grid grid-cols-3 gap-6">
  <article class="col-span-3 bg-indigo-50 rounded-xl p-6 shadow-sm border border-indigo-200">
    <span class="text-xs font-semibold text-indigo-600 uppercase tracking-wider">Featured</span>
    <h2 class="font-bold text-gray-900 text-xl mt-1">Getting started with Tailwind</h2>
    <p class="text-sm text-gray-600 mt-1">The complete guide to utility-first CSS.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Mastering Flexbox</h2>
    <p class="text-sm text-gray-500 mt-1">Alignment and layout made simple.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">CSS Grid deep dive</h2>
    <p class="text-sm text-gray-500 mt-1">Two-dimensional layouts with ease.</p>
  </article>
  <article class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <h2 class="font-bold text-gray-900">Dark mode with Tailwind</h2>
    <p class="text-sm text-gray-500 mt-1">Toggle themes without extra CSS.</p>
  </article>
</div>`,
  challenge: {
    description: 'Make one card `col-span-2 row-span-2` to create a large featured article occupying the space of four cards. Give it a taller feel with `p-8`.',
    hint: 'Add `col-span-2 row-span-2` to the second card and `p-8` for more padding. You may need to reorder the cards so the big one sits in the right position.',
    starter: `<div class="max-w-5xl mx-auto p-6 grid grid-cols-3 gap-4" style="grid-auto-rows: minmax(120px, auto)">
  <article class="bg-indigo-50 rounded-xl p-4 border border-indigo-200">
    <h2 class="font-bold text-gray-900">Featured post</h2>
    <p class="text-sm text-gray-500 mt-1">Make this card take up 4 cells.</p>
  </article>
  <article class="bg-white rounded-xl p-4 border border-gray-100">
    <h2 class="font-bold text-gray-900">Post two</h2>
  </article>
  <article class="bg-white rounded-xl p-4 border border-gray-100">
    <h2 class="font-bold text-gray-900">Post three</h2>
  </article>
  <article class="bg-white rounded-xl p-4 border border-gray-100">
    <h2 class="font-bold text-gray-900">Post four</h2>
  </article>
  <article class="bg-white rounded-xl p-4 border border-gray-100">
    <h2 class="font-bold text-gray-900">Post five</h2>
  </article>
</div>`,
  },
}
