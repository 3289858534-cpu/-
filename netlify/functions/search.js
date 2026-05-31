const TMDB_API_KEY = process.env.TMDB_API_KEY || "4b491072d0fea0ad42f4a223d84f7f13";

function json(statusCode, payload) {
  return {
    statusCode,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=900",
      "access-control-allow-origin": "*",
    },
    body: JSON.stringify(payload),
  };
}

async function fetchJson(url, options = {}, timeout = 7000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function money(value) {
  return Number(value) > 0 ? `$${Number(value).toLocaleString("en-US")}` : "";
}

async function searchMovies(query) {
  if (!TMDB_API_KEY) return [];
  const searchUrl = new URL("https://api.themoviedb.org/3/search/movie");
  searchUrl.searchParams.set("api_key", TMDB_API_KEY);
  searchUrl.searchParams.set("query", query);
  searchUrl.searchParams.set("language", "zh-CN");
  searchUrl.searchParams.set("include_adult", "false");
  const data = await fetchJson(searchUrl);
  const movies = (data?.results || []).slice(0, 6);

  return Promise.all(movies.map(async (movie) => {
    const detailUrl = new URL(`https://api.themoviedb.org/3/movie/${movie.id}`);
    detailUrl.searchParams.set("api_key", TMDB_API_KEY);
    detailUrl.searchParams.set("language", "zh-CN");
    detailUrl.searchParams.set("append_to_response", "credits,release_dates");
    const detail = await fetchJson(detailUrl, {}, 5000) || {};
    const cast = detail.credits?.cast?.slice(0, 8).map((person) => person.name).join(", ") || "";
    const director = detail.credits?.crew?.find((person) => person.job === "Director")?.name || "";
    const crew = detail.credits?.crew?.slice(0, 10).map((person) => `${person.name}(${person.job})`).join(", ") || "";
    return {
      source: "tmdb",
      sourceId: movie.id,
      type: "film",
      title: movie.title || movie.original_title || "Untitled",
      originalTitle: movie.original_title || "",
      year: movie.release_date ? movie.release_date.slice(0, 4) : "----",
      creator: director || cast || "TMDB",
      cast,
      director,
      crew,
      genre: detail.genres?.slice(0, 4).map((item) => item.name).join(" / ") || "电影",
      runtime: detail.runtime || null,
      countries: detail.production_countries?.map((item) => item.name).join(" / ") || "",
      language: detail.spoken_languages?.map((item) => item.name).join(" / ") || "",
      releaseDate: detail.release_date || movie.release_date || "",
      status: detail.status || "",
      companies: detail.production_companies?.map((item) => item.name).join(" / ") || "",
      budget: money(detail.budget),
      revenue: money(detail.revenue),
      publicRating: typeof movie.vote_average === "number" ? movie.vote_average.toFixed(1) : "-",
      coverUrl: movie.poster_path ? `https://image.tmdb.org/t/p/w342${movie.poster_path}` : "",
      backdropUrl: movie.backdrop_path ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}` : "",
      overview: movie.overview || detail.overview || "",
    };
  }));
}

async function searchBooks(query) {
  const url = new URL("https://openlibrary.org/search.json");
  url.searchParams.set("q", query);
  url.searchParams.set("limit", "6");
  url.searchParams.set("fields", "key,title,author_name,first_publish_year,cover_i,subject,publisher,language");
  const data = await fetchJson(url);
  const books = (data?.docs || []).slice(0, 6);

  return Promise.all(books.map(async (book) => {
    const detail = await fetchJson(`https://openlibrary.org${book.key}.json`, {}, 4500) || {};
    const authors = Array.isArray(book.author_name) ? book.author_name.slice(0, 3).join(", ") : "";
    const description = typeof detail.description === "string" ? detail.description : detail.description?.value || "";
    const toc = Array.isArray(detail.table_of_contents)
      ? detail.table_of_contents.slice(0, 12).map((item) => item.title).filter(Boolean).join(" / ")
      : "";
    return {
      source: "openlibrary",
      sourceId: book.key,
      type: "book",
      title: book.title || "Untitled",
      originalTitle: "",
      year: book.first_publish_year ? String(book.first_publish_year) : "----",
      creator: authors || "Open Library",
      cast: authors,
      genre: Array.isArray(book.subject) ? book.subject.slice(0, 4).join(" / ") : "书籍",
      companies: Array.isArray(book.publisher) ? book.publisher.slice(0, 3).join(" / ") : "",
      language: Array.isArray(book.language) ? book.language.slice(0, 3).join(" / ") : "",
      publicRating: "-",
      coverUrl: book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg` : "",
      overview: description,
      summary: description,
      tableOfContents: toc,
    };
  }));
}

async function coverArtUrl(id) {
  const data = await fetchJson(`https://coverartarchive.org/release-group/${id}`, {}, 4500);
  return data?.images?.[0]?.thumbnails?.large || data?.images?.[0]?.image || "";
}

async function searchMusic(query) {
  const url = new URL("https://musicbrainz.org/ws/2/release-group/");
  url.searchParams.set("query", query);
  url.searchParams.set("fmt", "json");
  url.searchParams.set("limit", "6");
  const data = await fetchJson(url, {
    headers: { "User-Agent": "BANANALOG/0.1 (https://netlify.app)" },
  });
  const releases = (data?.["release-groups"] || []).slice(0, 6);

  return Promise.all(releases.map(async (release) => {
    const artists = release["artist-credit"]?.map((artist) => artist.name).join(", ") || "";
    return {
      source: "musicbrainz",
      sourceId: release.id,
      type: "music",
      title: release.title || "Untitled",
      originalTitle: "",
      year: release["first-release-date"] ? release["first-release-date"].slice(0, 4) : "----",
      creator: artists || "MusicBrainz",
      cast: artists,
      genre: release["primary-type"] || "音乐",
      publicRating: "-",
      coverUrl: await coverArtUrl(release.id),
      overview: "",
    };
  }));
}

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") return json(204, {});
  const query = (event.queryStringParameters?.query || "").trim();
  if (!query) return json(200, { results: [] });

  const settled = await Promise.allSettled([
    searchMovies(query),
    searchBooks(query),
    searchMusic(query),
  ]);
  const results = settled.flatMap((item) => (item.status === "fulfilled" ? item.value : []));
  return json(200, { results });
};
