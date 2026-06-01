

/** @type { import('@storybook/react-webpack5').StorybookConfig } */

const config = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],

  "addons": [
    "storybook-addon-eyes",
    "@storybook/preset-create-react-app",
    "@storybook/addon-onboarding",
    "@storybook/addon-docs",
    "@applitools/eyes-storybook-addon"
  ],

 

  "framework": {
    "name": "@storybook/react-webpack5",
    "options": {}
  },

  "staticDirs": [
  ],

  typescript: {
    reactDocgen: "react-docgen-typescript"
  }
};
export default config;
