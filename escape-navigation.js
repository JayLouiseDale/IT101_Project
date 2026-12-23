// Return to the mode selection screen without changing saved orders or login.
window.addEventListener('keydown', function (event) {
  if (event.key !== 'Escape' || event.repeat || event.isComposing || event.defaultPrevented) return;
  const route = window.location.hash.slice(1).split('?')[0].replace(/\/+$/, '');
  if (route !== '/board' && route !== '/kiosk') return;
  event.preventDefault();
  window.location.hash = '/';
});
