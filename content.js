// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Armin Fürst
//
// Spellcheck My Languages - content script
//
// Websites declare a language, usually on <html lang="en">. Text fields
// inherit it, and Firefox then spellchecks them with that one dictionary
// only. An empty lang attribute means "language unknown"; Firefox then uses
// all dictionaries listed in the preference spellchecker.dictionary.
//
// This script sets lang="" on a text field as soon as it gets the focus or
// is right-clicked. Nothing is stored or sent anywhere.

"use strict";

(() => {
  // Input types Firefox can spellcheck (single-line fields only with spellcheck="true")
  const TEXT_INPUT_TYPES = new Set(["text", "search"]);

  // Returns the element whose language Firefox uses for the field, or null
  function editableField(node) {
    if (!node || node.nodeType !== Node.ELEMENT_NODE) {
      return null;
    }
    if (node.localName === "textarea") {
      return node;
    }
    if (node.localName === "input") {
      return TEXT_INPUT_TYPES.has(node.type) ? node : null;
    }
    if (node.isContentEditable) {
      // Editing host: the outermost editable ancestor
      let host = node;
      while (host.parentElement && host.parentElement.isContentEditable) {
        host = host.parentElement;
      }
      return host;
    }
    return null;
  }

  function handleEvent(event) {
    // composedPath()[0] is the real target, also inside shadow DOM
    const path = event.composedPath();
    const field = editableField(path.length > 0 ? path[0] : event.target);
    if (field && field.getAttribute("lang") !== "") {
      field.setAttribute("lang", "");
    }
  }

  document.addEventListener("focusin", handleEvent, true);
  document.addEventListener("contextmenu", handleEvent, true);
})();
