import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

// Demo component with various redirect methods
const RedirectDemo = () => {
  const handleLocationHref = () => {
    window.location.href = 'https://example.com/dashboard';
  };

  const handleLocationAssign = () => {
    window.location.assign('https://example.com/profile');
  };

  const handleLocationReplace = () => {
    window.location.replace('https://example.com/settings');
  };

  const handleWindowOpen = () => {
    window.open('https://example.com/new-window', '_blank');
  };

  const handlePushState = () => {
    window.history.pushState({}, '', '/new-page');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Redirect Control Demo</h2>
      <p>Click any button below to test redirect interception:</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px' }}>
        <button
          onClick={handleLocationHref}
          style={buttonStyle}
        >
          location.href = "..."
        </button>

        <button
          onClick={handleLocationAssign}
          style={buttonStyle}
        >
          location.assign("...")
        </button>

        <button
          onClick={handleLocationReplace}
          style={buttonStyle}
        >
          location.replace("...")
        </button>

        <button
          onClick={handleWindowOpen}
          style={buttonStyle}
        >
          window.open("...")
        </button>

        <button
          onClick={handlePushState}
          style={buttonStyle}
        >
          history.pushState("...")
        </button>

        <a
          href="https://example.com/anchor-link"
          style={{ ...buttonStyle, textDecoration: 'none', textAlign: 'center' }}
        >
          Anchor Tag Link
        </a>
      </div>

      <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
        <strong>Note:</strong> All redirects are intercepted by the addon.
        Check the "Redirect Control" panel below to see the captured redirects.
      </div>
    </div>
  );
};

const buttonStyle: React.CSSProperties = {
  padding: '10px 16px',
  fontSize: '14px',
  backgroundColor: '#FF4785',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontFamily: 'monospace',
};

const meta: Meta<typeof RedirectDemo> = {
  title: 'Demo/Redirect Control',
  component: RedirectDemo,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof RedirectDemo>;

// Default story - all redirects are intercepted
export const Default: Story = {};

// Story with custom mappings
export const WithMappings: Story = {
  parameters: {
    redirectControl: {
      enabled: true,
      showNotifications: true,
      mappings: {
        'https://example.com/dashboard': 'demo-redirect-control--default',
        'https://example.com/profile': 'demo-redirect-control--with-mappings',
      },
    },
  },
};

// Story with redirects disabled
export const Disabled: Story = {
  parameters: {
    redirectControl: {
      enabled: false,
    },
  },
};

// Story with allow list
export const WithAllowList: Story = {
  parameters: {
    redirectControl: {
      enabled: true,
      showNotifications: true,
      allowList: [
        'https://example.com/new-window',
      ],
    },
  },
};
