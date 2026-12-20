import { renderProjectOg } from "../../_og/renderPortfolioOg";
import { PORTFOLIO_DATA } from "../../../data/portfolio";

export const alt = "Project Technical Case Study — Manas Singh";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return PORTFOLIO_DATA.projects
    .filter((p) => p.enabled)
    .map((p) => ({ slug: p.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectOpenGraphImage({ params }: Props) {
  const { slug } = await params;
  return renderProjectOg(slug);
}
