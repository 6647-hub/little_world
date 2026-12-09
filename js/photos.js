// Central photo list used by the 3D gallery, carousel, fallback gallery and photo scenes.
// A fresh query string on each page load prevents the browser from reusing an older cached photo.
const PHOTO_CACHE_VERSION = Date.now();

window.PHOTOS = [
  { src: 'images/photo1.jpg', title: 'Golden hour', desc: 'Her smile.', cat: 'Smiles', feat: true },
  { src: 'images/photo2.jpg', title: 'Far away', desc: 'Lost in thought.', cat: 'Moods' },
  { src: 'images/photo3.jpg', title: 'Soft light', desc: 'A quiet moment.', cat: 'Moments' },
  { src: 'images/photo4.jpg', title: 'Her laugh', desc: 'Pure happiness.', cat: 'Smiles' },
  { src: 'images/photo5.jpg', title: 'Daydream', desc: 'In her own world.', cat: 'Moods' },
  { src: 'images/photo6.jpg', title: 'The little pout', desc: 'A tiny storm.', cat: 'Moods' },
  { src: 'images/photo7.jpg', title: 'Bright eyes', desc: 'Stories without words.', cat: 'Moments' },
  { src: 'images/photo8.jpg', title: 'Just her', desc: 'Simply unforgettable.', cat: 'Moments' },
].map(photo => {
  // Keep data/blob URLs untouched; add a cache key to normal image paths.
  if (!photo.src || /^(data:|blob:)/i.test(photo.src)) return photo;
  const separator = photo.src.includes('?') ? '&' : '?';
  return { ...photo, src: `${photo.src}${separator}v=${PHOTO_CACHE_VERSION}` };
});
