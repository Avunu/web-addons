/** @odoo-module **/
/**
 * Global search in the header: a button that opens Odoo's command palette.
 *
 * Odoo's global search is the command palette, reachable only by Ctrl+K, which
 * nobody discovers on their own. So this surfaces the search that already exists
 * rather than building a second one: the button opens the palette, which already
 * searches menus, records and actions and already knows how to rank them.
 *
 * WHICH MODE. The palette has namespaces, and the default one -- what Ctrl+K
 * opens -- is the command list: a HUD of the actions available on the current
 * screen. The `/` namespace is the menus one, provided by
 * webclient/menus/menu_providers.js: every app and every menu item, fuzzy
 * matched. That is the comprehensive "take me anywhere" search, it is what the
 * apps switcher opens, and it is what a search button in the header should mean.
 * Ctrl+K keeps the command HUD for people who know it is there, and typing `/`
 * in it reaches the menus namespace anyway.
 *
 * Registered as a systray item rather than patched into web.NavBar. The navbar
 * renders `systrayItems` straight from the registry, so no template inheritance
 * is needed and nothing here drifts when the navbar markup changes. The button
 * carries no styling of its own: it takes the navbar's entry look, so it fits
 * whichever theme is installed. A theme that wants another look restyles
 * `.o_global_search_button`.
 */
import {Component} from "@odoo/owl";
import {_t} from "@web/core/l10n/translation";
import {registry} from "@web/core/registry";
import {useService} from "@web/core/utils/hooks";

export class GlobalSearchButton extends Component {
    static template = "web_global_search.GlobalSearchButton";
    static props = {};

    setup() {
        this.command = useService("command");
    }

    get title() {
        // The keyboard path belongs in the tooltip: the point of the button is
        // to advertise something most people never discover.
        return _t("Search menus and apps (CTRL+K, then /)");
    }

    onClick() {
        // "/" selects the menus namespace; see the note at the top.
        this.command.openMainPalette({searchValue: "/"});
    }
}

export const systrayItem = {Component: GlobalSearchButton};

// The navbar reverses the registry order, so a HIGH sequence renders leftmost,
// first among the header's global actions.
registry
    .category("systray")
    .add("web_global_search.search", systrayItem, {sequence: 100});
