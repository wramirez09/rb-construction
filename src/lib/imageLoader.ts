/**
 * next/image loader for Cloudflare Pages, which has no image optimizer.
 *
 * The home and service photos have pre-sized WebP copies next to the original
 * JPEG (photo-640.webp, -1080, -1600 and -max at full size), so next/image can
 * build a srcset and phones download a small file. Make them with
 * `yarn images` after adding or replacing a photo. Any other image is served
 * as is.
 */
const widths = [640, 1080, 1600];
const sized = /^\/images\/(home|services)\/[\w-]+-hero\.jpg$/;

export default function imageLoader({ src, width }: { src: string; width: number }): string {
  if (!sized.test(src)) return src;
  const fit = widths.find((w) => w >= width);
  return src.replace(/\.jpg$/, `-${fit ?? "max"}.webp`);
}
