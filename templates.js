(() => {
  "use strict";

  const root = document.documentElement;
  const languageButton = document.getElementById("languageToggle");
  const themeButton = document.getElementById("themeToggle");
  const menuButton = document.getElementById("menuToggle");
  const navigation = document.getElementById("primaryNav");
  const dialog = document.getElementById("previewDialog");
  const frame = document.getElementById("previewFrame");
  const status = document.getElementById("templateStatus");
  let language = "ar";
  let activeTemplate = null;

  const e = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  function dual(ar, fr, tag = "span", className = "") {
    const classAttribute = className ? ` class="${e(className)}"` : "";
    return `<${tag}${classAttribute} data-ar="${e(ar)}" data-fr="${e(fr)}">${e(ar)}</${tag}>`;
  }

  const baseStyle = `
    *{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;font:16px/1.7 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif}
    a{color:inherit}button{font:inherit}.wrap{width:min(1120px,calc(100% - 40px));margin-inline:auto}
    .template-header{position:sticky;top:0;z-index:5;backdrop-filter:blur(14px);border-bottom:1px solid var(--line);background:var(--header)}
    .template-nav{min-height:72px;display:flex;align-items:center;gap:24px}.template-logo{font-size:1.2rem;font-weight:900;text-decoration:none}
    .template-links{display:flex;align-items:center;gap:22px;margin-inline-start:auto}.template-links a{text-decoration:none;font-size:.94rem}
    .template-tools{display:flex;align-items:center;gap:10px}.template-tools button,.template-menu{border:1px solid var(--line);border-radius:10px;padding:8px 13px;background:var(--card);color:var(--ink);cursor:pointer}
    .template-tools .template-lang{font-weight:800}.template-menu{display:none}.template-section{padding-block:76px}
    .template-kicker{display:inline-block;font-size:.8rem;font-weight:800;letter-spacing:.11em;text-transform:uppercase}
    h1,h2,h3,p{margin-block-start:0}h1{font-size:clamp(2.5rem,7vw,5.6rem);line-height:1.05;letter-spacing:-.04em}
    h2{font-size:clamp(1.8rem,4vw,3rem);line-height:1.15;letter-spacing:-.025em}h3{line-height:1.25}
    .template-button{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:10px 18px;border:0;border-radius:10px;text-decoration:none;font-weight:800;cursor:pointer}
    .template-button-primary{background:var(--accent);color:#fff}.template-button-quiet{border:1px solid var(--line);color:var(--ink);background:var(--card)}
    .template-header a:focus-visible,.template-header button:focus-visible,a:focus-visible,button:focus-visible{outline:3px solid #f59e0b;outline-offset:3px}
    .template-footer{padding:26px 0;border-top:1px solid var(--line);color:var(--muted);font-size:.92rem}
    .template-footer .wrap{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}
    @media(max-width:720px){.wrap{width:min(100% - 28px,1120px)}.template-nav{min-height:64px;gap:10px}.template-menu{display:block;margin-inline-start:auto}
      .template-links{display:none;position:absolute;inset-block-start:64px;inset-inline:0;padding:16px 22px;background:var(--card);border-bottom:1px solid var(--line);flex-direction:column;align-items:stretch}
      .template-links.is-open{display:flex}.template-tools{gap:6px}.template-tools button{padding:7px 10px}.template-section{padding-block:54px}.template-footer .wrap{flex-direction:column}}
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
  `;

  function commonHeader(template) {
    const links = template.links.map((item) =>
      `<a href="#${e(item.id)}">${dual(item.ar, item.fr)}</a>`
    ).join("");
    return `<header class="template-header"><div class="wrap template-nav">
      <a class="template-logo" href="#top">${dual(template.brandAr, template.brandFr)}</a>
      <button class="template-menu" type="button" aria-expanded="false" aria-controls="templateLinks"
        data-ar-label="فتح القائمة" data-fr-label="Ouvrir le menu" aria-label="فتح القائمة">☰</button>
      <nav class="template-links" id="templateLinks" aria-label="التنقل الرئيسي"
        data-ar-label="التنقل الرئيسي" data-fr-label="Navigation principale">${links}</nav>
      <div class="template-tools"><button class="template-lang" type="button" aria-label="التبديل إلى الفرنسية"
        data-ar-label="التبديل إلى الفرنسية" data-fr-label="Passer en arabe">FR</button></div>
    </div></header>`;
  }

  function commonFooter(template) {
    return `<footer class="template-footer"><div class="wrap"><span>© <span class="template-year"></span> ${dual(template.brandAr, template.brandFr)}</span>${dual(template.footerAr, template.footerFr)}</div></footer>`;
  }

  const templates = {
    business: {
      filename: "af-business-template.html",
      titleAr: "نوفا — حلول تنمو معك",
      titleFr: "Nova — Des solutions pour grandir",
      brandAr: "نوفا / NOVA",
      brandFr: "NOVA / نوفا",
      footerAr: "نحوّل الأفكار إلى أثر ملموس.",
      footerFr: "Nous transformons les idées en impact.",
      links: [
        { id: "about", ar: "من نحن", fr: "À propos" },
        { id: "services", ar: "خدماتنا", fr: "Services" },
        { id: "why", ar: "لماذا نوفا", fr: "Nos atouts" },
        { id: "contact", ar: "تواصل", fr: "Contact" }
      ],
      css: `
        .business{--paper:#f5f7fb;--card:#fff;--ink:#13213c;--muted:#66748b;--line:#e1e7f0;--header:#fffffff0;--accent:#2456d7;background:var(--paper);color:var(--ink)}
        .business .business-hero{position:relative;overflow:hidden;padding-block:105px;background:linear-gradient(120deg,#14213d,#2456d7);color:white}
        .business .business-hero:after{content:"";position:absolute;width:420px;aspect-ratio:1;border:1px solid #ffffff30;border-radius:50%;inset-inline-end:-100px;inset-block-start:-150px;box-shadow:0 0 0 55px #ffffff08,0 0 0 110px #ffffff06}
        .business .business-hero .wrap{position:relative;z-index:1}.business .business-hero h1{max-width:820px;margin-block:22px;color:white}
        .business .business-hero p{max-width:620px;color:#e3eafe;font-size:1.14rem}.business .template-kicker{color:#aac0ff}
        .business .template-button-primary{background:#fff;color:#173b99}.business .business-hero .template-button-quiet{color:#fff;border-color:#ffffff60;background:#ffffff12}
        .business .business-actions{display:flex;gap:12px;flex-wrap:wrap;margin-block-start:28px}.business .business-about{display:grid;grid-template-columns:1fr 1fr;gap:55px;align-items:center}
        .business .business-number{padding:36px;border-radius:24px;background:linear-gradient(140deg,#dce7ff,#f7f9ff);color:#1b3c91}
        .business .business-number strong{display:block;font-size:clamp(3rem,8vw,5.5rem);line-height:1}.business .business-number span{display:block;margin-block-start:16px}
        .business .business-copy{color:var(--muted)}.business .business-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-block-start:30px}
        .business .business-card{padding:26px;border:1px solid var(--line);border-radius:18px;background:var(--card);box-shadow:0 14px 40px #182b5010}
        .business .business-card b{display:grid;place-items:center;width:42px;height:42px;margin-block-end:18px;border-radius:12px;background:#edf2ff;color:var(--accent)}
        .business .business-card p{margin:0;color:var(--muted)}.business .business-why{background:#eaf0fb}
        .business .business-contact{display:flex;justify-content:space-between;align-items:center;gap:30px;padding:36px;border-radius:22px;background:#14213d;color:#fff}
        .business .business-contact p{margin:0;color:#d5def1}.business .business-contact h2{margin-block-end:8px}
        @media(max-width:760px){.business .business-hero{padding-block:76px}.business .business-about{grid-template-columns:1fr;gap:25px}.business .business-grid{grid-template-columns:1fr}.business .business-contact{align-items:flex-start;flex-direction:column}}
      `,
      markup: (t) => `${commonHeader(t)}<main id="top">
        <section class="business-hero"><div class="wrap"><span class="template-kicker">${dual("نحوّل الطموح إلى إنجاز", "De l’ambition à la réussite")}</span>
          ${dual("شريكك لبناء أعمال أكثر تأثيراً", "Votre partenaire pour une entreprise plus forte", "h1")}
          ${dual("نساعد الفرق الطموحة على تطوير استراتيجيتها وتجربة عملائها وحضورها الرقمي بخطوات واضحة.", "Nous aidons les équipes ambitieuses à faire évoluer leur stratégie, l’expérience client et leur présence numérique, avec clarté.", "p")}
          <div class="business-actions"><a class="template-button template-button-primary" href="#contact">${dual("ابدأ محادثة", "Parlons de votre projet")}</a><a class="template-button template-button-quiet" href="#services">${dual("اكتشف خدماتنا", "Découvrir nos services")}</a></div>
        </div></section>
        <section class="template-section wrap business-about" id="about"><div><span class="template-kicker">${dual("من نحن", "À propos")}</span>${dual("فريق واحد، هدف واضح", "Une équipe, un objectif clair", "h2")}${dual("في نوفا، نجمع التفكير الاستراتيجي بالتنفيذ العملي لنساعد المؤسسات على التقدم بثقة. نؤمن بالشراكة والشفافية والنتائج المستدامة.", "Chez Nova, nous associons réflexion stratégique et exécution concrète pour aider les organisations à avancer avec confiance. Nous croyons au partenariat, à la transparence et aux résultats durables.", "p", "business-copy")}</div>
          <div class="business-number"><strong>01</strong>${dual("حلول مصممة لتناسب أهدافك، لا قوالب جاهزة للجميع.", "Des solutions pensées pour vos objectifs, pas des recettes toutes faites.", "span")}</div>
        </section>
        <section class="template-section wrap" id="services"><span class="template-kicker">${dual("ما نقدمه", "Nos services")}</span>${dual("الخدمات التي تحرّك أعمالك", "Des services qui font avancer votre activité", "h2")}
          <div class="business-grid">${[
            ["استراتيجية الأعمال", "Stratégie d’entreprise", "نحدد الأولويات ونبني خطة عملية للنمو.", "Nous définissons vos priorités et un plan de croissance concret.", "01"],
            ["التجربة الرقمية", "Expérience numérique", "نصمم تجارب واضحة وسهلة لعملائك.", "Nous concevons des expériences simples et fluides pour vos clients.", "02"],
            ["هوية العلامة", "Identité de marque", "نساعدك على إيصال قيمة علامتك بثبات.", "Nous donnons à votre marque une voix claire et cohérente.", "03"]
          ].map(([ar, fr, descAr, descFr, number]) => `<article class="business-card"><b>${number}</b>${dual(ar, fr, "h3")}${dual(descAr, descFr, "p")}</article>`).join("")}</div>
        </section>
        <section class="template-section business-why" id="why"><div class="wrap"><span class="template-kicker">${dual("لماذا نوفا", "Pourquoi Nova")}</span>${dual("شراكة مبنية على الوضوح والثقة", "Un partenariat fondé sur la clarté et la confiance", "h2")}
          <div class="business-grid">${[
            ["خبرة متعددة التخصصات", "Expertises complémentaires", "من الفكرة إلى الإطلاق، يعمل فريقنا معك في كل مرحلة.", "De l’idée au lancement, notre équipe vous accompagne à chaque étape."],
            ["تعاون شفاف", "Collaboration transparente", "أهداف واضحة وتواصل مباشر وقرارات مفهومة.", "Des objectifs clairs, des échanges directs et des décisions compréhensibles."],
            ["أثر قابل للاستمرار", "Impact durable", "نركز على حلول عملية تنمو مع احتياجاتك.", "Nous privilégions des solutions concrètes qui évoluent avec vos besoins."]
          ].map(([ar, fr, descAr, descFr]) => `<article class="business-card">${dual(ar, fr, "h3")}${dual(descAr, descFr, "p")}</article>`).join("")}</div>
        </div></section>
        <section class="template-section wrap" id="contact"><div class="business-contact"><div>${dual("هل لديك مشروع قادم؟", "Un projet en préparation ?", "h2")}${dual("يسعدنا أن نسمع عن أهدافك ونفكر معك في الخطوة التالية.", "Parlons de vos objectifs et imaginons ensemble la prochaine étape.", "p")}</div><a class="template-button template-button-primary" href="mailto:bonjour@example.com">${dual("راسلنا", "Nous contacter")}</a></div></section>
      </main>${commonFooter(t)}`
    },
    portfolio: {
      filename: "af-portfolio-template.html",
      titleAr: "ليان — مصممة رقمية",
      titleFr: "Lina — Designer numérique",
      brandAr: "ليان. / L.",
      brandFr: "L. / ليان",
      footerAr: "أصمم أشياء مفيدة، بعناية.",
      footerFr: "Je crée des choses utiles, avec soin.",
      links: [
        { id: "about", ar: "نبذة", fr: "À propos" },
        { id: "skills", ar: "المهارات", fr: "Compétences" },
        { id: "projects", ar: "المشاريع", fr: "Projets" },
        { id: "contact", ar: "تواصل", fr: "Contact" }
      ],
      css: `
        .portfolio{--paper:#f8f6f2;--card:#fff;--ink:#242323;--muted:#77736d;--line:#e9e4dc;--header:#f8f6f2ed;--accent:#d45a38;background:var(--paper);color:var(--ink)}
        .portfolio .template-logo{letter-spacing:-.06em}.portfolio .portfolio-hero{padding-block:98px 72px}
        .portfolio .portfolio-hero .wrap{display:grid;grid-template-columns:1.15fr .85fr;gap:60px;align-items:center}
        .portfolio .template-kicker{color:var(--accent)}.portfolio .portfolio-hero h1{margin-block:18px}
        .portfolio .portfolio-hero p{max-width:580px;color:var(--muted);font-size:1.12rem}.portfolio .portfolio-portrait{position:relative;display:grid;place-items:center;min-height:360px;overflow:hidden;border-radius:48% 48% 25px 25px;background:linear-gradient(145deg,#edc9a7,#b4c6b8)}
        .portfolio .portfolio-portrait:before{content:"";position:absolute;width:195px;height:235px;inset-block-end:-18px;border-radius:48% 48% 8px 8px;background:linear-gradient(135deg,#253a4a,#17222d);box-shadow:inset 0 0 0 10px #ffffff20}
        .portfolio .portfolio-portrait:after{content:"✳";position:absolute;inset-block-start:34px;inset-inline-end:38px;color:#fff;font-size:4rem}
        .portfolio .portfolio-tag{position:absolute;inset-inline-start:18px;inset-block-end:20px;padding:8px 14px;border:1px solid #ffffff80;border-radius:99px;background:#ffffff55;backdrop-filter:blur(8px)}
        .portfolio .portfolio-about{display:grid;grid-template-columns:.7fr 1.3fr;gap:50px;border-block:1px solid var(--line)}
        .portfolio .portfolio-about p{max-width:680px;color:var(--muted);font-size:1.1rem}.portfolio .skill-list{display:flex;gap:10px;flex-wrap:wrap;margin-block-start:24px}
        .portfolio .skill-list span{padding:8px 14px;border:1px solid var(--line);border-radius:999px;background:var(--card);font-weight:700}
        .portfolio .project-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;margin-block-start:28px}
        .portfolio .project-card{overflow:hidden;border:1px solid var(--line);border-radius:18px;background:var(--card)}
        .portfolio .project-art{min-height:210px;display:grid;place-items:center;color:white;font-size:2rem;font-weight:900;letter-spacing:-.05em}
        .portfolio .project-card:nth-child(1) .project-art{background:linear-gradient(135deg,#326e6b,#a1c8b6)}
        .portfolio .project-card:nth-child(2) .project-art{background:linear-gradient(135deg,#df8b61,#f0c78a)}
        .portfolio .project-card:nth-child(3) .project-art{background:linear-gradient(135deg,#4c536f,#bbc3df)}
        .portfolio .project-card:nth-child(4) .project-art{background:linear-gradient(135deg,#69735a,#c9c09e)}
        .portfolio .project-copy{padding:20px}.portfolio .project-copy p{margin:0;color:var(--muted)}
        .portfolio .portfolio-contact{padding:34px;border-radius:20px;background:#252423;color:#fff}
        .portfolio .portfolio-contact p{color:#ded9d1}.portfolio .portfolio-contact .template-button-primary{background:#f0a184;color:#28211e}
        @media(max-width:760px){.portfolio .portfolio-hero{padding-block:65px}.portfolio .portfolio-hero .wrap{grid-template-columns:1fr;gap:28px}.portfolio .portfolio-portrait{min-height:260px;order:-1}
          .portfolio .portfolio-about{grid-template-columns:1fr;gap:12px}.portfolio .project-grid{grid-template-columns:1fr}}
      `,
      markup: (t) => `${commonHeader(t)}<main id="top">
        <section class="portfolio-hero"><div class="wrap"><div><span class="template-kicker">${dual("مصممة رقمية • الدار البيضاء", "Designer numérique • Casablanca")}</span>
          ${dual("أصمم تجارب رقمية تجعل الأمور أوضح.", "Je crée des expériences numériques qui clarifient les choses.", "h1")}
          ${dual("مرحباً، أنا ليان. أعمل مع فرق طموحة لتحويل الأفكار المعقدة إلى منتجات مفيدة وسهلة الاستخدام.", "Bonjour, moi c’est Lina. Je travaille avec des équipes ambitieuses pour transformer des idées complexes en produits utiles et faciles à utiliser.", "p")}
          <a class="template-button template-button-primary" href="#projects">${dual("شاهد أعمالي", "Voir mes projets")}</a>
        </div><div class="portfolio-portrait" role="img" aria-label="رسم تجريدي لشخصية" data-ar-label="رسم تجريدي لشخصية" data-fr-label="Illustration abstraite d’une personne"><span class="portfolio-tag">${dual("تفكير واضح، تصميم دافئ", "Clarté d’esprit, design chaleureux")}</span></div></div></section>
        <section class="template-section wrap portfolio-about" id="about"><div><span class="template-kicker">${dual("نبذة عني", "À propos")}</span>${dual("أوازن بين التفاصيل والصورة الكبيرة.", "Entre les détails et la vision d’ensemble.", "h2")}</div>
          <div>${dual("أؤمن أن التصميم الجيد لا يكتفي بأن يبدو جميلاً؛ بل يجعل المهمة أبسط ويترك مساحة لما يهم. خلال السنوات الماضية تعاونت مع فرق في التعليم والتجارة والخدمات الرقمية.", "Pour moi, un bon design ne se contente pas d’être beau : il simplifie les usages et laisse de la place à l’essentiel. Ces dernières années, j’ai collaboré avec des équipes dans l’éducation, le commerce et les services numériques.", "p")}
            <div class="skill-list"><span>UX / UI</span><span>${dual("بحث المستخدم", "Recherche utilisateur")}</span><span>${dual("أنظمة التصميم", "Design systems")}</span><span>Prototypage</span><span>${dual("تعاون الفرق", "Collaboration")}</span></div>
          </div>
        </section>
        <section class="template-section wrap" id="skills"><span class="template-kicker">${dual("ما أقدمه", "Mon approche")}</span>${dual("من السؤال الصحيح إلى تجربة متكاملة", "De la bonne question à une expérience complète", "h2")}
          <div class="skill-list"><span>${dual("استكشاف المشكلة", "Exploration du problème")}</span><span>${dual("هندسة المعلومات", "Architecture de l’information")}</span><span>${dual("تصميم الواجهات", "Design d’interface")}</span><span>${dual("النماذج الأولية", "Prototypage")}</span><span>${dual("التسليم والتوثيق", "Livraison et documentation")}</span></div>
        </section>
        <section class="template-section wrap" id="projects"><span class="template-kicker">${dual("مختارات", "Sélection")}</span>${dual("مشاريع صنعت فرقاً", "Des projets qui font la différence", "h2")}
          <div class="project-grid">${[
            ["مساحة تعلّم", "Espace d’apprentissage", "تجربة تعليمية تساعد المتعلمين على متابعة تقدمهم.", "Une expérience pédagogique pour suivre ses progrès.", "LEARN"],
            ["سوق محلي", "Marché local", "رحلة شراء أقصر للمنتجات المصنوعة محلياً.", "Un parcours d’achat simple pour les produits locaux.", "LOCAL"],
            ["لوحة بيانات", "Tableau de bord", "معلومات أوضح لاتخاذ قرارات يومية أفضل.", "Des informations claires pour de meilleures décisions.", "INSIGHT"],
            ["صحة يومية", "Bien-être au quotidien", "أدوات عملية لبناء عادات صحية مستدامة.", "Des outils concrets pour des habitudes durables.", "BALANCE"]
          ].map(([ar, fr, descAr, descFr, mark]) => `<article class="project-card"><div class="project-art" aria-hidden="true">${mark}</div><div class="project-copy">${dual(ar, fr, "h3")}${dual(descAr, descFr, "p")}</div></article>`).join("")}</div>
        </section>
        <section class="template-section wrap" id="contact"><div class="portfolio-contact">${dual("هل تعمل على فكرة مفيدة؟", "Vous travaillez sur une idée utile ?", "h2")}${dual("أحب التعاون مع أشخاص يؤمنون أن التفاصيل الصغيرة تصنع تجربة أفضل.", "J’aime collaborer avec des personnes convaincues que les petits détails créent de meilleures expériences.", "p")}<a class="template-button template-button-primary" href="mailto:bonjour@example.com">${dual("تواصل معي", "Me contacter")}</a></div></section>
      </main>${commonFooter(t)}`
    },
    restaurant: {
      filename: "af-restaurant-template.html",
      titleAr: "دار الزيتون — مطبخ مغاربي",
      titleFr: "Dar Zitoun — Cuisine du Maghreb",
      brandAr: "دار الزيتون",
      brandFr: "Dar Zitoun",
      footerAr: "نكهات من البيت، تُقدّم بمحبة.",
      footerFr: "Des saveurs maison, servies avec amour.",
      links: [
        { id: "story", ar: "قصتنا", fr: "Notre histoire" },
        { id: "menu", ar: "القائمة", fr: "La carte" },
        { id: "hours", ar: "المواعيد", fr: "Horaires" },
        { id: "location", ar: "الموقع", fr: "Adresse" }
      ],
      css: `
        .restaurant{--paper:#faf5eb;--card:#fffdf8;--ink:#28271f;--muted:#746f60;--line:#e9dfcb;--header:#faf5ebed;--accent:#a4412d;background:var(--paper);color:var(--ink)}
        .restaurant .template-logo{font-family:Georgia,serif}.restaurant .restaurant-hero{position:relative;overflow:hidden;min-height:510px;display:grid;align-items:center;color:#fff;background:linear-gradient(90deg,#1d2419e8,#29311f88),radial-gradient(ellipse at 75% 40%,#bc7a3d,#463122 52%,#20261e)}
        .restaurant .restaurant-hero:before,.restaurant .restaurant-hero:after{content:"";position:absolute;border:1px solid #ffffff32;border-radius:50%;width:360px;height:360px;inset-inline-end:10%;inset-block-start:50%;transform:translateY(-50%)}
        .restaurant .restaurant-hero:after{width:280px;height:280px}.restaurant .restaurant-hero .wrap{position:relative;z-index:1}
        .restaurant .template-kicker{color:#f2ca8b}.restaurant .restaurant-hero h1{max-width:700px;margin-block:18px;color:#fff;font-family:Georgia,serif}
        .restaurant .restaurant-hero p{max-width:570px;color:#f4ead8;font-size:1.12rem}.restaurant .restaurant-actions{display:flex;gap:12px;flex-wrap:wrap;margin-block-start:24px}
        .restaurant .template-button-primary{background:#d39a55;color:#281f16}.restaurant .restaurant-actions .template-button-quiet{color:#fff;border-color:#ffffff70;background:#ffffff10}
        .restaurant .restaurant-story{display:grid;grid-template-columns:1fr 1fr;gap:55px;align-items:center}
        .restaurant .restaurant-art{min-height:300px;display:grid;place-items:center;border-radius:48% 48% 22px 22px;background:radial-gradient(circle at 50% 42%,#ead4a6 0 24%,#b86e39 25% 27%,#f3e4c4 28% 42%,#879260 43% 45%,#485638 46%);color:#fff;font-family:Georgia,serif;font-size:2rem;text-shadow:0 2px 6px #0008}
        .restaurant .restaurant-story p{color:var(--muted)}.restaurant .menu-heading{text-align:center}.restaurant .menu-categories{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-block-start:30px}
        .restaurant .menu-category{padding:24px;border:1px solid var(--line);border-radius:18px;background:var(--card)}
        .restaurant .menu-item{padding-block:15px;border-block-end:1px dashed var(--line)}.restaurant .menu-item:last-child{border:0}
        .restaurant .menu-item-head{display:flex;justify-content:space-between;gap:10px;font-weight:800}.restaurant .menu-item p{margin:4px 0 0;color:var(--muted);font-size:.9rem}
        .restaurant .visit-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}.restaurant .visit-card{padding:28px;border-radius:18px;background:var(--card);border:1px solid var(--line)}
        .restaurant .hours-line{display:flex;justify-content:space-between;gap:12px;padding-block:8px;border-block-end:1px solid var(--line)}
        .restaurant .location-panel{display:grid;place-items:center;min-height:240px;border-radius:18px;background:repeating-linear-gradient(45deg,#ebe2d0,#ebe2d0 10px,#f6efdf 10px,#f6efdf 20px);color:#665b46;text-align:center}
        .restaurant .location-panel strong{font-size:2rem}.restaurant .restaurant-contact{color:var(--muted)}
        @media(max-width:760px){.restaurant .restaurant-hero{min-height:430px}.restaurant .restaurant-story,.restaurant .visit-grid{grid-template-columns:1fr}.restaurant .restaurant-art{min-height:230px;order:-1}.restaurant .menu-categories{grid-template-columns:1fr}}
      `,
      markup: (t) => `${commonHeader(t)}<main id="top">
        <section class="restaurant-hero"><div class="wrap"><span class="template-kicker">${dual("مطبخ مغاربي • الدار البيضاء", "Cuisine du Maghreb • Casablanca")}</span>
          ${dual("نكهات تجمعنا حول المائدة", "Des saveurs qui nous rassemblent", "h1")}
          ${dual("وصفات بيتية، مكونات موسمية، ووقت جميل تشاركه مع من تحب.", "Des recettes maison, des ingrédients de saison et de beaux moments à partager.", "p")}
          <div class="restaurant-actions"><a class="template-button template-button-primary" href="#menu">${dual("اكتشف القائمة", "Découvrir la carte")}</a><a class="template-button template-button-quiet" href="tel:+212500000000">${dual("احجز طاولتك", "Réserver une table")}</a></div>
        </div></section>
        <section class="template-section wrap restaurant-story" id="story"><div class="restaurant-art" role="img" aria-label="طبق مغاربي مرسوم بألوان دافئة" data-ar-label="طبق مغاربي مرسوم بألوان دافئة" data-fr-label="Illustration d’un plat du Maghreb aux tons chaleureux"><span>دار الزيتون</span></div>
          <div><span class="template-kicker">${dual("أهلاً بكم في دار الزيتون", "Bienvenue chez Dar Zitoun")}</span>${dual("طعم البيت، بروح المدينة.", "Le goût de la maison, l’esprit de la ville.", "h2")}
            ${dual("بدأت حكايتنا من وصفات العائلة وكرم الضيافة. نقدّم أطباقاً مغاربية محضرة يومياً بمكونات طازجة، في مكان يرحب بالجميع.", "Notre histoire commence avec des recettes familiales et le plaisir de recevoir. Nous préparons chaque jour une cuisine du Maghreb avec des produits frais, dans un lieu ouvert à tous.", "p")}
            <a class="template-button template-button-quiet" href="#location">${dual("اعرف طريقك إلينا", "Nous trouver")}</a>
          </div>
        </section>
        <section class="template-section wrap" id="menu"><div class="menu-heading"><span class="template-kicker">${dual("من قائمتنا", "À la carte")}</span>${dual("أطباق بسيطة، مليئة بالنكهة", "Des plats simples et pleins de saveurs", "h2")}</div>
          <div class="menu-categories">${[
            ["مقبلات", "Entrées", [
              ["حريرة الدار", "Harira maison", "شوربة طماطم وعدس مع أعشاب طازجة.", "Soupe de tomates et lentilles aux herbes fraîches.", "38 د.م", "38 MAD"],
              ["سلطة مشوية", "Salade méchouia", "فلفل وطماطم مشويان بزيت الزيتون.", "Poivrons et tomates grillés à l’huile d’olive.", "42 د.م", "42 MAD"]
            ]],
            ["الأطباق الرئيسية", "Plats", [
              ["طاجين الخضار", "Tajine de légumes", "خضار موسمية مطهوة بتأنٍ وتوابل الدار.", "Légumes de saison mijotés aux épices maison.", "86 د.م", "86 MAD"],
              ["كسكس الجمعة", "Couscous du vendredi", "كسكس خفيف مع خضار ومرق غني.", "Semoule légère, légumes et bouillon généreux.", "95 د.م", "95 MAD"]
            ]],
            ["حلويات ومشروبات", "Desserts et boissons", [
              ["كعب الغزال", "Cornes de gazelle", "حلوى لوز تقليدية مع ماء الزهر.", "Pâtisserie traditionnelle aux amandes et fleur d’oranger.", "34 د.م", "34 MAD"],
              ["شاي بالنعناع", "Thé à la menthe", "شاي مغربي محضر على الطريقة التقليدية.", "Thé marocain préparé dans la tradition.", "22 د.م", "22 MAD"]
            ]]
          ].map(([categoryAr, categoryFr, dishes]) => `<article class="menu-category">${dual(categoryAr, categoryFr, "h3")}${dishes.map(([nameAr,nameFr,descAr,descFr,priceAr,priceFr]) => `<div class="menu-item"><div class="menu-item-head">${dual(nameAr,nameFr)}${dual(priceAr,priceFr)}</div>${dual(descAr,descFr,"p")}</div>`).join("")}</article>`).join("")}</div>
        </section>
        <section class="template-section wrap visit-grid" id="hours"><article class="visit-card"><span class="template-kicker">${dual("نستقبلكم", "Horaires")}</span>${dual("أوقات العمل", "Ouverture", "h2")}
          ${[
            ["الثلاثاء – الخميس", "Mardi – jeudi", "12:00 – 22:00"],
            ["الجمعة – الأحد", "Vendredi – dimanche", "12:00 – 23:00"],
            ["الإثنين", "Lundi", "مغلق", "Fermé"]
          ].map(([ar,fr,timeAr,timeFr]) => `<div class="hours-line">${dual(ar,fr)}${dual(timeAr,timeFr || timeAr)}</div>`).join("")}
        </article><article class="visit-card" id="location"><span class="template-kicker">${dual("زورونا", "Nous rendre visite")}</span>${dual("يسعدنا لقاؤكم", "Au plaisir de vous accueillir", "h2")}
          <div class="location-panel" role="img" aria-label="رسم توضيحي للموقع" data-ar-label="رسم توضيحي للموقع" data-fr-label="Illustration de la localisation"><div><strong>⌖</strong><br>${dual("حيّ المدينة، الدار البيضاء", "Quartier Central, Casablanca")}</div></div>
          <p class="restaurant-contact">${dual("شارع الزيتون 12، الدار البيضاء", "12 rue des Oliviers, Casablanca", "span")}<br><a href="tel:+212500000000">+212 5 00 00 00 00</a></p>
        </article></section>
      </main>${commonFooter(t)}`
    }
  };

  function standalone(template, initialLanguage) {
    const title = initialLanguage === "ar" ? template.titleAr : template.titleFr;
    const direction = initialLanguage === "ar" ? "rtl" : "ltr";
    const pageScript = `(()=>{"use strict";const r=document.documentElement,b=document.querySelector(".template-lang"),m=document.querySelector(".template-menu"),n=document.querySelector(".template-links"),title=document.querySelector("title");let lang=r.lang;function setLanguage(next){lang=next;r.lang=lang;r.dir=lang==="ar"?"rtl":"ltr";document.querySelectorAll("[data-ar][data-fr]").forEach(x=>{x.textContent=x.dataset[lang]});document.querySelectorAll("[data-ar-label][data-fr-label]").forEach(x=>x.setAttribute("aria-label",x.dataset[lang+"Label"]));b.textContent=lang==="ar"?"FR":"AR";b.setAttribute("aria-label",lang==="ar"?"التبديل إلى الفرنسية":"Passer en arabe");title.textContent=lang==="ar"?${JSON.stringify(template.titleAr)}:${JSON.stringify(template.titleFr)}}b.addEventListener("click",()=>setLanguage(lang==="ar"?"fr":"ar"));m.addEventListener("click",()=>{const open=n.classList.toggle("is-open");m.setAttribute("aria-expanded",String(open))});n.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{n.classList.remove("is-open");m.setAttribute("aria-expanded","false")}));document.querySelector(".template-year").textContent=new Date().getFullYear();setLanguage(lang)})();`;
    return `<!doctype html>
<html lang="${initialLanguage}" dir="${direction}" class="${template === templates.business ? "business" : template === templates.portfolio ? "portfolio" : "restaurant"}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="${e(title)} — modèle bilingue arabe et français."><meta name="theme-color" content="#14213d"><title>${e(title)}</title>
<style>${baseStyle}${template.css}</style></head>
<body>${template.markup(template)}<script>${pageScript}</script></body></html>`;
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
    document.querySelectorAll("[data-ar-title][data-fr-title]").forEach((element) => {
      element.setAttribute("title", element.dataset[`${language}Title`]);
    });
    document.title = language === "ar" ? "AF Starter — قوالب مواقع" : "AF Starter — Modèles de sites";
    if (languageButton) languageButton.textContent = language === "ar" ? "FR" : "AR";
    if (frame) frame.title = language === "ar" ? "معاينة القالب" : "Aperçu du modèle";
    if (activeTemplate && dialog && dialog.open) {
      frame.srcdoc = standalone(templates[activeTemplate], language);
    }
    try { localStorage.setItem("af-starter-language", language); } catch (_) { /* Storage can be disabled. */ }
    if (status) status.textContent = "";
  }

  function setTheme(theme) {
    if (theme === "dark") root.dataset.theme = "dark";
    else delete root.dataset.theme;
    try { localStorage.setItem("af-starter-theme", theme); } catch (_) { /* Storage can be disabled. */ }
  }

  function closeMenu() {
    if (!navigation || !menuButton) return;
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }

  function showMessage(ar, fr) {
    if (status) status.textContent = language === "ar" ? ar : fr;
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
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    if (!copied) throw new Error("Clipboard copy was not available.");
  }

  function preview(key) {
    const template = templates[key];
    if (!template || !dialog || !frame || typeof dialog.showModal !== "function") {
      showMessage("تعذرت معاينة هذا القالب في هذا المتصفح.", "L’aperçu n’est pas disponible dans ce navigateur.");
      return;
    }
    activeTemplate = key;
    frame.srcdoc = standalone(template, language);
    try {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    } catch (error) {
      activeTemplate = null;
      showMessage("تعذرت معاينة هذا القالب.", "Impossible d’ouvrir l’aperçu.");
    }
  }

  function download(key) {
    const template = templates[key];
    if (!template) {
      showMessage("تعذر العثور على القالب.", "Modèle introuvable.");
      return;
    }
    let url;
    let link;
    try {
      const file = new Blob([standalone(template, language)], { type: "text/html;charset=utf-8" });
      url = URL.createObjectURL(file);
      link = document.createElement("a");
      link.href = url;
      link.download = template.filename;
      link.hidden = true;
      document.body.append(link);
      link.click();
      showMessage("بدأ تنزيل الملف.", "Le téléchargement a commencé.");
    } catch (error) {
      showMessage("تعذر تنزيل القالب. حاول مرة أخرى.", "Le téléchargement a échoué. Réessayez.");
    } finally {
      if (link) link.remove();
      if (url) window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  }

  async function copyTemplate(key) {
    const template = templates[key];
    if (!template) {
      showMessage("تعذر العثور على القالب.", "Modèle introuvable.");
      return;
    }
    try {
      await copyText(standalone(template, language));
      showMessage("تم نسخ كود القالب!", "Le code du modèle a été copié !");
    } catch (error) {
      showMessage("تعذر النسخ. جرّب تنزيل الملف بدلاً من ذلك.", "Copie impossible. Essayez plutôt de télécharger le fichier.");
    }
  }

  document.querySelectorAll(".template-preview").forEach((button) => {
    button.addEventListener("click", () => preview(button.dataset.template));
  });
  document.querySelectorAll(".template-download").forEach((button) => {
    button.addEventListener("click", () => download(button.dataset.template));
  });
  document.querySelectorAll(".template-copy").forEach((button) => {
    button.addEventListener("click", () => copyTemplate(button.dataset.template));
  });

  if (languageButton) languageButton.addEventListener("click", () => setLanguage(language === "ar" ? "fr" : "ar"));
  if (themeButton) themeButton.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });
  if (menuButton && navigation) menuButton.addEventListener("click", () => {
    const open = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  if (navigation) navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  if (dialog) {
    dialog.addEventListener("close", () => {
      document.body.style.overflow = "";
      activeTemplate = null;
      if (frame) frame.removeAttribute("srcdoc");
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  }
  const closeButton = document.getElementById("closePreview");
  if (closeButton && dialog) closeButton.addEventListener("click", () => dialog.close());
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  try {
    if (localStorage.getItem("af-starter-theme") === "dark") root.dataset.theme = "dark";
    if (localStorage.getItem("af-starter-language") === "fr") setLanguage("fr");
  } catch (_) { /* The page remains usable when storage is disabled. */ }
})();
