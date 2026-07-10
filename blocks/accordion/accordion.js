export default async function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    const cells = [...row.children];
    const questionCell = cells[0];
    const answerCell = cells[1];

    // Build accordion item structure
    row.classList.add('accordion-item');

    // Create question button
    const questionText = questionCell.textContent.trim();
    const button = document.createElement('button');
    button.className = 'accordion-question';
    button.setAttribute('aria-expanded', 'false');
    button.innerHTML = `<span class="accordion-question-text">${questionText}</span><span class="accordion-icon">+</span>`;

    // Create answer wrapper
    answerCell.classList.add('accordion-answer');
    answerCell.setAttribute('aria-hidden', 'true');

    // Clear row and rebuild
    row.innerHTML = '';
    row.appendChild(button);
    row.appendChild(answerCell);

    // Toggle behavior
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      answerCell.setAttribute('aria-hidden', String(expanded));
      row.classList.toggle('accordion-item--open', !expanded);
      button.querySelector('.accordion-icon').textContent = expanded ? '+' : '−';
    });
  });
}
