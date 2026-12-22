import {
  siBlender,
  siDiscord,
  siDocker,
  siGit,
  siLinux,
  siObsidian,
  siOperagx,
  siSteam,
  siVlcmediaplayer,
} from 'simple-icons';

// Logos de Simple Icons (CC0). VS Code n'y est plus : un simple chevron de code
// le remplace, comme pour la page des langages.
const PATHS = {
  vscode: 'M8.5 5 1.5 12l7 7 1.9-1.9L5.3 12l5.1-5.1zM15.5 5l-1.9 1.9 5.1 5.1-5.1 5.1 1.9 1.9 7-7z',
  docker: siDocker.path,
  github: siGit.path,
  terminal: siLinux.path,
  blender: siBlender.path,
  obsidian: siObsidian.path,
  vlc: siVlcmediaplayer.path,
  steam: siSteam.path,
  'opera-gx': siOperagx.path,
  discord: siDiscord.path,
  langages:
    'M7 3C4.8 3 4 4.2 4 6v3c0 1.4-.6 2-2 2v2c1.4 0 2 .6 2 2v3c0 1.8.8 3 3 3h1.5v-2H7.300c-.9 0-1.200-.4-1.200-1.300V15c0-1.500-.5-2.500-1.800-3 1.300-.5 1.800-1.500 1.800-3V6.300C6.100 5.400 6.400 5 7.300 5h1.200V3zm10 0h-1.500v2h1.200c.9 0 1.200.4 1.200 1.300V9c0 1.500.5 2.500 1.800 3-1.300.5-1.800 1.500-1.800 3v2.700c0 .9-.3 1.300-1.200 1.300h-1.200v2H17c2.200 0 3-1.200 3-3v-3c0-1.400.6-2 2-2v-2c-1.400 0-2-.6-2-2V6c0-1.800-.8-3-3-3z',
};

export default function AppIcon({ id, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d={PATHS[id]} />
    </svg>
  );
}
