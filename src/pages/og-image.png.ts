import type { APIRoute } from 'astro';
import { generateOpenGraphImage } from 'astro-og-canvas';
import { SITE } from '../data/site';

export const prerender = true;

export const GET: APIRoute = async () => {
  const image = await generateOpenGraphImage({
    title: 'Parametric 3D CAD,\nBuilt in Rust',
    description: SITE.description,
    logo: {
      path: './src/assets/branding/ferrocad-wordmark-dark-1550.png',
      size: [420, 130],
    },
    bgGradient: [
      [15, 18, 24],
      [22, 27, 34],
    ],
    border: {
      color: [56, 189, 248],
      width: 8,
      side: 'inline-start',
    },
    padding: 64,
    font: {
      title: {
        color: [216, 219, 224],
        size: 72,
        lineHeight: 1.03,
        weight: 'SemiBold',
        families: ['Inter'],
      },
      description: {
        color: [148, 163, 184],
        size: 30,
        lineHeight: 1.35,
        weight: 'Normal',
        families: ['Inter'],
      },
    },
    fonts: [
      './src/assets/fonts/Inter-Regular.ttf',
      './src/assets/fonts/Inter-SemiBold.ttf',
    ],
    format: 'PNG',
    quality: 90,
  });

  return new Response(image, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
