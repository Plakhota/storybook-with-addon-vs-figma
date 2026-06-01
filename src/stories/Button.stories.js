import { fn } from 'storybook/test';

import { Button } from './Button';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
export default {
  title: 'Example/Button',
  component: Button,
  parameters: {
    eyes: { baselineEnvName: "Example/Button: Large_375", include: true } ,
    
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {
    backgroundColor: { control: 'color' },
  },
  // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#action-args
  args: { onClick: fn() },
};

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary = {
   parameters: {
    eyes: { 
      // baselineEnvName: "Example/Button: Primary_375", 
      include: true } ,
  },
  args: {


    primary: true,
    label: 'PRIMARY43611545',
  },
};

export const Secondary = {
   parameters: {
    eyes: { 
      // baselineEnvName: "Example/Button: Secondary_375", 
      include: true } ,
  },
  args: {
    label: 'Button#$*&$#()',
  },
};

export const Large = {
   parameters: {
    eyes: { 
      // baselineEnvName: "Example/Button: Large_375", 
      include: true } ,
  },
  args: {
    size: 'small',
    label: 'Button$1',
  },
};

export const Small = {
   parameters: {
    eyes: { 
      // baselineEnvName: "Example/Button: Small_375", 
      include: true } ,
  },
  args: {
    size: 'small',
    label: '< SMALLLLLL11',
  },
};
