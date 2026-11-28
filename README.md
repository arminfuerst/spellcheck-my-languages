# Spellcheck My Languages
Firefox extension to spellcheck text fields with your default dictionaries instead of only the language a website declares

## Why
Websites declare a language, usually `<html lang="en">`. Text fields inherit it, and Firefox then spellchecks them with that one dictionary only, even if you have set several default dictionaries. There is no Firefox setting to ignore the website's language.

When you click into a text field, this extension sets `lang=""` on it ("language unknown"). Firefox then uses all dictionaries listed in `spellchecker.dictionary`. The extension stores nothing and sends nothing.

## Setup
Extensions cannot change `spellchecker.dictionary`, so it is set once by hand:

1. Open `about:config` and confirm the warning.
2. Search for `spellchecker.dictionary`.
3. Enter the language codes separated by commas without spaces, for example `de-AT,en-US`.
4. Right-click into a text field and open "Languages": all default dictionaries should be ticked.

The options page of the extension shows these steps in English or German, following the language of Firefox.

## Installing
#### Firefox
TODO: link to addons.mozilla.org

#### Chrome
**Chrome is not supported.**

## Building
Every push and pull request runs `web-ext lint` and `web-ext build` in GitHub Actions. The unsigned XPI is attached to the run as an artifact; load it for testing via `about:debugging#/runtime/this-firefox` → "Load Temporary Add-on…".

## License
Copyright (C) 2026 Armin Fürst

This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version. See [LICENSE](LICENSE).
