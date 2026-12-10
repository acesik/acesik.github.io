const controls = document.querySelector('#design-controls');
const specimen = document.querySelector('#specimen');
const selection = document.querySelector('#selection');
const copyButton = document.querySelector('#copy-choice');
const copyStatus = document.querySelector('#copy-status');
const url = new URL(window.location.href);

for (const name of ['font', 'palette']) {
  const match = Array.from(controls.elements[name]).find(option => option.value === url.searchParams.get(name));
  if (match) match.checked = true;
}

function updatePreview() {
  const font = controls.querySelector('[name="font"]:checked');
  const palette = controls.querySelector('[name="palette"]:checked');
  specimen.dataset.font = font.value;
  specimen.dataset.palette = palette.value;
  selection.value = [font, palette].map(option => option.labels[0].querySelector('strong').textContent).join(' · ');
  copyButton.textContent = 'Copy choice';
  copyStatus.textContent = '';
}

controls.addEventListener('change', () => {
  updatePreview();
  url.searchParams.set('font', specimen.dataset.font);
  url.searchParams.set('palette', specimen.dataset.palette);
  history.replaceState(null, '', url);
});

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(selection.value);
    copyButton.textContent = 'Copied';
    copyStatus.textContent = 'Font and palette copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(selection);
    const textSelection = window.getSelection();
    textSelection.removeAllRanges();
    textSelection.addRange(range);
    copyButton.textContent = 'Choice selected';
    copyStatus.textContent = 'Font and palette selected. Use your keyboard to copy.';
  }
});

updatePreview();
