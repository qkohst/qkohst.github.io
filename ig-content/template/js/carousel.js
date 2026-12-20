/* ==========================================================================
   @qkoh_st — Carousel engine
   Tugas file ini:
   1. Merender data konten (window.CONTENT) jadi slide 1080×1350 px.
   2. Menyediakan syntax highlight sederhana untuk blok kode.
   3. Mengekspor tiap slide jadi PNG 1080×1350 lewat html2canvas.

   File ini GENERIK — jangan menaruh konten harian di sini.
   Konten harian ditulis di <script> dalam file HTML masing-masing hari.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------------------------------------------------- utilities */
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /** Markup mini: **tebal**, *miring*, `kode`, ==teal==, baris baru \n. */
  const rich = (s) =>
    esc(s)
      .replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>")
      .replace(/==([\s\S]+?)==/g, "<mark>$1</mark>")
      .replace(/\*([^*\n]+)\*/g, "<em>$1</em>")
      .replace(/`([^`]+)`/g, '<span class="inline-code">$1</span>')
      .replace(/\n/g, "<br>");

  const el = (html) => {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };

  const slugify = (s) =>
    String(s)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  /* ------------------------------------------------- syntax highlighter */
  const KEYWORDS = {
    php: "abstract as break case catch class const continue default do echo else elseif extends final finally fn for foreach function global if implements instanceof interface namespace new private protected public return static switch throw trait try use var while yield true false null".split(" "),
    js: "async await break case catch class const continue default delete do else export extends finally for from function if import in instanceof let new of return static super switch this throw try typeof var void while yield true false null undefined".split(" "),
    sql: "select from where join inner left right outer on group by order having limit insert into values update set delete create table alter add drop primary key foreign references not and or null as distinct count sum avg min max union exists between like".split(" "),
    bash: "git npm npx php composer artisan cd ls echo export sudo curl node if then fi for do done".split(" "),
    json: [],
  };

  const TOKEN =
    /(?<com>\/\/[^\n]*|#[^\n]*|--[^\n]*|\/\*[\s\S]*?\*\/)|(?<str>'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")|(?<var>\$[A-Za-z_]\w*)|(?<num>\b\d+(?:\.\d+)?\b)|(?<op>->|=>|::|\|\||&&|[=!<>]=|[+\-*/%=<>!?:]|\(\)|\{\}|\[\])|(?<word>[A-Za-z_]\w*)/g;

  /**
   * Highlight sederhana — cukup untuk slide, bukan pengganti Prism.
   * Memproses sumber mentah sekali jalan lalu meng-escape tiap potongan.
   */
  function highlight(src, lang) {
    const key = (lang || "").toLowerCase();
    const words = new Set((KEYWORDS[key] || KEYWORDS.js).map((w) => w.toLowerCase()));
    const isJson = key === "json";

    let out = "";
    let last = 0;
    let m;
    TOKEN.lastIndex = 0;

    while ((m = TOKEN.exec(src)) !== null) {
      out += esc(src.slice(last, m.index));
      const g = m.groups;
      const raw = m[0];
      let cls = null;

      if (g.com) cls = "com";
      else if (g.str) cls = isJson && /^\s*:/.test(src.slice(m.index + raw.length)) ? "key" : "str";
      else if (g.var) cls = "var";
      else if (g.num) cls = "num";
      else if (g.op) cls = "op";
      else if (g.word) {
        if (words.has(raw.toLowerCase())) cls = "kw";
        else if (src[m.index + raw.length] === "(") cls = "fn";
        else if (isJson && /^(true|false|null)$/i.test(raw)) cls = "kw";
      }

      out += cls ? `<span class="tk-${cls}">${esc(raw)}</span>` : esc(raw);
      last = m.index + raw.length;
    }

    return out + esc(src.slice(last));
  }

  /* --------------------------------------------------------- ilustrasi */
  /* viewBox 200×200, stroke navy + isian teal. Dipakai lewat `illu: "api"`. */
  const ILLU = {
    api: `<svg viewBox="0 0 200 200" fill="none" stroke="#1e3a5f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
      <rect x="18" y="26" width="58" height="42" rx="8" fill="#fff"/>
      <rect x="124" y="26" width="58" height="42" rx="8" fill="#00a99d" stroke="#1e3a5f"/>
      <rect x="60" y="132" width="80" height="44" rx="8" fill="#fff"/>
      <path d="M47 68v34h106V68"/><path d="M100 102v30"/>
      <path d="M86 118l14 14 14-14" fill="none"/>
    </svg>`,
    waiter: `<svg viewBox="0 0 200 200" fill="none" stroke="#1e3a5f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="100" cy="42" r="22" fill="#fff"/>
      <path d="M62 170v-32a38 38 0 0 1 76 0v32"/>
      <path d="M138 112h40"/>
      <ellipse cx="178" cy="112" rx="20" ry="8" fill="#00a99d" stroke="#1e3a5f"/>
      <path d="M178 104V92"/>
    </svg>`,
    git: `<svg viewBox="0 0 200 200" fill="none" stroke="#1e3a5f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M60 160V40"/><path d="M60 96h44a36 36 0 0 0 36-36"/>
      <circle cx="60" cy="172" r="14" fill="#fff"/>
      <circle cx="60" cy="28" r="14" fill="#fff"/>
      <circle cx="140" cy="48" r="14" fill="#00a99d" stroke="#1e3a5f"/>
    </svg>`,
    database: `<svg viewBox="0 0 200 200" fill="none" stroke="#1e3a5f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="100" cy="44" rx="62" ry="22" fill="#00a99d" stroke="#1e3a5f"/>
      <path d="M38 44v56c0 12 28 22 62 22s62-10 62-22V44"/>
      <path d="M38 100v56c0 12 28 22 62 22s62-10 62-22v-56"/>
    </svg>`,
    shield: `<svg viewBox="0 0 200 200" fill="none" stroke="#1e3a5f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M100 22l62 24v50c0 44-30 70-62 82-32-12-62-38-62-82V46z" fill="#fff"/>
      <path d="M74 100l20 20 34-38" stroke="#00a99d" stroke-width="12"/>
    </svg>`,
    speed: `<svg viewBox="0 0 200 200" fill="none" stroke="#1e3a5f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M26 142a78 78 0 1 1 148 0" fill="#fff"/>
      <path d="M100 136l44-44" stroke="#00a99d" stroke-width="12"/>
      <circle cx="100" cy="142" r="12" fill="#1e3a5f"/>
    </svg>`,
    roadmap: `<svg viewBox="0 0 200 200" fill="none" stroke="#1e3a5f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M40 170c0-30 120-30 120-70S60 70 60 36"/>
      <circle cx="60" cy="30" r="13" fill="#fff"/>
      <circle cx="100" cy="100" r="13" fill="#fff"/>
      <circle cx="40" cy="176" r="13" fill="#00a99d" stroke="#1e3a5f"/>
    </svg>`,
    compare: `<svg viewBox="0 0 200 200" fill="none" stroke="#1e3a5f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
      <rect x="20" y="40" width="68" height="120" rx="10" fill="#fff"/>
      <rect x="112" y="40" width="68" height="120" rx="10" fill="#00a99d" stroke="#1e3a5f"/>
      <path d="M100 26v148"/>
    </svg>`,
    code: `<svg viewBox="0 0 200 200" fill="none" stroke="#1e3a5f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
      <rect x="20" y="36" width="160" height="128" rx="12" fill="#fff"/>
      <path d="M20 70h160" />
      <path d="M78 100l-22 22 22 22M122 100l22 22-22 22" stroke="#00a99d" stroke-width="10"/>
    </svg>`,
  };

  /* ------------------------------------------------------- ikon footer */
  const ICON = {
    fb: `<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="4" width="40" height="40" rx="10" fill="#00a99d"/><path d="M27.3 44V29.3h4.9l.8-5.8h-5.7v-3.6c0-1.6.5-2.8 2.9-2.8h3V11.7c-.6-.1-2.4-.3-4.6-.3-4.5 0-7.6 2.8-7.6 7.9v3.9h-5v5.8h5V44h6.3z" fill="#fff"/></svg>`,
    ig: `<svg viewBox="0 0 48 48" fill="none" stroke="#00a99d" stroke-width="3" aria-hidden="true"><rect x="5.5" y="5.5" width="37" height="37" rx="11"/><circle cx="24" cy="24" r="8.6"/><circle cx="34.6" cy="13.4" r="2.6" fill="#00a99d" stroke="none"/></svg>`,
    yt: `<svg viewBox="0 0 48 48" fill="none" stroke="#00a99d" stroke-width="3" aria-hidden="true"><rect x="4.5" y="10.5" width="39" height="27" rx="8"/><path d="M20.5 17.8l10.4 6.2-10.4 6.2z" fill="#00a99d" stroke="none"/></svg>`,
    /* Ikon swipe — SATU-SATUNYA, selalu di footer kanan (aturan CLAUDE.md). */
    swipe: `<svg viewBox="0 0 64 64" fill="none" stroke="#111111" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M22 10h16" stroke-dasharray="4 5"/>
      <path d="M27 5l-5 5 5 5"/>
      <path d="M28 40V23a4 4 0 0 1 8 0v12"/>
      <path d="M36 29a3.6 3.6 0 0 1 7.2 0v6"/>
      <path d="M43.2 32a3.6 3.6 0 0 1 7.2 0v12c0 8.3-5.3 14-13.3 14h-3.4c-4.3 0-7-1.8-9-5.3l-6.3-11a3.8 3.8 0 0 1 5.8-4.6l3.8 3.9"/>
    </svg>`,
    save: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1z"/></svg>`,
    share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>`,
  };

  /* ------------------------------------------------------ block renderer */
  const BLOCKS = {
    heading: (b) => `<h2 class="headline">${rich(b.text)}</h2>`,

    lead: (b) => `<p class="lead">${rich(b.text)}</p>`,

    text: (b) => `<p class="text">${rich(b.text)}</p>`,

    card: (b) => `
      <div class="card">
        ${b.title ? `<h3 class="card__title">${rich(b.title)}</h3>` : ""}
        <p class="card__text">${rich(b.text)}</p>
      </div>`,

    /** items: ["teks"] | [{mark, text}] — variant: dot | check | cross | num */
    list: (b) => {
      const variant = b.variant || "dot";
      const rows = b.items
        .map((it, i) => {
          const item = typeof it === "string" ? { text: it } : it;
          const mark =
            item.mark ||
            ({ check: "✓", cross: "✕", num: String(i + 1).padStart(2, "0"), dot: "•" }[variant] || "•");
          return `<li class="list__item"><span class="list__mark">${esc(mark)}</span><span>${rich(item.text)}</span></li>`;
        })
        .join("");
      return `<ul class="list list--${variant}">${rows}</ul>`;
    },

    steps: (b) => {
      const rows = b.items
        .map((t, i) => `
          <div class="steps__row">
            <span class="steps__no">${String(i + 1).padStart(2, "0")}</span>
            <span class="steps__txt">${rich(t)}</span>
          </div>`)
        .join("");
      return `<div class="steps">${rows}</div>`;
    },

    /** tone: neutral | bad | good */
    code: (b) => {
      const tone = b.tone && b.tone !== "neutral" ? ` code--${b.tone}` : "";
      const bar =
        b.file || b.lang
          ? `<div class="code__bar">
               <span class="code__file">${esc(b.file || "")}</span>
               ${b.lang ? `<span class="code__lang">${esc(b.lang)}</span>` : ""}
             </div>`
          : "";
      return `<div class="code${tone}">${bar}<pre><code>${highlight(b.code.replace(/^\n+|\n+$/g, ""), b.lang)}</code></pre></div>`;
    },

    /** cols: [{head, text, tone}] — tepat 2 kolom */
    compare: (b) => {
      const cols = b.cols
        .map((c) => `
          <div class="compare__col${c.tone ? ` compare__col--${c.tone}` : ""}">
            <h3 class="compare__head">${rich(c.head)}</h3>
            <p class="compare__body">${rich(c.text)}</p>
          </div>`)
        .join("");
      return `<div class="compare">${cols}</div>`;
    },

    table: (b) => {
      const head = b.head ? `<thead><tr>${b.head.map((h) => `<th>${rich(h)}</th>`).join("")}</tr></thead>` : "";
      const body = b.rows.map((r) => `<tr>${r.map((c) => `<td>${rich(c)}</td>`).join("")}</tr>`).join("");
      return `<table class="table">${head}<tbody>${body}</tbody></table>`;
    },

    /** items: [{code, text}] */
    chips: (b) => {
      const chips = b.items
        .map((it) => {
          const item = typeof it === "string" ? { text: it } : it;
          return `<span class="chip">${item.code ? `<b>${esc(item.code)}</b>` : ""}${item.text ? rich(item.text) : ""}</span>`;
        })
        .join("");
      return `<div class="chips">${chips}</div>`;
    },

    /** before/after: {num, cap} */
    stats: (b) => `
      <div class="stats">
        <div class="stat stat--bad"><span class="stat__num">${esc(b.before.num)}</span><span class="stat__cap">${esc(b.before.cap)}</span></div>
        <div class="stats__arrow">→</div>
        <div class="stat stat--good"><span class="stat__num">${esc(b.after.num)}</span><span class="stat__cap">${esc(b.after.cap)}</span></div>
      </div>`,

    /**
     * Screenshot produk untuk postingan promosi.
     * name  : kunci di window.QKShots (lihat js/shots-<produk>.js)
     * cap   : keterangan di bawah gambar (opsional)
     * crop  : "top" memotong bagian bawah gambar, untuk tangkapan layar panjang
     *
     * Sumbernya WAJIB data URI. Gambar dari luar halaman membuat canvas
     * tainted sehingga Download PNG gagal di slide ini saja (CLAUDE.md §6).
     */
    shot: (b) => {
      const src = (window.QKShots || {})[b.name];
      if (!src) {
        console.warn("[qkoh] Screenshot tidak ketemu: " + b.name);
        return "";
      }
      return `
      <figure class="shot${b.crop === "top" ? " shot--crop" : ""}">
        <span class="shot__frame"><img src="${esc(src)}" alt=""></span>
        ${b.cap ? `<figcaption class="shot__cap">${rich(b.cap)}</figcaption>` : ""}
      </figure>`;
    },
    illu: (b) => `
      <div class="illu${b.size === "sm" ? " illu--sm" : ""}">
        <div class="illu__circle">${ILLU[b.name] || ILLU.code}</div>
      </div>`,

    ask: (b) => `
      <div class="ask">
        <p class="ask__label">${esc(b.label || "Giliran kamu")}</p>
        <p class="ask__text">${rich(b.text)}</p>
      </div>`,

    cta: (b) => {
      const items = (b.items || ["Simpan postingan ini", "Bagikan ke teman belajarmu"])
        .map((t, i) => `<span class="cta__item">${i === 0 ? ICON.save : ICON.share}${rich(t)}</span>`)
        .join("");
      return `<div class="cta">${items}</div>`;
    },

    spacer: (b) => `<div style="flex:1 1 ${b.grow || 0}px;min-height:0"></div>`,
  };

  /* --------------------------------------------------- bagian slide ---- */

  /** Ukuran tiap klaster titik dalam satuan grid (kolom × baris), jarak 26 px. */
  const DOT_GRID = {
    tl: [6, 5],
    tr: [7, 6],
    ml: [2, 3],
    mr: [2, 3],
    bl: [2, 4],
    br: [2, 5],
  };

  /**
   * Klaster titik dekoratif di tepi kiri/kanan (ciri khas feed lama).
   * Digambar sebagai <circle>, bukan background radial-gradient — html2canvas
   * tidak merender gradient ber-tile sehingga dots-nya hilang di PNG.
   */
  function renderDots(spec, isCover) {
    if (spec === false) return "";
    const spots = Array.isArray(spec) ? spec : isCover ? ["tl", "tr", "ml", "mr", "bl", "br"] : ["tl", "mr", "bl"];
    const step = 26;
    const r = 4.5;

    return spots
      .map((s) => {
        const [cols, rows] = DOT_GRID[s] || DOT_GRID.tl;
        const w = cols * step;
        const h = rows * step;
        let circles = "";
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            circles += `<circle cx="${x * step + step / 2}" cy="${y * step + step / 2}" r="${r}"/>`;
          }
        }
        return `<span class="dots dots--${s}"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="#8fd9d3" aria-hidden="true">${circles}</svg></span>`;
      })
      .join("");
  }

  /**
   * Logo cover, urutan prioritas:
   *   { brand: "git" }  logo resmi teknologi (js/logos.js)
   *   { icon: "api" }   ikon garis untuk topik tanpa brand, warna = accent
   *   { file: "…png" }  gambar sendiri
   *   { illu: "git" }   ilustrasi bawaan dalam lingkaran
   *   { text: "JS" }    badge inisial — cadangan terakhir
   */
  function renderLogo(logo, accent) {
    if (!logo) return "";
    const lib = window.QKLogos || { brands: {}, icons: {} };
    const wrap = (inner) => `<div class="cover__logo">${inner}</div>`;

    const brand = lib.brands[logo.brand];
    if (brand) {
      const behind = brand.behind ? `<rect width="24" height="24" fill="${brand.behind}"/>` : "";
      return wrap(
        `<svg viewBox="0 0 24 24" role="img" aria-label="${esc(logo.brand)}">${behind}<path d="${brand.d}" fill="${logo.color || brand.color}"/></svg>`
      );
    }

    const icon = lib.icons[logo.icon];
    if (icon) {
      const def = typeof icon === "string" ? { vb: "0 0 24 24", sw: 1.5, inner: icon } : icon;
      return wrap(
        `<svg viewBox="${def.vb}" fill="none" stroke="${logo.color || accent || "#00a99d"}" stroke-width="${def.sw}" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${esc(logo.icon)}">${def.inner}</svg>`
      );
    }

    if (logo.file) return wrap(`<img src="${esc(logo.file)}" alt="">`);
    if (logo.illu) return wrap(`<div class="illu__circle">${ILLU[logo.illu] || ILLU.code}</div>`);

    const text = String(logo.text || "").toUpperCase();
    const wide = text.length >= 3 ? " logo-badge--wide" : "";
    return wrap(`<span class="logo-badge${wide}">${esc(text)}</span>`);
  }

  /** Judul + balok teal yang bleed ke tepi kanan kanvas. */
  function renderTitleBand(text, tag, extraClass) {
    return `
      <div class="titleband">
        <${tag} class="${extraClass}">${rich(text)}</${tag}>
        <span class="titleband__bar"></span>
      </div>`;
  }

  function renderFoot(content, isLast) {
    const s = content.socials || {};
    const items = [
      s.fb !== false ? `<span class="social">${ICON.fb}${esc(s.fb || "Qkoh Santoso")}</span>` : "",
      s.ig !== false ? `<span class="social">${ICON.ig}${esc(s.ig || "qkoh_st")}</span>` : "",
      s.yt !== false ? `<span class="social">${ICON.yt}${esc(s.yt || "qkoh st")}</span>` : "",
    ].join("");
    /* ATURAN: ikon swipe hanya satu, di footer kanan.
       Di slide terakhir swipe diganti logo @qkoh_st supaya sudutnya tidak kosong.
       Sumbernya data URI dari js/logos.js — file gambar eksternal akan membuat
       canvas tainted (Download PNG gagal) saat halaman dibuka lewat file://. */
    const logoSrc = content.logoFile || (window.QKLogos && window.QKLogos.account) || "assets/logo.png";
    const mark = isLast
      ? `<span class="swipe swipe--logo"><img src="${esc(logoSrc)}" alt="@qkoh_st"></span>`
      : `<span class="swipe">${ICON.swipe}</span>`;
    return `
      <footer class="slide__foot">
        <span class="foot__bar"></span>
        <div class="socials">${items}</div>
        ${mark}
      </footer>`;
  }

  /** Ilustrasi untuk slide ucapan (js/logos.js → QKEventArt). */
  function renderEventArt(nama) {
    const art = (window.QKEventArt || {})[nama];
    if (!art) return "";
    return `<div class="event__art"><svg viewBox="0 0 200 200" role="img" aria-label="${esc(nama)}">${art}</svg></div>`;
  }

  /* ------------------------------------------------------ slide builder */
  function buildSlide(slide, index, total, content) {
    const isCover = slide.type === "cover";
    const isEvent = slide.type === "event";
    const isLast = index === total - 1;

    /* Slide ucapan: satu slide, tanpa nomor langkah, isi rata tengah. */
    if (isEvent) {
      return el(`
        <article class="slide slide--event" data-index="${index + 1}">
          ${renderDots(slide.dots, true)}
          <div class="slide__body slide__body--center">
            ${renderEventArt(slide.art)}
            ${slide.eyebrow ? `<p class="event__eyebrow">${esc(slide.eyebrow)}</p>` : ""}
            <p class="event__title">${esc(slide.title || "")}</p>
            ${slide.subtitle ? `<p class="event__sub">${esc(slide.subtitle)}</p>` : ""}
            ${slide.note ? `<p class="event__note">${rich(slide.note)}</p>` : ""}
          </div>
          ${renderFoot(content, isLast)}
        </article>`);
    }
    const blocks = (slide.blocks || []).map((b) => (BLOCKS[b.type] || BLOCKS.text)(b)).join("\n");

    let head = "";
    let body = "";

    if (isCover) {
      /* Cover: label topik + logo + (part) + judul berbalok + paragraf. */
      body = [
        content.topic ? `<p class="cover__topic">${esc(content.topic)}</p>` : "",
        renderLogo(slide.logo || content.logo, content.accent),
        slide.part ? `<p class="cover__part">${esc(slide.part)}</p>` : "",
        slide.title ? renderTitleBand(slide.title, "h1", `title${slide.titleSize === "sm" ? " title--sm" : ""}`) : "",
        blocks,
      ].join("\n");
    } else {
      const eyebrow = slide.eyebrow
        ? `<span class="eyebrow">${esc(slide.eyebrow)}</span>`
        : slide.step
        ? "<span></span>"
        : "";
      head = eyebrow || slide.step ? `<header class="slide__top">${eyebrow}${slide.step ? `<span class="step">${esc(slide.step)}</span>` : ""}</header>` : "";
      body = [
        slide.title ? (slide.band === false ? `<h2 class="headline">${rich(slide.title)}</h2>` : renderTitleBand(slide.title, "h2", "headline")) : "",
        blocks,
      ].join("\n");
    }

    const accent = content.accent ? ` style="--accent:${content.accent}"` : "";

    return el(`
      <article class="slide slide--${slide.type || "content"}" data-index="${index + 1}"${accent}>
        ${renderDots(slide.dots, isCover)}
        ${head}
        <div class="slide__body${slide.center || isCover ? " slide__body--center" : ""}">
          ${body}
        </div>
        ${renderFoot(content, isLast)}
      </article>`);
  }

  /* ------------------------------------------------------------- export */
  async function captureSlide(stage) {
    const slide = stage.querySelector(".slide");
    stage.classList.add("is-capturing");
    try {
      await document.fonts.ready;
      /* Ukuran diambil dari slide-nya sendiri — postingan ucapan memakai
         format persegi 1080×1080, konten biasa 1080×1350. */
      return await html2canvas(slide, {
        width: slide.offsetWidth,
        height: slide.offsetHeight,
        scale: 1,
        backgroundColor: "#ffffff",
        useCORS: true,
        logging: false,
      });
    } finally {
      stage.classList.remove("is-capturing");
    }
  }

  function saveCanvas(canvas, filename) {
    let href;
    try {
      href = canvas.toDataURL("image/png");
    } catch (err) {
      /* SecurityError = canvas tainted oleh gambar lintas-origin (biasanya
         karena halaman dibuka lewat file://, bukan server lokal). */
      showError(
        "Export gagal: canvas terkunci karena ada gambar dari luar halaman. " +
          "Buka file ini lewat server lokal (python -m http.server), bukan file://."
      );
      throw err;
    }
    const a = document.createElement("a");
    a.href = href;
    a.download = filename;
    a.click();
  }

  function showError(message) {
    const box = document.getElementById("warnings");
    if (box) box.textContent = "⚠ " + message;
    console.error(message);
  }

  /* --------------------------------------------------------- overflow QC */
  function checkOverflow(stage) {
    const body = stage.querySelector(".slide__body");
    const over = body.scrollHeight > body.clientHeight + 1;
    stage.classList.toggle("is-overflow", over);
    return over;
  }

  /* --------------------------------------------------- jadwal & caption */

  /**
   * Jam tayang diambil dari js/catalog.js — sumber yang sama dengan index.html,
   * supaya tidak ada dua versi jadwal yang berbeda. Dicocokkan lewat nama file.
   */
  function jadwalHalaman(content) {
    const baku = (window.QKJadwal && window.QKJadwal.time) || "19:00 WIB";
    const nama = decodeURIComponent((location.pathname.split("/").pop() || "")).toLowerCase();
    const daftar = (window.QKCatalog || []).reduce((a, g) => a.concat(g.items || []), []);
    const entri =
      daftar.find((i) => (i.file || "").toLowerCase() === nama) ||
      daftar.find((i) => i.title === content.headline);

    if (!entri) {
      console.warn("[qkoh] Entri katalog untuk halaman ini tidak ketemu — jam tayang memakai nilai baku.");
      return { time: baku, reason: (window.QKJadwal && window.QKJadwal.reason) || "" };
    }
    return { time: entri.time || baku, reason: entri.reason || "" };
  }

  /**
   * Caption + hashtag sebagai bilah sticky di bawah layar, bisa dibuka-tutup.
   * Tombol Copy ada di baris atasnya, jadi tidak perlu dibuka dulu untuk menyalin.
   */
  function buildCaptionBar(content, total) {
    const panel = document.getElementById("caption");
    if (!panel) return;

    const tags = (content.hashtags || []).join(" ");
    const teks = `${content.caption || ""}\n\n${tags}`.trim();
    const jadwal = jadwalHalaman(content);
    const tinggi = content.format === "1:1" ? 1080 : 1350;
    const meta = `${total} slide · 1080×${tinggi} px · posting ${content.date || "—"} pukul ${jadwal.time}`;

    panel.className = "capbar";
    panel.innerHTML = `
      <div class="capbar__inner">
        <button class="capbar__toggle" type="button" aria-expanded="false">
          <span class="capbar__chev" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg>
          </span>
          <span class="capbar__title">Caption &amp; hashtag</span>
          <span class="capbar__meta"${jadwal.reason ? ` data-tip="${esc(jadwal.reason)}"` : ""}>${esc(meta)}</span>
        </button>
        <button class="btn btn--primary capbar__copy" type="button">Copy caption</button>
        <div class="capbar__body"><pre></pre></div>
      </div>`;

    panel.querySelector("pre").textContent = teks;

    const toggle = panel.querySelector(".capbar__toggle");
    toggle.addEventListener("click", () => {
      const buka = panel.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(buka));
    });

    const copy = panel.querySelector(".capbar__copy");
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(teks);
        copy.textContent = "Tersalin ✓";
      } catch (err) {
        copy.textContent = "Gagal menyalin";
        console.error(err);
      }
      setTimeout(() => (copy.textContent = "Copy caption"), 1600);
    });

    document.body.classList.add("has-capbar");
  }

  /* ----------------------------------------------------------- bootstrap */
  function render(content) {
    const deck = document.getElementById("deck");
    const total = content.slides.length;
    const slug = content.slug || slugify(content.topic || "carousel");

    /* Format kanvas: "1:1" untuk postingan ucapan, selain itu 4:5. */
    const tinggi = content.format === "1:1" ? 1080 : 1350;
    document.documentElement.style.setProperty("--slide-h", tinggi + "px");

    deck.innerHTML = "";

    content.slides.forEach((slide, i) => {
      const n = String(i + 1).padStart(2, "0");
      const stage = el(`
        <div class="stage">
          <div class="stage__head">
            <span>Slide ${n} / ${String(total).padStart(2, "0")}</span>
            <button class="stage__dl" type="button">Download PNG</button>
          </div>
          <div class="stage__frame"></div>
        </div>`);

      stage.querySelector(".stage__frame").appendChild(buildSlide(slide, i, total, content));
      stage.querySelector(".stage__dl").addEventListener("click", async (ev) => {
        const btn = ev.currentTarget;
        btn.disabled = true;
        btn.textContent = "Rendering…";
        try {
          saveCanvas(await captureSlide(stage), `qkoh_st-${slug}-${n}.png`);
        } finally {
          btn.disabled = false;
          btn.textContent = "Download PNG";
        }
      });

      deck.appendChild(stage);
    });

    buildCaptionBar(content, total);

    fitDeck();

    document.title = `${content.topic || "Carousel"} — @qkoh_st`;
    const head = document.querySelector(".workbench__head h1");
    if (head) head.textContent = content.headline || content.topic || "Carousel @qkoh_st";
    const sub = document.querySelector(".workbench__head p");
    if (sub) sub.textContent = `${content.day || ""} ${content.date || ""} · ${total} slide · ${content.level || ""}`.trim();

    /* QC: slide yang kontennya meluber dari 1350 px diberi outline merah. */
    const warn = document.getElementById("warnings");
    requestAnimationFrame(() => {
      const bad = [...deck.querySelectorAll(".stage")]
        .map((s, i) => (checkOverflow(s) ? i + 1 : null))
        .filter(Boolean);
      if (warn) {
        warn.innerHTML = bad.length
          ? `⚠ Konten meluber di slide ${bad.join(", ")} — potong teks atau pindahkan ke slide baru sebelum export.`
          : "";
      }
    });
  }

  /* ------------------------------------------------- tata letak preview */
  const DECK_GAP = 24;
  let autoFit = true;

  /** Jumlah kartu per baris menyesuaikan lebar layar (sejalan dengan CSS). */
  function perRow() {
    const w = window.innerWidth;
    if (w < 700) return 1;
    if (w < 1100) return 2;
    return 3;
  }

  /** Hitung --scale supaya tepat PER_ROW kartu muat dalam satu baris. */
  function fitDeck() {
    const deck = document.getElementById("deck");
    if (!deck) return;
    deck.classList.toggle("deck--fit", autoFit);
    if (!autoFit) return;
    const PER_ROW = perRow();
    const lebar = deck.clientWidth - DECK_GAP * (PER_ROW - 1);
    /* Dibulatkan ke bawah: selisih sepersekian piksel saja sudah membuat
       kolom ketiga tidak muat dan turun ke baris berikutnya. */
    const scale = Math.max(0.12, Math.floor((lebar / PER_ROW / 1080) * 1000) / 1000);
    document.documentElement.style.setProperty("--scale", String(scale));
  }

  /**
   * Halaman ini bisa dibuka langsung, atau dimuat di dalam dialog pratinjau
   * index.html lewat <iframe>. Saat dipakai sebagai isi dialog, sebagian
   * perabot halaman kerja disembunyikan — judulnya sudah ada di kepala dialog,
   * dan tombol "← Semua konten" justru akan memuat index di dalam dialognya.
   */
  const DIDALAM_DIALOG = (() => {
    try {
      return window.self !== window.top;
    } catch (err) {
      return true; // akses ditolak = memang di dalam frame
    }
  })();

  /**
   * Tombol kembali ke daftar konten — ditempatkan di dalam toolbar supaya
   * satu baris dengan tombol zoom, dan ikut sticky bersamanya.
   */
  function injectBacklink() {
    if (DIDALAM_DIALOG) return; // dialog sudah punya tombol tutupnya sendiri
    const bar = document.querySelector(".toolbar");
    if (!bar || !document.getElementById("deck") || bar.querySelector(".backlink")) return;
    bar.insertBefore(el('<span class="toolbar__sep"></span>'), bar.firstElementChild);
    bar.insertBefore(el('<a class="backlink" href="../index.html">← Semua konten</a>'), bar.firstElementChild);
  }

  /** Tombol kembali ke atas, muncul setelah halaman digulir. */
  function initToTop() {
    if (document.querySelector(".totop")) return;
    const btn = el(
      '<button class="totop" type="button" aria-label="Kembali ke atas">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg>' +
      "</button>"
    );
    document.body.appendChild(btn);
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    const cek = () => btn.classList.toggle("is-on", window.scrollY > 320);
    window.addEventListener("scroll", cek, { passive: true });
    cek();
  }

  /** Tandai toolbar saat menempel di atas layar, untuk transisi latar kaca. */
  function watchSticky() {
    const bar = document.querySelector(".toolbar");
    if (!bar || typeof IntersectionObserver === "undefined") return;
    new IntersectionObserver(
      ([entri]) => bar.classList.toggle("is-stuck", entri.intersectionRatio < 1),
      { threshold: [1], rootMargin: "-13px 0px 0px 0px" }
    ).observe(bar);
  }

  /* --------------------------------------------------------- UI toolbar */
  function initToolbar() {
    document.querySelectorAll("[data-scale]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-scale]").forEach((b) => b.classList.toggle("is-active", b === btn));
        if (btn.dataset.scale === "auto") {
          autoFit = true;
          fitDeck();
        } else {
          autoFit = false;
          document.documentElement.style.setProperty("--scale", btn.dataset.scale);
        }
      });
    });

    let tunda;
    window.addEventListener("resize", () => {
      clearTimeout(tunda);
      tunda = setTimeout(fitDeck, 150);
    });

    const all = document.getElementById("download-all");
    if (all) {
      all.addEventListener("click", async () => {
        const stages = [...document.querySelectorAll(".stage")];
        const slug = (window.CONTENT && window.CONTENT.slug) || "carousel";
        all.disabled = true;
        try {
          for (let i = 0; i < stages.length; i++) {
            all.textContent = `Rendering ${i + 1}/${stages.length}…`;
            saveCanvas(await captureSlide(stages[i]), `qkoh_st-${slug}-${String(i + 1).padStart(2, "0")}.png`);
            await new Promise((r) => setTimeout(r, 400)); // beri jeda agar browser tidak memblokir unduhan beruntun
          }
        } finally {
          all.disabled = false;
          all.textContent = "Download semua PNG";
        }
      });
    }
  }

  window.QKCarousel = { render, highlight, ILLU, ICON };

  document.addEventListener("DOMContentLoaded", () => {
    if (DIDALAM_DIALOG) document.documentElement.classList.add("is-embed");
    injectBacklink();
    initToTop();
    watchSticky();
    initToolbar();
    if (window.CONTENT) render(window.CONTENT);
    fitDeck();
  });
})();
