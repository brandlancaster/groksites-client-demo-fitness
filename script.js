(function () {
  document.documentElement.classList.add("js");

  var btn = document.querySelector(".menu-btn");
  var menu = document.getElementById("menu");
  if (btn && menu) {
    var close = function () {
      menu.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    };
    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", close);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        close();
        btn.focus();
      }
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  function escapeText(s) {
    return String(s).replace(/[<>&"]/g, "");
  }

  function bindSampleForm(formId, msgId) {
    var form = document.getElementById(formId);
    var msg = document.getElementById(msgId);
    if (!form || !msg) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var nameField = form.querySelector("[name='name']");
      var name = nameField ? nameField.value.trim() : "";
      msg.innerHTML =
        "<strong>Thanks" +
        (name ? ", " + escapeText(name) : "") +
        " — this is a sample confirmation.</strong><br>The form isn’t connected, so nothing was sent. On a live site, the studio would receive this request.";
      msg.classList.add("show");
      msg.setAttribute("role", "status");
      form.reset();
      msg.focus && msg.focus();
      msg.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }

  bindSampleForm("trial-form", "trial-form-msg");
  bindSampleForm("visit-form", "visit-form-msg");

  var grid = document.getElementById("schedule");
  var filters = document.querySelectorAll(".day-filters [data-day]");
  if (grid && filters.length) {
    filters.forEach(function (btnEl) {
      btnEl.addEventListener("click", function () {
        var day = btnEl.getAttribute("data-day");
        filters.forEach(function (b) {
          b.setAttribute("aria-pressed", b === btnEl ? "true" : "false");
        });
        var days = grid.querySelectorAll(".sched-day");
        if (day === "all") {
          grid.classList.remove("is-filtered");
          days.forEach(function (d) { d.classList.remove("is-on"); });
        } else {
          grid.classList.add("is-filtered");
          days.forEach(function (d) {
            d.classList.toggle("is-on", d.getAttribute("data-day") === day);
          });
        }
      });
    });
  }

  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && els.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("in"); });
  }
})();
