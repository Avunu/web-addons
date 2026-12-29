<!-- odoo-nix:begin header -->

<div align="center">

<img src="web_global_search/static/description/icon.svg" width="80" alt="">

# Avunu web addons

A Carbon theme and header search for the Odoo backend

[![CI](https://github.com/Avunu/web-addons/actions/workflows/ci.yml/badge.svg?branch=18.0)](https://github.com/Avunu/web-addons/actions/workflows/ci.yml)
[![License: AGPL-3](https://img.shields.io/badge/license-AGPL--3-blue)](LICENSE)
[![Odoo 18.0](https://img.shields.io/badge/Odoo-18.0-blue)](https://github.com/odoo/odoo/tree/18.0)
[![Documentation](https://img.shields.io/badge/docs-docs.avunu.net-blue)](https://docs.avunu.net/web-addons/)

</div>

<!-- odoo-nix:end header -->

## Overview

These addons change the Odoo backend's look and navigation. The theme builds on `web_responsive` and `web_dark_mode` from [OCA/web](https://github.com/OCA/web).

<!-- odoo-nix:begin addons -->

## Addons

### [Global Search in the Header](web_global_search/README.md)

`web_global_search`

A search button in the header bar that opens Odoo's command palette in its menus mode,
so every app and menu item can be found by name without knowing Ctrl+K.

### [Carbon Backend Theme](web_theme_carbon/README.md)

`web_theme_carbon`

IBM [Carbon Design System](https://carbondesignsystem.com/) styling for the Odoo
backend. Light theme is Carbon **g10**, dark is **g100**.

<!-- odoo-nix:end addons -->

<!-- odoo-nix:begin installation -->

## Installation

In a project built with [odoo-nix](https://github.com/Avunu/odoo-nix):

```sh
odoo module add Avunu/web-addons 18.0-release
```

Anywhere else, clone the repository and add it to your `addons_path`:

```sh
git clone --branch 18.0-release https://github.com/Avunu/web-addons.git
```

Each addon is also a zip and a wheel on the [releases page](https://github.com/Avunu/web-addons/releases).

The addons build on others from [OCA/web](https://github.com/OCA/web). Each addon's `__manifest__.py` lists what it needs.

<!-- odoo-nix:end installation -->

<!-- odoo-nix:begin support -->

## Support

- Documentation: [docs.avunu.net/web-addons/](https://docs.avunu.net/web-addons/)
- Bug reports and questions: [GitHub issues](https://github.com/Avunu/web-addons/issues)
- E-mail: <mail@avu.nu>

<!-- odoo-nix:end support -->

<!-- odoo-nix:begin development -->

## Development

```sh
direnv allow         # or: nix develop --no-pure-eval
devenv up            # PostgreSQL, Odoo and Mailpit
odoo db provision    # a database with every addon here installed
odoo test web_global_search
```

Pull requests go to `18.0`. The managed files, checks and release flow are described in the [standards documentation](https://docs.avunu.net/odoo-nix/docs/standards/).

<!-- odoo-nix:end development -->

## Third-party material

`web_theme_carbon` includes the IBM Plex Sans and IBM Plex Mono fonts (SIL Open Font License 1.1) in `static/fonts/`, with their licenses beside them. Its Carbon tokens are generated from IBM's Carbon packages (Apache-2.0).

<!-- odoo-nix:begin license -->

## License

AGPL-3, Copyright (c) Avunu LLC → [LICENSE](LICENSE)

<!-- odoo-nix:end license -->
