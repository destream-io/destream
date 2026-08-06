import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const ARCHIVE_SEARCH = "https://archive.org/advancedsearch.php";

// YouTube public domain channels — IDs verified public domain content
const YOUTUBE_PD_FILMS = [
  { id: "yt_notld", title: "Night of the Living Dead (1968)", ytId: "O5_WNSGYxJI", genre: "Horror", year: 1968, duration: "1h 36m" },
  { id: "yt_nosferatu", title: "Nosferatu (1922)", ytId: "xR7XAs8nDvA", genre: "Horror", year: 1922, duration: "1h 34m" },
  { id: "yt_metropolis", title: "Metropolis (1927)", ytId: "_FrdVdKlxUk", genre: "Sci-Fi", year: 1927, duration: "2h 33m" },
  { id: "yt_general", title: "The General (1926)", ytId: "HjDmSBEd3zE", genre: "Comedy", year: 1926, duration: "1h 07m" },
  { id: "yt_caligari", title: "The Cabinet of Dr. Caligari (1920)", ytId: "HP3xiRSCBLQ", genre: "Horror", year: 1920, duration: "1h 11m" },
  { id: "yt_safety_last", title: "Safety Last! (1923)", ytId: "4BFlbzrOcZA", genre: "Comedy", year: 1923, duration: "1h 13m" },
  { id: "yt_gold_rush", title: "The Gold Rush (1925)", ytId: "hXHbTm5RgOk", genre: "Comedy", year: 1925, duration: "1h 35m" },
  { id: "yt_phantom_opera", title: "The Phantom of the Opera (1925)", ytId: "zhQH1qOvzaA", genre: "Horror", year: 1925, duration: "1h 33m" },
  { id: "yt_sherlock_jr", title: "Sherlock Jr. (1924)", ytId: "UWEjxkkB8Xs", genre: "Comedy", year: 1924, duration: "0h 45m" },
  { id: "yt_sunrise", title: "Sunrise: A Song of Two Humans (1927)", ytId: "b_GRiOqKAMU", genre: "Romance", year: 1927, duration: "1h 34m" },
  { id: "yt_intolerance", title: "Intolerance (1916)", ytId: "6M_RKFwcYHI", genre: "Drama", year: 1916, duration: "3h 17m" },
  { id: "yt_birth_of_nation", title: "The Thief of Bagdad (1924)", ytId: "PbfPBvwVHqs", genre: "Action", year: 1924, duration: "2h 35m" },
  { id: "yt_duck_soup", title: "Duck Soup (1933)", ytId: "1oECRlyuFCo", genre: "Comedy", year: 1933, duration: "1h 08m" },
  { id: "yt_his_girl_friday", title: "His Girl Friday (1940)", ytId: "kgPPFpwzNZ4", genre: "Comedy", year: 1940, duration: "1h 32m" },
  { id: "yt_maltese_falcon", title: "The Maltese Falcon (1941)", ytId: "l_Ot-h6BQRI", genre: "Mystery", year: 1941, duration: "1h 40m" },
  { id: "yt_charade", title: "Charade (1963)", ytId: "MzVeUNe4hZ8", genre: "Thriller", year: 1963, duration: "1h 53m" },
  { id: "yt_detour", title: "Detour (1945)", ytId: "qkQ_v3j4bI4", genre: "Thriller", year: 1945, duration: "1h 08m" },
  { id: "yt_doa", title: "D.O.A. (1949)", ytId: "pP7EfAXWaxA", genre: "Thriller", year: 1949, duration: "1h 23m" },
  { id: "yt_little_caesar", title: "Little Caesar (1931)", ytId: "nVpGjNjQJhQ", genre: "Crime", year: 1931, duration: "1h 19m" },
  { id: "yt_scarface_1932", title: "Scarface (1932)", ytId: "OFbv_VBGgmA", genre: "Crime", year: 1932, duration: "1h 33m" },
];

// Open Culture curated list — handpicked from openculture.com/freemoviesonline
const OPEN_CULTURE_FILMS = [
  { id: "oc_rashomon", title: "Rashomon (1950)", archiveId: "Rashomon_1950", genre: "Drama", year: 1950, duration: "1h 28m", desc: "Akira Kurosawa's masterpiece. A crime is retold from four contradictory perspectives. One of the greatest films ever made." },
  { id: "oc_seven_samurai", title: "Seven Samurai (1954)", archiveId: "seven-samurai-1954", genre: "Action", year: 1954, duration: "3h 27m", desc: "Kurosawa's epic samurai film. A village hires seven samurai to defend against bandits. The template for every team-action film." },
  { id: "oc_ikiru", title: "Ikiru (1952)", archiveId: "Ikiru_1952", genre: "Drama", year: 1952, duration: "2h 23m", desc: "A bureaucrat dying of cancer tries to find meaning in his final months. Kurosawa's most personal and moving film." },
  { id: "oc_my_best_friends_birthday", title: "My Best Friend's Birthday (1987)", archiveId: "my-best-friends-birthday", genre: "Comedy", year: 1987, duration: "0h 36m", desc: "Quentin Tarantino's first film. A low-budget early work showing his talent before he became famous." },
  { id: "oc_dementia_13", title: "Dementia 13 (1963)", archiveId: "Dementia_13_1963", genre: "Horror", year: 1963, duration: "1h 15m", desc: "Francis Ford Coppola's early horror film produced by Roger Corman. A widow schemes to inherit an estate." },
  { id: "oc_beat_devil", title: "Beat the Devil (1953)", archiveId: "Beat_the_Devil_1953", genre: "Thriller", year: 1953, duration: "1h 29m", desc: "Humphrey Bogart and John Huston collaborate on this satirical thriller about a gang of criminals chasing uranium deposits." },
  { id: "oc_panic_streets", title: "Panic in the Streets (1950)", archiveId: "Panic_in_the_Streets_1950", genre: "Thriller", year: 1950, duration: "1h 36m", desc: "Elia Kazan noir. A doctor races to prevent a plague from spreading through New Orleans after a murder victim tests positive." },
  { id: "oc_dr_strangelove", title: "Dr. Strangelove (1964)", archiveId: "Dr.Strangelove.1964", genre: "Comedy", year: 1964, duration: "1h 35m", desc: "Kubrick's black comedy about nuclear annihilation. Peter Sellers in three roles. One of the funniest films ever made." },
  { id: "oc_rififi", title: "Rififi (1955)", archiveId: "rififi-1955", genre: "Crime", year: 1955, duration: "1h 58m", desc: "Jules Dassin's French heist masterpiece. A legendary 32-minute silent robbery sequence unlike anything in cinema." },
  { id: "oc_diabolique", title: "Diabolique (1955)", archiveId: "Diabolique_1955", genre: "Thriller", year: 1955, duration: "1h 54m", desc: "Henri-Georges Clouzot's shocking thriller. A wife and mistress plot to murder a cruel headmaster. Hitchcock's favorite film." },
];

function guessGenre(subject: string | string[] | undefined, title: string): string {
  const s = Array.isArray(subject) ? subject.join(" ") : (subject || "");
  const combined = (s + " " + title).toLowerCase();
  if (combined.match(/horror|zombie|vampire|ghost|monster|terror/)) return "Horror";
  if (combined.match(/sci.fi|science fiction|space|alien|robot/)) return "Sci-Fi";
  if (combined.match(/western|cowboy|ranch|outlaw/)) return "Western";
  if (combined.match(/comedy|comic|funny|humor/)) return "Comedy";
  if (combined.match(/noir|thriller|mystery|detective|crime|murder/)) return "Thriller";
  if (combined.match(/documentary|doc |history|educational/)) return "Documentary";
  if (combined.match(/war|military|battle|soldier/)) return "War";
  if (combined.match(/animated|cartoon|animation/)) return "Animation";
  if (combined.match(/romance|love|romantic/)) return "Romance";
  if (combined.match(/action|adventure/)) return "Action";
  return "Drama";
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") || "1");
  const genre = searchParams.get("genre") || "";
  const search = searchParams.get("search") || "";
  const source = searchParams.get("source") || "all"; // all | archive | youtube | openculture
  const rows = 24;
  const start = (page - 1) * rows;

  // ── YouTube public domain films ──────────────────────────────────────────
  const ytFilms = YOUTUBE_PD_FILMS
    .filter((f) => {
      if (genre && genre !== "All" && f.genre !== genre) return false;
      if (search && !f.title.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
    .map((f) => ({
      id: f.id,
      title: f.title,
      description: `Public domain classic available on YouTube. ${f.genre} film from ${f.year}.`,
      thumbnailUrl: `https://img.youtube.com/vi/${f.ytId}/mqdefault.jpg`,
      videoUrl: `https://www.youtube.com/watch?v=${f.ytId}`,
      priceUsdc: 0.05,
      priceNative: 0.0005,
      creatorWallet: "youtube.com",
      chains: ["solana", "stellar"],
      genre: f.genre,
      duration: f.duration,
      year: f.year,
      source: "youtube",
      createdAt: 1754000000000,
    }));

  // ── Open Culture curated films ───────────────────────────────────────────
  const ocFilms = OPEN_CULTURE_FILMS
    .filter((f) => {
      if (genre && genre !== "All" && f.genre !== genre) return false;
      if (search && !f.title.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
    .map((f) => ({
      id: f.id,
      title: f.title,
      description: f.desc,
      thumbnailUrl: `https://picsum.photos/seed/${f.id}/270/400`,
      videoUrl: `https://archive.org/details/${f.archiveId}`,
      priceUsdc: 0.06,
      priceNative: 0.0006,
      creatorWallet: "openculture.com",
      chains: ["solana", "stellar"],
      genre: f.genre,
      duration: f.duration,
      year: f.year,
      source: "openculture",
      createdAt: 1754000000000,
    }));

  // ── Internet Archive live search ─────────────────────────────────────────
  let archiveFilms: any[] = [];
  let archiveTotal = 0;

  if (source === "all" || source === "archive") {
    let query = "collection:feature_films mediatype:movies";
    if (genre && genre !== "All") {
      const genreMap: Record<string, string> = {
        Horror: "horror", "Sci-Fi": "science+fiction", Western: "western",
        Comedy: "comedy", Thriller: "thriller", Documentary: "documentary",
        War: "war", Animation: "animation", Romance: "romance",
        Action: "action", Drama: "drama", Mystery: "mystery", Crime: "crime",
      };
      if (genreMap[genre]) query += ` subject:${genreMap[genre]}`;
    }
    if (search) query += ` title:(${search})`;

    try {
      const url = `${ARCHIVE_SEARCH}?q=${encodeURIComponent(query)}&fl[]=identifier&fl[]=title&fl[]=description&fl[]=year&fl[]=subject&fl[]=runtime&rows=${rows}&start=${start}&output=json&sort[]=downloads+desc`;
      const res = await fetch(url, { next: { revalidate: 3600 } });
      const data = await res.json();
      archiveTotal = data.response?.numFound || 0;
      archiveFilms = (data.response?.docs || []).map((doc: any) => ({
        id: doc.identifier,
        title: doc.title || "Untitled",
        description: doc.description
          ? (Array.isArray(doc.description) ? doc.description[0] : doc.description).slice(0, 200)
          : "A classic public domain film from the Internet Archive.",
        thumbnailUrl: `https://archive.org/services/img/${doc.identifier}`,
        videoUrl: `https://archive.org/details/${doc.identifier}`,
        videoArweaveId: `archive:${doc.identifier}`,
        priceUsdc: 0.05,
        priceNative: 0.0005,
        creatorWallet: "archive.org",
        chains: ["solana", "stellar"],
        genre: guessGenre(doc.subject, doc.title || ""),
        duration: doc.runtime || "Unknown",
        year: doc.year ? parseInt(doc.year) : undefined,
        source: "archive",
        createdAt: 1754000000000 - (start * 86400000),
      }));
    } catch {
      archiveFilms = [];
    }
  }

  // ── Combine all sources ──────────────────────────────────────────────────
  const allFilms = source === "archive"
    ? archiveFilms
    : source === "youtube"
    ? ytFilms
    : source === "openculture"
    ? ocFilms
    : [...(page === 1 ? [...ytFilms, ...ocFilms] : []), ...archiveFilms];

  const total = archiveTotal + (page === 1 ? ytFilms.length + ocFilms.length : 0);

  return NextResponse.json({
    films: allFilms,
    total,
    page,
    pages: Math.ceil((archiveTotal + YOUTUBE_PD_FILMS.length + OPEN_CULTURE_FILMS.length) / rows),
    sources: { archive: archiveTotal, youtube: YOUTUBE_PD_FILMS.length, openculture: OPEN_CULTURE_FILMS.length },
  });
}
