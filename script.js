const indicatorsData = [
  {
    id: "yield",
    category: "satisfactory",
    badgeText: "Задовільний рівень",
    badgeClass: "badge-satisfactory",
    boxClass: "",
    title: "1. Урожайність зернових культур (ц/га)",
    source: "World Bank (AG.YLD.CREL.KG, переведено у ц/га)",
    interval: "(55; 75]",
    average: "66,86 ц/га",
    trendLabel: "Негативний (спадний)",
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [70.823, 68.582, 67.794, 71.443, 71.572, 62.458, 64.912, 61.139, 63.823, 66.061],
    unit: "ц/га",
    conclusion: "У 2015–2024 рр. за показником урожайності зернових культур рівень економічної безпеки Чилі був на задовільному рівні, бо належав до інтервалу (55; 75]. У 2015–2024 рр. тенденція була до падіння (спадний тренд), тобто тренд негативний."
  },
  {
    id: "life-female",
    category: "optimal",
    badgeText: "Оптимальний рівень",
    badgeClass: "badge-optimal",
    boxClass: "optimal",
    title: "2. Очікувана тривалість життя при народженні, жінки (років)",
    source: "World Bank (SP.DYN.LE00.FE.IN)",
    interval: "[78; ∞)",
    average: "82,43 року",
    trendLabel: "Позитивний (висхідний)",
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [82.297, 82.549, 82.783, 82.776, 82.549, 82.031, 81.486, 81.566, 83.084, 83.228],
    unit: "років",
    conclusion: "У 2015–2024 рр. за показником очікуваної тривалості життя жінок при народженні рівень економічної безпеки Чилі був на оптимальному рівні, бо належав до інтервалу [78; ∞). Тенденція була до зростання, тобто тренд позитивний."
  },
  {
    id: "life-male",
    category: "satisfactory",
    badgeText: "Задовільний рівень",
    badgeClass: "badge-satisfactory",
    boxClass: "",
    title: "3. Очікувана тривалість життя при народженні, чоловіки (років)",
    source: "World Bank (SP.DYN.LE00.MA.IN)",
    interval: "[75; 78)",
    average: "77,91 року",
    trendLabel: "Позитивний (висхідний)",
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [77.689, 78.008, 78.401, 78.323, 78.098, 76.760, 76.348, 76.828, 79.240, 79.454],
    unit: "років",
    conclusion: "У 2015–2024 рр. за показником очікуваної тривалості життя чоловіків при народженні середній рівень економічної безпеки Чилі був на задовільному рівні, бо належав до інтервалу [75; 78) (при виході в оптимальну зону у 2023–2024 рр.). Тенденція була до зростання, тобто тренд позитивний."
  },
  {
    id: "infant-female",
    category: "unsatisfactory",
    badgeText: "Незадовільний рівень",
    badgeClass: "badge-unsatisfactory",
    boxClass: "",
    title: "4. Смертність немовлят (на 1000 живонароджених), дівчатка",
    source: "World Bank (SP.DYN.IMRT.FE.IN)",
    interval: "[5; 7)",
    average: "5,66 ‰",
    trendLabel: "Позитивний (зниження показника)",
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [6.2, 6.1, 6.0, 5.8, 5.5, 5.4, 5.4, 5.4, 5.4, 5.4],
    unit: "на 1000",
    conclusion: "У 2015–2024 рр. за показником смертності немовлят серед дівчаток рівень економічної безпеки Чилі був на незадовільному рівні, бо належав до інтервалу [5; 7). Тенденція була до падіння (зниження смертності), тобто тренд позитивний."
  },
  {
    id: "infant-male",
    category: "unsatisfactory",
    badgeText: "Незадовільний рівень",
    badgeClass: "badge-unsatisfactory",
    boxClass: "",
    title: "5. Смертність немовлят (на 1000 живонароджених), хлопчики",
    source: "World Bank (SP.DYN.IMRT.MA.IN)",
    interval: "[5; 7)",
    average: "6,62 ‰",
    trendLabel: "Позитивний (зниження показника)",
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [7.4, 7.2, 7.0, 6.8, 6.5, 6.3, 6.2, 6.3, 6.3, 6.2],
    unit: "на 1000",
    conclusion: "У 2015–2024 рр. за показником смертності немовлят серед хлопчиків рівень економічної безпеки Чилі був на незадовільному рівні, бо належав до інтервалу [5; 7). Тенденція була до падіння (зниження смертності), тобто тренд позитивний."
  },
  {
    id: "coverage",
    category: "optimal",
    badgeText: "Оптимальний рівень",
    badgeClass: "badge-optimal",
    boxClass: "optimal",
    title: "6. Коефіцієнт покриття імпорту експортом (разів)",
    source: "Розраховано за World Bank (NE.EXP.GNFS.ZS / NE.IMP.GNFS.ZS)",
    interval: "[1; 1,2]",
    average: "1,024 раза",
    trendLabel: "Позитивний (висхідний)",
    years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
    values: [0.992, 1.023, 0.962, 0.937, 1.167, 0.973, 0.899, 1.029, 1.116, 1.136],
    unit: "разів",
    conclusion: "У 2016–2025 рр. за показником коефіцієнта покриття імпорту експортом середній рівень економічної безпеки Чилі був на оптимальному рівні, бо належав до інтервалу [1; 1,2]. Тенденція була до зростання, тобто тренд позитивний."
  },
  {
    id: "rnd",
    category: "danger",
    badgeText: "Абсолютна небезпека",
    badgeClass: "badge-danger",
    boxClass: "danger",
    title: "7. Витрати на дослідження та розробки (% ВВП)",
    source: "World Bank (GB.XPD.RSDV.GD.ZS)",
    interval: "(0; 0,5)",
    average: "0,368 % ВВП",
    trendLabel: "Негативний (спадний)",
    years: [2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022],
    values: [0.390, 0.377, 0.383, 0.371, 0.357, 0.369, 0.342, 0.335, 0.361, 0.392],
    unit: "% ВВП",
    conclusion: "У 2013–2022 рр. за показником витрат на дослідження та розробки (% ВВП) рівень економічної безпеки Чилі перебував на рівні абсолютної небезпеки, бо належав до інтервалу (0; 0,5). Загальна тенденція за період була до падіння, тобто тренд негативний."
  },
  {
    id: "income-ratio",
    category: "danger",
    badgeText: "Абсолютна небезпека",
    badgeClass: "badge-danger",
    boxClass: "danger",
    title: "8. Співвідношення доходів найбагатших 10% і найбідніших 10% (разів)",
    source: "Розраховано за World Bank (SI.DST.10TH.10 / SI.DST.FRST.10)",
    interval: "(7; ∞)",
    average: "19,43 раза",
    trendLabel: "Позитивний (скорочення нерівності)",
    years: [2003, 2006, 2009, 2011, 2013, 2015, 2017, 2020, 2022, 2024],
    values: [29.571, 21.222, 20.211, 19.000, 18.190, 16.727, 16.773, 21.941, 15.727, 14.913],
    unit: "разів",
    conclusion: "У 2003–2024 рр. за показником співвідношення доходів найбагатших 10% і найбідніших 10% населення рівень економічної безпеки Чилі перебував на рівні абсолютної небезпеки, бо належав до інтервалу (7; ∞). Проте тенденція була до падіння (скорочення розриву доходів), тобто тренд позитивний."
  },
  {
    id: "debt",
    category: "optimal",
    badgeText: "Оптимальний рівень",
    badgeClass: "badge-optimal",
    boxClass: "optimal",
    title: "9. Загальний борг центрального уряду (% ВВП)",
    source: "World Bank (GC.DOD.TOTL.GD.ZS)",
    interval: "[0; 20]",
    average: "13,86 % ВВП",
    trendLabel: "Позитивний (зниження боргу)",
    years: [1995, 1996, 1997, 1998, 1999, 2000],
    values: [17.284, 14.584, 12.780, 12.115, 13.277, 13.146],
    unit: "% ВВП",
    conclusion: "У 1995–2000 рр. за показником загального боргу центрального уряду (% ВВП) рівень економічної безпеки Чилі перебував на оптимальному рівні, бо належав до інтервалу [0; 20]. Тенденція була до падіння (зменшення боргового навантаження), тобто тренд позитивний."
  }
];

function computeLinearTrend(years, values) {
  const n = years.length;
  const sumX = years.reduce((a, b) => a + b, 0);
  const sumY = values.reduce((a, b) => a + b, 0);
  const sumXY = years.reduce((acc, x, i) => acc + x * values[i], 0);
  const sumXX = years.reduce((acc, x) => acc + x * x, 0);

  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  const meanY = sumY / n;
  const ssTot = values.reduce((acc, y) => acc + Math.pow(y - meanY, 2), 0);
  const ssRes = values.reduce((acc, y, i) => {
    const pred = slope * years[i] + intercept;
    return acc + Math.pow(y - pred, 2);
  }, 0);
  const r2 = ssTot === 0 ? 1 : 1 - ssRes / ssTot;

  const trendValues = years.map(x => Number((slope * x + intercept).toFixed(4)));
  return { slope, intercept, r2, trendValues };
}

const chartInstances = [];

function renderIndicators(filter = "all") {
  const container = document.getElementById("indicators-container");
  if (!container) return;

  chartInstances.forEach(chart => chart.destroy());
  chartInstances.length = 0;
  container.innerHTML = "";

  const filtered = filter === "all"
    ? indicatorsData
    : indicatorsData.filter(item => item.category === filter);

  filtered.forEach(item => {
    const trend = computeLinearTrend(item.years, item.values);
    const sign = trend.intercept >= 0 ? "+" : "-";
    const eqText = `y = ${trend.slope.toFixed(4).replace(".", ",")}x ${sign} ${Math.abs(trend.intercept).toFixed(2).replace(".", ",")} | R² = ${trend.r2.toFixed(4).replace(".", ",")}`;

    const section = document.createElement("section");
    section.className = "indicator-section";

    const tableHeaders = item.years.map(y => `<th class="num">${y}</th>`).join("") + `<th class="num">Середнє</th>`;
    const tableCells = item.values.map(v => `<td class="num">${v.toFixed(3).replace(/\.?0+$/, "").replace(".", ",")}</td>`).join("") +
      `<td class="num"><strong>${item.average}</strong></td>`;

    section.innerHTML = `
      <div class="indicator-header">
        <div>
          <h3 class="indicator-title">${item.title}</h3>
          <div class="indicator-meta">
            <span>Джерело: <strong>${item.source}</strong></span>
            <span>·</span>
            <span>Пороговий інтервал: <strong>${item.interval}</strong></span>
            <span>·</span>
            <span>Тренд: <strong>${item.trendLabel}</strong></span>
          </div>
        </div>
        <span class="badge ${item.badgeClass}">${item.badgeText}</span>
      </div>

      <div class="indicator-grid">
        <div>
          <div class="table-wrapper">
            <table>
              <thead>
                <tr>${tableHeaders}</tr>
              </thead>
              <tbody>
                <tr>${tableCells}</tr>
              </tbody>
            </table>
          </div>
          <div class="conclusion-box ${item.boxClass}">
            ${item.conclusion}
          </div>
        </div>
        <div>
          <div class="chart-box">
            <canvas id="chart-${item.id}"></canvas>
          </div>
          <div style="text-align: center; font-size: 0.82rem; color: var(--text-muted); margin-top: 6px;">
            Лінійний тренд: <strong>${eqText}</strong>
          </div>
        </div>
      </div>
    `;

    container.appendChild(section);

    const ctx = document.getElementById(`chart-${item.id}`).getContext("2d");
    const isDanger = item.category === "danger";
    const lineColor = isDanger ? "#d52b1e" : "#0039a6";

    const chart = new Chart(ctx, {
      type: "line",
      data: {
        labels: item.years,
        datasets: [
          {
            label: `Фактичне значення (${item.unit})`,
            data: item.values,
            borderColor: lineColor,
            backgroundColor: lineColor,
            borderWidth: 2.5,
            pointRadius: 4,
            pointHoverRadius: 6,
            tension: 0.35,
            fill: false
          },
          {
            label: "Лінія тренду",
            data: trend.trendValues,
            borderColor: "#64748b",
            borderWidth: 1.8,
            borderDash: [6, 5],
            pointRadius: 0,
            pointHoverRadius: 0,
            tension: 0,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              boxWidth: 14,
              font: { size: 11 }
            }
          },
          tooltip: {
            mode: "index",
            intersect: false
          }
        },
        scales: {
          x: {
            grid: { display: false }
          },
          y: {
            beginAtZero: false,
            grid: { color: "#e2e8f0" }
          }
        }
      }
    });

    chartInstances.push(chart);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderIndicators("all");

  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderIndicators(btn.dataset.filter);
    });
  });
});
