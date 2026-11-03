import { getImage, IMAGE_KEY } from "@/lib/storage";

// Serves blog images from the private bucket on your own domain: /media/blog/<id>.webp
export async function GET(_request: Request, { params }: RouteContext<"/media/[...key]">) {
  const key = (await params).key.join("/");
  if (!IMAGE_KEY.test(key)) return new Response("Not found", { status: 404 }); // only blog images, nothing else in the bucket

  const image = await getImage(key);
  if (!image?.Body) return new Response("Not found", { status: 404 });

  return new Response(image.Body.transformToWebStream(), {
    headers: {
      "Content-Type": image.ContentType ?? "application/octet-stream",
      ...(image.ContentLength ? { "Content-Length": String(image.ContentLength) } : {}),
      // every upload gets a new key, so the file at a key never changes: cache it for a year
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff", // browsers must treat it as the image type above, never as a page
    },
  });
}
