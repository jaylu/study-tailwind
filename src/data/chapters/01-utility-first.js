export default {
  slug: 'utility-first',
  concepts: [
    'Traditional CSS asks you to name things, write rules in a separate file, then apply class names in HTML. Naming is hard and stylesheets grow over time.',
    'Tailwind flips this: it ships a complete set of single-purpose utility classes. You compose them directly in your HTML — no naming, no file switching.',
    'The tradeoff is busier markup, but you gain speed and never face a growing CSS file again. Every class does exactly one thing, and the design scale (spacing, colors, font sizes) keeps things consistent.',
  ],
  steps: [
    {
      title: 'Start with a plain button',
      explanation: 'Open the playground and look at the unstyled button. It uses the browser\'s default appearance — no color, no padding, no shape.',
      code: `<button>Subscribe</button>`,
    },
    {
      title: 'Add background and text color',
      explanation: '`bg-indigo-600` sets the background to indigo. `text-white` makes the label white. Two classes, instant brand color — no CSS file needed.',
      code: `<button class="bg-indigo-600 text-white">
  Subscribe
</button>`,
    },
    {
      title: 'Add padding and shape',
      explanation: '`px-4` adds 16 px left/right padding. `py-2` adds 8 px top/bottom. `rounded-lg` applies 8 px border-radius. The button finally looks clickable.',
      code: `<button class="bg-indigo-600 text-white px-4 py-2 rounded-lg">
  Subscribe
</button>`,
    },
    {
      title: 'Add weight and hover state',
      explanation: '`font-semibold` makes the label bolder. `hover:bg-indigo-700` darkens the button on hover — the `hover:` prefix is a variant that applies a class only in that state. `transition-colors` animates the color change smoothly.',
      code: `<button class="bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
  Subscribe
</button>`,
    },
  ],
  classes: [
    { name: 'bg-indigo-600', effect: 'Background color', css: 'background-color: #4f46e5' },
    { name: 'text-white', effect: 'White text', css: 'color: #ffffff' },
    { name: 'px-4', effect: '16 px left & right padding', css: 'padding-left: 1rem; padding-right: 1rem' },
    { name: 'py-2', effect: '8 px top & bottom padding', css: 'padding-top: 0.5rem; padding-bottom: 0.5rem' },
    { name: 'rounded-lg', effect: '8 px border radius', css: 'border-radius: 0.5rem' },
    { name: 'font-semibold', effect: 'Semi-bold weight', css: 'font-weight: 600' },
    { name: 'hover:bg-indigo-700', effect: 'Darker bg on hover', css: '&:hover { background-color: #4338ca }' },
    { name: 'transition-colors', effect: 'Animate color changes', css: 'transition: color, background-color 150ms' },
  ],
  starter: `<button>Subscribe</button>`,
  solution: `<button class="bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
  Subscribe
</button>`,
  challenge: {
    description: 'Style a second "outline" button below the first: white background, indigo border and text, and on hover it fills with indigo and the text turns white.',
    hint: 'Try `border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white` along with the same padding and radius classes.',
    starter: `<div class="flex gap-4 p-8">
  <button class="bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
    Subscribe
  </button>
  <button>Learn more</button>
</div>`,
  },
}
