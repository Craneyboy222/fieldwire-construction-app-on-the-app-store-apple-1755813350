/* Image utilities */

import sharp from 'sharp';

export async function resizeImage(buffer: Buffer, width: number, height: number): Promise<Buffer> {
  return sharp(buffer)
    .resize(width, height)
    .toBuffer();
}

export async function convertToJpeg(buffer: Buffer): Promise<Buffer> {
  return sharp(buffer)
    .jpeg()
    .toBuffer();
}

export async function optimizeImage(buffer: Buffer): Promise<Buffer> {
  return sharp(buffer)
    .jpeg({ quality: 80 })
    .toBuffer();
}
