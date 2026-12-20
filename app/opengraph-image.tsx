import { renderPortfolioOg } from "./_og/renderPortfolioOg";

export const alt = "Manas Singh — Fullstack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderPortfolioOg();
}
