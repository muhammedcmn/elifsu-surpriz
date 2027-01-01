/**
 * ================================================================
 * KİŞİSELLEŞTİRME AYARLARI (CONFIG)
 * İstediğin isim, şarkı dosyası, mektup, not, test sorusu veya
 * kupon metinlerini sadece bu bölümden kolayca değiştirebilirsin.
 * ================================================================
 */
const CONFIG = {
  recipientName: "Elifsu",
  senderSignature: "Seni çok seven...",
  // Kendi MP3/WAV dosyanı eklersen (ör: "elifsu-sarki.mp3") buraya yazabilirsin.
  // Boş bırakırsan tarayıcıda canlı çalan yumuşak beste devreye girer.
  customAudioUrl: "elifsu-sarki.mp3",

  songTitle: "Elifsu (Pop Mix ✨)",
  songSubtitle: "Sana Özel Türkçe Pop • Stüdyo Mix",
  songDuration: 191,

  lyrics: [
    {
      label: "Intro • Açılış",
      time: 0,
      text:
        "Işıklar yansın, ritim başlasın...\n" +
        "Bu şarkı sadece senin için çalıyor...\n" +
        "Elifsu!",
    },
    {
      label: "Kıta 1",
      time: 19,
      text:
        "Gece iner şehre, telefonum parlar,\n" +
        "Bir mesajın yeter, bütün dertler kayar.\n" +
        "Yüzünde o gülüş var ya, olay bitiyor,\n" +
        "Elifsu deyince kalbim tempo tutuyor.",
    },
    {
      label: "Ön Nakarat ✨",
      time: 37,
      text:
        "Bir bakışın yeter, aklım başka yerde,\n" +
        "Yanımda olunca her şey güzel bir perde.\n" +
        "Adını söylesem içim kıpır kıpır,\n" +
        "Bu akşam bizim, hadi dünya biraz dursun!",
    },
    {
      label: "Nakarat 🔥",
      time: 56,
      text:
        "Elifsu, iyi ki geldin, ritmimi buldum seninle!\n" +
        "En sıradan akşam bile dönüyor festival rengine.\n" +
        "Gülüşün bana bahar, sesin en güzel melodi,\n" +
        "Dünya dursa da olur, tut yeter ki ellerimi!",
    },
    {
      label: "Kıta 2 • Tatlı & Komik",
      time: 82,
      text:
        "Bazen minik inatlaşırsın, sonra haklı çıkarsın,\n" +
        "Ben \"tamam\" derim gülüp, zaten kalbimi almışsın.\n" +
        "Tatlı görünce gözlerin parlar, enerji tavan,\n" +
        "\"Ne yesek?\" diye düşünsek de kazanan hep ilk plan!",
    },
    {
      label: "Ön Nakarat ✨",
      time: 100,
      text:
        "Bir bakışın yeter, aklım başka yerde,\n" +
        "Yanımda olunca her şey güzel bir perde.\n" +
        "Adını söylesem içim kıpır kıpır,\n" +
        "Bu akşam bizim, hadi dünya biraz dursun!",
    },
    {
      label: "Nakarat 🔥",
      time: 118,
      text:
        "Elifsu, iyi ki geldin, ritmimi buldum seninle!\n" +
        "En sıradan akşam bile dönüyor festival rengine.\n" +
        "Gülüşün bana bahar, sesin en güzel melodi,\n" +
        "Dünya dursa da olur, tut yeter ki ellerimi!",
    },
    {
      label: "Köprü 💫",
      time: 136,
      text:
        "Ne kadar yorulursan yorul, yaslan bana çekinmeden,\n" +
        "Bütün fırtınalar geçer, ben buradayım gitmeden.\n" +
        "Bir gün yine güleriz, bugünkü bu sürprize,\n" +
        "En güzel şarkı senmişsin, bak gözlerime...",
    },
    {
      label: "Final Nakarat & Kapanış ❤️",
      time: 154,
      text:
        "Elifsu, iyi ki varsın, hep böyle parla olur mu?\n" +
        "Neşeni hiç kaybetme, kalbin hep huzurla dolsun.\n" +
        "Biraz romantik, biraz komik, fazlasıyla sen...\n" +
        "Son nota susar ama bu sevgi hiç bitmez, Elifsu!\n" +
        "(Elifsu... İyi ki varsın... Bu akşam, yarın hep sen!)",
    },
  ],

  constellation: [
    { letter: "E", x: 11, y: 62, text: "Enerjinle en sıradan günü bile anında güzelleştiriyorsun." },
    { letter: "L", x: 26, y: 34, text: "Lafa hiç gerek yok; gülüşün tek başına bütün dertleri unutturuyor." },
    { letter: "İ", x: 42, y: 58, text: "İyi ki karşıma çıktın, iyi ki hayatımın en güzel tesadüfü oldun." },
    { letter: "F", x: 58, y: 28, text: "Farklısın; inceliğin, neşen ve zarafetin çok nadir bulunur." },
    { letter: "S", x: 74, y: 60, text: "Seninle susmak bile başka her yerden daha huzurlu geliyor." },
    { letter: "U", x: 89, y: 36, text: "Unutma: Gökyüzümdeki en parlak yıldız hep senin adın." },
  ],

  wheelItems: [
    { label: "Kahve & Tatlı", emoji: "☕", desc: "En sevdiğin mekanda güzel bir kahve ve yanına bol çikolatalı tatlı!", color: "#f48fb1" },
    { label: "Gece Yürüyüşü", emoji: "🌙", desc: "Ellerimizi tutarak sakin bir yürüyüş, bol sohbet ve saçma kahkahalar.", color: "#9b5de5" },
    { label: "Film Gecesi", emoji: "🎬", desc: "Kumanda tamamen sende! Mısır ve battaniye bizden, şikayet kesinlikle yok.", color: "#f7d794" },
    { label: "Tatlı Kaçamak", emoji: "🍰", desc: "Diyet falan bugünlük askıda — canın hangi tatlıyı çekiyorsa direkt oradayız.", color: "#ff6b9d" },
    { label: "Sürpriz Piknik", emoji: "🧺", desc: "Atıştırmalıklar, müzik listemiz ve sadece bize ait huzurlu bir köşe.", color: "#c792ea" },
    { label: "Fotoğraf Turu", emoji: "📸", desc: "En güzel pozlar, komik arka kamera anıları ve yeni favori karelerimiz.", color: "#f6bd60" },
    { label: "Yemek & Sohbet", emoji: "🍕", desc: "45 dakika düşünmeden direkt en sevdiğimiz yemeği söyleyip keyif yapıyoruz.", color: "#e57aa4" },
    { label: "Sadece Sarılma", emoji: "🫂", desc: "Hiçbir plan yok; sadece müzik, sıcak içecek ve sınırsız sarılma modu.", color: "#b388eb" },
  ],

  envelopes: [
    {
      id: "miss",
      tag: "Romantik",
      icon: "💌",
      title: "Beni özlediğinde aç",
      body:
        "Şu an bu satırları okuyorsan bil ki ben de büyük ihtimalle seni düşünüyorumdur, Elifsu.\n\n" +
        "Aramızda kaç sokak ya da kaç dakika olursa olsun, senin adını düşündüğüm an içim ısınıyor. " +
        "Gözlerini bir saniye kapat, en sevdiğimiz anı hatırla... İşte tam orada yanındayım. İlk fırsatta sımsıkı sarılmak üzere.",
    },
    {
      id: "down",
      tag: "Teselli",
      icon: "🌤️",
      title: "Moralin bozuk olduğunda aç",
      body:
        "Bugün biraz ağır geçmiş olabilir, canın sıkılmış olabilir ve bu tamamen normal.\n\n" +
        "Hiç kimse her gün güçlü olmak zorunda değil. Derin bir nefes al, omuzlarını rahat bırak ve şunu unutma: " +
        "Sen düşsen de kalkarsın, yorulsan da toparlanırsın. Ve o arada ben hep bir mesaj uzağındayım — ister dert dinlemeye, ister saçma esprilerle kafanı dağıtmaya.",
    },
    {
      id: "laugh",
      tag: "Komik",
      icon: "😂",
      title: "Gülmek istediğinde aç",
      body:
        "Resmi hatırlatma: Dünyanın en tatlı inatçısı ödülünün bu yılki (ve gelecek 50 yılın) tek adayı sensin.\n\n" +
        "Bir de düşün: 'Bugün ne yesek?' sorusunu sorup sonra üç seçenek arasından en başta söylediğimizi seçmemiz... " +
        "Bence bu yeteneklerimizle ayrı bir ödül daha alırız. Hadi şimdi o güzel gülüşünü çıkar ortaya!",
    },
    {
      id: "mad",
      tag: "Barış Teklifi",
      icon: "🏳️",
      title: "Bana hafif sinir olduğunda aç",
      body:
        "Tamam, dur. Hiç itiraz etmiyorum, savunmam yok, eller yukarı!\n\n" +
        "%100 haklısın Elifsu. Bazen düşüncesiz ya da biraz sakar olabiliyorum ama seni üzmek isteyeceğim en son şey bile değil. " +
        "Aşağıdaki kuponlardan 'Anında Barışma Jokeri'ni hemen devreye sokabilirsin; yanında tatlı rüşveti de bonus.",
    },
    {
      id: "sleep",
      tag: "İyi Geceler",
      icon: "🌙",
      title: "Uyumadan önce aç",
      body:
        "Bütün telaşı, mesajları ve yarının planlarını yastığın kenarına bırak.\n\n" +
        "Bugün elinden gelenin en iyisini yaptın. Şimdi güzelce dinlenme vakti. " +
        "Rüyalarında sadece huzur, bol kahkaha ve güzel şeyler olsun. İyi geceler Elifsu, yarın yine yeniden gülümse.",
    },
    {
      id: "amazing",
      tag: "İltifat Yağmuru",
      icon: "👑",
      title: "Kendini harika hissetmek istediğinde aç",
      body:
        "Bazen insan aynaya bakıp ne kadar özel olduğunu unutabiliyor, o yüzden buraya not düşüyorum:\n\n" +
        "• Gülüşün ortamın havasını saniyesinde değiştiriyor.\n" +
        "• İnce düşüncen ve enerjin çok nadir bulunur.\n" +
        "• Hem zeki hem komik hem de fazlasıyla güzelsin.\n\n" +
        "Kısacası Elifsu, sen gerçekten çok özel birisin. Bunu sakın unutma!",
    },
  ],

  jarNotes: [
    // Romantik (10)
    { type: "romantic", text: "Elifsu, adın bile kulağıma en sevdiğim şarkı gibi geliyor." },
    { type: "romantic", text: "Günün nasıl geçerse geçsin, seninle konuşunca sıfırdan güzel başlıyor." },
    { type: "romantic", text: "Gülüşün, kötü bir günü tek hamlede iyileştiren gizli bir süper güç." },
    { type: "romantic", text: "Hayatta bazı insanlar denk gelir ve 'iyi ki' kelimesinin anlamını değiştirir. O kişi sensin." },
    { type: "romantic", text: "En sevdiğim yer bir şehir ya da kafe değil; senin güldüğün anlar." },
    { type: "romantic", text: "Kalbinin güzelliği yüzüne öyle güzel yansıyor ki bakmaya doyamıyorum." },
    { type: "romantic", text: "Birlikte susmak bile başka insanlarla saatlerce konuşmaktan daha huzurlu." },
    { type: "romantic", text: "Küçük detaylara gösterdiğin özen beni her seferinde yeniden hayran bırakıyor." },
    { type: "romantic", text: "Geleceğe dair kurduğum güzel hayallerin hepsinde senin gülüşün var." },
    { type: "romantic", text: "Sadece sevgilim değil, en sevdiğim yol arkadaşım olduğun için şanslıyım." },
    // Komik (10)
    { type: "funny", text: "Bilimsel tespit: Elifsu haklı değilse bile 3 dakika içinde haklı olduğu ortaya çıkar." },
    { type: "funny", text: "Bana kızdığında kaşını kaldırma şeklin bile fazla tatlı, ciddileşemiyorum." },
    { type: "funny", text: "Bir kafede menüye 10 dakika bakıp yine aynı şeyi sipariş etme potansiyeline saygım sonsuz." },
    { type: "funny", text: "Seninle dedikodu yapmak ve saçma şeylere gülmek resmen terapi gibi." },
    { type: "funny", text: "'Ben aç değilim' deyip benim tabağımdan en güzel lokmayı alma hakkın süresiz olarak tanımlıdır." },
    { type: "funny", text: "Fotoğraf çekerken 'bir tane daha çek' sayımız matematikte yeni bir kavram olabilir." },
    { type: "funny", text: "Modun biraz düşünce kahve ve tatlıyla reset atma teknolojin 10 üzerinden 10." },
    { type: "funny", text: "Küçük bir uyarı: Bu kavanozdaki notlar seni şımartmak için özel olarak üretilmiştir." },
    { type: "funny", text: "Film izlerken yarısında uyuyakalma ihtimalin %82 ama seçtiğin filme eşlik etme garantim %100." },
    { type: "funny", text: "Güzellik + zeka + hafif inatçılık = Efsanevi Elifsu paketi. İade kabul edilmiyor." },
  ],

  quiz: [
    {
      question: "1) Küçük bir tartışma çıktığında kim haklıdır?",
      options: [
        "Tabii ki Elifsu (%100)",
        "Ben haklı gibi görünsem de yine Elifsu",
        "Hâkim bey bile Elifsu der",
        "Tuzaklı soru, hepsi Elifsu",
      ],
      correctIndex: 3,
      feedback: "Doğru cevap net! Aslında dört şık da kabul ama sen en garantilisini seçtin. 😂",
    },
    {
      question: "2) Elifsu'nun modunu 5 saniyede yükseltmenin en hızlı yolu hangisi?",
      options: [
        "İyi bir kahve + tatlı kombinasyonu",
        "İçten bir sarılma",
        "Kötü ama çok güldüren bir espri",
        "Hepsi aynı anda!",
      ],
      correctIndex: 3,
      feedback: "Kombo paket her zaman kazanır! Hepsini aynı anda teslim etmeye hazırım. ☕🫂",
    },
    {
      question: "3) 'Bugün ne yesek?' sorusu ortalama kaç dakika sürer?",
      options: [
        "2 dakika (mucize!)",
        "15-20 dakika fikir alışverişi",
        "45 dakika + yine ilk seçeneğe dönüş",
        "Acıkınca her şey olur modu",
      ],
      correctIndex: 2,
      feedback: "Gelenek bozulmaz: 45 dakikalık ciddi araştırmanın sonunda ilk fikir kazanır! 🍕",
    },
    {
      question: "4) Son ve en önemli soru: Bu siteyi yapan kişi seni ne kadar seviyor?",
      options: [
        "Birazcık (ayda yılda bir)",
        "Kahve kadar",
        "Göklerdeki bütün yıldızlar kadar, hatta biraz daha fazla",
        "Şarkı yazdıracak kadar çok",
      ],
      correctIndex: 2,
      feedback: "Hem yıldızlar kadar hem de sana özel şarkı yazdıracak kadar çok! ✨💖",
    },
  ],

  dodgeTaunts: [
    "Emin misin? 👀",
    "Yakalayabilirsen basarsın 😂",
    "O tuş arızalı Elifsu",
    "Kaçış yok!",
    "Bence soldaki buton daha yakışıklı 😏",
    "Mouse/parmak bozuldu galiba, ben değilim!",
    "Tamam pes et, 'Evet' de bitsin 💖",
  ],

  coupons: [
    {
      id: "coffee",
      emoji: "☕",
      title: "Sınırsız Kahve & Tatlı",
      desc: "İstediğin an, istediğin mekanda itirazsız ısmarlanır.",
      code: "KUPON-01",
    },
    {
      id: "movie",
      emoji: "🎬",
      title: "Film Seçme Hakkı",
      desc: "Ne açarsan onu izliyoruz; yorum yok, şikayet yok, mısır benden.",
      code: "KUPON-02",
    },
    {
      id: "peace",
      emoji: "🕊️",
      title: "Anında Barışma Jokeri",
      desc: "Tartışmayı 1 saniyede bitirir, otomatik olarak %100 haklı çıkarsın.",
      code: "KUPON-03",
    },
    {
      id: "massage",
      emoji: "💆‍♀️",
      title: "Şımartma & Masaj Kuponu",
      desc: "Yorulduğun gün direkt devreye girer, ekstra ilgi dahil.",
      code: "KUPON-04",
    },
    {
      id: "date",
      emoji: "🚗",
      title: "Sürpriz Date Kuponu",
      desc: "Plan, rota ve sürprizler benden; o güzel gülüşün senden.",
      code: "KUPON-05",
    },
    {
      id: "hug",
      emoji: "🫂",
      title: "Sınırsız Sarılma",
      desc: "Son kullanma tarihi yok, istediğin kadar tekrar kullanılabilir.",
      code: "SONSUZ",
    },
  ],
};

/* ================================================================
 * Yardımcı Araçlar
 * ================================================================ */
const STORAGE_KEYS = {
  coupons: "elifsu_used_coupons_v1",
  envelopes: "elifsu_opened_envelopes_v1",
};

function loadSet(key) {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function saveSet(key, set) {
  try {
    window.localStorage.setItem(key, JSON.stringify(Array.from(set)));
  } catch {
    // localStorage erişimi kapalıysa sessizce geç
  }
}

function formatTime(sec) {
  const safe = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

let toastTimer = null;
function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    el.classList.remove("show");
  }, 2400);
}

/* ================================================================
 * Yıldızlı Gece Gökyüzü (Canvas)
 * ================================================================ */
function initStarfield() {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let stars = [];
  let shooters = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(130, Math.floor((width * height) / 9500));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.5 + 0.4,
      baseAlpha: Math.random() * 0.55 + 0.25,
      speed: Math.random() * 0.018 + 0.006,
      phase: Math.random() * Math.PI * 2,
      warm: Math.random() > 0.78,
    }));
  }

  function spawnShooter() {
    if (shooters.length > 1) return;
    shooters.push({
      x: Math.random() * width * 0.7,
      y: Math.random() * height * 0.35,
      vx: 7 + Math.random() * 4,
      vy: 3.2 + Math.random() * 2,
      life: 1,
    });
  }

  let tick = 0;
  function draw() {
    tick += 1;
    ctx.clearRect(0, 0, width, height);

    for (const s of stars) {
      const twinkle = 0.55 + 0.45 * Math.sin(tick * s.speed + s.phase);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.warm
        ? `rgba(247, 215, 148, ${s.baseAlpha * twinkle})`
        : `rgba(255, 240, 250, ${s.baseAlpha * twinkle})`;
      ctx.fill();
    }

    if (Math.random() < 0.004) {
      spawnShooter();
    }

    shooters = shooters.filter((sh) => sh.life > 0);
    for (const sh of shooters) {
      const grad = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * 14, sh.y - sh.vy * 14);
      grad.addColorStop(0, `rgba(255, 246, 224, ${sh.life})`);
      grad.addColorStop(1, "rgba(244, 143, 177, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y);
      ctx.lineTo(sh.x - sh.vx * 14, sh.y - sh.vy * 14);
      ctx.stroke();

      sh.x += sh.vx;
      sh.y += sh.vy;
      sh.life -= 0.022;
    }

    window.requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  draw();
}

/* ================================================================
 * Konfeti Motoru (Canvas)
 * ================================================================ */
const confetti = (() => {
  let canvas = null;
  let ctx = null;
  let particles = [];
  let running = false;

  const palette = ["#ff6b9d", "#f48fb1", "#f7d794", "#ffd3e3", "#d6b8ff", "#ffffff"];

  function setup() {
    canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    resize();
    window.addEventListener("resize", resize);
  }

  function resize() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function burst(options = {}) {
    if (!canvas || !ctx) setup();
    if (!canvas || !ctx) return;

    const count = options.count || 90;
    const originX = options.x !== undefined ? options.x : window.innerWidth / 2;
    const originY = options.y !== undefined ? options.y : window.innerHeight * 0.42;

    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3.5 + Math.random() * 9;
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        size: 5 + Math.random() * 6,
        color: palette[Math.floor(Math.random() * palette.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.24,
        alpha: 1,
        shape: Math.random() > 0.35 ? "rect" : "circle",
      });
    }

    if (!running) {
      running = true;
      window.requestAnimationFrame(step);
    }
  }

  function step() {
    if (!ctx) {
      running = false;
      return;
    }
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles = particles.filter((p) => p.alpha > 0.02 && p.y < window.innerHeight + 40);

    for (const p of particles) {
      p.vy += 0.2;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.alpha -= 0.0085;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.62);
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      window.requestAnimationFrame(step);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      running = false;
    }
  }

  return { setup, burst };
})();

/* ================================================================
 * Tıklama Mini Kalp Efekti
 * ================================================================ */
function initClickSparkles() {
  const symbols = ["💖", "✨", "💗", "🌟"];
  let lastSpawn = 0;

  document.addEventListener("pointerdown", (e) => {
    const now = Date.now();
    if (now - lastSpawn < 110) return;
    lastSpawn = now;

    // Form slider sürüklerken dikkat dağıtmasın
    if (e.target && e.target.tagName === "INPUT") return;

    const el = document.createElement("span");
    el.className = "click-heart";
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = `${e.clientX}px`;
    el.style.top = `${e.clientY}px`;
    document.body.appendChild(el);
    window.setTimeout(() => el.remove(), 980);
  });
}

/* ================================================================
 * Scroll Reveal
 * ================================================================ */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.14 }
  );

  items.forEach((el) => observer.observe(el));
}

/* ================================================================
 * Müzik Çalar & Senkronize Şarkı Sözleri
 * ================================================================ */
let audioEngine = null;

function initSongSection() {
  const vinylDisc = document.getElementById("vinyl-disc");
  const tonearm = document.getElementById("tonearm");
  const playPauseBtn = document.getElementById("play-pause-btn");
  const playIcon = document.getElementById("play-icon");
  const pauseIcon = document.getElementById("pause-icon");
  const restartBtn = document.getElementById("restart-btn");
  const seekBar = document.getElementById("seek-bar");
  const volumeBar = document.getElementById("volume-bar");
  const currentTimeEl = document.getElementById("current-time");
  const totalTimeEl = document.getElementById("total-time");
  const trackTitle = document.getElementById("track-title");
  const trackArtist = document.getElementById("track-artist");
  const modeLabel = document.getElementById("audio-mode-label");
  const lyricsContainer = document.getElementById("lyrics-container");
  const copyBtn = document.getElementById("copy-lyrics-btn");
  const floatingPill = document.getElementById("floating-music-pill");
  const floatingText = document.getElementById("floating-pill-text");
  const vinylName = document.getElementById("vinyl-name");

  if (trackTitle) trackTitle.textContent = CONFIG.songTitle;
  if (trackArtist) trackArtist.textContent = CONFIG.songSubtitle;
  if (vinylName) vinylName.textContent = CONFIG.recipientName;

  // Sözleri ekrana yerleştir
  const stanzaEls = CONFIG.lyrics.map((stanza, index) => {
    const div = document.createElement("div");
    div.className = "lyric-stanza";
    div.dataset.index = String(index);
    div.setAttribute("role", "button");
    div.tabIndex = 0;

    const meta = document.createElement("div");
    meta.className = "stanza-meta";
    meta.innerHTML = `<span>${stanza.label}</span><span class="stanza-time">${formatTime(stanza.time)}</span>`;

    const p = document.createElement("p");
    p.className = "stanza-text";
    p.textContent = stanza.text;

    div.appendChild(meta);
    div.appendChild(p);
    lyricsContainer.appendChild(div);

    const seekHere = () => {
      if (!audioEngine) return;
      audioEngine.seek(stanza.time);
      if (!audioEngine.isPlaying) {
        audioEngine.play().catch(() => {});
      }
    };

    div.addEventListener("click", seekHere);
    div.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        seekHere();
      }
    });

    return div;
  });

  let activeIndex = -1;
  function highlightLyric(currentSec, shouldScroll) {
    let idx = 0;
    for (let i = 0; i < CONFIG.lyrics.length; i += 1) {
      if (currentSec >= CONFIG.lyrics[i].time) {
        idx = i;
      }
    }
    if (idx === activeIndex) return;
    activeIndex = idx;

    stanzaEls.forEach((el, i) => {
      el.classList.toggle("active", i === idx);
    });

    if (shouldScroll && stanzaEls[idx] && lyricsContainer) {
      const target = stanzaEls[idx];
      const top = target.offsetTop - lyricsContainer.clientHeight * 0.25;
      lyricsContainer.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  }

  let isSeeking = false;

  audioEngine = new window.ElifsuAudioEngine({
    customUrl: CONFIG.customAudioUrl,
    totalDuration: CONFIG.songDuration,
    onUpdate(current, duration) {
      if (!isSeeking && seekBar) {
        seekBar.max = String(duration);
        seekBar.value = String(current);
      }
      if (currentTimeEl) currentTimeEl.textContent = formatTime(current);
      if (totalTimeEl) totalTimeEl.textContent = formatTime(duration);
      highlightLyric(current, audioEngine ? audioEngine.isPlaying : false);
    },
    onStateChange(playing) {
      vinylDisc?.classList.toggle("is-playing", playing);
      tonearm?.classList.toggle("is-playing", playing);
      playIcon?.classList.toggle("hidden", playing);
      pauseIcon?.classList.toggle("hidden", !playing);
      floatingPill?.classList.toggle("is-playing", playing);
      if (floatingText) {
        floatingText.textContent = playing
          ? `${CONFIG.recipientName} • Duraklat`
          : `${CONFIG.recipientName} • Çal`;
      }
    },
  });

  if (modeLabel) {
    modeLabel.textContent = audioEngine.getModeLabel();
  }
  if (totalTimeEl) {
    totalTimeEl.textContent = formatTime(audioEngine.getDuration());
  }
  highlightLyric(0, false);

  playPauseBtn?.addEventListener("click", () => {
    audioEngine.toggle().catch(() => {
      showToast("Ses başlatılamadı, tekrar dene ✨");
    });
  });

  floatingPill?.addEventListener("click", () => {
    audioEngine.toggle().catch(() => {
      showToast("Ses başlatılamadı, tekrar dene ✨");
    });
  });

  restartBtn?.addEventListener("click", () => {
    audioEngine.restart().catch(() => {});
    highlightLyric(0, true);
  });

  seekBar?.addEventListener("input", () => {
    isSeeking = true;
    const val = Number(seekBar.value);
    if (currentTimeEl) currentTimeEl.textContent = formatTime(val);
    highlightLyric(val, false);
  });

  seekBar?.addEventListener("change", () => {
    audioEngine.seek(Number(seekBar.value));
    isSeeking = false;
  });

  volumeBar?.addEventListener("input", () => {
    audioEngine.setVolume(Number(volumeBar.value));
  });

  function copyTextToClipboard(text, successMsg) {
    const fallbackCopy = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(successMsg);
      } catch {
        showToast("Kopyalanamadı, metni seçip alabilirsin.");
      }
      ta.remove();
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successMsg))
        .catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  copyBtn?.addEventListener("click", () => {
    const fullLyrics = [
      `🎵 ${CONFIG.songTitle}`,
      "",
      ...CONFIG.lyrics.map((s) => `[${s.label}]\n${s.text}`),
    ].join("\n\n");
    copyTextToClipboard(fullLyrics, "Şarkı sözleri kopyalandı! 📋");
  });
}

/* ================================================================
 * Açılış Ekranı (Intro Gate)
 * ================================================================ */
function initIntroGate() {
  const gate = document.getElementById("intro-gate");
  const openBtn = document.getElementById("open-surprise-btn");
  const quietBtn = document.getElementById("open-quiet-btn");
  if (!gate) return;

  function dismiss(withMusic) {
    gate.classList.add("is-opening");
    if (withMusic && audioEngine) {
      audioEngine.play().catch(() => {});
    }
    window.setTimeout(() => {
      gate.classList.add("is-hidden");
      confetti.burst({ count: 95, y: window.innerHeight * 0.36 });
    }, 360);
  }

  openBtn?.addEventListener("click", () => dismiss(true));
  quietBtn?.addEventListener("click", () => dismiss(false));
}

/* ================================================================
 * "Ne Zaman Açmalısın?" Dijital Zarflar & Modal
 * ================================================================ */
function initEnvelopes() {
  const grid = document.getElementById("envelopes-grid");
  const modal = document.getElementById("letter-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const modalIcon = document.getElementById("modal-icon");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalSignature = document.getElementById("modal-signature");
  if (!grid || !modal) return;

  const opened = loadSet(STORAGE_KEYS.envelopes);

  function openLetter(env, cardEl) {
    cardEl.classList.add("is-peeking");
    opened.add(env.id);
    saveSet(STORAGE_KEYS.envelopes, opened);
    cardEl.classList.add("is-opened");

    window.setTimeout(() => {
      modalIcon.textContent = env.icon;
      modalKicker.textContent = env.tag;
      modalTitle.textContent = env.title;
      modalBody.textContent = env.body;
      modalSignature.textContent = CONFIG.senderSignature;
      modal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
      cardEl.classList.remove("is-peeking");
    }, 180);
  }

  function closeModal() {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  CONFIG.envelopes.forEach((env) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "envelope-card";
    if (opened.has(env.id)) btn.classList.add("is-opened");

    btn.innerHTML = `
      <div class="envelope-shell">
        <div class="envelope-flap-top" aria-hidden="true"></div>
        <div class="envelope-seal-mini" aria-hidden="true">${env.icon}</div>
        <span class="envelope-opened-badge">Açıldı ✓</span>
        <span class="envelope-tag">${env.tag}</span>
        <h3 class="envelope-title">${env.title}</h3>
      </div>
    `;

    btn.addEventListener("click", () => openLetter(env, btn));
    grid.appendChild(btn);
  });

  closeBtn?.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });
}

/* ================================================================
 * İnteraktif "Elifsu Kavanozu"
 * ================================================================ */
function initJar() {
  const jarBtn = document.getElementById("jar-btn");
  const jarArt = document.getElementById("jar-illustration");
  const drawBtn = document.getElementById("draw-note-btn");
  const noteCard = document.getElementById("jar-note-card");
  const noteBadge = document.getElementById("jar-note-badge");
  const noteText = document.getElementById("jar-note-text");
  const counterEl = document.getElementById("jar-counter");
  const filterBtns = document.querySelectorAll(".filter-pill");
  if (!drawBtn || !noteText) return;

  let activeFilter = "all";
  const discovered = new Set();
  const seenInCurrentFilter = new Set();

  function updateCounter() {
    if (counterEl) {
      counterEl.textContent = `${discovered.size} / ${CONFIG.jarNotes.length} keşfedildi`;
    }
  }

  function drawNote() {
    const pool = CONFIG.jarNotes
      .map((note, idx) => ({ note, idx }))
      .filter((item) => activeFilter === "all" || item.note.type === activeFilter);

    if (pool.length === 0) return;

    let remaining = pool.filter((item) => !seenInCurrentFilter.has(item.idx));
    if (remaining.length === 0) {
      pool.forEach((item) => seenInCurrentFilter.delete(item.idx));
      remaining = pool;
      showToast("Bu kategorideki tüm notları gördün, baştan karışıyor! 🎲");
    }

    const picked = remaining[Math.floor(Math.random() * remaining.length)];
    seenInCurrentFilter.add(picked.idx);
    discovered.add(picked.idx);

    jarArt?.classList.remove("is-shaking");
    void jarArt?.offsetWidth;
    jarArt?.classList.add("is-shaking");

    noteCard?.classList.remove("is-popping", "empty");
    void noteCard?.offsetWidth;
    noteCard?.classList.add("is-popping");

    if (noteBadge) {
      const isFunny = picked.note.type === "funny";
      noteBadge.textContent = isFunny ? "Komik Not 😂" : "Romantik Not 💖";
      noteBadge.classList.toggle("funny", isFunny);
    }
    noteText.textContent = picked.note.text;
    updateCounter();
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      drawNote();
    });
  });

  jarBtn?.addEventListener("click", drawNote);
  drawBtn.addEventListener("click", drawNote);
  updateCounter();
}

/* ================================================================
 * Mini Test
 * ================================================================ */
function initQuiz() {
  const progressLabel = document.getElementById("quiz-progress-label");
  const quizBody = document.getElementById("quiz-body");
  const questionEl = document.getElementById("quiz-question");
  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  const nextBtn = document.getElementById("quiz-next-btn");
  const resultEl = document.getElementById("quiz-result");
  const resultEmoji = document.getElementById("quiz-result-emoji");
  const resultTitle = document.getElementById("quiz-result-title");
  const resultText = document.getElementById("quiz-result-text");
  const retryBtn = document.getElementById("quiz-retry-btn");
  if (!questionEl || !optionsEl) return;

  let index = 0;
  let score = 0;
  let answered = false;

  function renderQuestion() {
    const q = CONFIG.quiz[index];
    answered = false;
    progressLabel.textContent = `Soru ${index + 1} / ${CONFIG.quiz.length}`;
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";
    feedbackEl.classList.add("hidden");
    feedbackEl.textContent = "";
    nextBtn.classList.add("hidden");
    nextBtn.textContent = index === CONFIG.quiz.length - 1 ? "Sonucu Gör ✨" : "Sonraki Soru →";

    q.options.forEach((optText, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = optText;
      btn.addEventListener("click", () => handleAnswer(i, btn));
      optionsEl.appendChild(btn);
    });
  }

  function handleAnswer(choiceIndex, clickedBtn) {
    if (answered) return;
    answered = true;
    const q = CONFIG.quiz[index];
    const buttons = optionsEl.querySelectorAll(".quiz-option");

    buttons.forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.correctIndex) {
        btn.classList.add("correct");
      }
    });

    if (choiceIndex === q.correctIndex) {
      score += 1;
    } else {
      clickedBtn.classList.add("wrong");
    }

    feedbackEl.textContent = q.feedback;
    feedbackEl.classList.remove("hidden");
    nextBtn.classList.remove("hidden");
  }

  function showResult() {
    quizBody.classList.add("hidden");
    resultEl.classList.remove("hidden");
    progressLabel.textContent = `Skor: ${score} / ${CONFIG.quiz.length}`;

    if (score === CONFIG.quiz.length) {
      resultEmoji.textContent = "👑";
      resultTitle.textContent = "Kusursuz Skor, Elifsu!";
      resultText.textContent = "4'te 4! Bizi resmen ezbere biliyorsun. Ödülün: aşağıdaki bütün aşk kuponlarını gönül rahatlığıyla kullanabilirsin.";
      confetti.burst({ count: 90 });
    } else if (score >= 2) {
      resultEmoji.textContent = "🥰";
      resultTitle.textContent = "Çok İyisin Elifsu!";
      resultText.textContent = `${CONFIG.quiz.length} sorudan ${score} tanesini bildin ama gönüllerde zaten 100 üzerinden 100 aldın.`;
      confetti.burst({ count: 55 });
    } else {
      resultEmoji.textContent = "😂";
      resultTitle.textContent = "Olsun, Tatlılıkla Telafi!";
      resultText.textContent = "Skor önemli değil, gülüşünle zaten her testi geçiyorsun. Yine de bir kahve eşliğinde tekrar çalışalım!";
    }
  }

  nextBtn.addEventListener("click", () => {
    if (index < CONFIG.quiz.length - 1) {
      index += 1;
      renderQuestion();
    } else {
      showResult();
    }
  });

  retryBtn.addEventListener("click", () => {
    index = 0;
    score = 0;
    resultEl.classList.add("hidden");
    quizBody.classList.remove("hidden");
    renderQuestion();
  });

  renderQuestion();
}

/* ================================================================
 * Kaçan "Hayır" Butonu Şakası
 * ================================================================ */
function initDodgingButton() {
  const arena = document.getElementById("dodge-arena");
  const yesBtn = document.getElementById("yes-btn");
  const noBtn = document.getElementById("no-btn");
  const tauntEl = document.getElementById("dodge-taunt");
  const celebration = document.getElementById("yes-celebration");
  if (!arena || !yesBtn || !noBtn) return;

  let dodgeCount = 0;
  let yesScale = 1;

  function moveNoButton(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    const arenaRect = arena.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    const pad = 12;

    const minX = btnRect.width / 2 + pad;
    const maxX = Math.max(minX, arenaRect.width - btnRect.width / 2 - pad);
    const minY = btnRect.height / 2 + pad;
    const maxY = Math.max(minY, arenaRect.height - btnRect.height / 2 - pad);

    let newX = minX + Math.random() * (maxX - minX);
    let newY = minY + Math.random() * (maxY - minY);

    // "Evet" butonuna üst üste gelmesin
    const yesCenterX = arenaRect.width / 2;
    const yesCenterY = arenaRect.height * 0.34;
    if (Math.hypot(newX - yesCenterX, newY - yesCenterY) < 88) {
      newY = Math.min(maxY, arenaRect.height * 0.78);
      newX = Math.random() > 0.5 ? minX + 12 : maxX - 12;
    }

    noBtn.style.left = `${Math.round(newX)}px`;
    noBtn.style.top = `${Math.round(newY)}px`;

    const msg = CONFIG.dodgeTaunts[dodgeCount % CONFIG.dodgeTaunts.length];
    if (tauntEl) tauntEl.textContent = msg;
    dodgeCount += 1;

    yesScale = Math.min(1.28, yesScale + 0.045);
    yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale.toFixed(2)})`;
  }

  noBtn.addEventListener("mouseenter", moveNoButton);
  noBtn.addEventListener("touchstart", moveNoButton, { passive: false });
  noBtn.addEventListener("click", moveNoButton);

  yesBtn.addEventListener("click", () => {
    const rect = yesBtn.getBoundingClientRect();
    confetti.burst({
      count: 140,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
    if (tauntEl) tauntEl.textContent = "Harika seçim Elifsu! 🎉";
    celebration?.classList.remove("hidden");
    noBtn.classList.add("hidden");
    yesBtn.textContent = "Sonsuza kadar Evet! 💖";
    yesBtn.style.top = "50%";
    yesBtn.style.transform = "translate(-50%, -50%) scale(1.12)";
  });
}

/* ================================================================
 * Aşk Kuponları (localStorage ile kalıcı)
 * ================================================================ */
function initCoupons() {
  const grid = document.getElementById("coupons-grid");
  const statusEl = document.getElementById("coupons-status");
  const resetBtn = document.getElementById("reset-coupons-btn");
  if (!grid) return;

  const used = loadSet(STORAGE_KEYS.coupons);
  const cardMap = new Map();

  function updateStatus() {
    if (statusEl) {
      statusEl.textContent = `${CONFIG.coupons.length} kupondan ${used.size} tanesi kullanıldı`;
    }
  }

  CONFIG.coupons.forEach((coupon) => {
    const card = document.createElement("div");
    card.className = "coupon-card";
    if (used.has(coupon.id)) card.classList.add("is-used");

    card.innerHTML = `
      <div class="coupon-stamp" aria-hidden="true">KULLANILDI ✓</div>
      <div class="coupon-top">
        <span class="coupon-emoji" aria-hidden="true">${coupon.emoji}</span>
        <h3 class="coupon-title">${coupon.title}</h3>
        <p class="coupon-desc">${coupon.desc}</p>
      </div>
      <div class="coupon-divider" aria-hidden="true"></div>
      <div class="coupon-bottom">
        <span class="coupon-code">${coupon.code}</span>
        <button type="button" class="coupon-btn">
          ${used.has(coupon.id) ? "Kullanıldı" : "Kuponu Kullan"}
        </button>
      </div>
    `;

    const btn = card.querySelector(".coupon-btn");
    btn.disabled = used.has(coupon.id);

    btn.addEventListener("click", () => {
      if (used.has(coupon.id)) return;
      used.add(coupon.id);
      saveSet(STORAGE_KEYS.coupons, used);
      card.classList.add("is-used");
      btn.textContent = "Kullanıldı";
      btn.disabled = true;
      updateStatus();

      const rect = card.getBoundingClientRect();
      confetti.burst({
        count: 55,
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
      showToast(`${coupon.title} aktif edildi! Ekran görüntüsü almayı unutma 🎟️`);
    });

    grid.appendChild(card);
    cardMap.set(coupon.id, { card, btn });
  });

  resetBtn?.addEventListener("click", () => {
    used.clear();
    saveSet(STORAGE_KEYS.coupons, used);
    cardMap.forEach(({ card, btn }) => {
      card.classList.remove("is-used");
      btn.textContent = "Kuponu Kullan";
      btn.disabled = false;
    });
    updateStatus();
    showToast("Tüm kuponlar yenilendi! ✨");
  });

  updateStatus();
}

/* ================================================================
 * Elifsu Takımyıldızı
 * ================================================================ */
function initConstellation() {
  const svg = document.getElementById("constellation-svg");
  const starsWrap = document.getElementById("constellation-stars");
  const letterBadge = document.getElementById("constellation-letter-badge");
  const textEl = document.getElementById("constellation-text");
  const counterEl = document.getElementById("constellation-counter");
  const lightAllBtn = document.getElementById("light-all-stars-btn");
  const finaleEl = document.getElementById("constellation-finale");
  if (!svg || !starsWrap) return;

  const points = CONFIG.constellation;
  const lit = new Set();
  const lines = [];
  const nodes = [];
  let celebrated = false;

  const svgNS = "http://www.w3.org/2000/svg";
  for (let i = 0; i < points.length - 1; i += 1) {
    const a = points[i];
    const b = points[i + 1];
    const line = document.createElementNS(svgNS, "line");
    line.setAttribute("x1", String(a.x * 10));
    line.setAttribute("y1", String((a.y / 100) * 320));
    line.setAttribute("x2", String(b.x * 10));
    line.setAttribute("y2", String((b.y / 100) * 320));
    line.classList.add("constellation-line");
    svg.appendChild(line);
    lines.push(line);
  }

  function updateUI(latestIdx) {
    if (counterEl) {
      counterEl.textContent = `${lit.size} / ${points.length} yıldız yakıldı`;
    }
    lines.forEach((line, i) => {
      line.classList.toggle("is-lit", lit.has(i) && lit.has(i + 1));
    });
    if (typeof latestIdx === "number" && points[latestIdx]) {
      const p = points[latestIdx];
      if (letterBadge) letterBadge.textContent = `Harf: ${p.letter}`;
      if (textEl) textEl.textContent = p.text;
    }
    if (lit.size === points.length && !celebrated) {
      celebrated = true;
      finaleEl?.classList.remove("hidden");
      confetti.burst({ count: 105, y: window.innerHeight * 0.45 });
      showToast(`Tüm yıldızlar birleşti, ${CONFIG.recipientName}! ✨`);
    }
  }

  points.forEach((p, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "star-node";
    btn.textContent = p.letter;
    btn.style.left = `${p.x}%`;
    btn.style.top = `${p.y}%`;
    btn.setAttribute("aria-label", `${p.letter} yıldızı`);

    btn.addEventListener("click", () => {
      lit.add(idx);
      btn.classList.add("is-lit");
      if (audioEngine && typeof audioEngine.playChime === "function") {
        audioEngine.playChime(idx);
      }
      updateUI(idx);
    });

    starsWrap.appendChild(btn);
    nodes.push(btn);
  });

  lightAllBtn?.addEventListener("click", () => {
    points.forEach((_, i) => {
      window.setTimeout(() => {
        lit.add(i);
        nodes[i].classList.add("is-lit");
        if (audioEngine && typeof audioEngine.playChime === "function") {
          audioEngine.playChime(i);
        }
        updateUI(i);
      }, i * 160);
    });
  });
}

/* ================================================================
 * "Bugün Ne Yapsak?" Date Çarkı
 * ================================================================ */
function initDateWheel() {
  const canvas = document.getElementById("date-wheel-canvas");
  const spinBtn = document.getElementById("spin-wheel-btn");
  const hubBtn = document.getElementById("spin-hub-btn");
  const resultCard = document.getElementById("wheel-result-card");
  const resultEmoji = document.getElementById("wheel-result-emoji");
  const resultTitle = document.getElementById("wheel-result-title");
  const resultDesc = document.getElementById("wheel-result-desc");
  const waBtn = document.getElementById("wheel-whatsapp-btn");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const items = CONFIG.wheelItems;
  const sliceAngle = (Math.PI * 2) / items.length;
  let currentRotation = 0;
  let spinning = false;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = 380;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  function drawWheel(rotation) {
    const cx = size / 2;
    const cy = size / 2;
    const r = size / 2 - 10;

    ctx.clearRect(0, 0, size, size);

    // Dış altın çerçeve
    ctx.beginPath();
    ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(247, 215, 148, 0.35)";
    ctx.fill();

    items.forEach((item, i) => {
      const start = rotation + i * sliceAngle;
      const end = start + sliceAngle;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, end);
      ctx.closePath();
      ctx.fillStyle = item.color;
      ctx.fill();
      ctx.strokeStyle = "rgba(20, 10, 32, 0.65)";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Dilim yazısı & emoji
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + sliceAngle / 2);
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#220f24";
      ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(item.label, r - 40, 0);
      ctx.font = "18px sans-serif";
      ctx.fillText(item.emoji, r - 14, 1);
      ctx.restore();
    });
  }

  function spin() {
    if (spinning) return;
    spinning = true;
    if (spinBtn) spinBtn.disabled = true;
    if (hubBtn) hubBtn.disabled = true;

    const targetIndex = Math.floor(Math.random() * items.length);
    // Üstteki işaretçi (-PI/2) hedef dilimin ortasına gelsin
    const targetMod = (-Math.PI / 2 - (targetIndex + 0.5) * sliceAngle) % (Math.PI * 2);
    const currentMod = currentRotation % (Math.PI * 2);
    let delta = targetMod - currentMod;
    if (delta < 0) delta += Math.PI * 2;
    const totalDelta = (5 + Math.floor(Math.random() * 2)) * Math.PI * 2 + delta;

    const startRot = currentRotation;
    const duration = 4200;
    const startTime = performance.now();
    let lastSliceTick = -1;

    function frame(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3.2);
      currentRotation = startRot + totalDelta * eased;
      drawWheel(currentRotation);

      // Geçilen dilim sayısına göre yumuşak tık sesi
      const norm = (((-Math.PI / 2 - currentRotation) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const activeSlice = Math.floor(norm / sliceAngle);
      if (activeSlice !== lastSliceTick && t < 0.96) {
        lastSliceTick = activeSlice;
        if (audioEngine && typeof audioEngine.playTick === "function") {
          audioEngine.playTick();
        }
      }

      if (t < 1) {
        window.requestAnimationFrame(frame);
      } else {
        spinning = false;
        if (spinBtn) spinBtn.disabled = false;
        if (hubBtn) hubBtn.disabled = false;

        const winner = items[targetIndex];
        resultCard?.classList.remove("is-popping");
        void resultCard?.offsetWidth;
        resultCard?.classList.add("is-popping");

        if (resultEmoji) resultEmoji.textContent = winner.emoji;
        if (resultTitle) resultTitle.textContent = winner.label;
        if (resultDesc) resultDesc.textContent = winner.desc;

        if (waBtn) {
          const msg = `Date çarkını çevirdim, bize "${winner.emoji} ${winner.label}" çıktı! Hazır mısın?`;
          waBtn.href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
          waBtn.classList.remove("hidden");
        }

        const rect = canvas.getBoundingClientRect();
        confetti.burst({
          count: 85,
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 3,
        });
      }
    }

    window.requestAnimationFrame(frame);
  }

  drawWheel(currentRotation);
  spinBtn?.addEventListener("click", spin);
  hubBtn?.addEventListener("click", spin);
}

/* ================================================================
 * Finale & Başlatıcı
 * ================================================================ */
function initFinale() {
  const heroName = document.getElementById("hero-name");
  const signature = document.getElementById("finale-signature");
  const footerYear = document.getElementById("footer-year");
  const btn = document.getElementById("finale-confetti-btn");
  const waBtn = document.getElementById("finale-whatsapp-btn");

  if (heroName) heroName.textContent = CONFIG.recipientName;
  if (signature) signature.textContent = CONFIG.senderSignature;
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());

  if (waBtn) {
    const replyText = "Sürpriz sitemi açtım, çok mutlu oldum! İyi ki varsın 💖";
    waBtn.href = `https://wa.me/?text=${encodeURIComponent(replyText)}`;
  }

  btn?.addEventListener("click", () => {
    confetti.burst({ count: 150, y: window.innerHeight * 0.55 });
    showToast(`İyi ki varsın, ${CONFIG.recipientName}! 💖`);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initStarfield();
  confetti.setup();
  initClickSparkles();
  initScrollReveal();
  initSongSection();
  initIntroGate();
  initConstellation();
  initEnvelopes();
  initJar();
  initDateWheel();
  initQuiz();
  initDodgingButton();
  initCoupons();
  initFinale();
});
