export default {
  slug: 'header',
  concepts: [
    '`sticky top-0` keeps the header visible as the user scrolls. `z-10` ensures it renders above other content.',
    '`bg-white/90 backdrop-blur-sm` creates a frosted-glass effect: the header is 90% opaque and blurs what\'s behind it.',
    '`border-b border-gray-100` adds a hairline separator between the header and page content.',
    'A `max-w-5xl mx-auto` inner wrapper constrains the content width, keeping the header aligned with the page column even on ultra-wide screens.',
  ],
  steps: [
    {
      title: 'Bare header — no styles',
      explanation: 'The header, logo, nav links, and button exist but are completely unstyled. Everything stacks or sits inline at browser defaults.',
      code: `<header>
  <div>
    <span>TailwindPath</span>
    <nav>
      <a href="#">Home</a>
      <a href="#">Blog</a>
      <a href="#">About</a>
    </nav>
    <button>Get started</button>
  </div>
</header>
<main class="p-8 text-gray-400">← scroll down to test sticky</main>`,
    },
    {
      title: 'Add sticky positioning',
      explanation: '`sticky top-0 z-10` keeps the header fixed to the top of the viewport as the page scrolls. `z-10` prevents content from sliding over it.',
      code: `<header class="sticky top-0 z-10">
  <div>
    <span>TailwindPath</span>
    <nav>
      <a href="#">Home</a>
      <a href="#">Blog</a>
      <a href="#">About</a>
    </nav>
    <button>Get started</button>
  </div>
</header>
<main class="p-8 text-gray-400 h-screen">← scroll down to test sticky</main>`,
    },
    {
      title: 'Add frosted-glass background',
      explanation: '`bg-white/90 backdrop-blur-sm border-b border-gray-100` gives the header a semi-transparent, blurred background with a subtle bottom border.',
      code: `<header class="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b border-gray-100">
  <div>
    <span>TailwindPath</span>
    <nav>
      <a href="#">Home</a>
      <a href="#">Blog</a>
      <a href="#">About</a>
    </nav>
    <button>Get started</button>
  </div>
</header>
<main class="p-8 text-gray-400 h-screen">← scroll down to test sticky</main>`,
    },
    {
      title: 'Layout the inner content',
      explanation: '`max-w-5xl mx-auto flex justify-between items-center px-6 py-4` constrains the width, arranges logo and nav side by side, and adds padding.',
      code: `<header class="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b border-gray-100">
  <div class="max-w-5xl mx-auto flex justify-between items-center px-6 py-4">
    <span>TailwindPath</span>
    <nav>
      <a href="#">Home</a>
      <a href="#">Blog</a>
      <a href="#">About</a>
    </nav>
    <button>Get started</button>
  </div>
</header>
<main class="p-8 text-gray-400 h-screen">← scroll down to test sticky</main>`,
    },
    {
      title: 'Style the logo',
      explanation: '`text-xl font-bold text-indigo-600` makes the logo name large, bold, and brand-colored.',
      code: `<header class="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b border-gray-100">
  <div class="max-w-5xl mx-auto flex justify-between items-center px-6 py-4">
    <span class="text-xl font-bold text-indigo-600">TailwindPath</span>
    <nav>
      <a href="#">Home</a>
      <a href="#">Blog</a>
      <a href="#">About</a>
    </nav>
    <button>Get started</button>
  </div>
</header>
<main class="p-8 text-gray-400 h-screen">← scroll down to test sticky</main>`,
    },
    {
      title: 'Style the nav and CTA button',
      explanation: 'Nav links get `flex gap-8 text-sm font-medium text-gray-600` and `hover:text-gray-900 transition-colors`. The button gets the primary style from Chapter 1.',
      code: `<header class="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b border-gray-100">
  <div class="max-w-5xl mx-auto flex justify-between items-center px-6 py-4">
    <span class="text-xl font-bold text-indigo-600">TailwindPath</span>
    <nav class="flex gap-8 text-sm font-medium text-gray-600">
      <a href="#" class="hover:text-gray-900 transition-colors">Home</a>
      <a href="#" class="hover:text-gray-900 transition-colors">Blog</a>
      <a href="#" class="hover:text-gray-900 transition-colors">About</a>
    </nav>
    <button class="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
      Get started
    </button>
  </div>
</header>
<main class="p-8 text-gray-400 h-screen">← scroll down to test sticky</main>`,
    },
  ],
  classes: [
    { name: 'sticky top-0', effect: 'Sticks to top on scroll', css: 'position: sticky; top: 0' },
    { name: 'z-10', effect: 'Stacking layer 10', css: 'z-index: 10' },
    { name: 'bg-white/90', effect: '90% opaque white', css: 'background-color: rgb(255 255 255 / 0.9)' },
    { name: 'backdrop-blur-sm', effect: 'Blur behind element', css: 'backdrop-filter: blur(4px)' },
    { name: 'border-b', effect: 'Bottom border only', css: 'border-bottom-width: 1px' },
    { name: 'justify-between', effect: 'Push logo and nav apart', css: 'justify-content: space-between' },
  ],
  starter: `<header>
  <div>
    <span>TailwindPath</span>
    <nav>
      <a href="#">Home</a>
      <a href="#">Blog</a>
      <a href="#">About</a>
    </nav>
    <button>Get started</button>
  </div>
</header>
<main class="p-8 text-gray-400 h-96">Page content here</main>`,
  solution: `<header class="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b border-gray-100">
  <div class="max-w-5xl mx-auto flex justify-between items-center px-6 py-4">
    <span class="text-xl font-bold text-indigo-600">TailwindPath</span>
    <nav class="flex gap-8 text-sm font-medium text-gray-600">
      <a href="#" class="hover:text-gray-900 transition-colors">Home</a>
      <a href="#" class="hover:text-gray-900 transition-colors">Blog</a>
      <a href="#" class="hover:text-gray-900 transition-colors">About</a>
    </nav>
    <button class="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
      Get started
    </button>
  </div>
</header>
<main class="p-8 text-gray-400 h-screen">← scroll down to test sticky</main>`,
  challenge: {
    description: 'Mark the "Blog" link as active using `text-indigo-600 font-semibold`. Add a notification dot to the "About" link — a small red dot positioned top-right of the link text.',
    hint: 'For the dot: wrap "About" in a `relative inline-block` span, then add `<span class="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>` inside.',
    starter: `<header class="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b border-gray-100">
  <div class="max-w-5xl mx-auto flex justify-between items-center px-6 py-4">
    <span class="text-xl font-bold text-indigo-600">TailwindPath</span>
    <nav class="flex gap-8 text-sm font-medium text-gray-600">
      <a href="#" class="hover:text-gray-900 transition-colors">Home</a>
      <a href="#" class="hover:text-gray-900 transition-colors">Blog</a>
      <a href="#" class="hover:text-gray-900 transition-colors">About</a>
    </nav>
    <button class="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
      Get started
    </button>
  </div>
</header>`,
  },
}
