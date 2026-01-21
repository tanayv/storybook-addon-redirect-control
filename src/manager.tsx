import React from 'react';
import { addons, types } from '@storybook/manager-api';
import { ADDON_ID, PANEL_ID } from './types';
import { Panel } from './components/Panel';

addons.register(ADDON_ID, () => {
  addons.add(PANEL_ID, {
    type: types.PANEL,
    title: 'Redirect Control',
    match: ({ viewMode }) => viewMode === 'story',
    render: ({ active }) => {
      return (
        <div style={{ display: active ? 'block' : 'none', height: '100%' }}>
          {active && <Panel />}
        </div>
      );
    },
  });
});
