/* ==========================================================================
   Siirt AI Stüdyo — Uygulama Mantığı
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY_BOARD = "siirt_ai_studio_board_v1";
  const STORAGE_KEY_CHECKLIST = "siirt_ai_studio_comfy_checklist_v1";

  const STAGES = [
    "Fikir",
    "Prompt Hazır",
    "Görsel/Video Üretildi",
    "Paylaşıldı",
  ];

  const DISTRICTS = [
    {
      id: "all",
      name: "Tüm İlçeler (Seri)",
      en: "a cinematic montage of Siirt's six historic districts—Kurtalan railway town, Pervari honey highlands, Şirvan mountain valleys, Eruh rugged ridges, Baykan Veysel Karani sanctuary, and Tillo stone observatory",
      hashtag: "#Kurtalan #Pervari #Şirvan #Eruh #Baykan #Tillo",
    },
    {
      id: "kurtalan",
      name: "Kurtalan",
      en: "Kurtalan, Siirt, featuring the iconic historic train station, golden plains, and lively Anatolian town avenue",
      hashtag: "#Kurtalan #KurtalanEkspresi",
    },
    {
      id: "pervari",
      name: "Pervari",
      en: "Pervari, Siirt, lush alpine plateaus, cedar beehives dripping golden Pervari honey, misty mountain peaks",
      hashtag: "#Pervari #PervariBalı",
    },
    {
      id: "sirvan",
      name: "Şirvan",
      en: "Şirvan, Siirt, terraced stone mountain villages, pomegranate orchards, and winding turquoise valley streams",
      hashtag: "#Şirvan #ŞirvanSiirt",
    },
    {
      id: "eruh",
      name: "Eruh",
      en: "Eruh, Siirt, dramatic rocky Anatolian highlands, historic stone bridges, and crisp mountain air",
      hashtag: "#Eruh #EruhSiirt",
    },
    {
      id: "baykan",
      name: "Baykan",
      en: "Baykan, Siirt, the serene spiritual courtyard of Veysel Karani shrine surrounded by warm limestone arches and morning mist",
      hashtag: "#Baykan #VeyselKarani",
    },
    {
      id: "tillo",
      name: "Tillo",
      en: "Tillo (Aydınlar), Siirt, ancient limestone domes, narrow historic alleys, and the astronomical light wall overlooking Botan Valley",
      hashtag: "#Tillo #İbrahimHakkı",
    },
  ];

  const SIIRT_ELEMENTS = [
    {
      id: "tillo-isik",
      kicker: "Astronomi & Miras",
      name: "Tillo Işık Hadisesi",
      desc: "İbrahim Hakkı Hz. türbesine ekinoks sabahı düşen altın güneş huzmesi",
      enSubject:
        "the historic Tillo Light Phenomenon (Işık Hadisesi) in Siirt, Turkey, where a razor-sharp golden beam of sunrise passes through the stone Kalet-ül Üstad wall window and illuminates the ancient limestone dome of İsmail Fakirullah shrine",
      motionHint:
        "a single volumetric golden sunbeam slowly piercing through morning dust motes across weathered limestone arches",
      hook: "1760 yılında kurulan bir ışık düzeneği, bugün yapay zeka ile yeniden doğsaydı nasıl görünürdü?",
      story:
        "Erzurumlu İbrahim Hakkı Hazretleri'nin hocası için tasarladığı Tillo Işık Hadisesi, bilim ve vefanın en etkileyici simgesi.",
      cta: "Tillo Işık Hadisesi'ni yerinde canlı izleyenler yorumda buluşsun, izlemeyenler kimi etiketliyor?",
      hashtags: "#Siirt #Tillo #TilloIşıkHadisesi #SiirtAI #YapayZeka",
    },
    {
      id: "delikli-tas",
      kicker: "Doğa Harikası",
      name: "Delikli Taş (Rasıl Hacar)",
      desc: "Botan'a bakan 350 metre yükseklikteki ikonik doğal kaya penceresi",
      enSubject:
        "Delikli Taş (Rasıl Hacar), the towering natural limestone rock arch perched 350 meters above the turquoise Botan River canyon in Siirt, Turkey, dramatic sheer cliffs and panoramic valley depth",
      motionHint:
        "sweeping aerial camera flying smoothly through the natural stone arch toward the abyss of Botan Canyon below",
      hook: "350 metre yükseklikte, Siirt'in gökyüzüne açılan kapısından geçmeye hazır mısın?",
      story:
        "Rasıl Hacar yani Delikli Taş; Botan Vadisi'ne tepeden bakan, görenlerin nefesini kesen doğal kaya penceresi.",
      cta: "Delikli Taş'ın tepesinde fotoğrafı olanlar elleri kaldırsın! Sizce gün doğumu mu gün batımı mı daha güzel?",
      hashtags: "#DelikliTaş #RasılHacar #BotanVadisi #Siirt #SiirtAI",
    },
    {
      id: "botan-vadisi",
      kicker: "Milli Park",
      name: "Botan Vadisi Milli Parkı",
      desc: "Zümrüt nehri, sarp kanyon duvarları ve uçsuz bucaksız manzara",
      enSubject:
        "Botan Valley National Park (Botan Vadisi) in Siirt, Turkey, winding emerald-turquoise river carving through monumental ochre canyon walls, eagles soaring over dramatic cliffs",
      motionHint:
        "cinematic high-altitude drone sweep gliding along the winding emerald river while mist drifts over steep cliffs",
      hook: "Burası Amerika'daki Büyük Kanyon değil, burası Siirt Botan Vadisi!",
      story:
        "Milyonlarca yılda şekillenen sarp kayalıkları ve zümrüt gibi akan suyuyla Botan Vadisi Milli Parkı yapay zeka gözünden yeniden yorumlandı.",
      cta: "Botan Vadisi'ni tek kelimeyle anlatacak olsan hangi kelimeyi seçerdin?",
      hashtags: "#BotanVadisi #Siirt #MilliPark #Anadolu #SiirtAI",
    },
    {
      id: "siirt-buryani",
      kicker: "Gastronomi",
      name: "Siirt Büryanı",
      desc: "Kuyuda odun ateşinde ağır ağır pişen efsanevi yöresel lezzet",
      enSubject:
        "authentic Siirt Büryan kebab being lifted steaming hot from a deep underground brick tandoor pit over glowing oak embers, crispy golden-brown roasted lamb crust, warm rustic stone kitchen",
      motionHint:
        "slow macro push-in as fragrant steam and golden ember sparks rise off the sizzling crispy crust",
      hook: "Sabahın 5'inde kuyu ateşinden çıkan bu lezzeti görünce acıkmamak imkansız!",
      story:
        "3 metre derinliğindeki kuyuda, sadece buhar ve meşe odunu ateşiyle pişen coğrafi işaretli Siirt Büryanı.",
      cta: "Siirt'te en iyi büryan nerede yenir? Tartışmayı yorumlarda başlatalım!",
      hashtags: "#SiirtBüryanı #Büryan #SiirtMutfağı #Gastronomi #SiirtAI",
    },
    {
      id: "perde-pilavi",
      kicker: "Gastronomi",
      name: "Perde Pilavı",
      desc: "Bademli çıtır hamur içinde fıstıklı, baharatlı şölen yemeği",
      enSubject:
        "traditional Siirt Perde Pilavı baked in a hammered copper fez-shaped mold, golden almond-studded pastry dome sliced open to reveal steaming spiced rice with chicken, Siirt pistachios, and currants",
      motionHint:
        "dramatic slow-motion reveal as the crisp almond crust opens and aromatic saffron steam curls upward",
      hook: "Dışı çıtır bademli hamur, içi fıstıklı şölen: Siirt Perde Pilavı'na bir de bu gözle bakın!",
      story:
        "Düğünlerin ve özel sofraların baş tacı Perde Pilavı, bereketi ve misafirperverliği simgeleyen kadim bir Siirt mirası.",
      cta: "Büryan mı, Perde Pilavı mı? Zor seçim ama tek bir hakkın var, yorumlara yaz!",
      hashtags: "#PerdePilavı #SiirtYemekleri #SiirtFıstığı #Siirt #SiirtAI",
    },
    {
      id: "siirt-merkez",
      kicker: "Tarih & Mimari",
      name: "Siirt Merkez & Tarihi Evler",
      desc: "Geleneksel Cas Evleri, Ulu Cami minaresi ve taş sokaklar",
      enSubject:
        "historic Siirt city center featuring traditional white-and-ochre gypsum Cas houses (Cas Evleri), the Seljuk-era Siirt Ulu Cami brick minaret, narrow cobblestone alleys bathed in warm sunset light",
      motionHint:
        "steady gimbal glide moving down a narrow historic Cas-stone alleyway toward the illuminated Ulu Cami minaret",
      hook: "Siirt'in yüz yıllık Cas Evleri ve tarihi sokakları yeniden canlansaydı nasıl görünürdü?",
      story:
        "Yazın serin, kışın sıcak tutan eşsiz Cas mimarisi ve Anadolu'nun en eski camilerinden Ulu Cami ile Siirt Merkez'in zamansız dokusu.",
      cta: "Siirt'in en özlediğin sokağı veya mahallesi hangisi? Yorumda adını yaşatalım!",
      hashtags: "#SiirtMerkez #CasEvleri #SiirtUluCami #TarihiSiirt #SiirtAI",
    },
    {
      id: "ilceler",
      kicker: "6 İlçe Serisi",
      name: "Siirt İlçeleri",
      desc: "Kurtalan, Pervari, Şirvan, Eruh, Baykan ve Tillo özel serisi",
      enSubject: "", // İlçe seçiciden dinamik doldurulur
      motionHint:
        "dynamic sweeping transition gliding across mountain valleys, historic landmarks, and local silhouettes",
      hook: "Siirt'in ilçeleri bir yapay zeka filminde başrol olsaydı hangisi sahneyi çalardı?",
      story:
        "Kurtalan'ın tren yolundan Pervari'nin bal yaylalarına, Baykan'dan Şirvan, Eruh ve Tillo'ya Siirt'in her köşesi ayrı bir hikaye.",
      cta: "Hangi ilçeden izliyorsun? Yorumlara ilçeni yaz, en çok istenen ilçeye özel bölüm yapalım!",
      hashtags: "#Siirt #Siirtİlçeleri #SiirtAI #YapayZeka",
    },
  ];

  const AI_STYLES = [
    {
      id: "cyberpunk",
      kicker: "Fütüristik",
      name: "Cyberpunk 2077 / Fütüristik",
      desc: "Neon kehribar-camgöbeği ışıklar, hologram tabelalar ve 2077 mimarisi",
      enStyle:
        "Cyberpunk 2077 futuristic sci-fi aesthetic, glowing amber and teal holographic signage, sleek cybernetic architectural extensions blended with historic stonework, wet reflective streets, atmospheric night fog, neon volumetric light beams",
      enCamera:
        "Low-angle anamorphic drone sweep pushing forward smoothly, flickering holographic particles, subtle lens flare, 24fps cinematic motion, smooth shutter",
      trStyleLabel: "Cyberpunk 2077 (Siirt 2077)",
      trHookPrefix: "Yıl 2077… ",
    },
    {
      id: "cinematic-drone",
      kicker: "Fotogerçekçi",
      name: "Sinematik Drone / Fotogerçekçi",
      desc: "8K belgesel kalitesi, altın saat ışığı, gerçekçi lens derinliği",
      enStyle:
        "Ultra-photorealistic National Geographic aerial photography, golden hour warm amber sunlight, crisp natural textures, deep atmospheric perspective, shot on ARRI Alexa 65 with 24mm master anamorphic lens, hyper-detailed 8k",
      enCamera:
        "Ultra-smooth slow cinematic drone orbit and gentle forward dolly, drifting sunlit mist, realistic clouds moving subtly, natural 24fps documentary pacing",
      trStyleLabel: "Sinematik Drone (8K)",
      trHookPrefix: "Gözlerinize inanamayacaksınız: ",
    },
    {
      id: "dune",
      kicker: "Epik Sinema",
      name: "Dune Çöl Estetiği",
      desc: "Monolitik ölçek, kehribar kum fırtınası ve Denis Villeneuve atmosferi",
      enStyle:
        "Denis Villeneuve Dune cinematic aesthetic, colossal monolithic scale, warm burnt-amber sand haze, stark minimalist geometric shadows, dramatic backlighting, windswept dust particles, IMAX 70mm film grain",
      enCamera:
        "Slow majestic wide-angle push-in through swirling golden dust haze, colossal silhouette reveal, dramatic volumetric sun rays, intense slow-motion epic cadence",
      trStyleLabel: "Dune Estetiği",
      trHookPrefix: "Bir bilim kurgu filmi değil… ",
    },
    {
      id: "pixar",
      kicker: "3D Animasyon",
      name: "Pixar / 3D Animasyon",
      desc: "Sıcak renk paleti, sevimli karakterler ve masalsı sinema ışığı",
      enStyle:
        "Pixar and Disney 3D animated feature film style, rich stylized textures, warm cozy golden-amber rim lighting, expressive charming characters, soft subsurface scattering, Octane render quality, vibrant storybook atmosphere",
      enCamera:
        "Playful smooth crane-down camera movement, gentle bounce and lively ambient motion, floating warm dust sparkles, crisp 3D animation flow",
      trStyleLabel: "Pixar 3D Animasyon",
      trHookPrefix: "Pixar Siirt için bir animasyon filmi yapsaydı: ",
    },
    {
      id: "historic-100",
      kicker: "Nostalji",
      name: "Tarihi Canlandırma (100 Yıl Önce)",
      desc: "1920'ler sepya-renkli restorasyon, otantik kıyafetler ve dönem ruhu",
      enStyle:
        "Authentic 1920s historical time-travel recreation, restored early colorized film aesthetic, traditional Anatolian garments, bustling vintage marketplace details, warm natural sunlit dust, archival 35mm film grain, museum-grade realism",
      enCamera:
        "Gentle handheld vintage dolly-in as people in 1920s attire walk naturally through the scene, soft light flicker, authentic living-photograph motion",
      trStyleLabel: "100 Yıl Önce Canlandırma",
      trHookPrefix: "Zaman makinesine binip 100 yıl öncesine döndük: ",
    },
    {
      id: "viral-mascot",
      kicker: "Mizah & Reels",
      name: "Viral Mizah / Konuşan Maskot",
      desc: "İfadeli konuşan Siirt fıstığı / yemek maskotu, yüksek etkileşimli kurgu",
      enStyle:
        "Hyper-detailed anthropomorphic talking cute mascot character with big expressive eyes and lively facial expressions, holding a tiny podcast microphone, studio warm amber key light, shallow depth of field, viral TikTok/Reels 3D realism",
      enCamera:
        "Tight medium close-up with subtle energetic handheld zoom-in, expressive blinking, natural lip-sync ready head gestures, crisp background bokeh",
      trStyleLabel: "Viral Konuşan Maskot",
      trHookPrefix: "Siirt'in en dertli maskotu mikrofonu eline aldı: ",
    },
  ];

  const COMFY_CHECKLIST_ITEMS = [
    {
      id: "model",
      text: "FLUX.1-dev FP8 (flux1-dev-fp8.safetensors) veya GGUF Q8_0 modelini checkpoints/unet klasörüne yerleştir.",
    },
    {
      id: "te",
      text: "CLIP-L + T5-XXL FP8 text encoder'larını DualCLIPLoader ile yükle (16GB VRAM'de akıcı çalışır).",
    },
    {
      id: "res",
      text: "9:16 Reels oranı için EmptySD3LatentImage boyutunu 768×1344 (hızlı) veya 832×1472 (yüksek detay) ayarla.",
    },
    {
      id: "video",
      text: "Yerel video için Wan 2.1 (1.3B veya 14B FP8) + TeaCache / SageAttention düğümünü aktif et.",
    },
    {
      id: "upscale",
      text: "Son karede 4x-UltraSharp veya ESRGAN hafif upscale ile Instagram sıkıştırmasına karşı netlik koru.",
    },
  ];

  const FALLBACK_TRENDS = {
    updated_at: "2026-12-24T08:00:00+03:00",
    source: "Yerel Örnek Veri (data/trends.json)",
    trends: [
      {
        id: "f-1",
        title: "Kış Gündönümü ve Gökyüzü Olayları",
        traffic: "100K+",
        category: "Bilim & Doğa",
        siirt_angle: "Tillo Işık Hadisesi ile kış gündönümünü kıyaslayan sinematik Reels.",
      },
      {
        id: "f-2",
        title: "Yapay Zeka ile Şehirlerin 100 Yıl Öncesi",
        traffic: "200K+",
        category: "Viral Akım",
        siirt_angle: "Eski Siirt Cas Evleri'ni 1920'lerden bugüne geçiş videosu yap.",
      },
      {
        id: "f-3",
        title: "Türkiye'nin En İyi Yöresel Lezzetleri",
        traffic: "50K+",
        category: "Gastronomi",
        siirt_angle: "Konuşan Siirt Büryanı ve Perde Pilavı maskot atışması.",
      },
    ],
  };

  // Uygulama Durumu
  const state = {
    trends: [],
    selectedTrendId: null,
    selectedElementId: SIIRT_ELEMENTS[0].id,
    selectedDistrictId: DISTRICTS[0].id,
    selectedStyleId: AI_STYLES[0].id,
    activeView: "studio",
    boardFilter: "ALL",
    boardItems: [],
    checklistState: {},
    currentOutputs: {
      imagePrompt: "",
      videoPrompt: "",
      igPackage: "",
      comboTitle: "",
    },
  };

  // DOM Yardımcıları
  const $ = (id) => document.getElementById(id);

  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  }

  async function copyText(text, buttonEl) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      if (buttonEl) {
        const orig = buttonEl.textContent;
        buttonEl.textContent = "Kopyalandı ✓";
        buttonEl.classList.add("copied");
        setTimeout(() => {
          buttonEl.textContent = orig;
          buttonEl.classList.remove("copied");
        }, 1500);
      }
      showToast("Panoya kopyalandı!");
    } catch {
      showToast("Kopyalama başarısız oldu, metni seçerek kopyalayabilirsiniz.");
    }
  }

  // ---------- Navigasyon ----------
  function switchView(viewName) {
    state.activeView = viewName;
    document.querySelectorAll(".view").forEach((el) => {
      el.classList.toggle("active", el.id === `view-${viewName}`);
    });
    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Trend Yükleme ----------
  function formatDateTR(isoStr) {
    if (!isoStr) return "Bilinmiyor";
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return isoStr;
    return d.toLocaleString("tr-TR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  async function loadTrends(showFeedback = false) {
    const metaEl = $("trends-meta");
    try {
      const res = await fetch(`data/trends.json?t=${Date.now()}`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      state.trends = Array.isArray(data.trends) ? data.trends : [];
      metaEl.textContent = `${data.source || "RSS"} · Son güncelleme: ${formatDateTR(data.updated_at)}`;
      if (showFeedback) showToast("Trend verileri güncellendi.");
    } catch {
      state.trends = FALLBACK_TRENDS.trends;
      metaEl.textContent = `Çevrimdışı örnek veri · ${formatDateTR(FALLBACK_TRENDS.updated_at)}`;
      if (showFeedback) showToast("Canlı JSON okunamadı, örnek trendler gösteriliyor.");
    }
    renderTrends();
  }

  function renderTrends() {
    const container = $("trend-list");
    container.innerHTML = "";

    state.trends.forEach((trend) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "trend-card" + (state.selectedTrendId === trend.id ? " selected" : "");
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(state.selectedTrendId === trend.id));

      btn.innerHTML = `
        <div class="trend-top-row">
          <span class="trend-cat">${escapeHtml(trend.category || "Trend")}</span>
          <span class="trend-traffic">${escapeHtml(trend.traffic || "")}</span>
        </div>
        <p class="trend-title">${escapeHtml(trend.title)}</p>
        <p class="trend-angle">${escapeHtml(trend.siirt_angle || "")}</p>
      `;

      btn.addEventListener("click", () => {
        state.selectedTrendId = state.selectedTrendId === trend.id ? null : trend.id;
        renderTrends();
        updatePromptOutputs();
      });

      container.appendChild(btn);
    });

    const activeTrend = state.trends.find((t) => t.id === state.selectedTrendId);
    const bar = $("selected-trend-bar");
    if (activeTrend) {
      bar.hidden = false;
      $("selected-trend-text").textContent = activeTrend.title;
    } else {
      bar.hidden = true;
    }
  }

  // ---------- Siirt Unsurları & Stiller ----------
  function renderSelectors() {
    const siirtGrid = $("siirt-grid");
    siirtGrid.innerHTML = "";

    SIIRT_ELEMENTS.forEach((el) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSelected = state.selectedElementId === el.id;
      btn.className = "choice-card" + (isSelected ? " selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(isSelected));
      btn.innerHTML = `
        <span class="choice-kicker">${escapeHtml(el.kicker)}</span>
        <span class="choice-title">${escapeHtml(el.name)}</span>
        <span class="choice-desc">${escapeHtml(el.desc)}</span>
      `;
      btn.addEventListener("click", () => {
        state.selectedElementId = el.id;
        renderSelectors();
        updatePromptOutputs();
      });
      siirtGrid.appendChild(btn);
    });

    // İlçe alt seçicisi
    const districtPicker = $("district-picker");
    const isDistrictMode = state.selectedElementId === "ilceler";
    districtPicker.hidden = !isDistrictMode;

    if (isDistrictMode) {
      const chipsWrap = $("district-chips");
      chipsWrap.innerHTML = "";
      DISTRICTS.forEach((dist) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "chip-btn" + (state.selectedDistrictId === dist.id ? " selected" : "");
        chip.textContent = dist.name;
        chip.addEventListener("click", () => {
          state.selectedDistrictId = dist.id;
          renderSelectors();
          updatePromptOutputs();
        });
        chipsWrap.appendChild(chip);
      });
    }

    // Stiller
    const styleGrid = $("style-grid");
    styleGrid.innerHTML = "";

    AI_STYLES.forEach((st) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSelected = state.selectedStyleId === st.id;
      btn.className = "choice-card" + (isSelected ? " selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(isSelected));
      btn.innerHTML = `
        <span class="choice-kicker">${escapeHtml(st.kicker)}</span>
        <span class="choice-title">${escapeHtml(st.name)}</span>
        <span class="choice-desc">${escapeHtml(st.desc)}</span>
      `;
      btn.addEventListener("click", () => {
        state.selectedStyleId = st.id;
        renderSelectors();
        updatePromptOutputs();
      });
      styleGrid.appendChild(btn);
    });
  }

  // ---------- Prompt & Senaryo Üretici ----------
  function updatePromptOutputs() {
    const element = SIIRT_ELEMENTS.find((e) => e.id === state.selectedElementId) || SIIRT_ELEMENTS[0];
    const style = AI_STYLES.find((s) => s.id === state.selectedStyleId) || AI_STYLES[0];
    const district = DISTRICTS.find((d) => d.id === state.selectedDistrictId) || DISTRICTS[0];
    const activeTrend = state.trends.find((t) => t.id === state.selectedTrendId);

    const displaySubject =
      element.id === "ilceler" ? `Siirt — ${district.name}` : element.name;
    const enSubject = element.id === "ilceler" ? district.en : element.enSubject;

    const trendClauseEn = activeTrend
      ? `, subtly inspired by the current cultural theme "${activeTrend.title}"`
      : "";

    const imagePrompt = [
      `Vertical 9:16 composition of ${enSubject}${trendClauseEn}.`,
      `Visual style: ${style.enStyle}.`,
      `Lighting & mood: dramatic Tillo-inspired warm golden amber highlights contrasting with deep Anatolian twilight shadows, rich micro-detail, sharp foreground subject, balanced negative space at top for Reels hook text.`,
      `Quality: masterpiece, ultra-crisp 8k textures, physically accurate lighting, zero text watermark, no distorted anatomy.`,
    ].join(" ");

    const videoPrompt = [
      `[9:16 Vertical Reels · 5-8s · 24fps]`,
      `Camera: ${style.enCamera}.`,
      `Subject motion: ${element.motionHint}, maintaining strict architectural and texture consistency.`,
      `Atmosphere: subtle volumetric golden light rays, gentle environmental particle drift, seamless cinematic flow, no morphing artifacts, no sudden cuts.`,
    ].join(" ");

    const trendLineTr = activeTrend
      ? `\n📌 Gündem Bağlantısı: "${activeTrend.title}" trendini Siirt dokusuyla buluşturduk!`
      : "";

    const extraDistrictTags = element.id === "ilceler" ? ` ${district.hashtag}` : "";

    const igPackage = [
      `🎬 İLK 3 SANİYE KANCASI (REELS HOOK):`,
      `"${style.trHookPrefix}${element.hook}"`,
      ``,
      `📝 AÇIKLAMA:`,
      `${element.story} Bu kez "${style.trStyleLabel}" estetiğiyle tamamen yapay zeka kullanılarak yeniden tasarlandı.${trendLineTr}`,
      ``,
      `💬 YORUMA DAVET (CTA):`,
      `${element.cta}`,
      ``,
      `🏷️ HASHTAGLER:`,
      `${element.hashtags}${extraDistrictTags} #Keşfet #ReelsTürkiye #AIArtTürkiye`,
    ].join("\n");

    const comboTitle = `${displaySubject} × ${style.trStyleLabel}`;

    state.currentOutputs = {
      imagePrompt,
      videoPrompt,
      igPackage,
      comboTitle,
    };

    $("combo-summary").textContent = activeTrend
      ? `${comboTitle} · Trend: ${activeTrend.title}`
      : comboTitle;
    $("out-image-prompt").textContent = imagePrompt;
    $("out-video-prompt").textContent = videoPrompt;
    $("out-ig-package").textContent = igPackage;
  }

  // ---------- Üretim Takip Panosu (LocalStorage Kanban) ----------
  function loadBoard() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_BOARD);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          state.boardItems = parsed;
          return;
        }
      }
    } catch {
      // ignore parse errors
    }

    // İlk ziyaret için 2 gerçekçi başlangıç kartı
    state.boardItems = [
      {
        id: "seed-1",
        title: "Tillo Işık Hadisesi × Cyberpunk 2077",
        stage: "Prompt Hazır",
        note: "9:16 Reels · 6 sn Google Flow + CapCut altyazı",
        aiLabeled: true,
        createdAt: "Bugün",
      },
      {
        id: "seed-2",
        title: "Siirt Büryanı × Viral Konuşan Maskot",
        stage: "Fikir",
        note: "LivePortrait ile konuşan fıstık & büryan atışması",
        aiLabeled: false,
        createdAt: "Bugün",
      },
    ];
    saveBoard();
  }

  function saveBoard() {
    try {
      localStorage.setItem(STORAGE_KEY_BOARD, JSON.stringify(state.boardItems));
    } catch {
      showToast("Tarayıcı hafızasına kayıt yapılamadı.");
    }
    updateBoardBadges();
  }

  function updateBoardBadges() {
    const count = state.boardItems.length;
    $("board-count-desktop").textContent = String(count);
    $("board-count-mobile").textContent = `(${count})`;
  }

  function addBoardItem({ title, stage = "Prompt Hazır", note = "" }) {
    const newItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: title.trim(),
      stage,
      note: note.trim(),
      aiLabeled: false,
      createdAt: new Date().toLocaleDateString("tr-TR", {
        day: "2-digit",
        month: "short",
      }),
    };
    state.boardItems.unshift(newItem);
    saveBoard();
    renderBoard();
    showToast("Üretim panosuna eklendi!");
  }

  function renderBoard() {
    const grid = $("kanban-grid");
    grid.innerHTML = "";
    updateBoardBadges();

    const visibleStages =
      state.boardFilter === "ALL"
        ? STAGES
        : STAGES.filter((s) => s === state.boardFilter);

    visibleStages.forEach((stageName) => {
      const col = document.createElement("div");
      col.className = "kanban-col";

      const items = state.boardItems.filter((item) => item.stage === stageName);

      col.innerHTML = `
        <div class="kanban-col-head">
          <h3 class="kanban-col-title">${escapeHtml(stageName)}</h3>
          <span class="badge-count">${items.length}</span>
        </div>
      `;

      if (items.length === 0) {
        const empty = document.createElement("div");
        empty.className = "kanban-empty";
        empty.textContent = "Bu aşamada kart yok";
        col.appendChild(empty);
      } else {
        items.forEach((item) => {
          col.appendChild(createTaskCard(item));
        });
      }

      grid.appendChild(col);
    });
  }

  function createTaskCard(item) {
    const card = document.createElement("article");
    card.className = "task-card";

    const currentIdx = STAGES.indexOf(item.stage);
    const nextStage = currentIdx >= 0 && currentIdx < STAGES.length - 1 ? STAGES[currentIdx + 1] : null;

    card.innerHTML = `
      <div class="task-head">
        <div>
          <h4 class="task-title">${escapeHtml(item.title)}</h4>
          <div class="task-meta">${escapeHtml(item.note || "Not eklenmedi")} · ${escapeHtml(item.createdAt || "")}</div>
        </div>
        <button type="button" class="btn-icon-danger" title="Kartı sil" aria-label="Kartı sil">✕</button>
      </div>
      <label class="ai-label-check ${item.aiLabeled ? "checked" : ""}">
        <input type="checkbox" ${item.aiLabeled ? "checked" : ""} />
        <span>Instagram AI Etiketi Kontrolü</span>
      </label>
      <div class="task-actions">
        <select class="stage-select" aria-label="Aşama değiştir">
          ${STAGES.map(
            (st) =>
              `<option value="${escapeHtml(st)}" ${st === item.stage ? "selected" : ""}>${escapeHtml(st)}</option>`
          ).join("")}
        </select>
        ${
          nextStage
            ? `<button type="button" class="btn-advance">İlerlet →</button>`
            : `<span class="tag-pill">Tamamlandı ✓</span>`
        }
      </div>
    `;

    // Silme
    card.querySelector(".btn-icon-danger").addEventListener("click", () => {
      state.boardItems = state.boardItems.filter((x) => x.id !== item.id);
      saveBoard();
      renderBoard();
      showToast("Kart panodan silindi.");
    });

    // Instagram AI etiketi onayı
    const cb = card.querySelector('input[type="checkbox"]');
    cb.addEventListener("change", () => {
      item.aiLabeled = cb.checked;
      saveBoard();
      renderBoard();
    });

    // Dropdown aşama değişimi
    const sel = card.querySelector(".stage-select");
    sel.addEventListener("change", () => {
      item.stage = sel.value;
      saveBoard();
      renderBoard();
      showToast(`Aşama güncellendi: ${item.stage}`);
    });

    // Tek tıkla ilerlet
    const advBtn = card.querySelector(".btn-advance");
    if (advBtn && nextStage) {
      advBtn.addEventListener("click", () => {
        item.stage = nextStage;
        saveBoard();
        renderBoard();
        showToast(`Taşındı: ${nextStage}`);
      });
    }

    return card;
  }

  // ---------- ComfyUI RTX 5060 Ti Kontrol Listesi ----------
  function loadChecklist() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_CHECKLIST);
      if (raw) state.checklistState = JSON.parse(raw) || {};
    } catch {
      state.checklistState = {};
    }
    renderChecklist();
  }

  function renderChecklist() {
    const wrap = $("comfy-checklist");
    wrap.innerHTML = "";
    COMFY_CHECKLIST_ITEMS.forEach((item) => {
      const checked = Boolean(state.checklistState[item.id]);
      const label = document.createElement("label");
      label.className = "check-item" + (checked ? " done" : "");
      label.innerHTML = `
        <input type="checkbox" ${checked ? "checked" : ""} />
        <span>${escapeHtml(item.text)}</span>
      `;
      const input = label.querySelector("input");
      input.addEventListener("change", () => {
        state.checklistState[item.id] = input.checked;
        try {
          localStorage.setItem(STORAGE_KEY_CHECKLIST, JSON.stringify(state.checklistState));
        } catch {
          // ignore
        }
        renderChecklist();
      });
      wrap.appendChild(label);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  // ---------- Olay Dinleyicileri ----------
  function bindEvents() {
    // Görünüm sekmeleri (masaüstü + mobil)
    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Trend yenile & temizle
    $("btn-refresh-trends").addEventListener("click", () => loadTrends(true));
    $("btn-clear-trend").addEventListener("click", () => {
      state.selectedTrendId = null;
      renderTrends();
      updatePromptOutputs();
    });

    // Tek tek kopyala butonları
    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = $(btn.dataset.copyTarget);
        if (target) copyText(target.textContent, btn);
      });
    });

    // Tümünü kopyala
    $("btn-copy-all").addEventListener("click", (e) => {
      const { comboTitle, imagePrompt, videoPrompt, igPackage } = state.currentOutputs;
      const fullText = [
        `=== ${comboTitle} ===`,
        ``,
        `[GÖRSEL PROMPTU]`,
        imagePrompt,
        ``,
        `[VIDEO HAREKET PROMPTU]`,
        videoPrompt,
        ``,
        `[INSTAGRAM PAKETİ]`,
        igPackage,
      ].join("\n");
      copyText(fullText, e.currentTarget);
    });

    // Panoya ekle
    $("btn-save-to-board").addEventListener("click", () => {
      const activeTrend = state.trends.find((t) => t.id === state.selectedTrendId);
      addBoardItem({
        title: state.currentOutputs.comboTitle,
        stage: "Prompt Hazır",
        note: activeTrend ? `Trend: ${activeTrend.title}` : "Stüdyodan üretildi · 9:16 Reels",
      });
    });

    // Hızlı fikir ekleme formu
    const quickForm = $("quick-add-form");
    $("btn-open-quick-add").addEventListener("click", () => {
      quickForm.hidden = !quickForm.hidden;
      if (!quickForm.hidden) $("quick-title").focus();
    });
    $("btn-cancel-quick-add").addEventListener("click", () => {
      quickForm.hidden = true;
      quickForm.reset();
    });
    quickForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = $("quick-title").value.trim();
      if (!title) return;
      addBoardItem({
        title,
        stage: $("quick-stage").value,
        note: $("quick-note").value.trim(),
      });
      quickForm.reset();
      quickForm.hidden = true;
    });

    // Mobil aşama filtreleri
    document.querySelectorAll("#stage-filter-bar .filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.boardFilter = chip.dataset.stage;
        document.querySelectorAll("#stage-filter-bar .filter-chip").forEach((c) => {
          c.classList.toggle("active", c === chip);
        });
        renderBoard();
      });
    });
  }

  // ---------- Başlat ----------
  function init() {
    loadBoard();
    loadChecklist();
    renderSelectors();
    updatePromptOutputs();
    renderBoard();
    bindEvents();
    loadTrends(false);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
