# Siddur, Nusach Sefard

A personal prayer book for the phone. It works offline once opened, and lays itself out for a folding screen.

- `index.html` is the reader, `day.js` works out the Hebrew date, the day's additions and the zmanim, and `data/` holds the text.
- After changing any file, raise `VERSION` in `sw.js` so phones fetch the new copy.

## Sources and license

Text: Siddur Sefard from Torat Emet (public domain) and the Metsudah siddur, 1981 (CC BY), through [Sefaria](https://www.sefaria.org). Cantillation marks were removed and some lines joined.
Tehillim (`data/tehillim.json`): Miqra according to the Masorah, CC BY-SA 4.0, through Sefaria; shown as read (qere), without cantillation, meteg or paragraph marks. That file stays under CC BY-SA 4.0.
The markings for which day each passage is said are adapted from [Amud](https://github.com/Nt-f/amud), GPL-3.0. This project is therefore under GPL-3.0 as well; see `LICENSE`.
Fonts: Noto Serif Hebrew and Noto Sans Hebrew, SIL Open Font License 1.1.
Siddur Stam, adapted from [Sofer](https://soferbooks.com) Stam Ashkenaz, letters copyright 2008-2010 Yoram Gnat, marks from Taamey D by Ben Denckla and Sofer; GPL-2.0 with the font exception (`fonts/stam-license/`). Changes and the script that makes them: `fonts/make-siddur-stam.py`. Hadassah, Culmus letters improved by [Sofer](https://soferbooks.com), GPL-2.0 with the font exception (`fonts/hadassah-license/`). Hadassah is converted to woff2 without its trop marks; originals in the [Open Siddur font pack](https://github.com/aharonium/fonts).
`menorah.js` draws Tehillim 67 as a menorah: an original drawing of the traditional form. Devarim 4:10 in the six remembrances is completed from the Westminster Leningrad Codex, Open Scriptures (public domain).
