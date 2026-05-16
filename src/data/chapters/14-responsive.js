export default {
  slug: 'responsive',
  concepts: [
    'Tailwind is mobile-first. Classes without a prefix apply at all sizes. Prefixed classes (`sm:`, `md:`, `lg:`, `xl:`) apply at that breakpoint and above, overriding the base.',
    'Breakpoints: `sm` 640 px · `md` 768 px · `lg` 1024 px · `xl` 1280 px · `2xl` 1536 px.',
    '`hidden md:flex` hides something on mobile and shows it on md+. `md:hidden` is the inverse — show on mobile, hide on md+.',
    'Think mobile-first: start with the mobile layout (no prefix), then layer on overrides for larger screens.',
  ],
  steps: [
    {
      title: 'Responsive header: hide nav on mobile',
      explanation: 'Add `hidden md:flex` to the `<nav>` — it disappears on mobile and reappears as a flex row on tablet+. Add a hamburger `<button class="md:hidden">` that shows only on mobile.',
      code: `<header class="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b border-gray-100">
  <div class="max-w-5xl mx-auto flex justify-between items-center px-4 md:px-6 py-4">
    <span class="text-xl font-bold text-indigo-600">TailwindPath</span>
    <nav class="hidden md:flex gap-8 text-sm font-medium text-gray-600">
      <a href="#" class="hover:text-gray-900 transition-colors">Home</a>
      <a href="#" class="hover:text-gray-900 transition-colors">Blog</a>
      <a href="#" class="hover:text-gray-900 transition-colors">About</a>
    </nav>
    <button class="md:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-600">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
      </svg>
    </button>
    <button class="hidden md:block bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">Get started</button>
  </div>
</header>`,
    },
    {
      title: 'Responsive hero: scale type and padding',
      explanation: '`py-12 md:py-24` gives smaller padding on mobile. `text-3xl md:text-5xl` uses a smaller headline on mobile and scales up at md+.',
      code: `<section class="py-12 md:py-24 text-center px-4 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
  <h1 class="text-3xl md:text-5xl font-bold leading-tight max-w-2xl mx-auto">
    Learn Tailwind CSS by building a real blog
  </h1>
  <p class="mt-4 text-base md:text-lg text-indigo-100 max-w-xl mx-auto">
    Hands-on lessons for developers who already know CSS.
  </p>
  <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-8 px-4">
    <a href="#" class="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-xl hover:bg-indigo-50 transition-colors">
      Start learning
    </a>
    <a href="#" class="border-2 border-white/40 text-white px-6 py-3 rounded-xl hover:bg-white/10 transition-colors">
      View playground
    </a>
  </div>
</section>`,
    },
    {
      title: 'Responsive card grid',
      explanation: '`grid-cols-1 md:grid-cols-2 lg:grid-cols-3` — one column on mobile, two on tablet, three on desktop.',
      code: `<div class="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-indigo-100"></div>
    <div class="p-4 md:p-5">
      <h2 class="font-bold text-gray-900">Post one</h2>
      <p class="text-sm text-gray-500 mt-1 line-clamp-2">Utility-first CSS for modern web apps.</p>
    </div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-purple-100"></div>
    <div class="p-4 md:p-5">
      <h2 class="font-bold text-gray-900">Post two</h2>
      <p class="text-sm text-gray-500 mt-1 line-clamp-2">Flexbox layout made simple and fast.</p>
    </div>
  </article>
  <article class="rounded-xl overflow-hidden shadow-sm bg-white">
    <div class="aspect-video bg-pink-100"></div>
    <div class="p-4 md:p-5">
      <h2 class="font-bold text-gray-900">Post three</h2>
      <p class="text-sm text-gray-500 mt-1 line-clamp-2">Two-dimensional layouts with CSS Grid.</p>
    </div>
  </article>
</div>`,
    },
    {
      title: 'Responsive footer',
      explanation: '`grid-cols-1 sm:grid-cols-2 md:grid-cols-4` stacks footer columns on mobile, goes to 2 at sm, and 4 at md+.',
      code: `<footer class="bg-gray-900 text-gray-300">
  <div class="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
    <div class="sm:col-span-2 md:col-span-1">
      <p class="text-white font-bold text-lg">TailwindPath</p>
      <p class="mt-2 text-sm">Learn Tailwind CSS by building a real blog.</p>
    </div>
    <div>
      <h3 class="text-white font-semibold text-sm mb-4">Topics</h3>
      <ul class="space-y-2 text-sm">
        <li><a href="#" class="hover:text-white transition-colors">Flexbox</a></li>
        <li><a href="#" class="hover:text-white transition-colors">Grid</a></li>
      </ul>
    </div>
    <div>
      <h3 class="text-white font-semibold text-sm mb-4">Company</h3>
      <ul class="space-y-2 text-sm">
        <li><a href="#" class="hover:text-white transition-colors">About</a></li>
        <li><a href="#" class="hover:text-white transition-colors">GitHub</a></li>
      </ul>
    </div>
    <div>
      <h3 class="text-white font-semibold text-sm mb-4">Newsletter</h3>
      <form class="flex gap-2">
        <input type="email" placeholder="you@example.com" class="bg-gray-800 rounded-lg px-3 py-2 text-sm flex-1 text-white placeholder-gray-500 border border-gray-700" />
        <button class="bg-indigo-600 text-white text-sm px-3 py-2 rounded-lg hover:bg-indigo-700 transition-colors">Go</button>
      </form>
    </div>
  </div>
</footer>`,
    },
    {
      title: 'Mobile sticky CTA bar',
      explanation: '`fixed bottom-0 inset-x-0 md:hidden` creates a bar that sticks to the bottom of the viewport on mobile only. Disappears on tablet+.',
      code: `<!-- Page content above -->
<div class="h-24"></div>

<!-- Mobile-only sticky CTA -->
<div class="fixed bottom-0 inset-x-0 md:hidden bg-indigo-600 text-white flex justify-between items-center px-4 py-3 z-50">
  <p class="text-sm font-medium">Ready to start learning?</p>
  <a href="#" class="bg-white text-indigo-600 text-sm font-semibold px-4 py-2 rounded-lg hover:bg-indigo-50 transition-colors">
    Start free
  </a>
</div>`,
    },
  ],
  classes: [
    { name: 'hidden md:flex', effect: 'Hide on mobile, flex on md+', css: '@media (min-width: 768px) { display: flex }' },
    { name: 'md:hidden', effect: 'Show on mobile, hide on md+', css: '@media (min-width: 768px) { display: none }' },
    { name: 'text-3xl md:text-5xl', effect: 'Scale font size at breakpoint', css: 'font-size overridden at 768 px+' },
    { name: 'py-12 md:py-24', effect: 'Scale padding at breakpoint', css: 'padding-top/bottom overridden at 768 px+' },
    { name: 'flex-col sm:flex-row', effect: 'Stack on mobile, row at sm+', css: 'flex-direction overridden at 640 px+' },
    { name: 'fixed bottom-0 inset-x-0', effect: 'Stick to bottom edge', css: 'position: fixed; bottom: 0; left: 0; right: 0' },
  ],
  starter: `<div class="min-h-screen">
  <header class="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b border-gray-100">
    <div class="max-w-5xl mx-auto flex justify-between items-center px-6 py-4">
      <span class="text-xl font-bold text-indigo-600">TailwindPath</span>
      <nav class="flex gap-8 text-sm font-medium text-gray-600">
        <a href="#">Home</a>
        <a href="#">Blog</a>
        <a href="#">About</a>
      </nav>
      <button class="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg">Get started</button>
    </div>
  </header>
  <section class="py-24 text-center px-4 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
    <h1 class="text-5xl font-bold leading-tight max-w-2xl mx-auto">Learn Tailwind CSS by building a real blog</h1>
    <p class="mt-4 text-lg text-indigo-100 max-w-xl mx-auto">Hands-on lessons for developers who already know CSS.</p>
    <div class="flex gap-4 justify-center mt-8">
      <a href="#" class="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-xl">Start learning</a>
      <a href="#" class="border-2 border-white/40 text-white px-6 py-3 rounded-xl">View playground</a>
    </div>
  </section>
</div>`,
  solution: `<div class="min-h-screen">
  <header class="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b border-gray-100">
    <div class="max-w-5xl mx-auto flex justify-between items-center px-4 md:px-6 py-4">
      <span class="text-xl font-bold text-indigo-600">TailwindPath</span>
      <nav class="hidden md:flex gap-8 text-sm font-medium text-gray-600">
        <a href="#" class="hover:text-gray-900 transition-colors">Home</a>
        <a href="#" class="hover:text-gray-900 transition-colors">Blog</a>
        <a href="#" class="hover:text-gray-900 transition-colors">About</a>
      </nav>
      <button class="md:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-600">☰</button>
      <button class="hidden md:block bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700">Get started</button>
    </div>
  </header>
  <section class="py-12 md:py-24 text-center px-4 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
    <h1 class="text-3xl md:text-5xl font-bold leading-tight max-w-2xl mx-auto">Learn Tailwind CSS by building a real blog</h1>
    <p class="mt-4 text-base md:text-lg text-indigo-100 max-w-xl mx-auto">Hands-on lessons for developers who already know CSS.</p>
    <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-8 px-4">
      <a href="#" class="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-xl">Start learning</a>
      <a href="#" class="border-2 border-white/40 text-white px-6 py-3 rounded-xl">View playground</a>
    </div>
  </section>
  <div class="fixed bottom-0 inset-x-0 md:hidden bg-indigo-600 text-white flex justify-between items-center px-4 py-3 z-50">
    <p class="text-sm font-medium">Ready to start?</p>
    <a href="#" class="bg-white text-indigo-600 text-sm font-semibold px-4 py-2 rounded-lg">Start free</a>
  </div>
</div>`,
  challenge: {
    description: 'Add `pb-16 md:pb-0` to the `<section>` so mobile content isn\'t hidden behind the fixed CTA bar. Then add a "dismiss" × button to the CTA bar.',
    hint: 'Add `pb-16 md:pb-0` to the section. In the CTA bar, add a `<button class="text-white/70 hover:text-white ml-2 text-lg">×</button>` at the end.',
    starter: `<div class="min-h-screen">
  <header class="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b border-gray-100">
    <div class="max-w-5xl mx-auto flex justify-between items-center px-4 md:px-6 py-4">
      <span class="text-xl font-bold text-indigo-600">TailwindPath</span>
      <nav class="hidden md:flex gap-8 text-sm font-medium text-gray-600">
        <a href="#">Home</a><a href="#">Blog</a><a href="#">About</a>
      </nav>
      <button class="md:hidden p-2 text-gray-600">☰</button>
    </div>
  </header>
  <section class="py-12 md:py-24 text-center px-4 bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
    <h1 class="text-3xl md:text-5xl font-bold">Learn Tailwind CSS</h1>
    <p class="mt-4 text-indigo-100">Build a real blog in 14 chapters.</p>
  </section>
  <div class="fixed bottom-0 inset-x-0 md:hidden bg-indigo-600 text-white flex justify-between items-center px-4 py-3 z-50">
    <p class="text-sm font-medium">Ready to start learning?</p>
    <a href="#" class="bg-white text-indigo-600 text-sm font-semibold px-4 py-2 rounded-lg">Start free</a>
  </div>
</div>`,
  },
}
