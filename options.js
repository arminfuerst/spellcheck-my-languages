// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Armin Fürst
//
// Fills the options page with the texts in the Firefox UI language.
// Text between backticks in a message is shown as <code>. No innerHTML is
// used, so messages can never inject markup.

"use strict";

function renderMessage(element, message) {
    element.textContent = "";
    message.split("`").forEach((part, index) => {
        if (part === "") {
            return;
        }
        if (index % 2 === 1) {
            const code = document.createElement("code");
            code.textContent = part;
            element.appendChild(code);
        } else {
            element.appendChild(document.createTextNode(part));
        }
    });
}

function localizePage() {
    document.documentElement.lang = browser.i18n.getUILanguage();
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const message = browser.i18n.getMessage(element.dataset.i18n);
        if (message) {
            renderMessage(element, message);
        }
    });
    document.title = browser.i18n.getMessage("pageTitle");
}

localizePage();
