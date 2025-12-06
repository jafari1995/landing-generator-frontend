export interface AIComponent {
  id: string;
  label: string;
  category: string;
  content: string;
  media?: string;
}

export interface AIGenerationRequest {
  name: string;
  description: string;
  sourceType: 'figma' | 'default';
  figmaLink: string;
}

export interface AIGenerationResponse {
  components: AIComponent[];
  landingHtml?: string;
  landingCss?: string;
}

// Helper function to generate components
const generateComponentsImpl = async (
  request: AIGenerationRequest
): Promise<AIGenerationResponse> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (request.sourceType === 'figma') {
    // Simulate Figma MCP integration
    return {
      components: [
        {
          id: 'figma-hero-1',
          label: 'Hero Section from Figma',
          category: 'Figma Components',
          content: `
              <section class="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20 text-center">
                <h1 class="text-5xl font-bold mb-6">Generated from Figma</h1>
                <p class="text-xl mb-8">This component was created from your Figma design</p>
                <button class="mt-6 px-6 py-2 bg-white text-purple-600 rounded-lg hover:bg-gray-100 transition">
                  Get Started
                </button>
              </section>
            `,
        },
        {
          id: 'figma-feature-1',
          label: 'Feature Card from Figma',
          category: 'Figma Components',
          content: `
              <div class="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div class="text-4xl mb-4">✨</div>
                <h3 class="text-xl font-bold mb-2">Feature Title</h3>
                <p class="text-gray-300">Feature description from your Figma design</p>
              </div>
            `,
        },
      ],
    };
  } else {
    // Simulate default component generation from AI prompt
    const prompt = request.description || request.name || 'Create modern landing page components';
    return {
      components: [
        {
          id: 'ai-hero-1',
          label: 'AI Hero Section',
          category: 'AI Components',
          content: `
              <section class="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white py-24 text-center">
                <h1 class="text-6xl font-bold mb-6">${prompt}</h1>
                <p class="text-xl mb-8 text-gray-300">AI-generated component based on your requirements</p>
                <button class="mt-6 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition transform hover:scale-105">
                  Start Building
                </button>
              </section>
            `,
        },
        {
          id: 'ai-feature-1',
          label: 'AI Feature Grid',
          category: 'AI Components',
          content: `
              <div class="grid grid-cols-1 md:grid-cols-3 gap-6 py-12">
                <div class="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition">
                  <div class="text-4xl mb-4">🚀</div>
                  <h3 class="text-xl font-bold mb-2 text-white">Fast</h3>
                  <p class="text-gray-300">Lightning fast performance</p>
                </div>
                <div class="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition">
                  <div class="text-4xl mb-4">🎨</div>
                  <h3 class="text-xl font-bold mb-2 text-white">Beautiful</h3>
                  <p class="text-gray-300">Modern and elegant design</p>
                </div>
                <div class="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition">
                  <div class="text-4xl mb-4">⚡</div>
                  <h3 class="text-xl font-bold mb-2 text-white">Powerful</h3>
                  <p class="text-gray-300">Built for scale</p>
                </div>
              </div>
            `,
        },
        {
          id: 'ai-cta-1',
          label: 'AI CTA Section',
          category: 'AI Components',
          content: `
              <section class="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16 text-center rounded-2xl my-8">
                <h2 class="text-4xl font-bold mb-4">Ready to Get Started?</h2>
                <p class="text-xl mb-8 text-purple-100">Join thousands of satisfied customers</p>
                <button class="px-8 py-3 bg-white text-purple-600 rounded-lg hover:bg-gray-100 transition font-semibold">
                  Get Started Now
                </button>
              </section>
            `,
        },
      ],
    };
  }
};

// Helper function to generate landing page from components
const generateLandingImpl = async (
  components: AIComponent[],
  prompt?: string
): Promise<{ html: string; css: string }> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 3000));

  // Combine components into a landing page
  const html = `
      <div class="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        ${components.map((comp) => comp.content).join('\n')}
      </div>
    `;

  const css = `
      * {
        direction: rtl;
      }
      body {
        font-family: 'IRANYekanX', sans-serif;
      }
    `;

  return { html, css };
};

// Simulate AI agent API calls
export const aiService = {
  generateComponents: generateComponentsImpl,

  generateLanding: generateLandingImpl,

  generateLandingPage: async (
    request: AIGenerationRequest
  ): Promise<{ html: string; css: string; components: AIComponent[] }> => {
    // Generate components first
    const componentsResponse = await generateComponentsImpl(request);

    // Generate complete landing page from components
    const landingResponse = await generateLandingImpl(
      componentsResponse.components,
      request.description || request.name
    );

    return {
      ...landingResponse,
      components: componentsResponse.components,
    };
  },
};
