/**
 * Personal Academic Website — Interactive Renderer
 * Handles EN/ZH switching (default EN), Light/Dark theme persistence,
 * dynamic visibility of optional sections, clipboard actions, active nav
 * highlighting, and project media lightbox.
 */

(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const STORAGE_KEYS = {
    lang: "hj_academic_lang",
    theme: "hj_academic_theme"
  };

  const ICONS = {
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>',
    orcid:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-3.65 5.15a.98.98 0 1 1 0 1.96.98.98 0 0 1 0-1.96Zm-.82 3.1h1.64v7.05H7.53v-7.05Zm3.45 0h3.1c2.52 0 4.02 1.57 4.02 3.53 0 2.13-1.56 3.52-4.08 3.52h-3.04v-7.05Zm1.64 1.36v4.33h1.34c1.66 0 2.46-.89 2.46-2.16 0-1.3-.82-2.17-2.46-2.17h-1.34Z"/></svg>',
    cv:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    copy:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    sun:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2 12h2.2M19.8 12H22M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56"/></svg>',
    moon:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
  };

  let currentLang = getInitialLang();
  let currentTheme = getInitialTheme();
  let scrollSpyBound = false;
  let scrollTicking = false;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function t(val, lang) {
    if (val == null) return "";
    if (typeof val === "string") return val;
    return val[lang] ?? val.en ?? "";
  }

  function getInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.lang);
      if (saved === "en" || saved === "zh") return saved;
    } catch (_) {
      // Ignore storage access errors
    }
    return DATA.meta.defaultLang || "en";
  }

  function getInitialTheme() {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {
      // Ignore storage access errors
    }
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme, disableTransition) {
    currentTheme = theme;
    if (disableTransition) {
      document.documentElement.classList.add("theme-switching");
    }
    document.documentElement.setAttribute("data-theme", theme);
    if (disableTransition) {
      void document.documentElement.offsetHeight;
      window.requestAnimationFrame(() => {
        document.documentElement.classList.remove("theme-switching");
      });
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch (_) {
      // Ignore storage errors
    }
    updateThemeButton();
  }

  function updateThemeButton() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    const isDark = currentTheme === "dark";
    btn.innerHTML = isDark ? ICONS.sun : ICONS.moon;
    const label = isDark
      ? t(DATA.ui.actions.themeLight, currentLang)
      : t(DATA.ui.actions.themeDark, currentLang);
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }

  function getVisibleSections() {
    return [
      { id: "about", visible: true },
      { id: "news", visible: Array.isArray(DATA.news) && DATA.news.length > 0 },
      { id: "education", visible: Array.isArray(DATA.education) && DATA.education.length > 0 },
      { id: "research", visible: Array.isArray(DATA.researchExperience) && DATA.researchExperience.length > 0 },
      { id: "projects", visible: Array.isArray(DATA.projects) && DATA.projects.length > 0 },
      { id: "publications", visible: Array.isArray(DATA.publications) && DATA.publications.length > 0 },
      { id: "honors", visible: Array.isArray(DATA.honors) && DATA.honors.length > 0 },
      { id: "contact", visible: true }
    ];
  }

  function renderNavigation(lang) {
    const sections = getVisibleSections().filter((s) => s.visible);
    const itemsHtml = sections
      .map(
        (s) =>
          `<li><a href="#${s.id}" data-nav-target="${s.id}">${escapeHtml(t(DATA.ui.nav[s.id], lang))}</a></li>`
      )
      .join("");

    const desktopNav = document.getElementById("nav-links");
    const mobileNav = document.getElementById("mobile-nav-list");
    if (desktopNav) desktopNav.innerHTML = itemsHtml;
    if (mobileNav) mobileNav.innerHTML = itemsHtml;

    const brand = document.getElementById("site-brand");
    if (brand) {
      brand.textContent = t(DATA.profile.name, lang);
    }

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = t(DATA.ui.actions.toggleLang, lang);
      langBtn.setAttribute(
        "aria-label",
        lang === "en" ? "Switch language to Chinese" : "切换语言为英文"
      );
    }
  }

  function renderHero(lang) {
    const heroLayout = document.getElementById("hero-layout");
    const p = DATA.profile;
    const primaryName = t(p.name, lang);
    const secondaryName = lang === "en" ? p.nativeName : p.englishName;

    const cvHtml = p.cv.file
      ? `<a class="profile-link" href="${escapeHtml(p.cv.file)}" target="_blank" rel="noopener noreferrer">${ICONS.cv}<span>${escapeHtml(t(p.cv.downloadLabel, lang))}</span></a>`
      : `<span class="profile-status" title="${escapeHtml(t(DATA.ui.actions.cvNoteUpcoming, lang))}">${ICONS.cv}<span>${escapeHtml(t(p.cv.upcomingLabel, lang))}</span></span>`;

    const extraLinksHtml = (p.extraLinks || [])
      .map(
        (link) =>
          `<a class="profile-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${ICONS.external}<span>${escapeHtml(link.label)}</span></a>`
      )
      .join("");

    const hasAvatar = Boolean(p.avatar && p.avatar.trim());
    if (heroLayout) {
      heroLayout.classList.toggle("has-avatar", hasAvatar);
      heroLayout.innerHTML = `
        <div class="hero-content">
          <div class="hero-name-row">
            <h1 class="hero-title">${escapeHtml(primaryName)}</h1>
            <span class="hero-alt-name">${escapeHtml(secondaryName)}</span>
          </div>
          <p class="hero-affiliation">
            <span class="hero-affiliation-line hero-role">${escapeHtml(t(p.role, lang))}</span>
            <span class="hero-affiliation-line">${escapeHtml(t(p.faculty, lang))}</span>
            <span class="hero-affiliation-line">${escapeHtml(t(p.university, lang))}</span>
          </p>
          <div class="hero-meta-grid">
            <div class="email-row">
              <span class="email-label">Email</span>
              <span class="email-value-group">
                <a class="email-address" href="mailto:${escapeHtml(p.email)}">${escapeHtml(p.email)}</a>
                <button type="button" class="copy-btn" data-copy-text="${escapeHtml(p.email)}">
                  ${ICONS.copy}
                  <span>${escapeHtml(t(DATA.ui.actions.copyEmail, lang))}</span>
                </button>
              </span>
            </div>
            <div class="profile-links">
              <a class="profile-link" href="${escapeHtml(p.github.url)}" target="_blank" rel="noopener noreferrer">
                ${ICONS.github}
                <span>${escapeHtml(p.github.label)}</span>
                <span class="profile-link-sub">@${escapeHtml(p.github.handle)}</span>
              </a>
              <a class="profile-link" href="${escapeHtml(p.orcid.url)}" target="_blank" rel="noopener noreferrer">
                ${ICONS.orcid}
                <span>${escapeHtml(p.orcid.label)}</span>
                <span class="profile-link-sub">${escapeHtml(p.orcid.id)}</span>
              </a>
              ${cvHtml}
              ${extraLinksHtml}
            </div>
          </div>
        </div>
        ${
          hasAvatar
            ? `<div class="hero-avatar-wrap">
                <img class="hero-avatar" src="${escapeHtml(p.avatar)}" alt="${escapeHtml(t(p.avatarAlt, lang))}" width="144" height="144" loading="eager" />
               </div>`
            : ""
        }
      `;

      // If avatar file fails to load, cleanly revert to typography-first layout
      const avatarImg = heroLayout.querySelector(".hero-avatar");
      if (avatarImg) {
        avatarImg.addEventListener("error", () => {
          const wrap = heroLayout.querySelector(".hero-avatar-wrap");
          if (wrap) wrap.remove();
          heroLayout.classList.remove("has-avatar");
        });
      }
    }
  }

  function renderAbout(lang) {
    const titleEl = document.getElementById("about-heading");
    if (titleEl) titleEl.textContent = t(DATA.ui.sections.about, lang);

    const proseEl = document.getElementById("about-prose");
    if (proseEl) {
      const paras = DATA.about.paragraphs[lang] || DATA.about.paragraphs.en;
      proseEl.innerHTML = paras.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    }

    const interestsHeading = document.getElementById("interests-heading");
    if (interestsHeading) interestsHeading.textContent = t(DATA.ui.sections.interests, lang);

    const interestsList = document.getElementById("interests-list");
    if (interestsList) {
      interestsList.innerHTML = DATA.about.interests
        .map((item) => `<li class="tag">${escapeHtml(t(item, lang))}</li>`)
        .join("");
    }
  }

  function renderNews(lang) {
    const section = document.getElementById("news");
    if (!section) return;
    if (!DATA.news || DATA.news.length === 0) {
      section.hidden = true;
      return;
    }
    section.hidden = false;
    document.getElementById("news-heading").textContent = t(DATA.ui.sections.news, lang);
    document.getElementById("news-list").innerHTML = DATA.news
      .map(
        (item) => `
        <div class="compact-row">
          <div class="entry-period">${escapeHtml(item.date)}</div>
          <div class="entry-body">${escapeHtml(t(item.content, lang))}</div>
        </div>`
      )
      .join("");
  }

  function renderEducation(lang) {
    const section = document.getElementById("education");
    if (!section) return;
    document.getElementById("education-heading").textContent = t(DATA.ui.sections.education, lang);
    document.getElementById("education-list").innerHTML = DATA.education
      .map(
        (edu) => `
        <article class="entry-row">
          <div class="entry-period">${escapeHtml(t(edu.period, lang))}</div>
          <div class="entry-body">
            <h3 class="entry-title">${escapeHtml(t(edu.institution, lang))}</h3>
            <p class="entry-subtitle">
              ${escapeHtml(t(edu.degree, lang))} · ${escapeHtml(t(edu.department, lang))}
            </p>
            ${edu.location ? `<p class="entry-location">${escapeHtml(t(edu.location, lang))}</p>` : ""}
          </div>
        </article>`
      )
      .join("");
  }

  function renderResearch(lang) {
    const section = document.getElementById("research");
    if (!section) return;
    document.getElementById("research-heading").textContent = t(DATA.ui.sections.research, lang);
    document.getElementById("research-list").innerHTML = DATA.researchExperience
      .map((item) => {
        const tagsHtml =
          item.tags && item.tags.length
            ? `<ul class="tag-list">${item.tags
                .map((tag) => `<li class="tag tag--mono">${escapeHtml(tag)}</li>`)
                .join("")}</ul>`
            : "";

        return `
        <article class="entry-row">
          <div class="entry-period">${escapeHtml(t(item.period, lang))}</div>
          <div class="entry-body">
            <h3 class="entry-title">${escapeHtml(t(item.title, lang))}</h3>
            <p class="entry-subtitle">
              ${escapeHtml(t(item.role, lang))}
              ${item.institution ? `<span class="entry-meta-muted"> · ${escapeHtml(t(item.institution, lang))}</span>` : ""}
            </p>
            ${item.summary ? `<p class="entry-desc">${escapeHtml(t(item.summary, lang))}</p>` : ""}
            ${tagsHtml}
          </div>
        </article>`;
      })
      .join("");
  }

  function renderProjects(lang) {
    const section = document.getElementById("projects");
    if (!section) return;
    document.getElementById("projects-heading").textContent = t(DATA.ui.sections.projects, lang);

    document.getElementById("projects-list").innerHTML = DATA.projects
      .map((proj) => {
        const periodText = t(proj.period, lang);
        const statusText = t(proj.status, lang);
        const summaryText = t(proj.summary, lang);

        const tagsHtml =
          proj.tags && proj.tags.length
            ? `<ul class="tag-list">${proj.tags
                .map((tag) => `<li class="tag tag--mono">${escapeHtml(tag)}</li>`)
                .join("")}</ul>`
            : "";

        const linksHtml =
          proj.links && proj.links.length
            ? `<div class="inline-links">${proj.links
                .map(
                  (link) =>
                    `<a class="action-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} ↗</a>`
                )
                .join("")}</div>`
            : "";

        const mediaHtml =
          proj.media && proj.media.length
            ? `<div class="project-media-grid">${proj.media
                .map((m) => {
                  const caption = t(m.caption, lang);
                  if (m.type === "video") {
                    return `
                      <figure class="media-figure">
                        <video controls playsinline preload="metadata"${m.poster ? ` poster="${escapeHtml(m.poster)}"` : ""}>
                          <source src="${escapeHtml(m.src)}" />
                        </video>
                        ${caption ? `<figcaption class="media-caption">${escapeHtml(caption)}</figcaption>` : ""}
                      </figure>`;
                  }
                  return `
                    <figure class="media-figure">
                      <button type="button" class="media-zoom-btn" data-lightbox-src="${escapeHtml(m.src)}" data-lightbox-caption="${escapeHtml(caption || m.alt || t(proj.title, lang))}">
                        <img src="${escapeHtml(m.src)}" alt="${escapeHtml(m.alt || t(proj.title, lang))}" loading="lazy" />
                      </button>
                      ${caption ? `<figcaption class="media-caption">${escapeHtml(caption)}</figcaption>` : ""}
                    </figure>`;
                })
                .join("")}</div>`
            : "";

        return `
        <article class="project-item">
          <div class="project-top">
            <div class="project-title-group">
              <h3 class="project-title">${escapeHtml(t(proj.title, lang))}</h3>
              ${statusText ? `<span class="status-badge">${escapeHtml(statusText)}</span>` : ""}
            </div>
            ${periodText ? `<span class="project-period">${escapeHtml(periodText)}</span>` : ""}
          </div>
          ${summaryText ? `<p class="project-summary">${escapeHtml(summaryText)}</p>` : ""}
          ${
            tagsHtml || linksHtml
              ? `<div class="project-footer">${tagsHtml}${linksHtml}</div>`
              : ""
          }
          ${mediaHtml}
        </article>`;
      })
      .join("");
  }

  function renderPublications(lang) {
    const section = document.getElementById("publications");
    if (!section) return;
    if (!DATA.publications || DATA.publications.length === 0) {
      section.hidden = true;
      return;
    }
    section.hidden = false;
    document.getElementById("publications-heading").textContent = t(DATA.ui.sections.publications, lang);

    document.getElementById("publications-list").innerHTML = DATA.publications
      .map((pub, idx) => {
        const authorsHtml = (pub.authors || [])
          .map((author) =>
            pub.selfName && author === pub.selfName
              ? `<strong>${escapeHtml(author)}</strong>`
              : escapeHtml(author)
          )
          .join(", ");

        const linksHtml = (pub.links || [])
          .map(
            (link) =>
              `<a class="action-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} ↗</a>`
          )
          .join("");

        const absBtn = pub.abstract
          ? `<button type="button" class="action-link" data-toggle-target="pub-abs-${idx}" aria-expanded="false">${escapeHtml(t(DATA.ui.actions.abstract, lang))}</button>`
          : "";

        const bibBtn = pub.bibtex
          ? `<button type="button" class="action-link" data-toggle-target="pub-bib-${idx}" aria-expanded="false">${escapeHtml(t(DATA.ui.actions.bibtex, lang))}</button>`
          : "";

        return `
        <article class="pub-item">
          <div class="pub-venue-col">
            <span class="pub-venue">${escapeHtml(pub.venue || String(pub.year || ""))}</span>
          </div>
          <div class="entry-body">
            <h3 class="pub-title">${escapeHtml(pub.title)}</h3>
            <p class="pub-authors">${authorsHtml}</p>
            <div class="inline-links">
              ${linksHtml}
              ${absBtn}
              ${bibBtn}
            </div>
            ${
              pub.abstract
                ? `<div id="pub-abs-${idx}" class="pub-drawer" hidden>${escapeHtml(pub.abstract)}</div>`
                : ""
            }
            ${
              pub.bibtex
                ? `<div id="pub-bib-${idx}" class="pub-drawer" hidden>
                    <pre class="pub-bibtex">${escapeHtml(pub.bibtex)}</pre>
                    <div style="margin-top: 8px;">
                      <button type="button" class="copy-btn" data-copy-text="${escapeHtml(pub.bibtex)}">
                        ${ICONS.copy}
                        <span>${escapeHtml(t(DATA.ui.actions.copyBibtex, lang))}</span>
                      </button>
                    </div>
                   </div>`
                : ""
            }
          </div>
        </article>`;
      })
      .join("");
  }

  function renderHonors(lang) {
    const section = document.getElementById("honors");
    if (!section) return;
    if (!DATA.honors || DATA.honors.length === 0) {
      section.hidden = true;
      return;
    }
    section.hidden = false;
    document.getElementById("honors-heading").textContent = t(DATA.ui.sections.honors, lang);

    document.getElementById("honors-list").innerHTML = DATA.honors
      .map(
        (item) => `
        <div class="compact-row">
          <div class="entry-period">${escapeHtml(t(item.date, lang))}</div>
          <div class="entry-body">
            <strong>${escapeHtml(t(item.title, lang))}</strong>
            ${item.issuer ? `<span class="entry-meta-muted"> · ${escapeHtml(t(item.issuer, lang))}</span>` : ""}
          </div>
        </div>`
      )
      .join("");
  }

  function renderContact(lang) {
    const p = DATA.profile;
    document.getElementById("contact-heading").textContent = t(DATA.ui.sections.contact, lang);

    const labels =
      lang === "en"
        ? {
            name: "Name",
            affiliation: "Affiliation",
            email: "Email",
            github: "GitHub",
            orcid: "ORCID",
            cv: "CV"
          }
        : {
            name: "姓名",
            affiliation: "单位",
            email: "学校邮箱",
            github: "GitHub",
            orcid: "ORCID",
            cv: "个人简历"
          };

    const nameDisplay =
      lang === "en" ? `${p.englishName} (${p.nativeName})` : `${p.nativeName} (${p.englishName})`;

    const affiliationDisplay = `${t(p.faculty, lang)}, ${t(p.university, lang)}`;

    const cvValueHtml = p.cv.file
      ? `<a href="${escapeHtml(p.cv.file)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t(p.cv.downloadLabel, lang))} ↗</a>`
      : `<span class="entry-meta-muted">${escapeHtml(t(DATA.ui.actions.cvNoteUpcoming, lang))}</span>`;

    document.getElementById("contact-grid").innerHTML = `
      <dt>${escapeHtml(labels.name)}</dt>
      <dd>${escapeHtml(nameDisplay)}</dd>

      <dt>${escapeHtml(labels.affiliation)}</dt>
      <dd>${escapeHtml(affiliationDisplay)}</dd>

      <dt>${escapeHtml(labels.email)}</dt>
      <dd>
        <a class="email-address" href="mailto:${escapeHtml(p.email)}">${escapeHtml(p.email)}</a>
        <button type="button" class="copy-btn" data-copy-text="${escapeHtml(p.email)}">
          ${ICONS.copy}
          <span>${escapeHtml(t(DATA.ui.actions.copyEmail, lang))}</span>
        </button>
      </dd>

      <dt>${escapeHtml(labels.github)}</dt>
      <dd><a href="${escapeHtml(p.github.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.github.url)}</a></dd>

      <dt>${escapeHtml(labels.orcid)}</dt>
      <dd><a href="${escapeHtml(p.orcid.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.orcid.url)}</a></dd>

      <dt>${escapeHtml(labels.cv)}</dt>
      <dd>${cvValueHtml}</dd>
    `;

    const noteEl = document.getElementById("contact-note");
    if (noteEl) {
      noteEl.textContent = t(DATA.ui.actions.contactNote, lang);
    }
  }

  function renderFooter(lang) {
    const copyEl = document.getElementById("footer-copy");
    const updatedEl = document.getElementById("footer-updated");
    if (copyEl) {
      copyEl.textContent =
        lang === "en"
          ? `© 2026 ${DATA.profile.englishName} · ${DATA.profile.location.en}`
          : `© 2026 ${DATA.profile.nativeName} · ${DATA.profile.location.zh}`;
    }
    if (updatedEl) {
      updatedEl.textContent = `${t(DATA.ui.actions.footerBuilt, lang)}: ${t(DATA.meta.lastUpdated, lang)}`;
    }
  }

  function updateActiveNav() {
    const visibleSections = getVisibleSections()
      .filter((s) => s.visible)
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    let activeId = "";
    const scrollY = window.scrollY || window.pageYOffset;

    if (scrollY < 80) {
      activeId = "";
    } else if (
      window.innerHeight + scrollY >=
      document.documentElement.scrollHeight - 24
    ) {
      activeId = visibleSections[visibleSections.length - 1]?.id || "";
    } else {
      for (const el of visibleSections) {
        if (el.getBoundingClientRect().top <= 120) {
          activeId = el.id;
        }
      }
    }

    document.querySelectorAll("[data-nav-target]").forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("data-nav-target") === activeId);
    });
  }

  function setupScrollSpy() {
    updateActiveNav();
    if (scrollSpyBound) return;
    scrollSpyBound = true;

    window.addEventListener(
      "scroll",
      () => {
        if (scrollTicking) return;
        scrollTicking = true;
        window.requestAnimationFrame(() => {
          updateActiveNav();
          scrollTicking = false;
        });
      },
      { passive: true }
    );
  }

  function renderAll(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t(DATA.meta.title, lang);

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t(DATA.meta.description, lang));

    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch (_) {
      // Ignore storage errors
    }

    renderNavigation(lang);
    renderHero(lang);
    renderAbout(lang);
    renderNews(lang);
    renderEducation(lang);
    renderResearch(lang);
    renderProjects(lang);
    renderPublications(lang);
    renderHonors(lang);
    renderContact(lang);
    renderFooter(lang);
    updateThemeButton();
    setupScrollSpy();
  }

  async function copyText(text, btn) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      const originalHtml = btn.innerHTML;
      btn.classList.add("is-copied");
      btn.innerHTML = `${ICONS.check}<span>${escapeHtml(t(DATA.ui.actions.copied, currentLang))}</span>`;
      setTimeout(() => {
        btn.classList.remove("is-copied");
        btn.innerHTML = originalHtml;
      }, 1800);
    } catch (_) {
      // Fallback silently if clipboard is unavailable
    }
  }

  function openLightbox(src, caption) {
    const modal = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    if (!modal || !img || !cap) return;
    img.src = src;
    img.alt = caption || "";
    cap.textContent = caption || "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = document.getElementById("lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const modal = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (img) img.src = "";
    document.body.style.overflow = "";
  }

  function bindGlobalEvents() {
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        renderAll(currentLang === "en" ? "zh" : "en");
      });
    }

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(currentTheme === "dark" ? "light" : "dark", true);
      });
    }

    const menuToggle = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    if (menuToggle && mobileNav) {
      menuToggle.addEventListener("click", () => {
        const expanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!expanded));
        mobileNav.hidden = expanded;
      });
      mobileNav.addEventListener("click", (e) => {
        if (e.target.closest("a")) {
          menuToggle.setAttribute("aria-expanded", "false");
          mobileNav.hidden = true;
        }
      });
    }

    document.addEventListener("click", (e) => {
      const copyBtn = e.target.closest("[data-copy-text]");
      if (copyBtn) {
        copyText(copyBtn.getAttribute("data-copy-text"), copyBtn);
        return;
      }

      const toggleBtn = e.target.closest("[data-toggle-target]");
      if (toggleBtn) {
        const targetId = toggleBtn.getAttribute("data-toggle-target");
        const panel = document.getElementById(targetId);
        if (panel) {
          const isOpen = !panel.hidden;
          panel.hidden = isOpen;
          toggleBtn.setAttribute("aria-expanded", String(!isOpen));
        }
        return;
      }

      const zoomBtn = e.target.closest("[data-lightbox-src]");
      if (zoomBtn) {
        openLightbox(
          zoomBtn.getAttribute("data-lightbox-src"),
          zoomBtn.getAttribute("data-lightbox-caption")
        );
        return;
      }

      const lightbox = document.getElementById("lightbox");
      if (lightbox && !lightbox.hidden && (e.target === lightbox || e.target.closest("#lightbox-close"))) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeLightbox();
        if (menuToggle && mobileNav && !mobileNav.hidden) {
          menuToggle.setAttribute("aria-expanded", "false");
          mobileNav.hidden = true;
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(currentTheme);
    renderAll(currentLang);
    bindGlobalEvents();
  });
})();
