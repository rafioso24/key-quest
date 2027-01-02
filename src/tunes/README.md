# Sheet music for every song

One file per song. `node src/check-songs.js` compares each song in `docs/js/songs.js` with its file here: pitch and timing of every note, the time signature, where the bars start, and the speed (within 20%). `npm test` runs the same check, so a song with a wrong note, or with no sheet music, fails.

## For a new or changed song

1. Find a printed or published source: a score, MIDI or ABC file. Do not write the sheet from memory, and do not copy it from `songs.js`.
2. Save it here as `name.abc`, in any key (the check finds the shift). Write the source's notes as they are. Do not change them to fit the game. Keep notes that repeat as separate notes: "She'll be coming" once lost some that way.
3. Run `node src/check-songs.js name`. Fix the song in `songs.js`, not the sheet.
4. A difference may stay only with a reason, in an `%%allow` line.

## Sheets that may not be posted again

This repository is public, and some sites (flutetunes.com) let people read their files but not pass them on. Those sheets stay out of it, in `/mnt/project-files/song-sheets/` (or the folder in `SONG_SHEETS`). `checked.json` here keeps a mark for each of those songs. When its notes, beat or speed change, the check fails until the song is compared with its sheet again: `node src/check-songs.js --mark` writes new marks, only for songs that match.

## Extra lines in each file

- `S:` where the notes come from (required)
- `M:` the time signature, `Q:` the speed, such as `Q:1/4=100` or `Q:1/4=42-60` (both required; add an `N:` line if the speed has another source)
- `%%nospeed reason` instead of `Q:` when no published speed was found. The check lists it as NOT CHECKED
- `%%song Cielito lindo` the song's exact name in `songs.js` (required)
- `%%step 1/8` the length of one step of the game's tune, as part of a whole note (required)
- `%song: name` is the same with a step of 1/8. `%song name | by | ms | bar | steps per eighth | chord length | band` is the form `abc.py` reads, and its repeats are played out
- `%%play 1-8 1-7 9` which bars the game plays, in order. Bars count from 1, and a short first bar counts too. Without it: all bars once. Repeat signs are ignored
- `%%round reason` lets notes be up to half a step off, for tunes too fine for the game's steps
- `%%allow bar 4: reason` bars of the game's song that may differ, and why (`bar 0` is the speed and beat)

`.` in `songs.js` is a held note, not a new one: a tied note over a bar line is `G5/6 | ./4`, never `G5/6 | G5/4`. In `songs.js`, a bar that divides by 3 is played as a waltz or 6/8, so a 4/4 song must not have one.
