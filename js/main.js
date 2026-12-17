(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    highlightActiveLink();
    initLeadForm();
  });

  function initMobileNav() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var nav = header.querySelector(".nav");
    if (!nav) return;
    var toggle = document.createElement("button");
    toggle.className = "nav-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Открыть меню");
    toggle.setAttribute("aria-expanded", "false");
    toggle.innerHTML = "&#9776;";
    var inner = header.querySelector(".header-inner");
    if (!inner) return;
    inner.insertBefore(toggle, nav);
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function highlightActiveLink() {
    var page = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav a").forEach(function (a) {
      var href = a.getAttribute("href");
      if (href === page) a.classList.add("active");
    });
  }

  function initLeadForm() {
    var form = document.querySelector(".lead-form");
    if (!form) return;
    var result = form.querySelector(".form-result");
    if (!result) {
      result = document.createElement("div");
      result.className = "form-result";
      form.appendChild(result);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (form.querySelector("[name=name]") || {}).value || "";
      var org = (form.querySelector("[name=organization]") || {}).value || "";
      var phone = (form.querySelector("[name=phone]") || {}).value || "";
      var email = (form.querySelector("[name=email]") || {}).value || "";
      var edition = (form.querySelector("[name=edition]") || {}).value || "";
      var msg = (form.querySelector("[name=message]") || {}).value || "";
      var consent = form.querySelector("[name=consent]");
      if (consent && !consent.checked) {
        showResult("err", "Для отправки заявки необходимо согласие на обработку персональных данных.");
        return;
      }
      if (!name.trim()) {
        showResult("err", "Укажите ваше имя.");
        return;
      }
      if (!email.trim()) {
        showResult("err", "Укажите email для связи.");
        return;
      }

      var lines = ["Заявка с сайта ИТ-Учёт.Офис", "Имя: " + name.trim()];
      if (edition) lines.push("Интересующая редакция: " + edition);
      if (org.trim()) lines.push("Организация: " + org.trim());
      if (phone.trim()) lines.push("Телефон: " + phone.trim());
      if (email.trim()) lines.push("Email: " + email.trim());
      if (msg.trim()) lines.push("Что автоматизировать: " + msg.trim());
      lines.push("Согласие на обработку ПДн: да");
      var text = lines.join("\n");

      var ta = document.createElement("textarea");
      ta.readOnly = true;
      ta.value = text;
      var copyBtn = document.createElement("button");
      copyBtn.className = "btn btn-primary";
      copyBtn.type = "button";
      copyBtn.textContent = "Скопировать текст";
      var tgBtn = document.createElement("a");
      tgBtn.className = "btn btn-ghost";
      tgBtn.href = "https://t.me/IT_uchet_bot?text=" + encodeURIComponent(text);
      tgBtn.target = "_blank";
      tgBtn.rel = "noopener";
      tgBtn.textContent = "Открыть Telegram-бота";
      tgBtn.style.borderColor = "#b9cbdc";
      tgBtn.style.color = "var(--primary)";

      result.innerHTML = "";
      result.appendChild(document.createTextNode(
        "Заявка сформирована. Откройте Telegram-бота, нажмите /start и отправьте сообщение — текст уже подготовлен и вставлен в поле ввода. Заявка будет передана менеджеру после отправки."));
      result.appendChild(ta);
      var row = document.createElement("div");
      row.className = "copy-row";
      row.appendChild(copyBtn);
      row.appendChild(tgBtn);
      result.appendChild(row);

      copyBtn.addEventListener("click", function () {
        ta.select();
        ta.setSelectionRange(0, 99999);
        var done = false;
        try {
          done = document.execCommand("copy");
        } catch (err) {
          done = false;
        }
        if (!done && navigator.clipboard) {
          navigator.clipboard.writeText(text).then(function () { done = true; });
        }
        copyBtn.textContent = done ? "Скопировано" : "Скопируйте вручную (Ctrl+C)";
      });

      showResult("ok", null, true);
    });

    function showResult(type, message, keep) {
      result.className = "form-result " + type;
      if (!keep) {
        result.textContent = message;
      }
      result.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
})();
