// Le même petit programme partout : la température monte de 7 °C par minute, on
// prévient au-dessus de 80. Départ à 60 °C.
export const OUTPUT = ['60 ok', '67 ok', '74 ok', '81 trop chaud'];

export const LANGUAGES = [
  {
    name: 'JavaScript',
    note: 'Celui de ce site.',
    code: `for (let t = 60; t <= 81; t += 7) {\n  console.log(t, t > 80 ? 'trop chaud' : 'ok');\n}`,
  },
  {
    name: 'TypeScript',
    note: 'Le même, avec un filet.',
    code: `const etat = (t: number): string =>\n  t > 80 ? 'trop chaud' : 'ok';\n\nfor (let t = 60; t <= 81; t += 7) {\n  console.log(t, etat(t));\n}`,
  },
  {
    name: 'Python',
    note: 'Celui des scripts Blender.',
    code: `for t in range(60, 82, 7):\n    print(t, "trop chaud" if t > 80 else "ok")`,
  },
  {
    name: 'C',
    note: 'Au plus près de la machine.',
    code: `#include <stdio.h>\n\nint main(void) {\n  for (int t = 60; t <= 81; t += 7)\n    printf("%d %s\\n", t, t > 80 ? "trop chaud" : "ok");\n}`,
  },
  {
    name: 'C#',
    note: 'Celui d’Unity.',
    code: `for (int t = 60; t <= 81; t += 7)\n    Console.WriteLine($"{t} {(t > 80 ? "trop chaud" : "ok")}");`,
  },
  {
    name: 'Rust',
    note: 'Le compilateur relit derrière toi.',
    code: `fn main() {\n    for t in (60..=81).step_by(7) {\n        println!("{t} {}", if t > 80 { "trop chaud" } else { "ok" });\n    }\n}`,
  },
  {
    name: 'Go',
    note: 'Une seule boucle pour tout.',
    code: `package main\n\nimport "fmt"\n\nfunc main() {\n\tfor t := 60; t <= 81; t += 7 {\n\t\tetat := "ok"\n\t\tif t > 80 {\n\t\t\tetat = "trop chaud"\n\t\t}\n\t\tfmt.Println(t, etat)\n\t}\n}`,
  },
  {
    name: 'Java',
    note: 'Une classe, même pour quatre lignes.',
    code: `class Sonde {\n  public static void main(String[] args) {\n    for (int t = 60; t <= 81; t += 7)\n      System.out.println(t + " " + (t > 80 ? "trop chaud" : "ok"));\n  }\n}`,
  },
  {
    name: 'PHP',
    note: 'Le web qui tient depuis trente ans.',
    code: `<?php\nfor ($t = 60; $t <= 81; $t += 7) {\n    echo $t, ' ', $t > 80 ? 'trop chaud' : 'ok', PHP_EOL;\n}`,
  },
  {
    name: 'SQL',
    note: 'On décrit le résultat, pas la boucle.',
    code: `WITH RECURSIVE releve(t) AS (\n  SELECT 60\n  UNION ALL\n  SELECT t + 7 FROM releve WHERE t < 81\n)\nSELECT t, CASE WHEN t > 80 THEN 'trop chaud' ELSE 'ok' END\nFROM releve;`,
  },
  {
    name: 'Bash',
    note: 'Pour quand ça doit juste marcher.',
    code: `for t in $(seq 60 7 81); do\n  if [ "$t" -gt 80 ]; then echo "$t trop chaud"\n  else echo "$t ok"; fi\ndone`,
  },
  {
    name: 'Lua',
    note: 'Celui des mods.',
    code: `for t = 60, 81, 7 do\n  print(t .. " " .. (t > 80 and "trop chaud" or "ok"))\nend`,
  },
];
