import { useState } from 'react';

const MAX = 180;
const KEY = 'my-config:machine-a-ecrire';

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? null;
  } catch {
    return null;
  }
}

// La machine à écrire : le seul endroit où l'on respire. Le mot reste dans le
// navigateur du visiteur, rien n'est envoyé.
export default function Typewriter() {
  const [saved, setSaved] = useState(read);
  const [text, setText] = useState('');
  const save = (event) => {
    event.preventDefault();
    const entry = {
      text: text.trim() || 'Chapitre 1. Toujours en vie.',
      count: (saved?.count ?? 0) + 1,
    };
    try {
      localStorage.setItem(KEY, JSON.stringify(entry));
    } catch {
      // Navigation privée : on garde au moins la sauvegarde affichée.
    }
    setSaved(entry);
    setText('');
  };
  return (
    <form onSubmit={save} className="re-paper mx-auto max-w-3xl">
      <label htmlFor="re-note" className="block text-2xl">
        Sauvegarder ?
      </label>
      <textarea
        id="re-note"
        rows="4"
        maxLength={MAX}
        value={text}
        placeholder="Laisse une trace avant de repartir."
        onChange={(event) => setText(event.target.value)}
        className="mt-4 w-full resize-none bg-transparent text-xl leading-9 outline-none placeholder:text-[#5d4a34]"
      />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          className="cursor-pointer bg-[#241a10] px-6 py-3 text-lg text-[#e8dcc0]"
        >
          Utiliser un ruban encreur
        </button>
        <p aria-live="polite">
          {saved ? `Sauvegarde ${saved.count} : « ${saved.text} »` : 'Aucune sauvegarde.'}
        </p>
      </div>
    </form>
  );
}
