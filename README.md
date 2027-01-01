# Free GRE Practice

Free, offline practice apps for the **GRE General Test** and the **GRE Physics Subject Test**, with full solutions, easy-English explanations and Bangla meanings (বাংলা অর্থ).

**Website:** https://debapriyoguha.github.io/gre/

| App | Use online | Download |
|---|---|---|
| General GRE (Verbal, Quant, Writing) | [gre/general](https://debapriyoguha.github.io/gre/general/) | [general-gre-practice.zip](https://github.com/DebaPriyoGuha/gre/releases/latest/download/general-gre-practice.zip) |
| Physics GRE (20 model tests, 1436 questions) | [gre/physics](https://debapriyoguha.github.io/gre/physics/) | [physics-gre-practice.zip](https://github.com/DebaPriyoGuha/gre/releases/latest/download/physics-gre-practice.zip) |

Unzip and open `index.html` in Chrome or Edge (Windows: double-click the Open file). Works offline; progress saves in your browser. The apps tell you when a newer version is available.

## What is inside

| General GRE | Physics GRE |
|---|---|
| 100 Verbal + 100 Quant questions, 5 Issue essays | 20 fixed model tests, 1436 questions across 9 official topics |
| Adaptive timed test (12 + 15 questions), Mark, Review, calculator | Full 70-question, 120-minute test; 20-question topic quizzes |
| Word meanings and pronunciation for every option | Solutions, tips and Bangla meanings |

## Repository layout

| Folder | Content |
|---|---|
| `/` | Website (landing page, rules, scores, FAQ) |
| `general/`, `physics/` | The two apps (what the ZIP downloads contain) |
| `src/general/`, `src/physics/` | Question sources, build and test scripts: `python3 build*.py`, then `node test_*.js` |

## Notes

All questions are original practice material, not official ETS questions. Not affiliated with or endorsed by ETS. GRE® is a registered trademark of ETS.

## License

[MIT](LICENSE)
