/* PartPulse.eu Makeover V2 — Interactive ROI Payback Calculator & Launch Film Modal */
(function () {
  "use strict";

  function formatEUR(amount) {
    return new Intl.NumberFormat("en-IE", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0
    }).format(amount);
  }

  function initROICalculator() {
    var root = document.querySelector("[data-roi-calc]");
    if (!root) return;

    var downtimeHours = root.querySelector("#roi-downtime-hours");
    var hourlyCost = root.querySelector("#roi-hourly-cost");
    var annualSpend = root.querySelector("#roi-annual-spend");

    var outHours = root.querySelector("#roi-hours-val");
    var outCost = root.querySelector("#roi-cost-val");
    var outSpend = root.querySelector("#roi-spend-val");

    var outTotalSavings = root.querySelector("#roi-total-savings");
    var outDowntimeSavings = root.querySelector("#roi-downtime-savings");
    var outPurchasingSavings = root.querySelector("#roi-purchasing-savings");
    var outPayback = root.querySelector("#roi-payback-weeks");

    var SUITE_COST = 5900; // Factory Suite (V3 + Orders) EUR/site/year, unlimited users

    function update() {
      var hrs = Number(downtimeHours.value) || 0;
      var cost = Number(hourlyCost.value) || 0;
      var spend = Number(annualSpend.value) || 0;

      outHours.textContent = hrs + " hrs / mo";
      outCost.textContent = formatEUR(cost) + " / hr";
      outSpend.textContent = formatEUR(spend) + " / yr";

      // Conservative B2B assumptions: 10% downtime reduction + 5% spare-parts spend reduction
      var downtimeSaved = hrs * 12 * cost * 0.10;
      var purchasingSaved = spend * 0.05;
      var totalSaved = downtimeSaved + purchasingSaved;
      var paybackWeeks = totalSaved > 0 ? Math.max(1, Math.round((SUITE_COST / totalSaved) * 52)) : 52;

      outDowntimeSavings.textContent = formatEUR(downtimeSaved);
      outPurchasingSavings.textContent = formatEUR(purchasingSaved);
      outTotalSavings.textContent = formatEUR(totalSaved);
      outPayback.textContent = paybackWeeks <= 52
        ? "Pays for itself in ~" + paybackWeeks + " weeks"
        : "Custom ROI assessment recommended";
    }

    [downtimeHours, hourlyCost, annualSpend].forEach(function (el) {
      if (el) el.addEventListener("input", update);
    });
    update();
  }

  function initFilmModal() {
    var modal = document.querySelector("[data-film-modal]");
    if (!modal) return;
    var video = modal.querySelector("video");
    var openers = document.querySelectorAll("[data-open-film]");
    var closers = modal.querySelectorAll("[data-close-film]");

    function openModal() {
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      if (video) video.play().catch(function () {});
    }

    function closeModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      if (video) video.pause();
    }

    openers.forEach(function (btn) { btn.addEventListener("click", openModal); });
    closers.forEach(function (btn) { btn.addEventListener("click", closeModal); });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initROICalculator();
      initFilmModal();
    });
  } else {
    initROICalculator();
    initFilmModal();
  }
})();
