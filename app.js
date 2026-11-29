const REVIEWS = [
  {
    id: 'galit',
    title: 'Galit (★)',
    category: 'bites',
    categoryLabel: 'Michelin Star · Bites',
    neighborhood: 'Lincoln Park',
    date: '2024-03-07',
    dateLabel: 'Mar 7, 2024',
    score: 4.6,
    cover: 'assets/img/course-1.jpg',
    excerpt: 'Chef Zach Engel’s Middle-Eastern 4-course “choose your own adventure” with massive fresh pita, masabacha hummus, lamb basteeya, and biblical-method dessert wine.',
    highlights: ['Masabacha hummus & pita', 'Lamb basteeya', 'Keo St. John Commandaria'],
    verdict: 'Would definitely go back—shalom y’all!',
    sections: [
      {
        heading: 'First Impressions',
        paragraphs: [
          'I visited Galit, a Michelin-starred Middle Eastern restaurant in the heart of Lincoln Park. Immediately upon sitting down, two things stood out: how lively the room was, and how clearly you could see straight into the bustling kitchen.',
          'I ordered the “4-course choose your own adventure” with the wine accompaniment—excited to explore spices and dishes I don’t usually get to try.'
        ],
        photos: []
      },
      {
        heading: 'Hummus & Salatim',
        paragraphs: [
          'We started with masabacha hummus, labneh, sweet potato, ezme, and pickles. My first thought when the plates landed: “Wow, look at the size of that pita bread!” The labneh with warm pita felt like a sweet-and-tangy upgrade to butter on a roll, and the masabacha hummus completely changed my mind about hummus.',
          'Paired with Keush ‘Ultra’ Blanc de Noir Brut Nature from Armenia—light, crisp, and bubbly.'
        ],
        photos: [
          { src: 'assets/img/course-1.jpg', caption: 'Hummus, salatim, and that unforgettable ballooning pita' }
        ]
      },
      {
        heading: 'Mezze & Over Coal',
        paragraphs: [
          'For mezze, I went with grape leaves (fresh, bright, and balanced by the yellow saffron sauce) and warm, earthy duqqa-spiced carrots paired with Yarden ‘Golan Heights’ Chardonnay.',
          'The main course—lamb basteeya paired with Chateau Musar Gaston Hochar from Lebanon—was tender and reminiscent of a savory-sweet pot pie with its light dusting of powdered sugar, alongside a crispy bite of mushroom schnitzel.'
        ],
        photos: [
          { src: 'assets/img/course-2.jpg', caption: 'Mezze: grape leaves with saffron sauce and duqqa-spiced carrots' },
          { src: 'assets/img/course-3.jpg', caption: 'Over Coal: tender lamb basteeya' }
        ]
      },
      {
        heading: 'Dessert',
        paragraphs: [
          'Finished with olive oil cake topped with cloud-like crispy meringue, paired with Keo St. John Commandaria from Cyprus—a deeply sweet dessert wine made in a centuries-old solera-style method.'
        ],
        photos: [
          { src: 'assets/img/course-4.jpg', caption: 'Olive oil cake with airy crispy meringue' },
          { src: 'assets/img/biblical-wine.jpg', caption: 'Keo St. John Commandaria from Cyprus' }
        ]
      }
    ]
  },
  {
    id: 'sawada-coffee',
    title: 'Sawada Coffee',
    category: 'brews',
    categoryLabel: 'Specialty Coffee · Brews',
    neighborhood: 'West Loop',
    date: '2024-03-09',
    dateLabel: 'Mar 9, 2024',
    score: 4.4,
    cover: 'assets/img/mocha-cookie.jpg',
    excerpt: 'A tucked-away West Loop gem serving the High Five Mocha—orange peel, Japanese sanshō spice, optional Lion’s Mane—and a massive powdered-sugar chocolate cookie.',
    highlights: ['High Five Mocha', 'Lion’s Mane add-in', 'Green Street BBQ next door'],
    verdict: 'Gets crowded at peak hours and priced like specialty coffee, but the vibe, creative menu, and add-in options (CBD or Lion’s Mane) make it a West Loop standout.',
    sections: [
      {
        heading: 'Trendy & Curated',
        paragraphs: [
          'Sawada Coffee is a tucked-away gem in the busy West Loop. Step through the front door and you’re greeted by sticker-covered walls, a dimly lit chandelier, and a line that moves fast despite stretching toward the street.',
          'Past the coffee bar sits a large sunken dining area shared with Green Street Smoked Meats—making the whole space effortlessly cool to hang out in.'
        ],
        photos: [
          { src: 'assets/img/chandelier.jpg', caption: 'Dimly lit chandelier and graffiti-lined waiting area' },
          { src: 'assets/img/skateboard.jpg', caption: 'Artsy, cozy West Loop café interior' }
        ]
      },
      {
        heading: 'High Five Mocha & Cookie',
        paragraphs: [
          'Mocha is my go-to coffee, and the High Five Mocha (inspired by sister spot High Five Ramen) tastes nothing like an ordinary mocha. Bright orange peel leads the way alongside aromatic Japanese sanshō spice, chocolate, and espresso. I added Lion’s Mane mushroom for $3 and finished it in roughly 30 seconds flat.',
          'The chocolate powdered-sugar cookie was rich, ultra-sweet, and easily big enough to split.'
        ],
        photos: [
          { src: 'assets/img/mocha-cookie.jpg', caption: 'High Five Mocha + oversized chocolate cookie' }
        ]
      }
    ]
  },
  {
    id: 'sun-rey-cafe',
    title: 'Sun Rey Cafe',
    category: 'bites',
    categoryLabel: 'Filipino Breakfast · Bites',
    neighborhood: 'Wicker Park / Humboldt Park',
    date: '2024-03-31',
    dateLabel: 'Mar 31, 2024',
    score: 4.3,
    cover: 'assets/img/src-2.jpg',
    excerpt: 'Longganisa sausage, crunchy garlic fried rice, and the warmest family-owned kitchen energy in the neighborhood.',
    highlights: ['Manila Breakfast', 'Sweet longganisa sausage', 'Warm family hospitality'],
    verdict: 'Authentic, welcoming, and a local family-owned business I’m thrilled to support.',
    sections: [
      {
        heading: 'Manila Breakfast',
        paragraphs: [
          'Sun Rey Cafe serves classic American and Filipino breakfast dishes near Wicker Park and Humboldt Park. When in doubt I go for the house specialty, and the Filipino family who owns the café assured me I’d love the Manila Breakfast.',
          'You can look straight into the open kitchen while the staff chats warmly with guests—it genuinely felt like eating in a Filipino grandma’s personal kitchen.'
        ],
        photos: [
          { src: 'assets/img/src-1.jpg', caption: 'Cozy neighborhood café vibes' }
        ]
      },
      {
        heading: 'The Plate',
        paragraphs: [
          'The sweet longganisa sausage was a delicious surprise paired with crunchy, garlicky fried rice. Pro tip for next time: ask for the fried egg over-easy so the yolk mixes right into the garlic rice.'
        ],
        photos: [
          { src: 'assets/img/src-2.jpg', caption: 'The Manila Breakfast: sweet longganisa and garlic fried rice' }
        ]
      }
    ]
  },
  {
    id: 'breakfast-house',
    title: 'Breakfast House',
    category: 'bites',
    categoryLabel: 'Neighborhood Diner · Bites',
    neighborhood: 'Lakeview',
    date: '2024-03-31',
    dateLabel: 'Mar 31, 2024',
    score: 4.1,
    cover: 'assets/img/bh-1.jpg',
    excerpt: 'An unassuming Lakeview corner spot hiding a warm modern diner, a great glass-served mocha, and a hearty two-sausage house hash.',
    highlights: ['House Hash with dijon aioli', 'Hot mocha in glassware', 'Warm modern diner'],
    verdict: 'Solid Lakeview morning fuel with great service and atmosphere.',
    sections: [
      {
        heading: 'Atmosphere & Coffee',
        paragraphs: [
          'Sitting quietly on the corner of Ashland and Wellington, Breakfast House looks modest from the outside—but step inside and it’s a warm, inviting modern take on a classic diner.',
          'Started with a mocha (forgot to order it iced, which turned out great on a crisp Chicago morning) served in a handsome glass.'
        ],
        photos: [
          { src: 'assets/img/bh-3.jpg', caption: 'Corner of Ashland & Wellington in Lakeview' },
          { src: 'assets/img/bh-2.jpg', caption: 'Hot mocha served in a classic tall glass' }
        ]
      },
      {
        heading: 'House Hash',
        paragraphs: [
          'The House Hash comes loaded with two poached eggs, two kinds of sausage, potatoes, onions, peppers, and dijon aioli. Very filling, flavorful sausages—just add a quick grind of salt and black pepper to wake up the eggs and potatoes.'
        ],
        photos: [
          { src: 'assets/img/bh-1.jpg', caption: 'The House Hash: poached eggs, two sausages, potatoes, and dijon aioli' }
        ]
      }
    ]
  }
];

const CATS = [
  {
    id: 'enyo',
    name: 'Enyo',
    alias: null,
    role: 'Treat Bard',
    cb: 99,
    tier: 'Elder',
    alignment: 'Chaotic Hungry',
    examine: 'A certified greedball stationed permanently within arm’s reach of the nearest human.',
    photo: 'assets/img/enyo.jpg',
    accent: '#9e3a12',
    skills: [
      { label: 'Appetite', cur: 99, max: 99 },
      { label: 'Velcro', cur: 99, max: 99 },
      { label: 'Vocals', cur: 94, max: 99 },
      { label: 'Patience', cur: 23, max: 99 },
    ],
    abilities: [
      { tag: 'SPEC', name: 'Meow on Demand', desc: 'Instant vocal persuasion aimed at the treat jar.' },
      { tag: 'WEAK', name: 'Empty Bowl', desc: 'Patience drains rapidly when snacks are delayed.' },
    ],
  },
  {
    id: 'margalo',
    name: 'Margalo',
    alias: null,
    role: 'Streetcat Sage',
    cb: 92,
    tier: 'Elder',
    alignment: 'Cautious Good',
    examine: 'The lightest, sweetest old lady of the house. Throws a warning hiss at newcomers, then melts for belly rubs.',
    photo: 'assets/img/margalo.jpg',
    accent: '#2e6f5e',
    skills: [
      { label: 'Sweetness', cur: 99, max: 99 },
      { label: 'Belly Rubs', cur: 99, max: 99 },
      { label: 'Caution', cur: 92, max: 99 },
      { label: 'Bravado', cur: 38, max: 99 },
    ],
    abilities: [
      { tag: 'SPEC', name: 'Full-Belly Truce', desc: 'All-over belly pets allowed—zero trap damage.' },
      { tag: 'WEAK', name: 'Sudden Noise', desc: 'Anxious streetcat instincts; disengages early.' },
    ],
  },
  {
    id: 'simba',
    name: 'Simba',
    alias: 'Simbastian · Simbayashi',
    role: 'Canopy Rascal',
    cb: 84,
    tier: 'Junior',
    alignment: 'Chaotic Playful',
    examine: 'A top-of-the-cat-tree rascal who spars with Clio and refuses to let you stop petting him.',
    photo: 'assets/img/simba.jpg',
    accent: '#b6721f',
    skills: [
      { label: 'Agility', cur: 99, max: 99 },
      { label: 'Pet Greed', cur: 99, max: 99 },
      { label: 'Thieving', cur: 91, max: 99 },
      { label: 'Play', cur: 94, max: 99 },
    ],
    abilities: [
      { tag: 'SPEC', name: 'Do Not Stop', desc: 'Firm reminder bite if your petting hand slows down.' },
      { tag: 'DUO', name: 'Clio', desc: 'Younger-sibling co-op chaos & cat-tree tag.' },
    ],
  },
  {
    id: 'clio',
    name: 'Clio',
    alias: 'Part Norwegian Forest Cat',
    role: 'Forest Berserker',
    cb: 96,
    tier: 'Junior',
    alignment: 'Chaotic Loyal',
    examine: 'A chaotic fluffball—spicy (scratch, bite, hiss) with strangers, fiercely loyal on her own terms.',
    photo: 'assets/img/clio.jpg',
    accent: '#2b5478',
    skills: [
      { label: 'Chaos', cur: 99, max: 99 },
      { label: 'Slayer', cur: 99, max: 99 },
      { label: 'Fluff Def', cur: 93, max: 99 },
      { label: 'Loyalty', cur: 92, max: 99 },
    ],
    abilities: [
      { tag: 'SPEC', name: 'Spicy Greeting', desc: 'Instant hiss-and-swipe defense vs. unvetted guests.' },
      { tag: 'DUO', name: 'Simba', desc: 'Younger-sibling sparring partner; unlocks cuddles for inner circle.' },
    ],
  },
];

const GALLERY = [
  { src: 'assets/img/enyo.jpg', title: 'Enyo', meta: 'The Paws · Portrait' },
  { src: 'assets/img/course-1.jpg', title: 'Pita & Salatim at Galit', meta: 'Lincoln Park · Bites' },
  { src: 'assets/img/chandelier.jpg', title: 'Sawada Entryway Chandelier', meta: 'West Loop · Brews' },
  { src: 'assets/img/biblical-wine.jpg', title: 'Commandaria Dessert Wine', meta: 'Galit · Wine Pairing' },
  { src: 'assets/img/skateboard.jpg', title: 'Sawada Café Details', meta: 'West Loop · Brews' },
  { src: 'assets/img/src-2.jpg', title: 'Manila Breakfast at Sun Rey Cafe', meta: 'Wicker Park · Bites' },
];

let activeLightboxItems = GALLERY;
let activeLightboxIndex = 0;
let activeReviewId = null;

function reviewPhotos(review) {
  return review.sections.flatMap((s) => s.photos || []);
}

function initTheme() {
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const meta = document.querySelector('meta[name="theme-color"]');

  const apply = (theme) => {
    root.dataset.theme = theme;
    btn?.setAttribute('aria-pressed', String(theme === 'dark'));
    meta?.setAttribute('content', theme === 'dark' ? '#0e1013' : '#f7f4ee');
  };

  let saved = null;
  try { saved = localStorage.getItem('bbp-theme'); } catch (_) {}
  apply(saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

  btn?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem('bbp-theme', next); } catch (_) {}
  });
}

function initScrollChrome() {
  const bar = document.getElementById('scroll-progress-bar');
  const sections = ['reviews', 'paws', 'gallery', 'about']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = document.querySelectorAll('[data-nav]');

  const updateProgress = () => {
    if (!bar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = `scaleX(${pct})`;
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  if ('IntersectionObserver' in window && sections.length) {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const id = visible.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.dataset.nav === id);
        });
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.4] }
    );
    sections.forEach((sec) => io.observe(sec));
  }
}

function openLightbox(items, index) {
  const lightbox = document.getElementById('lightbox-dialog');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-cap');
  const lbCounter = document.getElementById('lightbox-counter');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  if (!lightbox || !items.length) return;

  activeLightboxItems = items;
  activeLightboxIndex = ((index % items.length) + items.length) % items.length;
  const item = activeLightboxItems[activeLightboxIndex];

  lbImg.src = item.src;
  lbImg.alt = item.title || item.caption || '';
  lbCap.textContent = item.meta ? `${item.title} — ${item.meta}` : (item.caption || '');
  if (lbCounter) {
    lbCounter.textContent = `${String(activeLightboxIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
  }
  const single = items.length <= 1;
  if (prevBtn) prevBtn.hidden = single;
  if (nextBtn) nextBtn.hidden = single;

  if (!lightbox.open) lightbox.showModal();
}

function syncCounts() {
  const counts = {
    all: REVIEWS.length,
    bites: REVIEWS.filter((r) => r.category === 'bites').length,
    brews: REVIEWS.filter((r) => r.category === 'brews').length,
  };
  document.querySelectorAll('[data-count]').forEach((el) => {
    const key = el.dataset.count;
    if (key in counts) el.textContent = String(counts[key]).padStart(2, '0');
  });
}

function renderReviews(filter = 'all', sort = 'score') {
  const grid = document.getElementById('review-grid');
  if (!grid) return;

  const list = REVIEWS
    .filter((r) => filter === 'all' || r.category === filter)
    .sort((a, b) => (sort === 'score' ? b.score - a.score : b.date.localeCompare(a.date)));

  grid.innerHTML = list.map((r) => {
    const count = reviewPhotos(r).length;
    return `
      <article class="review-card" data-review-id="${r.id}">
        <button class="review-media" type="button" data-open-review="${r.id}" aria-label="Read review: ${r.title}">
          <img src="${r.cover}" alt="${r.title}" loading="lazy">
        </button>
        <div class="review-body">
          <div class="review-meta-row">
            <p class="card-meta">${r.neighborhood} · ${r.dateLabel}</p>
            <p class="score-tag" aria-label="Score ${r.score.toFixed(1)} out of 5">${r.score.toFixed(1)} <span>/ 5</span></p>
          </div>
          <h3><button class="review-title-btn" type="button" data-open-review="${r.id}">${r.title}</button></h3>
          <p class="review-excerpt">${r.excerpt}</p>
          <ul class="highlight-tags">
            ${r.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
          <div class="review-footer">
            <button class="text-link" type="button" data-open-review="${r.id}">Read full notes <span aria-hidden="true">→</span></button>
            <span class="photo-count">${count} photos</span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-open-review]').forEach((btn) => {
    btn.addEventListener('click', () => openReview(btn.dataset.openReview));
  });
}

function openReview(id, updateHash = true) {
  const idx = REVIEWS.findIndex((r) => r.id === id);
  const dialog = document.getElementById('review-dialog');
  if (idx === -1 || !dialog) return;

  const review = REVIEWS[idx];
  const prevReview = REVIEWS[(idx - 1 + REVIEWS.length) % REVIEWS.length];
  const nextReview = REVIEWS[(idx + 1) % REVIEWS.length];
  const allPhotos = reviewPhotos(review);
  activeReviewId = review.id;

  const crumb = document.getElementById('dialog-crumb');
  if (crumb) {
    crumb.textContent = `Field Note ${String(idx + 1).padStart(2, '0')} / ${String(REVIEWS.length).padStart(2, '0')} · ${review.neighborhood}`;
  }

  let photoCursor = 0;
  const sectionsHtml = review.sections.map((section, sIdx) => {
    const sectionNum = String(sIdx + 1).padStart(2, '0');
    const photos = section.photos || [];
    const mediaHtml = photos.length ? `
      <div class="reader-figures ${photos.length === 1 ? 'is-single' : 'is-pair'}">
        ${photos.map((p) => {
          const globalIdx = photoCursor++;
          return `
            <figure class="reader-figure">
              <button type="button" data-review-photo="${globalIdx}" aria-label="Enlarge photo: ${p.caption}">
                <img src="${p.src}" alt="">
              </button>
              <figcaption>${p.caption}</figcaption>
            </figure>
          `;
        }).join('')}
      </div>
    ` : '';

    return `
      <section class="reader-section">
        <div class="reader-prose">
          <p class="reader-section-num">${sectionNum}</p>
          <h3>${section.heading}</h3>
          ${section.paragraphs.map((p) => `<p>${p}</p>`).join('')}
        </div>
        ${mediaHtml}
      </section>
    `;
  }).join('');

  const body = document.getElementById('dialog-body');
  body.innerHTML = `
    <header class="reader-header">
      <p class="mono-label">${review.categoryLabel} · ${review.neighborhood} · ${review.dateLabel}</p>
      <h2 id="dialog-title">${review.title}</h2>
      <p class="reader-dek">${review.excerpt}</p>
      <dl class="reader-ledger">
        <div class="ledger-cell is-accent">
          <dt>Score</dt>
          <dd>${review.score.toFixed(1)} <span>/ 5.0</span></dd>
        </div>
        <div class="ledger-cell">
          <dt>Neighborhood</dt>
          <dd>${review.neighborhood}</dd>
        </div>
        <div class="ledger-cell">
          <dt>Visited</dt>
          <dd>${review.dateLabel}</dd>
        </div>
        <div class="ledger-cell is-wide">
          <dt>Standouts</dt>
          <dd>${review.highlights.join(' · ')}</dd>
        </div>
      </dl>
    </header>

    <div class="reader-flow">
      ${sectionsHtml}
    </div>

    <aside class="reader-verdict" aria-label="Verdict">
      <div class="verdict-score">
        <span class="mono-label">Verdict</span>
        <strong>${review.score.toFixed(1)}<span> / 5.0</span></strong>
      </div>
      <p>${review.verdict}</p>
    </aside>

    <nav class="reader-pager" aria-label="More reviews">
      <button type="button" class="pager-btn" data-jump-review="${prevReview.id}">
        <span class="mono-label">← Previous</span>
        <strong>${prevReview.title}</strong>
      </button>
      <button type="button" class="pager-btn is-next" data-jump-review="${nextReview.id}">
        <span class="mono-label">Next →</span>
        <strong>${nextReview.title}</strong>
      </button>
    </nav>
  `;

  body.querySelectorAll('[data-review-photo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(
        allPhotos.map((p) => ({ src: p.src, title: review.title, meta: p.caption })),
        Number(btn.dataset.reviewPhoto)
      );
    });
  });

  body.querySelectorAll('[data-jump-review]').forEach((btn) => {
    btn.addEventListener('click', () => openReview(btn.dataset.jumpReview));
  });

  if (updateHash && history.replaceState) {
    history.replaceState(null, '', `#review/${review.id}`);
  }

  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function renderCats() {
  const grid = document.getElementById('cat-grid');
  if (!grid) return;

  grid.innerHTML = CATS.map((cat) => {
    const total = cat.skills.reduce((sum, s) => sum + s.cur, 0);
    return `
      <article class="cat-card" style="--cat-accent: ${cat.accent}">
        <header class="cat-sheet-head">
          <button class="cat-avatar" type="button" data-cat-photo="${cat.id}" aria-label="View portrait of ${cat.name}">
            <img src="${cat.photo}" alt="${cat.name}" loading="lazy">
          </button>
          <div class="cat-identity">
            <div class="cat-title-row">
              <div class="cat-name-group">
                <h3>${cat.name}</h3>
                <span class="cat-cb" title="Combat Level">lvl-${cat.cb}</span>
              </div>
              <span class="cat-class">${cat.role}</span>
            </div>
            <p class="cat-meta">${cat.tier} · ${cat.alignment}${cat.alias ? ` · ${cat.alias}` : ''}</p>
            <p class="cat-examine"><span>Examine:</span> ${cat.examine}</p>
          </div>
        </header>

        <dl class="cat-skills" aria-label="${cat.name} OSRS skills">
          ${cat.skills.map((s) => `
            <div class="skill-tile ${s.cur === 99 ? 'is-maxed' : ''}">
              <dt>${s.label}</dt>
              <dd><span class="lvl-cur">${s.cur}</span><span class="lvl-sep">/</span><span class="lvl-max">${s.max}</span></dd>
            </div>
          `).join('')}
        </dl>

        <div class="cat-footer-bar">
          <dl class="cat-abilities">
            ${cat.abilities.map((ab) => `
              <div>
                <dt class="ab-tag is-${ab.tag.toLowerCase()}">${ab.tag}</dt>
                <dd><strong>${ab.name}</strong> — ${ab.desc}</dd>
              </div>
            `).join('')}
          </dl>
          <span class="total-lvl" title="Total level across 4 skills">Total ${total}</span>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-cat-photo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const portraits = CATS.filter((c) => c.photo).map((c) => ({
        src: c.photo,
        title: c.name,
        meta: `${c.role} · lvl-${c.cb} · ${c.alignment}`,
      }));
      const idx = CATS.filter((c) => c.photo).findIndex((c) => c.id === btn.dataset.catPhoto);
      if (idx === -1) return;
      openLightbox(portraits, idx);
    });
  });
}

function renderGallery() {
  const grid = document.getElementById('photo-grid');
  if (!grid) return;

  grid.innerHTML = GALLERY.map((item, idx) => `
    <button class="photo-tile" type="button" data-photo-idx="${idx}">
      <span class="photo-frame">
        <img src="${item.src}" alt="${item.title}" loading="lazy">
      </span>
      <span class="photo-caption">
        <strong>${item.title}</strong>
        <span>${item.meta}</span>
      </span>
    </button>
  `).join('');

  grid.querySelectorAll('[data-photo-idx]').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(GALLERY, Number(btn.dataset.photoIdx)));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initScrollChrome();
  syncCounts();

  let currentFilter = 'all';
  let currentSort = 'score';
  renderReviews(currentFilter, currentSort);
  renderCats();
  renderGallery();

  document.querySelectorAll('.masthead-strip [data-open-review]').forEach((btn) => {
    btn.addEventListener('click', () => openReview(btn.dataset.openReview));
  });
  document.querySelectorAll('.masthead-strip [data-open-photo]').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(GALLERY, Number(btn.dataset.openPhoto)));
  });

  document.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach((b) =>
        b.setAttribute('aria-pressed', String(b === btn))
      );
      renderReviews(currentFilter, currentSort);
    });
  });

  document.getElementById('review-sort')?.addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderReviews(currentFilter, currentSort);
  });

  const reviewDialog = document.getElementById('review-dialog');
  const clearReviewHash = () => {
    activeReviewId = null;
    if (location.hash.startsWith('#review/') && history.replaceState) {
      history.replaceState(null, '', location.pathname + location.search);
    }
  };

  document.getElementById('dialog-close')?.addEventListener('click', () => reviewDialog?.close());
  document.getElementById('dialog-copy')?.addEventListener('click', async (e) => {
    if (!activeReviewId) return;
    const btn = e.currentTarget;
    const url = `${location.origin}${location.pathname}#review/${activeReviewId}`;
    try {
      await navigator.clipboard.writeText(url);
      btn.textContent = 'Copied';
      btn.classList.add('is-copied');
      setTimeout(() => {
        btn.textContent = 'Copy link';
        btn.classList.remove('is-copied');
      }, 1600);
    } catch (_) {}
  });
  document.getElementById('dialog-prev')?.addEventListener('click', () => {
    if (!activeReviewId) return;
    const idx = REVIEWS.findIndex((r) => r.id === activeReviewId);
    openReview(REVIEWS[(idx - 1 + REVIEWS.length) % REVIEWS.length].id);
  });
  document.getElementById('dialog-next')?.addEventListener('click', () => {
    if (!activeReviewId) return;
    const idx = REVIEWS.findIndex((r) => r.id === activeReviewId);
    openReview(REVIEWS[(idx + 1) % REVIEWS.length].id);
  });
  reviewDialog?.addEventListener('close', clearReviewHash);
  reviewDialog?.addEventListener('click', (e) => {
    if (e.target === reviewDialog) reviewDialog.close();
  });

  const lightbox = document.getElementById('lightbox-dialog');
  document.getElementById('lightbox-close')?.addEventListener('click', () => lightbox?.close());
  document.getElementById('lightbox-prev')?.addEventListener('click', () => {
    openLightbox(activeLightboxItems, activeLightboxIndex - 1);
  });
  document.getElementById('lightbox-next')?.addEventListener('click', () => {
    openLightbox(activeLightboxItems, activeLightboxIndex + 1);
  });
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox?.open) {
      if (e.key === 'ArrowLeft') openLightbox(activeLightboxItems, activeLightboxIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(activeLightboxItems, activeLightboxIndex + 1);
      return;
    }
    if (reviewDialog?.open && activeReviewId) {
      const idx = REVIEWS.findIndex((r) => r.id === activeReviewId);
      if (e.key === 'ArrowLeft') openReview(REVIEWS[(idx - 1 + REVIEWS.length) % REVIEWS.length].id);
      if (e.key === 'ArrowRight') openReview(REVIEWS[(idx + 1) % REVIEWS.length].id);
    }
  });

  if (location.hash.startsWith('#review/')) {
    openReview(location.hash.slice('#review/'.length), false);
  }
});
