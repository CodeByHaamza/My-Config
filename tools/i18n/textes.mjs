// Les phrases d'un fichier source, et leur remplacement.
//
// Le français reste écrit dans les composants. Pour l'anglais, la compilation
// lit le code, trouve chaque texte, et pose sa traduction de en.json à la place.
// Rien n'est ajouté au site : chaque langue a son propre code, déjà traduit.
import { parseSync } from 'vite';

// Jamais du texte : styles, adresses, réglages.
const ATTRIBUTES =
  /^(className|id|key|href|src|to|type|role|style|d|viewBox|fill|stroke.*|transform|rel|target|lang|htmlFor|aria-(hidden|live|labelledby|controls|describedby|expanded|pressed)|inputMode|name|preload|loading|mode|dur|values|attributeName|repeatCount|points|gradient.*|preserveAspectRatio|text-anchor|textAnchor|dominantBaseline)$/;
const NOT_TEXT = [
  /^[^\p{L}]*$/u, // aucune lettre
  /^(NFD|EUR|EN|FR|[A-Z]\d*)$/, // codes
  /^[#.@/][\w./#@-]*$|^(https?|mailto|data|blob|text|image|audio|video):/, // couleurs, chemins, adresses
  /^\/|^\S+\.(jsx?|webp|jpe?g|png|glb|css|svg|json)$/,
  /^(rgba?|hsla?|oklch|color-mix|(radial|linear|conic|repeating-\w+)-gradient|cubic-bezier|translate|rotate|scale|url|var|calc|min|max|clamp|perspective|drop-shadow|brightness)\w*\(/,
  /void main|gl_|uniform |varying /, // shaders
  /^(use client|use strict)$/,
  /^-?[\d.]+(px|em|rem|vh|vw|ms|s|deg|fr|cm|%)?( -?[\d.]+(px|em|rem|vh|vw|ms|s|deg|fr|cm|%)?)*$/,
];

// Des classes Tailwind ou du CSS : que des mots sans accent, dont un avec un tiret,
// un crochet ou un deux-points collé.
const isStyle = (text) =>
  !/[^\x20-\x7e\n]/.test(text) &&
  /\S[-:[]\S/.test(text) &&
  !/[A-Z?!]|[a-z][,.] |: | '/.test(text.replace(/\[[^\]]*\]/g, ''));

// Un prix, un pourcentage, un « : » : sans lettre, mais écrits autrement en anglais.
const isFrench = (text) =>
  !text.includes('void main') && /€|(^|\d) %|[\s\u00a0\u202f][:;?!](\s|$)|«/.test(text);

export const isText = (text) =>
  text.trim() !== '' &&
  (isFrench(text) || (!NOT_TEXT.some((r) => r.test(text.trim())) && !isStyle(text)));
// Un mot seul en minuscules : presque toujours un identifiant.
export const isWord = (text) =>
  text !== 'fr-FR' && (/^[a-z][\w-]*$/.test(text) || /^[a-z]+[A-Z]\w*$/.test(text));

const squash = (text) => text.replace(/\s+/g, ' ').trim();

// Chaque texte : sa position, sa clé (les trous d'un gabarit deviennent {0}, {1}…).
export function findTexts(code, file) {
  const { program, errors } = parseSync(file, code, { lang: 'jsx' });
  if (errors.length) throw new Error(`${file} : ${errors[0].message}`);
  const found = [];
  const visit = (node, parent, slot) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) return node.forEach((child) => visit(child, parent, slot));
    if (typeof node.type !== 'string') return;
    if (/^(Import|ExportAll)/.test(node.type)) return;
    if (node.type === 'JSXAttribute' && ATTRIBUTES.test(node.name.name ?? '')) return;
    if (node.type === 'ExpressionStatement' && node.directive) return;
    if (node.type === 'TaggedTemplateExpression') return;
    if (node.type === 'JSXText') {
      const text = squash(node.value);
      if (/\p{L}/u.test(text) || isFrench(node.value)) {
        const raw = code.slice(node.start, node.end);
        const from = node.start + raw.match(/^\s*/)[0].length;
        found.push({
          kind: 'jsx',
          key: text,
          start: from,
          end: node.end - raw.match(/\s*$/)[0].length,
        });
      }
      return;
    }
    if (node.type === 'Literal' && typeof node.value === 'string') {
      const isKey = slot === 'key' && parent.type === 'Property' && !parent.computed;
      if (!isKey && isText(node.value))
        found.push({
          kind: parent.type === 'JSXAttribute' ? 'attribute' : 'string',
          key: node.value,
          start: node.start,
          end: node.end,
        });
      return;
    }
    if (node.type === 'TemplateLiteral' && node.expressions.length) {
      const key = node.quasis
        .map((q, i) => q.value.cooked + (i < node.expressions.length ? `{${i}}` : ''))
        .join('');
      if (isText(key.replace(/\{\d+\}/g, '0')))
        found.push({
          kind: 'template',
          key,
          start: node.start,
          end: node.end,
          holes: node.expressions,
        });
      return visit(node.expressions, node, 'expressions');
    }
    if (node.type === 'TemplateLiteral') {
      const key = node.quasis[0].value.cooked;
      if (isText(key)) found.push({ kind: 'string', key, start: node.start, end: node.end });
      return;
    }
    for (const [name, child] of Object.entries(node))
      if (name !== 'type' && child && typeof child === 'object') visit(child, node, name);
  };
  visit(program, null, null);
  return found;
}

const quote = (text) =>
  `'${text.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`;

// Remplace les textes d'un fichier. `lookup(clé, genre)` rend la traduction, ou undefined.
export function translate(code, file, lookup) {
  const render = (from, to, texts) => {
    let out = '';
    let at = from;
    for (const text of texts) {
      if (text.start < at || text.end > to) continue;
      const next = lookup(text.key, text.kind);
      if (next === undefined || next === text.key) continue;
      let before = code.slice(at, text.start);
      // ⌫ : la ponctuation anglaise colle au mot d'avant.
      if (next.startsWith('⌫')) before = before.replace(/(\s|\{' '\})+$/, '');
      const clean = next.replace(/^⌫/, '');
      let value = clean;
      if (text.kind === 'string') value = quote(clean);
      if (text.kind === 'attribute') value = `{${quote(clean)}}`;
      if (text.kind === 'template') {
        const inner = texts.filter((t) => t.start > text.start && t.end < text.end);
        value = `\`${clean.replace(/[`\\]/g, '\\$&').replace(/\{(\d+)\}/g, (_, i) => {
          const { start, end } = text.holes[i];
          return `\${${render(
            start,
            end,
            inner.filter((t) => t.start >= start && t.end <= end),
          )}}`;
        })}\``;
      }
      out += before + value;
      at = text.end;
    }
    return out + code.slice(at, to);
  };
  return render(0, code.length, findTexts(code, file));
}
