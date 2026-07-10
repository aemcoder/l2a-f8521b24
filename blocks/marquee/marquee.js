export default async function decorate(block) {
  // Extract words from the single row/cell paragraph
  const row = block.querySelector(':scope > div');
  const cell = row ? row.querySelector(':scope > div') : null;
  const text = cell ? cell.textContent.trim() : '';

  // Parse words separated by various bullet/dot characters
  const words = text.split(/\s*[·•|]\s*/).map((w) => w.trim()).filter(Boolean);

  // Build the ticker track — duplicate words for seamless loop
  const track = document.createElement('div');
  track.classList.add('marquee-track');

  const allWords = [...words, ...words];
  allWords.forEach((word, i) => {
    const span = document.createElement('span');
    span.textContent = word;
    track.appendChild(span);

    if (i < allWords.length - 1) {
      const sep = document.createElement('span');
      sep.classList.add('marquee-sep');
      sep.textContent = '·';
      track.appendChild(sep);
    }
  });

  // Replace block content with the track
  block.textContent = '';
  block.appendChild(track);
}
