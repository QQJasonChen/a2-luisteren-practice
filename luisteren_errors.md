# SRT Errors & Issues - A2 Luisteren Exam Part 1

## File-level Issues

1. **No punctuation throughout** - The entire SRT lacks periods, commas, question marks, and other punctuation. All text runs together as continuous speech.
2. **No capitalization** (except some proper nouns and sentence starts inconsistently)
3. **SRT file ends abruptly** - The last subtitle (171) cuts off mid-question for Scenario 10. The final question "waarmee eindigt de Koningsdag" has no answer options visible.

## Specific Word/Transcription Errors

### Scenario 1 (Steven & Jari)
- Line 23: `"hoang"` → should be `"Hoe lang"` (run-together)
- Line 23: `"yari"` → should be `"Jari"` (lowercase + wrong first letter)
- Line 27: `"J"` → should be `"Jari"` (truncated name)
- Line 51: `"Jar"` → should be `"Jari"` (truncated name)

### Scenario 2 (Hassan - noten bedrijf)
- Line 75: `"ziet"` → should be `"ziet"` (actually correct informal, but standard is `"ziet"`)
- Line 91: `"VI mensen"` → should be `"vijf mensen"` (auto-caption error, "vijf" misread as "VI")
- Line 95: `"daar groeiende nootjes"` → should be `"daar groeien de nootjes"` (words run together)
- Line 103: `"ziet"` → should be `"ziet"` (same as above)

### Scenario 3 (Julio - cursus)
- Line 139: `"1:0"` → should be `"1 uur"` (time format error)
- Line 143: `"geen de cursus is vol"` → These are two separate answer options: `"geen"` and `"de cursus is vol"` but they run together. In context, the options are: 1 / 2 / 3 / geen, de cursus is vol
- Line 155: `"1:0"` → should be `"1 uur"` again

### Scenario 4 (Amina - straat afgesloten)
- Line 199: `"blijft li"` → should be `"blijft dicht"` (word "dicht" misheard as "li")
- Timing overlap between subtitles 43-44 (lines 170-175)

### Scenario 5 (Fara - ziekenhuis)
- Line 231: `"trm"` → should be `"tram"` (missing letter)
- Line 267: `"trm"` → should be `"tram"` (same error repeated)
- Line 279: `"stroomt"` → should be `"overstroomd"` (word cut off, missing prefix "over-")
- Line 299: Correctly transcribed as `"tram"` in the 3rd repetition
- Line 299: `"savina"` appears suddenly - this is the name of a character in the 3rd question variant, introduced without context

### Scenario 6 (Hamza - snackbar bestelling)
- Line 327: `"gertse"` → should be `"Gerritsen"` (surname mangled by auto-caption)
- Line 331: `"Voice maail"` → should be `"voicemail"` (split into two words)
- Line 354-355: The answer option `"zes dozen grijze blikjes"` is a distractor - Gerrit ordered 10 dozen, not 6

### Scenario 7 (Melvin & Enrico - docent)
- Line 399: `"Ven"` → should be `"vinden"` (truncated word)
- Line 419: `"mede cursist"` → should be `"medecursist"` (split into two words)

### Scenario 8 (Sonja - Zinep voicemail)
- Line 459: `"sinep"` → should be `"Zinep"` (wrong first letter, lowercase)
- Line 467: `"moerat"` → should be `"Moerat"` (should be capitalized, it's a proper name)
- Line 471: `"zien"` → should be `"zien"` (correct but context suggests `"zien"`)
- Line 475: `"zineb"` → inconsistent capitalization (sometimes Zinep, sometimes zinep/sinep)
- Line 483: `"sinep"` → should be `"Zinep"` again

### Scenario 9 (Paula - verhalen schrijven)
- Line 527: `"Hall"` → should be `"Hallo"` (truncated)
- Line 582-583: `"later me"` → should be `"later meer"` (missing 'er')

### Scenario 10 (Mila & Carla - Koningsdag)
- Line 591: `"onbijt"` → should be `"ontbijt"` (missing 't')
- Line 595: `"8:0"` → should be `"8:30"` or `"8 uur"` (ambiguous timestamp)
- Line 627: `"onbijt"` → should be `"ontbijt"` again
- Line 654-655: `"8:0"` → should be `"8:30"` (repeated error)
- Line 607, 639, 675: `"doet"` → should be `"doet"` (correct, but informal - standard would also accept this)

## Timing/Overlap Issues

Multiple subtitles have overlapping timestamps, which is typical for auto-generated SRT files:
- Subtitles 5-6 (lines 17-22): overlap at ~01:10
- Subtitles 43-44 (lines 170-175): overlap
- Subtitles 53-54 (lines 210-215): overlap
- Subtitles 62-63 (lines 249-252): overlap
- Subtitles 74-75 (lines 294-299): overlap
- Subtitles 88-89 (lines 350-355): overlap
- Subtitles 111-112 (lines 442-447): overlap
- Subtitles 116-117 (lines 462-467): overlap
- Subtitles 118-119 (lines 470-475): overlap
- Subtitles 128-129 (lines 510-515): overlap
- Subtitles 142-143 (lines 566-571): overlap
- Subtitles 145-146 (lines 578-583): overlap

## Structure Notes

- Each scenario is repeated 3 times with a different question each time
- The video structure is: intro text → dialogue → question + answer options (correct answer highlighted)
- Scenario 2 appears to only have 2 unique questions across 3 repetitions (or the 3rd question is for a different scenario aspect not clearly separated)
- Scenario 5 introduces "Savina" in the 3rd repetition question, changing the framing from "Fara" to someone at the train station
