/* ==========================================================================
   Snorlax Lakeside Slow-Life Interactive App
   Pure Vanilla JS · Zero External Dependencies · Offline & GitHub Pages Ready
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Data Definitions
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    theme: "snorlax_theme",
    foodKg: "snorlax_food_kg",
    affection: "snorlax_affection",
  };

  const ABILITIES = {
    immunity: {
      name: "免疫（Immunity）",
      desc: "因为拥有无敌的铁胃与强健体魄，不会陷入「中毒」或「剧毒」状态。哪怕吃下放久了的树果，也能照单全收、安心午睡。",
    },
    thickfat: {
      name: "厚脂肪（Thick Fat）",
      desc: "覆盖全身的厚实软萌脂肪，让火属性与冰属性招式的伤害减半。冬天自带保暖被窝，夏天躺在树荫下也能保持凉爽惬意。",
    },
    gluttony: {
      name: "贪吃鬼（Gluttony · 隐藏特性）",
      desc: "原本 HP 降到 1/4 以下才会吃掉的树果，在 HP 一半以下就会迫不及待地提前吃掉——毕竟美食怎么能等太久呢？",
    },
  };

  const EVOLUTIONS = {
    munchlax: {
      title: "小卡比兽 · #0446",
      method: "初始形态 · 大胃王宝可梦",
      desc: "身高 0.6 m，体重 105.0 kg。喜欢把食物藏在长长的体毛里，但常常自己忘掉藏在哪里。每天至少要吃掉和自己体重一样多的食物，与训练家亲密度足够高后就会进化成卡比兽。",
    },
    snorlax: {
      title: "卡比兽 · #0143",
      method: "亲密度进化 · 瞌睡宝可梦",
      desc: "身高 2.1 m，体重 460.0 kg。只要一天不吃够 400 公斤食物就不会满足；吃饱之后立刻进入梦乡。平时温顺懒散，骑着小红车在湖边慢慢悠悠晃荡也是它的拿手好戏。",
    },
    gmax: {
      title: "超极巨化卡比兽 · Gigantamax",
      method: "超极巨化形态 · 身高 35.0 m+",
      desc: "仰面躺着就能化身一座长满参天大树与小草的移动生态山丘！连肚皮上的树果种子都跟着超极巨化能量一起发芽成长，宛如一座会呼吸的绿色孤岛。",
    },
  };

  const TRIVIA_LIST = [
    {
      quote: "每天必须吃够 400 公斤食物，才会心满意足地入睡。",
      detail: "大约相当于 2000 个大苹果或者 3600 个饱满的三角饭团。在吃饱之前，任何闹钟都叫不动它去干活。",
    },
    {
      quote: "卡比兽的胃液强到连略微发霉的食物也能轻松消化。",
      detail: "正因如此它拥有「免疫」特性，从来不会吃坏肚子——吃货界的终极梦想体质！",
    },
    {
      quote: "孩子们会把睡着的卡比兽肚皮当成大蹦床，而它完全不会生气。",
      detail: "不仅软绵绵的极具弹性，卡比兽性格还超级温和，只会翻个身继续发出安稳的呼噜声。",
    },
    {
      quote: "关都地区 12 号和 16 号道路的经典路障：必须吹响「宝可梦之笛」。",
      detail: "不管是推搡还是大喊都叫不醒它，只有悠扬的宝可梦之笛旋律，能让它在美梦中缓缓睁开眼。",
    },
    {
      quote: "速度种族值只有 30，却拥有高达 160 的惊人 HP 与 110 攻击。",
      detail: "虽然平时慢吞吞的（甚至骑小红车也不紧不慢），但真认真起来，一记「终极冲击」威力惊人！",
    },
    {
      quote: "卡比兽的日文名「カビゴン」源自宝可梦设计师西野弘二的昵称。",
      detail: "据说当年开发团队里西野先生就非常爱吃又爱睡，大家干脆以他为原型创作出了这只人气爆棚的大可爱。",
    },
    {
      quote: "只要不是在吃东西，卡比兽几乎都在睡觉——但睡觉时其实也很警觉。",
      detail: "它会在睡梦中用超棒的嗅觉锁定方圆几公里内最新鲜的树果香气，闻到甜味就会默默爬起来。",
    },
    {
      quote: "睡饱再出发，是卡比兽教给训练家最重要的人生哲学。",
      detail: "世界很吵、节奏很快，但你可以随时像卡比兽一样，找一片湖边草地先歇一歇。",
    },
  ];

  const GALLERY_ITEMS = [
    {
      src: "assets/images/hero-cycling.jpg",
      tag: "10:30 · 晴空骑行",
      title: "湖畔小红车漫游",
      desc: "哪怕体重 460 公斤、速度只有 30，迎着夏日晴空和微风慢慢踩着小红车，也能把沿途的云和湖光都看个够。",
    },
    {
      src: "assets/images/scene-nap.jpg",
      tag: "13:30 · 树荫午睡",
      title: "三叶草草地大睡午觉",
      desc: "大橡树的树荫刚好洒在圆滚滚的肚皮上，小白蝶停在肚子上打盹，连风都放轻了脚步。",
    },
    {
      src: "assets/images/scene-feast.jpg",
      tag: "16:30 · 树果野餐",
      title: "400 kg 湖畔树果野餐会",
      desc: "红白格子野餐垫已经铺好！冰甜的橙橙果、多汁的文柚果、红苹果和刚捏好的大饭团，一个都不能少。",
    },
    {
      src: "assets/images/scene-sunset-flute.jpg",
      tag: "18:45 · 橘子海晚风",
      title: "木栈桥日落与宝可梦之笛",
      desc: "把小红车停在身旁，赤着脚坐在湖畔木栈桥上看橘子色的晚霞落进水面，等待下一首悠扬的笛声。",
    },
  ];

  const ROUTINE_SLOTS = [
    {
      id: "morning",
      startHour: 6,
      endHour: 10,
      time: "06:00 – 10:00",
      icon: "🍙",
      title: "自然醒 & 晨间树果早餐",
      desc: "揉揉眼睛闻着露水香气醒来，先吃掉今日份的前 120 公斤早餐补充元气。",
      moodText: "正在湖边慢慢享用早安饭团与新鲜露水树果～",
    },
    {
      id: "cycling",
      startHour: 10,
      endHour: 13,
      time: "10:00 – 13:00",
      icon: "🚲",
      title: "骑上小红车湖畔兜风",
      desc: "沿着晴空下的环湖步道慢悠悠骑行，看云朵倒映在水面，给路过的小镇居民挥手打招呼。",
      moodText: "正在晴空下骑着小红车沿湖吹风兜风中！",
    },
    {
      id: "nap",
      startHour: 13,
      endHour: 16,
      time: "13:00 – 16:00",
      icon: "💤",
      title: "大橡树下的黄金午睡",
      desc: "一天中最神圣的三小时！躺在柔软的三叶草草地上，让蝴蝶落在肚皮上一起打盹。",
      moodText: "正在三叶草草地的大树荫下发出安心的呼噜声……Zzz",
    },
    {
      id: "feast",
      startHour: 16,
      endHour: 18,
      time: "16:00 – 18:00",
      icon: "🍓",
      title: "400kg 目标冲刺野餐会",
      desc: "铺开格子野餐布，一次性扫光橙橙果、文柚果、苹果与饭团篮，幸福感直接拉满！",
      moodText: "正在红白格子野餐垫上大口炫树果与饭团！",
    },
    {
      id: "sunset",
      startHour: 18,
      endHour: 21,
      time: "18:00 – 21:00",
      icon: "🌅",
      title: "木栈桥晚风与日落发呆",
      desc: "坐在湖畔木栈桥边晃着脚丫看夕阳染红云层，听微风和远处飘来的宝可梦之笛旋律。",
      moodText: "正在木栈桥边晃着圆脚丫看橘子海晚霞～",
    },
    {
      id: "night",
      startHour: 21,
      endHour: 6,
      time: "21:00 – 06:00",
      icon: "🌙",
      title: "星空下的深沉美梦",
      desc: "心满意足吃够 400 公斤后，伴着湖畔虫鸣与晚风沉入甜美梦乡。晚安，明天见！",
      moodText: "已经吃饱喝足，伴着湖畔星光沉沉入睡啦……Zzz",
    },
  ];

  const BELLY_QUOTES = [
    "软绵绵的吧？欢迎把头靠过来一起发呆～",
    "嘿嘿，痒痒的……不过再多揉两下也没关系！",
    "肚皮弹力满分！今天的治愈能量已为你充满 ✨",
    "呼噜呼噜……这个力道刚刚好，快要睡着啦～",
    "摸摸卡比兽的圆肚皮，烦恼都会像云一样飘走！",
  ];

  /* ------------------------------------------------------------------------
     Web Audio API Synthesizer (Poké Flute & Cute UI SFX)
     ------------------------------------------------------------------------ */
  let audioCtx = null;
  let soundEnabled = true;

  function ensureAudioContext() {
    if (!soundEnabled) return null;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone({ freq, startTime, duration, type = "sine", gainPeak = 0.14, vibrato = false }) {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2400, startTime);

    if (vibrato) {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(5.4, startTime);
      lfoGain.gain.setValueAtTime(4.2, startTime);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start(startTime);
      lfo.stop(startTime + duration + 0.05);
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(gainPeak, startTime + 0.045);
    gain.gain.exponentialRampToValueAtTime(gainPeak * 0.72, startTime + duration * 0.65);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }

  function playPokeFluteMelody() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.03;
    // Gentle nostalgic flute-inspired pentatonic phrase (E5 - F5 - G5 - C6 - A5 - G5 - E5)
    const notes = [
      { f: 659.25, t: 0.0, d: 0.28 },
      { f: 698.46, t: 0.26, d: 0.24 },
      { f: 783.99, t: 0.48, d: 0.42 },
      { f: 1046.5, t: 0.92, d: 0.36 },
      { f: 880.0, t: 1.28, d: 0.3 },
      { f: 783.99, t: 1.56, d: 0.56 },
    ];
    notes.forEach((n) => {
      playTone({ freq: n.f, startTime: now + n.t, duration: n.d, type: "triangle", gainPeak: 0.13, vibrato: true });
      playTone({ freq: n.f * 2, startTime: now + n.t, duration: n.d, type: "sine", gainPeak: 0.028, vibrato: false });
    });
  }

  function playMunchSfx() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    playTone({ freq: 340, startTime: now, duration: 0.11, type: "triangle", gainPeak: 0.1 });
    playTone({ freq: 460, startTime: now + 0.14, duration: 0.11, type: "triangle", gainPeak: 0.1 });
    playTone({ freq: 587.33, startTime: now + 0.28, duration: 0.18, type: "sine", gainPeak: 0.11 });
  }

  function playBoingSfx() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.01;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(290, now + 0.28);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  function playCelebrationChime() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.03;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      playTone({ freq: f, startTime: now + idx * 0.1, duration: 0.42, type: "sine", gainPeak: 0.12 });
    });
  }

  function playLullabySfx() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    playTone({ freq: 392.0, startTime: now, duration: 0.28, type: "sine", gainPeak: 0.085 });
    playTone({ freq: 329.63, startTime: now + 0.26, duration: 0.42, type: "sine", gainPeak: 0.08 });
  }

  /* ------------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Theme & Sound Controls + Header Scroll + Progress Bike
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("themeToggle");
  const soundToggleBtn = document.getElementById("soundToggle");
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  function applyTheme(theme) {
    if (theme === "dusk") {
      htmlEl.setAttribute("data-theme", "dusk");
      if (themeToggleBtn) {
        themeToggleBtn.innerHTML = '<span aria-hidden="true">🌙</span><span class="btn-label">晚风模式</span>';
        themeToggleBtn.setAttribute("aria-pressed", "true");
      }
    } else {
      htmlEl.removeAttribute("data-theme");
      if (themeToggleBtn) {
        themeToggleBtn.innerHTML = '<span aria-hidden="true">☀️</span><span class="btn-label">晴空模式</span>';
        themeToggleBtn.setAttribute("aria-pressed", "false");
      }
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch (_) {}
  }

  // Init Theme
  const savedTheme = (() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.theme);
    } catch (_) {
      return null;
    }
  })();
  applyTheme(savedTheme === "dusk" ? "dusk" : "day");

  themeToggleBtn?.addEventListener("click", () => {
    const isDusk = htmlEl.getAttribute("data-theme") === "dusk";
    const next = isDusk ? "day" : "dusk";
    applyTheme(next);
    showToast(next === "dusk" ? "已切换至晚风日落模式 🌅" : "已切换至晴空湖畔模式 ☀️");
  });

  soundToggleBtn?.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggleBtn.classList.toggle("is-active", soundEnabled);
    soundToggleBtn.setAttribute("aria-pressed", String(soundEnabled));
    soundToggleBtn.innerHTML = soundEnabled
      ? '<span aria-hidden="true">🪈</span><span class="btn-label">音效已开</span>'
      : '<span aria-hidden="true">🔇</span><span class="btn-label">已静音</span>';
    showToast(soundEnabled ? "宝可梦之笛与互动音效已开启 🎵" : "已切换为静音模式");
  });

  navToggle?.addEventListener("click", () => {
    const expanded = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(expanded));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${pct}%`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", scrollTop > 32);
    }
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // Active nav highlight via IntersectionObserver
  const sections = document.querySelectorAll("main section[id]");
  const navAnchorMap = new Map();
  navLinks?.querySelectorAll("a[href^='#']").forEach((a) => {
    navAnchorMap.set(a.getAttribute("href").slice(1), a);
  });

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navAnchorMap.forEach((a) => a.classList.remove("active"));
            const targetLink = navAnchorMap.get(entry.target.id);
            targetLink?.classList.add("active");
          }
        });
      },
      { rootMargin: "-38% 0px -52% 0px" }
    );
    sections.forEach((s) => navObserver.observe(s));
  }

  /* ------------------------------------------------------------------------
     Section 2: Interactive Snorlax Playground State Machine
     ------------------------------------------------------------------------ */
  const stageCard = document.getElementById("snorlaxStage");
  const snorlaxSvg = document.getElementById("snorlaxSvg");
  const moodPill = document.getElementById("moodPill");
  const moodText = document.getElementById("moodText");
  const speechBubble = document.getElementById("speechBubble");
  const particleLayer = document.getElementById("particleLayer");
  const feastValueEl = document.getElementById("feastValue");
  const feastBarEl = document.getElementById("feastBar");
  const feastStatusEl = document.getElementById("feastStatus");
  const affectionCountEl = document.getElementById("affectionCount");
  const resetFeastBtn = document.getElementById("resetFeastBtn");

  const MOOD_LABELS = {
    sleeping: "酣睡中 · Zzz",
    awake: "精神满满 · 醒来啦",
    munching: "大口干饭中！",
    happy: "心情超棒 · 软乎乎",
    full: "400kg 达成 · 幸福冬眠",
  };

  let foodKg = (() => {
    try {
      return Math.max(0, Number(localStorage.getItem(STORAGE_KEYS.foodKg)) || 0);
    } catch (_) {
      return 0;
    }
  })();

  let affection = (() => {
    try {
      return Math.max(0, Number(localStorage.getItem(STORAGE_KEYS.affection)) || 3);
    } catch (_) {
      return 3;
    }
  })();

  let currentState = foodKg >= 400 ? "full" : "sleeping";
  let stateTimeout = null;
  let quoteIdx = 0;

  function setSnorlaxState(nextState, speech) {
    currentState = nextState;
    if (stageCard) stageCard.setAttribute("data-state", nextState);
    if (moodPill) moodPill.setAttribute("data-mood", nextState);
    if (moodText) moodText.textContent = MOOD_LABELS[nextState] || MOOD_LABELS.sleeping;

    if (speech && speechBubble) {
      speechBubble.textContent = speech;
      speechBubble.classList.remove("pop");
      void speechBubble.offsetWidth;
      speechBubble.classList.add("pop");
    }
  }

  function updateMeters() {
    const pct = Math.min(100, (foodKg / 400) * 100);
    if (feastValueEl) feastValueEl.textContent = `${foodKg} / 400 kg`;
    if (feastBarEl) feastBarEl.style.width = `${pct}%`;
    if (affectionCountEl) affectionCountEl.textContent = `${affection}`;

    if (feastStatusEl) {
      if (foodKg === 0) {
        feastStatusEl.textContent = "肚子咕噜咕噜响，还没开饭呢～";
      } else if (foodKg < 200) {
        feastStatusEl.textContent = `才刚垫了个底，距离心满意足还差 ${400 - foodKg} kg！`;
      } else if (foodKg < 400) {
        feastStatusEl.textContent = `越吃越开心啦！再喂 ${400 - foodKg} kg 就能安稳午睡～`;
      } else {
        feastStatusEl.textContent = "今日 400 kg 达标！卡比兽露出了全世界最安详的笑容 ✨";
      }
    }

    try {
      localStorage.setItem(STORAGE_KEYS.foodKg, String(foodKg));
      localStorage.setItem(STORAGE_KEYS.affection, String(affection));
    } catch (_) {}
  }

  function spawnParticles(emojis, count = 6, originX = 50, originY = 48) {
    if (!particleLayer) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "floating-particle";
      el.textContent = emojis[i % emojis.length];
      const offsetX = (Math.random() - 0.5) * 34;
      const offsetY = (Math.random() - 0.5) * 14;
      el.style.left = `${originX + offsetX}%`;
      el.style.top = `${originY + offsetY}%`;
      el.style.setProperty("--dx", `${(Math.random() - 0.5) * 70}px`);
      el.style.setProperty("--rot", `${(Math.random() - 0.5) * 28}deg`);
      el.style.setProperty("--rot2", `${(Math.random() - 0.5) * 36}deg`);
      el.style.animationDelay = `${i * 75}ms`;
      particleLayer.appendChild(el);
      setTimeout(() => el.remove(), 1450);
    }
  }

  function spawnFlyingFood(emoji) {
    if (!particleLayer) return;
    const el = document.createElement("span");
    el.className = "flying-food";
    el.textContent = emoji;
    particleLayer.appendChild(el);
    setTimeout(() => el.remove(), 650);
  }

  function feedSnorlax(kg, emoji, itemName) {
    clearTimeout(stateTimeout);
    const wasFull = foodKg >= 400;
    foodKg += kg;
    affection += 1;

    spawnFlyingFood(emoji);
    playMunchSfx();

    setSnorlaxState("munching", `啊呜啊呜！${itemName}好香甜呀！(+${kg} kg)`);
    updateMeters();

    setTimeout(() => {
      spawnParticles([emoji, "✨", "💛"], 6, 52, 42);
    }, 320);

    stateTimeout = setTimeout(() => {
      if (!wasFull && foodKg >= 400) {
        playCelebrationChime();
        spawnParticles(["🎉", "✨", "💛", "🫐", "🍙", "💤"], 12, 50, 45);
        setSnorlaxState("full", "400 公斤达成！心满意足进入幸福冬眠模式啦～呼噜 Zzz");
        showToast("🎉 恭喜！今日 400 kg 美食目标达成！");
      } else if (foodKg >= 400) {
        setSnorlaxState("full", `虽然已经吃饱了，但甜点装在另一个胃里～（累计 ${foodKg} kg）`);
      } else {
        setSnorlaxState("happy", `好好吃！还想再来一点树果～（已吃 ${foodKg} / 400 kg）`);
      }
    }, 1150);
  }

  function wakeWithFlute(scrollIntoView = false) {
    clearTimeout(stateTimeout);
    playPokeFluteMelody();
    affection += 1;
    updateMeters();

    if (scrollIntoView) {
      document.getElementById("playground")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    spawnParticles(["🎵", "🎶", "✨", "🍃"], 8, 50, 34);
    setSnorlaxState("awake", "♪ 听到宝可梦之笛的旋律了！揉揉眼睛，准备骑小红车出门兜风啦～");
    showToast("🪈 悠扬的宝可梦之笛响起了！");

    stateTimeout = setTimeout(() => {
      setSnorlaxState("happy", "醒过来吹吹湖边的微风真舒服呀，要喂我一颗树果吗？");
    }, 4200);
  }

  function patBelly() {
    clearTimeout(stateTimeout);
    playBoingSfx();
    affection += 1;
    updateMeters();

    if (snorlaxSvg) {
      snorlaxSvg.classList.remove("squish");
      void snorlaxSvg.offsetWidth;
      snorlaxSvg.classList.add("squish");
    }

    const quote = BELLY_QUOTES[quoteIdx % BELLY_QUOTES.length];
    quoteIdx += 1;

    spawnParticles(["💛", "✨", "🐾"], 6, 50, 56);
    setSnorlaxState("happy", quote);

    stateTimeout = setTimeout(() => {
      if (foodKg >= 400) {
        setSnorlaxState("full", "吃得圆鼓鼓的，靠着肚皮一起睡午觉吧……Zzz");
      }
    }, 3800);
  }

  function putToNap() {
    clearTimeout(stateTimeout);
    playLullabySfx();
    spawnParticles(["💤", "☁️", "🍃"], 5, 58, 34);
    setSnorlaxState("sleeping", "呼噜……呼噜……再睡五分钟就去骑车……Zzz");
  }

  // Bind playground events
  document.querySelectorAll("[data-feed]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const kg = Number(btn.getAttribute("data-kg")) || 40;
      const emoji = btn.getAttribute("data-emoji") || "🫐";
      const label = btn.getAttribute("data-label") || "树果";
      feedSnorlax(kg, emoji, label);
    });
  });

  document.getElementById("fluteActionBtn")?.addEventListener("click", () => wakeWithFlute(false));
  document.getElementById("heroFluteBtn")?.addEventListener("click", () => wakeWithFlute(true));
  document.getElementById("patBellyBtn")?.addEventListener("click", patBelly);
  document.getElementById("napActionBtn")?.addEventListener("click", putToNap);

  snorlaxSvg?.addEventListener("click", patBelly);
  snorlaxSvg?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      patBelly();
    }
  });

  resetFeastBtn?.addEventListener("click", () => {
    foodKg = 0;
    updateMeters();
    setSnorlaxState("sleeping", "新的一天开始啦！今天也要朝 400 公斤树果出发～");
    showToast("今日食量已重置为 0 kg");
  });

  // Initialize Playground UI
  setSnorlaxState(
    currentState,
    currentState === "full"
      ? "今天已经吃饱 400 公斤啦！正安稳地晒着太阳打盹……Zzz"
      : "呼噜……欢迎来到湖畔小屋，点点我的圆肚皮或吹响笛子叫醒我吧～"
  );
  updateMeters();

  /* ------------------------------------------------------------------------
     Section 3: Pokédex Interactive Abilities, Stats, Evolutions & Trivia
     ------------------------------------------------------------------------ */
  const abilityDescEl = document.getElementById("abilityDesc");
  document.querySelectorAll("[data-ability]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-ability");
      const info = ABILITIES[key];
      if (!info) return;
      document.querySelectorAll("[data-ability]").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      if (abilityDescEl) {
        abilityDescEl.innerHTML = `<strong>${info.name}：</strong>${info.desc}`;
      }
    });
  });

  const evoDetailEl = document.getElementById("evoDetail");
  document.querySelectorAll("[data-evo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-evo");
      const info = EVOLUTIONS[key];
      if (!info) return;
      document.querySelectorAll("[data-evo]").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      if (evoDetailEl) {
        evoDetailEl.innerHTML = `<strong>${info.title} · ${info.method}</strong><br>${info.desc}`;
      }
    });
  });

  // Trivia Deck
  let triviaIndex = 0;
  const triviaQuoteEl = document.getElementById("triviaQuote");
  const triviaDetailEl = document.getElementById("triviaDetail");
  const triviaCounterEl = document.getElementById("triviaCounter");

  function renderTrivia(index) {
    triviaIndex = (index + TRIVIA_LIST.length) % TRIVIA_LIST.length;
    const item = TRIVIA_LIST[triviaIndex];
    if (triviaQuoteEl) triviaQuoteEl.textContent = item.quote;
    if (triviaDetailEl) triviaDetailEl.textContent = item.detail;
    if (triviaCounterEl) {
      triviaCounterEl.textContent = `${String(triviaIndex + 1).padStart(2, "0")} / ${String(TRIVIA_LIST.length).padStart(2, "0")}`;
    }
  }

  document.getElementById("prevTriviaBtn")?.addEventListener("click", () => renderTrivia(triviaIndex - 1));
  document.getElementById("nextTriviaBtn")?.addEventListener("click", () => renderTrivia(triviaIndex + 1));
  document.getElementById("randomTriviaBtn")?.addEventListener("click", () => {
    let next = Math.floor(Math.random() * TRIVIA_LIST.length);
    if (next === triviaIndex) next = (next + 1) % TRIVIA_LIST.length;
    renderTrivia(next);
  });
  renderTrivia(0);

  // Animate Base Stats & Scroll Reveals
  const statBars = document.querySelectorAll(".stat-bar[data-width]");
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    const statsCard = document.getElementById("statsCard");
    if (statsCard) {
      const statsObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              statBars.forEach((bar) => {
                bar.style.width = `${bar.getAttribute("data-width")}%`;
              });
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      statsObs.observe(statsCard);
    }
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    statBars.forEach((bar) => {
      bar.style.width = `${bar.getAttribute("data-width")}%`;
    });
  }

  /* ------------------------------------------------------------------------
     Section 4: Curated Gallery Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  let lightboxIdx = 0;

  function openLightbox(idx) {
    lightboxIdx = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[lightboxIdx];
    if (!item || !lightbox) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = `${item.title}（${item.tag}）`;
    lightboxDesc.textContent = item.desc;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-gallery-idx]").forEach((card) => {
    card.addEventListener("click", () => {
      openLightbox(Number(card.getAttribute("data-gallery-idx")) || 0);
    });
  });

  document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev")?.addEventListener("click", () => openLightbox(lightboxIdx - 1));
  document.getElementById("lightboxNext")?.addEventListener("click", () => openLightbox(lightboxIdx + 1));

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox?.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(lightboxIdx - 1);
    if (e.key === "ArrowRight") openLightbox(lightboxIdx + 1);
  });

  /* ------------------------------------------------------------------------
     Section 5: Live 24-Hour Lakeside Routine
     ------------------------------------------------------------------------ */
  const nowClockEl = document.getElementById("nowClock");
  const nowActivityEl = document.getElementById("nowActivity");
  const routineGridEl = document.getElementById("routineGrid");

  function findSlotForHour(hour) {
    return (
      ROUTINE_SLOTS.find((slot) => {
        if (slot.startHour < slot.endHour) {
          return hour >= slot.startHour && hour < slot.endHour;
        }
        return hour >= slot.startHour || hour < slot.endHour;
      }) || ROUTINE_SLOTS[0]
    );
  }

  let selectedRoutineId = null;

  function renderRoutine(selectedId = selectedRoutineId) {
    selectedRoutineId = selectedId;
    const now = new Date();
    const hour = now.getHours();
    const hh = String(hour).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const liveSlot = findSlotForHour(hour);
    const activeSlot = selectedId
      ? ROUTINE_SLOTS.find((s) => s.id === selectedId) || liveSlot
      : liveSlot;

    if (nowClockEl) {
      nowClockEl.textContent = `当前时间 ${hh}:${mm}`;
    }
    if (nowActivityEl) {
      const prefix = activeSlot.id === liveSlot.id ? "此刻卡比兽" : `${activeSlot.time} 卡比兽`;
      nowActivityEl.textContent = `${prefix}${activeSlot.moodText}`;
    }

    if (routineGridEl) {
      routineGridEl.innerHTML = ROUTINE_SLOTS.map((slot) => {
        const isLive = slot.id === liveSlot.id;
        const isActive = slot.id === activeSlot.id;
        return `
          <button type="button" class="routine-card ${isActive ? "is-now" : ""}" data-routine-id="${slot.id}">
            <div class="routine-top">
              <span class="routine-time">${slot.time}</span>
              <span class="routine-icon" aria-hidden="true">${slot.icon}</span>
            </div>
            <h3>${slot.title}</h3>
            <p>${slot.desc}</p>
            ${isLive ? '<span class="routine-now-tag">● 正在进行中</span>' : ""}
          </button>
        `;
      }).join("");

      routineGridEl.querySelectorAll("[data-routine-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          renderRoutine(btn.getAttribute("data-routine-id"));
        });
      });
    }
  }

  renderRoutine(null);
  setInterval(() => renderRoutine(), 60000);
})();
