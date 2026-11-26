import json
from django.core.cache import cache
from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.http import HttpResponseBadRequest
from django.utils.http import url_has_allowed_host_and_scheme
from django.views.decorators.http import require_POST
from datetime import datetime

from .models import Media, UserMedia, STATUS_CHOICES
from .services.search import search_all
from .services.details import get_details
from .services.tmdb import get_popular_movies, get_popular_series, get_tmdb_genres, tmdb_request
from .services.mal import get_popular_anime
from .services.dex import get_popular_manga, get_manga_genres
from .services.recommendations import get_recommendations_for_media
from .services.normalize import normalize_item


HOME_ROWS = {
    "trending_movies": {"title": "Trending Movies", "url_name": "movies", "fetch": lambda: get_popular_movies()},
    "popular_series": {"title": "Popular Series", "url_name": "series", "fetch": lambda: get_popular_series()},
    "top_anime": {"title": "Top Anime", "url_name": "anime", "fetch": lambda: get_popular_anime()},
    "trending_manga": {"title": "Trending Manga", "url_name": "mangas", "fetch": lambda: get_popular_manga()},
}


def home(request):
    query = request.GET.get("q")

    results = []
    if query:
        results = [normalize_item(i) for i in search_all(query)]
        return render(request, "home.html", {
            "query": query,
            "results": results,
        })

    cache_key = "home_row:trending_movies"
    trending_movies = cache.get(cache_key)
    if trending_movies is None:
        trending_movies = [normalize_item(i) for i in get_popular_movies()]
        if trending_movies:
            cache.set(cache_key, trending_movies, 60 * 15)

    continue_watching = (
        UserMedia.objects.select_related("media")
        .filter(user=request.user, status="watching")
        .order_by("-updated_at")[:10]
        if request.user.is_authenticated
        else []
    )

    return render(request, "home.html", {
        "query": query,
        "results": results,
        "heroes": (trending_movies or [])[:5],
        "continue_watching": continue_watching,
    })


def home_row(request, row_key):
    config = HOME_ROWS.get(row_key)
    if not config:
        return render(request, "404.html", status=404)

    cache_key = f"home_row:{row_key}"
    items = cache.get(cache_key)
    if items is None:
        items = [normalize_item(i) for i in config["fetch"]()]
        if items:
            cache.set(cache_key, items, 60 * 15)

    if not items:
        return render(request, "partials/home_row_error.html", {
            "row_key": row_key,
            "title": config["title"],
        })

    return render(request, "components/media_row.html", {
        "title": config["title"],
        "url_name": config["url_name"],
        "items": items,
    })


CATEGORY_CONFIG = {
    "movies": {
        "label": "Movies",
        "url_name": "movies",
        "fetch": lambda **kw: get_popular_movies(**kw),
        "genres": lambda: get_tmdb_genres("movie"),
        "source": "tmdb",
        "media_type": "movie",
    },

    "series": {
        "label": "TV Series",
        "url_name": "series",
        "fetch": lambda **kw: get_popular_series(**kw),
        "genres": lambda: get_tmdb_genres("tv"),
        "source": "tmdb",
        "media_type": "tv",
    },

    "anime": {
        "label": "Anime",
        "url_name": "anime",
        "fetch": lambda **kw: get_popular_anime(**kw),
        "genres": [],
        "source": "mal",
        "media_type": "anime",
    },

    "manga": {
        "label": "Manga",
        "url_name": "mangas",
        "fetch": lambda **kw: get_popular_manga(**kw),
        "genres": lambda: get_manga_genres(),
        "source": "mangadex",
        "media_type": "manga",
    },
}



def category_view(request, category):
    config = CATEGORY_CONFIG.get(category)

    if not config:
        return render(request, "404.html", status=404)

    genre = request.GET.get("genre")
    year = request.GET.get("year")
    page = int(request.GET.get("page", 1))

    results = [
        normalize_item(i)
        for i in config["fetch"](
            genre=genre,
            year=year,
            page=page,
        )
    ]

    current_year = datetime.now().year
    years = [str(y) for y in range(current_year, current_year - 30, -1)]
    

    raw_genres = config["genres"]() if callable(config["genres"]) else []
    genres = [
        {
            "id": str(g.get("id", g)) if isinstance(g, dict) else str(g),
            "name": (
                g.get("name")
                or (g.get("attributes") or {}).get("name", {}).get("en")
                or str(g)
            ) if isinstance(g, dict) else str(g),
        }
        for g in raw_genres
    ]

    context = {
        "category": category,
        "url_name": config["url_name"],
        "label": config["label"],
        "results": results,
        "genres": genres,
        "years": years,
        "selected_genre": genre,
        "selected_year": year,
        "page": page,
    }

    if request.htmx:
        return render(request, "partials/category_items.html", context)

    return render(request, "category.html", context)


def tmdb_detail_view(request, media_type, external_id):
    return detail_view(
        request,
        source="tmdb",
        external_id=external_id,
        media_type=media_type,
    )


def detail_view(request, source, external_id, media_type=None):
    if source not in ("tmdb", "mal", "mangadex"):
        return render(request, "404.html", status=404)

    item = get_details(source, external_id, media_type)

    if not item:
        return render(request, "404.html", status=404)

    # Check if item is in user's library
    in_library = False
    current_status = None
    user_media = None
    media = None

    if request.user.is_authenticated:
        media = Media.objects.filter(source=source, external_id=external_id).first()
        if media:
            user_media = UserMedia.objects.filter(user=request.user, media=media).first()
            if user_media:
                in_library = True
                current_status = user_media.status

    recommendations = []
    if media:
        recommendations = get_recommendations_for_media(
            source=media.source,
            external_id=media.external_id,
            media_type=media.media_type,
        )

    if recommendations:
        recommendations = [normalize_item(r) for r in recommendations]

    template = "tmdb_detail.html" if source == "tmdb" else "detail.html"
    return render(request, template, {
        "item": normalize_item(item),
        "in_library": in_library,
        "current_status": current_status,
        "user_media": user_media,
        "recommendations": recommendations,
    })


def save_media_from_api(source, external_id, media_type=None):
    # Fetch details first to ensure we have data for creation (avoids IntegrityError)
    data = get_details(source, external_id, media_type)

    if not data:
        return None

    # Use update_or_create to handle both creation and updates atomically
    media, created = Media.objects.update_or_create(
        source=source,
        external_id=external_id,
        defaults={
            "title": data.get("title"),
            "media_type": data.get("media_type", media_type),
            "release_year": data.get("release_year"),
            "poster": data.get("poster"),
            "total_episodes": data.get("episodes"),
        }
    )

    return media


@require_POST
@login_required(login_url="login")
def add_to_library(request, source=None, external_id=None, media_type=None):
    if not source or not external_id:
        return render(request, "404.html", status=404)

    media = save_media_from_api(source, external_id, media_type)

    if not media or not media.pk:
        return render(request, "404.html", status=404)

    user_media, _ = UserMedia.objects.get_or_create(
        user=request.user,
        media=media,
        defaults={"status": "plan"},
    )

    if request.htmx:
        response = render(request, "partials/library_button.html", {
            "in_library": True,
            "user_media": user_media,
            "current_status": user_media.status,
            "item": {
                "source": source,
                "external_id": external_id,
                "media_type": media.media_type,
            },
        })
        response["HX-Trigger"] = json.dumps({"toast": "Added to library"})
        return response

    referer = request.META.get("HTTP_REFERER", "")
    if referer and url_has_allowed_host_and_scheme(referer, allowed_hosts={request.get_host()}):
        return redirect(referer)

    if source == "tmdb":
        return redirect(
            "tmdb_detail",
            media_type=media.media_type,
            external_id=external_id,
        )

    return redirect("detail", source=source, external_id=external_id)


@require_POST
@login_required(login_url="login")
def tmdb_add_view(request, media_type, external_id):
    return add_to_library(
        request,
        source="tmdb",
        external_id=external_id,
        media_type=media_type,
    )


@require_POST
@login_required(login_url="login")
def update_status(request, media_id, status):
    allowed_statuses = {choice[0] for choice in STATUS_CHOICES}
    if status not in allowed_statuses:
        return HttpResponseBadRequest("Invalid status")

    user_media = get_object_or_404(
        UserMedia,
        user=request.user,
        media_id=media_id,
    )
    user_media.status = status
    user_media.save()

    if request.htmx:
        response = render(request, "partials/status_menu.html", {
            "user_media": user_media,
            "current_status": user_media.status,
        })
        response["HX-Trigger"] = json.dumps({"toast": "Status updated"})
        return response

    referer = request.META.get("HTTP_REFERER", "")
    if referer and url_has_allowed_host_and_scheme(referer, allowed_hosts={request.get_host()}):
        return redirect(referer)
    return redirect("profile")


@require_POST
@login_required(login_url="login")
def update_progress(request, media_id):
    user_media = get_object_or_404(
        UserMedia,
        user=request.user,
        media_id=media_id,
    )
    try:
        new_progress = int(request.POST.get("progress", 0))
    except (TypeError, ValueError):
        return HttpResponseBadRequest("Invalid progress value")

    if new_progress < 0:
        new_progress = 0

    total = user_media.media.total_episodes
    if total and new_progress > total:
        new_progress = total

    user_media.progress = new_progress
    toast_message = "Progress updated"
    if total and new_progress == total and user_media.status != "completed":
        user_media.status = "completed"
        toast_message = "Marked as completed"

    user_media.save()

    if request.htmx:
        response = render(request, "partials/progress_control.html", {
            "user_media": user_media,
            "total": total,
        })
        response["HX-Trigger"] = json.dumps({"toast": toast_message})
        return response

    next_url = request.GET.get("next")
    if next_url and url_has_allowed_host_and_scheme(next_url, allowed_hosts={request.get_host()}):
        return redirect(next_url)

    referer = request.META.get("HTTP_REFERER", "")
    if referer and url_has_allowed_host_and_scheme(referer, allowed_hosts={request.get_host()}):
        return redirect(referer)

    return redirect("profile")

        