import type { Meta, StoryObj } from '@storybook/angular';
import { Card } from './card';

const meta: Meta<Card> = {
  title: 'SAA/Card',
  component: Card,
  render: (args) => ({ props: args }), // maps Storybook args -> component inputs
};
export default meta;

type Story = StoryObj<Card>;

export const Primary: Story = {
  args: {
    title: "Card title",
    btsLabel: "Card Btn label",
  },
};
