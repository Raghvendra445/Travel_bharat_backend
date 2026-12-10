import slugifyLib from 'slugify';

export const toSlug = (text = '') =>
  slugifyLib(String(text), {
    lower: true,
    strict: true,
    trim: true,
  });
