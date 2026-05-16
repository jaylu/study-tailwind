export default {
  slug: 'spacing',
  concepts: [
    'Tailwind\'s spacing scale is based on a 4 px unit. `p-1` = 4 px, `p-4` = 16 px, `p-8` = 32 px. This consistent scale keeps designs aligned without arbitrary pixel values.',
    'Axis shorthands: `px` and `py` target horizontal and vertical axes. `pt`, `pr`, `pb`, `pl` target individual sides. The same pattern applies to margins with `m`.',
    '`max-w-{size}` caps the content width. Combined with `mx-auto` it centers the block horizontally — the standard pattern for a readable content column.',
    '`space-y-{n}` adds vertical margin between direct children, saving you from touching each child element individually.',
  ],
  steps: [
    {
      title: 'Start unstyled',
      explanation: 'Everything is squished together with no breathing room. The text fills the full viewport width, which makes it hard to read.',
      code: `<article>
  <h1>Getting started with Tailwind</h1>
  <p>Published on June 1, 2025 by Ada</p>
  <p>Tailwind CSS is a utility-first CSS framework that lets you build designs directly in your HTML without writing custom CSS.</p>
  <p>Unlike traditional frameworks, Tailwind provides low-level utility classes that let you build completely custom designs.</p>
</article>`,
    },
    {
      title: 'Center the content column',
      explanation: '`max-w-2xl` caps the article at 672 px wide. `mx-auto` centers it horizontally. Now the text has a comfortable reading width on wide screens.',
      code: `<article class="max-w-2xl mx-auto">
  <h1>Getting started with Tailwind</h1>
  <p>Published on June 1, 2025 by Ada</p>
  <p>Tailwind CSS is a utility-first CSS framework that lets you build designs directly in your HTML without writing custom CSS.</p>
  <p>Unlike traditional frameworks, Tailwind provides low-level utility classes that let you build completely custom designs.</p>
</article>`,
    },
    {
      title: 'Add internal padding',
      explanation: '`px-4` adds 16 px left/right padding so the text doesn\'t touch the edges. `py-8` adds 32 px top/bottom — now the article breathes.',
      code: `<article class="max-w-2xl mx-auto px-4 py-8">
  <h1>Getting started with Tailwind</h1>
  <p>Published on June 1, 2025 by Ada</p>
  <p>Tailwind CSS is a utility-first CSS framework that lets you build designs directly in your HTML without writing custom CSS.</p>
  <p>Unlike traditional frameworks, Tailwind provides low-level utility classes that let you build completely custom designs.</p>
</article>`,
    },
    {
      title: 'Add vertical rhythm with space-y',
      explanation: '`space-y-4` inserts 16 px margin between every direct child — the heading, the meta line, and both paragraphs all gain spacing in one class.',
      code: `<article class="max-w-2xl mx-auto px-4 py-8 space-y-4">
  <h1>Getting started with Tailwind</h1>
  <p>Published on June 1, 2025 by Ada</p>
  <p>Tailwind CSS is a utility-first CSS framework that lets you build designs directly in your HTML without writing custom CSS.</p>
  <p>Unlike traditional frameworks, Tailwind provides low-level utility classes that let you build completely custom designs.</p>
</article>`,
    },
    {
      title: 'Fine-tune the heading margin',
      explanation: 'The heading needs a bit more separation from the meta line. `mb-2` on the `<h1>` adds an extra 8 px below it, on top of the `space-y-4` base.',
      code: `<article class="max-w-2xl mx-auto px-4 py-8 space-y-4">
  <h1 class="mb-2">Getting started with Tailwind</h1>
  <p>Published on June 1, 2025 by Ada</p>
  <p>Tailwind CSS is a utility-first CSS framework that lets you build designs directly in your HTML without writing custom CSS.</p>
  <p>Unlike traditional frameworks, Tailwind provides low-level utility classes that let you build completely custom designs.</p>
</article>`,
    },
  ],
  classes: [
    { name: 'p-4', effect: '16 px padding all sides', css: 'padding: 1rem' },
    { name: 'px-4', effect: '16 px left & right padding', css: 'padding-left: 1rem; padding-right: 1rem' },
    { name: 'py-8', effect: '32 px top & bottom padding', css: 'padding-top: 2rem; padding-bottom: 2rem' },
    { name: 'mx-auto', effect: 'Center block horizontally', css: 'margin-left: auto; margin-right: auto' },
    { name: 'max-w-2xl', effect: 'Max width 672 px', css: 'max-width: 42rem' },
    { name: 'space-y-4', effect: '16 px gap between children', css: '> * + * { margin-top: 1rem }' },
    { name: 'w-full', effect: 'Fill parent width', css: 'width: 100%' },
    { name: 'mb-2', effect: '8 px margin below', css: 'margin-bottom: 0.5rem' },
  ],
  starter: `<article>
  <h1>Getting started with Tailwind</h1>
  <p>Published on June 1, 2025 by Ada</p>
  <p>Tailwind CSS is a utility-first CSS framework that lets you build designs directly in your HTML without writing custom CSS.</p>
  <p>Unlike traditional frameworks, Tailwind provides low-level utility classes that let you build completely custom designs.</p>
</article>`,
  solution: `<article class="max-w-2xl mx-auto px-4 py-8 space-y-4">
  <h1 class="mb-2">Getting started with Tailwind</h1>
  <p>Published on June 1, 2025 by Ada</p>
  <p>Tailwind CSS is a utility-first CSS framework that lets you build designs directly in your HTML without writing custom CSS.</p>
  <p>Unlike traditional frameworks, Tailwind provides low-level utility classes that let you build completely custom designs.</p>
</article>`,
  challenge: {
    description: 'Wrap the article in a `<main>` with `py-16`. Add a `<section>` with `p-6` and a gray background around the second paragraph only.',
    hint: 'Use `bg-gray-100 rounded-lg p-6` on the section. The outer `<main>` just needs `py-16`.',
    starter: `<main>
  <article class="max-w-2xl mx-auto px-4 py-8 space-y-4">
    <h1 class="mb-2">Getting started with Tailwind</h1>
    <p>Published on June 1, 2025 by Ada</p>
    <p>Tailwind CSS is a utility-first CSS framework that lets you build designs directly in your HTML without writing custom CSS.</p>
    <p>Unlike traditional frameworks, Tailwind provides low-level utility classes that let you build completely custom designs.</p>
  </article>
</main>`,
  },
}
