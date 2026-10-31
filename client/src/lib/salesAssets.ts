import { withPublicUrls } from "./publicUrl";

export const salesAssets = withPublicUrls({
  /** Full 16:9 canvas — used as the hero 3D loader/fallback and layout sizer. */
  productCutout: "/images/nest600-cutout.png",
  /** Cropped to the product bounds for portrait-ish stages. */
  productCutoutTight: "/images/nest600-cutout-tight.webp",
});
