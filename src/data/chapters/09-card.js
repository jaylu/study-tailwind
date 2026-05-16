export default {
  slug: 'card',
  concepts: [
    '`rounded-xl overflow-hidden` rounds the card\'s corners. `overflow-hidden` is required — without it the image ignores the border-radius and bleeds past the corners.',
    '`aspect-video` forces the image container to a 16:9 ratio regardless of the image\'s natural dimensions. `object-cover` fills the space without distorting the image.',
    '`group` on the card enables `group-hover:` on any descendant — so hovering the card can change the title color, all with zero JavaScript.',
    '`mt-auto` on the author row pushes it to the bottom of a `flex flex-col` card, keeping the bottom edge aligned across cards of different excerpt length.',
  ],
  steps: [
    {
      title: 'Unstyled card structure',
      explanation: 'All the elements exist (image, badge, title, excerpt, author) but nothing is styled.',
      code: `<article>
  <img src="https://picsum.photos/seed/tailwind/640/360" alt="Cover" />
  <div>
    <span>Technology</span>
    <h2>Getting started with Tailwind CSS</h2>
    <p>Tailwind CSS is a utility-first framework packed with classes that can be composed to build any design directly in your HTML.</p>
    <div>
      <img src="https://i.pravatar.cc/32?img=1" alt="Ada" />
      <span>Ada Lovelace</span>
      <span>·</span>
      <span>June 1, 2025</span>
    </div>
  </div>
</article>`,
    },
    {
      title: 'Add card shell',
      explanation: '`rounded-xl overflow-hidden shadow-sm bg-white` creates the card container. `overflow-hidden` clips the image to the rounded corners.',
      code: `<article class="rounded-xl overflow-hidden shadow-sm bg-white">
  <img src="https://picsum.photos/seed/tailwind/640/360" alt="Cover" />
  <div>
    <span>Technology</span>
    <h2>Getting started with Tailwind CSS</h2>
    <p>Tailwind CSS is a utility-first framework packed with classes that can be composed to build any design.</p>
    <div>
      <img src="https://i.pravatar.cc/32?img=1" alt="Ada" />
      <span>Ada Lovelace</span>
      <span>·</span>
      <span>June 1, 2025</span>
    </div>
  </div>
</article>`,
    },
    {
      title: 'Fix the image aspect ratio',
      explanation: 'Wrap the image in a `div` with `aspect-video overflow-hidden`. Add `w-full h-full object-cover` to the `<img>` so it fills the box without distortion.',
      code: `<article class="rounded-xl overflow-hidden shadow-sm bg-white">
  <div class="aspect-video overflow-hidden">
    <img src="https://picsum.photos/seed/tailwind/640/360" alt="Cover" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
  </div>
  <div>
    <span>Technology</span>
    <h2>Getting started with Tailwind CSS</h2>
    <p>Tailwind CSS is a utility-first framework packed with classes that can be composed to build any design.</p>
    <div>
      <img src="https://i.pravatar.cc/32?img=1" alt="Ada" />
      <span>Ada Lovelace</span>
      <span>·</span>
      <span>June 1, 2025</span>
    </div>
  </div>
</article>`,
    },
    {
      title: 'Style the content area',
      explanation: '`p-5 flex flex-col gap-3` pads the content and uses flex-column with gap so all child elements are evenly spaced.',
      code: `<article class="rounded-xl overflow-hidden shadow-sm bg-white group">
  <div class="aspect-video overflow-hidden">
    <img src="https://picsum.photos/seed/tailwind/640/360" alt="Cover" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
  </div>
  <div class="p-5 flex flex-col gap-3">
    <span class="text-xs font-semibold uppercase tracking-widest text-indigo-600">Technology</span>
    <h2 class="text-lg font-bold leading-snug text-gray-900 group-hover:text-indigo-600 transition-colors">Getting started with Tailwind CSS</h2>
    <p class="text-sm text-gray-600 line-clamp-2">Tailwind CSS is a utility-first framework packed with classes that can be composed to build any design directly in your HTML.</p>
    <div class="flex items-center gap-2 mt-auto text-sm text-gray-500">
      <img src="https://i.pravatar.cc/32?img=1" alt="Ada" class="w-6 h-6 rounded-full" />
      <span class="font-medium text-gray-700">Ada Lovelace</span>
      <span>·</span>
      <span>June 1, 2025</span>
    </div>
  </div>
</article>`,
    },
  ],
  classes: [
    { name: 'rounded-xl', effect: '12 px border radius', css: 'border-radius: 0.75rem' },
    { name: 'overflow-hidden', effect: 'Clip children to box', css: 'overflow: hidden' },
    { name: 'aspect-video', effect: '16:9 aspect ratio box', css: 'aspect-ratio: 16 / 9' },
    { name: 'object-cover', effect: 'Fill without distorting', css: 'object-fit: cover' },
    { name: 'group', effect: 'Enables group-hover: on descendants', css: '(no output — selector hook)' },
    { name: 'group-hover:text-indigo-600', effect: 'Color when parent hovered', css: '.group:hover & { color: #4f46e5 }' },
    { name: 'line-clamp-2', effect: 'Clamp to 2 lines', css: '-webkit-line-clamp: 2' },
    { name: 'mt-auto', effect: 'Push to bottom of flex col', css: 'margin-top: auto' },
    { name: 'scale-105', effect: '5% zoom', css: 'transform: scale(1.05)' },
  ],
  starter: `<article>
  <img src="https://picsum.photos/seed/tailwind/640/360" alt="Cover" />
  <div>
    <span>Technology</span>
    <h2>Getting started with Tailwind CSS</h2>
    <p>Tailwind CSS is a utility-first framework packed with classes that can be composed to build any design directly in your HTML.</p>
    <div>
      <img src="https://i.pravatar.cc/32?img=1" alt="Ada" />
      <span>Ada Lovelace</span>
      <span>·</span>
      <span>June 1, 2025</span>
    </div>
  </div>
</article>`,
  solution: `<article class="rounded-xl overflow-hidden shadow-sm bg-white group max-w-sm">
  <div class="aspect-video overflow-hidden">
    <img src="https://picsum.photos/seed/tailwind/640/360" alt="Cover" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
  </div>
  <div class="p-5 flex flex-col gap-3">
    <span class="text-xs font-semibold uppercase tracking-widest text-indigo-600">Technology</span>
    <h2 class="text-lg font-bold leading-snug text-gray-900 group-hover:text-indigo-600 transition-colors">Getting started with Tailwind CSS</h2>
    <p class="text-sm text-gray-600 line-clamp-2">Tailwind CSS is a utility-first framework packed with classes that can be composed to build any design directly in your HTML.</p>
    <div class="flex items-center gap-2 mt-auto text-sm text-gray-500">
      <img src="https://i.pravatar.cc/32?img=1" alt="Ada" class="w-6 h-6 rounded-full" />
      <span class="font-medium text-gray-700">Ada Lovelace</span>
      <span>·</span>
      <span>June 1, 2025</span>
    </div>
  </div>
</article>`,
  challenge: {
    description: 'Add a "read time" badge overlaid on the image: position it absolutely in the top-right corner of the image container with a dark semi-transparent background.',
    hint: 'Make the image wrapper `relative`. Add `<span class="absolute top-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-md">5 min read</span>` inside it.',
    starter: `<article class="rounded-xl overflow-hidden shadow-sm bg-white group max-w-sm">
  <div class="aspect-video overflow-hidden">
    <img src="https://picsum.photos/seed/tailwind/640/360" alt="Cover" class="w-full h-full object-cover" />
  </div>
  <div class="p-5 flex flex-col gap-3">
    <span class="text-xs font-semibold uppercase tracking-widest text-indigo-600">Technology</span>
    <h2 class="text-lg font-bold leading-snug text-gray-900">Getting started with Tailwind CSS</h2>
    <p class="text-sm text-gray-600 line-clamp-2">Tailwind CSS is a utility-first framework packed with classes.</p>
  </div>
</article>`,
  },
}
