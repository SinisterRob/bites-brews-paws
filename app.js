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
    photos: [
      { src: 'assets/img/course-1.jpg', caption: 'Hummus, salatim, and that unforgettable ballooning pita' },
      { src: 'assets/img/course-2.jpg', caption: 'Mezze: grape leaves with saffron sauce and duqqa-spiced carrots' },
      { src: 'assets/img/course-3.jpg', caption: 'Over Coal: tender lamb basteeya' },
      { src: 'assets/img/course-4.jpg', caption: 'Olive oil cake with airy crispy meringue' },
      { src: 'assets/img/biblical-wine.jpg', caption: 'Keo St. John Commandaria from Cyprus' },
    ],
    sections: [
      {
        heading: 'First Impressions',
        paragraphs: [
          'I visited Galit, a Michelin-starred Middle Eastern restaurant in the heart of Lincoln Park. Immediately upon sitting down, two things stood out: how lively the room was, and how clearly you could see straight into the bustling kitchen.',
          'I ordered the “4-course choose your own adventure” with the wine accompaniment—excited to explore spices and dishes I don’t usually get to try.'
        ]
      },
      {
        heading: 'Hummus & Salatim',
        paragraphs: [
          'We started with masabacha hummus, labneh, sweet potato, ezme, and pickles. My first thought when the plates landed: “Wow, look at the size of that pita bread!” The labneh with warm pita felt like a sweet-and-tangy upgrade to butter on a roll, and the masabacha hummus completely changed my mind about hummus.',
          'Paired with Keush ‘Ultra’ Blanc de Noir Brut Nature from Armenia—light, crisp, and bubbly.'
        ]
      },
      {
        heading: 'Mezze & Over Coal',
        paragraphs: [
          'For mezze, I went with grape leaves (fresh, bright, and balanced by the yellow saffron sauce) and warm, earthy duqqa-spiced carrots paired with Yarden ‘Golan Heights’ Chardonnay.',
          'The main course—lamb basteeya paired with Chateau Musar Gaston Hochar from Lebanon—was tender and reminiscent of a savory-sweet pot pie with its light dusting of powdered sugar, alongside a crispy bite of mushroom schnitzel.'
        ]
      },
      {
        heading: 'Dessert & Verdict',
        paragraphs: [
          'Finished with olive oil cake topped with cloud-like crispy meringue, paired with Keo St. John Commandaria from Cyprus—a deeply sweet dessert wine made in a centuries-old solera-style method.',
          'Overall score: 4.6 / 5.0. Would definitely go back—shalom y’all!'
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
    photos: [
      { src: 'assets/img/mocha-cookie.jpg', caption: 'High Five Mocha + oversized chocolate cookie' },
      { src: 'assets/img/chandelier.jpg', caption: 'Dimly lit chandelier and graffiti-lined waiting area' },
      { src: 'assets/img/skateboard.jpg', caption: 'Artsy, cozy West Loop café interior' },
    ],
    sections: [
      {
        heading: 'Trendy & Curated',
        paragraphs: [
          'Sawada Coffee is a tucked-away gem in the busy West Loop. Step through the front door and you’re greeted by sticker-covered walls, a dimly lit chandelier, and a line that moves fast despite stretching toward the street.',
          'Past the coffee bar sits a large sunken dining area shared with Green Street Smoked Meats—making the whole space effortlessly cool to hang out in.'
        ]
      },
      {
        heading: 'High Five Mocha & Cookie',
        paragraphs: [
          'Mocha is my go-to coffee, and the High Five Mocha (inspired by sister spot High Five Ramen) tastes nothing like an ordinary mocha. Bright orange peel leads the way alongside aromatic Japanese sanshō spice, chocolate, and espresso. I added Lion’s Mane mushroom for $3 and finished it in roughly 30 seconds flat.',
          'The chocolate powdered-sugar cookie was rich, ultra-sweet, and easily big enough to split.'
        ]
      },
      {
        heading: 'Verdict',
        paragraphs: [
          'Overall score: 4.4 / 5.0. Gets crowded at peak hours and priced like specialty coffee, but the vibe, creative menu, and add-in options (CBD or Lion’s Mane) make it a West Loop standout.'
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
    photos: [
      { src: 'assets/img/src-2.jpg', caption: 'The Manila Breakfast: sweet longganisa and garlic fried rice' },
      { src: 'assets/img/src-1.jpg', caption: 'Cozy neighborhood café vibes' },
    ],
    sections: [
      {
        heading: 'Manila Breakfast',
        paragraphs: [
          'Sun Rey Cafe serves classic American and Filipino breakfast dishes near Wicker Park and Humboldt Park. When in doubt I go for the house specialty, and the Filipino family who owns the café assured me I’d love the Manila Breakfast.',
          'You can look straight into the open kitchen while the staff chats warmly with guests—it genuinely felt like eating in a Filipino grandma’s personal kitchen.'
        ]
      },
      {
        heading: 'The Plate & Verdict',
        paragraphs: [
          'The sweet longganisa sausage was a delicious surprise paired with crunchy, garlicky fried rice. Pro tip for next time: ask for the fried egg over-easy so the yolk mixes right into the garlic rice.',
          'Overall score: 4.3 / 5.0. Authentic, welcoming, and a local family-owned business I’m thrilled to support.'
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
    photos: [
      { src: 'assets/img/bh-1.jpg', caption: 'The House Hash: poached eggs, two sausages, potatoes, and dijon aioli' },
      { src: 'assets/img/bh-2.jpg', caption: 'Hot mocha served in a classic tall glass' },
      { src: 'assets/img/bh-3.jpg', caption: 'Corner of Ashland & Wellington in Lakeview' },
    ],
    sections: [
      {
        heading: 'Atmosphere & Coffee',
        paragraphs: [
          'Sitting quietly on the corner of Ashland and Wellington, Breakfast House looks modest from the outside—but step inside and it’s a warm, inviting modern take on a classic diner.',
          'Started with a mocha (forgot to order it iced, which turned out great on a crisp Chicago morning) served in a handsome glass.'
        ]
      },
      {
        heading: 'House Hash & Verdict',
        paragraphs: [
          'The House Hash comes loaded with two poached eggs, two kinds of sausage, potatoes, onions, peppers, and dijon aioli. Very filling, flavorful sausages—just add a quick grind of salt and black pepper to wake up the eggs and potatoes.',
          'Overall score: 4.1 / 5.0. Solid Lakeview morning fuel with great service and atmosphere.'
        ]
      }
    ]
  }
];

const CATS = [
  {
    id: 'enyo',
    name: 'Enyo',
    archetype: 'Options Sleeve',
    tagline: 'Sharp, tactical, dormant-until-triggered.',
    photo: 'assets/img/enyo.jpg',
    accent: '#c85a28',
    traits: ['Laser focus', 'Sudden zoomies', 'Window patrol'],
  },
  {
    id: 'margalo',
    name: 'Margalo',
    archetype: 'Income Sleeve',
    tagline: 'Steady, dividend-reliable energy.',
    photo: 'assets/img/margalo.jpg',
    accent: '#2e6f5e',
    traits: ['Calm anchor', 'Sunbeam specialist', 'Always on schedule'],
  },
  {
    id: 'simba',
    name: 'Simba',
    archetype: 'Conviction Sleeve',
    tagline: 'Bold, high-beta presence.',
    photo: 'assets/img/simba.jpg',
    accent: '#b6721f',
    traits: ['Main-character energy', 'Fearless explorer', 'First to the bowl'],
  },
  {
    id: 'clio',
    name: 'Clio',
    archetype: 'Macro Sleeve',
    tagline: 'Thoughtful, directional, quiet-observer vibes.',
    photo: 'assets/img/clio.jpg',
    accent: '#425b78',
    traits: ['Deep thinker', 'High-perch analyst', 'Selective snuggles'],
  },
];

const GALLERY = [
  { src: 'assets/img/enyo.jpg', title: 'Enyo', meta: 'The Paws · Portrait' },
  { src: 'assets/img/quincy.jpg', title: 'Quincy', meta: 'The Paws · Portrait' },
  { src: 'assets/img/course-1.jpg', title: 'Pita & Salatim at Galit', meta: 'Lincoln Park · Bites' },
  { src: 'assets/img/chandelier.jpg', title: 'Sawada Entryway Chandelier', meta: 'West Loop · Brews' },
  { src: 'assets/img/biblical-wine.jpg', title: 'Commandaria Dessert Wine', meta: 'Galit · Wine Pairing' },
  { src: 'assets/img/skateboard.jpg', title: 'Sawada Café Details', meta: 'West Loop · Brews' },
];

function initTheme() {
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const meta = document.querySelector('meta[name="theme-color"]');

  const apply = (theme) => {
    root.dataset.theme = theme;
    btn?.setAttribute('aria-pressed', String(theme === 'dark'));
    meta?.setAttribute('content', theme === 'dark' ? '#14110f' : '#faf6f0');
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

function renderReviews(filter = 'all', sort = 'score') {
  const grid = document.getElementById('review-grid');
  if (!grid) return;

  const list = REVIEWS
    .filter((r) => filter === 'all' || r.category === filter)
    .sort((a, b) => (sort === 'score' ? b.score - a.score : b.date.localeCompare(a.date)));

  grid.innerHTML = list.map((r) => `
    <article class="review-card" data-review-id="${r.id}">
      <div class="review-media">
        <img src="${r.cover}" alt="${r.title}" loading="lazy">
        <span class="score-pill">${r.score.toFixed(1)} <span>/ 5</span></span>
        <span class="cat-pill">${r.neighborhood}</span>
      </div>
      <div class="review-body">
        <p class="card-meta">${r.categoryLabel} · ${r.dateLabel}</p>
        <h3>${r.title}</h3>
        <p class="review-excerpt">${r.excerpt}</p>
        <ul class="highlight-tags">
          ${r.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
        <button class="read-btn" type="button" data-open-review="${r.id}">Read full review →</button>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-open-review]').forEach((btn) => {
    btn.addEventListener('click', () => openReview(btn.dataset.openReview));
  });
}

function openReview(id) {
  const review = REVIEWS.find((r) => r.id === id);
  const dialog = document.getElementById('review-dialog');
  if (!review || !dialog) return;

  document.getElementById('dialog-meta').textContent =
    `${review.neighborhood} · ${review.dateLabel} · Score ${review.score.toFixed(1)} / 5.0`;
  document.getElementById('dialog-title').textContent = review.title;

  const body = document.getElementById('dialog-body');
  body.innerHTML = `
    <div class="dialog-strip">
      ${review.photos.map((p) => `
        <figure>
          <img src="${p.src}" alt="${p.caption}">
          <figcaption>${p.caption}</figcaption>
        </figure>
      `).join('')}
    </div>
    <div class="dialog-prose">
      ${review.sections.map((s) => `
        <section>
          <h3>${s.heading}</h3>
          ${s.paragraphs.map((p) => `<p>${p}</p>`).join('')}
        </section>
      `).join('')}
    </div>
  `;

  dialog.showModal();
}

function renderCats() {
  const grid = document.getElementById('cat-grid');
  const statusEl = document.getElementById('vote-status');
  if (!grid) return;

  let votes = { enyo: 3, margalo: 3, simba: 2, clio: 2 };
  let picked = null;
  try {
    const saved = JSON.parse(localStorage.getItem('bbp-cat-votes') || 'null');
    if (saved && saved.votes) {
      votes = saved.votes;
      picked = saved.picked || null;
    }
  } catch (_) {}

  const draw = () => {
    const leader = Object.entries(votes).sort((a, b) => b[1] - a[1])[0][0];
    const leaderName = CATS.find((c) => c.id === leader)?.name || 'Enyo';
    if (statusEl) {
      statusEl.textContent = picked
        ? `You backed ${CATS.find((c) => c.id === picked)?.name}! Current Cat of the Week leader: ${leaderName}`
        : `Current Cat of the Week leader: ${leaderName} · Cast a vote below`;
    }

    grid.innerHTML = CATS.map((cat) => {
      const isPicked = picked === cat.id;
      const isLeader = leader === cat.id;
      return `
        <article class="cat-card ${isLeader ? 'is-leader' : ''}" style="--cat-accent: ${cat.accent}">
          <div class="cat-portrait" data-cat-portrait="${cat.id}">
            <img src="${cat.photo}" alt="${cat.name}" onerror="this.parentElement.classList.add('is-placeholder'); this.remove();">
            <div class="cat-placeholder" aria-hidden="true">
              <svg viewBox="0 0 120 120" width="68" height="68" fill="none">
                <path d="M28 52L24 22l22 15a34 34 0 0 1 28 0l22-15-4 30c4 7 6 15 6 23 0 21-17 35-38 35S22 96 22 75c0-8 2-16 6-23z" fill="currentColor" opacity=".16"/>
                <circle cx="46" cy="68" r="4" fill="currentColor"/>
                <circle cx="74" cy="68" r="4" fill="currentColor"/>
                <path d="M55 78l5 4 5-4" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>${cat.name}</span>
              <small>Add assets/img/${cat.id}.jpg</small>
            </div>
            ${isLeader ? '<span class="crown-badge">★ Leading</span>' : ''}
          </div>
          <div class="cat-info">
            <div class="cat-head">
              <h3>${cat.name}</h3>
              <span class="sleeve-pill">${cat.archetype}</span>
            </div>
            <p class="cat-tagline">${cat.tagline}</p>
            <ul class="cat-traits">
              ${cat.traits.map((t) => `<li>${t}</li>`).join('')}
            </ul>
            <button class="vote-btn ${isPicked ? 'is-voted' : ''}" type="button" data-vote-cat="${cat.id}">
              <span>${isPicked ? '✓ Voted Cat of the Week' : `Vote for ${cat.name}`}</span>
              <span class="vote-count">${votes[cat.id]}</span>
            </button>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-vote-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.voteCat;
        if (picked === id) return;
        if (picked && votes[picked] > 0) votes[picked] -= 1;
        votes[id] = (votes[id] || 0) + 1;
        picked = id;
        try {
          localStorage.setItem('bbp-cat-votes', JSON.stringify({ votes, picked }));
        } catch (_) {}
        draw();
      });
    });
  };

  draw();
}

function renderGallery() {
  const grid = document.getElementById('photo-grid');
  const lightbox = document.getElementById('lightbox-dialog');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-cap');
  if (!grid) return;

  grid.innerHTML = GALLERY.map((item, idx) => `
    <button class="photo-tile" type="button" data-photo-idx="${idx}">
      <img src="${item.src}" alt="${item.title}">
      <span class="photo-overlay">
        <strong>${item.title}</strong>
        <span>${item.meta}</span>
      </span>
    </button>
  `).join('');

  grid.querySelectorAll('[data-photo-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = GALLERY[Number(btn.dataset.photoIdx)];
      if (!item || !lightbox) return;
      lbImg.src = item.src;
      lbImg.alt = item.title;
      lbCap.textContent = `${item.title} — ${item.meta}`;
      lightbox.showModal();
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();

  let currentFilter = 'all';
  let currentSort = 'score';
  renderReviews(currentFilter, currentSort);
  renderCats();
  renderGallery();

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
  document.getElementById('dialog-close')?.addEventListener('click', () => reviewDialog?.close());
  reviewDialog?.addEventListener('click', (e) => {
    if (e.target === reviewDialog) reviewDialog.close();
  });

  const lightbox = document.getElementById('lightbox-dialog');
  document.getElementById('lightbox-close')?.addEventListener('click', () => lightbox?.close());
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
  });
});
