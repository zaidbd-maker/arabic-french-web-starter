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

  let language = root.lang === "fr" ? "fr" : "ar";

  function updateControlLabels() {
    if (languageButton) {
      languageButton.textContent = language === "ar" ? "FR" : "AR";
      languageButton.setAttribute(
        "aria-label",
        language === "ar" ? "Switch to French" : "Passer en arabe"
      );
    }

    if (themeButton) {
      const isDark = root.dataset.theme === "dark";
      const label = language === "ar"
        ? (isDark ? "التبديل إلى السمة الفاتحة" : "التبديل إلى السمة الداكنة")
        : (isDark ? "Passer au thème clair" : "Passer au thème sombre");
      themeButton.setAttribute("aria-label", label);
      themeButton.title = label;
    }

    if (navigation) {
      navigation.setAttribute(
        "aria-label",
        language === "ar" ? "التنقل الرئيسي" : "Navigation principale"
      );
    }
  }

  function setLanguage(nextLanguage) {
    language = nextLanguage === "fr" ? "fr" : "ar";
    root.lang = language;
    root.dir = language === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-ar][data-fr]").forEach((element) => {
      element.textContent = element.dataset[language];
    });

    document.querySelectorAll("[data-ar-label][data-fr-label]").forEach((element) => {
      element.setAttribute("aria-label", element.dataset[`${language}Label`]);
    });

    document.title = language === "ar"
      ? "AF Starter — قالب عربي وفرنسي"
      : "AF Starter — Modèle arabe et français";
    updateControlLabels();

    if (copyStatus) copyStatus.textContent = "";
    try {
      localStorage.setItem("af-starter-language", language);
    } catch (_) {
      // Storage can be disabled without affecting language switching.
    }
  }

  function setTheme(theme) {
    if (theme === "dark") root.dataset.theme = "dark";
    else delete root.dataset.theme;
    updateControlLabels();

    try {
      localStorage.setItem("af-starter-theme", theme);
    } catch (_) {
      // Storage can be disabled without affecting theme switching.
    }
  }

  async function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(text);
      return;
    }

    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    let copied = false;
    try {
      field.select();
      copied = document.execCommand("copy");
    } finally {
      field.remove();
    }

    if (!copied) throw new Error("Clipboard copy was not available.");
  }

  if (languageButton) {
    languageButton.addEventListener("click", () => {
      setLanguage(language === "ar" ? "fr" : "ar");
    });
  }

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      setTheme(root.dataset.theme === "dark" ? "light" : "dark");
    });
  }

  function closeMenu() {
    if (!navigation || !menuButton) return;
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  if (copyButton && copyStatus && exampleCode) {
    copyButton.addEventListener("click", async () => {
      const text = exampleCode.textContent;
      try {
        await copyText(text);
        copyStatus.textContent = language === "ar" ? "تم نسخ الكود!" : "Code copié !";
      } catch (_) {
        copyStatus.textContent = language === "ar"
          ? "تعذر النسخ. جرّب تحديد الكود ونسخه يدوياً."
          : "Copie impossible. Sélectionnez et copiez le code manuellement.";
      }
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  let savedLanguage = language;
  let savedTheme = "light";
  try {
    savedLanguage = localStorage.getItem("af-starter-language") || language;
    savedTheme = localStorage.getItem("af-starter-theme") === "dark" ? "dark" : "light";
  } catch (_) {
    // The page remains usable when storage is disabled.
  }

  setTheme(savedTheme);
  setLanguage(savedLanguage);
})();
