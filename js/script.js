document.querySelectorAll('.comparison').forEach((comparison) => {
  const comparisonSlider = comparison.querySelector('.comparisonSlider');

  function updateComparison() {
    comparison.style.setProperty('--split', `${comparisonSlider.value}%`);
  }

  comparisonSlider.addEventListener('input', updateComparison);
  updateComparison();
});
