// Debug script to check page scroll dimensions
// Run this in the browser console if you're having scrolling issues

console.log('=== AutoReader Scroll Debug Info ===');

const info = {
  // Window properties
  'window.innerHeight': window.innerHeight,
  'window.scrollY': window.scrollY,
  'window.pageYOffset': window.pageYOffset,

  // Body properties
  'document.body.scrollHeight': document.body.scrollHeight,
  'document.body.clientHeight': document.body.clientHeight,
  'document.body.offsetHeight': document.body.offsetHeight,

  // DocumentElement properties
  'document.documentElement.scrollHeight': document.documentElement.scrollHeight,
  'document.documentElement.clientHeight': document.documentElement.clientHeight,
  'document.documentElement.offsetHeight': document.documentElement.offsetHeight,
  'document.documentElement.scrollTop': document.documentElement.scrollTop,

  // Calculated values
  'Max scrollHeight': Math.max(
    document.body.scrollHeight,
    document.documentElement.scrollHeight
  ),
  'Current position': window.scrollY + window.innerHeight,
  'Distance to bottom': Math.max(
    document.body.scrollHeight,
    document.documentElement.scrollHeight
  ) - (window.scrollY + window.innerHeight),

  // Check if at bottom
  'At bottom?': (window.scrollY + window.innerHeight) >= Math.max(
    document.body.scrollHeight,
    document.documentElement.scrollHeight
  ) - 10
};

console.table(info);

console.log('\n=== Interpretation ===');
if (info['Distance to bottom'] < 0) {
  console.warn('⚠️ Negative distance - page dimensions may be incorrect');
} else if (info['At bottom?']) {
  console.log('✓ Page is at bottom');
} else {
  console.log(`✓ Page has ${Math.round(info['Distance to bottom'])}px remaining to scroll`);
}

console.log('\n=== AutoReader State ===');
if (typeof autoReader !== 'undefined') {
  console.log('AutoReader loaded:', true);
  console.log('Is scrolling:', autoReader.isScrolling);
  console.log('Scroll speed:', autoReader.scrollSpeed);
  console.log('Has API key:', !!autoReader.apiKey);
} else {
  console.error('AutoReader not loaded!');
}
