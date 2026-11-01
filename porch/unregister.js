// Porch's web preview is paused. If this browser still has the old Porch
// web app's service worker for this folder, remove it, so nothing serves the
// old app from its cache. Saved data is left alone.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    for (const registration of registrations) {
      if (new URL(registration.scope).pathname.startsWith('/porch/')) {
        registration.unregister();
      }
    }
  }).catch(() => {});
}
