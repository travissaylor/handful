# Credits

## Word lists

The lists in `data/words` are built by `scripts/words/build_words.py` from these sources, then edited by hand.

| Source | Used for | Licence |
|---|---|---|
| [SCOWL](http://wordlist.aspell.net/) 2020.12.07, by Kevin Atkinson | Which words are common, and part of the accepted-guess lists | Permissive, copyright 2000–2020 Kevin Atkinson. The notice is below |
| [ENABLE](https://github.com/dolph/dictionary) (`enable1.txt`) | Accepted guesses | Public domain |
| [wordfreq](https://github.com/rspeer/wordfreq) 3, by Robyn Speer | How familiar a word is, which orders answers from gentle to hard | Code Apache 2.0, data CC BY-SA 4.0 |

The New York Times Wordle answer list was not used.

## Word pairs for Daisy Chain

The strong pairs in `data/daisy/strong.txt` were written and read by hand for this project. The weak pairs in `weak.txt` are built by `scripts/daisy/build_weak.py`, which looks up pairs of words from the strong list in these sources. `weak-extra.txt` holds more pairs added by hand.

| Source | Used for | Licence |
|---|---|---|
| [Wiktionary](https://en.wiktionary.org/) page titles | Which pairs are a known word or phrase | CC BY-SA 4.0 |
| [WordNet 3.1](https://wordnet.princeton.edu/), Princeton University | Two-word phrases | WordNet licence. The notice is below |
| [count_2w.txt](https://norvig.com/ngrams/), by Peter Norvig, from the Google Web Trillion Word Corpus | Pairs that turn up together often | MIT |
| SCOWL and ENABLE | Compounds written as one word | As above |
| wordfreq | How often each word turns up alone | As above |

Because it draws on Wiktionary, `data/daisy/weak.txt` is available under CC BY-SA 4.0.

WordNet notice: WordNet 3.1 Copyright 2011 by Princeton University. All rights reserved. This software and database is provided "as is" and Princeton University makes no representations or warranties, express or implied. Permission to use, copy, modify and distribute this software and database for any purpose and without fee or royalty is granted, provided that this notice appears on all copies.

SCOWL notice: Permission to use, copy, modify, distribute and sell these word lists, the associated scripts, the output created from the scripts, and its documentation for any purpose is hereby granted without fee, provided that the above copyright notice appears in all copies and that both that copyright notice and this permission notice appear in supporting documentation. Kevin Atkinson makes no representations about the suitability of this array for any purpose. It is provided "as is" without express or implied warranty.

## Typeface

[Bricolage Grotesque](https://github.com/ateliertriay/bricolage) by Mathieu Triay, SIL Open Font License 1.1, through [Fontsource](https://fontsource.org/fonts/bricolage-grotesque).

## Code

[Preact](https://preactjs.com/) (MIT) is the only library in the built site. [Vite](https://vite.dev/), [Vitest](https://vitest.dev/), [Playwright](https://playwright.dev/), [tsx](https://tsx.is/) and TypeScript are used to build and test it.
