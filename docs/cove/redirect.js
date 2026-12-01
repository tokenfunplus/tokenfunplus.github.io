const destination = new URL("https://www.hicove.io/");
const renamedSections = new Map([
  ["#main", "#main-content"],
  ["#navigation", "#main-content"],
  ["#interactive-title", "#interactive-replies-title"],
]);
const fragment = window.location.hash;
destination.hash = renamedSections.get(fragment) ?? fragment;
window.location.replace(destination.href);
