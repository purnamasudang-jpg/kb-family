document.documentElement.classList.add('js-enabled');

const FIREBASE_SDK_VERSION = '11.10.0';
const FIRESTORE_CONTENT_PATH = ['site', 'content'];
const PAGE_SECTIONS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'keunggulan', label: 'Keunggulan' },
  { id: 'tentang', label: 'Tentang Kami' },
  { id: 'visi-misi', label: 'Visi Misi' },
  { id: 'pembelajaran', label: 'Pembelajaran' },
  { id: 'rutinitas', label: 'Sehari di KB Family' },
  { id: 'aktivitas', label: 'Aktivitas Sekolah' },
  { id: 'guru', label: 'Ruang Guru' },
  { id: 'testimoni', label: 'Testimoni Orang Tua' },
  { id: 'faq', label: 'FAQ' },
  { id: 'pendaftaran', label: 'Pendaftaran' }
];
let firebaseClientPromise = null;
const LIST_CONFIGS = [
  {
    key: 'keunggulan',
    title: 'Keunggulan',
    addLabel: 'keunggulan',
    fields: [
      { key: 'ikon', label: 'Ikon', type: 'text' },
      { key: 'judul', label: 'Judul', type: 'text' },
      { key: 'deskripsi', label: 'Deskripsi', type: 'textarea' }
    ]
  },
  {
    key: 'programPembelajaran',
    title: 'Program pembelajaran',
    addLabel: 'program',
    fields: [
      { key: 'usia', label: 'Kelompok usia', type: 'text' },
      { key: 'judul', label: 'Judul program', type: 'text' },
      { key: 'foto', label: 'Foto', type: 'image' },
      { key: 'fokus', label: 'Fokus belajar (satu per baris)', type: 'lines' }
    ]
  },
  {
    key: 'jadwalHarian',
    title: 'Jadwal harian',
    addLabel: 'kegiatan',
    fields: [
      { key: 'jam', label: 'Jam (opsional)', type: 'text' },
      { key: 'kegiatan', label: 'Nama kegiatan', type: 'text' },
      { key: 'deskripsi', label: 'Deskripsi', type: 'textarea' }
    ]
  },
  {
    key: 'aktivitas',
    title: 'Aktivitas sekolah',
    addLabel: 'aktivitas',
    fields: [
      { key: 'foto', label: 'Foto', type: 'image' },
      { key: 'judul', label: 'Judul foto', type: 'text' },
      { key: 'kategori', label: 'Kategori filter', type: 'text' },
      { key: 'tanggal', label: 'Tanggal (opsional)', type: 'date' }
    ]
  },
  {
    key: 'guru',
    title: 'Ruang guru',
    addLabel: 'profil guru',
    fields: [
      { key: 'foto', label: 'Foto', type: 'image' },
      { key: 'nama', label: 'Nama', type: 'text' },
      { key: 'jabatan', label: 'Jabatan', type: 'text' },
      { key: 'motto', label: 'Motto', type: 'textarea' }
    ]
  },
  {
    key: 'testimoni',
    title: 'Testimoni orang tua',
    addLabel: 'testimoni',
    fields: [
      { key: 'namaOrangTua', label: 'Nama orang tua', type: 'text' },
      { key: 'isi', label: 'Isi testimoni', type: 'textarea' },
      { key: 'foto', label: 'Foto (opsional)', type: 'image' }
    ]
  },
  {
    key: 'faq',
    title: 'Pertanyaan umum (FAQ)',
    addLabel: 'pertanyaan',
    fields: [
      { key: 'pertanyaan', label: 'Pertanyaan', type: 'text' },
      { key: 'jawaban', label: 'Jawaban', type: 'textarea' }
    ]
  },
  {
    key: 'pilihanKelas',
    title: 'Pilihan kelas pada formulir',
    addLabel: 'pilihan kelas',
    fields: [
      { key: 'nilai', label: 'Nama pilihan kelas', type: 'text' }
    ]
  },
  {
    key: 'videoPembelajaran',
    title: 'Keterangan video pembelajaran',
    addLabel: 'keterangan video',
    fields: [
      { key: 'judul', label: 'Judul', type: 'text' },
      { key: 'deskripsi', label: 'Keterangan', type: 'textarea' }
    ]
  }
];

const DATA_COMMENTS = {
  namaSekolah: 'Ganti nama sekolah.',
  slogan: 'Ganti slogan.',
  deskripsiHero: 'Ganti deskripsi beranda.',
  fotoHero: 'Ganti tautan foto beranda.',
  kartuHero: 'Ganti kartu informasi kecil di foto beranda.',
  fotoTentang: 'Ganti tautan foto tentang sekolah.',
  judulTentang: 'Ganti judul bagian tentang sekolah.',
  captionTentang: 'Ganti keterangan foto tentang sekolah.',
  nomorWhatsApp: 'Ganti nomor WhatsApp dengan format angka internasional tanpa tanda tambah.',
  email: 'Ganti alamat email sekolah.',
  alamat: 'Ganti alamat sekolah.',
  jamOperasional: 'Ganti hari dan jam operasional sekolah.',
  linkGoogleMaps: 'Ganti tautan Google Maps sekolah.',
  npsn: 'Ganti NPSN sekolah.',
  visi: 'Ganti visi resmi sekolah.',
  catatanVisi: 'Ganti atau kosongkan catatan visi.',
  misi: 'Ganti daftar misi sekolah.',
  tentangKami: 'Ganti deskripsi tentang sekolah.',
  keunggulan: 'Ganti daftar keunggulan sekolah.',
  programPembelajaran: 'Ganti program pembelajaran.',
  jadwalHarian: 'Ganti jadwal kegiatan harian.',
  videoPembelajaran: 'Ganti keterangan video pembelajaran.',
  aktivitas: 'Ganti foto, judul, kategori, dan tanggal aktivitas.',
  catatanAktivitas: 'Ganti catatan galeri aktivitas.',
  guru: 'Ganti profil guru.',
  catatanGuru: 'Ganti catatan ruang guru.',
  testimoni: 'Ganti testimoni yang sudah mendapat persetujuan.',
  catatanTestimoni: 'Ganti catatan testimoni.',
  faq: 'Ganti pertanyaan dan jawaban.',
  pilihanKelas: 'Ganti pilihan kelas pada formulir.',
  warnaTema: 'Ganti warna utama, aksen, dan latar dengan kode HEX.'
};

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function firebaseConfigIsReady() {
  const config = window.KB_FAMILY_FIREBASE_CONFIG;
  return Boolean(config && ['apiKey', 'authDomain', 'projectId', 'appId'].every((key) =>
    typeof config[key] === 'string' && config[key].trim() && !config[key].includes('GANTI_')
  ));
}

async function getFirebaseClient() {
  if (!firebaseConfigIsReady()) return null;
  if (!firebaseClientPromise) {
    const sdkURL = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}`;
    firebaseClientPromise = Promise.all([
      import(`${sdkURL}/firebase-app.js`),
      import(`${sdkURL}/firebase-auth.js`),
      import(`${sdkURL}/firebase-firestore.js`)
    ]).then(([appSDK, authSDK, firestoreSDK]) => {
      const app = appSDK.getApps().length
        ? appSDK.getApp()
        : appSDK.initializeApp(window.KB_FAMILY_FIREBASE_CONFIG);
      const auth = authSDK.getAuth(app);
      const db = firestoreSDK.getFirestore(app);
      return {
        auth,
        db,
        doc: firestoreSDK.doc,
        getDoc: firestoreSDK.getDoc,
        onSnapshot: firestoreSDK.onSnapshot,
        setDoc: firestoreSDK.setDoc,
        serverTimestamp: firestoreSDK.serverTimestamp,
        signInWithEmailAndPassword: authSDK.signInWithEmailAndPassword,
        onAuthStateChanged: authSDK.onAuthStateChanged,
        signOut: authSDK.signOut
      };
    }).catch((error) => {
      firebaseClientPromise = null;
      throw error;
    });
  }
  return firebaseClientPromise;
}

function firestoreContentRef(client) {
  return client.doc(client.db, ...FIRESTORE_CONTENT_PATH);
}

function normalizeSectionSettings(value) {
  const validIds = new Set(PAGE_SECTIONS.map((section) => section.id));
  const requestedOrder = value && Array.isArray(value.order) ? value.order : [];
  const order = [...new Set(requestedOrder.filter((id) => validIds.has(id)))];
  PAGE_SECTIONS.forEach(({ id }) => {
    if (!order.includes(id)) order.push(id);
  });
  const requestedHidden = value && Array.isArray(value.hidden) ? value.hidden : [];
  return {
    order,
    hidden: [...new Set(requestedHidden.filter((id) => validIds.has(id)))]
  };
}

function applySectionSettings(value) {
  const settings = normalizeSectionSettings(value);
  const main = document.querySelector('#konten');
  const sectionElements = new Map(
    [...main.querySelectorAll('[data-page-section]')].map((element) => [element.dataset.pageSection, element])
  );
  settings.order.forEach((id) => {
    const section = sectionElements.get(id);
    if (!section) return;
    section.hidden = settings.hidden.includes(id);
    main.append(section);
  });
  document.querySelectorAll('.primary-nav a[href^="#"], .site-footer a[href^="#"]').forEach((link) => {
    const id = link.getAttribute('href').slice(1);
    const section = sectionElements.get(id);
    if (section) link.hidden = section.hidden;
  });
  return settings;
}

function buildFirestorePayload(data, sectionSettings) {
  const content = normalizeData(data);
  const images = [
    content.fotoHero,
    content.fotoTentang,
    ...content.programPembelajaran.map((item) => item.foto),
    ...content.aktivitas.map((item) => item.foto),
    ...content.guru.map((item) => item.foto),
    ...content.testimoni.map((item) => item.foto)
  ];
  if (images.some((image) => image && !safeImageURL(image))) {
    throw new Error('Gunakan tautan foto HTTPS atau jalur foto lokal yang valid. Foto tidak diunggah ke Firebase Storage.');
  }

  const payload = {
    content,
    sectionSettings: normalizeSectionSettings(sectionSettings)
  };
  if (new Blob([JSON.stringify(payload)]).size > 900 * 1024) {
    throw new Error('Data terlalu besar untuk satu dokumen Firestore. Kurangi panjang teks atau gunakan tautan foto.');
  }
  return payload;
}

function normalizeArray(data, key, fieldNames) {
  const defaults = Array.isArray(DATA_SEKOLAH[key]) ? DATA_SEKOLAH[key] : [];
  const values = Array.isArray(data[key]) ? data[key] : defaults;

  if (key === 'pilihanKelas') {
    return values.map((value) => String(value ?? ''));
  }

  return values.filter((item) => item && typeof item === 'object' && !Array.isArray(item)).map((item, index) => {
    const defaultItem = defaults[index] && typeof defaults[index] === 'object' ? defaults[index] : {};
    const normalized = { ...defaultItem, ...item };
    fieldNames.forEach((fieldName) => {
      if (fieldName === 'fokus') {
        normalized.fokus = Array.isArray(normalized.fokus) ? normalized.fokus.map(String) : [];
      } else {
        normalized[fieldName] = String(normalized[fieldName] ?? '');
      }
    });
    return normalized;
  });
}

function normalizeData(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Bentuk data sekolah tidak sesuai.');
  }

  const data = { ...cloneData(DATA_SEKOLAH), ...value };
  delete data.passwordAdmin;
  const arrayFields = {
    kartuHero: ['ikon', 'judul', 'keterangan'],
    keunggulan: ['ikon', 'judul', 'deskripsi'],
    programPembelajaran: ['usia', 'judul', 'foto', 'fokus'],
    jadwalHarian: ['jam', 'kegiatan', 'deskripsi'],
    videoPembelajaran: ['judul', 'deskripsi'],
    aktivitas: ['foto', 'judul', 'kategori', 'tanggal'],
    guru: ['foto', 'nama', 'jabatan', 'motto'],
    testimoni: ['namaOrangTua', 'isi', 'foto'],
    faq: ['pertanyaan', 'jawaban']
  };

  Object.entries(arrayFields).forEach(([key, fields]) => {
    data[key] = normalizeArray(data, key, fields);
  });
  data.pilihanKelas = normalizeArray(data, 'pilihanKelas', []);
  data.misi = Array.isArray(data.misi) ? data.misi.map((item) => String(item ?? '')) : cloneData(DATA_SEKOLAH.misi);

  [
    'namaSekolah', 'slogan', 'deskripsiHero', 'fotoHero',
    'fotoTentang', 'judulTentang', 'captionTentang', 'nomorWhatsApp', 'email', 'alamat',
    'jamOperasional', 'linkGoogleMaps', 'npsn', 'visi', 'catatanVisi',
    'tentangKami', 'catatanAktivitas', 'catatanGuru', 'catatanTestimoni'
  ].forEach((key) => {
    data[key] = String(data[key] ?? '');
  });

  const colors = data.warnaTema && typeof data.warnaTema === 'object' ? data.warnaTema : {};
  data.warnaTema = {
    utama: isHexColor(colors.utama) ? colors.utama : DATA_SEKOLAH.warnaTema.utama,
    aksen: isHexColor(colors.aksen) ? colors.aksen : DATA_SEKOLAH.warnaTema.aksen,
    latar: isHexColor(colors.latar) ? colors.latar : DATA_SEKOLAH.warnaTema.latar
  };
  return data;
}

function isHexColor(value) {
  return typeof value === 'string' && /^#[\da-f]{6}$/i.test(value);
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function safeImageURL(value) {
  const source = String(value ?? '').trim();
  const isHttps = /^https:\/\/[^\s"'<>]+$/i.test(source);
  const isRelativeImage = /^(?:\.\/)?[a-z0-9._/-]+\.(?:jpe?g|png|webp|gif)$/i.test(source) && !source.includes('..');
  return isHttps || isRelativeImage ? source : '';
}

function safeWebURL(value) {
  try {
    const url = new URL(String(value ?? '').trim());
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
  } catch {
    return '';
  }
}

function validWhatsAppNumber(value) {
  const phone = String(value ?? '').trim();
  if (!/^[\d\s+().-]+$/.test(phone)) return '';
  const digits = phone.replace(/\D/g, '');
  return /^\d{8,15}$/.test(digits) ? digits : '';
}

function applyTheme(data) {
  const root = document.documentElement;
  root.style.setProperty('--sage', data.warnaTema.utama);
  root.style.setProperty('--yellow', data.warnaTema.aksen);
  root.style.setProperty('--cream', data.warnaTema.latar);
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.content = data.warnaTema.latar;
}

function setText(selector, value) {
  const element = document.querySelector(selector);
  if (element) element.textContent = String(value ?? '');
}

function setImage(element, value, alt) {
  const source = safeImageURL(value);
  element.alt = alt;
  element.hidden = !source;
  if (source) element.src = source;
  else element.removeAttribute('src');
}

function paragraphMarkup(value) {
  return String(value ?? '')
    .split(/\n\s*\n/)
    .map((paragraph) => `<p>${escapeHTML(paragraph).replace(/\n/g, '<br>')}</p>`)
    .join('');
}

function firstInitial(value) {
  const name = String(value ?? '').replace(/^contoh\s*[·:-]?\s*/i, '').trim();
  return Array.from(name)[0] || '?';
}

function formatActivityDate(value) {
  const date = String(value ?? '').trim();
  if (!date) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    const parsedDate = new Date(`${date}T00:00:00Z`);
    if (!Number.isNaN(parsedDate.getTime())) {
      return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(parsedDate);
    }
  }
  return date;
}

let publicData = null;
let revealObserver = null;
let currentSectionSettings = normalizeSectionSettings(null);

function renderPublicSite(data, sectionSettings = currentSectionSettings) {
  publicData = data;
  applyTheme(data);
  currentSectionSettings = applySectionSettings(sectionSettings);
  document.title = `${data.namaSekolah || 'KB Family'} Kec. Cibinong`;
  document.querySelectorAll('[data-school-name]').forEach((element) => {
    element.textContent = data.namaSekolah;
  });

  const titleParts = data.slogan.split(',');
  const heroTitle = document.querySelector('#hero-title');
  heroTitle.innerHTML = titleParts.length > 1
    ? `${escapeHTML(data.namaSekolah)}: ${escapeHTML(titleParts.shift())}, <span>${escapeHTML(titleParts.join(',').trim())}</span>`
    : `${escapeHTML(data.namaSekolah)}: ${escapeHTML(data.slogan)}`;
  setText('#hero-description', data.deskripsiHero);
  setImage(document.querySelector('#hero-photo'), data.fotoHero, `Foto kegiatan anak di ${data.namaSekolah}`);

  [0, 1].forEach((index) => {
    const card = data.kartuHero[index] || {};
    setText(`#hero-card-icon-${index}`, card.ikon);
    const text = document.querySelector(`#hero-card-text-${index}`);
    text.innerHTML = `${escapeHTML(card.judul)}<br><strong>${escapeHTML(card.keterangan)}</strong>`;
  });

  document.querySelector('#benefit-grid').innerHTML = data.keunggulan.map((item, index) => {
    const colorClass = ['icon-green', 'icon-yellow', 'icon-peach', 'icon-blue'][index % 4];
    return `<article class="benefit-card fade-in">
      <span class="benefit-icon ${colorClass}" aria-hidden="true">${escapeHTML(item.ikon)}</span>
      <h3>${escapeHTML(item.judul)}</h3>
      <p>${escapeHTML(item.deskripsi)}</p>
    </article>`;
  }).join('');

  setImage(document.querySelector('#about-photo'), data.fotoTentang, `Foto kegiatan belajar di ${data.namaSekolah}`);
  setText('#about-caption', data.captionTentang);
  const aboutTitleParts = data.judulTentang.split(/\s+/);
  const aboutHighlight = aboutTitleParts.pop() || '';
  document.querySelector('#about-title').innerHTML =
    `${escapeHTML(aboutTitleParts.join(' '))} <span>${escapeHTML(aboutHighlight)}</span>`;
  document.querySelector('#about-copy').innerHTML = paragraphMarkup(data.tentangKami);

  const visionSloganParts = data.slogan.split(',');
  document.querySelector('#vision-title').innerHTML = visionSloganParts.length > 1
    ? `${escapeHTML(visionSloganParts.shift())}, <span>${escapeHTML(visionSloganParts.join(',').trim())}</span>`
    : escapeHTML(data.slogan);
  setText('#vision-note', data.catatanVisi);
  setText('#vision-text', data.visi);
  document.querySelector('#mission-list').innerHTML = data.misi.map((mission) =>
    `<li><span aria-hidden="true">✓</span> ${escapeHTML(mission)}</li>`
  ).join('');

  document.querySelector('#program-grid').innerHTML = data.programPembelajaran.map((program, index) => {
    const colorClass = ['program-mint', 'program-yellow', 'program-peach'][index % 3];
    const photo = safeImageURL(program.foto);
    const photoMarkup = photo
      ? `<img class="program-photo" src="${escapeHTML(photo)}" alt="" loading="lazy">`
      : `<span class="program-emoji" aria-hidden="true">${['🌱', '🌼', '🌻'][index % 3]}</span>`;
    const focusMarkup = program.fokus.map((focus) => {
      const separator = focus.indexOf(':');
      const label = separator > -1 ? focus.slice(0, separator) : '';
      const description = separator > -1 ? focus.slice(separator + 1).trim() : focus;
      return `<li>${label ? `<strong>${escapeHTML(label)}</strong>` : ''}<span>${escapeHTML(description)}</span></li>`;
    }).join('');
    return `<article class="program-card ${colorClass} fade-in">
      <div class="program-card-top"><span class="program-age">${escapeHTML(program.usia)}</span>${photoMarkup}</div>
      <h3>${escapeHTML(program.judul)}</h3>
      <ul class="focus-list">${focusMarkup}</ul>
    </article>`;
  }).join('');

  document.querySelector('#video-note').innerHTML = data.videoPembelajaran.length
    ? `<div class="video-note-icon" aria-hidden="true">▶</div><div class="video-note-list">${data.videoPembelajaran.map((video) =>
      `<article><h3>${escapeHTML(video.judul)}</h3><p>${escapeHTML(video.deskripsi)}</p></article>`
    ).join('')}</div><span class="coming-soon">${data.videoPembelajaran.some((video) => video.video) ? 'Video' : 'Belum tersedia'}</span>`
    : `<div class="video-note-icon" aria-hidden="true">▶</div><div><h3>Video pembelajaran</h3><p>Belum ada video yang ditambahkan.</p></div>`;

  const timelineIcons = ['☀', '◉', '✎', '♡', '⌂'];
  document.querySelector('#timeline').innerHTML = data.jadwalHarian.map((item, index) =>
    `<li class="timeline-item fade-in">
      <span class="timeline-number">${String(index + 1).padStart(2, '0')}</span>
      <span class="timeline-icon" aria-hidden="true">${timelineIcons[index % timelineIcons.length]}</span>
      ${item.jam ? `<span class="timeline-time">${escapeHTML(item.jam)}</span>` : ''}
      <h3>${escapeHTML(item.kegiatan)}</h3>
      <p>${escapeHTML(item.deskripsi)}</p>
    </li>`
  ).join('');

  setText('#activity-note', data.catatanAktivitas);
  const categories = [...new Set(data.aktivitas.map((activity) => activity.kategori.trim()).filter(Boolean))];
  document.querySelector('#activity-filters').innerHTML = [
    '<button class="filter-button is-active" type="button" data-filter="semua" aria-pressed="true">Semua</button>',
    ...categories.map((category) =>
      `<button class="filter-button" type="button" data-filter="${escapeHTML(category)}" aria-pressed="false">${escapeHTML(category)}</button>`
    )
  ].join('');
  document.querySelector('#gallery-grid').innerHTML = data.aktivitas.map((activity, index) => {
    const photo = safeImageURL(activity.foto);
    const imageMarkup = photo
      ? `<img src="${escapeHTML(photo)}" alt="${escapeHTML(activity.judul)}" loading="lazy">`
      : '<span class="gallery-no-photo" aria-hidden="true">✦</span>';
    const date = formatActivityDate(activity.tanggal);
    return `<figure class="gallery-card ${index === 0 ? 'gallery-large' : ''} fade-in" data-category="${escapeHTML(activity.kategori)}">
      ${imageMarkup}
      <figcaption><span>${escapeHTML(activity.kategori)}</span><strong>${escapeHTML(activity.judul)}</strong>${date ? `<time>${escapeHTML(date)}</time>` : ''}</figcaption>
    </figure>`;
  }).join('');
  document.querySelector('#gallery-empty').hidden = data.aktivitas.length > 0;
  document.querySelector('#gallery-grid').classList.remove('is-filtered');

  setText('#teacher-note', data.catatanGuru);
  document.querySelector('#teacher-grid').innerHTML = data.guru.map((teacher) => {
    const photo = safeImageURL(teacher.foto);
    const imageMarkup = photo
      ? `<img src="${escapeHTML(photo)}" alt="Foto ilustrasi ${escapeHTML(teacher.nama)}" loading="lazy">`
      : `<div class="teacher-placeholder-avatar" aria-hidden="true">${escapeHTML(firstInitial(teacher.nama))}</div>`;
    return `<article class="teacher-card fade-in">
      ${imageMarkup}
      <div class="teacher-info"><span class="teacher-role">${escapeHTML(teacher.jabatan)}</span><h3>${escapeHTML(teacher.nama)}</h3><p>“${escapeHTML(teacher.motto)}”</p></div>
    </article>`;
  }).join('');

  setText('#testimonial-note', data.catatanTestimoni);
  document.querySelector('#testimonial-grid').innerHTML = data.testimoni.map((item, index) => {
    const photo = safeImageURL(item.foto);
    const avatar = photo
      ? `<img class="parent-photo" src="${escapeHTML(photo)}" alt="" loading="lazy">`
      : `<span class="parent-avatar">${escapeHTML(firstInitial(item.namaOrangTua))}</span>`;
    return `<blockquote class="testimonial-card ${index === 1 ? 'testimonial-featured' : ''} fade-in">
      <span class="quote-mark" aria-hidden="true">“</span>
      <p>${escapeHTML(item.isi)}</p>
      <footer>${avatar}<span><strong>${escapeHTML(item.namaOrangTua)}</strong><small>Orang tua</small></span></footer>
    </blockquote>`;
  }).join('');

  document.querySelector('#faq-list').innerHTML = data.faq.map((item, index) =>
    `<article class="faq-item">
      <h3><button class="faq-question" type="button" aria-expanded="false" aria-controls="faq-answer-${index}">${escapeHTML(item.pertanyaan)}<span aria-hidden="true">+</span></button></h3>
      <div class="faq-answer" id="faq-answer-${index}" hidden><p>${escapeHTML(item.jawaban)}</p></div>
    </article>`
  ).join('');

  const classSelect = document.querySelector('#class-choice');
  classSelect.innerHTML = '<option value="" selected disabled>Pilih kelompok usia</option>' +
    data.pilihanKelas.map((className) => `<option>${escapeHTML(className)}</option>`).join('');

  const phone = validWhatsAppNumber(data.nomorWhatsApp);
  const contactNote = document.querySelector('#enrollment-contact-note');
  contactNote.innerHTML = phone
    ? `Pesan akan disiapkan untuk nomor WhatsApp sekolah.<br><strong>${escapeHTML(data.nomorWhatsApp)}</strong>`
    : `Nomor tujuan WhatsApp belum valid.<br><strong>Perbarui nomor sekolah sebelum formulir digunakan.</strong>`;

  setText('#footer-address', data.alamat || 'Belum tersedia');
  setText('#footer-npsn', data.npsn || 'Belum tersedia');
  setText('#footer-hours', data.jamOperasional || 'Belum tersedia');

  const mapLink = document.querySelector('#footer-map-link');
  const mapURL = safeWebURL(data.linkGoogleMaps);
  mapLink.hidden = !mapURL;
  if (mapURL) mapLink.href = mapURL;
  setText('#footer-email', data.email || 'Belum tersedia');
  const emailLink = document.querySelector('#footer-email');
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);
  if (isEmail) emailLink.href = `mailto:${data.email}`;
  else emailLink.removeAttribute('href');

  const whatsappLink = document.querySelector('#footer-whatsapp');
  const floatingWhatsapp = document.querySelector('#floating-whatsapp');
  setText('#footer-whatsapp', data.nomorWhatsApp || 'Belum tersedia');
  if (phone) {
    const url = `https://wa.me/${phone}`;
    whatsappLink.href = url;
    floatingWhatsapp.href = url;
    floatingWhatsapp.removeAttribute('aria-disabled');
    floatingWhatsapp.setAttribute('aria-label', `Hubungi ${data.namaSekolah} melalui WhatsApp`);
  } else {
    whatsappLink.removeAttribute('href');
    floatingWhatsapp.href = '#pendaftaran';
    floatingWhatsapp.setAttribute('aria-label', 'Nomor WhatsApp belum tersedia; lihat informasi pendaftaran');
  }
  setText('#current-year', new Date().getFullYear());
  initReveal();
}

function initReveal() {
  if (revealObserver) revealObserver.disconnect();
  const revealItems = document.querySelectorAll('.fade-in');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => {
    item.classList.remove('is-visible');
    revealObserver.observe(item);
  });
}

function initPublicPage() {
  renderPublicSite(cloneData(DATA_SEKOLAH), currentSectionSettings);

  const menuToggle = document.querySelector('.menu-toggle');
  const primaryNav = document.querySelector('#primary-nav');
  const galleryFilters = document.querySelector('#activity-filters');
  const galleryGrid = document.querySelector('#gallery-grid');
  const galleryEmpty = document.querySelector('#gallery-empty');
  const enrollmentForm = document.querySelector('#enrollment-form');
  const formStatus = document.querySelector('#form-status');
  const birthDateField = enrollmentForm.elements.birthDate;
  const currentDate = new Date();
  birthDateField.max = [
    currentDate.getFullYear(),
    String(currentDate.getMonth() + 1).padStart(2, '0'),
    String(currentDate.getDate()).padStart(2, '0')
  ].join('-');

  function closeMenu() {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.querySelector('.sr-only').textContent = 'Buka menu navigasi';
    primaryNav.classList.remove('is-open');
  }

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    menuToggle.querySelector('.sr-only').textContent = isExpanded
      ? 'Buka menu navigasi'
      : 'Tutup menu navigasi';
    primaryNav.classList.toggle('is-open', !isExpanded);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1060) closeMenu();
  });

  primaryNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });

  galleryFilters.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-button');
    if (!button) return;
    const category = button.dataset.filter;
    let visibleCount = 0;
    galleryGrid.classList.toggle('is-filtered', category !== 'semua');
    galleryFilters.querySelectorAll('.filter-button').forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle('is-active', isActive);
      filterButton.setAttribute('aria-pressed', String(isActive));
    });
    galleryGrid.querySelectorAll('.gallery-card').forEach((card) => {
      const isVisible = category === 'semua' || card.dataset.category === category;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });
    galleryEmpty.hidden = visibleCount > 0;
  });

  document.querySelector('#faq-list').addEventListener('click', (event) => {
    const button = event.target.closest('.faq-question');
    if (!button) return;
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.faq-question').forEach((question) => {
      question.setAttribute('aria-expanded', 'false');
      document.getElementById(question.getAttribute('aria-controls')).hidden = true;
    });
    if (!isExpanded) {
      button.setAttribute('aria-expanded', 'true');
      document.getElementById(button.getAttribute('aria-controls')).hidden = false;
    }
  });

  enrollmentForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.classList.remove('is-error');
    formStatus.textContent = '';
    const requiredFields = [...enrollmentForm.querySelectorAll('[required]')];
    requiredFields.forEach((field) => field.setAttribute('aria-invalid', 'false'));
    const emptyField = requiredFields.find((field) => !field.value.trim());
    if (emptyField) {
      formStatus.textContent = 'Mohon isi semua kolom wajib sebelum menyiapkan pesan.';
      formStatus.classList.add('is-error');
      emptyField.setAttribute('aria-invalid', 'true');
      emptyField.focus();
      return;
    }
    if (!enrollmentForm.checkValidity()) {
      enrollmentForm.reportValidity();
      requiredFields.forEach((field) => field.setAttribute('aria-invalid', String(!field.checkValidity())));
      formStatus.textContent = 'Periksa kembali format data yang dimasukkan.';
      formStatus.classList.add('is-error');
      return;
    }
    const phone = validWhatsAppNumber(publicData.nomorWhatsApp);
    if (!phone) {
      formStatus.textContent = 'Nomor WhatsApp sekolah belum tersedia atau belum valid. Perbarui data sekolah sebelum mengirim formulir.';
      formStatus.classList.add('is-error');
      return;
    }

    const formData = new FormData(enrollmentForm);
    const birthDate = new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC'
    }).format(new Date(`${formData.get('birthDate')}T00:00:00Z`));
    const message = [
      `Halo ${publicData.namaSekolah}, saya ingin bertanya mengenai pendaftaran.`,
      '',
      `Nama anak: ${formData.get('childName').trim()}`,
      `Tanggal lahir: ${birthDate}`,
      `Nama orang tua/wali: ${formData.get('parentName').trim()}`,
      `Nomor WhatsApp: ${formData.get('parentPhone').trim()}`,
      `Pilihan kelas: ${formData.get('classChoice')}`,
      `Catatan: ${formData.get('notes').trim() || '-'}`
    ].join('\n');
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    formStatus.textContent = 'Pesan pendaftaran disiapkan. Periksa kembali isinya sebelum mengirim melalui WhatsApp.';
  });

  enrollmentForm.addEventListener('input', (event) => {
    if (event.target instanceof HTMLElement && event.target.matches('[aria-invalid]')) {
      event.target.setAttribute('aria-invalid', 'false');
    }
  });

  getFirebaseClient().then((client) => {
    if (!client) return;
    client.onSnapshot(firestoreContentRef(client), (snapshot) => {
      if (!snapshot.exists()) return;
      try {
        const record = snapshot.data();
        publicData = normalizeData(record.content || record);
        currentSectionSettings = normalizeSectionSettings(record.sectionSettings);
        renderPublicSite(publicData, currentSectionSettings);
      } catch (error) {
        console.error('Data sekolah di Firestore tidak dapat ditampilkan.', error);
      }
    }, (error) => {
      console.error('Data sekolah di Firestore tidak dapat dimuat. Konten bawaan tetap ditampilkan.', error);
    });
  }).catch((error) => {
    console.error('Firebase gagal dimuat. Konten bawaan tetap ditampilkan.', error);
  });
}

function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function splitLines(value) {
  return String(value ?? '').split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
}

function createPhotoEditor(field, value, settingsName) {
  const editor = createElement('div', 'photo-editor');
  editor.dataset.photoEditor = field.key;
  const urlInput = createElement('input', 'photo-url');
  urlInput.type = 'url';
  urlInput.placeholder = 'Tautan https:// foto';
  urlInput.autocomplete = 'off';
  urlInput.setAttribute('aria-label', field.label);
  urlInput.value = safeImageURL(value);
  if (settingsName) urlInput.name = settingsName;
  else {
    urlInput.dataset.field = field.key;
    urlInput.dataset.fieldType = 'image';
  }

  const preview = createElement('img', 'photo-preview');
  preview.alt = `Pratinjau ${field.label.toLowerCase()}`;
  const note = createElement('span', 'photo-storage-note');
  editor.append(urlInput, preview, note);
  updatePhotoPreview(editor);
  return editor;
}

function updatePhotoPreview(editor) {
  const urlInput = editor.querySelector('.photo-url');
  const preview = editor.querySelector('.photo-preview');
  const note = editor.querySelector('.photo-storage-note');
  const enteredValue = urlInput.value.trim();
  const source = safeImageURL(enteredValue);
  preview.hidden = !source;
  if (source) preview.src = source;
  else preview.removeAttribute('src');
  if (note) {
    const invalidURL = enteredValue && !source;
    note.textContent = invalidURL
      ? 'Gunakan tautan HTTPS yang valid.'
      : '';
    note.classList.toggle('is-error', Boolean(invalidURL));
  }
}

function createAdminField(field, value) {
  const wrapper = createElement('label', `admin-field${field.type === 'image' || field.type === 'lines' || field.type === 'textarea' ? ' admin-field-wide' : ''}`);
  wrapper.append(createElement('span', 'admin-label', field.label));
  if (field.type === 'image') {
    wrapper.append(createPhotoEditor(field, value));
    return wrapper;
  }

  let control;
  if (field.type === 'textarea' || field.type === 'lines') {
    control = createElement('textarea');
    control.rows = field.type === 'lines' ? 4 : 3;
    control.value = field.type === 'lines' && Array.isArray(value) ? value.join('\n') : String(value ?? '');
  } else {
    control = createElement('input');
    control.type = field.type === 'date' ? 'date' : 'text';
    control.value = String(value ?? '');
    control.autocomplete = 'off';
  }
  control.dataset.field = field.key;
  control.dataset.fieldType = field.type;
  wrapper.append(control);
  return wrapper;
}

function emptyListItem(config) {
  const item = {};
  config.fields.forEach((field) => {
    item[field.key] = field.type === 'lines' ? [] : '';
  });
  return item;
}

function renderCollectionEditors(data) {
  const container = document.querySelector('#collection-editors');
  container.replaceChildren();

  LIST_CONFIGS.forEach((config) => {
    const section = createElement('details', 'admin-section admin-list-section');
    const summary = createElement('summary');
    summary.append(createElement('span', '', config.title));
    const count = config.key === 'pilihanKelas'
      ? data.pilihanKelas.length
      : (data[config.key] || []).length;
    summary.append(createElement('span', 'admin-item-count', `${count} item`));
    section.append(summary);

    const list = createElement('div', 'admin-list-editor');
    list.dataset.collection = config.key;
    const entries = config.key === 'pilihanKelas'
      ? data.pilihanKelas.map((nilai) => ({ nilai }))
      : data[config.key];

    entries.forEach((item, index) => {
      const fieldset = createElement('fieldset', 'admin-item');
      fieldset.dataset.index = String(index);
      const itemHeader = createElement('div', 'admin-item-header');
      itemHeader.append(createElement('h3', '', `${config.addLabel} ${index + 1}`));
      const removeButton = createElement('button', 'admin-remove-button', 'Hapus');
      removeButton.type = 'button';
      removeButton.dataset.removeItem = 'true';
      itemHeader.append(removeButton);
      fieldset.append(itemHeader);
      const fields = createElement('div', 'admin-field-grid');
      config.fields.forEach((field) => fields.append(createAdminField(field, item[field.key])));
      fieldset.append(fields);
      list.append(fieldset);
    });

    const addButton = createElement('button', 'admin-add-button', `+ Tambah ${config.addLabel}`);
    addButton.type = 'button';
    addButton.dataset.addCollection = config.key;
    section.append(list, addButton);
    container.append(section);
  });
}

function setFieldValue(form, name, value) {
  const field = form.querySelector(`[name="${name}"]`);
  if (field) field.value = value;
}

function renderAdminForm(data) {
  const form = document.querySelector('#school-settings');
  [
    'namaSekolah', 'slogan', 'deskripsiHero', 'judulTentang', 'captionTentang', 'tentangKami',
    'visi', 'catatanVisi', 'nomorWhatsApp', 'email', 'alamat', 'jamOperasional',
    'npsn', 'linkGoogleMaps', 'catatanAktivitas', 'catatanGuru', 'catatanTestimoni'
  ].forEach((key) => setFieldValue(form, key, data[key]));
  setFieldValue(form, 'misi', data.misi.join('\n'));
  [0, 1].forEach((index) => {
    const card = data.kartuHero[index] || {};
    setFieldValue(form, `kartuHero${index}ikon`, card.ikon || '');
    setFieldValue(form, `kartuHero${index}judul`, card.judul || '');
    setFieldValue(form, `kartuHero${index}keterangan`, card.keterangan || '');
  });
  ['utama', 'aksen', 'latar'].forEach((key) => setFieldValue(form, `warnaTema.${key}`, data.warnaTema[key]));

  form.querySelectorAll('[data-photo-editor]').forEach((editor) => {
    const field = editor.dataset.photoEditor;
    const value = field === 'fotoHero' ? data.fotoHero : data.fotoTentang;
    const replacement = createPhotoEditor({ key: field, label: field === 'fotoHero' ? 'Foto beranda' : 'Foto tentang sekolah' }, value, field);
    editor.replaceWith(replacement);
  });

  document.querySelector('#admin-school-name').textContent = data.namaSekolah;
  applyTheme(data);
}

function readAdminForm(currentData) {
  const data = cloneData(currentData);
  const form = document.querySelector('#school-settings');
  const simpleFields = [
    'namaSekolah', 'slogan', 'deskripsiHero', 'fotoHero', 'fotoTentang',
    'judulTentang', 'captionTentang', 'tentangKami', 'visi', 'catatanVisi', 'nomorWhatsApp',
    'email', 'alamat', 'jamOperasional', 'npsn', 'linkGoogleMaps',
    'catatanAktivitas', 'catatanGuru', 'catatanTestimoni'
  ];
  simpleFields.forEach((key) => {
    const field = form.querySelector(`[name="${key}"]`);
    if (field) data[key] = field.value;
  });
  data.misi = splitLines(form.elements.misi.value);
  data.kartuHero = [0, 1].map((index) => ({
    ikon: form.elements[`kartuHero${index}ikon`].value,
    judul: form.elements[`kartuHero${index}judul`].value,
    keterangan: form.elements[`kartuHero${index}keterangan`].value
  }));
  ['utama', 'aksen', 'latar'].forEach((key) => {
    const color = form.querySelector(`[name="warnaTema.${key}"]`).value;
    data.warnaTema[key] = isHexColor(color) ? color : DATA_SEKOLAH.warnaTema[key];
  });

  document.querySelectorAll('.admin-list-editor').forEach((list) => {
    const config = LIST_CONFIGS.find((item) => item.key === list.dataset.collection);
    if (!config) return;
    const items = [...list.querySelectorAll('.admin-item')].map((item) => {
      const result = {};
      item.querySelectorAll('[data-field]').forEach((field) => {
        if (field.dataset.fieldType === 'image') result[field.dataset.field] = field.value;
        else if (field.dataset.fieldType === 'lines') result[field.dataset.field] = splitLines(field.value);
        else result[field.dataset.field] = field.value;
      });
      return result;
    });
    if (config.key === 'pilihanKelas') data.pilihanKelas = items.map((item) => item.nilai || '');
    else data[config.key] = items;
  });
  return normalizeData(data);
}

let firebaseClient = null;
let adminUser = null;
let adminData = cloneData(DATA_SEKOLAH);
let adminSectionSettings = normalizeSectionSettings(null);
let adminSaveTimer = null;
let adminSaveQueue = Promise.resolve();

function setAdminStatus(message, isError) {
  const status = document.querySelector('#save-status');
  if (!status) return;
  status.textContent = message;
  status.classList.toggle('is-error', Boolean(isError));
}

function renderSectionLayoutEditor(value) {
  const editor = document.querySelector('#section-layout-editor');
  if (!editor) return;
  const settings = normalizeSectionSettings(value);
  editor.replaceChildren();

  settings.order.forEach((id, index) => {
    const section = PAGE_SECTIONS.find((item) => item.id === id);
    if (!section) return;
    const row = createElement('div', 'section-layout-item');
    row.dataset.sectionId = id;
    const label = createElement('label', 'section-layout-label');
    const checkbox = createElement('input', 'section-visibility-toggle');
    checkbox.type = 'checkbox';
    checkbox.checked = !settings.hidden.includes(id);
    checkbox.setAttribute('aria-label', `Tampilkan bagian ${section.label}`);
    label.append(checkbox, createElement('span', '', section.label));

    const controls = createElement('div', 'section-order-controls');
    [['up', 'Naikkan', '↑'], ['down', 'Turunkan', '↓']].forEach(([direction, labelText, symbol]) => {
      const button = createElement('button', 'admin-secondary-button section-order-button', symbol);
      button.type = 'button';
      button.dataset.moveSection = direction;
      button.setAttribute('aria-label', `${labelText} ${section.label}`);
      button.disabled = direction === 'up' ? index === 0 : index === settings.order.length - 1;
      controls.append(button);
    });
    row.append(label, controls);
    editor.append(row);
  });
}

function readSectionLayoutEditor() {
  const rows = [...document.querySelectorAll('#section-layout-editor .section-layout-item')];
  if (!rows.length) return normalizeSectionSettings(adminSectionSettings);
  return normalizeSectionSettings({
    order: rows.map((row) => row.dataset.sectionId),
    hidden: rows.filter((row) => !row.querySelector('.section-visibility-toggle').checked)
      .map((row) => row.dataset.sectionId)
  });
}

async function commitAdminData() {
  window.clearTimeout(adminSaveTimer);
  adminSaveTimer = null;
  if (!firebaseClient || !adminUser) {
    setAdminStatus('Masuk ke Firebase Authentication untuk menyimpan perubahan.', true);
    return false;
  }

  try {
    const nextData = readAdminForm(adminData);
    const nextSectionSettings = readSectionLayoutEditor();
    const payload = buildFirestorePayload(nextData, nextSectionSettings);
    const client = firebaseClient;
    const save = adminSaveQueue.then(() => client.setDoc(
      firestoreContentRef(client),
      { ...payload, updatedAt: client.serverTimestamp() }
    ));
    adminSaveQueue = save.catch(() => undefined);
    await save;
    adminData = nextData;
    adminSectionSettings = nextSectionSettings;
    setAdminStatus('Perubahan tersimpan di Firestore. Situs publik akan menerima pembaruan.', false);
    return true;
  } catch (error) {
    console.error('Perubahan data sekolah tidak dapat disimpan ke Firestore.', error);
    setAdminStatus(error.message || 'Penyimpanan gagal. Periksa koneksi dan Security Rules Firebase.', true);
    return false;
  }
}

function scheduleAdminSave() {
  setAdminStatus('Ada perubahan. Menyimpan ke Firestore…', false);
  window.clearTimeout(adminSaveTimer);
  adminSaveTimer = window.setTimeout(() => {
    void commitAdminData();
  }, 650);
}

function serializeDataJS(data) {
  const properties = Object.entries(data).map(([key, value], index, entries) => {
    const comment = DATA_COMMENTS[key] || 'Ganti nilai ini sesuai informasi sekolah.';
    const serialized = JSON.stringify(value, null, 2).split('\n').map((line, lineIndex) =>
      lineIndex === 0 ? `  ${JSON.stringify(key)}: ${line}` : `  ${line}`
    ).join('\n');
    return `  // GANTI DI SINI: ${comment}\n${serialized}${index < entries.length - 1 ? ',' : ''}`;
  });
  return `const DATA_SEKOLAH = {\n${properties.join('\n\n')}\n};\n`;
}

function exportData() {
  try {
    const snapshot = readAdminForm(adminData);
    const file = new Blob([serializeDataJS(snapshot)], { type: 'text/javascript;charset=utf-8' });
    const url = URL.createObjectURL(file);
    const link = createElement('a');
    link.href = url;
    link.download = 'data.js';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setAdminStatus('File data.js berhasil disiapkan untuk diunduh.', false);
  } catch (error) {
    console.error('Data sekolah tidak dapat diekspor.', error);
    setAdminStatus('Data tidak dapat diekspor. Periksa kembali perubahan.', true);
  }
}

function parseDataFile(text) {
  let source = String(text).replace(/^\s*\/\/[^\r\n]*$/gm, '').trim();
  const declaration = source.match(/^const\s+DATA_SEKOLAH\s*=\s*/);
  if (declaration) source = source.slice(declaration[0].length).trim();
  source = source.replace(/;\s*$/, '');
  const parsed = JSON.parse(source);
  return normalizeData(parsed);
}

function importDataFile(file) {
  if (!file) return;
  if (file.size > 10 * 1024 * 1024) {
    setAdminStatus('Ukuran file impor maksimal 10 MB.', true);
    return;
  }
  const reader = new FileReader();
  reader.onload = async () => {
    try {
      adminData = parseDataFile(reader.result);
      renderAdminForm(adminData);
      renderCollectionEditors(adminData);
      if (await commitAdminData()) setAdminStatus('Data berhasil diimpor dan disimpan di Firestore.', false);
    } catch (error) {
      console.error('File data tidak dapat diimpor.', error);
      setAdminStatus('File tidak dapat dibaca. Pilih data.js hasil Export Data atau file JSON yang valid.', true);
    }
  };
  reader.onerror = () => setAdminStatus('File tidak dapat dibaca oleh browser.', true);
  reader.readAsText(file);
}

async function initAdminPage() {
  const login = document.querySelector('#admin-login');
  const shell = document.querySelector('#admin-shell');
  const loginForm = document.querySelector('#admin-login-form');
  const configMessage = document.querySelector('#firebase-config-message');
  const loginStatus = document.querySelector('#login-status');

  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!firebaseClient) {
      setText('#login-status', 'Firebase belum siap. Lengkapi konfigurasi terlebih dahulu.');
      return;
    }
    loginStatus.classList.remove('is-error');
    setText('#login-status', 'Memeriksa akun Firebase…');
    try {
      await firebaseClient.signInWithEmailAndPassword(
        firebaseClient.auth,
        loginForm.elements.email.value.trim(),
        loginForm.elements.password.value
      );
    } catch (error) {
      console.error('Login Firebase gagal.', error);
      setText('#login-status', error.code === 'auth/invalid-credential'
        ? 'Email atau kata sandi tidak sesuai.'
        : 'Login gagal. Periksa akun Firebase dan koneksi internet.');
      loginStatus.classList.add('is-error');
      loginForm.elements.password.value = '';
      loginForm.elements.password.focus();
    }
  });

  document.querySelector('#school-settings').addEventListener('input', (event) => {
    if (event.target.matches('.photo-url')) {
      const editor = event.target.closest('.photo-editor');
      updatePhotoPreview(editor);
    }
    scheduleAdminSave();
  });
  document.querySelector('#school-settings').addEventListener('change', scheduleAdminSave);

  shell.addEventListener('input', (event) => {
    if (event.target.matches('.photo-url')) updatePhotoPreview(event.target.closest('.photo-editor'));
    if (event.target.closest('.admin-list-editor')) scheduleAdminSave();
  });
  shell.addEventListener('change', (event) => {
    if (event.target.matches('.section-visibility-toggle') || event.target.closest('.admin-list-editor')) {
      scheduleAdminSave();
    }
  });

  shell.addEventListener('click', (event) => {
    const moveButton = event.target.closest('[data-move-section]');
    if (moveButton) {
      const row = moveButton.closest('.section-layout-item');
      const sibling = moveButton.dataset.moveSection === 'up'
        ? row.previousElementSibling
        : row.nextElementSibling;
      if (sibling) {
        if (moveButton.dataset.moveSection === 'up') row.parentNode.insertBefore(row, sibling);
        else row.parentNode.insertBefore(sibling, row);
        adminSectionSettings = readSectionLayoutEditor();
        renderSectionLayoutEditor(adminSectionSettings);
        scheduleAdminSave();
      }
      return;
    }

    const removeButton = event.target.closest('[data-remove-item]');
    if (removeButton) {
      const item = removeButton.closest('.admin-item');
      const list = item.closest('.admin-list-editor');
      const config = LIST_CONFIGS.find((entry) => entry.key === list.dataset.collection);
      const itemIndex = [...list.querySelectorAll('.admin-item')].indexOf(item);
      if (!config || itemIndex < 0) return;
      adminData = readAdminForm(adminData);
      if (config.key === 'pilihanKelas') adminData.pilihanKelas.splice(itemIndex, 1);
      else adminData[config.key].splice(itemIndex, 1);
      renderCollectionEditors(adminData);
      scheduleAdminSave();
      return;
    }

    const addButton = event.target.closest('[data-add-collection]');
    if (!addButton) return;
    adminData = readAdminForm(adminData);
    adminSectionSettings = readSectionLayoutEditor();
    const config = LIST_CONFIGS.find((entry) => entry.key === addButton.dataset.addCollection);
    if (!config) return;
    const newItem = emptyListItem(config);
    if (config.key === 'pilihanKelas') adminData.pilihanKelas.push(newItem.nilai);
    else adminData[config.key].push(newItem);
    renderCollectionEditors(adminData);
    const newSection = [...document.querySelectorAll('.admin-list-section')]
      .find((section) => section.querySelector(`[data-collection="${config.key}"]`));
    newSection.open = true;
    scheduleAdminSave();
    newSection.querySelector('.admin-item:last-child input:not([type="hidden"]), .admin-item:last-child textarea')?.focus();
  });

  const importInput = document.querySelector('#import-file');
  importInput.addEventListener('change', () => {
    importDataFile(importInput.files[0]);
    importInput.value = '';
  });
  document.querySelectorAll('#export-data, #export-data-bottom').forEach((button) => {
    button.addEventListener('click', exportData);
  });

  const reset = async () => {
    if (!window.confirm('Reset data Firestore dan gunakan data awal dari data.js?')) return;
    window.clearTimeout(adminSaveTimer);
    adminData = cloneData(DATA_SEKOLAH);
    adminSectionSettings = normalizeSectionSettings(null);
    renderAdminForm(adminData);
    renderCollectionEditors(adminData);
    renderSectionLayoutEditor(adminSectionSettings);
    applyTheme(adminData);
    await commitAdminData();
  };
  document.querySelectorAll('#reset-data, #reset-data-bottom').forEach((button) => {
    button.addEventListener('click', reset);
  });
  document.querySelector('#admin-logout').addEventListener('click', async () => {
    if (!await commitAdminData()) return;
    try {
      await firebaseClient.signOut(firebaseClient.auth);
    } catch (error) {
      console.error('Logout Firebase gagal.', error);
      setAdminStatus('Logout gagal. Periksa koneksi internet dan coba kembali.', true);
    }
  });

  if (!firebaseConfigIsReady()) {
    loginForm.hidden = true;
    configMessage.hidden = false;
    return;
  }

  try {
    firebaseClient = await getFirebaseClient();
    configMessage.hidden = true;
  } catch (error) {
    console.error('Firebase SDK tidak dapat dimuat.', error);
    loginForm.hidden = true;
    configMessage.hidden = false;
    configMessage.textContent = 'Firebase SDK tidak dapat dimuat. Periksa koneksi internet dan muat ulang halaman.';
    return;
  }

  firebaseClient.onAuthStateChanged(firebaseClient.auth, async (user) => {
    adminUser = user;
    if (!user) {
      shell.hidden = true;
      login.hidden = false;
      loginForm.reset();
      return;
    }

    setText('#login-status', 'Memuat data sekolah dari Firestore…');
    try {
      const snapshot = await firebaseClient.getDoc(firestoreContentRef(firebaseClient));
      if (adminUser !== user) return;
      const record = snapshot.exists() ? snapshot.data() : null;
      adminData = normalizeData(record && record.content ? record.content : DATA_SEKOLAH);
      adminSectionSettings = normalizeSectionSettings(record && record.sectionSettings);
      renderAdminForm(adminData);
      renderCollectionEditors(adminData);
      renderSectionLayoutEditor(adminSectionSettings);
      login.hidden = true;
      shell.hidden = false;
      setAdminStatus(`Data siap diedit untuk ${user.email || 'akun admin'}. Perubahan disimpan ke Firestore.`, false);
    } catch (error) {
      if (adminUser !== user) return;
      console.error('Data sekolah tidak dapat dimuat dari Firestore.', error);
      shell.hidden = true;
      login.hidden = false;
      loginStatus.textContent = 'Tidak dapat memuat data Firestore. Periksa Security Rules dan koneksi.';
      loginStatus.classList.add('is-error');
      await firebaseClient.signOut(firebaseClient.auth);
    }
  }, (error) => {
    console.error('Status login Firebase tidak dapat diperiksa.', error);
    setText('#login-status', 'Status login tidak dapat diperiksa. Muat ulang halaman.');
    loginStatus.classList.add('is-error');
  });
}

if (document.body.classList.contains('admin-page')) {
  void initAdminPage();
} else {
  initPublicPage();
}
