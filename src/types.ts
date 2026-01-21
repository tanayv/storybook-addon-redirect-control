export interface RedirectEvent {
  id: string;
  url: string;
  method: 'location.href' | 'location.assign' | 'location.replace' | 'window.open' | 'anchor' | 'pushState' | 'replaceState';
  timestamp: number;
  handled: boolean;
  mappedTo?: string;
}

export interface RedirectMapping {
  pattern: string;
  storyId: string;
  enabled: boolean;
}

export interface RedirectControlConfig {
  enabled: boolean;
  showNotifications: boolean;
  mappings: Record<string, string>;
  allowList: string[];
}

export interface RedirectControlParameters {
  redirectControl?: Partial<RedirectControlConfig>;
}

export const ADDON_ID = 'storybook-addon-redirect-control';
export const PANEL_ID = `${ADDON_ID}/panel`;
export const PARAM_KEY = 'redirectControl';

// Events for communication between preview and manager
export const EVENTS = {
  REDIRECT_INTERCEPTED: `${ADDON_ID}/redirect-intercepted`,
  UPDATE_CONFIG: `${ADDON_ID}/update-config`,
  CLEAR_LOG: `${ADDON_ID}/clear-log`,
} as const;
