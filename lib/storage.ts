import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

// Images live in the private "stake" bucket on Neon Object Storage.
// The S3 client reads AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_ENDPOINT_URL_S3 and AWS_REGION from .env.local by itself.
const BUCKET = "stake";
const s3 = new S3Client({ forcePathStyle: true }); // Neon needs path-style addresses: endpoint/bucket/key

// Allowed image types → file extension. No SVG: an SVG can carry scripts.
const TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};
const MAX_BYTES = 5 * 1024 * 1024; // 5 MB (next.config.ts allows 6 MB per form, leaving room for the text)

export { IMAGE_KEY, mediaUrl } from "./storage-url";

// A problem with the file itself, with a message that is safe to show in the form
export class ImageError extends Error {}

// Uploads an image under a new random key (a new key per upload means browsers can cache it forever)
export async function saveImage(file: File): Promise<string> {
  const ext = TYPES[file.type];
  if (!ext) throw new ImageError("Use a JPG, PNG, WebP, AVIF or GIF image.");
  if (file.size > MAX_BYTES) throw new ImageError("Images must be 5 MB or smaller.");

  const key = `blog/${crypto.randomUUID()}.${ext}`;
  await s3.send(
    new PutObjectCommand({ Bucket: BUCKET, Key: key, Body: Buffer.from(await file.arrayBuffer()), ContentType: file.type }),
  );
  return key;
}

// Reads an image; null when it doesn't exist
export async function getImage(key: string) {
  try {
    return await s3.send(new GetObjectCommand({ Bucket: BUCKET, Key: key }));
  } catch (e) {
    if ((e as { name?: string }).name === "NoSuchKey") return null;
    throw e;
  }
}

// Best-effort cleanup: a leftover file costs a little storage, so never let it break a save
export async function deleteImage(key: string | null | undefined) {
  if (!key) return;
  await s3.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key })).catch((e) => console.error("Deleting image failed:", key, e));
}
