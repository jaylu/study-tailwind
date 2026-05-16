export default {
  slug: 'hero',
  concepts: [
    'A hero section uses generous vertical padding (`py-24`) and centered text (`text-center`) to create visual impact at the top of a page.',
    '`max-w-2xl mx-auto` on the text block constrains it to a readable width even on wide screens — without this, the headline stretches too far.',
    'Responsive type sizes like `text-4xl md:text-6xl` let the headline be larger on desktop without being overwhelming on mobile.',
    'Stacking two CTA buttons side by side uses `flex gap-4 justify-center flex-wrap` — `flex-wrap` ensures they stack on very small screens.',
  ],
  steps: [
    {
      title: 'Plain section with text',
      explanation: 'An `<h1>`, subtitle `<p>`, and two `<a>` buttons with no layout or color.',
      code: `<section>
  <span>Now in beta</span>
  <h1>Learn Tailwind CSS by building a real blog</h1>
  <p>Hands-on lessons for developers who already know CSS. Go from zero to confident in 14 chapters.</p>
  <div>
    <a href="#">Start learning</a>
    <a href="#">View playground</a>
  </div>
</section>`,
    },
    {
      title: 'Add padding and center text',
      explanation: '`py-24 text-center` gives the section breathing room and centers everything. Already looks more intentional.',
      code: `<section class="py-24 text-center px-4">
  <span>Now in beta</span>
  <h1>Learn Tailwind CSS by building a real blog</h1>
  <p>Hands-on lessons for developers who already know CSS.</p>
  <div>
    <a href="#">Start learning</a>
    <a href="#">View playground</a>
  </div>
</section>`,
    },
    {
      title: 'Apply the gradient background',
      explanation: '`bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white` applies a diagonal gradient and makes all text white.',
      code: `<section class="py-24 text-center px-4 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
  <span>Now in beta</span>
  <h1>Learn Tailwind CSS by building a real blog</h1>
  <p>Hands-on lessons for developers who already know CSS.</p>
  <div>
    <a href="#">Start learning</a>
    <a href="#">View playground</a>
  </div>
</section>`,
    },
    {
      title: 'Style the eyebrow badge',
      explanation: '`inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6` creates a frosted pill badge.',
      code: `<section class="py-24 text-center px-4 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
  <span class="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">Now in beta</span>
  <h1>Learn Tailwind CSS by building a real blog</h1>
  <p>Hands-on lessons for developers who already know CSS.</p>
  <div>
    <a href="#">Start learning</a>
    <a href="#">View playground</a>
  </div>
</section>`,
    },
    {
      title: 'Style the headline and subtitle',
      explanation: '`text-5xl font-bold leading-tight max-w-2xl mx-auto` for the heading. `mt-4 text-lg text-indigo-100 max-w-xl mx-auto` for the subtitle — slightly muted white.',
      code: `<section class="py-24 text-center px-4 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
  <span class="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">Now in beta</span>
  <h1 class="text-5xl font-bold leading-tight max-w-2xl mx-auto">Learn Tailwind CSS by building a real blog</h1>
  <p class="mt-4 text-lg text-indigo-100 max-w-xl mx-auto">Hands-on lessons for developers who already know CSS. Go from zero to confident in 14 chapters.</p>
  <div>
    <a href="#">Start learning</a>
    <a href="#">View playground</a>
  </div>
</section>`,
    },
    {
      title: 'Style the CTA buttons',
      explanation: 'Primary: `bg-white text-indigo-600 font-semibold px-6 py-3 rounded-xl hover:bg-indigo-50 transition-colors`. Secondary: `border-2 border-white/40 text-white px-6 py-3 rounded-xl hover:bg-white/10 transition-colors`. Wrap in `flex gap-4 justify-center mt-8 flex-wrap`.',
      code: `<section class="py-24 text-center px-4 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
  <span class="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">Now in beta</span>
  <h1 class="text-5xl font-bold leading-tight max-w-2xl mx-auto">Learn Tailwind CSS by building a real blog</h1>
  <p class="mt-4 text-lg text-indigo-100 max-w-xl mx-auto">Hands-on lessons for developers who already know CSS.</p>
  <div class="flex gap-4 justify-center mt-8 flex-wrap">
    <a href="#" class="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-xl hover:bg-indigo-50 transition-colors">Start learning</a>
    <a href="#" class="border-2 border-white/40 text-white px-6 py-3 rounded-xl hover:bg-white/10 transition-colors">View playground</a>
  </div>
</section>`,
    },
  ],
  classes: [
    { name: 'py-24', effect: '96 px top & bottom padding', css: 'padding-top: 6rem; padding-bottom: 6rem' },
    { name: 'text-center', effect: 'Center-align text', css: 'text-align: center' },
    { name: 'text-5xl', effect: '48 px font size', css: 'font-size: 3rem' },
    { name: 'leading-tight', effect: '1.25 line height', css: 'line-height: 1.25' },
    { name: 'via-purple-600', effect: 'Gradient midpoint color', css: '(part of gradient)' },
    { name: 'border-white/40', effect: '40% opacity white border', css: 'border-color: rgb(255 255 255 / 0.4)' },
    { name: 'bg-white/20', effect: '20% opacity white bg', css: 'background-color: rgb(255 255 255 / 0.2)' },
    { name: 'rounded-xl', effect: '12 px border radius', css: 'border-radius: 0.75rem' },
  ],
  starter: `<section>
  <span>Now in beta</span>
  <h1>Learn Tailwind CSS by building a real blog</h1>
  <p>Hands-on lessons for developers who already know CSS. Go from zero to confident in 14 chapters.</p>
  <div>
    <a href="#">Start learning</a>
    <a href="#">View playground</a>
  </div>
</section>`,
  solution: `<section class="py-24 text-center px-4 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
  <span class="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">Now in beta</span>
  <h1 class="text-5xl font-bold leading-tight max-w-2xl mx-auto">Learn Tailwind CSS by building a real blog</h1>
  <p class="mt-4 text-lg text-indigo-100 max-w-xl mx-auto">Hands-on lessons for developers who already know CSS.</p>
  <div class="flex gap-4 justify-center mt-8 flex-wrap">
    <a href="#" class="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-xl hover:bg-indigo-50 transition-colors">Start learning</a>
    <a href="#" class="border-2 border-white/40 text-white px-6 py-3 rounded-xl hover:bg-white/10 transition-colors">View playground</a>
  </div>
</section>`,
  challenge: {
    description: 'Add a stats strip below the buttons: "14 chapters · Free · No login required". Each stat separated by a `·` divider, all in `text-indigo-200 text-sm`.',
    hint: 'Add a `<p class="mt-6 text-sm text-indigo-200">14 chapters · Free · No login required</p>` after the button row.',
    starter: `<section class="py-24 text-center px-4 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
  <span class="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">Now in beta</span>
  <h1 class="text-5xl font-bold leading-tight max-w-2xl mx-auto">Learn Tailwind CSS by building a real blog</h1>
  <p class="mt-4 text-lg text-indigo-100 max-w-xl mx-auto">Hands-on lessons for developers who already know CSS.</p>
  <div class="flex gap-4 justify-center mt-8 flex-wrap">
    <a href="#" class="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-xl hover:bg-indigo-50 transition-colors">Start learning</a>
    <a href="#" class="border-2 border-white/40 text-white px-6 py-3 rounded-xl hover:bg-white/10 transition-colors">View playground</a>
  </div>
</section>`,
  },
}
