import type { Meta, StoryObj } from '@storybook/angular';
import { Button } from './button';

const meta: Meta<Button> = {
  title: 'SAA/Button',
  component: Button,
  render: (args) => ({ props: args }), // maps Storybook args -> component inputs
};
export default meta;

type Story = StoryObj<Button>;

export const Primary: Story = {
  args: {
    label: 'Button',
  },
};
