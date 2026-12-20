import type { MediaItem } from './content';
import { makeId, slugify } from './content';

export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
export const MAX_UPLOAD_BYTES = 12 * 1024 * 1024;
export const MAX_IMAGE_DIMENSION = 1600;
const WEBP_QUALITY = 0.82;
const JPEG_QUALITY = 0.86;

export const formatBytes = (bytes: number) => {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const loadImage = (url: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('This file could not be read as an image.'));
    img.src = url;
  });

const dataUrlBytes = (dataUrl: string) => {
  const base64 = dataUrl.split(',')[1] ?? '';
  return Math.round((base64.length * 3) / 4);
};

/**
 * Downscale and compress a raster upload in the browser before it enters the content store.
 * Keeps the exported content.json manageable on a static host.
 */
export const processImageFile = async (file: File): Promise<MediaItem> => {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    throw new Error(
      `${file.name}: use a JPG, PNG, WebP or AVIF image. SVG and GIF uploads are not supported.`,
    );
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error(`${file.name}: images must be under ${formatBytes(MAX_UPLOAD_BYTES)}.`);
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const image = await loadImage(objectUrl);
    const naturalWidth = image.naturalWidth || image.width;
    const naturalHeight = image.naturalHeight || image.height;
    if (!naturalWidth || !naturalHeight) throw new Error(`${file.name}: the image has no readable dimensions.`);

    const scale = Math.min(1, MAX_IMAGE_DIMENSION / Math.max(naturalWidth, naturalHeight));
    const width = Math.max(1, Math.round(naturalWidth * scale));
    const height = Math.max(1, Math.round(naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Your browser cannot process images for upload.');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(image, 0, 0, width, height);

    let src = canvas.toDataURL('image/webp', WEBP_QUALITY);
    if (!src.startsWith('data:image/webp')) src = canvas.toDataURL('image/jpeg', JPEG_QUALITY);

    const baseName = file.name.replace(/\.[^.]+$/, '');
    const name = baseName.trim() || 'Uploaded image';
    return {
      id: makeId('media'),
      name,
      alt: name.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim(),
      src,
      createdAt: new Date().toISOString(),
      size: dataUrlBytes(src),
      width,
      height,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
};

export const suggestMediaFileName = (name: string, existingIds: Iterable<string>) => {
  const taken = new Set(existingIds);
  const base = slugify(name);
  if (!taken.has(base)) return base;
  let n = 2;
  while (taken.has(`${base}-${n}`)) n += 1;
  return `${base}-${n}`;
};
