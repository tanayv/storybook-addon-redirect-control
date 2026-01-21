import type { Renderer, PartialStoryFn as StoryFunction, StoryContext } from '@storybook/types';
import { useEffect } from '@storybook/preview-api';
import { EVENTS, PARAM_KEY, type RedirectEvent, type RedirectControlConfig } from './types';

const defaultConfig: RedirectControlConfig = {
  enabled: true,
  showNotifications: true,
  mappings: {},
  allowList: [],
};

// Generate unique ID for each redirect event
const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Check if URL matches any pattern (simple glob-like matching)
const matchesPattern = (url: string, pattern: string): boolean => {
  const regexPattern = pattern
    .replace(/\*/g, '.*')
    .replace(/\?/g, '.');
  return new RegExp(`^${regexPattern}$`).test(url);
};

export const withRedirectControl = (
  StoryFn: StoryFunction<Renderer>,
  context: StoryContext<Renderer>
) => {
  const config: RedirectControlConfig = {
    ...defaultConfig,
    ...(context.parameters[PARAM_KEY] || {}),
  };

  useEffect(() => {
    if (!config.enabled) return;

    const originalLocation = window.location;
    const channel = (context as any).__STORYBOOK_ADDONS_CHANNEL__;

    // Store original methods
    const originalAssign = window.location.assign;
    const originalReplace = window.location.replace;
    const originalOpen = window.open;
    const originalPushState = window.history.pushState;
    const originalReplaceState = window.history.replaceState;

    // Helper to emit redirect event
    const emitRedirect = (url: string, method: RedirectEvent['method']) => {
      // Check if URL is in allowList
      const isAllowed = config.allowList.some(pattern => matchesPattern(url, pattern));

      if (isAllowed) {
        return true; // Allow the redirect
      }

      // Check for mappings
      let mappedStoryId: string | undefined;
      for (const [pattern, storyId] of Object.entries(config.mappings)) {
        if (matchesPattern(url, pattern)) {
          mappedStoryId = storyId;
          break;
        }
      }

      const event: RedirectEvent = {
        id: generateId(),
        url,
        method,
        timestamp: Date.now(),
        handled: true,
        mappedTo: mappedStoryId,
      };

      // Emit event to manager
      if (channel) {
        channel.emit(EVENTS.REDIRECT_INTERCEPTED, event);
      }

      // Show notification if enabled
      if (config.showNotifications) {
        console.log(`[Redirect Control] Intercepted ${method}: ${url}`, mappedStoryId ? `→ ${mappedStoryId}` : '(swallowed)');
      }

      // If mapped to story, navigate in Storybook
      if (mappedStoryId && channel) {
        // TODO: Navigate to story using Storybook API
        // This will be implemented in the full version
      }

      return false; // Block the redirect
    };

    // Intercept location.href setter
    let currentHref = window.location.href;
    Object.defineProperty(window.location, 'href', {
      get: () => currentHref,
      set: (url: string) => {
        if (!emitRedirect(url, 'location.href')) {
          // Swallow the redirect
          return;
        }
        currentHref = url;
        originalLocation.href = url;
      },
      configurable: true,
    });

    // Intercept location.assign
    window.location.assign = function(url: string) {
      if (!emitRedirect(url, 'location.assign')) {
        return;
      }
      return originalAssign.call(originalLocation, url);
    };

    // Intercept location.replace
    window.location.replace = function(url: string) {
      if (!emitRedirect(url, 'location.replace')) {
        return;
      }
      return originalReplace.call(originalLocation, url);
    };

    // Intercept window.open
    window.open = function(url?: string | URL, target?: string, features?: string) {
      if (url && !emitRedirect(url.toString(), 'window.open')) {
        return null;
      }
      return originalOpen.call(window, url, target, features);
    };

    // Intercept history.pushState
    window.history.pushState = function(state: any, unused: string, url?: string | URL | null) {
      if (url && !emitRedirect(url.toString(), 'pushState')) {
        return;
      }
      return originalPushState.call(window.history, state, unused, url);
    };

    // Intercept history.replaceState
    window.history.replaceState = function(state: any, unused: string, url?: string | URL | null) {
      if (url && !emitRedirect(url.toString(), 'replaceState')) {
        return;
      }
      return originalReplaceState.call(window.history, state, unused, url);
    };

    // Intercept anchor clicks
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const anchor = target.closest('a');

      if (anchor && anchor.href) {
        const url = anchor.href;

        // Skip if it's a same-page anchor (#something)
        if (url.startsWith('#') || url.includes(window.location.origin + '#')) {
          return;
        }

        if (!emitRedirect(url, 'anchor')) {
          event.preventDefault();
          event.stopPropagation();
        }
      }
    };

    document.addEventListener('click', handleClick, true);

    // Cleanup
    return () => {
      // Restore original methods
      Object.defineProperty(window.location, 'href', {
        value: originalLocation.href,
        writable: true,
        configurable: true,
      });
      window.location.assign = originalAssign;
      window.location.replace = originalReplace;
      window.open = originalOpen;
      window.history.pushState = originalPushState;
      window.history.replaceState = originalReplaceState;
      document.removeEventListener('click', handleClick, true);
    };
  });

  return StoryFn();
};

export const decorators = [withRedirectControl];
