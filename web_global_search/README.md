# Global Search in the Header (`web_global_search`)

A search button in the header bar that opens Odoo's command palette in its menus mode,
so every app and menu item can be found by name without knowing Ctrl+K.

## Why it exists

Odoo's global search is the command palette. It opens with Ctrl+K, and nothing on the
screen says so. This module adds a visible button to the systray that opens the same
palette, rather than introducing a second search.

The button opens the palette in its **menus** mode, the `/` namespace: every app and
menu item, fuzzy matched. That is the same search the apps switcher uses, and it is the
"take me anywhere" search a header search button should mean. Ctrl+K keeps the default
command mode, a HUD of the actions on the current screen, for people who know it is
there.

## How it works

The button is a **systray item**. The navbar renders systray items straight from a
registry, so the module needs no template inheritance and nothing in it drifts when the
navbar markup changes.

## Works with any theme

It depends only on `web`, and it carries no styling of its own. The button takes the
navbar's `o_nav_entry` entry look, so it fits whichever backend theme is installed,
including the stock one. A theme that wants a different look restyles
`.o_global_search_button`.

## Scope

Menu search only. It does not change the control-panel search, the search on a record,
or the apps menu.
