
import { Game, GameCategory } from '../types.ts';

export const GAMES_DATA: Game[] = [
  {
    id: 'ultrakill',
    title: 'ULTRAKILL',
    description: 'Mankind is dead. Blood is fuel. Hell is full. High-octane retro FPS action.',
    thumbnail: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://poki.com/en/g/ultrakill',
    category: GameCategory.ACTION,
    rating: 4.9
  },
  {
    id: '1v1-lol',
    title: '1v1.LOL',
    description: 'The ultimate third-person shooter and building simulator. Outbuild and outshoot your opponents.',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://1v1.lol/',
    category: GameCategory.ACTION,
    rating: 4.8
  },
  {
    id: 'shell-shockers',
    title: 'Shell Shockers',
    description: 'The world\'s most popular egg-based multiplayer shooter. Crack some shells!',
    thumbnail: 'https://images.unsplash.com/photo-1581456410273-05b634812328?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://shellshock.io/',
    category: GameCategory.ACTION,
    rating: 4.7
  },
  {
    id: 'drift-hunters',
    title: 'Drift Hunters',
    description: 'High-speed drifting simulator with incredible physics and customizable cars.',
    thumbnail: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://www.drift-hunters.com/',
    category: GameCategory.DRIVING,
    rating: 4.6
  },
  {
    id: 'slope',
    title: 'Slope',
    description: 'A fast-paced platformer that tests your reflexes on an endless neon course.',
    thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://slope.io/',
    category: GameCategory.ACTION,
    rating: 4.5
  },
  {
    id: '2048',
    title: '2048',
    description: 'Join the numbers and get to the 2048 tile! A legendary mathematical puzzle.',
    thumbnail: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://play2048.co/',
    category: GameCategory.PUZZLE,
    rating: 4.8
  },
  {
    id: 'tetris-web',
    title: 'Classic Tetris',
    description: 'The world-famous puzzle game that everyone knows. Stack the blocks!',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://tetris.com/play-tetris',
    category: GameCategory.PUZZLE,
    rating: 4.9
  },
  {
    id: 'cookie-clicker',
    title: 'Cookie Clicker',
    description: 'Bake an infinite amount of cookies and build a massive baking empire.',
    thumbnail: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://orteil.dashnet.org/cookieclicker/',
    category: GameCategory.ARCADE,
    rating: 4.9
  },
  {
    id: 'crossy-road',
    title: 'Crossy Road',
    description: 'Why did the chicken cross the road? Dodge traffic and navigate rivers!',
    thumbnail: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://poki.com/en/g/crossy-road',
    category: GameCategory.ARCADE,
    rating: 4.7
  },
  {
    id: 'retro-bowl',
    title: 'Retro Bowl',
    description: 'The perfect game for the armchair quarterback. Manage your team to glory.',
    thumbnail: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://poki.com/en/g/retro-bowl',
    category: GameCategory.SPORTS,
    rating: 4.9
  },
  {
    id: 'moto-x3m',
    title: 'Moto X3M',
    description: 'The ultimate bike racing game with challenging levels and crazy stunts.',
    thumbnail: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://poki.com/en/g/moto-x3m',
    category: GameCategory.DRIVING,
    rating: 4.7
  },
  {
    id: 'subway-surfers',
    title: 'Subway Surfers',
    description: 'The ultimate endless runner. Dash and dodge trains in iconic cities.',
    thumbnail: 'https://images.unsplash.com/photo-1628277613967-6abca504d0ac?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://poki.com/en/g/subway-surfers',
    category: GameCategory.ARCADE,
    rating: 4.8
  },
  {
    id: 'basketball-stars',
    title: 'Basketball Stars',
    description: 'Show off your skills in this fast-paced 1-on-1 basketball game.',
    thumbnail: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://poki.com/en/g/basketball-stars',
    category: GameCategory.SPORTS,
    rating: 4.5
  },
  {
    id: 'smash-karts',
    title: 'Smash Karts',
    description: '3D multiplayer kart battle game. Drive fast, use power-ups, and blow up karts.',
    thumbnail: 'https://images.unsplash.com/photo-1595113316349-9fa4ee24f884?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://smashkarts.io/',
    category: GameCategory.DRIVING,
    rating: 4.8
  },
  {
    id: 'run-3',
    title: 'Run 3',
    description: 'Navigate through a series of challenging tunnels in outer space.',
    thumbnail: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://poki.com/en/g/run-3',
    category: GameCategory.ARCADE,
    rating: 4.7
  },
  {
    id: 'fireboy-and-watergirl',
    title: 'Fireboy & Watergirl',
    description: 'Team up to solve elemental puzzles in this classic cooperative platformer.',
    thumbnail: 'https://images.unsplash.com/photo-1516245834210-c4c142787335?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://poki.com/en/g/fireboy-and-watergirl-1-the-forest-temple',
    category: GameCategory.PUZZLE,
    rating: 4.9
  },
  {
    id: 'geometry-dash-lite',
    title: 'Geometry Dash',
    description: 'Jump and fly your way through danger in this rhythm-based action platformer!',
    thumbnail: 'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://poki.com/en/g/geometry-dash',
    category: GameCategory.ARCADE,
    rating: 4.6
  },
  {
    id: 'krunker-io',
    title: 'Krunker.io',
    description: 'A fast-paced pixelated first-person shooter with various modes and classes.',
    thumbnail: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://krunker.io/',
    category: GameCategory.ACTION,
    rating: 4.7
  },
  {
    id: 'slither-io',
    title: 'Slither.io',
    description: 'Consume glowing orbs to grow longer while avoiding other snakes.',
    thumbnail: 'https://images.unsplash.com/photo-1524143986875-3b098d78b363?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://slither.io/',
    category: GameCategory.ARCADE,
    rating: 4.5
  },
  {
    id: 'paper-io-2',
    title: 'Paper.io 2',
    description: 'Capture as much territory as possible and conquer the space!',
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://paper-io.com/',
    category: GameCategory.ARCADE,
    rating: 4.6
  },
  {
    id: 'hole-io',
    title: 'Hole.io',
    description: 'Eat everything in sight as a black hole and grow as large as possible.',
    thumbnail: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://hole-io.com/',
    category: GameCategory.ARCADE,
    rating: 4.4
  },
  {
    id: 'zombs-royale',
    title: 'Zombs Royale',
    description: 'A massive 100-player 2D battle royale game with intense action.',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://zombsroyale.io/',
    category: GameCategory.ACTION,
    rating: 4.6
  },
  {
    id: 'agar-io',
    title: 'Agar.io',
    description: 'The original cell-consumption IO game. Eat or be eaten.',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://agar.io/',
    category: GameCategory.ARCADE,
    rating: 4.5
  },
  {
    id: 'bloons-td-4',
    title: 'Bloons TD 4',
    description: 'The classic tower defense game. Defend your base against the incoming bloons!',
    thumbnail: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://poki.com/en/g/bloons-td-4',
    category: GameCategory.PUZZLE,
    rating: 4.8
  },
  {
    id: 'tunnel-rush',
    title: 'Tunnel Rush',
    description: 'A lightning-fast kaleidoscope journey. Do you have the speed to survive?',
    thumbnail: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://poki.com/en/g/tunnel-rush',
    category: GameCategory.ACTION,
    rating: 4.6
  },
  {
    id: 'voxiom-io',
    title: 'Voxiom.io',
    description: 'A real-time multiplayer voxel-based survival shooter with crafting elements.',
    thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://voxiom.io/',
    category: GameCategory.ACTION,
    rating: 4.4
  },
  {
    id: 'pac-man-google',
    title: 'PAC-MAN',
    description: 'The original arcade classic. Navigate the maze and avoid the ghosts!',
    thumbnail: 'https://images.unsplash.com/photo-1579306194872-64d34724282a?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://www.google.com/logos/2010/pacman10-i.html',
    category: GameCategory.ARCADE,
    rating: 5.0
  },
  {
    id: 'bitlife-sim',
    title: 'BitLife',
    description: 'A text-based life simulator. How will you live your life?',
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://poki.com/en/g/bitlife-life-simulator',
    category: GameCategory.PUZZLE,
    rating: 4.7
  },
  {
    id: 'madalin-cars-2',
    title: 'Madalin Stunt Cars 2',
    description: 'The ultimate car playground. Drive supercars and perform insane stunts.',
    thumbnail: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://poki.com/en/g/madalin-stunt-cars-2',
    category: GameCategory.DRIVING,
    rating: 4.8
  },
  {
    id: 'happy-wheels-clone',
    title: 'Happy Wheels',
    description: 'The physics-based bloody obstacle course game that changed everything.',
    thumbnail: 'https://images.unsplash.com/photo-1531259683007-016a7b628fc3?q=80&w=400&h=300&auto=format&fit=crop',
    iframeUrl: 'https://totaljerkface.com/happy_wheels.tjf',
    category: GameCategory.ARCADE,
    rating: 4.6
  }
];
