(() => {
  "use strict";

  if (!globalThis.FRESHWATER_EVIDENCE) return;
  const { outcomes, studies } = globalThis.FRESHWATER_EVIDENCE;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function tableHeader(text, scope, visuallyHidden = false) {
    const header = element("th");
    header.scope = scope;
    if (visuallyHidden) header.append(element("span", text, "sr-only"));
    else header.textContent = text;
    return header;
  }

  function studyHeader(study, includeContext) {
    const header = tableHeader(study.name, "row");
    if (includeContext) header.append(element("span", study.place, "study-location"));
    return header;
  }

  function findingCell(study, outcome) {
    const cell = element("td");
    for (const { label, kind, text, source } of study.results[outcome.id]) {
      const details = element("details", "", "finding");
      details.dataset.kind = kind;
      const [locator, url] = source;
      const citation = element("a", locator, "finding-source");
      citation.href = url;
      citation.setAttribute("aria-label", `${locator}, ${study.name}`);
      const body = element("div", "", "finding-body");
      body.append(element("p", text), citation);
      details.append(element("summary", label), body);
      cell.append(details);
    }
    return cell;
  }

  function comparisonTable(columns, caption, stacked) {
    const table = element("table", "", "evidence-table");
    if (stacked) table.classList.add("outcome-table");
    table.append(element("caption", caption, stacked ? "" : "sr-only"));
    const head = element("thead");
    const headings = element("tr");
    headings.append(tableHeader("Study", "col", stacked));
    for (const column of columns) {
      headings.append(tableHeader(stacked ? "Finding" : column.label, "col", stacked));
    }
    head.append(headings);

    const body = element("tbody");
    for (const study of studies) {
      const row = element("tr");
      row.append(studyHeader(study, !stacked));
      for (const column of columns) row.append(findingCell(study, column));
      body.append(row);
    }

    table.append(head, body);
    return table;
  }

  function studyDetails(study) {
    const details = element("details", "", "study-record");
    const fields = element("dl");
    const rows = [
      ["Hypothesis", study.hypothesis],
      ["Operationalization", study.method],
      ["Context", study.context],
      ["Evidence", study.evidenceTakeaway],
      ["Evidence limits", study.evidenceLimit]
    ];

    for (const [label, value] of rows) {
      fields.append(element("dt", label), element("dd", value));
    }

    const workbook = element("dd");
    for (const note of study.workbook) workbook.append(element("p", note));
    fields.append(element("dt", "Workbook annotation"), workbook);
    const summary = element("summary", study.name);
    summary.append(element("span", study.caption, "record-caption"));
    details.append(summary, fields);
    return details;
  }

  const wideTable = comparisonTable(outcomes, "Findings by study and outcome", false);
  const outcomeTables = outcomes.map(outcome => comparisonTable([outcome], outcome.label, true));
  document.getElementById("comparison-wide").append(wideTable);
  document.getElementById("comparison-narrow").append(...outcomeTables);
  document.getElementById("study-notes").append(...studies.map(studyDetails));
  document.getElementById("comparison-fallback").hidden = true;
})();
