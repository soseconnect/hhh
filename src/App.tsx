import React, { useState, useRef, useCallback } from 'react';
import { Upload, Download, RotateCcw, Image, Sparkles, Palette, Camera, Film, Waves, Leaf, Clock } from 'lucide-react';

interface Filter {
  id: string;
  name: string;
  cssFilter: string;
  category: string;
}

const filters: Filter[] = [
  // Vintage Filters (20 filters)
  { id: 'vintage-1', name: 'Classic Sepia', cssFilter: 'sepia(1) contrast(1.2) brightness(1.1)', category: 'vintage' },
  { id: 'vintage-2', name: 'Old Photo', cssFilter: 'sepia(0.8) contrast(1.3) brightness(0.9) saturate(0.7)', category: 'vintage' },
  { id: 'vintage-3', name: 'Faded Glory', cssFilter: 'sepia(0.6) contrast(0.8) brightness(1.2) saturate(0.8)', category: 'vintage' },
  { id: 'vintage-4', name: 'Warm Memory', cssFilter: 'sepia(0.4) contrast(1.1) brightness(1.1) hue-rotate(10deg)', category: 'vintage' },
  { id: 'vintage-5', name: 'Golden Hour', cssFilter: 'sepia(0.3) contrast(1.2) brightness(1.3) saturate(1.2) hue-rotate(20deg)', category: 'vintage' },
  { id: 'vintage-6', name: 'Dusty Rose', cssFilter: 'sepia(0.5) contrast(1.1) brightness(1.1) hue-rotate(340deg)', category: 'vintage' },
  { id: 'vintage-7', name: 'Amber Glow', cssFilter: 'sepia(0.7) contrast(1.3) brightness(1.2) hue-rotate(30deg)', category: 'vintage' },
  { id: 'vintage-8', name: 'Copper Tone', cssFilter: 'sepia(0.9) contrast(1.4) brightness(0.95) hue-rotate(15deg)', category: 'vintage' },
  { id: 'vintage-9', name: 'Antique Gold', cssFilter: 'sepia(0.8) contrast(1.2) brightness(1.1) saturate(0.9) hue-rotate(25deg)', category: 'vintage' },
  { id: 'vintage-10', name: 'Rustic Charm', cssFilter: 'sepia(0.6) contrast(1.5) brightness(0.9) saturate(0.7)', category: 'vintage' },
  { id: 'vintage-11', name: 'Weathered Wood', cssFilter: 'sepia(0.4) contrast(1.3) brightness(0.85) saturate(0.6) hue-rotate(20deg)', category: 'vintage' },
  { id: 'vintage-12', name: 'Tobacco Stain', cssFilter: 'sepia(0.9) contrast(1.6) brightness(0.8) hue-rotate(35deg)', category: 'vintage' },
  { id: 'vintage-13', name: 'Aged Paper', cssFilter: 'sepia(0.7) contrast(1.1) brightness(1.3) saturate(0.5)', category: 'vintage' },
  { id: 'vintage-14', name: 'Sepia Dream', cssFilter: 'sepia(1) contrast(1.4) brightness(1.05) saturate(0.8)', category: 'vintage' },
  { id: 'vintage-15', name: 'Vintage Postcard', cssFilter: 'sepia(0.6) contrast(1.2) brightness(1.1) saturate(1.1) hue-rotate(10deg)', category: 'vintage' },
  { id: 'vintage-16', name: 'Nostalgic', cssFilter: 'sepia(0.5) contrast(0.9) brightness(1.2) saturate(0.7)', category: 'vintage' },
  { id: 'vintage-17', name: 'Retro Film', cssFilter: 'sepia(0.3) contrast(1.5) brightness(0.95) saturate(1.3) hue-rotate(340deg)', category: 'vintage' },
  { id: 'vintage-18', name: 'Old West', cssFilter: 'sepia(0.8) contrast(1.7) brightness(0.85) saturate(0.6)', category: 'vintage' },
  { id: 'vintage-19', name: 'Sepia Soft', cssFilter: 'sepia(0.4) contrast(0.8) brightness(1.3) saturate(0.9)', category: 'vintage' },
  { id: 'vintage-20', name: 'Antique Brass', cssFilter: 'sepia(0.9) contrast(1.3) brightness(1.0) hue-rotate(40deg)', category: 'vintage' },

  // Artistic Filters (25 filters)
  { id: 'art-1', name: 'Oil Painting', cssFilter: 'contrast(1.5) saturate(1.8) blur(0.3px)', category: 'artistic' },
  { id: 'art-2', name: 'Watercolor', cssFilter: 'contrast(0.8) saturate(1.5) brightness(1.2) blur(0.5px)', category: 'artistic' },
  { id: 'art-3', name: 'Sketch', cssFilter: 'contrast(2) saturate(0) brightness(1.3) invert(1)', category: 'artistic' },
  { id: 'art-4', name: 'Pop Art', cssFilter: 'contrast(2.5) saturate(3) brightness(1.1)', category: 'artistic' },
  { id: 'art-5', name: 'Comic Book', cssFilter: 'contrast(1.8) saturate(2.2) brightness(1.1) hue-rotate(10deg)', category: 'artistic' },
  { id: 'art-6', name: 'Digital Art', cssFilter: 'contrast(1.6) saturate(1.9) brightness(1.05) hue-rotate(5deg)', category: 'artistic' },
  { id: 'art-7', name: 'Impressionist', cssFilter: 'contrast(1.2) saturate(1.4) brightness(1.1) blur(0.4px)', category: 'artistic' },
  { id: 'art-8', name: 'Abstract', cssFilter: 'contrast(2.2) saturate(2.5) hue-rotate(90deg) blur(0.2px)', category: 'artistic' },
  { id: 'art-9', name: 'Surreal', cssFilter: 'contrast(1.7) saturate(2.8) hue-rotate(180deg) brightness(1.2)', category: 'artistic' },
  { id: 'art-10', name: 'Neon Glow', cssFilter: 'contrast(2) saturate(3) brightness(1.3) hue-rotate(270deg)', category: 'artistic' },
  { id: 'art-11', name: 'Psychedelic', cssFilter: 'contrast(2.5) saturate(4) hue-rotate(120deg) brightness(1.2)', category: 'artistic' },
  { id: 'art-12', name: 'Pastel Dream', cssFilter: 'contrast(0.8) saturate(1.3) brightness(1.4)', category: 'artistic' },
  { id: 'art-13', name: 'Grunge Art', cssFilter: 'contrast(2.2) saturate(0.7) brightness(0.9)', category: 'artistic' },
  { id: 'art-14', name: 'Vintage Poster', cssFilter: 'contrast(1.8) saturate(1.9) brightness(1.1) sepia(0.2)', category: 'artistic' },
  { id: 'art-15', name: 'Colored Pencil', cssFilter: 'contrast(1.4) saturate(1.2) brightness(1.2) blur(0.3px)', category: 'artistic' },
  { id: 'art-16', name: 'Acrylic Paint', cssFilter: 'contrast(1.6) saturate(2) brightness(1.05) blur(0.2px)', category: 'artistic' },
  { id: 'art-17', name: 'Street Art', cssFilter: 'contrast(2.3) saturate(2.7) brightness(1.1) hue-rotate(15deg)', category: 'artistic' },
  { id: 'art-18', name: 'Mosaic', cssFilter: 'contrast(1.9) saturate(1.8) brightness(1.1)', category: 'artistic' },
  { id: 'art-19', name: 'Charcoal', cssFilter: 'contrast(2.5) saturate(0.2) brightness(0.8)', category: 'artistic' },
  { id: 'art-20', name: 'Stained Glass', cssFilter: 'contrast(1.7) saturate(2.3) brightness(1.2) hue-rotate(30deg)', category: 'artistic' },
  { id: 'art-21', name: 'Anime Style', cssFilter: 'contrast(1.5) saturate(1.8) brightness(1.2)', category: 'artistic' },
  { id: 'art-22', name: 'Renaissance', cssFilter: 'contrast(1.3) saturate(1.1) brightness(0.95) sepia(0.1)', category: 'artistic' },
  { id: 'art-23', name: 'Modern Art', cssFilter: 'contrast(2) saturate(2.2) hue-rotate(45deg) brightness(1.1)', category: 'artistic' },
  { id: 'art-24', name: 'Cubism', cssFilter: 'contrast(1.8) saturate(1.6) hue-rotate(60deg) brightness(1.05)', category: 'artistic' },
  { id: 'art-25', name: 'Expressionist', cssFilter: 'contrast(2.1) saturate(2.4) brightness(1.1) hue-rotate(330deg)', category: 'artistic' },

  // Black & White Filters (20 filters)
  { id: 'bw-1', name: 'Classic B&W', cssFilter: 'grayscale(1) contrast(1.2)', category: 'blackwhite' },
  { id: 'bw-2', name: 'High Contrast', cssFilter: 'grayscale(1) contrast(2.5) brightness(1.1)', category: 'blackwhite' },
  { id: 'bw-3', name: 'Soft Mono', cssFilter: 'grayscale(1) contrast(0.8) brightness(1.3)', category: 'blackwhite' },
  { id: 'bw-4', name: 'Film Noir', cssFilter: 'grayscale(1) contrast(2.2) brightness(0.8)', category: 'blackwhite' },
  { id: 'bw-5', name: 'Dramatic', cssFilter: 'grayscale(1) contrast(2.8) brightness(0.9)', category: 'blackwhite' },
  { id: 'bw-6', name: 'Vintage B&W', cssFilter: 'grayscale(1) contrast(1.5) brightness(1.1) sepia(0.2)', category: 'blackwhite' },
  { id: 'bw-7', name: 'Portrait Classic', cssFilter: 'grayscale(1) contrast(1.3) brightness(1.2)', category: 'blackwhite' },
  { id: 'bw-8', name: 'Street Photo', cssFilter: 'grayscale(1) contrast(1.8) brightness(0.95)', category: 'blackwhite' },
  { id: 'bw-9', name: 'Fine Art', cssFilter: 'grayscale(1) contrast(1.6) brightness(1.05)', category: 'blackwhite' },
  { id: 'bw-10', name: 'Documentary', cssFilter: 'grayscale(1) contrast(1.4) brightness(1.0)', category: 'blackwhite' },
  { id: 'bw-11', name: 'Newspaper', cssFilter: 'grayscale(1) contrast(2.0) brightness(1.1)', category: 'blackwhite' },
  { id: 'bw-12', name: 'Silver Print', cssFilter: 'grayscale(1) contrast(1.7) brightness(1.1)', category: 'blackwhite' },
  { id: 'bw-13', name: 'Deep Shadow', cssFilter: 'grayscale(1) contrast(2.3) brightness(0.85)', category: 'blackwhite' },
  { id: 'bw-14', name: 'Light & Airy', cssFilter: 'grayscale(1) contrast(0.9) brightness(1.4)', category: 'blackwhite' },
  { id: 'bw-15', name: 'Moody Mono', cssFilter: 'grayscale(1) contrast(1.9) brightness(0.9)', category: 'blackwhite' },
  { id: 'bw-16', name: 'Clean B&W', cssFilter: 'grayscale(1) contrast(1.1) brightness(1.2)', category: 'blackwhite' },
  { id: 'bw-17', name: 'Gritty', cssFilter: 'grayscale(1) contrast(2.4) brightness(0.95)', category: 'blackwhite' },
  { id: 'bw-18', name: 'Ethereal', cssFilter: 'grayscale(1) contrast(0.7) brightness(1.5)', category: 'blackwhite' },
  { id: 'bw-19', name: 'Urban B&W', cssFilter: 'grayscale(1) contrast(1.8) brightness(1.0)', category: 'blackwhite' },
  { id: 'bw-20', name: 'Timeless', cssFilter: 'grayscale(1) contrast(1.5) brightness(1.15)', category: 'blackwhite' },

  // Color Pop Filters (20 filters)
  { id: 'color-1', name: 'Vibrant', cssFilter: 'saturate(2) contrast(1.3) brightness(1.1)', category: 'colorpop' },
  { id: 'color-2', name: 'Tropical', cssFilter: 'saturate(2.5) contrast(1.2) hue-rotate(10deg)', category: 'colorpop' },
  { id: 'color-3', name: 'Sunset Vibes', cssFilter: 'saturate(1.8) contrast(1.4) hue-rotate(20deg) brightness(1.1)', category: 'colorpop' },
  { id: 'color-4', name: 'Ocean Blue', cssFilter: 'saturate(2.2) contrast(1.3) hue-rotate(200deg)', category: 'colorpop' },
  { id: 'color-5', name: 'Forest Green', cssFilter: 'saturate(2.1) contrast(1.2) hue-rotate(100deg)', category: 'colorpop' },
  { id: 'color-6', name: 'Cherry Red', cssFilter: 'saturate(2.3) contrast(1.4) hue-rotate(350deg)', category: 'colorpop' },
  { id: 'color-7', name: 'Electric Purple', cssFilter: 'saturate(2.8) contrast(1.3) hue-rotate(280deg)', category: 'colorpop' },
  { id: 'color-8', name: 'Golden Glow', cssFilter: 'saturate(1.9) contrast(1.2) hue-rotate(40deg) brightness(1.2)', category: 'colorpop' },
  { id: 'color-9', name: 'Pink Dream', cssFilter: 'saturate(2.4) contrast(1.1) hue-rotate(320deg)', category: 'colorpop' },
  { id: 'color-10', name: 'Teal Magic', cssFilter: 'saturate(2.6) contrast(1.3) hue-rotate(180deg)', category: 'colorpop' },
  { id: 'color-11', name: 'Lime Punch', cssFilter: 'saturate(2.7) contrast(1.4) hue-rotate(80deg)', category: 'colorpop' },
  { id: 'color-12', name: 'Orange Burst', cssFilter: 'saturate(2.2) contrast(1.3) hue-rotate(30deg)', category: 'colorpop' },
  { id: 'color-13', name: 'Cyan Pop', cssFilter: 'saturate(2.5) contrast(1.2) hue-rotate(190deg)', category: 'colorpop' },
  { id: 'color-14', name: 'Magenta Mood', cssFilter: 'saturate(2.4) contrast(1.4) hue-rotate(300deg)', category: 'colorpop' },
  { id: 'color-15', name: 'Sunny Yellow', cssFilter: 'saturate(2.1) contrast(1.3) hue-rotate(50deg) brightness(1.1)', category: 'colorpop' },
  { id: 'color-16', name: 'Royal Blue', cssFilter: 'saturate(2.3) contrast(1.5) hue-rotate(240deg)', category: 'colorpop' },
  { id: 'color-17', name: 'Emerald Green', cssFilter: 'saturate(2.2) contrast(1.3) hue-rotate(120deg)', category: 'colorpop' },
  { id: 'color-18', name: 'Ruby Red', cssFilter: 'saturate(2.6) contrast(1.4) hue-rotate(0deg)', category: 'colorpop' },
  { id: 'color-19', name: 'Amethyst', cssFilter: 'saturate(2.5) contrast(1.2) hue-rotate(270deg)', category: 'colorpop' },
  { id: 'color-20', name: 'Rainbow', cssFilter: 'saturate(3) contrast(1.3) hue-rotate(45deg) brightness(1.1)', category: 'colorpop' },

  // Cinematic Filters (20 filters)
  { id: 'cinema-1', name: 'Hollywood', cssFilter: 'contrast(1.4) saturate(1.3) brightness(1.05)', category: 'cinematic' },
  { id: 'cinema-2', name: 'Teal Orange', cssFilter: 'contrast(1.3) saturate(1.4) hue-rotate(180deg)', category: 'cinematic' },
  { id: 'cinema-3', name: 'Film Look', cssFilter: 'contrast(1.2) saturate(1.1) brightness(0.95) sepia(0.1)', category: 'cinematic' },
  { id: 'cinema-4', name: 'Blockbuster', cssFilter: 'contrast(1.6) saturate(1.5) brightness(1.1)', category: 'cinematic' },
  { id: 'cinema-5', name: 'Indie Film', cssFilter: 'contrast(1.1) saturate(0.9) brightness(1.0)', category: 'cinematic' },
  { id: 'cinema-6', name: 'Thriller', cssFilter: 'contrast(1.8) saturate(0.8) brightness(0.85)', category: 'cinematic' },
  { id: 'cinema-7', name: 'Romance', cssFilter: 'contrast(1.1) saturate(1.2) brightness(1.2) hue-rotate(10deg)', category: 'cinematic' },
  { id: 'cinema-8', name: 'Action Hero', cssFilter: 'contrast(2.0) saturate(1.6) brightness(1.05)', category: 'cinematic' },
  { id: 'cinema-9', name: 'Sci-Fi', cssFilter: 'contrast(1.5) saturate(1.8) hue-rotate(200deg)', category: 'cinematic' },
  { id: 'cinema-10', name: 'Horror', cssFilter: 'contrast(2.2) saturate(0.6) brightness(0.7)', category: 'cinematic' },
  { id: 'cinema-11', name: 'Western', cssFilter: 'contrast(1.4) saturate(1.1) brightness(0.9) sepia(0.3)', category: 'cinematic' },
  { id: 'cinema-12', name: 'Comedy', cssFilter: 'contrast(1.2) saturate(1.4) brightness(1.2)', category: 'cinematic' },
  { id: 'cinema-13', name: 'Drama', cssFilter: 'contrast(1.3) saturate(1.0) brightness(1.0)', category: 'cinematic' },
  { id: 'cinema-14', name: 'Fantasy', cssFilter: 'contrast(1.4) saturate(1.6) hue-rotate(30deg) brightness(1.1)', category: 'cinematic' },
  { id: 'cinema-15', name: 'Documentary', cssFilter: 'contrast(1.1) saturate(1.0) brightness(1.0)', category: 'cinematic' },
  { id: 'cinema-16', name: 'Film Noir', cssFilter: 'contrast(2.5) saturate(0.3) brightness(0.8)', category: 'cinematic' },
  { id: 'cinema-17', name: 'Superhero', cssFilter: 'contrast(1.7) saturate(1.9) brightness(1.1)', category: 'cinematic' },
  { id: 'cinema-18', name: 'Period Drama', cssFilter: 'contrast(1.2) saturate(0.9) brightness(0.95) sepia(0.2)', category: 'cinematic' },
  { id: 'cinema-19', name: 'Cyberpunk', cssFilter: 'contrast(1.8) saturate(2.2) hue-rotate(280deg)', category: 'cinematic' },
  { id: 'cinema-20', name: 'Epic', cssFilter: 'contrast(1.5) saturate(1.3) brightness(1.05)', category: 'cinematic' },

  // Abstract Filters (20 filters)
  { id: 'abstract-1', name: 'Kaleidoscope', cssFilter: 'contrast(2) saturate(3) hue-rotate(45deg)', category: 'abstract' },
  { id: 'abstract-2', name: 'Prism', cssFilter: 'contrast(1.8) saturate(2.5) hue-rotate(120deg)', category: 'abstract' },
  { id: 'abstract-3', name: 'Liquid', cssFilter: 'contrast(1.6) saturate(2) hue-rotate(200deg) blur(0.5px)', category: 'abstract' },
  { id: 'abstract-4', name: 'Crystal', cssFilter: 'contrast(2.2) saturate(1.8) brightness(1.3)', category: 'abstract' },
  { id: 'abstract-5', name: 'Fractal', cssFilter: 'contrast(2.5) saturate(2.8) hue-rotate(90deg)', category: 'abstract' },
  { id: 'abstract-6', name: 'Energy', cssFilter: 'contrast(2.1) saturate(2.6) hue-rotate(300deg) brightness(1.2)', category: 'abstract' },
  { id: 'abstract-7', name: 'Plasma', cssFilter: 'contrast(1.9) saturate(2.4) hue-rotate(180deg)', category: 'abstract' },
  { id: 'abstract-8', name: 'Hologram', cssFilter: 'contrast(1.7) saturate(2.1) hue-rotate(270deg)', category: 'abstract' },
  { id: 'abstract-9', name: 'Nebula', cssFilter: 'contrast(1.5) saturate(2.3) hue-rotate(240deg) brightness(1.1)', category: 'abstract' },
  { id: 'abstract-10', name: 'Vortex', cssFilter: 'contrast(2.3) saturate(2.7) hue-rotate(60deg)', category: 'abstract' },
  { id: 'abstract-11', name: 'Mirror', cssFilter: 'contrast(1.8) saturate(1.9) hue-rotate(150deg)', category: 'abstract' },
  { id: 'abstract-12', name: 'Distortion', cssFilter: 'contrast(2.0) saturate(2.2) hue-rotate(330deg)', category: 'abstract' },
  { id: 'abstract-13', name: 'Spectrum', cssFilter: 'contrast(1.6) saturate(2.9) hue-rotate(210deg)', category: 'abstract' },
  { id: 'abstract-14', name: 'Warp', cssFilter: 'contrast(1.9) saturate(2.5) hue-rotate(75deg)', category: 'abstract' },
  { id: 'abstract-15', name: 'Dimension', cssFilter: 'contrast(2.1) saturate(2.0) hue-rotate(315deg) brightness(1.1)', category: 'abstract' },
  { id: 'abstract-16', name: 'Quantum', cssFilter: 'contrast(2.4) saturate(2.8) hue-rotate(135deg)', category: 'abstract' },
  { id: 'abstract-17', name: 'Matrix', cssFilter: 'contrast(1.7) saturate(2.3) hue-rotate(110deg)', category: 'abstract' },
  { id: 'abstract-18', name: 'Cosmic', cssFilter: 'contrast(2.0) saturate(2.6) hue-rotate(220deg)', category: 'abstract' },
  { id: 'abstract-19', name: 'Digital', cssFilter: 'contrast(1.8) saturate(2.4) hue-rotate(160deg)', category: 'abstract' },
  { id: 'abstract-20', name: 'Infinity', cssFilter: 'contrast(2.2) saturate(3.0) hue-rotate(80deg) brightness(1.2)', category: 'abstract' },

  // Nature Filters (20 filters)
  { id: 'nature-1', name: 'Forest Dawn', cssFilter: 'contrast(1.3) saturate(1.6) hue-rotate(80deg) brightness(1.1)', category: 'nature' },
  { id: 'nature-2', name: 'Ocean Breeze', cssFilter: 'contrast(1.2) saturate(1.8) hue-rotate(200deg)', category: 'nature' },
  { id: 'nature-3', name: 'Mountain Air', cssFilter: 'contrast(1.4) saturate(1.4) brightness(1.2)', category: 'nature' },
  { id: 'nature-4', name: 'Desert Sun', cssFilter: 'contrast(1.3) saturate(1.5) hue-rotate(30deg) brightness(1.1)', category: 'nature' },
  { id: 'nature-5', name: 'Autumn Leaves', cssFilter: 'contrast(1.2) saturate(1.7) hue-rotate(15deg)', category: 'nature' },
  { id: 'nature-6', name: 'Spring Bloom', cssFilter: 'contrast(1.1) saturate(1.8) brightness(1.2)', category: 'nature' },
  { id: 'nature-7', name: 'Winter Frost', cssFilter: 'contrast(1.5) saturate(0.8) brightness(1.3)', category: 'nature' },
  { id: 'nature-8', name: 'Summer Meadow', cssFilter: 'contrast(1.2) saturate(2) hue-rotate(100deg)', category: 'nature' },
  { id: 'nature-9', name: 'Rainforest', cssFilter: 'contrast(1.3) saturate(1.9) hue-rotate(120deg)', category: 'nature' },
  { id: 'nature-10', name: 'Sunset Sky', cssFilter: 'contrast(1.4) saturate(1.8) hue-rotate(25deg) brightness(1.1)', category: 'nature' },
  { id: 'nature-11', name: 'Moonlight', cssFilter: 'contrast(1.6) saturate(0.6) brightness(0.9) hue-rotate(220deg)', category: 'nature' },
  { id: 'nature-12', name: 'Aurora', cssFilter: 'contrast(1.5) saturate(2.2) hue-rotate(180deg) brightness(1.2)', category: 'nature' },
  { id: 'nature-13', name: 'Canyon Red', cssFilter: 'contrast(1.4) saturate(1.6) hue-rotate(10deg)', category: 'nature' },
  { id: 'nature-14', name: 'Coral Reef', cssFilter: 'contrast(1.3) saturate(2.1) hue-rotate(190deg)', category: 'nature' },
  { id: 'nature-15', name: 'Wildflower', cssFilter: 'contrast(1.2) saturate(1.9) hue-rotate(300deg)', category: 'nature' },
  { id: 'nature-16', name: 'Pine Forest', cssFilter: 'contrast(1.3) saturate(1.7) hue-rotate(110deg)', category: 'nature' },
  { id: 'nature-17', name: 'Lake Reflection', cssFilter: 'contrast(1.1) saturate(1.5) hue-rotate(210deg) brightness(1.1)', category: 'nature' },
  { id: 'nature-18', name: 'Grassland', cssFilter: 'contrast(1.2) saturate(1.8) hue-rotate(90deg)', category: 'nature' },
  { id: 'nature-19', name: 'Stone Path', cssFilter: 'contrast(1.4) saturate(1.2) brightness(1.0)', category: 'nature' },
  { id: 'nature-20', name: 'Garden Party', cssFilter: 'contrast(1.2) saturate(1.6) brightness(1.2)', category: 'nature' },

  // Retro Filters (15 filters)
  { id: 'retro-1', name: '80s Neon', cssFilter: 'contrast(1.8) saturate(2.5) hue-rotate(300deg)', category: 'retro' },
  { id: 'retro-2', name: 'Disco Fever', cssFilter: 'contrast(1.6) saturate(2.2) hue-rotate(60deg) brightness(1.2)', category: 'retro' },
  { id: 'retro-3', name: 'VHS Tape', cssFilter: 'contrast(1.3) saturate(1.4) brightness(0.9) sepia(0.2)', category: 'retro' },
  { id: 'retro-4', name: 'Polaroid', cssFilter: 'contrast(1.2) saturate(1.3) brightness(1.1) sepia(0.1)', category: 'retro' },
  { id: 'retro-5', name: 'Synthwave', cssFilter: 'contrast(1.9) saturate(2.8) hue-rotate(280deg)', category: 'retro' },
  { id: 'retro-6', name: 'Miami Vice', cssFilter: 'contrast(1.7) saturate(2.3) hue-rotate(320deg)', category: 'retro' },
  { id: 'retro-7', name: 'Arcade Game', cssFilter: 'contrast(2.1) saturate(3) hue-rotate(45deg)', category: 'retro' },
  { id: 'retro-8', name: 'Retro TV', cssFilter: 'contrast(1.4) saturate(1.6) brightness(0.95)', category: 'retro' },
  { id: 'retro-9', name: '70s Groovy', cssFilter: 'contrast(1.3) saturate(1.8) hue-rotate(40deg)', category: 'retro' },
  { id: 'retro-10', name: 'Neon Pink', cssFilter: 'contrast(1.8) saturate(2.6) hue-rotate(330deg)', category: 'retro' },
  { id: 'retro-11', name: 'Electric Blue', cssFilter: 'contrast(1.7) saturate(2.4) hue-rotate(220deg)', category: 'retro' },
  { id: 'retro-12', name: 'Vintage Gaming', cssFilter: 'contrast(1.5) saturate(2.1) brightness(1.1)', category: 'retro' },
  { id: 'retro-13', name: 'Neon Green', cssFilter: 'contrast(1.9) saturate(2.7) hue-rotate(100deg)', category: 'retro' },
  { id: 'retro-14', name: 'Cyber Punk', cssFilter: 'contrast(2.0) saturate(2.9) hue-rotate(290deg)', category: 'retro' },
  { id: 'retro-15', name: 'Retro Wave', cssFilter: 'contrast(1.6) saturate(2.2) hue-rotate(270deg) brightness(1.1)', category: 'retro' }
];

const categories = [
  { id: 'vintage', name: 'Vintage', icon: Clock, color: 'from-amber-500 to-orange-600' },
  { id: 'artistic', name: 'Artistic', icon: Palette, color: 'from-purple-500 to-pink-600' },
  { id: 'blackwhite', name: 'B&W', icon: Camera, color: 'from-gray-500 to-gray-700' },
  { id: 'colorpop', name: 'Color Pop', icon: Sparkles, color: 'from-red-500 to-yellow-500' },
  { id: 'cinematic', name: 'Cinematic', icon: Film, color: 'from-blue-500 to-purple-600' },
  { id: 'abstract', name: 'Abstract', icon: Waves, color: 'from-cyan-500 to-blue-600' },
  { id: 'nature', name: 'Nature', icon: Leaf, color: 'from-green-500 to-emerald-600' },
  { id: 'retro', name: 'Retro', icon: Sparkles, color: 'from-pink-500 to-purple-600' }
];

function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentFilter, setCurrentFilter] = useState<Filter | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('vintage');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setCurrentFilter(null);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setCurrentFilter(null);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const handleDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  }, []);

  const applyFilter = useCallback((filter: Filter) => {
    setCurrentFilter(filter);
  }, []);

  const resetFilter = useCallback(() => {
    setCurrentFilter(null);
  }, []);

  const downloadImage = useCallback(() => {
    if (!selectedImage || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      
      if (currentFilter) {
        ctx.filter = currentFilter.cssFilter;
      }
      
      ctx.drawImage(img, 0, 0);
      
      const link = document.createElement('a');
      link.download = `filtered-image-${currentFilter?.name || 'original'}.png`;
      link.href = canvas.toDataURL();
      link.click();
    };
    img.src = selectedImage;
  }, [selectedImage, currentFilter]);

  const filteredFilters = filters.filter(filter => filter.category === selectedCategory);
  const selectedCategoryInfo = categories.find(cat => cat.id === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <canvas ref={canvasRef} className="hidden" />
      
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">FilterLab</h1>
                <p className="text-sm text-gray-300">Professional Photo Editor</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-300">150+ Creative Filters</p>
              <p className="text-xs text-gray-400">Ready for Production</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Main Image Area */}
          <div className="lg:col-span-3">
            <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10">
              {!selectedImage ? (
                <div
                  className="border-2 border-dashed border-white/30 rounded-xl p-12 text-center cursor-pointer hover:border-blue-400 hover:bg-white/5 transition-all duration-300"
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-xl text-white mb-2">Upload Your Photo</p>
                  <p className="text-gray-400 mb-4">Drag & drop or click to select</p>
                  <p className="text-sm text-gray-500">Supports JPG, PNG, GIF</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Image Display */}
                  <div className="relative group">
                    <img
                      src={selectedImage}
                      alt="Selected"
                      className="w-full max-h-[500px] object-contain rounded-xl mx-auto"
                      style={{ filter: currentFilter?.cssFilter || 'none' }}
                    />
                    {currentFilter && (
                      <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm rounded-lg px-3 py-2">
                        <p className="text-white font-medium">{currentFilter.name}</p>
                        <p className="text-gray-300 text-sm">{selectedCategoryInfo?.name}</p>
                      </div>
                    )}
                  </div>

                  {/* Controls */}
                  <div className="flex gap-3 justify-center flex-wrap">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-all duration-200"
                    >
                      <Image className="w-4 h-4" />
                      New Photo
                    </button>
                    <button
                      onClick={resetFilter}
                      disabled={!currentFilter}
                      className="flex items-center gap-2 bg-gray-600/50 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-all duration-200"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Reset
                    </button>
                    <button
                      onClick={downloadImage}
                      className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-all duration-200"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
          </div>

          {/* Filter Panel */}
          <div className="lg:col-span-1">
            <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10 h-fit">
              <h2 className="text-xl font-bold text-white mb-4">Filter Categories</h2>
              
              {/* Category Tabs */}
              <div className="grid grid-cols-2 gap-2 mb-6">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`p-3 rounded-xl transition-all duration-200 ${
                        selectedCategory === category.id
                          ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                          : 'bg-white/10 text-gray-300 hover:bg-white/20'
                      }`}
                    >
                      <Icon className="w-5 h-5 mx-auto mb-1" />
                      <p className="text-xs font-medium">{category.name}</p>
                    </button>
                  );
                })}
              </div>

              {/* Filter Grid */}
              <div className="max-h-96 overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-2 gap-2">
                  {filteredFilters.map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => applyFilter(filter)}
                      disabled={!selectedImage}
                      className={`group p-3 rounded-lg text-left transition-all duration-200 ${
                        currentFilter?.id === filter.id
                          ? `bg-gradient-to-r ${selectedCategoryInfo?.color} text-white`
                          : 'bg-white/10 text-gray-300 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed'
                      }`}
                    >
                      <div className="w-full h-12 bg-gradient-to-r from-gray-600 to-gray-800 rounded mb-2 flex items-center justify-center">
                        <Sparkles className="w-4 h-4 opacity-50" />
                      </div>
                      <p className="text-xs font-medium truncate">{filter.name}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-sm text-gray-400 text-center">
                  {filteredFilters.length} filters in {selectedCategoryInfo?.name}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.5);
        }
      `}</style>
    </div>
  );
}

export default App;