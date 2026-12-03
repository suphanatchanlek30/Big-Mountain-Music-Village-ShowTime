import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArtistDetail from "@/components/ArtistDetail";
import { ARTIST_LIST, getArtist, STAGE_MAP } from "@/lib/artists";

export function generateStaticParams() {
  return ARTIST_LIST.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/artists/[slug]">): Promise<Metadata> {
  const a = getArtist((await params).slug);
  if (!a) return {};
  const p = a.appearances[0];
  return {
    title: a.name,
    description: `${a.name} เล่นที่ ${STAGE_MAP[p.stage].name} เวลา ${p.start}–${p.end} น. ใน Big Mountain Village 2026`,
  };
}

export default async function Page({ params }: PageProps<"/artists/[slug]">) {
  const a = getArtist((await params).slug);
  if (!a) notFound();
  return (
    <>
      <ArtistDetail slug={a.slug} />
      <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
        <Link href="/artists" className="text-sm font-semibold text-mute hover:text-lime">
          ← ศิลปินทั้งหมด
        </Link>
      </div>
    </>
  );
}
