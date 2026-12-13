import type { GenreId } from "@/shared/music/vocabulary";

export type Community = Readonly<{
  id: string;
  name: string;
  genre: GenreId;
  about: string;
  /** Sample number, not counting the visitor. */
  members: number;
}>;

// Fictional sample communities.
export const communities: readonly Community[] = [
  { id: "gece-caz", name: "Gece Caz Oturumu", genre: "jazz", about: "Doğaçlama dinleyenler ve çalanlar.", members: 214 },
  { id: "garaj-rock", name: "Garajdan Sahneye", genre: "rock", about: "İlk konserini arayan gruplar.", members: 388 },
  { id: "devre-kurcalayanlar", name: "Devre Kurcalayanlar", genre: "electronic", about: "Synth, sampler ve ev yapımı pedallar.", members: 176 },
  { id: "yayli-oda", name: "Yaylı Oda", genre: "classical", about: "Oda müziği ve yeni düzenlemeler.", members: 92 },
  { id: "yatak-odasi", name: "Yatak Odası Kayıtları", genre: "indie", about: "Evde kayıt yapanların dayanışması.", members: 451 },
  { id: "kafiye-meclisi", name: "Kafiye Meclisi", genre: "rap", about: "Dize, ritim ve karşılıklı yorum.", members: 263 },
  { id: "agir-mevsim", name: "Ağır Mevsim", genre: "metal", about: "Riff paylaşımı ve prova arkadaşlığı.", members: 147 },
  { id: "parazit-kulubu", name: "Parazit Kulübü", genre: "experimental", about: "Bozuk seslerden müzik yapanlar.", members: 68 },
];

export type CommunityFilter = Readonly<{ genre?: GenreId; onlyJoined?: boolean }>;

export const filterCommunities = (
  items: readonly Community[],
  { genre, onlyJoined }: CommunityFilter,
  joinedIds: readonly string[],
): readonly Community[] =>
  items.filter(
    (community) =>
      (genre === undefined || community.genre === genre) && (!onlyJoined || joinedIds.includes(community.id)),
  );

export const memberCount = ({ id, members }: Community, joinedIds: readonly string[]): number =>
  members + (joinedIds.includes(id) ? 1 : 0);

export const biggestFirst = (items: readonly Community[]): readonly Community[] =>
  items.toSorted((a, b) => b.members - a.members);
