import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const root = process.cwd();
const backupRoot = join(root, "asset-originals");

const assets = [
    { source: "public/images/services/networking.jpg", name: "networking", widths: [480, 640, 960, 1280] },
    { source: "public/images/services/equipment.jpg", name: "equipment", widths: [480, 640, 960, 1280] },
    { source: "public/images/services/iot-smart-home-hero.webp", name: "iot-smart-home-hero", widths: [480, 640, 960, 1200] },
    { source: "public/images/services/maintenance.jpg", name: "maintenance", widths: [480, 640, 960, 1024] },
    { source: "public/images/services/surveillance.jpg", name: "surveillance", widths: [480, 640, 960, 1280] },
    { source: "public/videos/hero-poster.jpg", name: "hero-poster", widths: [480, 640, 960, 1280, 1920] },
];

for (const asset of assets) {
    const sourcePath = join(root, asset.source);
    const backupPath = join(backupRoot, asset.source.replace(/^public\//, ""));
    await mkdir(join(backupPath, ".."), { recursive: true });
    await copyFile(sourcePath, backupPath);

    const metadata = await sharp(sourcePath).metadata();
    const outputDirectory = join(root, "public/images/optimized", asset.name);
    await mkdir(outputDirectory, { recursive: true });

    for (const width of asset.widths) {
        if (!metadata.width || width > metadata.width) continue;
        await sharp(sourcePath)
            .resize({ width, withoutEnlargement: true })
            .webp({ quality: 84, effort: 5 })
            .toFile(join(outputDirectory, `${width}.webp`));
    }
}

const logoSource = join(root, "public/images/logo/logo.jpg");
const logoBackup = join(backupRoot, "images/logo/logo.jpg");
await mkdir(join(logoBackup, ".."), { recursive: true });
await copyFile(logoSource, logoBackup);
const logoMetadata = await sharp(logoSource).metadata();
const logoDirectory = join(root, "public/images/optimized/logo");
await mkdir(logoDirectory, { recursive: true });
await sharp(logoSource)
    .resize({ width: Math.min(logoMetadata.width ?? 529, 529), withoutEnlargement: true })
    .webp({ quality: 92, effort: 5 })
    .toFile(join(logoDirectory, "529.webp"));
