// Loads what the Teal theme needs: the Geist fonts and the Lucide icons.
// Home Assistant loads this file through `extra_module_url` (see README.md).

const file = (path) => new URL(path, import.meta.url).href;

const fonts = [
  ["Geist", "fonts/Geist-1.10.0.woff2"],
  ["Geist Mono", "fonts/GeistMono-1.10.0.woff2"],
];

const style = document.createElement("style");
style.textContent = fonts
  .map(
    ([family, path]) => `@font-face {
  font-family: "${family}";
  src: url("${file(path)}") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}`
  )
  .join("\n");
document.head.append(style);

const files = new Map();
const loadJson = (path) => {
  if (!files.has(path)) {
    const request = fetch(file(path)).then((response) => {
      if (!response.ok) throw new Error(`${path}: ${response.status}`);
      return response.json();
    });
    request.catch(() => files.delete(path));
    files.set(path, request);
  }
  return files.get(path);
};

// Icons are grouped into files by their first two letters, so a page only
// loads the ones it uses.
const iconFolder = "icons/lucide-1.94.0";

window.customIcons = window.customIcons || {};
window.customIcons.lucide = {
  getIcon: async (name) => {
    const icons = await loadJson(`${iconFolder}/${name.slice(0, 2)}.json`).catch(() => ({}));
    if (!Object.hasOwn(icons, name)) {
      console.warn(`There is no Lucide icon called "${name}".`);
      return { path: "" };
    }
    return { path: icons[name], viewBox: "0 0 24 24" };
  },
  getIconList: () => loadJson(`${iconFolder}/_list.json`),
};
