const menuButton = document.querySelector('.mobileLinks button');
const sections = document.querySelector('#sections');

function setMenuOpen(open) {
  sections.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => setMenuOpen(!sections.classList.contains('open')));
sections.addEventListener('click', () => setMenuOpen(false));
document.addEventListener('click', (event) => {
  if (!menuButton.contains(event.target)) setMenuOpen(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && sections.classList.contains('open')) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

document.querySelectorAll('.comparison').forEach((comparison) => {
  const comparisonSlider = comparison.querySelector('.comparisonSlider');
  const originalLabel = comparison.querySelector('.tag');
  const remasteredLabel = comparison.querySelector('.tagRight');
  const buttons = comparison.parentElement.querySelectorAll('.views button');

  function updateComparison() {
    const percentage = comparisonSlider.valueAsNumber;
    const split = comparison.clientWidth * percentage / 100;
    comparison.style.setProperty('--split', percentage + '%');
    originalLabel.style.visibility = split >= originalLabel.offsetWidth + 22 ? 'visible' : 'hidden';
    remasteredLabel.style.visibility = comparison.clientWidth - split >= remasteredLabel.offsetWidth + 22 ? 'visible' : 'hidden';
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.value === comparisonSlider.value)));
  }

  buttons.forEach((button) => button.addEventListener('click', () => {
    comparisonSlider.value = button.value;
    updateComparison();
  }));
  comparisonSlider.addEventListener('input', updateComparison);
  new ResizeObserver(updateComparison).observe(comparison);
  updateComparison();
});
