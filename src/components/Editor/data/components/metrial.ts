export const MetrialComp = [
  {
    id: "v-tooltip",
    label: "Tooltip",
    content: `
        <div class="relative group">
          <button class="bg-blue-500 text-white px-4 py-2 rounded">Hover me</button>
          <div class="absolute bottom-full mb-2 hidden group-hover:block bg-gray-700 text-white text-sm px-2 py-1 rounded">
            Tooltip text
          </div>
        </div>
      `,
  },
  {
    id: "v-snackbar",
    label: "Snackbar",
    content: `
        <div class="fixed bottom-4 left-4 bg-gray-800 text-white px-4 py-2 rounded shadow">
          This is a snackbar message.
        </div>
      `,
  },
  {
    id: "v-progress-linear",
    label: "Progress Bar",
    content: `
        <div class="w-full bg-gray-200 rounded">
          <div class="bg-blue-500 text-xs leading-none py-1 text-center text-white rounded" style="width: 50%;">50%</div>
        </div>
      `,
  },
  {
    id: "v-avatar",
    label: "Avatar",
    content: `
        <img class="w-16 h-16 rounded-full" src="https://via.placeholder.com/150" alt="Avatar">
      `,
  },
  {
    id: "v-breadcrumbs",
    label: "Breadcrumbs",
    content: `
        <nav class="text-gray-700 text-sm">
          <ol class="list-reset flex">
            <li><a href="#" class="text-blue-600 hover:underline">Home</a></li>
            <li><span class="mx-2">/</span></li>
            <li><a href="#" class="text-blue-600 hover:underline">Library</a></li>
            <li><span class="mx-2">/</span></li>
            <li class="text-gray-500">Data</li>
          </ol>
        </nav>
      `,
  },
  {
    id: "v-pagination",
    label: "Pagination",
    content: `
        <div class="flex items-center space-x-2">
          <button class="px-3 py-1 bg-gray-200 rounded">1</button>
          <button class="px-3 py-1 bg-blue-500 text-white rounded">2</button>
          <button class="px-3 py-1 bg-gray-200 rounded">3</button>
          <span class="px-3 py-1">...</span>
          <button class="px-3 py-1 bg-gray-200 rounded">10</button>
        </div>
      `,
  },
  {
    id: "v-slider",
    label: "Slider",
    content: `
        <input type="range" min="0" max="100" value="50" class="w-full">
      `,
  },
  {
    id: "v-rating",
    label: "Rating",
    content: `
        <div class="flex space-x-1 text-yellow-400">
          ${'<svg class="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09L5.5 12.5 1 8.91l6.09-.89L10 2l2.91 6.02 6.09.89-4.5 3.59 1.378 5.59z"/></svg>'.repeat(
            4
          )}
          <svg class="w-5 h-5 fill-current text-gray-300" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09L5.5 12.5 1 8.91l6.09-.89L10 2l2.91 6.02 6.09.89-4.5 3.59 1.378 5.59z"/></svg>
        </div>
      `,
  },
  {
    id: "v-stepper",
    label: "Stepper",
    content: `
        <div class="flex items-center space-x-4">
          <div class="flex items-center text-blue-600">
            <div class="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">1</div>
            <span class="ml-2">Step 1</span>
          </div>
          <div class="flex items-center text-gray-400">
            <div class="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center">2</div>
            <span class="ml-2">Step 2</span>
          </div>
          <div class="flex items-center text-gray-400">
            <div class="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center">3</div>
            <span class="ml-2">Step 3</span>
          </div>
        </div>
      `,
  },
  {
    id: "v-carousel",
    label: "Carousel",
    content: `
        <div class="relative w-full overflow-hidden">
          <div class="flex transition-transform duration-500">
            <img class="w-full" src="https://via.placeholder.com/800x300" alt="Slide 1">
            <img class="w-full" src="https://via.placeholder.com/800x300" alt="Slide 2">
            <img class="w-full" src="https://via.placeholder.com/800x300" alt="Slide 3">
          </div>
        </div>
      `,
  },
  {
    id: "v-btn",
    label: "Button",
    content: `<button class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Button</button>`,
  },
  {
    id: "v-card",
    label: "Card",
    content: `
          <div class="max-w-sm rounded overflow-hidden shadow-lg">
            <img class="w-full" src="https://via.placeholder.com/400x200" alt="Card image">
            <div class="px-6 py-4">
              <div class="font-bold text-xl mb-2">Card Title</div>
              <p class="text-gray-700 text-base">Card content goes here.</p>
            </div>
          </div>
        `,
  },
  {
    id: "v-list",
    label: "List",
    content: `
          <ul class="divide-y divide-gray-200">
            <li class="py-4">List Item 1</li>
            <li class="py-4">List Item 2</li>
            <li class="py-4">List Item 3</li>
          </ul>
        `,
  },
  {
    id: "v-chip",
    label: "Chip",
    content: `<span class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700">Chip</span>`,
  },
  {
    id: "v-divider",
    label: "Divider",
    content: `<hr class="my-4 border-gray-300">`,
  },
  {
    id: "v-expansion-panel",
    label: "Expansion Panel",
    content: `
          <div class="border rounded">
            <button class="w-full text-left px-4 py-2 bg-gray-100">Panel Header</button>
            <div class="px-4 py-2 hidden">Panel Content</div>
          </div>
        `,
  },
  {
    id: "v-menu",
    label: "Menu",
    content: `
          <div class="relative inline-block text-left">
            <div>
              <button type="button" class="inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                Options
              </button>
            </div>
            <div class="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 hidden">
              <div class="py-1">
                <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Menu Item 1</a>
                <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Menu Item 2</a>
              </div>
            </div>
          </div>
        `,
  },
  {
    id: "v-table",
    label: "Table",
    content: `
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Header 1</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Header 2</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr>
                <td class="px-6 py-4 whitespace-nowrap">Data 1</td>
                <td class="px-6 py-4 whitespace-nowrap">Data 2</td>
              </tr>
            </tbody>
          </table>
        `,
  },
  {
    id: "v-text-field",
    label: "Text Field",
    content: `<input type="text" class="border border-gray-300 rounded px-3 py-2 w-full" placeholder="Enter text">`,
  },
  {
    id: "v-dialog",
    label: "Dialog",
    content: `
          <div class="fixed z-10 inset-0 overflow-y-auto hidden">
            <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
              <div class="fixed inset-0 transition-opacity" aria-hidden="true">
                <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
              </div>
              <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
              <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:align-middle sm:max-w-lg sm:w-full">
                <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <h3 class="text-lg leading-6 font-medium text-gray-900">Dialog Title</h3>
                  <div class="mt-2">
                    <p class="text-sm text-gray-500">Dialog content goes here.</p>
                  </div>
                </div>
                <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                  <button type="button" class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-white">OK</button>
                  <button type="button" class="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-gray-700">Cancel</button>
                </div>
              </div>
            </div>
          </div>
        `,
  },
];
