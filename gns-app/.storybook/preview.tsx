import type { Preview } from '@storybook/nextjs-vite';

import '../apps/web/app/globals.css';

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    actions: {
      argTypesRegex: '^on[A-Z].*',
    },
    controls: {
      expanded: true,
    },
    nextjs: {
      appDirectory: true,
    },
    viewport: {
      options: {
        mobile: {
          name: 'Mobile 390',
          styles: {
            height: '844px',
            width: '390px',
          },
        },
        tablet: {
          name: 'Tablet 768',
          styles: {
            height: '1024px',
            width: '768px',
          },
        },
        desktop: {
          name: 'Desktop 1280',
          styles: {
            height: '960px',
            width: '1280px',
          },
        },
      },
    },
  },
  globalTypes: {
    theme: {
      description: 'Global theme mode',
      toolbar: {
        icon: 'mirror',
        items: [
          { title: 'Light', value: 'light' },
          { title: 'Dark', value: 'dark' },
        ],
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  decorators: [
    (Story, context) => {
      const theme = String(context.globals.theme ?? 'light');

      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', theme);
      }

      return (
        <div className="min-h-screen px-4 py-6 sm:px-6" data-theme={theme}>
          <Story />
        </div>
      );
    },
  ],
};

export default preview;
