import { getCollection } from "astro:content";
import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

// Gallery conventions (all inside src/content/gallery/):
// - A loose image is a single photo.
// - A folder is an album.
// - An optional .md file with the same slug as the image/folder can set
//   title, description, date, and cover. Album metadata can also live in
//   an index.md inside the album folder.
const imageModules = import.meta.glob(
    "../content/gallery/**/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP,AVIF,GIF}",
    { eager: true, import: "default" },
) as Record<string, ImageMetadata>;

export interface GalleryPhoto {
    src: ImageMetadata;
    filename: string;
    caption: string;
    alt: string;
}

interface GalleryItemBase {
    slug: string;
    title: string;
    description: string;
    date?: Date;
    cover: GalleryPhoto;
    photos: GalleryPhoto[];
}

export interface GalleryAlbum extends GalleryItemBase {
    kind: "album";
}

export interface GallerySingle extends GalleryItemBase {
    kind: "photo";
}

export type GalleryItem = GalleryAlbum | GallerySingle;

function prettifyFilename(filename: string): string {
    return filename
        .replace(/\.[^.]+$/, "")
        .replace(/^\d{1,3}(?!\d)(?:[\s_-]|\.(?!\d))+/, "")
        .replace(/[-_]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function prettifySlug(slug: string): string {
    return slug.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function slugify(value: string): string {
    return value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function toPhoto(
    file: { filename: string; src: ImageMetadata },
    title: string,
    fallbackCaption: string,
): GalleryPhoto {
    const caption = prettifyFilename(file.filename) || fallbackCaption;
    const alt =
        caption.toLowerCase() === title.toLowerCase()
            ? title
            : `${title} — ${caption}`;
    return { src: file.src, filename: file.filename, caption, alt };
}

export async function getLightboxSrc(photo: GalleryPhoto): Promise<string> {
    if (photo.src.format === "gif") {
        return photo.src.src;
    }

    const optimized = await getImage({
        src: photo.src,
        width: Math.min(photo.src.width, 1600),
        format: "webp",
        quality: 85,
    });

    return optimized.src;
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
    const entries = await getCollection("gallery");
    const entriesBySlug = new Map(
        entries.map((entry) => [entry.id.replace(/\/index$/, ""), entry]),
    );

    const albums = new Map<
        string,
        {
            folder: string;
            files: { filename: string; src: ImageMetadata }[];
        }
    >();
    const singles = new Map<string, { filename: string; src: ImageMetadata }>();

    for (const [path, src] of Object.entries(imageModules)) {
        const relative = path.split("/gallery/")[1];
        if (!relative) continue;

        const segments = relative.split("/");

        if (segments.length === 1) {
            const filename = segments[0];
            const slug = slugify(filename.replace(/\.[^.]+$/, ""));
            singles.set(slug, { filename, src });
            continue;
        }

        if (segments.length === 2) {
            const [folder, filename] = segments;
            const slug = slugify(folder);
            const group = albums.get(slug) ?? { folder, files: [] };
            group.files.push({ filename, src });
            albums.set(slug, group);
        }
    }

    const items: GalleryItem[] = [];

    for (const [slug, file] of singles) {
        const entry = entriesBySlug.get(slug);
        const title =
            entry?.data.title ||
            prettifyFilename(file.filename) ||
            prettifySlug(slug);
        const photo = toPhoto(file, title, title);

        items.push({
            kind: "photo",
            slug,
            title,
            description: entry?.data.description ?? "",
            date: entry?.data.date,
            cover: photo,
            photos: [photo],
        });
    }

    for (const [slug, group] of albums) {
        const files = group.files;
        files.sort((a, b) =>
            a.filename.localeCompare(b.filename, undefined, { numeric: true }),
        );

        const entry = entriesBySlug.get(slug);
        const title = entry?.data.title ?? prettifySlug(group.folder);
        const coverName = entry?.data.cover;

        const photos: GalleryPhoto[] = files.map((file, index) =>
            toPhoto(file, title, `Photo ${index + 1}`),
        );

        const explicitCover = coverName
            ? photos.find((photo) => photo.filename === coverName)
            : undefined;

        items.push({
            kind: "album",
            slug,
            title,
            description: entry?.data.description ?? "",
            date: entry?.data.date,
            cover: explicitCover ?? photos[0],
            photos,
        });
    }

    items.sort((a, b) => {
        if (a.date && b.date) return b.date.valueOf() - a.date.valueOf();
        if (a.date) return -1;
        if (b.date) return 1;
        return a.title.localeCompare(b.title);
    });

    return items;
}
