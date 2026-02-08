
import { AvatarStyle } from './types';

export const AVATAR_STYLES: AvatarStyle[] = [
  {
    id: 'pixar',
    name: '3D Animation',
    description: 'Disney/Pixar inspired 3D character',
    prompt: 'Convert this person into a high-quality 3D animated character in the style of a modern Disney or Pixar movie. Soft lighting, expressive eyes, smooth textures, vibrant colors.',
    icon: '✨'
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    description: 'Neon-lit futuristic aesthetic',
    prompt: 'Transform this person into a cyberpunk character. Neon glowing accents, futuristic techwear, dark atmospheric lighting with blue and pink hues, high-tech urban background.',
    icon: '🤖'
  },
  {
    id: 'anime',
    name: 'Studio Ghibli',
    description: 'Hand-drawn Japanese anime style',
    prompt: 'Convert this photo into a beautiful Studio Ghibli style anime illustration. Soft watercolor textures, whimsical atmosphere, clean line art, expressive but simple facial features.',
    icon: '🎋'
  },
  {
    id: 'sketch',
    name: 'Pencil Sketch',
    description: 'Detailed graphite drawing',
    prompt: 'Transform this person into a highly detailed charcoal and pencil sketch. Professional hatching, realistic shading, fine lines, white paper texture.',
    icon: '✏️'
  },
  {
    id: 'pixel',
    name: '8-Bit Pixel',
    description: 'Retro video game style',
    prompt: 'Convert this person into a high-quality 32-bit pixel art character. Distinct color palette, retro video game aesthetic, clear features while maintaining pixel grid.',
    icon: '👾'
  },
  {
    id: 'superhero',
    name: 'Comic Book',
    description: 'Bold Marvel/DC style art',
    prompt: 'Transform this person into a superhero comic book character. Bold inks, vibrant flat colors, dramatic shadows, dynamic pose, professional comic book line art.',
    icon: '🦸'
  }
];
