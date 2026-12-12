# Enemy release in freshwater fish

**GitHub Pages:** [Open the app](https://iqasimz.github.io/ecoaire-freshwater-evidence/)

Muhammad Qasim Hussain — EcoAIRE screening project (TIB, Ref. 44/2026).

This project compares how three freshwater studies tested the enemy release hypothesis. Read across a study to see what it measured, or down an outcome to see how the studies compare. Open a finding to go to its source. In Study details, read across a row to compare how the studies framed and tested the hypothesis.

## What the comparison shows

Finding fewer of the original parasite species, finding fewer parasites per fish, and finding a weaker link between parasites and poor fish condition are different results. A study can report one without reporting the others. The app keeps those outcomes separate and distinguishes a result with no clear difference from an outcome the study did not measure. None of the three studies shows that leaving parasites behind caused fish to establish or spread.

## Screenshots

**Study findings.** Compare parasite species, infection and abundance, and fish condition across the three studies. Pettersen’s expanded finding shows the parasite counts and a link to the original results table.

![Study findings table with Pettersen’s parasite-abundance result expanded and linked to its source](screenshots/study-findings-expanded.png)

**Compare study details.** Read across a row to compare each study’s hypothesis, how it was tested, its context, and what the evidence supports. The live table also has separate rows for evidence limits and Hi Knowledge workbook annotations.

![Study details table comparing the three studies side by side](screenshots/study-details-matrix.png)

## Methods and evidence

The [Hi Knowledge invasion biology network](https://v2020.hi-knowledge.org/invasion-biology/) and its [Enemy Release workbook](https://v2020.hi-knowledge.org/invasion-biology/excel/Hi-K_Enemy_release.xlsx) identify the hypothesis and the relevant tests. The original papers are the source for what each study did and found. [Methods](METHODS.md) explains the selection and comparison. [evidence.js](evidence.js) contains the extracted findings, source locators, and separate workbook annotations used by the app. No separate dataset is needed.

[How I chose the hypothesis and studies](SELECTION.md) records the candidates I considered and why I kept Enemy Release.

## Publications

- Sheath, D. J., Williams, C. F., Reading, A. J., & Britton, J. R. (2015). Parasites of non-native freshwater fishes introduced into England and Wales suggest enemy release and parasite acquisition. *Biological Invasions, 17*, 2235–2246. [Full text](https://eprints.bournemouth.ac.uk/22885/1/BIOL%20INV.10.1007_s10530-015-0857-8.pdf) · DOI: `10.1007/s10530-015-0857-8`.
- Pettersen, R. A., Østbye, K., Holmen, J., Vøllestad, L. A., & Mo, T. A. (2016). *Gyrodactylus* spp. diversity in native and introduced minnow (*Phoxinus phoxinus*) populations: no support for “the enemy release” hypothesis. *Parasites & Vectors, 9*, 51. [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4730603/) · DOI: `10.1186/s13071-016-1306-y`.
- Lacerda, A. C. F., Takemoto, R. M., Poulin, R., & Pavanelli, G. C. (2013). Parasites of the fish *Cichla piquiti* (Cichlidae) in native and invaded Brazilian basins: release not from the enemy, but from its effects. *Parasitology Research, 112*, 279–288. [Full text](https://www.otago.ac.nz/parasitegroup/PDF%20papers/Lacerdaetal2013-PRes.pdf) · DOI: `10.1007/s00436-012-3135-z`.

## Run locally

From the repository root, run `python3 -m http.server 8767 --bind 127.0.0.1` and open [localhost:8767](http://127.0.0.1:8767/). The app uses plain HTML, CSS, and JavaScript. No build step, account, API key, or external runtime service is needed.

## AI disclosure

ChatGPT Deep Research produced the initial literature shortlist. Grok in Cursor audited an earlier version of the interface. OpenAI Codex assisted with source checks, evidence summaries, app design and code, testing, and documentation. No AI service runs in the app. The [full AI disclosure, prompts, and usage log](ai_disclosure/) are in the `ai_disclosure/` folder.
