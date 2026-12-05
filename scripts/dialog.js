const dialog = document.querySelector('.dialog');
document.querySelector('[data-dialog-open]').addEventListener('click', () => dialog.showModal());
document.querySelector('[data-dialog-close]').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
