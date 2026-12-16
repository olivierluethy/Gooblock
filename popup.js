// Gooblock popup (issue #1): two toggles persisted to chrome.storage.sync.
// Checked = "show" (stop blocking that category). Default unchecked = block, so
// the extension keeps its original behaviour until the user opts in.
const keys = ["showCorrelations", "showNews"];

document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.sync.get(keys, (res) => {
    keys.forEach((k) => {
      const el = document.getElementById(k);
      if (el) el.checked = Boolean(res && res[k]);
    });
  });

  keys.forEach((k) => {
    const el = document.getElementById(k);
    if (!el) return;
    el.addEventListener("change", () => {
      chrome.storage.sync.set({ [k]: el.checked });
    });
  });
});
