import {
  FaBorderAll,
  FaCloudDownloadAlt,
  FaCode,
  FaCodeBranch,
  FaCss3Alt,
  FaCubes,
  FaFileCode,
  FaHtml5,
  FaMicrophone,
  FaMobileAlt,
  FaMusic,
  FaPlug,
  FaProjectDiagram,
  FaPuzzlePiece,
  FaSitemap,
  FaXRay,
} from "react-icons/fa";
import {
  SiAlpinedotjs,
  SiBootstrap,
  SiCssmodules,
  SiFlask,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

/*
 * Cada herramienta conserva el color de su marca original. Los iconos
 * monocromos (Next.js, Flask) usan su variante clara para resaltar dentro
 * del nodo oscuro estilo perk de Skyrim.
 */
const TECH_META = {
  CSS3: { icons: [{ Icon: FaCss3Alt, color: "#1572B6" }] },
  Flexbox: { icons: [{ Icon: FaProjectDiagram, color: "#38BDF8" }] },
  Grid: { icons: [{ Icon: FaBorderAll, color: "#A855F7" }] },
  Responsive: { icons: [{ Icon: FaMobileAlt, color: "#F472B6" }] },
  Componentes: { icons: [{ Icon: FaPuzzlePiece, color: "#F59E0B" }] },
  Bootstrap: { icons: [{ Icon: SiBootstrap, color: "#7952B3" }] },
  JavaScript: { icons: [{ Icon: SiJavascript, color: "#F7DF1E" }] },
  "JavaScript Vanilla": { icons: [{ Icon: SiJavascript, color: "#F7DF1E" }] },
  APIs: { icons: [{ Icon: FaPlug, color: "#22C55E" }] },
  DOM: { icons: [{ Icon: FaSitemap, color: "#F97316" }] },
  Fetch: { icons: [{ Icon: FaCloudDownloadAlt, color: "#0EA5E9" }] },
  React: { icons: [{ Icon: SiReact, color: "#61DAFB" }] },
  "React 19": { icons: [{ Icon: SiReact, color: "#61DAFB" }] },
  "Next.js": { icons: [{ Icon: SiNextdotjs, color: "#F8FAFC" }] },
  "Next.js 16": { icons: [{ Icon: SiNextdotjs, color: "#F8FAFC" }] },
  Hooks: { icons: [{ Icon: FaCodeBranch, color: "#61DAFB" }] },
  Context: { icons: [{ Icon: FaSitemap, color: "#61DAFB" }] },
  TypeScript: { icons: [{ Icon: SiTypescript, color: "#3178C6" }] },
  "Tailwind CSS 4": { icons: [{ Icon: SiTailwindcss, color: "#06B6D4" }] },
  "CSS3 Keyframes": { icons: [{ Icon: FaCss3Alt, color: "#1572B6" }] },
  "HTML5 Canvas": { icons: [{ Icon: FaHtml5, color: "#E34F26" }] },
  "Web Audio API": { icons: [{ Icon: FaMusic, color: "#F97316" }] },
  "CSS Modules": { icons: [{ Icon: SiCssmodules, color: "#1572B6" }] },
  "PHP 8.3+ & Laravel 11/13": {
    icons: [
      { Icon: SiPhp, color: "#777BB4" },
      { Icon: SiLaravel, color: "#FF2D20" },
    ],
  },
  "MySQL 8.0": { icons: [{ Icon: SiMysql, color: "#4479A1" }] },
  "Blade + Tailwind CSS + Alpine.js": {
    icons: [
      { Icon: FaFileCode, color: "#FF2D20" },
      { Icon: SiTailwindcss, color: "#06B6D4" },
      { Icon: SiAlpinedotjs, color: "#8BC0D0" },
    ],
  },
  "Python 3 + Flask + OpenAI Whisper": {
    icons: [
      { Icon: SiPython, color: "#3776AB" },
      { Icon: SiFlask, color: "#F8FAFC" },
      { Icon: FaMicrophone, color: "#10A37F" },
    ],
  },
  "dcm4chee-arc-light": { icons: [{ Icon: FaXRay, color: "#0EA5E9" }] },
  "Laravel Storage Disks": { icons: [{ Icon: SiLaravel, color: "#FF2D20" }] },
  Python: { icons: [{ Icon: SiPython, color: "#3776AB" }] },
  Tryton: { icons: [{ Icon: FaCubes, color: "#14B8A6" }] },
  PostgreSQL: { icons: [{ Icon: SiPostgresql, color: "#4169E1" }] },
};

const FALLBACK_META = { icons: [{ Icon: FaCode, color: "#8E98A4" }] };

const KEYS_BY_LENGTH = Object.keys(TECH_META).sort(
  (a, b) => b.length - a.length,
);

export const getTechMeta = (name) => {
  if (!name) return FALLBACK_META;
  if (TECH_META[name]) return TECH_META[name];

  const normalized = String(name).toLowerCase();
  const match = KEYS_BY_LENGTH.find((key) =>
    normalized.includes(key.toLowerCase()),
  );

  return match ? TECH_META[match] : FALLBACK_META;
};

export default getTechMeta;
