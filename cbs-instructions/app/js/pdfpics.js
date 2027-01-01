// Puts a PNG into a PDF, doing the slow part (unpacking it and compressing it for the PDF) only once.
// The preview is rebuilt on every change with the same pictures, so this is most of its time.
const { PngEmbedder, PDFImage } = window.PDFLib;
const ready = new WeakMap(); // PNG bytes -> prepared picture

async function prepare(bytes) {
  const png = await PngEmbedder.for(bytes), image = png.image, packed = new Set();
  const embed = png.embedIntoContext;
  png.embedIntoContext = (context, ref) => {
    const flateStream = (data, dict) => {
      if (packed.has(data)) return context.stream(data, { ...dict, Filter: 'FlateDecode' });
      const stream = context.flateStream(data, dict), small = stream.getContents();
      packed.add(small);
      // keep only the compressed copy: the unpacked one is many times bigger
      if (image.rgbChannel === data) image.rgbChannel = small; else if (image.alphaChannel === data) image.alphaChannel = small;
      return stream;
    };
    return embed.call(png, { flateStream, register: (o) => context.register(o), assign: (r, o) => context.assign(r, o) }, ref);
  };
  return png;
}

/** The same as pdf.embedPng(bytes), but quick for bytes it has seen before. */
export async function embedPicture(pdf, bytes) {
  let png = ready.get(bytes);
  if (!png) { png = await prepare(bytes); ready.set(bytes, png); }
  const im = PDFImage.of(pdf.context.nextRef(), pdf, png);
  pdf.images.push(im);
  return im;
}

/** A canvas as PNG bytes, straight away. Never use canvas.toBlob here: Android does that only when it is idle, up to 4 seconds later for every picture. */
export function pngBytes(canvas) {
  const text = atob(canvas.toDataURL('image/png').split(',')[1]), out = new Uint8Array(text.length);
  for (let i = 0; i < text.length; i++) out[i] = text.charCodeAt(i);
  return out;
}
