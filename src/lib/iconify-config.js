// Iconify configuration for better SEO and performance
import { addCollection } from '@iconify/react';

// Import only the MDI icons we need to avoid external API calls
let mdiIcons;
try {
  mdiIcons = require('@iconify/json/json/mdi.json');
  addCollection(mdiIcons);
} catch (error) {
  // Silently handle missing icons in production
  if (process.env.NODE_ENV === 'development') {
    console.warn('MDI icons collection not found:', error.message);
  }
}

// Configure Iconify to disable external API calls completely
if (typeof window !== 'undefined') {
  // Disable all external API loading on client-side
  const IconifyAPI = window.IconifyAPI;
  if (IconifyAPI) {
    IconifyAPI.setConfig({
      resources: [],
      maxURL: 0
    });
  }

  // Prevent any external API calls
  window.IconifyConfig = {
    resources: [],
    maxURL: 0
  };
}

export default mdiIcons;