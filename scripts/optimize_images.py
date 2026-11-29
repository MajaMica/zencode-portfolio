from pathlib import Path
from PIL import Image, ImageOps

root = Path("public/images/projects")

names = {
    "bagdala-travel": {
        "bagdareservation.jpg": "reservation",
        "desktoplitehouse.png": "lighthouse-desktop",
        "litehousemob.png": "lighthouse-mobile",
    },
    "nemanja-chef": {
        "hero.png": "cover",
        "desktopchef.png": "lighthouse-desktop",
        "mobchef.png": "lighthouse-mobile",
        "image002.png": "showcase-01",
        "imagee003.png": "showcase-02",
        "image004.png": "showcase-03",
        "imaage005.png": "showcase-04",
    },
}

prefixes = {
    "companylogo": "company",
    "interactive-web": "showcase",
    "nutrition-app": "screen",
    "security": "security",
    "smart-cart": "feature",
    "loyalty-system": "screen",
    "woocommerce": "showcase",
}

total_before = 0
total_after = 0

for folder in sorted(root.iterdir()):
    if not folder.is_dir():
        continue

    files = sorted(
        path for path in folder.iterdir()
        if path.suffix.lower() in {".png", ".jpg", ".jpeg"}
    )

    for index, source in enumerate(files, 1):
        name = names.get(folder.name, {}).get(source.name)

        if not name:
            prefix = prefixes.get(folder.name, "image")
            name = f"{prefix}-{index:02d}"

        target = folder / f"{name}.webp"

        if target.exists():
            print(f"Skipped: {target}")
            continue

        before = source.stat().st_size
        is_logo = folder.name == "companylogo"
        is_audit = name.startswith("lighthouse")

        with Image.open(source) as original:
            image = ImageOps.exif_transpose(original)

            has_alpha = (
                "A" in image.getbands()
                or "transparency" in image.info
            )

            image = image.convert(
                "RGBA" if has_alpha else "RGB"
            )

            if is_logo:
                image.thumbnail(
                    (600, 600),
                    Image.Resampling.LANCZOS
                )
            elif not is_audit:
                image.thumbnail(
                    (1920, 1920),
                    Image.Resampling.LANCZOS
                )

            image.save(
                target,
                "WEBP",
                quality=95 if is_audit else 88,
                lossless=is_logo or is_audit,
                method=6,
            )

        with Image.open(target) as converted:
            converted.verify()

        after = target.stat().st_size

        total_before += before
        total_after += after

        print(
            f"{source.name} -> {target.name} | "
            f"{before / 1024:.0f} KB -> "
            f"{after / 1024:.0f} KB"
        )

print()
print(f"Original: {total_before / 1024**2:.2f} MB")
print(f"Optimized: {total_after / 1024**2:.2f} MB")

if total_before:
    saved = (1 - total_after / total_before) * 100
    print(f"Reduction: {saved:.1f}%")
