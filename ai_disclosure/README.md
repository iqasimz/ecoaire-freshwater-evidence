# AI disclosure

I used Deep Research in the ChatGPT app to find and shortlist candidate studies. That first report was a starting point for checking the sources. I used Grok in Cursor to audit an earlier version of the interface. OpenAI Codex helped check the original Hi Knowledge network and workbook, cross-check findings and source locators against the papers, draft the evidence summaries, build and test the website, and prepare the documentation. The publications support the findings shown in the app. The workbook assessments are shown separately. No AI service runs in the app.

## Usage log

| Stage | What AI did | How the output was used |
|---|---|---|
| Literature discovery | Deep Research in the ChatGPT app suggested and ranked candidate study sets. | The first report was used as a shortlist. Claims were checked against the papers, and the original Enemy Release workbook was located separately. |
| Source checks | Codex helped match papers to workbook rows, verify page and table locators, check the Sheath denominator, and flag inconsistent reporting in Pettersen. | The app uses published findings with source links. It does not interpret the workbook assessments as findings or silently correct disputed numbers. |
| Selection and presentation | Codex helped compare alternative hypotheses, write evidence summaries, and design the comparison. Grok in Cursor audited an earlier version of the interface. | I chose to keep Enemy Release and asked for the comparison table to be the focus of the page. |
| Implementation and release preparation | Codex wrote and revised the HTML, CSS, JavaScript and evidence data, helped check the app and public source links, and drafted the README and methods. | Local checks covered the two table layouts, source links, and separation of findings from workbook annotations. These checks do not constitute expert ecological review. |

## Prompts

- [Literature discovery prompt](prompts/01_literature_discovery.md) — used for ChatGPT Deep Research.
- [Source-check prompt](prompts/02_source_audit.md) — saved verification template; the log records the checks performed, not a separate external run.

This folder records AI use relevant to the project. It includes the prompts and a stage-by-stage log, not raw private chat transcripts.
