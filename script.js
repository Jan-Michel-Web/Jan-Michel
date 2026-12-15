/*
  Jan Michel — personal portfolio
  Language switching and lightweight usability improvements.
  Keep this file next to index.html and style.css.
*/

(() => {
    "use strict";

    const LANGUAGE_STORAGE_KEY = "janMichelPortfolioLanguage";
    const czechTranslations = {
        "skip": "Přeskočit na hlavní obsah",
        "nav.label": "Hlavní navigace",
        "nav.about": "O mně",
        "nav.skills": "Dovednosti",
        "nav.projects": "Projekty",
        "nav.education": "Vzdělání",
        "nav.resume": "Životopis",
        "nav.contact": "Kontakt",

        "hero.eyebrow": "OSOBNÍ PORTFOLIO · 2026",
        "hero.title": "Ahoj, jsem <span>Jan Michel.</span>",
        "hero.subtitle": "Student aplikované informatiky na VŠE",
        "hero.lead": "Zkoumám průsečík technologií, podnikání a řešení problémů.",
        "hero.description": "Propojuji základy informačních technologií se zájmem o podnikání, analytické myšlení a praktická řešení. Toto portfolio představuje vybrané projekty z mého dosavadního studia a mého dalšího rozvoje na vysoké škole.",
        "hero.projectsButton": "Prohlédnout projekty",
        "hero.contactButton": "Kontaktujte mě",
        "hero.photoAlt": "Portrét Jana Michela",

        "about.eyebrow": "NĚCO MÁLO O MNĚ",
        "about.title": "O mně",
        "about.paragraph1": "Studuji aplikovanou informatiku na Vysoké škole ekonomické v Praze (VŠE) a mám za sebou středoškolské vzdělání v oboru informačních technologií na Obchodní akademii v Praze.",
        "about.paragraph2": "Během středoškolského studia jsem získal základy počítačových systémů, operačních systémů, počítačových sítí, databází a webových technologií. Součástí studia byla také ekonomie a účetnictví, díky kterým jsem lépe pochopil, jak se mohou technologie a podnikání vzájemně doplňovat.",
        "about.paragraph3": "Baví mě řešit praktické problémy, poznávat nové technologie a hledat způsoby, jak mohou digitální nástroje zlepšovat práci lidí. Ve studiu na VŠE dále rozvíjím své programátorské, technické a analytické dovednosti.",
        "about.paragraph4": "Toto portfolio představuje vybrané projekty ze střední školy, kreativní tvorbu a současné vysokoškolské práce.",

        "skills.eyebrow": "S ČÍM PRACUJI",
        "skills.title": "Dovednosti a nástroje",
        "skills.intro": "Přehled technických a kreativních nástrojů, se kterými jsem pracoval během studia a na vlastních projektech.",
        "skills.fundamentals": "Základy IT",
        "skills.fundamentalsLabel": "Základy informačních technologií",
        "skills.hardware": "Počítačový hardware",
        "skills.operatingSystems": "Operační systémy",
        "skills.networks": "Počítačové sítě",
        "skills.virtualization": "Virtualizace",
        "skills.databases": "Databáze",
        "skills.webTechnologies": "Webové technologie",
        "skills.programming": "Programování a web",
        "skills.programmingLabel": "Programování a webové technologie",
        "skills.business": "Podnikání a produktivita",
        "skills.businessLabel": "Nástroje pro podnikání a produktivitu",
        "skills.design": "Design a digitální média",
        "skills.designLabel": "Nástroje pro design a digitální média",

        "projects.eyebrow": "VYBRANÉ PROJEKTY",
        "projects.title": "Projekty",
        "projects.intro": "Výběr projektů z vysokoškolského a středoškolského studia i vlastní kreativní tvorby.",
        "projects.ai.media": "Výzkum · Řešení problémů",
        "projects.ai.type": "VŠE · TÝMOVÁ PŘÍPADOVÁ STUDIE",
        "projects.ai.title": "Přílišné spoléhání studentů na umělou inteligenci",
        "projects.ai.description": "Týmová případová studie v rámci předmětu Řešení problémů na VŠE. Zabývá se tím, kdy umělá inteligence podporuje učení a kdy naopak hrozí, že nahradí vlastní přemýšlení studentů. Projekt vychází z dotazníku mezi 23 studenty prvního ročníku FIS a porovnává možná řešení.",
        "projects.ai.methods": "<strong>Metody:</strong> Dotazník, Ishikawův diagram, metoda 5 Why, matice rizik",
        "projects.ai.button": "Zobrazit případovou studii a prezentaci <span aria-hidden=\"true\">↗</span>",

        "projects.java.media": "Java · Objektově orientované programování",
        "projects.java.type": "VŠE · PROGRAMOVÁNÍ V JAVĚ",
        "projects.java.title": "Last Exit — Textová adventura",
        "projects.java.description": "Konzolová textová adventura z prostředí podzemní laboratoře. Je vytvořená v Javě 17+ s využitím nástrojů Maven a JUnit 5. Nabízí prozkoumávání místností, interakce s předměty, časový limit 15 minut a ukládání a načítání hry. Samotná hra je ve slovenštině.",
        "projects.java.technologies": "<strong>Technologie:</strong> Java, Maven, JUnit 5, práce se soubory",
        "projects.java.link": "Zobrazit zdrojový kód na GitHubu <span aria-hidden=\"true\">↗</span>",

        "projects.praxetrack.media": "PHP · MySQL · Webová aplikace",
        "projects.praxetrack.type": "STŘEDOŠKOLSKÝ PROJEKT · DATABÁZOVÁ APLIKACE",
        "projects.praxetrack.title": "PraxeTrack — evidence praxe a pracovní doby",
        "projects.praxetrack.description": "Webová aplikace vytvořená s podporou AI pro evidenci praxí, pracovišť, firemních kontaktů a každodenní pracovní doby. Navrhl jsem požadavky a průběžně upravoval a testoval PHP/MySQL implementaci včetně správy účtu, relačního datového modelu, CRUD operací, serverové validace a automatického generování pracovních dnů.",
        "projects.praxetrack.technologies": "<strong>Technologie:</strong> PHP, MySQL, JavaScript, HTML, CSS",
        "projects.praxetrack.github": "Zobrazit zdrojový kód na GitHubu",
        "projects.praxetrack.demo": "Otevřít funkční demo",

        "projects.server.media": "IT infrastruktura · Počítačové sítě",
        "projects.server.type": "STŘEDOŠKOLSKÝ PROJEKT · NÁVOD NA SÍŤOVOU INFRASTRUKTURU",
        "projects.server.title": "Nastavení virtuálního serveru a sdílení souborů v síti",
        "projects.server.description": "Praktický návod, který ukazuje, jak vytvořit virtuální server s Ubuntu v Oracle VirtualBoxu, nastavit síťování NAT a Bridged, připojit počítač k serveru a nakonfigurovat sdílení souborů.",
        "projects.server.tools": "<strong>Nástroje:</strong> Oracle VirtualBox, Ubuntu Linux",
        "projects.server.note": "Projekt vznikl jako instruktážní video během mého středoškolského studia. Anglická verze se připravuje.",
        "projects.server.link": "Přehrát původní video <span aria-hidden=\"true\">↗</span>",

        "projects.creative.media": "Digitální design · Technické modelování",
        "projects.creative.type": "KREATIVNÍ TVORBA",
        "projects.creative.title": "Kreativní tvorba — vizuální identita a AutoCAD",
        "projects.creative.description": "Výběr prací propojujících vizuální komunikaci a technické modelování: vizuální identita vytvořená v Adobe Illustratoru pro místní rybářský spolek a 3D model iPhonu 13 vytvořený v AutoCADu.",
        "projects.creative.tools": "<strong>Nástroje:</strong> Adobe Illustrator, Photoshop, AutoCAD",
        "projects.creative.button": "Zobrazit kreativní tvorbu <span aria-hidden=\"true\">↗</span>",

        "education.eyebrow": "MOJE DOSAVADNÍ CESTA",
        "education.title": "Vzdělání a úspěchy",
        "education.dateCurrent": "2026 – současnost",
        "education.university": "Vysoká škola ekonomická v Praze (VŠE)",
        "education.school": "Obchodní akademie Dušní, Praha",
        "education.currentProgram": "Aplikovaná informatika · Fakulta informatiky a statistiky",
        "education.dateCompleted": "Dokončeno v roce 2026",
        "education.secondaryProgram": "Středoškolské vzdělání v oboru Informační technologie",
        "education.cambridgeTitle": "Certifikát Cambridge English B2",
        "education.cambridgeDescription": "Jazykový certifikát Cambridge B2 First (FCE).",
        "education.graduateTitle": "Absolvent střední školy",
        "education.graduateDescription": "Maturita s vyznamenáním z IT, ekonomie, praktické informatiky a účetnictví.",

        "resume.eyebrow": "ŽIVOTOPIS",
        "resume.title": "Můj životopis",
        "resume.fileTitle": "Jan Michel — životopis",
        "resume.description": "Můj aktuální životopis obsahující informace o vzdělání, dovednostech, pracovních zkušenostech a certifikátech.",
        "resume.view": "Zobrazit životopis <span aria-hidden=\"true\">↗</span>",
        "resume.download": "Stáhnout PDF <span aria-hidden=\"true\">↓</span>",

        "contact.eyebrow": "SPOJME SE",
        "contact.title": "Pojďme se spojit",
        "contact.description": "Rád se učím, objevuji nové nápady a pracuji na smysluplných projektech. Prohlédněte si mou práci nebo se mi ozvěte.",
        "contact.personalEmail": "Osobní e-mail",
        "contact.universityEmail": "Univerzitní e-mail · VŠE",
        "contact.phone": "Telefon",
        "contact.linkedin": "LinkedIn",

        "modal.ai.eyebrow": "VŠE FIS · TÝMOVÁ PŘÍPADOVÁ STUDIE",
        "modal.ai.title": "Přílišné spoléhání studentů na AI",
        "modal.ai.closeLabel": "Zavřít případovou studii",
        "modal.ai.description": "Tato případová studie zkoumá, jak může umělá inteligence podporovat učení studentů, ale také vytvářet riziko, že nahradí jejich vlastní snahu řešit problémy. Projekt se zaměřuje na přílišné spoléhání na AI, nikoli na klinickou závislost.",
        "modal.ai.approachTitle": "Postup",
        "modal.ai.approach": "Tým spojil anonymní dotazník mezi studenty prvního ročníku FIS s externím výzkumem. Analýza využila Ishikawův diagram, metodu 5 Why, porovnání variant řešení a matici rizik.",
        "modal.ai.teamwork": "Projekt vznikl jako týmová práce v předmětu Řešení problémů na VŠE. Propojili jsme výzkum, strukturovanou analýzu problému a vyhodnocení praktických opatření. Spolupráce nám pomohla zohlednit různé pohledy a převést analýzu do konkrétního návrhu.",
        "modal.ai.proposalTitle": "Navrhovaný přístup: AI Study Smart",
        "modal.ai.proposal": "Doporučený přístup vede studenty k postupu <strong>Vyzkoušej → Nápověda → Vyřeš → Ověř</strong>: nejprve se pokusit úlohu vyřešit samostatně, požádat o nápovědu místo hotové odpovědi, formulovat řešení vlastními slovy a nakonec si výsledek ověřit. Návrh kombinuje stručného studijního průvodce, praktický workshop a úkoly ověřující samostatné porozumění.",
        "modal.ai.download": "Stáhnout prezentaci (PPTX · v češtině) <span aria-hidden=\"true\">↓</span>",

        "modal.creative.eyebrow": "VÝBĚR KREATIVNÍ TVORBY",
        "modal.creative.title": "Kreativní tvorba",
        "modal.creative.closeLabel": "Zavřít okno kreativní tvorby",
        "modal.creative.description": "Kombinace návrhu vizuální identity a 3D technického modelování ukazuje různé způsoby, jak využívám digitální nástroje při tvorbě vizuálních konceptů i technických projektů.",
        "modal.creative.logoTitle": "Logo a vizuální identita",
        "modal.creative.logoDescription": "Návrh vizuální identity vytvořený v Adobe Illustratoru pro místní rybářský spolek, představený prostřednictvím znaku a dvou produktových vizualizací.",
        "modal.creative.logoAlt": "Hlavní tmavě zelený znak rybářského spolku s rybou, stromy a vlnami.",
        "modal.creative.logoCaption": "Hlavní znak",
        "modal.creative.mugAlt": "Černý kelímek na nápoje s logem rybářského spolku.",
        "modal.creative.mugCaption": "Vizualizace kelímku",
        "modal.creative.bagAlt": "Papírová nákupní taška s logem rybářského spolku.",
        "modal.creative.bagCaption": "Vizualizace papírové tašky",
        "modal.creative.autocadTitle": "Model v AutoCADu — iPhone 13",
        "modal.creative.autocadDescription": "3D model iPhonu 13 vytvořený v AutoCADu. Původní výkres si můžete stáhnout a prohlédnout v AutoCADu nebo jiné kompatibilní CAD aplikaci.",
        "modal.creative.filesLabel": "Soubory projektu AutoCAD",
        "modal.creative.dwg": "Stáhnout výkres (.DWG) <span aria-hidden=\"true\">↓</span>",
        "modal.creative.backup": "Stáhnout záložní soubor (.BAK) <span aria-hidden=\"true\">↓</span>",
        "modal.creative.fileNote": "DWG je hlavní soubor projektu. Soubor BAK je přiložen jako záložní kopie.",

        "footer.backToTop": "Zpět nahoru ↑"
    };

    const translatableElements = Array.from(document.querySelectorAll("[data-i18n]"));
    const originalMarkup = new Map(
        translatableElements.map((element) => [element, element.innerHTML])
    );

    const attributeTranslations = [
        ["data-i18n-aria-label", "aria-label"],
        ["data-i18n-alt", "alt"]
    ];
    const translatableAttributeElements = Array.from(
        document.querySelectorAll("[data-i18n-aria-label], [data-i18n-alt]")
    );
    const originalAttributes = new Map(
        translatableAttributeElements.map((element) => [
            element,
            attributeTranslations.reduce((attributes, [dataName, attributeName]) => {
                if (element.hasAttribute(dataName)) {
                    attributes[attributeName] = element.getAttribute(attributeName) || "";
                }
                return attributes;
            }, {})
        ])
    );

    const languageToggle = document.getElementById("language-toggle");
    const pageDescription = document.getElementById("page-description");
    const originalTitle = document.title;
    const originalDescription = pageDescription ? pageDescription.content : "";

    function readPreferredLanguage() {
        try {
            return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === "cs" ? "cs" : "en";
        } catch {
            return "en";
        }
    }

    function applyLanguage(language, persist = true) {
        const useCzech = language === "cs";

        translatableElements.forEach((element) => {
            if (useCzech) {
                const translation = czechTranslations[element.dataset.i18n];
                if (typeof translation === "string") element.innerHTML = translation;
            } else {
                element.innerHTML = originalMarkup.get(element);
            }
        });

        translatableAttributeElements.forEach((element) => {
            attributeTranslations.forEach(([dataName, attributeName]) => {
                if (!element.hasAttribute(dataName)) return;

                if (useCzech) {
                    const translation = czechTranslations[element.getAttribute(dataName)];
                    if (typeof translation === "string") {
                        element.setAttribute(attributeName, translation);
                    }
                } else {
                    const original = originalAttributes.get(element);
                    if (original && Object.prototype.hasOwnProperty.call(original, attributeName)) {
                        element.setAttribute(attributeName, original[attributeName]);
                    }
                }
            });
        });

        // Keep document links in sync with the selected language.
        const localizedFiles = useCzech
            ? {
                resume: "Jan_Michel_CV_CZ.pdf",
                resumeDownload: "Jan-Michel-CV-CZ.pdf",
                presentation: "Semestralka%20tym%2010.pptx",
                presentationDownload: "Prezentace-tymu-10-CZ.pptx"
            }
            : {
                resume: "Jan_Michel_CV_EN.pdf",
                resumeDownload: "Jan-Michel-CV-EN.pdf",
                presentation: "ai-overreliance-case-study-team-10.pptx",
                presentationDownload: "AI-Overreliance-Case-Study-EN.pptx"
            };

        const resumeViewLink = document.getElementById("resume-view-link");
        const resumeDownloadLink = document.getElementById("resume-download-link");
        const presentationDownloadLink = document.getElementById("ai-presentation-download");

        if (resumeViewLink) resumeViewLink.href = localizedFiles.resume;
        if (resumeDownloadLink) {
            resumeDownloadLink.href = localizedFiles.resume;
            resumeDownloadLink.download = localizedFiles.resumeDownload;
        }
        if (presentationDownloadLink) {
            presentationDownloadLink.href = localizedFiles.presentation;
            presentationDownloadLink.download = localizedFiles.presentationDownload;
        }

        document.documentElement.lang = useCzech ? "cs" : "en";
        document.title = useCzech
            ? "Jan Michel | IT, podnikání a kreativní portfolio"
            : originalTitle;

        if (pageDescription) {
            pageDescription.content = useCzech
                ? "Osobní portfolio Jana Michela představující projekty z oblasti IT, podnikání, digitálních médií a aplikované informatiky."
                : originalDescription;
        }

        if (languageToggle) {
            languageToggle.innerHTML = useCzech
                ? '<img class="language-flag" src="flag-gb.svg" alt="" width="24" height="16">'
                : '<img class="language-flag" src="flag-cz.svg" alt="" width="24" height="16">';

            const label = useCzech ? "View the website in English" : "Zobrazit web v češtině";
            languageToggle.setAttribute("aria-label", label);
            languageToggle.title = label;
        }

        document.documentElement.dataset.language = language;

        if (persist) {
            try {
                window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
            } catch {
                // The language switch still works for the current page if storage is unavailable.
            }
        }
    }

    let currentLanguage = readPreferredLanguage();
    applyLanguage(currentLanguage, false);

    if (languageToggle) {
        languageToggle.addEventListener("click", () => {
            currentLanguage = currentLanguage === "en" ? "cs" : "en";
            applyLanguage(currentLanguage);
        });
    }

    // Keep the footer copyright year up to date automatically.
    const yearElement = document.getElementById("current-year");
    if (yearElement) {
        yearElement.textContent = String(new Date().getFullYear());
    }

    // Open and close the project galleries without leaving the page.
    const openButtons = document.querySelectorAll("[data-open-modal]");
    let lastModalTrigger = null;

    openButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const modalId = button.getAttribute("data-open-modal");
            const modal = document.getElementById(modalId);
            if (!(modal instanceof HTMLDialogElement)) return;

            lastModalTrigger = button;
            if (!modal.open) modal.showModal();
        });
    });

    document.querySelectorAll("dialog.project-modal").forEach((modal) => {
        const closeButtons = modal.querySelectorAll("[data-close-modal]");

        closeButtons.forEach((button) => {
            button.addEventListener("click", () => modal.close());
        });

        // Clicking the backdrop closes the dialog; clicking inside it does not.
        modal.addEventListener("click", (event) => {
            if (event.target === modal) modal.close();
        });

        // Native <dialog> closes on Escape and restores focus in modern browsers.
        modal.addEventListener("close", () => {
            if (lastModalTrigger instanceof HTMLElement) lastModalTrigger.focus();
        });
    });

    // Mark the navigation link for the section currently being viewed.
    const nav = document.querySelector(".main-nav");
    if (!nav) return;

    const navLinks = Array.from(nav.querySelectorAll('a[href^="#"]'));
    const sections = navLinks
        .map((link) => {
            const id = link.getAttribute("href").slice(1);
            return document.getElementById(id);
        })
        .filter(Boolean);

    if (sections.length === 0) return;

    const header = document.querySelector(".site-header");
    let scheduled = false;

    function updateActiveNavigation() {
        scheduled = false;

        const headerHeight = header ? header.getBoundingClientRect().height : 0;
        const activationPoint = window.scrollY + headerHeight + 130;
        const pageBottom = window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 3;

        let activeSection = null;

        if (pageBottom) {
            activeSection = sections[sections.length - 1];
        } else {
            for (const section of sections) {
                const sectionTop = section.getBoundingClientRect().top + window.scrollY;
                if (sectionTop <= activationPoint) {
                    activeSection = section;
                } else {
                    break;
                }
            }
        }

        navLinks.forEach((link) => {
            const targetId = link.getAttribute("href").slice(1);
            const isActive = Boolean(activeSection && activeSection.id === targetId);

            link.classList.toggle("is-active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    function requestNavigationUpdate() {
        if (scheduled) return;
        scheduled = true;
        window.requestAnimationFrame(updateActiveNavigation);
    }

    window.addEventListener("scroll", requestNavigationUpdate, { passive: true });
    window.addEventListener("resize", requestNavigationUpdate);
    window.addEventListener("hashchange", requestNavigationUpdate);

    // Also ensure the correct state is applied when the page loads mid-way down.
    updateActiveNavigation();
})();
