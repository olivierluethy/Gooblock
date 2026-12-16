// Gooblock user settings (issue #1).
// Content scripts from the same extension share one isolated JS world, so this
// global is readable by the other Gooblock scripts. It lets the user choose to
// KEEP (i.e. stop blocking) related-people/correlations and/or the news section.
var gooblockSettings = { showCorrelations: false, showNews: false };

try {
  chrome.storage.sync.get(["showCorrelations", "showNews"], (res) => {
    if (res && typeof res.showCorrelations === "boolean") {
      gooblockSettings.showCorrelations = res.showCorrelations;
    }
    if (res && typeof res.showNews === "boolean") {
      gooblockSettings.showNews = res.showNews;
    }
  });
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "sync") return;
    if (changes.showCorrelations) {
      gooblockSettings.showCorrelations = changes.showCorrelations.newValue;
    }
    if (changes.showNews) {
      gooblockSettings.showNews = changes.showNews.newValue;
    }
  });
} catch (e) {
  // storage unavailable -> keep defaults (block everything, as before)
}
