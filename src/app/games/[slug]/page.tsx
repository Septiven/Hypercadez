import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { GAMES } from "@/games/registry";

type Props = PageProps<"/games/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return GAMES.map(({ info }) => ({ slug: info.slug }));
}

async function findGame(params: Props["params"]) {
  const { slug } = await params;
  return GAMES.find(({ info }) => info.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { info } = await findGame(params);
  return { title: info.title, description: info.tagline };
}

export default async function GamePage({ params }: Props) {
  const { info, Play } = await findGame(params);
  return <Play info={info} />;
}
