(() => {
  "use strict";

  const root = document.documentElement;
  const languageButton = document.getElementById("languageToggle");
  const themeButton = document.getElementById("themeToggle");
  const menuButton = document.getElementById("menuToggle");
  const navigation = document.getElementById("primaryNav");
  const copyButton = document.getElementById("copyExample");
  const copyStatus = document.getElementById("copyStatus");
  const exampleCode = document.getElementById("exampleCode");

  let language = "ar";

  function setLanguage(nextLanguage) {
    language = nextLanguage;
    root.lang = language;
    root.dir = language === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-ar][data-fr]").forEach((element) => {
      element.textContent = element.dataset[language];
    });

    document.querySelectorAll("[data-ar-label][data-fr-label]").forEach((element) => {
      element.setAttribute("aria-label", element.dataset[`${language}Label`]);
    });

    languageButton.textContent = language === "ar" ? "FR" : "AR";
    languageButton.setAttribute(
      "aria-label",
      language === "ar" ? "Switch to French" : "Passer en arabe"
    );

    if (copyStatus) copyStatus.textContent = "";
    try { localStorage.setItem("af-starter-language", language); } catch (_) {}
  }

  languageButton.addEventListener("click", () => {
    setLanguage(language === "ar" ? "fr" : "ar");
  });

  themeButton.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    if (nextTheme === "dark") root.dataset.theme = "dark";
    else delete root.dataset.theme;
    try { localStorage.setItem("af-starter-theme", nextTheme); } catch (_) {}
  });

  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });

  copyButton.addEventListener("click", async () => {
    const text = exampleCode.textContent;
    try {
      await navigator.clipboard.writeText(text);
      copyStatus.textContent = language === "ar" ? "تم نسخ الكود!" : "Code copié !";
    } catch (_) {
      copyStatus.textContent = language === "ar"
        ? "تعذر النسخ تلقائياً. حدّد الكود وانسخه يدوياً."
        : "Copie automatique indisponible. Sélectionnez et copiez le code manuellement.";
    }
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  try {
    const savedLanguage = localStorage.getItem("af-starter-language");
    const savedTheme = localStorage.getItem("af-starter-theme");
    if (savedTheme === "dark") root.dataset.theme = "dark";
    if (savedLanguage === "fr") setLanguage("fr");
  } catch (_) {}
})();
