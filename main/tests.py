from unittest.mock import patch
from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.test import TestCase, override_settings
from django.urls import reverse

from main.models import Media, UserMedia

User = get_user_model()

MOCK_TMDB_LIST = [
    {
        "source": "tmdb",
        "external_id": 101,
        "title": "Dune: Part Two",
        "media_type": "movie",
        "release_year": "2024",
        "poster": "https://image.tmdb.org/t/p/w500/dune.jpg",
    }
]

MOCK_TMDB_TV_LIST = [
    {
        "source": "tmdb",
        "external_id": 202,
        "title": "The Bear",
        "media_type": "tv",
        "release_year": "2022",
        "poster": "https://image.tmdb.org/t/p/w500/bear.jpg",
    }
]

MOCK_MAL_LIST = [
    {
        "source": "mal",
        "external_id": 303,
        "title": "Frieren",
        "media_type": "anime",
        "release_year": "2023",
        "poster": "https://cdn.myanimelist.net/frieren.jpg",
    }
]

MOCK_DEX_LIST = [
    {
        "source": "mangadex",
        "external_id": "404-uuid",
        "title": "Berserk",
        "media_type": "manga",
        "release_year": 1989,
        "poster": "https://uploads.mangadex.org/berserk.jpg",
    }
]

MOCK_TMDB_DETAIL = {
    "source": "tmdb",
    "external_id": "101",
    "title": "Dune: Part Two",
    "media_type": "movie",
    "poster": "https://image.tmdb.org/t/p/w500/dune.jpg",
    "release_year": "2024",
    "overview": "Paul Atreides unites with the Fremen.",
    "genres": ["Sci-Fi", "Adventure"],
    "status": "Released",
    "rating": 8.6,
    "duration": 166,
    "episodes": None,
}

MOCK_MAL_DETAIL = {
    "source": "mal",
    "external_id": "303",
    "title": "Frieren",
    "media_type": "anime",
    "poster": "https://cdn.myanimelist.net/frieren.jpg",
    "release_year": "2023",
    "overview": "An elven mage journeys after the hero party.",
    "genres": ["Fantasy"],
    "status": "Finished Airing",
    "rating": 9.3,
    "episodes": 28,
    "duration": None,
}

MOCK_DEX_DETAIL = {
    "source": "mangadex",
    "external_id": "404-uuid",
    "title": "Berserk",
    "media_type": "manga",
    "poster": "https://uploads.mangadex.org/berserk.jpg",
    "release_year": "1989",
    "overview": "Guts walks a brutal path.",
    "genres": ["Action"],
    "status": "ongoing",
    "rating": None,
    "episodes": None,
    "duration": None,
}


@override_settings(ALLOWED_HOSTS=["localhost", "testserver"])
class PageAndEndpointTests(TestCase):
    def setUp(self):
        cache.clear()
        self.user = User.objects.create_user(
            username="alice", email="alice@example.com", password="password123"
        )
        self.other_user = User.objects.create_user(
            username="bob", email="bob@example.com", password="password123"
        )

    @patch("main.views.get_popular_movies", return_value=MOCK_TMDB_LIST)
    def test_home_and_home_rows(self, _):
        resp = self.client.get(reverse("home"))
        self.assertEqual(resp.status_code, 200)

        with patch("main.views.get_popular_series", return_value=MOCK_TMDB_TV_LIST), \
             patch("main.views.get_popular_anime", return_value=MOCK_MAL_LIST), \
             patch("main.views.get_popular_manga", return_value=MOCK_DEX_LIST):
            for key in ("trending_movies", "popular_series", "top_anime", "trending_manga"):
                r = self.client.get(reverse("home_row", args=[key]))
                self.assertEqual(r.status_code, 200)

    @patch("main.views.get_popular_movies", return_value=MOCK_TMDB_LIST)
    @patch("main.views.get_popular_series", return_value=MOCK_TMDB_TV_LIST)
    @patch("main.views.get_popular_anime", return_value=MOCK_MAL_LIST)
    @patch("main.views.get_popular_manga", return_value=MOCK_DEX_LIST)
    @patch("main.views.get_tmdb_genres", return_value=[{"id": 28, "name": "Action"}])
    @patch("main.views.get_manga_genres", return_value=[])
    def test_categories_render_200(self, *_):
        for name in ("movies", "series", "anime", "mangas"):
            resp = self.client.get(reverse(name))
            self.assertEqual(resp.status_code, 200)

    def test_detail_pages_render_200(self):
        with patch("main.views.get_details", return_value=MOCK_TMDB_DETAIL):
            resp = self.client.get(reverse("tmdb_detail", args=["movie", "101"]))
            self.assertEqual(resp.status_code, 200)

        with patch("main.views.get_details", return_value=MOCK_MAL_DETAIL):
            resp = self.client.get(reverse("detail", args=["mal", "303"]))
            self.assertEqual(resp.status_code, 200)

        with patch("main.views.get_details", return_value=MOCK_DEX_DETAIL):
            resp = self.client.get(reverse("detail", args=["mangadex", "404-uuid"]))
            self.assertEqual(resp.status_code, 200)

    def test_library_page_renders_200(self):
        self.client.force_login(self.user)
        resp = self.client.get(reverse("profile"))
        self.assertEqual(resp.status_code, 200)

    def test_post_endpoints_and_edge_cases(self):
        self.client.force_login(self.user)

        # GET returns 405 on POST-only endpoints
        self.assertEqual(self.client.get(reverse("tmdb_add", args=["movie", "101"])).status_code, 405)
        self.assertEqual(self.client.get(reverse("add_to_library", args=["mal", "303"])).status_code, 405)

        # tmdb_add & add_to_library
        with patch("main.views.get_details", return_value=MOCK_TMDB_DETAIL):
            r = self.client.post(reverse("tmdb_add", args=["movie", "101"]), HTTP_HX_REQUEST="true")
            self.assertEqual(r.status_code, 200)
            self.assertEqual(UserMedia.objects.filter(user=self.user).count(), 1)

        with patch("main.views.get_details", return_value=MOCK_MAL_DETAIL):
            r = self.client.post(reverse("add_to_library", args=["mal", "303"]), HTTP_HX_REQUEST="true")
            self.assertEqual(r.status_code, 200)
            self.assertEqual(UserMedia.objects.filter(user=self.user).count(), 2)

        mal_media = Media.objects.get(source="mal", external_id="303")

        # update_status: valid, invalid (400), GET (405)
        self.assertEqual(
            self.client.get(reverse("update_status", args=[mal_media.id, "watching"])).status_code,
            405,
        )
        self.assertEqual(
            self.client.post(reverse("update_status", args=[mal_media.id, "bogus"])).status_code,
            400,
        )
        r = self.client.post(
            reverse("update_status", args=[mal_media.id, "watching"]),
            HTTP_HX_REQUEST="true",
        )
        self.assertEqual(r.status_code, 200)

        # update_progress: clamp to [0, total] and auto-complete at total
        self.assertEqual(
            self.client.get(reverse("update_progress", args=[mal_media.id])).status_code,
            405,
        )
        self.client.post(
            reverse("update_progress", args=[mal_media.id]),
            {"progress": "-5"},
            HTTP_HX_REQUEST="true",
        )
        self.assertEqual(UserMedia.objects.get(user=self.user, media=mal_media).progress, 0)

        self.client.post(
            reverse("update_progress", args=[mal_media.id]),
            {"progress": "999"},
            HTTP_HX_REQUEST="true",
        )
        um = UserMedia.objects.get(user=self.user, media=mal_media)
        self.assertEqual(um.progress, 28)
        self.assertEqual(um.status, "completed")

        # Another user's item returns 404
        self.client.force_login(self.other_user)
        self.assertEqual(
            self.client.post(reverse("update_status", args=[mal_media.id, "plan"])).status_code,
            404,
        )
        self.assertEqual(
            self.client.post(reverse("update_progress", args=[mal_media.id]), {"progress": "1"}).status_code,
            404,
        )

    def test_mangadex_cover_normalization(self):
        from main.services.normalize import normalize_mangadex

        with_cover = {
            "id": "abc-123",
            "attributes": {"title": {"en": "Sample Manga"}, "year": 2023},
            "relationships": [
                {"type": "author", "id": "auth-1"},
                {"type": "cover_art", "attributes": {"fileName": "cover.png"}},
            ],
        }
        without_cover = {
            "id": "xyz-999",
            "attributes": {"title": {"en": "No Cover Manga"}, "year": 2022},
            "relationships": [{"type": "author", "id": "auth-2"}],
        }

        norm_list = normalize_mangadex(with_cover)
        self.assertEqual(
            norm_list["poster_url"],
            "https://uploads.mangadex.org/covers/abc-123/cover.png.256.jpg",
        )
        norm_detail = normalize_mangadex(with_cover, detail=True)
        self.assertEqual(
            norm_detail["poster_url"],
            "https://uploads.mangadex.org/covers/abc-123/cover.png.512.jpg",
        )
        norm_missing = normalize_mangadex(without_cover)
        self.assertEqual(norm_missing["poster_url"], "")

    def test_mangadex_content_rating_and_includes_params(self):
        from main.services.dex import get_popular_manga, search_manga, get_manga_details

        with patch("main.services.dex.dex_request", return_value={"data": []}) as mock_req:
            get_popular_manga()
            _, params = mock_req.call_args[0]
            self.assertEqual(params["contentRating[]"], ["safe", "suggestive"])
            self.assertEqual(params["includes[]"], ["cover_art"])

        with patch("main.services.dex.dex_request", return_value={"data": []}) as mock_req:
            search_manga("test")
            _, params = mock_req.call_args[0]
            self.assertEqual(params["contentRating[]"], ["safe", "suggestive"])
            self.assertEqual(params["includes[]"], ["cover_art"])

        with patch("main.services.dex.dex_request", return_value=None) as mock_req:
            get_manga_details("abc-123")
            kwargs = mock_req.call_args[1]
            self.assertEqual(kwargs["params"]["contentRating[]"], ["safe", "suggestive"])
            self.assertEqual(kwargs["params"]["includes[]"], ["cover_art"])
