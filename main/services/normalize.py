def normalize_tmdb(item):
    return {
        "title": item.get("title") or item.get("name") or "",
        "year": item.get("release_year") or item.get("year") or "",
        "poster_url": item.get("poster") or item.get("poster_url") or "",
        "rating": item.get("rating"),
        "source": "tmdb",
        "external_id": item.get("external_id") or item.get("id"),
        "media_type": item.get("media_type") or "movie",
        "synopsis": item.get("overview") or item.get("synopsis") or "",
        "genres": item.get("genres") or [],
    }


def normalize_mal(item):
    return {
        "title": item.get("title") or "",
        "year": item.get("release_year") or item.get("year") or "",
        "poster_url": item.get("poster") or item.get("poster_url") or "",
        "rating": item.get("rating"),
        "source": "mal",
        "external_id": item.get("external_id") or item.get("id"),
        "media_type": item.get("media_type") or "anime",
        "synopsis": item.get("overview") or item.get("synopsis") or "",
        "genres": item.get("genres") or [],
    }


def normalize_mangadex(item, detail=False):
    manga_id = item.get("external_id") or item.get("id")
    poster_url = item.get("poster") or item.get("poster_url") or ""

    if not poster_url and "relationships" in item and manga_id:
        size = 512 if detail else 256
        for rel in item.get("relationships") or []:
            if rel.get("type") == "cover_art":
                file_name = (rel.get("attributes") or {}).get("fileName")
                if file_name:
                    poster_url = f"https://uploads.mangadex.org/covers/{manga_id}/{file_name}.{size}.jpg"
                break

    attrs = item.get("attributes") or {}
    title = item.get("title")
    if not title and isinstance(attrs.get("title"), dict):
        title_data = attrs["title"]
        title = title_data.get("en") or next(iter(title_data.values()), "")

    return {
        "title": title or "",
        "year": item.get("release_year") or item.get("year") or attrs.get("year") or "",
        "poster_url": poster_url,
        "rating": item.get("rating"),
        "source": "mangadex",
        "external_id": manga_id,
        "media_type": item.get("media_type") or "manga",
        "synopsis": item.get("overview") or item.get("synopsis") or "",
        "genres": item.get("genres") or [],
    }


def normalize_item(item):
    source = item.get("source")
    if source == "tmdb":
        return normalize_tmdb(item)
    if source == "mal":
        return normalize_mal(item)
    if source == "mangadex":
        return normalize_mangadex(item)
    return item
