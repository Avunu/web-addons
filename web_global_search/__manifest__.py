# Copyright 2026 Avunu LLC
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl.html).
{
    "name": "Global Search in the Header",
    "summary": "A header button that opens Odoo's command palette on menu search",
    "version": "18.0.1.0.0",
    "category": "Tools",
    "author": "Avunu LLC",
    "website": "https://github.com/Avunu/web-addons",
    "license": "AGPL-3",
    # Depends on web alone: the button is a systray item and carries no styling,
    # so it works with any backend theme.
    "depends": ["web"],
    "installable": True,
    "application": False,
    "assets": {
        "web.assets_backend": [
            "web_global_search/static/src/js/**/*.js",
            "web_global_search/static/src/js/**/*.xml",
        ],
    },
}
