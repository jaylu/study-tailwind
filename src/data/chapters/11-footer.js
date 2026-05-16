export default {
  slug: 'footer',
  concepts: [
    '`bg-gray-900 text-gray-300` sets a dark background with muted light text — the standard dark footer on a light page.',
    '`grid grid-cols-2 md:grid-cols-4 gap-8` arranges footer columns responsively — 2 on mobile, 4 on tablet+.',
    '`space-y-2` on each link list adds consistent vertical gap between links without touching individual items.',
    '`border-t border-gray-800 mt-12 pt-8` separates the copyright bar from the link columns.',
  ],
  steps: [
    {
      title: 'Plain footer structure',
      explanation: 'Four column groups (Blog, Topics, Company, Newsletter) and a copyright bar — all unstyled.',
      code: `<footer>
  <div>
    <div>
      <p>TailwindPath</p>
      <p>Learn Tailwind CSS by building a real blog.</p>
    </div>
    <div>
      <h3>Topics</h3>
      <ul>
        <li><a href="#">Flexbox</a></li>
        <li><a href="#">Grid</a></li>
        <li><a href="#">Typography</a></li>
      </ul>
    </div>
    <div>
      <h3>Company</h3>
      <ul>
        <li><a href="#">About</a></li>
        <li><a href="#">Blog</a></li>
        <li><a href="#">GitHub</a></li>
      </ul>
    </div>
    <div>
      <h3>Newsletter</h3>
      <p>Get new chapters in your inbox.</p>
      <form>
        <input type="email" placeholder="you@example.com" />
        <button type="submit">Subscribe</button>
      </form>
    </div>
  </div>
  <div>
    <p>© 2025 TailwindPath. All rights reserved.</p>
  </div>
</footer>`,
    },
    {
      title: 'Dark background and text',
      explanation: '`bg-gray-900 text-gray-300` on the footer sets the dark palette. `max-w-6xl mx-auto px-6 py-16` constrains and pads the inner content.',
      code: `<footer class="bg-gray-900 text-gray-300">
  <div class="max-w-6xl mx-auto px-6 py-16">
    <div>
      <p>TailwindPath</p>
      <p>Learn Tailwind CSS by building a real blog.</p>
    </div>
    <div>
      <h3>Topics</h3>
      <ul><li><a href="#">Flexbox</a></li><li><a href="#">Grid</a></li></ul>
    </div>
    <div>
      <h3>Company</h3>
      <ul><li><a href="#">About</a></li><li><a href="#">GitHub</a></li></ul>
    </div>
    <div>
      <h3>Newsletter</h3>
      <form><input type="email" placeholder="you@example.com" /><button>Subscribe</button></form>
    </div>
  </div>
  <div>
    <p>© 2025 TailwindPath. All rights reserved.</p>
  </div>
</footer>`,
    },
    {
      title: 'Grid layout for columns',
      explanation: 'Add `grid grid-cols-2 md:grid-cols-4 gap-8` to the columns wrapper. All four column blocks snap into a responsive grid.',
      code: `<footer class="bg-gray-900 text-gray-300">
  <div class="max-w-6xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
    <div class="col-span-2 md:col-span-1">
      <p class="text-white font-bold text-lg">TailwindPath</p>
      <p class="mt-2 text-sm">Learn Tailwind CSS by building a real blog.</p>
    </div>
    <div>
      <h3>Topics</h3>
      <ul><li><a href="#">Flexbox</a></li><li><a href="#">Grid</a></li><li><a href="#">Typography</a></li></ul>
    </div>
    <div>
      <h3>Company</h3>
      <ul><li><a href="#">About</a></li><li><a href="#">Blog</a></li><li><a href="#">GitHub</a></li></ul>
    </div>
    <div>
      <h3>Newsletter</h3>
      <p>Get new chapters in your inbox.</p>
      <form><input type="email" placeholder="you@example.com" /><button>Subscribe</button></form>
    </div>
  </div>
  <div class="max-w-6xl mx-auto px-6">
    <p>© 2025 TailwindPath. All rights reserved.</p>
  </div>
</footer>`,
    },
    {
      title: 'Style headings, links, and the copyright bar',
      explanation: 'Column headings get `text-white font-semibold text-sm mb-4`. Link lists get `space-y-2 text-sm`. Links get `hover:text-white transition-colors`. The copyright bar gets `border-t border-gray-800 mt-12 pt-8 flex justify-between items-center text-sm`.',
      code: `<footer class="bg-gray-900 text-gray-300">
  <div class="max-w-6xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
    <div class="col-span-2 md:col-span-1">
      <p class="text-white font-bold text-lg">TailwindPath</p>
      <p class="mt-2 text-sm leading-relaxed">Learn Tailwind CSS by building a real blog, one chapter at a time.</p>
    </div>
    <div>
      <h3 class="text-white font-semibold text-sm mb-4">Topics</h3>
      <ul class="space-y-2 text-sm">
        <li><a href="#" class="hover:text-white transition-colors">Flexbox</a></li>
        <li><a href="#" class="hover:text-white transition-colors">Grid</a></li>
        <li><a href="#" class="hover:text-white transition-colors">Typography</a></li>
      </ul>
    </div>
    <div>
      <h3 class="text-white font-semibold text-sm mb-4">Company</h3>
      <ul class="space-y-2 text-sm">
        <li><a href="#" class="hover:text-white transition-colors">About</a></li>
        <li><a href="#" class="hover:text-white transition-colors">Blog</a></li>
        <li><a href="#" class="hover:text-white transition-colors">GitHub</a></li>
      </ul>
    </div>
    <div>
      <h3 class="text-white font-semibold text-sm mb-4">Newsletter</h3>
      <p class="text-sm mb-3">Get new chapters in your inbox.</p>
      <form class="flex gap-2">
        <input type="email" placeholder="you@example.com" class="bg-gray-800 rounded-lg px-3 py-2 text-sm flex-1 text-white placeholder-gray-500 border border-gray-700 focus:outline-none focus:border-indigo-500" />
        <button class="bg-indigo-600 text-white text-sm px-3 py-2 rounded-lg hover:bg-indigo-700 transition-colors">Go</button>
      </form>
    </div>
  </div>
  <div class="max-w-6xl mx-auto px-6 border-t border-gray-800 mt-0 pt-8 pb-8 flex justify-between items-center text-sm">
    <p>© 2025 TailwindPath. All rights reserved.</p>
    <p class="text-gray-500">Built with Tailwind CSS</p>
  </div>
</footer>`,
    },
  ],
  classes: [
    { name: 'bg-gray-900', effect: 'Very dark background', css: 'background-color: #111827' },
    { name: 'text-gray-300', effect: 'Light gray text', css: 'color: #d1d5db' },
    { name: 'grid-cols-4', effect: '4 equal columns', css: 'grid-template-columns: repeat(4, minmax(0, 1fr))' },
    { name: 'space-y-2', effect: '8 px gap between children', css: '> * + * { margin-top: 0.5rem }' },
    { name: 'border-t', effect: 'Top border only', css: 'border-top-width: 1px' },
    { name: 'border-gray-800', effect: 'Very dark border', css: 'border-color: #1f2937' },
    { name: 'placeholder-gray-500', effect: 'Gray input placeholder', css: '&::placeholder { color: #6b7280 }' },
  ],
  starter: `<footer>
  <div>
    <div>
      <p>TailwindPath</p>
      <p>Learn Tailwind CSS by building a real blog.</p>
    </div>
    <div>
      <h3>Topics</h3>
      <ul>
        <li><a href="#">Flexbox</a></li>
        <li><a href="#">Grid</a></li>
        <li><a href="#">Typography</a></li>
      </ul>
    </div>
    <div>
      <h3>Company</h3>
      <ul>
        <li><a href="#">About</a></li>
        <li><a href="#">Blog</a></li>
        <li><a href="#">GitHub</a></li>
      </ul>
    </div>
    <div>
      <h3>Newsletter</h3>
      <p>Get new chapters in your inbox.</p>
      <form>
        <input type="email" placeholder="you@example.com" />
        <button type="submit">Subscribe</button>
      </form>
    </div>
  </div>
  <div>
    <p>© 2025 TailwindPath. All rights reserved.</p>
  </div>
</footer>`,
  solution: `<footer class="bg-gray-900 text-gray-300">
  <div class="max-w-6xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
    <div class="col-span-2 md:col-span-1">
      <p class="text-white font-bold text-lg">TailwindPath</p>
      <p class="mt-2 text-sm leading-relaxed">Learn Tailwind CSS by building a real blog.</p>
    </div>
    <div>
      <h3 class="text-white font-semibold text-sm mb-4">Topics</h3>
      <ul class="space-y-2 text-sm">
        <li><a href="#" class="hover:text-white transition-colors">Flexbox</a></li>
        <li><a href="#" class="hover:text-white transition-colors">Grid</a></li>
        <li><a href="#" class="hover:text-white transition-colors">Typography</a></li>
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
  <div class="max-w-6xl mx-auto px-6 border-t border-gray-800 pt-8 pb-8 flex justify-between items-center text-sm">
    <p>© 2025 TailwindPath.</p>
    <p class="text-gray-500">Built with Tailwind CSS</p>
  </div>
</footer>`,
  challenge: {
    description: 'Make the "About" (brand) column span 2 columns on md+ with `md:col-span-2`. Update the grid to `md:grid-cols-5` to accommodate the wider brand column.',
    hint: 'Change `md:grid-cols-4` to `md:grid-cols-5` on the grid wrapper. Add `md:col-span-2` to the brand column div (removing `md:col-span-1`).',
    starter: `<footer class="bg-gray-900 text-gray-300">
  <div class="max-w-6xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
    <div class="col-span-2 md:col-span-1">
      <p class="text-white font-bold text-lg">TailwindPath</p>
      <p class="mt-2 text-sm">Learn Tailwind CSS by building a real blog, one chapter at a time.</p>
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
      </ul>
    </div>
    <div>
      <h3 class="text-white font-semibold text-sm mb-4">Newsletter</h3>
      <form class="flex gap-2">
        <input type="email" placeholder="you@example.com" class="bg-gray-800 rounded-lg px-3 py-2 text-sm flex-1 text-white placeholder-gray-500 border border-gray-700" />
        <button class="bg-indigo-600 text-white text-sm px-3 py-2 rounded-lg">Go</button>
      </form>
    </div>
  </div>
</footer>`,
  },
}
