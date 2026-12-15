// Copy the BibTeX entry and briefly confirm on the button.
function copyBibTeX(button) {
  const text = document.getElementById('bibtex-code').textContent;
  const label = button.querySelector('.copy-text');
  const confirm = function () {
    label.textContent = 'Copied';
    setTimeout(function () { label.textContent = 'Copy'; }, 1800);
  };
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(confirm);
    return;
  }
  // file:// pages are not a secure context, so fall back to a temporary textarea.
  const area = document.createElement('textarea');
  area.value = text;
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  document.execCommand('copy');
  document.body.removeChild(area);
  confirm();
}
