import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';

// Pattern previews load without any docs styles, so they look the way pasted code will.
if (location.pathname.startsWith('/preview/')) void import('./preview');
else void import('./docs');
