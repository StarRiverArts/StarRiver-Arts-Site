(() => {
  const root = document.documentElement;
  const toggle = document.querySelector("[data-lang-toggle]");
  const page = document.body.getAttribute("data-page");

  function setLanguage(value) {
    const lang = value === "en" ? "en" : "zh";
    root.classList.remove("lang-zh", "lang-en");
    root.classList.add(`lang-${lang}`);
    root.lang = lang === "zh" ? "zh-TW" : "en";
    try {
      localStorage.setItem("sr-lang", lang);
    } catch (error) {
      void error;
    }
  }

  let saved = "zh";
  try {
    saved = localStorage.getItem("sr-lang") || "zh";
  } catch (error) {
    void error;
  }
  setLanguage(saved);

  if (toggle) {
    toggle.addEventListener("click", () => {
      setLanguage(root.classList.contains("lang-zh") ? "en" : "zh");
    });
  }

  if (page) {
    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.getAttribute("data-nav") === page) {
        link.setAttribute("aria-current", "page");
      }
    });
  }

  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-current-year]").forEach((node) => {
    node.textContent = year;
  });

  document.querySelectorAll(".museum-footer").forEach((footer) => {
    if (footer.querySelector("[data-site-collaboration]")) return;
    const credit = document.createElement("p");
    credit.className = "museum-collaboration";
    credit.setAttribute("data-site-collaboration", "");
    const zh = document.createElement("span");
    zh.className = "zh";
    zh.textContent = "網站由 StarRiver Arts 規劃與主導。程式架構、介面及大部分功能由 AI Agent 開發，部分文字由 AI 生成或輔助撰寫。此說明僅適用於網站本身。";
    const en = document.createElement("span");
    en.className = "en";
    en.textContent = "This website is planned and directed by StarRiver Arts. Its software architecture, interface, and most functionality are developed by AI agents; some text is AI-generated or AI-assisted. This disclosure applies to the website itself.";
    credit.append(zh, en);
    footer.appendChild(credit);
  });
})();
