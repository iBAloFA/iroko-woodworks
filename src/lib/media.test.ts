import { describe, expect, it } from 'vitest';
import {
  ACCEPTED_IMAGE_TYPES,
  MAX_UPLOAD_BYTES,
  MAX_IMAGE_DIMENSION,
  formatBytes,
  processImageFile,
  suggestMediaFileName,
} from './media';

describe('formatBytes', () => {
  it('formats byte counts for the admin UI', () => {
    expect(formatBytes(0)).toBe('0 KB');
    expect(formatBytes(-10)).toBe('0 KB');
    expect(formatBytes(512)).toBe('512 B');
    expect(formatBytes(2048)).toBe('2 KB');
    expect(formatBytes(2.5 * 1024 * 1024)).toBe('2.5 MB');
    expect(formatBytes(Number.NaN)).toBe('0 KB');
  });
});

describe('suggestMediaFileName', () => {
  it('slugifies names and avoids collisions', () => {
    expect(suggestMediaFileName('Iroko Table.jpg', [])).toBe('iroko-table-jpg');
    expect(suggestMediaFileName('Hero', ['hero'])).toBe('hero-2');
    expect(suggestMediaFileName('Hero', ['hero', 'hero-2'])).toBe('hero-3');
  });
});

describe('processImageFile validation', () => {
  it('exposes the expected upload constraints', () => {
    expect(ACCEPTED_IMAGE_TYPES).toContain('image/webp');
    expect(MAX_IMAGE_DIMENSION).toBe(1600);
    expect(MAX_UPLOAD_BYTES).toBe(12 * 1024 * 1024);
  });

  it('rejects unsupported file types', async () => {
    const file = new File(['<svg></svg>'], 'logo.svg', { type: 'image/svg+xml' });
    await expect(processImageFile(file)).rejects.toThrow(/JPG, PNG, WebP or AVIF/);
  });

  it('rejects files above the size limit', async () => {
    const big = new File([new Uint8Array(MAX_UPLOAD_BYTES + 1)], 'huge.jpg', { type: 'image/jpeg' });
    await expect(processImageFile(big)).rejects.toThrow(/under 12\.0 MB/);
  });
});
