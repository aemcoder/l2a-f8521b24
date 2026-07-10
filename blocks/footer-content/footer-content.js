export default async function decorate(block) {
  const rows = [...block.children];

  // First row: columns (logo+tagline, Explore, Recent Stories, Info)
  if (rows[0]) {
    const cols = [...rows[0].children];
    // Style the first column as the logo column
    if (cols[0]) {
      cols[0].classList.add('footer-logo-col');
      // Find the strong element and convert to logo name span
      const strong = cols[0].querySelector('strong');
      if (strong) {
        const span = document.createElement('span');
        span.className = 'logo-name';
        span.textContent = strong.textContent;
        strong.closest('p').replaceWith(span);
      }
    }
  }
}
