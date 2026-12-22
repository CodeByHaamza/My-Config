// Coloration minimale du JavaScript : commentaires, textes, nombres, mots-clés.
const TOKEN =
  /(\/\/[^\n]*)|('(?:[^'\\\n]|\\.)*'?|`(?:[^`\\]|\\.)*`?)|\b(\d[\d_.]*)\b|\b(import|from|export|const|let|return|if|else|for|of|while|do|function|new|default|null|true|false)\b|([A-Za-z_$][\w$]*)(?=\()/g;
const KINDS = ['comment', 'string', 'number', 'keyword', 'call'];

export function colorize(source) {
  const lines = [[]];
  const push = (kind, text) =>
    text.split('\n').forEach((part, i) => {
      if (i) lines.push([]);
      if (part) lines[lines.length - 1].push([kind, part]);
    });
  let last = 0;
  for (const match of source.matchAll(TOKEN)) {
    push('plain', source.slice(last, match.index));
    push(KINDS[match.slice(1).findIndex((group) => group !== undefined)], match[0]);
    last = match.index + match[0].length;
  }
  push('plain', source.slice(last));
  return lines;
}
