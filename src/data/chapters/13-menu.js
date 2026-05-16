export default {
  slug: 'menu',
  concepts: [
    '`relative` on the trigger container and `absolute top-full left-0` on the dropdown — the dropdown positions itself relative to the nearest `relative` ancestor.',
    '`group` on the trigger `<li>` and `group-hover:` on the dropdown lets the parent\'s hover state show or animate the child — all in CSS, no JavaScript.',
    '`hidden group-hover:block` is the simplest show/hide. For a smoother feel, replace it with opacity + translate transitions.',
    '`z-50` ensures the dropdown renders above everything else on the page. `shadow-lg ring-1 ring-black/5` creates a realistic floating panel appearance.',
  ],
  steps: [
    {
      title: 'Plain nav — no dropdown',
      explanation: 'A nav with three links. "Topics" will become the dropdown trigger.',
      code: `<nav class="flex gap-6 text-sm font-medium text-gray-700 p-4">
  <a href="#" class="hover:text-gray-900">Home</a>
  <div>
    <a href="#" class="hover:text-gray-900">Topics</a>
    <ul>
      <li><a href="#">Flexbox</a></li>
      <li><a href="#">Grid</a></li>
      <li><a href="#">Typography</a></li>
      <li><a href="#">Colors</a></li>
    </ul>
  </div>
  <a href="#" class="hover:text-gray-900">About</a>
</nav>`,
    },
    {
      title: 'Add relative + group to the trigger',
      explanation: '`relative` on the wrapper div anchors the dropdown. `group` enables `group-hover:` on its descendants.',
      code: `<nav class="flex gap-6 text-sm font-medium text-gray-700 p-4">
  <a href="#" class="hover:text-gray-900">Home</a>
  <div class="relative group">
    <a href="#" class="hover:text-gray-900 flex items-center gap-1">
      Topics
      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
    </a>
    <ul>
      <li><a href="#">Flexbox</a></li>
      <li><a href="#">Grid</a></li>
      <li><a href="#">Typography</a></li>
      <li><a href="#">Colors</a></li>
    </ul>
  </div>
  <a href="#" class="hover:text-gray-900">About</a>
</nav>`,
    },
    {
      title: 'Position and show the dropdown',
      explanation: '`absolute top-full left-0 hidden group-hover:block` places the dropdown below the trigger and shows it on hover.',
      code: `<nav class="flex gap-6 text-sm font-medium text-gray-700 p-4">
  <a href="#" class="hover:text-gray-900">Home</a>
  <div class="relative group">
    <a href="#" class="hover:text-gray-900 flex items-center gap-1">
      Topics
      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
    </a>
    <ul class="absolute top-full left-0 hidden group-hover:block min-w-48 bg-white rounded-xl shadow-lg ring-1 ring-black/5 py-1 z-50 mt-1">
      <li><a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Flexbox</a></li>
      <li><a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Grid</a></li>
      <li><a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Typography</a></li>
      <li><a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Colors</a></li>
    </ul>
  </div>
  <a href="#" class="hover:text-gray-900">About</a>
</nav>`,
    },
    {
      title: 'Add animated entrance',
      explanation: 'Replace `hidden group-hover:block` with opacity + translate classes for a smooth fade-and-slide entrance. `pointer-events-none group-hover:pointer-events-auto` prevents clicks on the invisible dropdown.',
      code: `<nav class="flex gap-6 text-sm font-medium text-gray-700 p-4">
  <a href="#" class="hover:text-gray-900">Home</a>
  <div class="relative group">
    <a href="#" class="hover:text-gray-900 flex items-center gap-1">
      Topics
      <svg class="w-3 h-3 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
    </a>
    <ul class="absolute top-full left-0 min-w-48 bg-white rounded-xl shadow-lg ring-1 ring-black/5 py-1 z-50 mt-1
               opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0
               pointer-events-none group-hover:pointer-events-auto transition-all duration-150">
      <li><a href="#" class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">📐 Flexbox</a></li>
      <li><a href="#" class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">⊞ Grid</a></li>
      <li class="border-t border-gray-100 my-1"></li>
      <li><a href="#" class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">🔤 Typography</a></li>
      <li><a href="#" class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">🎨 Colors</a></li>
    </ul>
  </div>
  <a href="#" class="hover:text-gray-900">About</a>
</nav>`,
    },
  ],
  classes: [
    { name: 'relative', effect: 'Position anchor for children', css: 'position: relative' },
    { name: 'absolute top-full', effect: 'Below the parent', css: 'position: absolute; top: 100%' },
    { name: 'group', effect: 'Hover group parent', css: '(no output — enables group-hover:)' },
    { name: 'group-hover:block', effect: 'Show on parent hover', css: '.group:hover .el { display: block }' },
    { name: 'hidden', effect: 'Display none', css: 'display: none' },
    { name: 'z-50', effect: 'High stacking order', css: 'z-index: 50' },
    { name: 'ring-1 ring-black/5', effect: 'Subtle outline shadow', css: 'box-shadow: 0 0 0 1px rgb(0 0 0 / 0.05)' },
    { name: 'shadow-lg', effect: 'Large drop shadow', css: 'box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1)' },
    { name: 'opacity-0 group-hover:opacity-100', effect: 'Fade in on parent hover', css: 'opacity transitions via .group:hover' },
  ],
  starter: `<nav class="flex gap-6 text-sm font-medium text-gray-700 p-4">
  <a href="#" class="hover:text-gray-900">Home</a>
  <div>
    <a href="#" class="hover:text-gray-900">Topics</a>
    <ul>
      <li><a href="#">Flexbox</a></li>
      <li><a href="#">Grid</a></li>
      <li><a href="#">Typography</a></li>
      <li><a href="#">Colors</a></li>
    </ul>
  </div>
  <a href="#" class="hover:text-gray-900">About</a>
</nav>`,
  solution: `<nav class="flex gap-6 text-sm font-medium text-gray-700 p-4">
  <a href="#" class="hover:text-gray-900">Home</a>
  <div class="relative group">
    <a href="#" class="hover:text-gray-900 flex items-center gap-1">
      Topics
      <svg class="w-3 h-3 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
    </a>
    <ul class="absolute top-full left-0 min-w-48 bg-white rounded-xl shadow-lg ring-1 ring-black/5 py-1 z-50 mt-1 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 pointer-events-none group-hover:pointer-events-auto transition-all duration-150">
      <li><a href="#" class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">📐 Flexbox</a></li>
      <li><a href="#" class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">⊞ Grid</a></li>
      <li class="border-t border-gray-100 my-1"></li>
      <li><a href="#" class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">🔤 Typography</a></li>
      <li><a href="#" class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">🎨 Colors</a></li>
    </ul>
  </div>
  <a href="#" class="hover:text-gray-900">About</a>
</nav>`,
  challenge: {
    description: 'Add a "Design" category to the dropdown with a small colored dot (`w-2 h-2 rounded-full bg-pink-400`) before the label.',
    hint: 'Add a new `<li>` with `<a class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"><span class="w-2 h-2 rounded-full bg-pink-400"></span> Design</a>`.',
    starter: `<nav class="flex gap-6 text-sm font-medium text-gray-700 p-8">
  <a href="#" class="hover:text-gray-900">Home</a>
  <div class="relative group">
    <a href="#" class="hover:text-gray-900 flex items-center gap-1">
      Topics
      <svg class="w-3 h-3 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
    </a>
    <ul class="absolute top-full left-0 min-w-48 bg-white rounded-xl shadow-lg ring-1 ring-black/5 py-1 z-50 mt-1 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 pointer-events-none group-hover:pointer-events-auto transition-all duration-150">
      <li><a href="#" class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">📐 Flexbox</a></li>
      <li><a href="#" class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">⊞ Grid</a></li>
      <li class="border-t border-gray-100 my-1"></li>
      <li><a href="#" class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">🔤 Typography</a></li>
    </ul>
  </div>
  <a href="#" class="hover:text-gray-900">About</a>
</nav>`,
  },
}
