export default {
  slug: 'table',
  concepts: [
    '`w-full table-auto` makes the table fill its container and lets column widths adjust to content.',
    '`divide-y divide-gray-200` on `<tbody>` adds a horizontal separator line between rows — cleaner than setting `border` on every `<tr>`.',
    '`even:bg-gray-50` applies a class only to even children — the zebra stripe pattern — without JavaScript.',
    'Wrapping the table in `overflow-hidden rounded-xl border border-gray-200` clips the corners cleanly, since `border-radius` doesn\'t apply directly to `<table>` elements in all browsers.',
  ],
  steps: [
    {
      title: 'Plain table',
      explanation: 'A `<table>` with a header row and five data rows — no styling at all.',
      code: `<table>
  <thead>
    <tr>
      <th>Title</th>
      <th>Views</th>
      <th>Comments</th>
      <th>Published</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Getting started with Tailwind</td>
      <td>12,450</td>
      <td>34</td>
      <td>June 1, 2025</td>
      <td>Published</td>
    </tr>
    <tr>
      <td>Mastering Flexbox</td>
      <td>8,210</td>
      <td>21</td>
      <td>June 8, 2025</td>
      <td>Published</td>
    </tr>
    <tr>
      <td>CSS Grid deep dive</td>
      <td>5,900</td>
      <td>15</td>
      <td>June 15, 2025</td>
      <td>Draft</td>
    </tr>
    <tr>
      <td>Dark mode with Tailwind</td>
      <td>3,400</td>
      <td>8</td>
      <td>June 22, 2025</td>
      <td>Published</td>
    </tr>
    <tr>
      <td>Typography best practices</td>
      <td>1,200</td>
      <td>3</td>
      <td>—</td>
      <td>Draft</td>
    </tr>
  </tbody>
</table>`,
    },
    {
      title: 'Add a rounded card wrapper',
      explanation: 'Wrap the table in `overflow-hidden rounded-xl border border-gray-200`. This creates rounded corners — you can\'t apply `border-radius` directly to `<table>` reliably.',
      code: `<div class="overflow-hidden rounded-xl border border-gray-200">
  <table class="w-full table-auto">
    <thead>
      <tr>
        <th>Title</th><th>Views</th><th>Comments</th><th>Published</th><th>Status</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Getting started with Tailwind</td><td>12,450</td><td>34</td><td>June 1, 2025</td><td>Published</td></tr>
      <tr><td>Mastering Flexbox</td><td>8,210</td><td>21</td><td>June 8, 2025</td><td>Published</td></tr>
      <tr><td>CSS Grid deep dive</td><td>5,900</td><td>15</td><td>June 15, 2025</td><td>Draft</td></tr>
      <tr><td>Dark mode with Tailwind</td><td>3,400</td><td>8</td><td>June 22, 2025</td><td>Published</td></tr>
      <tr><td>Typography best practices</td><td>1,200</td><td>3</td><td>—</td><td>Draft</td></tr>
    </tbody>
  </table>
</div>`,
    },
    {
      title: 'Style the header row',
      explanation: '`bg-gray-50 text-xs uppercase tracking-wider text-gray-500` on `<thead>`. `px-4 py-3 text-left font-semibold` on each `<th>`.',
      code: `<div class="overflow-hidden rounded-xl border border-gray-200 max-w-4xl mx-auto">
  <table class="w-full table-auto">
    <thead class="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
      <tr>
        <th class="px-4 py-3 text-left font-semibold">Title</th>
        <th class="px-4 py-3 text-left font-semibold">Views</th>
        <th class="px-4 py-3 text-left font-semibold">Comments</th>
        <th class="px-4 py-3 text-left font-semibold">Published</th>
        <th class="px-4 py-3 text-left font-semibold">Status</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Getting started with Tailwind</td><td>12,450</td><td>34</td><td>June 1, 2025</td><td>Published</td></tr>
      <tr><td>Mastering Flexbox</td><td>8,210</td><td>21</td><td>June 8, 2025</td><td>Published</td></tr>
      <tr><td>CSS Grid deep dive</td><td>5,900</td><td>15</td><td>June 15, 2025</td><td>Draft</td></tr>
      <tr><td>Dark mode with Tailwind</td><td>3,400</td><td>8</td><td>June 22, 2025</td><td>Published</td></tr>
      <tr><td>Typography best practices</td><td>1,200</td><td>3</td><td>—</td><td>Draft</td></tr>
    </tbody>
  </table>
</div>`,
    },
    {
      title: 'Add row dividers, zebra stripes, and hover',
      explanation: '`divide-y divide-gray-200` on `<tbody>` adds row separators. `even:bg-gray-50 hover:bg-indigo-50 transition-colors` on `<tr>` adds stripes and a hover highlight.',
      code: `<div class="overflow-hidden rounded-xl border border-gray-200 max-w-4xl mx-auto">
  <table class="w-full table-auto">
    <thead class="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
      <tr>
        <th class="px-4 py-3 text-left font-semibold">Title</th>
        <th class="px-4 py-3 text-left font-semibold">Views</th>
        <th class="px-4 py-3 text-left font-semibold">Comments</th>
        <th class="px-4 py-3 text-left font-semibold">Published</th>
        <th class="px-4 py-3 text-left font-semibold">Status</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-gray-200">
      <tr class="even:bg-gray-50 hover:bg-indigo-50 transition-colors">
        <td class="px-4 py-3 text-sm font-medium text-gray-900">Getting started with Tailwind</td>
        <td class="px-4 py-3 text-sm text-gray-600">12,450</td>
        <td class="px-4 py-3 text-sm text-gray-600">34</td>
        <td class="px-4 py-3 text-sm text-gray-600">June 1, 2025</td>
        <td class="px-4 py-3"><span class="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">Published</span></td>
      </tr>
      <tr class="even:bg-gray-50 hover:bg-indigo-50 transition-colors">
        <td class="px-4 py-3 text-sm font-medium text-gray-900">Mastering Flexbox</td>
        <td class="px-4 py-3 text-sm text-gray-600">8,210</td>
        <td class="px-4 py-3 text-sm text-gray-600">21</td>
        <td class="px-4 py-3 text-sm text-gray-600">June 8, 2025</td>
        <td class="px-4 py-3"><span class="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">Published</span></td>
      </tr>
      <tr class="even:bg-gray-50 hover:bg-indigo-50 transition-colors">
        <td class="px-4 py-3 text-sm font-medium text-gray-900">CSS Grid deep dive</td>
        <td class="px-4 py-3 text-sm text-gray-600">5,900</td>
        <td class="px-4 py-3 text-sm text-gray-600">15</td>
        <td class="px-4 py-3 text-sm text-gray-600">June 15, 2025</td>
        <td class="px-4 py-3"><span class="bg-amber-100 text-amber-700 text-xs font-medium px-2 py-0.5 rounded-full">Draft</span></td>
      </tr>
      <tr class="even:bg-gray-50 hover:bg-indigo-50 transition-colors">
        <td class="px-4 py-3 text-sm font-medium text-gray-900">Dark mode with Tailwind</td>
        <td class="px-4 py-3 text-sm text-gray-600">3,400</td>
        <td class="px-4 py-3 text-sm text-gray-600">8</td>
        <td class="px-4 py-3 text-sm text-gray-600">June 22, 2025</td>
        <td class="px-4 py-3"><span class="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">Published</span></td>
      </tr>
      <tr class="even:bg-gray-50 hover:bg-indigo-50 transition-colors">
        <td class="px-4 py-3 text-sm font-medium text-gray-900">Typography best practices</td>
        <td class="px-4 py-3 text-sm text-gray-600">1,200</td>
        <td class="px-4 py-3 text-sm text-gray-600">3</td>
        <td class="px-4 py-3 text-sm text-gray-600">—</td>
        <td class="px-4 py-3"><span class="bg-amber-100 text-amber-700 text-xs font-medium px-2 py-0.5 rounded-full">Draft</span></td>
      </tr>
    </tbody>
  </table>
</div>`,
    },
  ],
  classes: [
    { name: 'table-auto', effect: 'Columns size to content', css: 'table-layout: auto' },
    { name: 'divide-y', effect: 'Horizontal lines between rows', css: '> * + * { border-top-width: 1px }' },
    { name: 'divide-gray-200', effect: 'Color for divide lines', css: '(pairs with divide-y)' },
    { name: 'even:bg-gray-50', effect: 'Alternate row background', css: 'tr:nth-child(even) { background-color: ... }' },
    { name: 'hover:bg-indigo-50', effect: 'Row highlight on hover', css: 'tr:hover { background-color: ... }' },
    { name: 'tracking-wider', effect: 'Wide letter spacing', css: 'letter-spacing: 0.05em' },
  ],
  starter: `<div class="max-w-4xl mx-auto p-4">
  <table>
    <thead>
      <tr>
        <th>Title</th><th>Views</th><th>Comments</th><th>Published</th><th>Status</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Getting started with Tailwind</td><td>12,450</td><td>34</td><td>June 1, 2025</td><td>Published</td>
      </tr>
      <tr>
        <td>Mastering Flexbox</td><td>8,210</td><td>21</td><td>June 8, 2025</td><td>Published</td>
      </tr>
      <tr>
        <td>CSS Grid deep dive</td><td>5,900</td><td>15</td><td>June 15, 2025</td><td>Draft</td>
      </tr>
    </tbody>
  </table>
</div>`,
  solution: `<div class="overflow-hidden rounded-xl border border-gray-200 max-w-4xl mx-auto m-4">
  <table class="w-full table-auto">
    <thead class="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
      <tr>
        <th class="px-4 py-3 text-left font-semibold">Title</th>
        <th class="px-4 py-3 text-left font-semibold">Views</th>
        <th class="px-4 py-3 text-left font-semibold">Comments</th>
        <th class="px-4 py-3 text-left font-semibold">Published</th>
        <th class="px-4 py-3 text-left font-semibold">Status</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-gray-200">
      <tr class="even:bg-gray-50 hover:bg-indigo-50 transition-colors">
        <td class="px-4 py-3 text-sm font-medium text-gray-900">Getting started with Tailwind</td>
        <td class="px-4 py-3 text-sm text-gray-600">12,450</td>
        <td class="px-4 py-3 text-sm text-gray-600">34</td>
        <td class="px-4 py-3 text-sm text-gray-600">June 1, 2025</td>
        <td class="px-4 py-3"><span class="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">Published</span></td>
      </tr>
      <tr class="even:bg-gray-50 hover:bg-indigo-50 transition-colors">
        <td class="px-4 py-3 text-sm font-medium text-gray-900">Mastering Flexbox</td>
        <td class="px-4 py-3 text-sm text-gray-600">8,210</td>
        <td class="px-4 py-3 text-sm text-gray-600">21</td>
        <td class="px-4 py-3 text-sm text-gray-600">June 8, 2025</td>
        <td class="px-4 py-3"><span class="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">Published</span></td>
      </tr>
      <tr class="even:bg-gray-50 hover:bg-indigo-50 transition-colors">
        <td class="px-4 py-3 text-sm font-medium text-gray-900">CSS Grid deep dive</td>
        <td class="px-4 py-3 text-sm text-gray-600">5,900</td>
        <td class="px-4 py-3 text-sm text-gray-600">15</td>
        <td class="px-4 py-3 text-sm text-gray-600">June 15, 2025</td>
        <td class="px-4 py-3"><span class="bg-amber-100 text-amber-700 text-xs font-medium px-2 py-0.5 rounded-full">Draft</span></td>
      </tr>
    </tbody>
  </table>
</div>`,
  challenge: {
    description: 'Add an inline bar chart in the "Views" column: a `div` with `bg-indigo-400 h-2 rounded-full` whose width percentage represents the view count relative to the max.',
    hint: 'Add `<div class="mt-1 bg-indigo-400 h-2 rounded-full" style="width: 80%"></div>` below the views number in each cell. Adjust the percentage per row.',
    starter: `<div class="overflow-hidden rounded-xl border border-gray-200 max-w-3xl mx-auto m-4">
  <table class="w-full table-auto">
    <thead class="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
      <tr>
        <th class="px-4 py-3 text-left font-semibold">Title</th>
        <th class="px-4 py-3 text-left font-semibold">Views</th>
        <th class="px-4 py-3 text-left font-semibold">Status</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-gray-200">
      <tr class="even:bg-gray-50 hover:bg-indigo-50 transition-colors">
        <td class="px-4 py-3 text-sm font-medium text-gray-900">Getting started with Tailwind</td>
        <td class="px-4 py-3 text-sm text-gray-600">12,450</td>
        <td class="px-4 py-3"><span class="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">Published</span></td>
      </tr>
      <tr class="even:bg-gray-50 hover:bg-indigo-50 transition-colors">
        <td class="px-4 py-3 text-sm font-medium text-gray-900">Mastering Flexbox</td>
        <td class="px-4 py-3 text-sm text-gray-600">8,210</td>
        <td class="px-4 py-3"><span class="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">Published</span></td>
      </tr>
      <tr class="even:bg-gray-50 hover:bg-indigo-50 transition-colors">
        <td class="px-4 py-3 text-sm font-medium text-gray-900">CSS Grid deep dive</td>
        <td class="px-4 py-3 text-sm text-gray-600">5,900</td>
        <td class="px-4 py-3"><span class="bg-amber-100 text-amber-700 text-xs font-medium px-2 py-0.5 rounded-full">Draft</span></td>
      </tr>
    </tbody>
  </table>
</div>`,
  },
}
