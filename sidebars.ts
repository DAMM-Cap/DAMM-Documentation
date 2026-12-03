import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const sidebars: SidebarsConfig = {
  docs: [
    {type: 'doc', id: 'overview', label: 'Overview'},
    {type: 'doc', id: 'introduction', label: 'Introduction'},
    {
      type: 'category',
      label: 'Strategies',
      link: {type: 'doc', id: 'strategies/strategies'},
      items: ['strategies/dammstable-arbitrum', 'strategies/dammeth', 'strategies/dammbtc'],
    },
    {
      type: 'category',
      label: 'How to deposit',
      link: {type: 'doc', id: 'deposit/deposit'},
      items: ['deposit/dammstable', 'deposit/dammeth', 'deposit/dammbtc'],
    },
    {
      type: 'category',
      label: 'Integrations (API)',
      link: {type: 'doc', id: 'integrations/integrations'},
      items: [
        'integrations/dammstable',
        'integrations/dammeth',
        'integrations/dammbtc',
        'integrations/dammethalgo',
        'integrations/dammbtcalgo',
      ],
    },
    {
      type: 'category',
      label: 'Strategy vault software',
      link: {type: 'doc', id: 'strategy-vault-software/strategy-vault-software'},
      items: [
        'strategy-vault-software/lagoon-deposit-module',
        'strategy-vault-software/zodiac-roles-module',
        'strategy-vault-software/modular-capabilities',
        'strategy-vault-software/cross-chain-deployment',
        'strategy-vault-software/permission-helpers',
      ],
    },
    {type: 'doc', id: 'security', label: 'Security'},
    {type: 'doc', id: 'about-the-team', label: 'About the Team'},
    {type: 'doc', id: 'media-kit', label: 'Media Kit'},
    {type: 'doc', id: 'socials-contact', label: 'Socials & Contact'},
  ],
};

export default sidebars;
