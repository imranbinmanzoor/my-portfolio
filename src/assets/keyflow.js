const verify = document.querySelector('#verify');
if (location.hash === '#verify') verify.open = true;
document.querySelector('a[href="#verify"]').addEventListener('click', () => {
  verify.open = true;
});

// Each link still opens the full image when JavaScript is unavailable.
const preview = document.querySelector('#preview');
const shot = preview.querySelector('img');
const choices = document.querySelectorAll('.kf-shots a');
for (const choice of choices) {
  choice.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    for (const item of choices) item.removeAttribute('aria-current');
    choice.setAttribute('aria-current', 'true');
    preview.href = choice.href;
    shot.alt = choice.dataset.description;
    shot.src = choice.href;
  });
}
