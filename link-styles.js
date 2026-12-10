const form = document.querySelector('#link-style-form');
const grid = document.querySelector('#link-style-grid');
const sample = document.querySelector('#publication-sample');
const choice = document.querySelector('#selected-style');
const copyButton = document.querySelector('#copy-style');
const copyStatus = document.querySelector('#copy-status');
const url = new URL(window.location.href);

for (const card of grid.querySelectorAll('.link-variant')) {
  card.append(sample.content.cloneNode(true));
}

for (const name of ['state', 'style']) {
  const match = Array.from(form.elements[name]).find(option => option.value === url.searchParams.get(name));
  if (match) match.checked = true;
}

function updatePreview() {
  grid.dataset.state = form.elements.state.value;
  const selected = form.querySelector('[name="style"]:checked');
  choice.value = selected.labels[0].textContent.trim();
  copyButton.textContent = 'Copy choice';
  copyStatus.textContent = '';
}

form.addEventListener('change', () => {
  updatePreview();
  url.searchParams.set('state', form.elements.state.value);
  url.searchParams.set('style', form.elements.style.value);
  history.replaceState(null, '', url);
});

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(choice.value);
    copyButton.textContent = 'Copied';
    copyStatus.textContent = 'Link style copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(choice);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyButton.textContent = 'Choice selected';
    copyStatus.textContent = 'Link style selected. Use your keyboard to copy.';
  }
});

updatePreview();
