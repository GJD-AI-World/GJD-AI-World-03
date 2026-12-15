"use strict";

(() => {
  const page = document.querySelector(".activity-page");
  const period = page.querySelector("[data-activity-period]");
  const chart = page.querySelector("[data-activity-chart]");
  const numbers = [...page.querySelectorAll(".activity-stat-number")];
  const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");

  const monthlyHours = [
    ["Jan", 39, 6], ["Feb", 31, 4], ["Mar", 47, 5],
    ["Apr", 35, 7], ["May", 43, 8], ["Jun", 36, 4],
    ["Jul", 33, 5], ["Aug", 27, 4], ["Sep", 40, 6],
    ["Oct", 38, 6], ["Nov", 45, 7], ["Dec", 25, 4],
  ];
  const quarterlyHours = Array.from({ length: 4 }, (_, index) => {
    const quarter = monthlyHours.slice(index * 3, index * 3 + 3);
    const designHours = quarter.reduce((total, [, hours]) => total + hours, 0);
    const developmentHours = quarter.reduce((total, [, , hours]) => total + hours, 0);
    return [`Q${index + 1}`, designHours, developmentHours];
  });

  function renderChart() {
    const quarterly = period.value === "quarter";
    const hours = quarterly ? quarterlyHours : monthlyHours;
    const maximum = quarterly ? 150 : 60;
    const rows = [maximum, maximum * 2 / 3, maximum / 3, 0];

    chart.innerHTML = `
      <div class="activity-chart-rows" aria-hidden="true">
        ${rows.map(value => `<div><span>${value}</span></div>`).join("")}
      </div>
      <ul class="activity-chart-columns" style="--chart-columns: ${hours.length}">
        ${hours.map(([label, design, development], index) => {
          const description = `${label}: ${design} UI/UX Design hours, ${development} Development hours`;
          return `<li aria-label="${description}" title="${description}" style="--column-order: ${index}; --design-height: ${design / maximum * 100}%; --development-height: ${development / maximum * 100}%">
            <div class="activity-column-plot" aria-hidden="true">
              <span class="activity-column-design"></span>
              <span class="activity-column-development"></span>
            </div>
            <span class="activity-column-label" aria-hidden="true">${label}</span>
          </li>`;
        }).join("")}
      </ul>`;
  }

  const totals = numbers.map(number => Number(number.textContent));
  const slot = Number.parseFloat(getComputedStyle(numbers[0]).getPropertyValue("--stat-slot"));
  let frame;
  let startedAt;
  let previousStep = -1;

  function animateNumbers(now) {
    startedAt ??= now;
    const elapsed = now - startedAt;
    const step = Math.floor(elapsed / 85);
    if (step !== previousStep) {
      const active = Math.floor(elapsed / slot) % numbers.length;
      const shuffling = elapsed % slot < 1100;
      numbers.forEach((number, index) => {
        const total = totals[index];
        const value = index === active && shuffling
          ? Math.round(total * (.55 + Math.random() * .9))
          : total;
        number.textContent = value;
      });
      previousStep = step;
    }
    frame = requestAnimationFrame(animateNumbers);
  }

  function updateMotion() {
    cancelAnimationFrame(frame);
    numbers.forEach((number, index) => { number.textContent = totals[index]; });
    startedAt = undefined;
    previousStep = -1;
    if (!motionPreference.matches) frame = requestAnimationFrame(animateNumbers);
  }

  period.addEventListener("change", renderChart);
  motionPreference.addEventListener("change", updateMotion);

  renderChart();
  period.hidden = false;
  updateMotion();
})();
