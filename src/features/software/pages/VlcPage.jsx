import { useEffect, useRef, useState } from 'react';
import SoftPage from '../SoftPage.jsx';

const BARS = 72;

// Le fichier choisi reste dans le navigateur : il est lu par une adresse
// locale (blob), jamais envoyé.
export default function VlcPage() {
  const [media, setMedia] = useState(null); // { url, name, video }
  const [error, setError] = useState(false);
  const [over, setOver] = useState(false);
  const player = useRef(null);
  const canvas = useRef(null);
  const audio = useRef(null);

  useEffect(() => () => media && URL.revokeObjectURL(media.url), [media]);
  useEffect(() => () => audio.current?.context.close(), []);

  const open = (file) => {
    if (!file) return;
    setError(false);
    setMedia({
      url: URL.createObjectURL(file),
      name: file.name,
      video: file.type.startsWith('video'),
    });
  };

  // Branché au premier « lecture » : les navigateurs exigent un geste.
  const connect = () => {
    if (audio.current) {
      audio.current.context.resume();
      return;
    }
    const context = new AudioContext();
    const analyser = context.createAnalyser();
    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = 0.8;
    context.createMediaElementSource(player.current).connect(analyser);
    analyser.connect(context.destination);
    audio.current = { context, analyser, data: new Uint8Array(analyser.frequencyBinCount) };
  };

  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext?.('2d');
    if (!ctx) return undefined;
    let frame = 0;
    const draw = (now) => {
      const w = (el.width = el.clientWidth);
      const h = (el.height = el.clientHeight);
      const a = audio.current;
      if (a) a.analyser.getByteFrequencyData(a.data);
      const playing = player.current && !player.current.paused;
      for (let i = 0; i < BARS; i++) {
        // Échelle logarithmique : autant de place aux basses qu'aux aigus.
        const bin = Math.floor(2 * (110 / 2) ** (i / BARS));
        const level =
          a && playing
            ? a.data[bin] / 255
            : 0.06 + 0.05 * (1 + Math.sin(now / 500 + i * 0.35)) * (1 + Math.sin(i * 0.13));
        const bh = level * h * 0.92;
        ctx.fillStyle = `hsl(${28 - level * 24} 100% ${50 + level * 12}%)`;
        ctx.fillRect((i / BARS) * w, h - bh, w / BARS - 3, bh);
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <SoftPage
      id="vlc"
      title="Donne-lui n’importe quoi"
      intro="Dépose une musique ou une vidéo de ton ordinateur : elle se lit ici, avec son spectre en direct. Le fichier ne quitte pas ta machine."
      note="Le vrai VLC lit bien plus de formats que ton navigateur. C’est pour ça qu’il est installé sur toutes mes machines."
    >
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setOver(false);
          open(event.dataTransfer.files[0]);
        }}
        className={`overflow-hidden rounded-2xl bg-panel outline-4 -outline-offset-4 ${over ? 'outline-accent' : 'outline-transparent'}`}
      >
        <video
          ref={player}
          src={media?.url}
          controls={Boolean(media)}
          onPlay={connect}
          onError={() => media && setError(true)}
          className={`w-full bg-black ${media?.video ? 'max-h-[60vh]' : media ? 'h-16' : 'hidden'}`}
        >
          <track kind="captions" />
        </video>
        <canvas ref={canvas} className="h-72 w-full" aria-hidden="true" />
        <div className="flex flex-wrap items-center gap-5 p-6">
          <label className="cursor-pointer bg-accent px-7 py-3 font-bold text-ink focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-white">
            Ouvrir un fichier
            <input
              type="file"
              accept="audio/*,video/*"
              className="sr-only"
              onChange={(event) => open(event.target.files[0])}
            />
          </label>
          <p className="text-slate-300" aria-live="polite">
            {error
              ? 'Ton navigateur ne connaît pas ce format. VLC, lui, l’aurait lu.'
              : (media?.name ?? 'ou dépose-le directement ici')}
          </p>
        </div>
      </div>
    </SoftPage>
  );
}
