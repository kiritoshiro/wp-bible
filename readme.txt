=== Bible ===
Contributors: bibleplugin
Tags: bible, verses, popup, lithuanian, references
Requires at least: 6.7
Tested up to: 7.2
Requires PHP: 8.4
Stable tag: 1.1.12
License: GPLv2 or later

Automatically detects Bible verse references on your WordPress site and shows a popup with the verse text.

== Description ==

Bible plugin scans your site content for Bible references and makes them interactive with popups.

= Supported reference formats =

* `Pr 11,22` — Book chapter,verse
* `Pr 25,7-8` — Verse range
* `2 Kar 23,35-24,7` — Cross-chapter verse range
* `1 Sam 14` — Whole chapter
* `1 Samuelio knygos 4-6 skyriuose` — Chapter range
* `(2 Kar 15:27-31; 16:5-9)` — Continuation (same book)
* `2 Kar 23:34; 2 Met 36:4` — Separate references
* `Mal 3,1-6; 3,13-4,3` — Continuation with cross-chapter range
* `Teisėjų 3,14` — Full Lithuanian names

To keep references in some part of a page as plain text, add the attribute `data-bible-skip` to an element around it, for example `<nav data-bible-skip>`. The page title (h1) is always left alone.

== Changelog ==

= 1.1.12 =
* A list of chapters is no longer read as a verse: "Danieliaus 2, 7 ir 8 skyrių" links chapters 2, 7 and 8 one by one (it showed Daniel 2:7), also "Danieliaus 2 ir 7 skyriai" and "2 Kor 8, 9 sk.".

= 1.1.11 =
* The page title (h1) and anything inside an element marked `data-bible-skip` stay plain text, for example navigation links named after a chapter ("Danieliaus 8. Dangaus Galybių Vadas").
* References keep the font of the text around them on the ALPS theme.
* PHP 8.4 is the minimum (1.1.10 needed 7.4), and WordPress 6.7, the first version that supports it.

= 1.1.10 =
* Security: an update is installed only when the downloaded bible.zip matches the SHA-256 digest that GitHub's release API reports for it. A release without a valid digest is no longer offered; before, the checksum was skipped when the digest was missing.

= 1.1.9 =
* Fixed: more ways of writing book names are recognised, found by scanning adventistai.lt: other spellings ("Ezekielio", "Joėlio", "Ezro", "Heb", "1 Metr"), numbered books without a space ("1Kor", "2Pt"; "1Jn" used to open John's Gospel), names with a type word in any case ("Izaijo pranašystė", "Pradžios knygoje", "Jokūbo laišku"), phrases ("Apreiškimas Jonui", "Jono pirmas laiškas", "Antras laiškas Timotiejui", "Laiške romiečiams", "Evangelijoje pagal Matą") and names broken by soft hyphens.
* Fixed: one-chapter books cited by verse, such as "Judo 14" or "3 Jn 2", showed "Eilutės nerastos".
* New default aliases are added once to existing sites after updating. Aliases you removed are not added back.

= 1.1.8 =
* Fixed: references to numbered books written with a normal or non-breaking space, such as "2 Sam 12,1-7", "1 Kar 22,4-8" or "1 Met 29,10", were not recognised. The book list separates the number with a hair space, and only some books had plain-space aliases. Book names now match with any kind of space between the number and the name.

= 1.1.7 =
* Updates: "Check again" on Dashboard → Updates now finds a new release straight away instead of reusing the cached GitHub answer.

= 1.1.6 =
* Smaller downloads: the plugin's script and stylesheets are minified in the release package (the verse popup script is about 3 KB compressed instead of 6 KB).

= 1.1.5 =
* Performance: the verse popup script loads with `defer` (still in the footer, after its settings), so it no longer holds up the page.

= 1.1.4 =
* Hardening: the admin screens and the public verse lookup unslash and sanitize the request values they read, and the export links and alias screen output are escaped.
* The GitHub updater token is optional; it only raises the API rate limit.
* Declare the WordPress 6.2 and PHP 7.4 minimums in the plugin header (the database queries use the %i placeholder).

= 1.1.3 =
* Security: sanitize verse HTML, enforce admin permissions and validate uploads/settings.
* Preserve Bible data on failed imports using InnoDB transactions.
* Bound public queries and harden GitHub update downloads.
* Preserve custom aliases on reactivation.

= 1.1.2 =
* Added updates from GitHub Releases. Private repositories require a read-only GitHub token in wp-config.php.

= 1.1.0 =
* Cross-chapter verse ranges (e.g. 2 Kar 23,35-24,7)
* Fixed semicolon handling: new book after ; recognized correctly
* Fixed continuation cross-chapter ranges (e.g. Mal 3,1-6; 3,13-4,3)
* Redesigned patterns page with book grouping and sorting
* Updated default module

= 1.0.0 =
* Initial release
