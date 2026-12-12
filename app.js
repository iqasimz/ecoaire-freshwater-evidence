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

  function studyDetailsTable() {
    const rows = [
      ["Hypothesis", "hypothesis"],
      ["Operationalization", "method"],
      ["Context", "context"],
      ["Evidence", "evidenceTakeaway"],
      ["Evidence limits", "evidenceLimit"],
      ["Workbook annotation", "workbook"]
    ];

    const table = element("table", "", "evidence-table study-details-table");
    table.setAttribute("aria-labelledby", "study-title");
    const head = element("thead");
    const headings = element("tr");
    headings.append(tableHeader("Field", "col"));
    for (const study of studies) {
      const heading = tableHeader(study.name, "col");
      heading.append(element("span", study.caption, "study-location"));
      headings.append(heading);
    }
    head.append(headings);

    const body = element("tbody");
    for (const [label, key] of rows) {
      const row = element("tr");
      row.append(tableHeader(label, "row"));
      for (const study of studies) {
        const cell = element("td");
        const value = study[key];
        if (Array.isArray(value)) cell.append(...value.map(note => element("p", note)));
        else cell.textContent = value;
        row.append(cell);
      }
      body.append(row);
    }

    table.append(head, body);
    return table;
  }

  const wideTable = comparisonTable(outcomes, "Findings by study and outcome", false);
  const outcomeTables = outcomes.map(outcome => comparisonTable([outcome], outcome.label, true));
  document.getElementById("comparison-wide").append(wideTable);
  document.getElementById("comparison-narrow").append(...outcomeTables);
  document.getElementById("study-notes").append(studyDetailsTable());
  document.getElementById("comparison-fallback").hidden = true;
})();
