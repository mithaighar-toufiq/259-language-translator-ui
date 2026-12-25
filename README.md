# 259 Language Translator UI - AI

A dictionary translator for common words and phrases between English,
Hindi, Urdu and Telugu, all in Roman script. It runs fully offline in
the browser with a vocabulary embedded in script.js.

## Honest label
This is a limited-vocabulary dictionary demo. It is not Google Translate,
not a cloud LLM, and it has no network access. It knows exactly the 145
words and phrases listed in the built-in vocabulary browser and nothing
else. Unknown words are marked as [unknown: word], never guessed.
Hindi, Urdu and Telugu are shown in Roman script only, not in their own
scripts. Word order and grammar are not rearranged, so anything beyond
the stored phrases reads word by word.

## Features
- Four languages, any direction: English, Hindi (Roman), Urdu (Roman),
  Telugu (Roman), with a swap button
- Phrase matching before word-by-word: longest known phrase wins, so
  "thank you very much" and "how are you" translate as one unit
- Coverage percent showing how much of the input was actually known
- Match breakdown chips showing every phrase, word and unknown
- Unknown words marked in the output and listed separately
- Example phrase chips, copy button with manual-copy fallback
- Favorites and history saved in localStorage, click to restore
- Searchable vocabulary browser showing the complete dictionary
- Validation: empty input and same-language pairs are rejected
- All user text is escaped before rendering

## How to run
Open index.html in any browser. No server, no network, no build step.
Works from file:// offline.

## How it works
The dictionary is a table of 145 rows. Each row holds the same word or
phrase in the four languages. To translate, the input is lowercased and
split into words. At each position the translator tries the longest
possible phrase first (up to 7 words), then shorter phrases, then a
single word. A match is replaced by the target-language cell from the
same row. Numbers pass through unchanged. Anything with no match is
marked unknown and counted against coverage:
coverage = known words / total words x 100.

Hindi and Urdu share much everyday spoken vocabulary, so many Hindi and
Urdu cells are identical on purpose. A few words are ambiguous: Hindi
and Urdu "kal" means both tomorrow and yesterday, and "woh" means both
he and she. The first dictionary row wins, so reverse translation picks
one meaning. This is stated openly rather than hidden.

## Honest limits
- Only 145 entries: greetings, common phrases, numbers, people, everyday
  nouns, basic verbs, adjectives and question words. Most real sentences
  will contain unknown words.
- Roman script only. No Devanagari, Urdu script or Telugu script.
- No grammar engine: no verb conjugation, gender, tense or word-order
  changes outside the stored phrases.
- Spelling must match the dictionary exactly (for example "paani", not
  "pani"). There is no fuzzy matching or spell correction.
- Roman spellings follow common everyday usage and can vary by region.

Built by MITHAIGHAR TOUFIQ
