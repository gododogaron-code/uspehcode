import React from 'react';

interface PixelSprite {
  grid: string[];
  palette: Record<string, string>;
}

const LEGACY_EMOJI_MAP: Record<string, string> = {
  '🤖': 'robot',
  '🐱': 'cat',
  '👩‍🚀': 'crt',
  '🦖': 'dino',
  '🦊': 'ghost',
  '🧙': 'wizard',
  '👾': 'invader',
  '🚀': 'rocket',
};

const SPRITES: Record<string, PixelSprite> = {
  // 1. Space Invader (1980s Arcade)
  invader: {
    palette: {
      G: '#33ff66',
      D: '#15803d',
      E: '#0b0e14',
    },
    grid: [
      '............',
      '..G......G..',
      '...G....G...',
      '..GGGGGGGG..',
      '.GGEGGGGEGG.',
      'GGGGGGGGGGGG',
      'G.GGGGGGGG.G',
      'G.G......G.G',
      '...GG..GG...',
      '..D......D..',
      '............',
      '............',
    ],
  },

  // 2. Retro Arcade Pac-Hero
  pacman: {
    palette: {
      Y: '#facc15',
      O: '#ca8a04',
      E: '#0b0e14',
      W: '#ffffff',
    },
    grid: [
      '............',
      '....YYYY....',
      '..YYYYYYYY..',
      '.YYYYEYYYYY.',
      '.YYYYYYYYY..',
      '.YYYYYYY....',
      '.YYYYY......',
      '.YYYYYYY....',
      '.YYYYYYYYY..',
      '..YYYYYYYY..',
      '....OOOO....',
      '............',
    ],
  },

  // 3. 3.5" Floppy Disk (1990s PC)
  floppy: {
    palette: {
      B: '#2563eb',
      D: '#1e3a8a',
      S: '#cbd5e1',
      W: '#f8fafc',
      R: '#ef4444',
      K: '#0f172a',
    },
    grid: [
      '.BBBBBBBBB..',
      '.B.SSSSS.BB.',
      '.B.SSKSS.BB.',
      '.B.SSSSS.BB.',
      '.BBBBBBBBBB.',
      '.BBBBBBBBBB.',
      '.B.WWWWWW.B.',
      '.B.WRRRRW.B.',
      '.B.WWWWWW.B.',
      '.B.WWWWWW.B.',
      '.DDDDDDDDDD.',
      '............',
    ],
  },

  // 4. CRT Monitor with DOS Prompt >_
  crt: {
    palette: {
      C: '#d6d3c4',
      D: '#8a8678',
      S: '#0f291e',
      G: '#4ade80',
      L: '#ef4444',
    },
    grid: [
      '.CCCCCCCCCC.',
      '.CSSSSSSSSC.',
      '.CSGSSSSSSC.',
      '.CSSGSSSSSC.',
      '.CSGSSGGSSC.',
      '.CSSSSSSSSC.',
      '.CCCCCCCCLC.',
      '..DDDDDDDD..',
      '....CCCC....',
      '..CCCCCCCC..',
      '..DDDDDDDD..',
      '............',
    ],
  },

  // 5. 8-bit Robot Cyborg-88
  robot: {
    palette: {
      A: '#f59e0b',
      M: '#94a3b8',
      D: '#475569',
      C: '#38bdf8',
      K: '#0f172a',
    },
    grid: [
      '.....AA.....',
      '.....MM.....',
      '..MMMMMMMM..',
      '.MKKKKKKKKM.',
      '.MKCCKKCCKM.',
      '.MKKKKKKKKM.',
      '..MMMMMMMM..',
      '.DMMAMMMAMD.',
      '..MMMMMMMM..',
      '...DD..DD...',
      '..DDD..DDD..',
      '............',
    ],
  },

  // 6. 8-bit Tamagotchi / Dendy Cat
  cat: {
    palette: {
      O: '#f97316',
      L: '#fdba74',
      W: '#fef3c7',
      E: '#0f172a',
      P: '#f472b6',
    },
    grid: [
      '............',
      '.OO......OO.',
      '.OLO....OLO.',
      '.OOOOOOOOOO.',
      '.OOWOOOOOOW.',
      '.OOEOOOOEOW.',
      '.OOOOWWOOOO.',
      '.OOOOOPOOOO.',
      '..OOWWWWOO..',
      '...OOOOOO...',
      '..OO....OO..',
      '............',
    ],
  },

  // 7. 80s Arcade Starfighter Rocket
  rocket: {
    palette: {
      W: '#f1f5f9',
      R: '#ef4444',
      B: '#38bdf8',
      Y: '#facc15',
      O: '#f97316',
    },
    grid: [
      '.....WW.....',
      '....WWWW....',
      '....WBBW....',
      '...WWBBWW...',
      '...WWWWWW...',
      '..RWWWWWWR..',
      '.RRWWWWWWRR.',
      '.RRWWWWWWWR.',
      '.R..WWWW..R.',
      '....OYYO....',
      '.....OO.....',
      '............',
    ],
  },

  // 8. 90s DOS RPG Wizard
  wizard: {
    palette: {
      P: '#6366f1',
      D: '#312e81',
      Y: '#facc15',
      S: '#fcd34d',
      W: '#e2e8f0',
      E: '#0f172a',
    },
    grid: [
      '.....PP.....',
      '....PPPP....',
      '...PPYPPP...',
      '..PPPPPPPP..',
      '.DDDDDDDDDD.',
      '...SSSSSS...',
      '...SESSES...',
      '...SSSSSS...',
      '..WWWWWWWW..',
      '...WWWWWW...',
      '....WWWW....',
      '............',
    ],
  },

  // 9. 8-bit Pixel Dino
  dino: {
    palette: {
      G: '#22c55e',
      D: '#15803d',
      L: '#bbf7d0',
      E: '#0f172a',
    },
    grid: [
      '.....GGGGGG.',
      '....GGEGGGG.',
      '....GGGGGGG.',
      '....GGGG....',
      '...GGGGGG...',
      '.G.GGGG.....',
      '.GGGGGG.....',
      '..GGGGGG....',
      '...GGGGG....',
      '...GG..GG...',
      '...DD..DD...',
      '............',
    ],
  },

  // 10. Classic 8-bit Dendy / NES Gamepad
  gamepad: {
    palette: {
      G: '#cbd5e1',
      D: '#475569',
      K: '#0f172a',
      R: '#ef4444',
    },
    grid: [
      '............',
      '............',
      '.GGGGGGGGGG.',
      'GDDDDDDDDDDG',
      'GDKDDDDDDDDG',
      'GKKKDDDKDRDG',
      'GDKDDDDDRDDG',
      'GDDDDDDDDDDG',
      '.GGGGGGGGGG.',
      '............',
      '............',
      '............',
    ],
  },

  // 11. 80s Arcade Maze Ghost
  ghost: {
    palette: {
      C: '#22d3ee',
      D: '#0891b2',
      W: '#ffffff',
      B: '#1d4ed8',
    },
    grid: [
      '............',
      '....CCCC....',
      '..CCCCCCCC..',
      '.CCWWCCWWCC.',
      '.CCWBCCWBCC.',
      '.CCCCCCCCCC.',
      '.CCCCCCCCCC.',
      '.CCCCCCCCCC.',
      '.CCCCCCCCCC.',
      '.CC.CCCC.CC.',
      '.D...DD...D.',
      '............',
    ],
  },

  // 12. 80s/90s Audio Cassette (ZX Spectrum / Tape)
  cassette: {
    palette: {
      K: '#334155',
      D: '#1e293b',
      O: '#f59e0b',
      W: '#f8fafc',
      C: '#94a3b8',
    },
    grid: [
      '............',
      '.KKKKKKKKKK.',
      '.KOOOOOOOO.',
      '.KOWWWWWWOK.',
      '.KOWCKKCWOK.',
      '.KOWWWWWWOK.',
      '.KKKKKKKKKK.',
      '..KDDDDDDK..',
      '..KDCKKCDK..',
      '..KKKKKKKK..',
      '............',
      '............',
    ],
  },
};

export interface RetroAvatarProps {
  avatar?: string;
  size?: number;
  className?: string;
  title?: string;
}

export const RetroAvatar: React.FC<RetroAvatarProps> = ({
  avatar,
  size = 24,
  className = '',
  title,
}) => {
  const key = (avatar && (SPRITES[avatar] ? avatar : LEGACY_EMOJI_MAP[avatar])) || 'invader';
  const sprite = SPRITES[key] || SPRITES.invader;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className={`inline-block shrink-0 select-none ${className}`}
      style={{ imageRendering: 'pixelated' }}
      aria-label={title || key}
      role="img"
    >
      {title && <title>{title}</title>}
      {sprite.grid.map((row, y) =>
        row.split('').map((ch, x) => {
          const fill = sprite.palette[ch];
          if (!fill) return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />;
        })
      )}
    </svg>
  );
};
