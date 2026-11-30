# Survey project page

The GitHub Pages entry point is `index.html` at the repository root. Configure
Pages to publish from `main`, directory `/`. No build or package install is
needed. Serve the repository root over HTTP for local preview:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

The catalog reads `resources/recent_papers.json` directly. Keep that file as the
single source of truth and update the visible snapshot date when refreshing it.

The two linked vector figures are `figure/Cons.pdf` and `figure/Eval.pdf` from
the supplied revised manuscript; the PNG previews remove only surrounding
blank margins. The hero is generated editorial artwork (three glass slices
holding a continuous copper ribbon), not a result or a figure from the paper.
The private manuscript bundle and supplementary files are not published here.
The page identifies the revised survey's author list separately from the
earlier public preprint; the citation follows `resources/survey_preprint.bib`.
