const SAMPLE_ROWS = [
  {
    order_id: "ORD-001",
    customer_id: "C-101",
    region: "North",
    product_line: "Analytics Suite",
    customer_type: "Corporate",
    unit_price: 220,
    units: 45,
    total_sales: 9900,
    profit: 3100,
    work_year: 2021,
    salary_in_usd: 125000,
    experience_level: "SE",
    remote_ratio: 100,
    company_location: "US",
  },
  {
    order_id: "ORD-002",
    customer_id: "C-145",
    region: "South",
    product_line: "Automation Hub",
    customer_type: "Consumer",
    unit_price: 150,
    units: 60,
    total_sales: 9000,
    profit: 2500,
    work_year: 2021,
    salary_in_usd: 95000,
    experience_level: "MI",
    remote_ratio: 60,
    company_location: "IN",
  },
  {
    order_id: "ORD-003",
    customer_id: "C-162",
    region: "West",
    product_line: "Cloud Fabric",
    customer_type: "Corporate",
    unit_price: 310,
    units: 25,
    total_sales: 7750,
    profit: 1800,
    work_year: 2022,
    salary_in_usd: 145000,
    experience_level: "EX",
    remote_ratio: 20,
    company_location: "DE",
  },
  {
    order_id: "ORD-004",
    customer_id: "C-188",
    region: "East",
    product_line: "Automation Hub",
    customer_type: "Corporate",
    unit_price: 170,
    units: 48,
    total_sales: 8160,
    profit: 2100,
    work_year: 2022,
    salary_in_usd: 112000,
    experience_level: "SE",
    remote_ratio: 80,
    company_location: "US",
  },
  {
    order_id: "ORD-005",
    customer_id: "C-204",
    region: "North",
    product_line: "Data Fabric",
    customer_type: "Consumer",
    unit_price: 120,
    units: 70,
    total_sales: 8400,
    profit: 1900,
    work_year: 2023,
    salary_in_usd: 98000,
    experience_level: "MI",
    remote_ratio: 100,
    company_location: "CA",
  },
  {
    order_id: "ORD-006",
    customer_id: "C-221",
    region: "South",
    product_line: "Analytics Suite",
    customer_type: "Corporate",
    unit_price: 260,
    units: 32,
    total_sales: 8320,
    profit: 2400,
    work_year: 2023,
    salary_in_usd: 152000,
    experience_level: "EX",
    remote_ratio: 40,
    company_location: "US",
  },
  {
    order_id: "ORD-007",
    customer_id: "C-230",
    region: "West",
    product_line: "Cloud Fabric",
    customer_type: "Consumer",
    unit_price: 190,
    units: 55,
    total_sales: 10450,
    profit: 2600,
    work_year: 2024,
    salary_in_usd: 118000,
    experience_level: "SE",
    remote_ratio: 70,
    company_location: "UK",
  },
  {
    order_id: "ORD-008",
    customer_id: "C-245",
    region: "East",
    product_line: "Automation Hub",
    customer_type: "Corporate",
    unit_price: 210,
    units: 38,
    total_sales: 7980,
    profit: 2050,
    work_year: 2024,
    salary_in_usd: 103000,
    experience_level: "MI",
    remote_ratio: 50,
    company_location: "SG",
  },
  {
    order_id: "ORD-009",
    customer_id: "C-252",
    region: "North",
    product_line: "Data Fabric",
    customer_type: "Corporate",
    unit_price: 240,
    units: 28,
    total_sales: 6720,
    profit: 1700,
    work_year: 2024,
    salary_in_usd: 88000,
    experience_level: "EN",
    remote_ratio: 30,
    company_location: "IN",
  },
  {
    order_id: "ORD-010",
    customer_id: "C-266",
    region: "South",
    product_line: "Analytics Suite",
    customer_type: "Consumer",
    unit_price: 200,
    units: 42,
    total_sales: 8400,
    profit: 2300,
    work_year: 2024,
    salary_in_usd: 134000,
    experience_level: "SE",
    remote_ratio: 90,
    company_location: "US",
  },
];

const refs = {
  fileInput: document.getElementById("file-input"),
  pageSections: Array.from(document.querySelectorAll(".page-section")),
  tabButtons: Array.from(document.querySelectorAll(".tab-button")),
  rowsCount: document.getElementById("rows-count"),
  columnsCount: document.getElementById("columns-count"),
  emptyCount: document.getElementById("empty-count"),
  numericSummary: document.getElementById("numeric-summary"),
  categoricalSummary: document.getElementById("categorical-summary"),
  tableHead: document.getElementById("table-head"),
  tableBody: document.getElementById("table-body"),
  previewMeta: document.getElementById("preview-meta"),
  filterPanels: Array.from(document.querySelectorAll("[data-filter-panel]")),
  chartCanvases: {
    bar: document.getElementById("chart-bar"),
    pie: document.getElementById("chart-pie"),
    line: document.getElementById("chart-line"),
    scatter: document.getElementById("chart-scatter"),
    clustered: document.getElementById("chart-clustered"),
    ribbon: document.getElementById("chart-ribbon"),
    stacked: document.getElementById("chart-stacked"),
    histogram: document.getElementById("chart-histogram"),
    waterfall: document.getElementById("chart-waterfall"),
    gauge: document.getElementById("chart-gauge"),
    galleryDonut: document.getElementById("gallery-donut"),
  },
  chartNotes: {
    bar: document.getElementById("note-bar"),
    pie: document.getElementById("note-pie"),
    line: document.getElementById("note-line"),
    scatter: document.getElementById("note-scatter"),
    clustered: document.getElementById("note-clustered"),
    ribbon: document.getElementById("note-ribbon"),
    stacked: document.getElementById("note-stacked"),
    histogram: document.getElementById("note-histogram"),
    waterfall: document.getElementById("note-waterfall"),
    gauge: document.getElementById("note-gauge"),
    galleryDonut: document.getElementById("note-gallery-donut"),
  },
  hubCanvases: {
    forecast: document.getElementById("hub-forecast"),
    whatIf: document.getElementById("hub-whatif"),
    cluster: document.getElementById("hub-cluster"),
  },
  hubNotes: {
    forecast: document.getElementById("hub-forecast-note"),
    whatIf: document.getElementById("hub-whatif-note"),
    cluster: document.getElementById("hub-cluster-note"),
    heatmap: document.getElementById("heatmap-note"),
  },
  heatmapGrid: document.getElementById("heatmap-grid"),
  chatWindow: document.getElementById("chat-window"),
  chatForm: document.getElementById("chat-form"),
  chatInput: document.getElementById("chat-input"),
  whatIfSlider: document.getElementById("what-if-slider"),
  whatIfLabel: document.getElementById("what-if-label"),
  summaryInsights: document.getElementById("summary-insights"),
  summaryRecommendations: document.getElementById("summary-recommendations"),
  summaryRisks: document.getElementById("summary-risks"),
  summaryNarrative: document.getElementById("summary-narrative"),
  kpiTotalSales: document.getElementById("kpi-total-sales"),
  kpiAvgProfit: document.getElementById("kpi-avg-profit"),
  kpiTopRegion: document.getElementById("kpi-top-region"),
  galleryKpiTotal: document.getElementById("gallery-kpi-total"),
  galleryKpiProfit: document.getElementById("gallery-kpi-profit"),
  galleryKpiOrders: document.getElementById("gallery-kpi-orders"),
};

const chartKeys = Object.keys(refs.chartCanvases);
const hubChartKeys = Object.keys(refs.hubCanvases);

const state = {
  dataset: [],
  columnTypes: { numeric: [], categorical: [] },
  filters: {},
  charts: {},
  hubCharts: {},
  currentRows: [],
  whatIfAdjustment: 0,
};

document.getElementById("year").textContent = new Date().getFullYear();

refs.fileInput.addEventListener("change", handleFileUpload);
refs.tabButtons.forEach((button) =>
  button.addEventListener("click", () => activateTab(button.dataset.target))
);
refs.chatForm?.addEventListener("submit", handleChatSubmit);
refs.whatIfSlider?.addEventListener("input", handleWhatIfChange);

resetDashboard(true);

function activateTab(targetId) {
  refs.tabButtons.forEach((button) =>
    button.classList.toggle("active", button.dataset.target === targetId)
  );
  refs.pageSections.forEach((section) =>
    section.classList.toggle("active", section.id === targetId)
  );
}

function handleFileUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  resetDashboard(false);
  parseFile(file);
}

function resetDashboard(loadSample = false) {
  refs.tableHead.innerHTML = "";
  refs.tableBody.innerHTML = "";
  refs.previewMeta.textContent = "Upload a CSV or XLSX file to get started.";
  refs.filterPanels.forEach((panel) => {
    panel.innerHTML = '<p class="filters-help">Upload data to auto-generate dropdown slicers.</p>';
  });

  refs.rowsCount.textContent = "—";
  refs.columnsCount.textContent = "—";
  refs.emptyCount.textContent = "—";
  refs.numericSummary.textContent = "Waiting for numeric stats.";
  refs.categoricalSummary.textContent = "Waiting for categorical stats.";

  state.dataset = [];
  state.columnTypes = { numeric: [], categorical: [] };
  state.filters = {};
  state.currentRows = [];
  state.whatIfAdjustment = 0;
  refs.whatIfSlider.value = "0";
  refs.whatIfLabel.textContent = "+0%";

  chartKeys.forEach((key) => {
    destroyChart(key);
    setNote(key, "Awaiting data.");
  });
  hubChartKeys.forEach((key) => {
    destroyHubChart(key);
    setHubNote(key, "Awaiting data.");
  });
  if (refs.heatmapGrid) refs.heatmapGrid.innerHTML = "";
  refs.summaryInsights.innerHTML = "<li>Upload data to generate insights.</li>";
  refs.summaryRecommendations.innerHTML = "<li>Awaiting dataset.</li>";
  refs.summaryRisks.innerHTML = "<li>Awaiting dataset.</li>";
  refs.summaryNarrative.textContent = "Upload data to generate a concise executive narrative.";
  refs.chatWindow.innerHTML =
    '<div class="chat-message system">Upload data, then ask questions such as “Explain salary increase in 2023”.</div>';

  if (loadSample) {
    loadSampleData();
  }
}

function loadSampleData() {
  state.dataset = SAMPLE_ROWS;
  state.columnTypes = detectColumnTypes(SAMPLE_ROWS, Object.keys(SAMPLE_ROWS[0]));
  buildFilterPanel(SAMPLE_ROWS);
  refreshAll();
}

function parseFile(file) {
  const extension = file.name.toLowerCase().split(".").pop();

  if (extension === "csv") {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => handleParsedData(results.data),
      error: () => handleError("Could not read CSV file."),
    });
    return;
  }

  if (extension === "xlsx") {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const workbook = XLSX.read(event.target.result, { type: "array" });
        const firstSheet = workbook.SheetNames[0];
        const sheet = workbook.Sheets[firstSheet];
        const json = XLSX.utils.sheet_to_json(sheet, { defval: "" });
        handleParsedData(json);
      } catch (error) {
        handleError("Could not parse Excel file.");
      }
    };
    reader.readAsArrayBuffer(file);
    return;
  }

  handleError("Unsupported file type. Please use CSV or XLSX.");
}

function sanitizeRows(rows) {
  if (!Array.isArray(rows)) return [];
  return rows
    .map((row) => {
      if (!row || typeof row !== "object") return null;
      const cleaned = {};
      let hasValue = false;
      Object.entries(row).forEach(([key, value]) => {
        const trimmed = typeof value === "string" ? value.trim() : value;
        if (trimmed !== "" && trimmed !== null && trimmed !== undefined) {
          hasValue = true;
        }
        cleaned[key] = trimmed;
      });
      return hasValue ? cleaned : null;
    })
    .filter(Boolean);
}

function handleParsedData(rows) {
  const sanitized = sanitizeRows(rows);
  if (!sanitized.length) {
    handleError("No usable rows detected in this file.");
    return;
  }

  state.dataset = sanitized;
  state.columnTypes = detectColumnTypes(sanitized, Object.keys(sanitized[0]));
  buildFilterPanel(sanitized);
  refreshAll();
}

function handleError(message) {
  resetDashboard();
  refs.previewMeta.textContent = message;
}

function buildFilterPanel(rows) {
  const columns = Object.keys(rows[0] ?? {});
  const filterable = columns.filter((column) => {
    const uniques = getUniqueValues(rows, column);
    return uniques.length > 0 && uniques.length <= 60;
  });

  if (!filterable.length) {
    refs.filterPanels.forEach((panel) => {
      panel.innerHTML = '<p class="filters-help">No suitable columns for dropdown slicers.</p>';
    });
    return;
  }

  refs.filterPanels.forEach((panel) => {
    panel.innerHTML = "";
    filterable.forEach((column) => {
      panel.appendChild(createFilterCard(column, rows));
    });
  });
  syncFilterSelections();
}

function createFilterCard(column, rows) {
  const card = document.createElement("div");
  card.className = "filter-card";

  const label = document.createElement("label");
  label.textContent = column;

  const wrapper = document.createElement("div");
  wrapper.className = "dropdown-filter";

  const search = document.createElement("input");
  search.type = "search";
  search.placeholder = "Search values…";

  const select = document.createElement("select");
  select.dataset.column = column;
  select.dataset.filterSelect = column;
  select.innerHTML = `<option value="__all">All ${column}</option>`;

  getUniqueValues(rows, column).forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });

  search.addEventListener("input", () => {
    const query = search.value.toLowerCase();
    Array.from(select.options).forEach((option) => {
      if (option.value === "__all") {
        option.hidden = false;
        return;
      }
      option.hidden = !option.textContent.toLowerCase().includes(query);
    });
  });

  select.addEventListener("change", () => {
    const value = select.value === "__all" ? null : select.value;
    if (value) {
      state.filters[column] = value;
    } else {
      delete state.filters[column];
    }
    syncFilterSelections();
    refreshAll();
  });

  wrapper.append(search, select);
  card.append(label, wrapper);
  return card;
}

function syncFilterSelections() {
  const selects = document.querySelectorAll("[data-filter-select]");
  selects.forEach((select) => {
    const column = select.dataset.column;
    if (!column) return;
    const value = state.filters[column] ?? "__all";
    if (select.value !== value) {
      select.value = value;
    }
  });
}

function refreshAll() {
  const workingRows = applyFilters(state.dataset);
  state.currentRows = workingRows;
  safeExecute(() => renderTable(workingRows), "renderTable");
  safeExecute(() => updateInsightCards(workingRows), "updateInsightCards");
  safeExecute(() => renderCharts(workingRows), "renderCharts");
  safeExecute(() => renderHubAnalytics(workingRows), "renderHubAnalytics");
  safeExecute(() => updateSummaryPanel(workingRows), "updateSummaryPanel");
  syncFilterSelections();
}

function safeExecute(task, label) {
  try {
    task();
  } catch (error) {
    console.error(`[Dashboard] ${label} failed`, error);
  }
}

function applyFilters(rows) {
  const activeFilters = Object.keys(state.filters);
  if (!activeFilters.length) return rows;
  return rows.filter((row) =>
    activeFilters.every((column) => {
      const target = state.filters[column];
      if (!target) return true;
      return `${row[column] ?? ""}`.trim() === target;
    })
  );
}

function renderTable(rows) {
  const columns = Object.keys(state.dataset[0] ?? rows[0] ?? {});
  if (!columns.length) {
    refs.previewMeta.textContent = "No columns detected.";
    return;
  }

  refs.tableHead.innerHTML = `<tr>${columns.map((col) => `<th>${sanitize(col)}</th>`).join("")}</tr>`;

  if (!rows.length) {
    refs.tableBody.innerHTML = "";
    refs.previewMeta.textContent = "No rows match the current dropdown filters.";
    return;
  }

  const maxPreview = 200;
  const previewRows = rows.slice(0, maxPreview);
  refs.tableBody.innerHTML = previewRows
    .map(
      (row) =>
        `<tr>${columns
          .map((col) => `<td>${sanitize(row[col])}</td>`)
          .join("")}</tr>`
    )
    .join("");

  const suffix = rows.length > maxPreview ? ` Showing first ${maxPreview}.` : "";
  refs.previewMeta.textContent = `Previewing ${previewRows.length} of ${rows.length} rows.${suffix}`;
}

function updateInsightCards(rows) {
  const columns = Object.keys(state.dataset[0] ?? rows[0] ?? {});
  if (!columns.length) {
    refs.rowsCount.textContent = "0";
    refs.columnsCount.textContent = "0";
    refs.emptyCount.textContent = "0";
    refs.numericSummary.textContent = "No numeric columns detected.";
    refs.categoricalSummary.textContent = "No categorical columns detected.";
    updateKpis([]);
    updateGalleryKpis([]);
    return;
  }

  refs.rowsCount.textContent = rows.length.toLocaleString();
  refs.columnsCount.textContent = columns.length.toString();

  const emptyCells = rows.reduce((acc, row) => {
    const empties = columns.filter((col) => `${row[col] ?? ""}`.trim() === "").length;
    return acc + empties;
  }, 0);
  refs.emptyCount.textContent = emptyCells.toLocaleString();

  const columnTypes = detectColumnTypes(rows, columns);
  refs.numericSummary.textContent = summarizeNumeric(columnTypes.numeric, rows);
  refs.categoricalSummary.textContent = summarizeCategorical(columnTypes.categorical, rows);
  updateKpis(rows);
  updateGalleryKpis(rows);
}

function summarizeNumeric(numericColumns, rows) {
  if (!numericColumns.length) return "No numeric columns detected.";
  const column = numericColumns[0];
  const values = rows
    .map((row) => Number(row[column]))
    .filter((value) => Number.isFinite(value));
  if (!values.length) return "Numeric column missing values.";
  const min = Math.min(...values);
  const max = Math.max(...values);
  const avg = values.reduce((acc, value) => acc + value, 0) / values.length;
  return `${column}: min ${formatNumber(min)}, max ${formatNumber(max)}, avg ${formatNumber(avg)}`;
}

function summarizeCategorical(categoricalColumns, rows) {
  if (!categoricalColumns.length) return "No categorical columns detected.";
  const column = categoricalColumns[0];
  const counts = {};
  rows.forEach((row) => {
    const value = `${row[column] ?? ""}`.trim();
    if (!value) return;
    counts[value] = (counts[value] || 0) + 1;
  });
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  if (!sorted.length) return "Categorical column missing values.";
  return `${column}: ${sorted.length} unique • Top "${sorted[0][0]}" (${sorted[0][1]})`;
}

function updateKpis(rows) {
  if (!refs.kpiTotalSales) return;
  if (!rows.length) {
    refs.kpiTotalSales.textContent = "—";
    refs.kpiAvgProfit.textContent = "—";
    refs.kpiTopRegion.textContent = "—";
    return;
  }
  const salesCol = findColumnByName("total_sales") ?? state.columnTypes.numeric[0];
  const profitCol =
    findColumnByName("profit") ??
    state.columnTypes.numeric.find((col) => col !== salesCol);
  const regionCol = findColumnByName("region") ?? state.columnTypes.categorical[0];

  if (salesCol) {
    const totalSales = rows
      .map((row) => Number(row[salesCol]))
      .filter((value) => Number.isFinite(value))
      .reduce((acc, value) => acc + value, 0);
    refs.kpiTotalSales.textContent = formatShort(totalSales);
  } else {
    refs.kpiTotalSales.textContent = "—";
  }

  if (profitCol) {
    const profits = rows
      .map((row) => Number(row[profitCol]))
      .filter((value) => Number.isFinite(value));
    const avgProfit = profits.length
      ? profits.reduce((acc, value) => acc + value, 0) / profits.length
      : null;
    refs.kpiAvgProfit.textContent = avgProfit !== null ? formatShort(avgProfit) : "—";
  } else {
    refs.kpiAvgProfit.textContent = "—";
  }

  if (regionCol) {
    const topRegion = aggregateCounts(rows, regionCol, 1)[0]?.label ?? "—";
    refs.kpiTopRegion.textContent = topRegion;
  } else {
    refs.kpiTopRegion.textContent = "—";
  }
}

function updateGalleryKpis(rows) {
  if (!refs.galleryKpiTotal) return;
  if (!rows.length) {
    refs.galleryKpiTotal.textContent = "—";
    refs.galleryKpiProfit.textContent = "—";
    refs.galleryKpiOrders.textContent = "—";
    return;
  }

  const salesCol =
    findColumnByName("total_sales") ?? findColumnByName("sales") ?? state.columnTypes.numeric[0];
  if (salesCol) {
    const totalSales = rows
      .map((row) => Number(row[salesCol]))
      .filter((value) => Number.isFinite(value))
      .reduce((acc, value) => acc + value, 0);
    refs.galleryKpiTotal.textContent = Number.isFinite(totalSales) ? formatShort(totalSales) : "—";
  } else {
    refs.galleryKpiTotal.textContent = "—";
  }

  const profitCol = findColumnByName("profit") ?? state.columnTypes.numeric[1];
  if (profitCol) {
    const profits = rows
      .map((row) => Number(row[profitCol]))
      .filter((value) => Number.isFinite(value));
    const avgProfit = profits.length
      ? profits.reduce((acc, value) => acc + value, 0) / profits.length
      : null;
    refs.galleryKpiProfit.textContent = avgProfit !== null ? formatShort(avgProfit) : "—";
  } else {
    refs.galleryKpiProfit.textContent = "—";
  }

  refs.galleryKpiOrders.textContent = rows.length.toLocaleString();
}

function renderCharts(rows) {
  if (!rows.length) {
    chartKeys.forEach((key) => {
      destroyChart(key);
      setNote(key, "Upload data or adjust filters to populate this visual.");
    });
    return;
  }

  renderBarChart(rows);
  renderLineChart(rows);
  renderPieChart(rows, ["pie"]);
  renderDonutChart(rows);
  renderScatterChart(rows);
  renderClusteredChart(rows);
  renderRibbonChart(rows);
  renderStackedChart(rows);
  renderHistogram(rows);
  renderWaterfallChart(rows);
  renderGaugeChart(rows);
}

function renderBarChart(rows) {
  const category = state.columnTypes.categorical[0];
  if (!category) {
    destroyChart("bar");
    setNote("bar", "Need at least one categorical column.");
    return;
  }
  const numeric = state.columnTypes.numeric[0];
  const data = numeric
    ? aggregateNumeric(rows, category, numeric, 8)
    : aggregateCounts(rows, category, 8);
  if (!data.length) {
    destroyChart("bar");
    setNote("bar", "Not enough variation for a bar chart.");
    return;
  }
  const labels = data.map((item) => item.label);
  const values = data.map((item) => item.value);
  createChart("bar", {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: numeric ? numeric : "Count",
          data: values,
          backgroundColor: "rgba(88, 198, 255, 0.6)",
          borderRadius: 12,
        },
      ],
    },
    options: baseBarOptions(),
  });
  setNote("bar", `Top ${labels.length} categories by ${numeric ?? "frequency"}.`);
}

function renderPieChart(rows, targets = ["pie"]) {
  const column = state.columnTypes.categorical[1] ?? state.columnTypes.categorical[0];
  if (!column) {
    targets.forEach((key) => {
      destroyChart(key);
      setNote(key, "Need at least one categorical column.");
    });
    return;
  }
  const data = aggregateCounts(rows, column, 6);
  if (!data.length) {
    targets.forEach((key) => {
      destroyChart(key);
      setNote(key, "Not enough variation for a pie chart.");
    });
    return;
  }
  const labels = data.map((item) => item.label);
  const values = data.map((item) => item.value);
  targets.forEach((key) => {
    createChart(key, {
      type: "pie",
      data: {
        labels,
        datasets: [
          {
            data: values,
            backgroundColor: ["#264653", "#2a9d8f", "#e9c46a", "#f4a261", "#e76f51", "#457b9d"],
          },
        ],
      },
      options: { plugins: { legend: { position: "bottom" } } },
    });
    setNote(key, `${column} share of total records.`);
  });
}

function renderDonutChart(rows) {
  const column = state.columnTypes.categorical[1] ?? state.columnTypes.categorical[0];
  if (!column) {
    destroyChart("galleryDonut");
    setNote("galleryDonut", "Need at least one categorical column.");
    return;
  }
  const data = aggregateCounts(rows, column, 6);
  if (!data.length) {
    destroyChart("galleryDonut");
    setNote("galleryDonut", "Not enough variation for a donut chart.");
    return;
  }
  const labels = data.map((item) => item.label);
  const values = data.map((item) => item.value);
  createChart("galleryDonut", {
    type: "doughnut",
    data: {
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: ["#003049", "#d62828", "#f77f00", "#fcbf49", "#eae2b7", "#8ecae6"],
        },
      ],
    },
    options: { plugins: { legend: { position: "bottom" } } },
  });
  setNote("galleryDonut", `${column} share of total records.`);
}

function renderLineChart(rows) {
  const axis = detectTrendAxis();
  const metric =
    findColumnByName("total_sales") ??
    findColumnByName("sales") ??
    findColumnByName("profit") ??
    state.columnTypes.numeric[0];

  if (!axis || !metric) {
    destroyChart("line");
    setNote("line", "Need a time/category axis and numeric measure.");
    return;
  }

  const grouped = {};
  const sortLookup = {};

  rows.forEach((row) => {
    const normalized = normalizeTrendLabel(axis, row[axis.column]);
    const value = Number(row[metric]);
    if (!normalized || !Number.isFinite(value)) return;
    grouped[normalized.label] = (grouped[normalized.label] ?? 0) + value;
    sortLookup[normalized.label] = normalized.sortValue;
  });

  const entries = Object.entries(grouped).map(([label, value]) => ({
    label,
    value,
    sortValue: sortLookup[label],
  }));

  if (!entries.length) {
    destroyChart("line");
    setNote("line", "Unable to build a time trend from the current slice.");
    return;
  }

  entries.sort((a, b) => {
    if (axis.type === "category") return a.label.localeCompare(b.label);
    return (a.sortValue ?? 0) - (b.sortValue ?? 0);
  });

  const limited = entries.slice(0, 12);

  createChart("line", {
    type: "line",
    data: {
      labels: limited.map((entry) => entry.label),
      datasets: [
        {
          label: metric,
          data: limited.map((entry) => entry.value),
          borderColor: "#60a5fa",
          backgroundColor: "rgba(96, 165, 250, 0.25)",
          borderWidth: 3,
          tension: 0.35,
          fill: true,
        },
      ],
    },
    options: {
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: "#94a3b8" } },
        y: { ticks: { color: "#94a3b8" } },
      },
    },
  });
  setNote("line", `${metric} trend across ${axis.label}.`);
}

function renderScatterChart(rows) {
  const [xCol, yCol] = state.columnTypes.numeric;
  if (!xCol || !yCol) {
    destroyChart("scatter");
    setNote("scatter", "Need at least two numeric columns.");
    return;
  }
  const points = rows
    .map((row) => ({ x: Number(row[xCol]), y: Number(row[yCol]) }))
    .filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y))
    .slice(0, 200);
  if (!points.length) {
    destroyChart("scatter");
    setNote("scatter", "Not enough numeric pairs for scatter plot.");
    return;
  }
  createChart("scatter", {
    type: "scatter",
    data: {
      datasets: [
        {
          label: `${yCol} vs ${xCol}`,
          data: points,
          backgroundColor: "rgba(250, 204, 21, 0.6)",
        },
      ],
    },
    options: {
      plugins: { legend: { display: false } },
      scales: {
        x: { title: { display: true, text: xCol, color: "#94a3b8" }, ticks: { color: "#94a3b8" } },
        y: { title: { display: true, text: yCol, color: "#94a3b8" }, ticks: { color: "#94a3b8" } },
      },
    },
  });
  setNote("scatter", `First 200 points of ${yCol} vs ${xCol}.`);
}

function renderClusteredChart(rows) {
  const pivot = buildPivot(rows);
  if (!pivot) {
    destroyChart("clustered");
    setNote("clustered", "Need two categorical columns and one numeric column.");
    return;
  }
  createChart("clustered", {
    type: "bar",
    data: {
      labels: pivot.labels,
      datasets: pivot.series.map((series, index) => ({
        label: series.label,
        data: series.data,
        backgroundColor: palette(index, 0.7),
      })),
    },
    options: baseBarOptions(false),
  });
  setNote("clustered", "Clustered comparison across segments.");
}

function renderRibbonChart(rows) {
  const pivot = buildPivot(rows);
  if (!pivot) {
    destroyChart("ribbon");
    setNote("ribbon", "Need two categorical columns and one numeric column.");
    return;
  }
  createChart("ribbon", {
    type: "line",
    data: {
      labels: pivot.labels,
      datasets: pivot.series.map((series, index) => ({
        label: series.label,
        data: series.data,
        borderColor: palette(index),
        backgroundColor: "transparent",
        tension: 0.4,
      })),
    },
    options: {
      plugins: { legend: { position: "bottom" } },
      scales: {
        x: { ticks: { color: "#94a3b8" } },
        y: { ticks: { color: "#94a3b8" } },
      },
    },
  });
  setNote("ribbon", "Trend comparison across categories.");
}

function renderStackedChart(rows) {
  const pivot = buildPivot(rows);
  if (!pivot) {
    destroyChart("stacked");
    setNote("stacked", "Need two categorical columns and one numeric column.");
    return;
  }
  createChart("stacked", {
    type: "bar",
    data: {
      labels: pivot.labels,
      datasets: pivot.series.map((series, index) => ({
        label: series.label,
        data: series.data,
        backgroundColor: palette(index, 0.6),
      })),
    },
    options: {
      plugins: { legend: { position: "bottom" } },
      scales: {
        x: { stacked: true, ticks: { color: "#94a3b8" } },
        y: { stacked: true, ticks: { color: "#94a3b8" } },
      },
    },
  });
  setNote("stacked", "Stacked contribution by category.");
}

function renderHistogram(rows) {
  const numeric = state.columnTypes.numeric[0];
  if (!numeric) {
    destroyChart("histogram");
    setNote("histogram", "Need at least one numeric column.");
    return;
  }
  const values = rows
    .map((row) => Number(row[numeric]))
    .filter((value) => Number.isFinite(value));
  if (!values.length) {
    destroyChart("histogram");
    setNote("histogram", "Numeric column lacks values.");
    return;
  }
  const bins = buildHistogram(values, 10);
  createChart("histogram", {
    type: "bar",
    data: {
      labels: bins.labels,
      datasets: [
        {
          label: numeric,
          data: bins.counts,
          backgroundColor: "rgba(248, 113, 113, 0.6)",
          borderRadius: 6,
        },
      ],
    },
    options: baseBarOptions(false),
  });
  setNote("histogram", `${numeric} distribution across ${bins.counts.length} bins.`);
}

function renderWaterfallChart(rows) {
  const category = state.columnTypes.categorical[0];
  const numeric = state.columnTypes.numeric[0];
  if (!category || !numeric) {
    destroyChart("waterfall");
    setNote("waterfall", "Need one categorical and one numeric column.");
    return;
  }
  const data = aggregateNumeric(rows, category, numeric, 6);
  if (!data.length) {
    destroyChart("waterfall");
    setNote("waterfall", "Not enough variation for a waterfall chart.");
    return;
  }
  createChart("waterfall", {
    type: "bar",
    data: {
      labels: data.map((item) => item.label),
      datasets: [
        {
          label: numeric,
          data: data.map((item) => item.value),
          backgroundColor: data.map((item) =>
            item.value >= 0 ? "rgba(74, 222, 128, 0.7)" : "rgba(248, 113, 113, 0.7)"
          ),
          borderRadius: 8,
        },
      ],
    },
    options: baseBarOptions(false),
  });
  setNote("waterfall", "Sequential contribution of each category.");
}

function renderGaugeChart(rows) {
  const numeric = findColumnByName("salary_in_usd") ?? state.columnTypes.numeric[0];
  if (!numeric) {
    destroyChart("gauge");
    setNote("gauge", "Need at least one numeric column.");
    return;
  }
  const values = rows
    .map((row) => Number(row[numeric]))
    .filter((value) => Number.isFinite(value));
  if (!values.length) {
    destroyChart("gauge");
    setNote("gauge", "Numeric column lacks values.");
    return;
  }
  const avg = values.reduce((acc, value) => acc + value, 0) / values.length;
  const max = Math.max(...values);
  const pct = Math.min(100, Math.round((avg / (max || 1)) * 100));
  createChart("gauge", {
    type: "doughnut",
    data: {
      labels: ["Progress", "Remaining"],
      datasets: [
        {
          data: [pct, 100 - pct],
          backgroundColor: ["#34d399", "#1f2937"],
          borderWidth: 0,
        },
      ],
    },
    options: {
      circumference: 180,
      rotation: 270,
      cutout: "70%",
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
    },
  });
  setNote("gauge", `Average ${numeric}: ${formatNumber(avg)} (${pct}% of peak).`);
}

function renderHubAnalytics(rows) {
  renderForecastChart(rows);
  renderWhatIfChart(rows);
  renderHeatmap(rows);
  renderClusterChart(rows);
}

function renderForecastChart(rows) {
  const series = computeYearlySeries(rows);
  if (!series.length) {
    destroyHubChart("forecast");
    setHubNote("forecast", "Need work_year and salary_in_usd.");
    return;
  }
  const regression = linearRegression(series.map((point) => [point.year, point.value]));
  const futureYears = [
    series[series.length - 1].year + 1,
    series[series.length - 1].year + 2,
  ];
  const futureValues = futureYears.map((year) => regression.slope * year + regression.intercept);
  const labels = [...series.map((point) => point.year), ...futureYears];
  const actual = [...series.map((point) => point.value), ...new Array(futureYears.length).fill(null)];
  const forecast = [...new Array(series.length).fill(null), ...futureValues];
  const lower = labels.map((_, index) => {
    const val = actual[index] ?? forecast[index];
    return val ? val * 0.95 : null;
  });
  const upper = labels.map((_, index) => {
    const val = actual[index] ?? forecast[index];
    return val ? val * 1.05 : null;
  });
  destroyHubChart("forecast");
  state.hubCharts.forecast = new Chart(refs.hubCanvases.forecast, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Confidence Low",
          data: lower,
          borderColor: "rgba(0,0,0,0)",
          backgroundColor: "rgba(59, 130, 246, 0.1)",
          fill: "+1",
        },
        {
          label: "Confidence High",
          data: upper,
          borderColor: "rgba(0,0,0,0)",
          backgroundColor: "rgba(147, 51, 234, 0.15)",
          fill: "-1",
        },
        {
          label: "Actual",
          data: actual,
          borderColor: "#60a5fa",
          borderWidth: 2,
          tension: 0.35,
        },
        {
          label: "Forecast",
          data: forecast,
          borderColor: "#c084fc",
          borderDash: [6, 4],
          borderWidth: 2,
          tension: 0.35,
        },
      ],
    },
    options: {
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: "#94a3b8" } },
        y: { ticks: { color: "#94a3b8" } },
      },
    },
  });
  setHubNote("forecast", "Future projection with ±5% confidence band.");
}

function handleWhatIfChange(event) {
  state.whatIfAdjustment = Number(event.target.value);
  refs.whatIfLabel.textContent = `+${state.whatIfAdjustment}%`;
  renderWhatIfChart(state.currentRows);
}

function renderWhatIfChart(rows) {
  const salaryCol = findColumnByName("salary_in_usd") ?? state.columnTypes.numeric[0];
  const category = state.columnTypes.categorical[0];
  if (!salaryCol || !category) {
    destroyHubChart("whatIf");
    setHubNote("whatIf", "Need salary and category columns.");
    return;
  }
  const data = aggregateNumeric(rows, category, salaryCol, 6);
  if (!data.length) {
    destroyHubChart("whatIf");
    setHubNote("whatIf", "Not enough variation for adjustment chart.");
    return;
  }
  const factor = 1 + state.whatIfAdjustment / 100;
  const labels = data.map((item) => item.label);
  const base = data.map((item) => item.value);
  const adjusted = base.map((value) => value * factor);
  destroyHubChart("whatIf");
  state.hubCharts.whatIf = new Chart(refs.hubCanvases.whatIf, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Current",
          data: base,
          backgroundColor: "rgba(59, 130, 246, 0.6)",
          borderRadius: 10,
        },
        {
          label: `Adjusted (+${state.whatIfAdjustment}%)`,
          data: adjusted,
          backgroundColor: "rgba(167, 139, 250, 0.6)",
          borderRadius: 10,
        },
      ],
    },
    options: {
      plugins: { legend: { position: "bottom" } },
      scales: {
        x: { ticks: { color: "#94a3b8" } },
        y: { ticks: { color: "#94a3b8" } },
      },
    },
  });
  setHubNote("whatIf", `Salary impact if increased by ${state.whatIfAdjustment}%.`);
}

function renderHeatmap(rows) {
  const columns = {
    salary: findColumnByName("salary_in_usd"),
    experience: findColumnByName("experience_level"),
    remote: findColumnByName("remote_ratio"),
    year: findColumnByName("work_year"),
  };
  if (!columns.salary || !columns.experience || !columns.remote || !columns.year) {
    refs.heatmapGrid.innerHTML = "";
    setHubNote("heatmap", "Need salary_in_usd, experience_level, remote_ratio, work_year.");
    return;
  }
  const features = [
    {
      label: "Salary",
      accessor: (row) => Number(row[columns.salary]),
    },
    {
      label: "Experience",
      accessor: (row) => experienceValue(row[columns.experience]),
    },
    {
      label: "Remote",
      accessor: (row) => Number(row[columns.remote]),
    },
    {
      label: "Year",
      accessor: (row) => Number(row[columns.year]),
    },
  ];
  refs.heatmapGrid.innerHTML = "";
  features.forEach((rowFeature) => {
    features.forEach((colFeature) => {
      const pairs = rows
        .map((row) => ({
          a: rowFeature.accessor(row),
          b: colFeature.accessor(row),
        }))
        .filter((pair) => Number.isFinite(pair.a) && Number.isFinite(pair.b));
      const corr = pairs.length
        ? pearson(
            pairs.map((pair) => pair.a),
            pairs.map((pair) => pair.b)
          )
        : 0;
      const cell = document.createElement("div");
      cell.className = "heatmap-cell";
      cell.style.background = heatmapColor(corr);
      cell.innerHTML = `<strong>${rowFeature.label} vs ${colFeature.label}</strong><br/>${corr.toFixed(
        2
      )}`;
      refs.heatmapGrid.appendChild(cell);
    });
  });
  setHubNote("heatmap", "Correlation strength (blue → purple → pink).");
}

function renderClusterChart(rows) {
  const salaryCol = findColumnByName("salary_in_usd") ?? state.columnTypes.numeric[0];
  const remoteCol = findColumnByName("remote_ratio") ?? state.columnTypes.numeric[1];
  if (!salaryCol || !remoteCol) {
    destroyHubChart("cluster");
    setHubNote("cluster", "Need salary_in_usd and remote_ratio.");
    return;
  }
  const points = rows
    .map((row) => ({
      x: Number(row[remoteCol]),
      y: Number(row[salaryCol]),
    }))
    .filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y));
  if (points.length < 6) {
    destroyHubChart("cluster");
    setHubNote("cluster", "Not enough data points for clustering.");
    return;
  }
  const clusters = kMeans(points, 3);
  destroyHubChart("cluster");
  state.hubCharts.cluster = new Chart(refs.hubCanvases.cluster, {
    type: "scatter",
    data: {
      datasets: clusters.map((cluster, index) => ({
        label: ["Entry", "Mid", "High"][index] ?? `Cluster ${index + 1}`,
        data: cluster.points,
        backgroundColor: palette(index, 0.7),
      })),
    },
    options: {
      plugins: { legend: { position: "bottom" } },
      scales: {
        x: {
          title: { display: true, text: remoteCol, color: "#94a3b8" },
          ticks: { color: "#94a3b8" },
        },
        y: {
          title: { display: true, text: salaryCol, color: "#94a3b8" },
          ticks: { color: "#94a3b8" },
        },
      },
    },
  });
  setHubNote("cluster", "Clusters highlight entry / mid / high earning roles.");
}

function updateSummaryPanel(rows) {
  if (!rows.length) {
    refs.summaryInsights.innerHTML = "<li>Upload data to generate insights.</li>";
    refs.summaryRecommendations.innerHTML = "<li>Awaiting dataset.</li>";
    refs.summaryRisks.innerHTML = "<li>Awaiting dataset.</li>";
    refs.summaryNarrative.textContent = "Upload data to generate a concise executive narrative.";
    return;
  }

  const yearStats = computeYearlySeries(rows);
  const expStats = aggregateByExperience(rows);
  const remote = aggregateRemote(rows);
  const locations = aggregateByLocation(rows);

  refs.summaryInsights.innerHTML = [
    expStats[0]
      ? `${expStats[0].label} roles show the highest salary growth (${formatNumber(expStats[0].avgSalary)}).`
      : "Experience mix pending data.",
    yearStats.length >= 2
      ? `${yearStats[yearStats.length - 1].year} delivers the strongest uplift (${growthSummary(yearStats)}).`
      : "Need multiple years for growth comparison.",
    remote.summary ?? "Remote flexibility impact pending data.",
    locations.topSentence,
  ]
    .map((text) => `<li>${text}</li>`)
    .join("");

  refs.summaryRecommendations.innerHTML = [
    "Encourage senior-level hires for high-value impact.",
    remote.summary
      ? "Expand remote hiring to capture premium salary leverage."
      : "Evaluate remote policy to balance salary costs.",
    "Focus on roles with the steepest YoY demand.",
  ]
    .map((text) => `<li>${text}</li>`)
    .join("");

  const volatility = computeVolatility(rows);
  const volatilityText = Number.isFinite(volatility) ? volatility.toFixed(2) : "—";

  refs.summaryRisks.innerHTML = [
    `Salary volatility index: ${volatilityText}.`,
    locations.riskSentence,
    expStats[0]
      ? `Experience imbalance: ${expStats[0].share.toFixed(1)}% concentrated in ${expStats[0].label}.`
      : "Experience imbalance pending data.",
  ]
    .map((text) => `<li>${text}</li>`)
    .join("");

  refs.summaryNarrative.textContent = `Filtered slice with ${rows.length.toLocaleString()} rows shows ${
    expStats[0]?.label ?? "leading roles"
  } anchoring salary growth while ${growthSummary(yearStats)} and remote flexibility ${
    remote.summary ?? "await further insight"
  }.`;
}

function handleChatSubmit(event) {
  event.preventDefault();
  const question = refs.chatInput.value.trim();
  if (!question) return;
  appendChatMessage("user", question);
  refs.chatInput.value = "";
  const response = generateAiResponse(question, state.currentRows);
  appendChatMessage("system", response);
}

function appendChatMessage(role, text) {
  const entry = document.createElement("div");
  entry.className = `chat-message ${role}`;
  entry.innerHTML = text
    .split("\n")
    .map((line) => `<p>${line}</p>`)
    .join("");
  refs.chatWindow.appendChild(entry);
  refs.chatWindow.scrollTop = refs.chatWindow.scrollHeight;
}

function generateAiResponse(question, rows) {
  if (!rows.length) {
    return "Please upload data and adjust dropdown filters to unlock insights.";
  }
  const lower = question.toLowerCase();
  const bullets = [];
  const yearStats = computeYearlySeries(rows);
  const expStats = aggregateByExperience(rows);
  const remote = aggregateRemote(rows);

  if (lower.includes("increase") || lower.includes("2023") || lower.includes("trend")) {
    bullets.push(
      `• ${yearStats.length ? yearStats[yearStats.length - 1].year : "Latest year"} avg salary is ${formatNumber(
        yearStats[yearStats.length - 1]?.value ?? 0
      )}, ${growthSummary(yearStats)}`
    );
  }
  if (lower.includes("experience") || lower.includes("level")) {
    bullets.push(
      `• ${expStats[0]?.label ?? "Leading tier"} leads with ${formatNumber(expStats[0]?.avgSalary ?? 0)} average pay.`
    );
  }
  if (lower.includes("remote")) {
    bullets.push(`• Remote ratio insight: ${remote.summary ?? "insufficient data"}.`);
  }
  if (!bullets.length) {
    bullets.push("• Salaries trend upward with seniority and recent work years.");
    bullets.push("• Remote flexibility often correlates with higher pay for distributed teams.");
  }
  if (Object.keys(state.filters).length) {
    bullets.push(`• Answer reflects current dropdown filters (${Object.keys(state.filters).join(", ")}).`);
  }
  return bullets.join("\n");
}

function createChart(key, config) {
  destroyChart(key);
  const canvas = refs.chartCanvases[key];
  if (!canvas) return;
  state.charts[key] = new Chart(canvas, config);
}

function destroyChart(key) {
  if (state.charts[key]) {
    state.charts[key].destroy();
    delete state.charts[key];
  }
}

function destroyHubChart(key) {
  if (state.hubCharts[key]) {
    state.hubCharts[key].destroy();
    delete state.hubCharts[key];
  }
}

function setNote(key, message) {
  if (refs.chartNotes[key]) {
    refs.chartNotes[key].textContent = message;
  }
}

function setHubNote(key, message) {
  if (refs.hubNotes[key]) {
    refs.hubNotes[key].textContent = message;
  }
}

function detectTrendAxis() {
  const numericCandidates = ["work_year", "year", "order_year"];
  const dateCandidates = ["order_date", "date"];

  const numericColumn = numericCandidates.map((candidate) => findColumnByName(candidate)).find(Boolean);
  if (numericColumn) {
    return { column: numericColumn, type: "numeric", label: numericColumn };
  }

  const dateColumn = dateCandidates.map((candidate) => findColumnByName(candidate)).find(Boolean);
  if (dateColumn) {
    return { column: dateColumn, type: "date", label: dateColumn };
  }

  if (state.columnTypes.categorical.length) {
    return { column: state.columnTypes.categorical[0], type: "category", label: state.columnTypes.categorical[0] };
  }
  return null;
}

function normalizeTrendLabel(axis, rawValue) {
  if (axis.type === "numeric") {
    const numericValue = Number(rawValue);
    if (!Number.isFinite(numericValue)) return null;
    return { label: `${numericValue}`, sortValue: numericValue };
  }

  if (axis.type === "date") {
    const date = new Date(rawValue);
    if (Number.isNaN(date.getTime())) return null;
    const year = date.getFullYear();
    return { label: `${year}`, sortValue: year };
  }

  const label = `${rawValue ?? ""}`.trim();
  if (!label) return null;
  return { label, sortValue: label.toLowerCase().charCodeAt(0) };
}

function detectColumnTypes(rows, columns) {
  const numeric = [];
  const categorical = [];
  columns.forEach((column) => {
    let numericCount = 0;
    let valueCount = 0;
    rows.forEach((row) => {
      const value = row[column];
      if (value === null || value === undefined || `${value}`.trim() === "") return;
      valueCount += 1;
      if (isFinite(Number(value))) numericCount += 1;
    });
    if (valueCount > 0 && numericCount / valueCount > 0.6) numeric.push(column);
    else categorical.push(column);
  });
  return { numeric, categorical };
}

function aggregateCounts(rows, column, limit = 8) {
  const counts = {};
  rows.forEach((row) => {
    const value = `${row[column] ?? ""}`.trim();
    if (!value) return;
    counts[value] = (counts[value] || 0) + 1;
  });
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([label, value]) => ({ label, value }));
}

function aggregateNumeric(rows, category, numeric, limit = 8) {
  const totals = {};
  rows.forEach((row) => {
    const key = `${row[category] ?? ""}`.trim();
    const value = Number(row[numeric]);
    if (!key || !Number.isFinite(value)) return;
    totals[key] = (totals[key] || 0) + value;
  });
  return Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([label, value]) => ({ label, value }));
}

function getUniqueValues(rows, column) {
  return Array.from(
    new Set(
      rows
        .map((row) => `${row[column] ?? ""}`.trim())
        .filter((value) => value.length)
    )
  ).sort((a, b) => a.localeCompare(b));
}

function buildPivot(rows) {
  const [baseColumn, seriesColumn] = state.columnTypes.categorical;
  const numericColumn = state.columnTypes.numeric[0];
  if (!baseColumn || !seriesColumn || !numericColumn) return null;

  const baseLabels = aggregateNumeric(rows, baseColumn, numericColumn, 5).map((item) => item.label);
  const seriesLabels = aggregateCounts(rows, seriesColumn, 4).map((item) => item.label);
  if (!baseLabels.length || !seriesLabels.length) return null;

  const matrix = seriesLabels.map((label) => ({
    label,
    data: baseLabels.map(() => 0),
  }));

  rows.forEach((row) => {
    const baseIndex = baseLabels.indexOf(`${row[baseColumn] ?? ""}`.trim());
    const seriesIndex = seriesLabels.indexOf(`${row[seriesColumn] ?? ""}`.trim());
    const value = Number(row[numericColumn]);
    if (baseIndex === -1 || seriesIndex === -1 || !Number.isFinite(value)) return;
    matrix[seriesIndex].data[baseIndex] += value;
  });

  return { labels: baseLabels, series: matrix };
}

function buildHistogram(values, bins = 10) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const size = range / bins;
  const counts = new Array(bins).fill(0);
  values.forEach((value) => {
    const index = Math.min(bins - 1, Math.floor((value - min) / size));
    counts[index] += 1;
  });
  const labels = counts.map((_, index) => {
    const start = min + index * size;
    const end = start + size;
    return `${formatShort(start)} – ${formatShort(end)}`;
  });
  return { labels, counts };
}

function baseBarOptions(showLegend = false) {
  return {
    plugins: { legend: { display: showLegend } },
    scales: {
      x: { ticks: { color: "#94a3b8" } },
      y: { ticks: { color: "#94a3b8" } },
    },
  };
}

function palette(index, alpha = 1) {
  const colors = [
    "34,211,238",
    "129,140,248",
    "248,113,113",
    "250,204,21",
    "248,113,255",
    "16,185,129",
  ];
  const rgb = colors[index % colors.length];
  return `rgba(${rgb},${alpha})`;
}

function sanitize(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatNumber(value) {
  if (!Number.isFinite(value)) return "—";
  if (Math.abs(value) >= 1000) {
    return value.toLocaleString(undefined, { maximumFractionDigits: 1 });
  }
  return value.toFixed(2);
}

function formatShort(value) {
  if (!Number.isFinite(value)) return "0";
  if (Math.abs(value) >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (Math.abs(value) >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toFixed(1);
}

function computeYearlySeries(rows) {
  const yearCol = findColumnByName("work_year");
  const salaryCol = findColumnByName("salary_in_usd") ?? state.columnTypes.numeric[0];
  if (!yearCol || !salaryCol) return [];
  const grouped = {};
  rows.forEach((row) => {
    const year = Number(row[yearCol]);
    const salary = Number(row[salaryCol]);
    if (!Number.isFinite(year) || !Number.isFinite(salary)) return;
    grouped[year] = grouped[year] || [];
    grouped[year].push(salary);
  });
  return Object.entries(grouped)
    .map(([year, salaries]) => ({
      year: Number(year),
      value: salaries.reduce((acc, salary) => acc + salary, 0) / salaries.length,
    }))
    .sort((a, b) => a.year - b.year);
}

function linearRegression(points) {
  if (!points.length) return { slope: 0, intercept: 0 };
  const n = points.length;
  const sumX = points.reduce((acc, point) => acc + point[0], 0);
  const sumY = points.reduce((acc, point) => acc + point[1], 0);
  const sumXY = points.reduce((acc, point) => acc + point[0] * point[1], 0);
  const sumXX = points.reduce((acc, point) => acc + point[0] * point[0], 0);
  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX || 1);
  const intercept = sumY / n - slope * (sumX / n);
  return { slope, intercept };
}

function findColumnByName(name) {
  const lower = name.toLowerCase();
  return Object.keys(state.dataset[0] ?? {}).find((column) => column.toLowerCase() === lower);
}

function experienceValue(level) {
  if (!level) return 0;
  const order = ["EN", "MI", "SE", "EX"];
  const index = order.indexOf(level.toUpperCase());
  return index === -1 ? 0 : index + 1;
}

function aggregateByExperience(rows) {
  const salaryCol = findColumnByName("salary_in_usd") ?? state.columnTypes.numeric[0];
  const experienceCol = findColumnByName("experience_level") ?? state.columnTypes.categorical[0];
  if (!salaryCol || !experienceCol) return [];
  const grouped = {};
  rows.forEach((row) => {
    const level = `${row[experienceCol] ?? ""}`.trim() || "Unknown";
    const salary = Number(row[salaryCol]);
    if (!Number.isFinite(salary)) return;
    grouped[level] = grouped[level] || [];
    grouped[level].push(salary);
  });
  const total = rows.length || 1;
  return Object.entries(grouped)
    .map(([level, salaries]) => ({
      label: level,
      avgSalary: salaries.reduce((acc, salary) => acc + salary, 0) / salaries.length,
      share: (salaries.length / total) * 100,
    }))
    .sort((a, b) => b.avgSalary - a.avgSalary);
}

function aggregateRemote(rows) {
  const salaryCol = findColumnByName("salary_in_usd") ?? state.columnTypes.numeric[0];
  const remoteCol = findColumnByName("remote_ratio");
  if (!salaryCol || !remoteCol) return { summary: null };
  const groups = { Remote: [], Hybrid: [], Onsite: [] };
  rows.forEach((row) => {
    const ratio = Number(row[remoteCol]);
    const salary = Number(row[salaryCol]);
    if (!Number.isFinite(ratio) || !Number.isFinite(salary)) return;
    if (ratio >= 80) groups.Remote.push(salary);
    else if (ratio >= 20) groups.Hybrid.push(salary);
    else groups.Onsite.push(salary);
  });
  const averages = Object.entries(groups)
    .filter(([, values]) => values.length)
    .map(([label, values]) => ({
      label,
      avg: values.reduce((acc, salary) => acc + salary, 0) / values.length,
    }))
    .sort((a, b) => b.avg - a.avg);
  if (!averages.length) return { summary: null };
  const summary = `${averages[0].label} roles average ${formatNumber(averages[0].avg)}${
    averages[1] ? ` vs ${averages[1].label} at ${formatNumber(averages[1].avg)}` : ""
  }.`;
  return { summary };
}

function aggregateByLocation(rows) {
  const salaryCol = findColumnByName("salary_in_usd") ?? state.columnTypes.numeric[0];
  const locationCol = findColumnByName("company_location") ?? state.columnTypes.categorical[1];
  if (!salaryCol || !locationCol) {
    return {
      topSentence: "Location leaderboard pending data.",
      riskSentence: "Location risk pending data.",
    };
  }
  const grouped = {};
  rows.forEach((row) => {
    const loc = `${row[locationCol] ?? ""}`.trim() || "Unknown";
    const salary = Number(row[salaryCol]);
    if (!Number.isFinite(salary)) return;
    grouped[loc] = grouped[loc] || [];
    grouped[loc].push(salary);
  });
  const entries = Object.entries(grouped).map(([loc, salaries]) => ({
    loc,
    avgSalary: salaries.reduce((acc, salary) => acc + salary, 0) / salaries.length,
    volatility: standardDeviation(salaries),
  }));
  entries.sort((a, b) => b.avgSalary - a.avgSalary);
  const top = entries[0];
  const risk =
    entries.reduce((prev, curr) => (curr.volatility > prev.volatility ? curr : prev), entries[0] ?? {
      loc: "N/A",
      volatility: 0,
    }) || top;
  return {
    topSentence: top ? `${top.loc} leads salary leaderboard at ${formatNumber(top.avgSalary)}.` : "Location leaderboard pending data.",
    riskSentence: risk ? `${risk.loc} shows highest volatility (${formatNumber(risk.volatility)}).` : "Location risk pending data.",
  };
}

function computeVolatility(rows) {
  const salaryCol = findColumnByName("salary_in_usd") ?? state.columnTypes.numeric[0];
  if (!salaryCol) return 0;
  const values = rows.map((row) => Number(row[salaryCol])).filter((value) => Number.isFinite(value));
  if (!values.length) return 0;
  const avg = values.reduce((acc, value) => acc + value, 0) / values.length;
  const variance = values.reduce((acc, value) => acc + Math.pow(value - avg, 2), 0) / values.length;
  return Math.sqrt(variance) / avg;
}

function kMeans(points, k = 3, iterations = 6) {
  if (points.length < k) return [{ points }, { points: [] }, { points: [] }];
  let centroids = points.slice(0, k);
  let clusters = [];
  for (let iter = 0; iter < iterations; iter += 1) {
    clusters = Array.from({ length: k }, () => ({ points: [] }));
    points.forEach((point) => {
      let bestIndex = 0;
      let bestDistance = Infinity;
      centroids.forEach((centroid, index) => {
        const distance = Math.hypot(point.x - centroid.x, point.y - centroid.y);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = index;
        }
      });
      clusters[bestIndex].points.push(point);
    });
    centroids = clusters.map((cluster, index) => {
      if (!cluster.points.length) return centroids[index];
      const avgX = cluster.points.reduce((acc, point) => acc + point.x, 0) / cluster.points.length;
      const avgY = cluster.points.reduce((acc, point) => acc + point.y, 0) / cluster.points.length;
      return { x: avgX, y: avgY };
    });
  }
  return clusters;
}

function growthSummary(series) {
  if (!series.length) return "growth pending data";
  if (series.length < 2) return "insufficient history for growth comparison";
  const latest = series[series.length - 1].value;
  const prior = series[series.length - 2].value;
  if (!Number.isFinite(latest) || !Number.isFinite(prior) || prior === 0) return "limited growth signal";
  const delta = ((latest - prior) / prior) * 100;
  return `${delta >= 0 ? "+" : ""}${delta.toFixed(1)}% YoY change`;
}