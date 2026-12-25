# Future Transportation · Horizon

Open **Horizon-Overview.pdf** to compare the two names and see the web and social layouts. All assets can be used separately.

## 01-Logos

**Future-Horizon.png** is the original 1254 × 1254 square. **Future-NEMT.png** and **Future-Transportation.png** use those exact pixels, with a new line of type beneath FUTURE. Both retain an opaque ivory background.

Choose the transparent horizontal version for a web header or email and the transparent stacked version for a taller space. **Horizon-Mark-Transparent.png** is a separate text-free rendition. The transparent illustration and the two banner backgrounds were adapted for their formats, so shading, the van and tower details vary slightly from the original square.

## 02-Web

| Use | File | Dimensions |
| --- | --- | --- |
| Header on a light background | future-transportation-header.webp or future-nemt-header.webp | 960 × 258 |
| Desktop artwork with room on the left for live text | horizon-wide.webp | 2172 × 724 |
| Phone artwork with room above the skyline | horizon-vertical.webp | 941 × 1672 |
| Ready-made banner with lettering | future-transportation-banner.webp or future-nemt-banner.webp | 2172 × 724 |
| Standalone mark with transparency | horizon-mark.webp | 768 × 768 |
| Email signature | Future-Transportation-Email.png or Future-NEMT-Email.png | 680 × 183 |
| Email masthead | Email-Banner-1200x300.png | 1200 × 300 |

Display an email signature around 280–340 pixels wide. The wide banner already includes the company name. Use the text-free images if your site has its own headline, navigation or booking button. Keep the full height of the wide banner in view to preserve the tip of the tower.

The example assumes you copied the WebP files to your site's /images directory. Use an empty alt attribute when the same information is already in adjacent text.

```html
<picture>
  <source media="(max-width: 639px)" srcset="/images/horizon-vertical.webp" width="941" height="1672">
  <img src="/images/horizon-wide.webp" width="2172" height="724"
       style="display:block;width:100%;height:auto" alt="">
</picture>
```

## 03-Social

Use the square image for a profile. The two covers fit 3∶1 and 4∶1 spaces. The latter leaves additional space on the left. The 1200 × 630 files are link previews. The 1080 × 1920 image is for vertical stories. Check the service's preview before posting because displays and overlays vary.

## 04-Icons

App-1024.png is an opaque square artwork master with the lettering omitted for legibility. This is a flattened PNG. Native adaptive layers and platform-specific packages are separate work. The ICO contains 16, 32, 48 and 64 px versions. PNGs are included at 32, 180, 192 and 512 px.

## 05-Source

The navy and ivory wordmarks use outlined SVG lettering. The main line follows the original FUTURE shape, with Montserrat Bold on the second line. The two descriptor SVGs are alignment layers. Place either directly above Future-Horizon.png at 1254 × 1254 with both layers at the same origin. The illustrations are raster artwork. The wide and portrait PNGs contain no text.

| Color | Hex |
| --- | --- |
| Midnight | #05255A |
| Cobalt | #295BA3 |
| Periwinkle | #ABBEE9 |
| Tangerine | #FF652D |
| Ivory | #FCF1E9 |
