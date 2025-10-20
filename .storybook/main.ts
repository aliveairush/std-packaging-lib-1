import { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  stories: [
    "../projects/**/*.stories.@(js|ts|tsx)",
  ],
  // ...
  framework: '@storybook/angular' // 👈 Add this
};

export default config;
