const copyButton = document.querySelector("[data-copy-page-link]");
const copyStatus = document.querySelector("[data-copy-status]");
const year = document.querySelector("[data-current-year]");

if (year) {
  year.textContent = new Date().getFullYear();
}

copyButton?.addEventListener("click", async () => {
  const pageAddress = window.location.href;

  try {
    await navigator.clipboard.writeText(pageAddress);
    copyStatus.textContent = "Address copied — save it for later.";
  } catch {
    copyStatus.textContent = "Copy the address from your browser to save it for later.";
  }
});
