const copy = document.getElementById('copy-bibtex');
if (navigator.clipboard) {
  copy.hidden = false;
  let timer;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById('bibtex').textContent.trim() + '\n');
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Copy unavailable';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { copy.textContent = 'Copy BibTeX'; }, 1800);
  });
}

const header = document.querySelector('.site-header');
function setHeader() {
  header.classList.toggle('is-scrolled', scrollY > 40);
}
window.addEventListener('scroll', setHeader, { passive: true });
setHeader();
