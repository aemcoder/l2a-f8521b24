export default async function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const cells = [...row.children];
  const imageCell = cells[0]; // contains the background image
  const textCell = cells[1]; // contains heading, text, buttons

  // Set up background image
  const picture = imageCell.querySelector('picture');
  if (picture) {
    imageCell.classList.add('hero-bg-wrapper');
    // Keep only the picture/img inside
    imageCell.innerHTML = '';
    imageCell.append(picture);
  }

  // Set up content
  if (textCell) {
    textCell.classList.add('hero-content');

    // Convert the first short paragraph to an eyebrow badge
    const firstP = textCell.querySelector('p');
    if (firstP && firstP.textContent.trim().length < 30 && !firstP.querySelector('a')) {
      firstP.classList.add('eyebrow');
    }

    // Find the body paragraph (after heading)
    const heading = textCell.querySelector('h1');
    if (heading) {
      const nextP = heading.nextElementSibling;
      if (nextP && nextP.tagName === 'P' && !nextP.querySelector('a')) {
        nextP.classList.add('hero-lead');
      }
    }

    // Group buttons into a button row
    const buttonContainers = textCell.querySelectorAll('.button-wrapper');
    if (buttonContainers.length > 0) {
      const btnGroup = document.createElement('div');
      btnGroup.classList.add('hero-buttons');
      buttonContainers.forEach((bc) => {
        btnGroup.append(bc);
      });
      textCell.append(btnGroup);
    }
  }

  // Restructure: image becomes absolute bg, text becomes relative content
  row.style.display = 'contents';
}
