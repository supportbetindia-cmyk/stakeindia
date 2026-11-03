// Safe to import anywhere, including browser components (no S3 client or credentials in here).

// Keys look like blog/1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed.webp
export const IMAGE_KEY = /^blog\/[0-9a-f-]{36}\.(jpg|png|webp|avif|gif)$/;

// Public address of an image on your own site (served by app/media/[...key]/route.ts)
export const mediaUrl = (key: string) => `/media/${key}`;
