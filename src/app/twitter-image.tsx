import { siteConfig } from "@/lib/seo";
import OpenGraphImage from "./opengraph-image";

export const alt = `${siteConfig.title} (${siteConfig.alias})`;
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default OpenGraphImage;
