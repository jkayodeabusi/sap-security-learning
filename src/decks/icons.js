// Renders the Feather icons used by the decks to PNG, one file per icon and colour.
// Output: src/decks/icons/{name}_{color}.png  (white, ink, s1..s5 stage colours)
const fs = require("fs");
const path = require("path");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const sharp = require("sharp");
const F = require("react-icons/fi");

const ICONS = {
  user: F.FiUser, users: F.FiUsers, lock: F.FiLock, db: F.FiDatabase, eye: F.FiEye,
  cloud: F.FiCloud, server: F.FiServer, tool: F.FiTool, shield: F.FiShield, key: F.FiKey,
  link: F.FiLink, alert: F.FiAlertTriangle, check: F.FiCheck, list: F.FiList,
};
const COLORS = {
  white: "#FFFFFF", ink: "#14202B",
  s1: "#3B39C9", s2: "#0A7C86", s3: "#C2410C", s4: "#15803D", s5: "#B4236B",
};
const OUT = path.join(__dirname, "icons");
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  let n = 0;
  for (const [name, Comp] of Object.entries(ICONS)) {
    for (const [cname, hex] of Object.entries(COLORS)) {
      const svg = renderToStaticMarkup(React.createElement(Comp, { color: hex, size: 256 }));
      await sharp(Buffer.from(svg)).png().toFile(path.join(OUT, `${name}_${cname}.png`));
      n++;
    }
  }
  console.log("wrote", n, "icons");
})();
