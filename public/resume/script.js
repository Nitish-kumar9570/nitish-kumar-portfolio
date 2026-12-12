/**
 * Nitish Kumar — Professional Jake's LaTeX Resume Script (Prism Edition)
 * Focuses on client-side contact copying and lightweight overlay toasts.
 */

function copyValue(text, label) {
  if (!navigator.clipboard) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast(label);
    return;
  }

  navigator.clipboard.writeText(text).then(() => {
    showToast(label);
  }).catch((err) => {
    console.error('Failed to copy: ', err);
  });
}

function showToast(label) {
  const toast = document.getElementById('clipboard-toast');
  const toastText = document.getElementById('clipboard-toast-text');
  if (toast && toastText) {
    toastText.textContent = `Copied ${label} to clipboard!`;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  console.log(
    "%cNitish Kumar — Professional Resume Console\n%cJake's LaTeX Tech Resume active. Ready for recruiters. 🚀",
    "color: #2563eb; font-size: 14px; font-weight: bold;",
    "color: #64748b; font-size: 11px;"
  );
});
