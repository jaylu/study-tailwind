export default {
  slug: 'colors',
  concepts: [
    'Tailwind ships a full color palette: gray, red, orange, amber, yellow, lime, green, emerald, teal, cyan, sky, blue, indigo, violet, purple, fuchsia, pink, and rose. Each has shades from 50 (near-white) to 950 (near-black).',
    'The same color names apply to text (`text-`), backgrounds (`bg-`), borders (`border-`), and rings (`ring-`).',
    'The opacity modifier lets you use any color at any opacity: `bg-indigo-500/20` = 20% opacity indigo. No need to define a custom CSS variable.',
    'Gradients use three classes together: `bg-gradient-to-{direction}`, `from-{color}`, and optionally `via-{color}` and `to-{color}`.',
  ],
  steps: [
    {
      title: 'Add a page background',
      explanation: '`bg-gray-50` gives the page a very light gray — just enough contrast that a white card will "pop" off it.',
      code: `<body class="bg-gray-50 min-h-screen p-8">
  <article class="max-w-2xl mx-auto px-6 py-8 space-y-4">
    <span class="uppercase tracking-widest text-xs font-semibold">Technology</span>
    <h1 class="text-3xl font-bold leading-tight">Getting started with Tailwind CSS</h1>
    <p class="text-sm">June 1, 2025 · by Ada Lovelace</p>
    <p class="text-base leading-relaxed">Tailwind CSS is a utility-first framework.</p>
  </article>
</body>`,
    },
    {
      title: 'Lift the article onto a white card',
      explanation: '`bg-white rounded-2xl shadow-sm` makes the article a card that floats above the gray page background.',
      code: `<body class="bg-gray-50 min-h-screen p-8">
  <article class="max-w-2xl mx-auto px-6 py-8 space-y-4 bg-white rounded-2xl shadow-sm">
    <span class="uppercase tracking-widest text-xs font-semibold">Technology</span>
    <h1 class="text-3xl font-bold leading-tight">Getting started with Tailwind CSS</h1>
    <p class="text-sm">June 1, 2025 · by Ada Lovelace</p>
    <p class="text-base leading-relaxed">Tailwind CSS is a utility-first framework.</p>
  </article>
</body>`,
    },
    {
      title: 'Color the category badge',
      explanation: '`bg-indigo-100 text-indigo-700 rounded-full px-2 py-0.5` turns the plain category label into a tinted pill badge.',
      code: `<body class="bg-gray-50 min-h-screen p-8">
  <article class="max-w-2xl mx-auto px-6 py-8 space-y-4 bg-white rounded-2xl shadow-sm">
    <span class="uppercase tracking-widest text-xs font-semibold bg-indigo-100 text-indigo-700 rounded-full px-2 py-0.5">Technology</span>
    <h1 class="text-3xl font-bold leading-tight text-gray-900">Getting started with Tailwind CSS</h1>
    <p class="text-sm text-gray-500">June 1, 2025 · by Ada Lovelace</p>
    <p class="text-base leading-relaxed text-gray-700">Tailwind CSS is a utility-first framework.</p>
  </article>
</body>`,
    },
    {
      title: 'Add a gradient hero banner',
      explanation: '`bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500` creates a colorful diagonal gradient. `text-white` makes all text inside it white.',
      code: `<body class="bg-gray-50 min-h-screen">
  <div class="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white text-center py-16 px-4">
    <h2 class="text-4xl font-bold">The Modern CSS Framework</h2>
    <p class="mt-3 text-indigo-100 text-lg">Build anything. Style everything.</p>
  </div>
  <div class="p-8">
    <article class="max-w-2xl mx-auto px-6 py-8 space-y-4 bg-white rounded-2xl shadow-sm">
      <span class="uppercase tracking-widest text-xs font-semibold bg-indigo-100 text-indigo-700 rounded-full px-2 py-0.5">Technology</span>
      <h1 class="text-3xl font-bold leading-tight text-gray-900">Getting started with Tailwind CSS</h1>
      <p class="text-sm text-gray-500">June 1, 2025 · by Ada Lovelace</p>
      <p class="text-base leading-relaxed text-gray-700">Tailwind CSS is a utility-first framework.</p>
    </article>
  </div>
</body>`,
    },
    {
      title: 'Use opacity modifier',
      explanation: 'Add `border border-indigo-500/30` to the article card. The `/30` modifier makes the border just 30% opaque — a subtle colored accent.',
      code: `<body class="bg-gray-50 min-h-screen">
  <div class="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white text-center py-16 px-4">
    <h2 class="text-4xl font-bold">The Modern CSS Framework</h2>
    <p class="mt-3 text-indigo-100 text-lg">Build anything. Style everything.</p>
  </div>
  <div class="p-8">
    <article class="max-w-2xl mx-auto px-6 py-8 space-y-4 bg-white rounded-2xl shadow-sm border border-indigo-500/30">
      <span class="uppercase tracking-widest text-xs font-semibold bg-indigo-100 text-indigo-700 rounded-full px-2 py-0.5">Technology</span>
      <h1 class="text-3xl font-bold leading-tight text-gray-900">Getting started with Tailwind CSS</h1>
      <p class="text-sm text-gray-500">June 1, 2025 · by Ada Lovelace</p>
      <p class="text-base leading-relaxed text-gray-700">Tailwind CSS is a utility-first framework.</p>
    </article>
  </div>
</body>`,
    },
  ],
  classes: [
    { name: 'bg-gray-50', effect: 'Very light gray background', css: 'background-color: #f9fafb' },
    { name: 'text-indigo-600', effect: 'Indigo text', css: 'color: #4f46e5' },
    { name: 'bg-indigo-100', effect: 'Light indigo background', css: 'background-color: #e0e7ff' },
    { name: 'border-gray-200', effect: 'Light gray border', css: 'border-color: #e5e7eb' },
    { name: 'bg-indigo-500/20', effect: '20% opacity indigo bg', css: 'background-color: rgb(99 102 241 / 0.2)' },
    { name: 'bg-gradient-to-br', effect: 'Diagonal gradient', css: 'background-image: linear-gradient(to bottom right, ...)' },
    { name: 'from-indigo-600', effect: 'Gradient start color', css: '(part of gradient)' },
    { name: 'via-purple-600', effect: 'Gradient midpoint', css: '(part of gradient)' },
    { name: 'to-pink-500', effect: 'Gradient end color', css: '(part of gradient)' },
  ],
  starter: `<body class="bg-gray-50 min-h-screen p-8">
  <article class="max-w-2xl mx-auto px-6 py-8 space-y-4">
    <span class="uppercase tracking-widest text-xs font-semibold">Technology</span>
    <h1 class="text-3xl font-bold leading-tight">Getting started with Tailwind CSS</h1>
    <p class="text-sm">June 1, 2025 · by Ada Lovelace</p>
    <p class="text-base leading-relaxed">Tailwind CSS is a utility-first framework.</p>
  </article>
</body>`,
  solution: `<body class="bg-gray-50 min-h-screen">
  <div class="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white text-center py-16 px-4">
    <h2 class="text-4xl font-bold">The Modern CSS Framework</h2>
    <p class="mt-3 text-indigo-100 text-lg">Build anything. Style everything.</p>
  </div>
  <div class="p-8">
    <article class="max-w-2xl mx-auto px-6 py-8 space-y-4 bg-white rounded-2xl shadow-sm border border-indigo-500/30">
      <span class="uppercase tracking-widest text-xs font-semibold bg-indigo-100 text-indigo-700 rounded-full px-2 py-0.5">Technology</span>
      <h1 class="text-3xl font-bold leading-tight text-gray-900">Getting started with Tailwind CSS</h1>
      <p class="text-sm text-gray-500">June 1, 2025 · by Ada Lovelace</p>
      <p class="text-base leading-relaxed text-gray-700">Tailwind CSS is a utility-first framework.</p>
    </article>
  </div>
</body>`,
  challenge: {
    description: 'Create an amber featured banner (`from-amber-400 to-orange-500`) with white bold text and a `ring-2 ring-white/30` glassy ring effect.',
    hint: 'Add `ring-2 ring-white/30` to the banner div. Change `from-indigo-600 via-purple-600 to-pink-500` to `from-amber-400 to-orange-500` and remove the `via-` class.',
    starter: `<div class="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white text-center py-12 px-4 m-8 rounded-2xl">
  <h2 class="text-3xl font-bold">Featured Post</h2>
  <p class="mt-2 text-indigo-100">Our most popular article this month.</p>
</div>`,
  },
}
