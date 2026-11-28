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
// Firefox picks the dictionaries when a field gets the focus, so lang=""
// has to be set before that:
// - on every text field as soon as it appears in the page,
// - again if the page sets lang on a field later,
// - on pointerdown, focusin and contextmenu as a fallback, e.g. for fields
//   in shadow DOM, which the observer does not see.
// Nothing is stored or sent anywhere.

"use strict";

(() => {
  // Input types Firefox can spellcheck (single-line fields only with spellcheck="true")
  const TEXT_INPUT_TYPES = new Set(["text", "search"]);
  const FIELD_SELECTOR = "textarea, input, [contenteditable]";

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

  function clearLang(node) {
    const field = editableField(node);
    if (field && field.getAttribute("lang") !== "") {
      field.setAttribute("lang", "");
    }
  }

  // Clears lang on a node and all text fields inside it
  function clearLangIn(node) {
    if (node.nodeType !== Node.ELEMENT_NODE) {
      return;
    }
    if (node.matches(FIELD_SELECTOR)) {
      clearLang(node);
    }
    node.querySelectorAll(FIELD_SELECTOR).forEach(clearLang);
  }

  function handleEvent(event) {
    // composedPath()[0] is the real target, also inside shadow DOM
    const path = event.composedPath();
    clearLang(path.length > 0 ? path[0] : event.target);
  }

  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "childList") {
        record.addedNodes.forEach(clearLangIn);
      } else {
        // lang or contenteditable changed on an element
        clearLangIn(record.target);
      }
    }
  });
  observer.observe(document, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["lang", "contenteditable", "type"],
  });

  // Fields that already exist (the script may start after parts of the page)
  if (document.documentElement) {
    clearLangIn(document.documentElement);
  }

  document.addEventListener("pointerdown", handleEvent, true);
  document.addEventListener("focusin", handleEvent, true);
  document.addEventListener("contextmenu", handleEvent, true);
})();
