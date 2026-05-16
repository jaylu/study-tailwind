export default {
  slug: 'flexbox',
  concepts: [
    '`flex` makes a container a flex row by default. Children become flex items that sit side by side.',
    'The main axis is controlled by `justify-{value}` and the cross axis by `items-{value}`. `flex-col` flips the main axis to vertical.',
    '`gap-{n}` replaces the old margin-between-items trick — it adds consistent spacing in one class on the parent.',
    '`flex-1` makes a child grow to fill available space. `flex-none` prevents a child from growing or shrinking. These two together create a sidebar + content layout.',
  ],
  steps: [
    {
      title: 'Author row: flex items-center',
      explanation: 'Put an avatar and name/bio side by side using `flex items-center gap-3`. Without `items-center` the text aligns to the top of the avatar.',
      code: `<div class="flex items-center gap-3 p-4">
  <img src="https://i.pravatar.cc/40?img=1" class="w-10 h-10 rounded-full" alt="Avatar" />
  <div>
    <p class="font-semibold text-gray-900">Ada Lovelace</p>
    <p class="text-sm text-gray-500">Engineer & Writer</p>
  </div>
</div>`,
    },
    {
      title: 'Tag list: flex flex-wrap gap-2',
      explanation: '`flex flex-wrap gap-2` lines tags up in a row and wraps to the next line if they overflow — perfect for a variable-length list.',
      code: `<div class="p-4 space-y-4">
  <div class="flex items-center gap-3">
    <img src="https://i.pravatar.cc/40?img=1" class="w-10 h-10 rounded-full" alt="Avatar" />
    <div>
      <p class="font-semibold text-gray-900">Ada Lovelace</p>
      <p class="text-sm text-gray-500">Engineer & Writer</p>
    </div>
  </div>
  <div class="flex flex-wrap gap-2">
    <span class="bg-indigo-100 text-indigo-700 text-xs font-medium px-2 py-1 rounded-full">Tailwind</span>
    <span class="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">CSS</span>
    <span class="bg-amber-100 text-amber-700 text-xs font-medium px-2 py-1 rounded-full">Frontend</span>
    <span class="bg-rose-100 text-rose-700 text-xs font-medium px-2 py-1 rounded-full">Design</span>
  </div>
</div>`,
    },
    {
      title: 'Meta bar: justify-between',
      explanation: '`flex justify-between items-center` pushes the author to the left and the date+read-time to the right — the two sides of the bar.',
      code: `<div class="max-w-2xl mx-auto p-4 space-y-4">
  <div class="flex justify-between items-center">
    <div class="flex items-center gap-3">
      <img src="https://i.pravatar.cc/40?img=1" class="w-8 h-8 rounded-full" alt="Avatar" />
      <span class="font-medium text-gray-900 text-sm">Ada Lovelace</span>
    </div>
    <div class="flex items-center gap-3 text-sm text-gray-500">
      <span>June 1, 2025</span>
      <span class="bg-gray-100 px-2 py-0.5 rounded-full">5 min read</span>
    </div>
  </div>
  <div class="flex flex-wrap gap-2">
    <span class="bg-indigo-100 text-indigo-700 text-xs font-medium px-2 py-1 rounded-full">Tailwind</span>
    <span class="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">CSS</span>
  </div>
</div>`,
    },
    {
      title: 'Sidebar layout: flex-1 and flex-none',
      explanation: '`flex gap-8` on the wrapper makes content and sidebar sit side by side. `flex-1` on the content lets it grow. `w-64 flex-none` fixes the sidebar at 256 px.',
      code: `<div class="max-w-4xl mx-auto p-4 flex gap-8">
  <main class="flex-1 space-y-4">
    <h1 class="text-2xl font-bold text-gray-900">Getting started with Tailwind</h1>
    <p class="text-gray-700 leading-relaxed">Tailwind CSS is a utility-first framework packed with classes like flex, pt-4, text-center and rotate-90 that can be composed to build any design.</p>
  </main>
  <aside class="w-64 flex-none space-y-3">
    <h2 class="font-semibold text-gray-900">Popular Tags</h2>
    <div class="flex flex-wrap gap-2">
      <span class="bg-indigo-100 text-indigo-700 text-xs font-medium px-2 py-1 rounded-full">Tailwind</span>
      <span class="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">CSS</span>
      <span class="bg-amber-100 text-amber-700 text-xs font-medium px-2 py-1 rounded-full">Frontend</span>
    </div>
  </aside>
</div>`,
    },
  ],
  classes: [
    { name: 'flex', effect: 'Flex row container', css: 'display: flex' },
    { name: 'flex-col', effect: 'Vertical flex direction', css: 'flex-direction: column' },
    { name: 'justify-between', effect: 'Space items to edges', css: 'justify-content: space-between' },
    { name: 'justify-center', effect: 'Center items on main axis', css: 'justify-content: center' },
    { name: 'items-center', effect: 'Center items on cross axis', css: 'align-items: center' },
    { name: 'gap-4', effect: '16 px gap between items', css: 'gap: 1rem' },
    { name: 'flex-1', effect: 'Grow to fill remaining space', css: 'flex: 1 1 0%' },
    { name: 'flex-none', effect: 'No grow or shrink', css: 'flex: none' },
    { name: 'flex-wrap', effect: 'Wrap items to next line', css: 'flex-wrap: wrap' },
  ],
  starter: `<div class="p-4 space-y-4">
  <div>
    <img src="https://i.pravatar.cc/40?img=1" alt="Avatar" />
    <div>
      <p>Ada Lovelace</p>
      <p>Engineer & Writer</p>
    </div>
  </div>
  <div>
    <span>Tailwind</span>
    <span>CSS</span>
    <span>Frontend</span>
    <span>Design</span>
  </div>
</div>`,
  solution: `<div class="max-w-4xl mx-auto p-4 flex gap-8">
  <main class="flex-1 space-y-4">
    <div class="flex justify-between items-center">
      <div class="flex items-center gap-3">
        <img src="https://i.pravatar.cc/40?img=1" class="w-8 h-8 rounded-full" alt="Avatar" />
        <span class="font-medium text-gray-900 text-sm">Ada Lovelace</span>
      </div>
      <div class="flex items-center gap-3 text-sm text-gray-500">
        <span>June 1, 2025</span>
        <span class="bg-gray-100 px-2 py-0.5 rounded-full">5 min read</span>
      </div>
    </div>
    <div class="flex flex-wrap gap-2">
      <span class="bg-indigo-100 text-indigo-700 text-xs font-medium px-2 py-1 rounded-full">Tailwind</span>
      <span class="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">CSS</span>
    </div>
  </main>
  <aside class="w-64 flex-none">
    <h2 class="font-semibold text-gray-900 mb-3">Popular Tags</h2>
    <div class="flex flex-wrap gap-2">
      <span class="bg-amber-100 text-amber-700 text-xs font-medium px-2 py-1 rounded-full">Frontend</span>
    </div>
  </aside>
</div>`,
  challenge: {
    description: 'Build a "social share" row with three icon buttons on the left and a "Copy link" button pushed to the far right.',
    hint: 'Use `flex justify-between items-center`. The icon group is `flex gap-2`. The copy button gets `ml-auto` or just lives at the end of the flex container.',
    starter: `<div class="max-w-xl mx-auto p-4 border-t border-gray-200 mt-8">
  <div>
    <button class="p-2 rounded-lg hover:bg-gray-100 text-gray-500">𝕏</button>
    <button class="p-2 rounded-lg hover:bg-gray-100 text-gray-500">in</button>
    <button class="p-2 rounded-lg hover:bg-gray-100 text-gray-500">🔗</button>
    <button class="border border-gray-300 text-sm px-3 py-1.5 rounded-lg hover:bg-gray-50">Copy link</button>
  </div>
</div>`,
  },
}
