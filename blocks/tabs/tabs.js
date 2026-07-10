export default async function decorate(block) {
  const rows = [...block.children];

  // Build tab data: each row = one tab
  // Cell 0 = tab label, then alternating image/text cells for cards
  const tabData = rows.map((row) => {
    const cells = [...row.children];
    const label = cells[0]?.textContent.trim() || 'Tab';
    const cards = [];
    for (let i = 1; i < cells.length; i += 2) {
      const imgCell = cells[i];
      const textCell = cells[i + 1];
      if (imgCell && textCell) {
        cards.push({ imgCell, textCell });
      }
    }
    return { label, cards };
  });

  // Clear block
  block.textContent = '';

  // Create tab menu
  const tabMenu = document.createElement('div');
  tabMenu.className = 'tabs-menu';

  tabData.forEach((tab, idx) => {
    const btn = document.createElement('button');
    btn.className = `tabs-menu-btn${idx === 0 ? ' is-active' : ''}`;
    btn.textContent = tab.label;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
    btn.addEventListener('click', () => activateTab(idx));
    tabMenu.appendChild(btn);
  });

  block.appendChild(tabMenu);

  // Create tab panels
  const panels = [];
  tabData.forEach((tab, idx) => {
    const panel = document.createElement('div');
    panel.className = `tabs-panel${idx === 0 ? ' is-active' : ''}`;
    panel.setAttribute('role', 'tabpanel');

    const grid = document.createElement('div');
    grid.className = 'tabs-grid';

    tab.cards.forEach(({ imgCell, textCell }) => {
      const card = document.createElement('div');
      card.className = 'tabs-card';

      const cardImage = document.createElement('div');
      cardImage.className = 'tabs-card-image';
      const pic = imgCell.querySelector('picture');
      if (pic) {
        cardImage.appendChild(pic.cloneNode(true));
      }

      const cardBody = document.createElement('div');
      cardBody.className = 'tabs-card-body';

      // First <p> is the tag, h3 is the title, second <p> is the description
      const paragraphs = textCell.querySelectorAll('p');
      const heading = textCell.querySelector('h3');

      if (paragraphs[0]) {
        const tag = document.createElement('span');
        tag.className = 'tabs-card-tag';
        tag.textContent = paragraphs[0].textContent.trim();
        cardBody.appendChild(tag);
      }

      if (heading) {
        const h3 = document.createElement('h3');
        h3.textContent = heading.textContent.trim();
        cardBody.appendChild(h3);
      }

      if (paragraphs[1]) {
        const desc = document.createElement('p');
        desc.className = 'tabs-card-desc';
        desc.textContent = paragraphs[1].textContent.trim();
        cardBody.appendChild(desc);
      }

      card.appendChild(cardImage);
      card.appendChild(cardBody);
      grid.appendChild(card);
    });

    panel.appendChild(grid);
    block.appendChild(panel);
    panels.push(panel);
  });

  function activateTab(idx) {
    tabMenu.querySelectorAll('.tabs-menu-btn').forEach((btn, i) => {
      btn.classList.toggle('is-active', i === idx);
      btn.setAttribute('aria-selected', i === idx ? 'true' : 'false');
    });
    panels.forEach((p, i) => {
      p.classList.toggle('is-active', i === idx);
    });
  }
}
