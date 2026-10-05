// Intrinsic sizes of the theme's decorative images and icons. Spread into an
// <img> ({...imgSize(src)}) so the browser reserves the space before the file
// loads (no layout shift). Sizes match the files, so nothing changes visually.

const SIZES: Record<string, [number, number]> = {
  "shape/fan_1.png": [168, 169],
  "shape/fan_circle.png": [211, 207],
  "shape/man_shape_3.png": [212, 260],
  "shape/line_shape_5-v2.png": [420, 638],
  "shape/home_fan.svg": [110, 110],
  "shape/shape_icon_1.svg": [103, 117],
  "shape/square_shape_1.jpg": [748, 703],
  "shape/footer_shape_1.png": [549, 560],
  "shape/footer_shape_2.png": [582, 370],
  "icon/about_feature_1.svg": [48, 40],
  "icon/about_feature_2.svg": [46, 46],
  "icon/feature_card_1.svg": [41, 40],
  "icon/feature_card_2.svg": [41, 42],
  "icon/feature_card_3.svg": [40, 40],
  "icon/service_box_1.svg": [48, 41],
  "icon/service_box_2.svg": [36, 41],
  "icon/service_box_3.svg": [56, 41],
  "icon/service_box_4.svg": [40, 40],
  "icon/why_feature_1.svg": [60, 60],
  "icon/why_feature_2.svg": [60, 60],
};

export function imgSize(src: string): { width?: number; height?: number } {
  const size = SIZES[src.replace(/^\/assets\/img\//, "")];
  return size ? { width: size[0], height: size[1] } : {};
}
