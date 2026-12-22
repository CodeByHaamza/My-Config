import { useState } from 'react';
import GameSelect from '@/features/hardware/components/GameSelect.jsx';
import { fpsVideos } from '@/features/hardware/data/gpu.js';

// Benchmarks FPS en vidéo : sélection du jeu (jaquettes) puis lecteur
// YouTube intégré (domaine nocookie, chargement paresseux).
export default function FpsVideos() {
  const [videoId, setVideoId] = useState(fpsVideos[0].id);
  const video = fpsVideos.find((v) => v.id === videoId);

  return (
    <div>
      <GameSelect
        label="Choisir la vidéo"
        options={fpsVideos}
        value={videoId}
        onChange={setVideoId}
      />

      <p className="mt-3 text-sm text-muted">
        <strong className="text-slate-200">{video.name}</strong>, {video.meta}.
      </p>

      <div className="mt-4 aspect-video overflow-hidden rounded-xl border border-white/10 bg-black">
        <iframe
          key={video.youtubeId}
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
          title={`Comparatif FPS, ${video.name}`}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </div>
  );
}
