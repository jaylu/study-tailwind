export default {
  slug: 'card-grid',
  concepts: [
    'Tailwind is mobile-first: classes without a prefix apply at all screen sizes. Prefixed classes like `md:` override at that breakpoint and above.',
    'Responsive grid: `grid-cols-1` (mobile) → `md:grid-cols-2` (tablet) → `lg:grid-cols-3` (desktop). Add them all to the same element.',
    'A featured card can span 2 columns on tablet with `md:col-span-2` but drop back to 1 on desktop with `lg:col-span-1`.',
    'Breakpoints: `sm` 640 px · `md` 768 px · `lg` 1024 px · `xl` 1280 px · `2xl` 1536 px.',
  ],
  steps: [
    {
      title: 'All cards stacked (mobile first)',
      explanation: 'Start with `grid grid-cols-1 gap-6`. This is the mobile layout — one card per row.',
      code: `<div class="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 gap-6">
  <article class="rounded-xl overflow-hidden shadow-sm bg-white group">
    <div class="aspect-video bg-indigo-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post one</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Utility-first CSS for modern web apps.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white group">
    <div class="aspect-video bg-purple-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post two</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Flexbox layout made simple and fast.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white group">
    <div class="aspect-video bg-pink-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post three</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Two-dimensional layouts with CSS Grid.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white group">
    <div class="aspect-video bg-amber-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post four</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Dark mode with a single class toggle.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white group">
    <div class="aspect-video bg-green-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post five</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Typography best practices for the web.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white group">
    <div class="aspect-video bg-cyan-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post six</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Color theory for front-end developers.</p></div>
  </article>
</div>`,
    },
    {
      title: 'Add 2-column tablet layout',
      explanation: 'Add `md:grid-cols-2` — on screens ≥768 px, cards arrange into two columns. The mobile single-column layout is unchanged.',
      code: `<div class="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-6">
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-indigo-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post one</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Utility-first CSS for modern web apps.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-purple-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post two</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Flexbox layout made simple and fast.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-pink-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post three</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Two-dimensional layouts with CSS Grid.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-amber-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post four</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Dark mode with a single class toggle.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-green-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post five</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Typography best practices for the web.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-cyan-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post six</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Color theory for front-end developers.</p></div>
  </article>
</div>`,
    },
    {
      title: 'Add 3-column desktop layout',
      explanation: 'Add `lg:grid-cols-3` — on screens ≥1024 px, three columns appear. All three breakpoints coexist on a single element.',
      code: `<div class="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <article class="rounded-xl overflow-hidden shadow-sm bg-white md:col-span-2 lg:col-span-1">
    <div class="aspect-video bg-indigo-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post one — featured on tablet</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Utility-first CSS for modern web apps.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-purple-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post two</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Flexbox layout made simple and fast.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-pink-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post three</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Two-dimensional layouts with CSS Grid.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-amber-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post four</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Dark mode with a single class toggle.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-green-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post five</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Typography best practices for the web.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-cyan-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post six</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Color theory for front-end developers.</p></div>
  </article>
</div>`,
    },
  ],
  classes: [
    { name: 'grid-cols-1', effect: 'Single column (mobile)', css: 'grid-template-columns: repeat(1, minmax(0, 1fr))' },
    { name: 'md:grid-cols-2', effect: '2 columns at ≥768 px', css: '@media (min-width: 768px) { grid-template-columns: repeat(2, ...) }' },
    { name: 'lg:grid-cols-3', effect: '3 columns at ≥1024 px', css: '@media (min-width: 1024px) { grid-template-columns: repeat(3, ...) }' },
    { name: 'md:col-span-2', effect: 'Span 2 cols on tablet+', css: '@media (min-width: 768px) { grid-column: span 2 }' },
    { name: 'lg:col-span-1', effect: 'Reset to 1 col on desktop+', css: '@media (min-width: 1024px) { grid-column: span 1 }' },
  ],
  starter: `<div class="max-w-6xl mx-auto px-4 py-8">
  <article class="rounded-xl overflow-hidden shadow-sm bg-white mb-4">
    <div class="aspect-video bg-indigo-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post one</h2><p class="text-sm text-gray-500 mt-1">Utility-first CSS for modern web apps.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white mb-4">
    <div class="aspect-video bg-purple-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post two</h2><p class="text-sm text-gray-500 mt-1">Flexbox layout made simple and fast.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white mb-4">
    <div class="aspect-video bg-pink-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post three</h2><p class="text-sm text-gray-500 mt-1">Two-dimensional layouts with CSS Grid.</p></div>
  </article>
</div>`,
  solution: `<div class="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <article class="rounded-xl overflow-hidden shadow-sm bg-white md:col-span-2 lg:col-span-1">
    <div class="aspect-video bg-indigo-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post one</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Utility-first CSS for modern web apps.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-purple-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post two</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Flexbox layout made simple and fast.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-pink-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post three</h2><p class="text-sm text-gray-500 mt-1 line-clamp-2">Two-dimensional layouts with CSS Grid.</p></div>
  </article>
</div>`,
  challenge: {
    description: 'Add a centered "Load more" button below the grid with a spinner icon placeholder. The button should be `mt-8` below the grid.',
    hint: 'Add a `<div class="flex justify-center mt-8">` wrapping a `<button class="border border-gray-300 text-sm px-6 py-2.5 rounded-lg hover:bg-gray-50 flex items-center gap-2">Load more posts</button>`.',
    starter: `<div class="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-indigo-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post one</h2><p class="text-sm text-gray-500 mt-1">Utility-first CSS.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-purple-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post two</h2><p class="text-sm text-gray-500 mt-1">Flexbox basics.</p></div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-pink-100"></div>
    <div class="p-5"><h2 class="font-bold text-gray-900">Post three</h2><p class="text-sm text-gray-500 mt-1">CSS Grid layouts.</p></div>
  </article>
</div>`,
  },
}
