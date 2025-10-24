import { PlaceHolderImages } from '@/lib/placeholder-images';

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

export const characters = [
  {
    id: 'solid-snake',
    name: 'Solid Snake',
    bio: 'A legendary soldier, skilled in stealth and espionage. Known for repeatedly saving the world from the threat of Metal Gear.',
    image: getImage('solid-snake')
  },
  {
    id: 'big-boss',
    name: 'Big Boss',
    bio: 'The greatest soldier of the 20th century and the original "Snake." His legacy is complex, casting a long shadow over global events.',
    image: getImage('big-boss')
  },
  {
    id: 'ocelot',
    name: 'Revolver Ocelot',
    bio: 'A master of interrogation and a gunslinger with a flair for the dramatic. His allegiances are often as shifting as his personality.',
    image: getImage('ocelot')
  }
];

export const funFacts = [
  {
    id: 'fact1',
    title: 'What\'s with the cardboard box?',
    content: 'The cardboard box is a recurring item in the series, used by characters to sneak past enemies. It\'s surprisingly effective, becoming an iconic and often humorous element of stealth gameplay.'
  },
  {
    id: 'fact2',
    title: 'The "La-Li-Lu-Le-Lo"?',
    content: 'The "La-Li-Lu-Le-Lo" is a code name for The Patriots, a secret organization that manipulates global events from the shadows. The unusual name is used to create an air of mystery and control.'
  },
  {
    id: 'fact3',
    title: 'Psycho Mantis Reads Your Mind',
    content: 'In Metal Gear Solid on the PlayStation, the boss Psycho Mantis would "read" the player\'s memory card and comment on other Konami games they had played, a fourth-wall-breaking moment that blew minds in 1998.'
  }
];

export const memes = [
  { id: 'meme1', image: getImage('meme1') },
  { id: 'meme2', image: getImage('meme2') },
  { id: 'meme3', image: getImage('meme3') },
  { id: 'meme4', image: getImage('meme4') }
];

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/memes', label: 'Meme Gallery' }
];

export const heroImage = getImage('hero-background');
