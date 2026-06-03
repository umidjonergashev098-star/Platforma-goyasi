import { useState } from "react";

const COLORS = {
  bg: "#0D0D1A",
  surface: "#13132A",
  card: "#1A1A35",
  cardHover: "#20203F",
  gold: "#C9A84C",
  goldLight: "#E2C06A",
  goldDim: "#7A6030",
  gray: "#6B6B9A",
  grayLight: "#9999C0",
  white: "#F0F0FF",
  whiteDim: "#A0A0C0",
  danger: "#E05555",
  success: "#50C878",
  border: "#2A2A4A",
};

const screens = [
  {
    id: "splash",
    label: "Splash",
    category: "Kirish",
    icon: "✦",
    desc: "Ilova ochilganda birinchi ko'rinadigan ekran",
    elements: [
      { type: "logo", label: "ONEPASS NASIB", sub: "Premium Logo — markazda, Tilla rang, 3D effekt" },
      { type: "tagline", label: "Tejang. Yuring. O'rganing.", sub: "Tagline — pastroqda, kichik, kulrang" },
      { type: "loader", label: "Yuklanish animatsiyasi", sub: "Tilla rang progress ring, 2-3 soniya" },
    ],
    notes: "Fon: to'q qora gradient (#0D0D1A → #1A1A35). Animatsiya: logo pastdan yuqoriga chiqadi, fade-in. Vaqt: 2.5 soniya.",
    flow: "→ Login / Register ekrani"
  },
  {
    id: "onboarding",
    label: "Onboarding",
    category: "Kirish",
    icon: "◈",
    desc: "Ilova imkoniyatlarini tanishtiruvchi 4 ta slayd",
    elements: [
      { type: "slide", label: "Slayd 1 — QR bilan tejang", sub: "Rasm + qisqa matn + progress dots" },
      { type: "slide", label: "Slayd 2 — Statistikangizni ko'ring", sub: "Animated chart preview" },
      { type: "slide", label: "Slayd 3 — AI tavsiyalar", sub: "Illyustratsiya + matn" },
      { type: "slide", label: "Slayd 4 — Boshlash", sub: "CTA tugma — \"Ro'yxatdan o'tish\"" },
      { type: "skip", label: "O'tkazib yuborish (Skip)", sub: "Yuqori o'ng, kichik link" },
    ],
    notes: "Swipe gesture qo'llab-quvvatlash. Progress dots pastda. Slaydlar Glassmorphism karta ichida.",
    flow: "→ Register ekrani"
  },
  {
    id: "register",
    label: "Ro'yxatdan o'tish",
    category: "Kirish",
    icon: "⊕",
    desc: "Telefon raqami va OTP orqali ro'yxatdan o'tish",
    elements: [
      { type: "logo", label: "Mini Logo yuqorida", sub: "Kichik, markazda" },
      { type: "input", label: "Telefon raqami maydoni", sub: "+998 __ ___ __ __ formatida, avtomatik +998" },
      { type: "button", label: "SMS yuborish tugmasi", sub: "Tilla rang, to'liq kenglik, rounded-xl" },
      { type: "divider", label: "Shartlar matni", sub: "\"Davom etish orqali siz shartlarimizga rozisiz\"" },
    ],
    notes: "Klaviatura chiqishida ekran yuqoriga siljiydi. Telefon raqam avtomatik formatlash. Tugma: faol/nofaol holat.",
    flow: "→ OTP ekrani"
  },
  {
    id: "otp",
    label: "OTP Tasdiqlash",
    category: "Kirish",
    icon: "⬡",
    desc: "SMS orqali kelgan 6 raqamli kodni kiritish",
    elements: [
      { type: "title", label: "+998 90 123 45 67 ga SMS yuborildi", sub: "Telefon raqam ko'rsatiladi, o'zgartirish linki" },
      { type: "otp", label: "6 ta alohida input katakcha", sub: "Har biri kvadrat, katta, avtomatik o'tish" },
      { type: "timer", label: "Qayta yuborish hisoblagichi", sub: "00:59 → 00:00 ga tushgach faol bo'ladi" },
      { type: "resend", label: "Qayta yuborish tugmasi", sub: "Timer tugagach faol, kulrang → tilla" },
    ],
    notes: "OTP kiritilishi bilan avtomatik yuboriladi (tugma bosish shart emas). Noto'g'ri kod: qizil rangda xatitla.",
    flow: "→ Home Screen"
  },
  {
    id: "home",
    label: "Asosiy Ekran",
    category: "Asosiy",
    icon: "⌂",
    desc: "Foydalanuvchi ko'radigan bosh ekran — barcha bloklar",
    elements: [
      { type: "topbar", label: "Top Bar", sub: "🔍 Qidiruv | 📍 Farg'ona | 🔔 Bildirishnomalar" },
      { type: "stories", label: "Bizneslar Storisi", sub: "Gorizontal aylanadigan doira avatarlar, Tilla border" },
      { type: "banner", label: "Reklama Banner Carousel", sub: "Auto-play, swipe, rounded-2xl, indikator dots" },
      { type: "stats", label: "Tejash Statistikasi Kartasi", sub: "Bu oy: 245,000 so'm tejadingiz. Mini chart." },
      { type: "counter", label: "Foydalanish Hisoblagichi", sub: "Bu oy 12 marta chegirmadan foydalandingiz" },
      { type: "favorites", label: "Yoqtirgan Joylarim", sub: "Horizontal scroll, mini karta, 5 joy" },
      { type: "ai", label: "AI Tavsiyalar", sub: "\"Siz uchun\" — Netflix uslubida horizontal scroll" },
    ],
    notes: "Scroll: vertikal. Har bir blok Glassmorphism karta ichida. Fon: qora gradient. Bottom nav har doim ko'rinadi.",
    flow: "↔ Barcha 7 ta tab"
  },
  {
    id: "categories",
    label: "Kategoriyalar",
    category: "Asosiy",
    icon: "⊞",
    desc: "Barcha biznes kategoriyalari ro'yxati",
    elements: [
      { type: "search", label: "Kategoriya qidirish", sub: "Yuqorida search input" },
      { type: "grid", label: "Kategoriya grid (2 ustun)", sub: "Ikonka + nom + bizneslar soni. Uzum Market uslubi" },
      { type: "item", label: "Har bir kategoriya kartasi", sub: "Emoji ikonka, nom, \"24 ta biznes\", Tilla chegara" },
    ],
    notes: "Kategoriyaga bosilganda → o'sha kategoriya bizneslar ro'yxati ochiladi. Eng ko'p ishlatiladigan kategoriyalar yuqorida.",
    flow: "→ Biznes ro'yxati ekrani"
  },
  {
    id: "businesslist",
    label: "Biznes Ro'yxati",
    category: "Asosiy",
    icon: "≡",
    desc: "Tanlangan kategoriya bo'yicha bizneslar",
    elements: [
      { type: "filter", label: "Filter va Sort", sub: "Reyting, Masofa, Kategoriya filtrlari — chip uslubida" },
      { type: "card", label: "Biznes Kartasi", sub: "Rasm | Nom | Reyting ⭐ | Masofa | Chegirma %" },
      { type: "map", label: "Xarita ko'rinishi tugmasi", sub: "Ro'yxat / Xarita almashtirish toggle" },
    ],
    notes: "Cheksiz scroll (infinite scroll). Har bir karta bosilganda biznes profil ekrani ochiladi. Reyting yulduzlar bilan.",
    flow: "→ Biznes Profil ekrani"
  },
  {
    id: "businessprofile",
    label: "Biznes Profil",
    category: "Asosiy",
    icon: "◉",
    desc: "Biznes haqida to'liq ma'lumot ekrani",
    elements: [
      { type: "gallery", label: "Rasm galereyasi", sub: "Full-width, swipeable, pastda dots" },
      { type: "header", label: "Nom + Reyting + Kategoriya", sub: "Yoqtirish ♡ tugmasi o'ng tomonda" },
      { type: "actions", label: "Harakat tugmalari qatori", sub: "📱 Qo'ng'iroq | 📍 Yo'l | 🚕 Taxi | 📤 Ulashish" },
      { type: "hours", label: "Ish vaqti", sub: "Bugungi vaqt ko'rinadi, barchasi accordion" },
      { type: "address", label: "Manzil + Mini xarita", sub: "Yandex/Google Maps tugmalari" },
      { type: "stories", label: "Foydalanuvchi Storislari", sub: "Horizontal scroll, real foydalanuvchi baholari" },
      { type: "similar", label: "O'xshash Bizneslar", sub: "Horizontal scroll, 5-6 ta karta" },
      { type: "qr", label: "QR Olish Tugmasi", sub: "YIRIK, Tilla, pastda sticky, animatsiyali" },
    ],
    notes: "Sticky bottom bar: QR olish tugmasi + chegirma foizi. Scroll'da header qisqaradi (collapsible).",
    flow: "→ QR Ekrani"
  },
  {
    id: "qr",
    label: "QR Kod Ekrani",
    category: "QR",
    icon: "⬛",
    desc: "Dinamik, bir martalik QR kod yaratish va ko'rsatish",
    elements: [
      { type: "location", label: "Lokatsiya tasdiqlash", sub: "\"Siz hozir [Biznes nomi] da ekansiz ✓\"" },
      { type: "payment", label: "To'lov turi tanlash", sub: "💵 Naqd pul  |  💳 Plastik karta — katta toggle" },
      { type: "qrcode", label: "QR Kod Bloki", sub: "Katta, markazda, Tilla border, animatsiyali chiqish" },
      { type: "timer", label: "Vaqt hisoblagichi", sub: "⏱ 00:59 — qizil rangga o'tadi, tugagach yangilanadi" },
      { type: "warning", label: "Ogohlantirish matni", sub: "\"Bu QR faqat bir marta ishlaydi\"" },
      { type: "refresh", label: "Yangilash tugmasi", sub: "Tugagach avtomatik yangi QR chiqadi" },
    ],
    notes: "MUHIM: Boshqa joyda (geo-lock emas) bo'lsa QR chiqmaydi — xato xabar ko'rsatiladi. Screenshot qilinganda QR blur bo'ladi.",
    flow: "→ Tasdiqlash ekrani yoki Home"
  },
  {
    id: "savings",
    label: "Tejash Statistikasi",
    category: "Statistika",
    icon: "◈",
    desc: "Batafsil tejash hisoboti va diagrammalar",
    elements: [
      { type: "total", label: "Umumiy tejam kartasi", sub: "\"Bu obunada: 1,245,000 so'm tejadingiz\" — Yirik" },
      { type: "chart", label: "Oylik tejam grafigi", sub: "Bar chart — naqd (tilla) va karta (ko'k) alohida rang" },
      { type: "tabs", label: "Davr tablar", sub: "Joriy obuna | Bu oy | Bu yil | Barcha vaqt" },
      { type: "compare", label: "Obunalar taqqoslash", sub: "Oldingi vs joriy obuna — ustunli diagramma" },
      { type: "list", label: "Tranzaksiyalar ro'yxati", sub: "Sana | Joy | Miqdor | Naqd/Karta belgisi" },
    ],
    notes: "Diagrammalar interaktiv — bosish bilan batafsil ma'lumot chiqadi. Eksport: PDF/Screenshot tugmasi.",
    flow: "← Home (back)"
  },
  {
    id: "subscription",
    label: "Obuna Tariflar",
    category: "Profil",
    icon: "◆",
    desc: "4 xil obuna tariflari va xarid qilish",
    elements: [
      { type: "current", label: "Joriy tarif kartasi", sub: "Hozirgi obuna, tugash sanasi, progress bar" },
      { type: "plans", label: "4 ta tarif kartasi", sub: "Standart | Premium | VIP | Exclusive — vertikal" },
      { type: "plancard", label: "Har bir tarif kartasi tuzilishi", sub: "Nom | Narx | Imkoniyatlar ro'yxati | Tanlash tugmasi" },
      { type: "highlight", label: "\"Eng mashhur\" belgisi", sub: "Premium tarifda Tilla badge" },
      { type: "payment", label: "To'lov tugmasi", sub: "Payme / Click / Uzum Pay ikonkalari" },
    ],
    notes: "VIP va Exclusive tariflari alohida Tilla gradient bilan ajratib ko'rsatiladi. Narxlar oylik va yillik toggle.",
    flow: "→ To'lov ekrani"
  },
  {
    id: "profile",
    label: "Shaxsiy Kabinet",
    category: "Profil",
    icon: "◎",
    desc: "Foydalanuvchi profili va sozlamalar",
    elements: [
      { type: "avatar", label: "Profil rasmi + Ism", sub: "Katta avatar, Tilla border, tahrirlash belgisi" },
      { type: "obuna", label: "Obuna holati kartasi", sub: "Joriy tarif | Tugash sanasi | Yangilash tugmasi" },
      { type: "menu", label: "Menyu bo'limlari", sub: "Sozlamalar | Kartalar | Statistika | Yordam | Chiqish" },
      { type: "settings", label: "Sozlamalar bo'limi", sub: "Parol | Tel raqam | Email | MyGov | Bildirishnomalar | Til" },
      { type: "legal", label: "Yuridik bo'lim", sub: "Maxfiylik | Shartlar | Versiya | Kompaniya nomi" },
    ],
    notes: "Profil rasmi faqat kamera orqali — galereya taqiqlangan. Real yuz AI tekshiruvi. Pastda: OOO ONEPASS NASIB.",
    flow: "↔ Sozlamalar ekranlar"
  },
  {
    id: "notifications",
    label: "Bildirishnomalar",
    category: "Asosiy",
    icon: "🔔",
    desc: "Barcha bildirishnomalar ro'yxati",
    elements: [
      { type: "filter", label: "Filter tablar", sub: "Barchasi | O'qilmagan | Aksiyalar | Tizim" },
      { type: "item", label: "Har bir bildirishnoma", sub: "Rasm | Sarlavha | Qisqa matn | Sana — Payme uslubi" },
      { type: "unread", label: "O'qilmagan belgisi", sub: "Tilla nuqta chapda" },
      { type: "empty", label: "Bo'sh holat", sub: "\"Hozircha bildirishnomalar yo'q\" — illyustratsiya" },
    ],
    notes: "O'qilmagan bildirishnomalar hisoblagichi — tab iconkasida. Bosish bilan tegishli ekranga yo'naltirish.",
    flow: "→ Tegishli ekran"
  },
];

const categories = [...new Set(screens.map(s => s.category))];

const typeIcons = {
  topbar: "▣", stories: "◯", banner: "▬", stats: "▦", counter: "◎",
  favorites: "♡", ai: "✦", logo: "◈", tagline: "—", loader: "⟳",
  slide: "▷", skip: "↗", input: "▭", button: "▮", divider: "─",
  title: "T", otp: "□", timer: "⏱", resend: "↺", search: "⌕",
  grid: "⊞", item: "◉", filter: "⊟", card: "▣", map: "◈",
  gallery: "◫", header: "H", actions: "⚡", hours: "⏰", address: "📍",
  similar: "≈", qr: "⬛", location: "◎", payment: "💳", qrcode: "▣",
  warning: "⚠", refresh: "↺", total: "◆", chart: "▦", tabs: "⊟",
  compare: "≈", list: "≡", current: "●", plans: "◈", plancard: "▣",
  highlight: "★", avatar: "◎", obuna: "◆", menu: "≡", settings: "⚙",
  legal: "📄", empty: "○"
};

const typeColors = {
  button: "#C9A84C", input: "#3A3A6A", logo: "#C9A84C", qr: "#C9A84C",
  qrcode: "#C9A84C", stats: "#50C878", chart: "#50C878", total: "#50C878",
  timer: "#E05555", warning: "#E05555", payment: "#6B8FE0",
  stories: "#9B7FD4", banner: "#6BA8D4", ai: "#D47FAB",
};

export default function App() {
  const [activeScreen, setActiveScreen] = useState("home");
  const [activeCategory, setActiveCategory] = useState("Asosiy");
  const [expandedElement, setExpandedElement] = useState(null);

  const screen = screens.find(s => s.id === activeScreen);
  const filteredScreens = activeCategory === "Barchasi"
    ? screens
    : screens.filter(s => s.category === activeCategory);

  return (
    <div style={{
      minHeight: "100vh",
      background: COLORS.bg,
      color: COLORS.white,
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Header */}
      <div style={{
        padding: "20px 24px 16px",
        borderBottom: `1px solid ${COLORS.border}`,
        background: `linear-gradient(180deg, ${COLORS.surface} 0%, ${COLORS.bg} 100%)`,
        display: "flex",
        alignItems: "center",
        gap: 16,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: `linear-gradient(135deg, ${COLORS.gold}, #8B6020)`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, fontWeight: 900, color: "#000",
            boxShadow: `0 4px 16px ${COLORS.goldDim}88`,
          }}>N</div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.white, letterSpacing: 1 }}>ONEPASS NASIB</div>
            <div style={{ fontSize: 11, color: COLORS.gold, letterSpacing: 2 }}>UI/UX EKRAN SPESIFIKATSIYASI</div>
          </div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          <div style={{
            padding: "4px 12px", borderRadius: 20,
            border: `1px solid ${COLORS.goldDim}`,
            fontSize: 11, color: COLORS.gold,
          }}>v1.0</div>
          <div style={{
            padding: "4px 12px", borderRadius: 20,
            background: COLORS.goldDim + "44",
            fontSize: 11, color: COLORS.grayLight,
          }}>{screens.length} ta ekran</div>
        </div>
      </div>

      <div style={{ display: "flex", flex: 1, overflow: "hidden", height: "calc(100vh - 73px)" }}>

        {/* Left Sidebar — Screen List */}
        <div style={{
          width: 240, background: COLORS.surface, borderRight: `1px solid ${COLORS.border}`,
          overflowY: "auto", flexShrink: 0,
        }}>
          {/* Category Filter */}
          <div style={{ padding: "12px 12px 8px" }}>
            {["Barchasi", ...categories].map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                display: "block", width: "100%", textAlign: "left",
                padding: "7px 12px", borderRadius: 8, marginBottom: 3,
                background: activeCategory === cat ? COLORS.goldDim + "55" : "transparent",
                border: activeCategory === cat ? `1px solid ${COLORS.goldDim}` : "1px solid transparent",
                color: activeCategory === cat ? COLORS.gold : COLORS.grayLight,
                fontSize: 12, fontWeight: activeCategory === cat ? 700 : 400,
                cursor: "pointer", letterSpacing: 0.5,
                transition: "all 0.15s",
              }}>{cat}</button>
            ))}
          </div>

          <div style={{ height: 1, background: COLORS.border, margin: "0 12px 8px" }} />

          {/* Screen List */}
          {filteredScreens.map(s => (
            <button key={s.id} onClick={() => { setActiveScreen(s.id); setExpandedElement(null); }} style={{
              display: "flex", alignItems: "center", gap: 10,
              width: "100%", textAlign: "left", padding: "10px 14px",
              background: activeScreen === s.id ? COLORS.goldDim + "33" : "transparent",
              borderLeft: activeScreen === s.id ? `3px solid ${COLORS.gold}` : "3px solid transparent",
              border: "none", color: activeScreen === s.id ? COLORS.goldLight : COLORS.whiteDim,
              fontSize: 13, fontWeight: activeScreen === s.id ? 600 : 400,
              cursor: "pointer", transition: "all 0.15s",
            }}>
              <span style={{ fontSize: 16, opacity: 0.8 }}>{s.icon}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div style={{ flex: 1, overflowY: "auto", padding: "24px" }}>
          {screen && (
            <div>
              {/* Screen Header */}
              <div style={{
                background: `linear-gradient(135deg, ${COLORS.card}, ${COLORS.surface})`,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 16, padding: "20px 24px", marginBottom: 20,
                position: "relative", overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute", right: -20, top: -20,
                  width: 120, height: 120, borderRadius: "50%",
                  background: COLORS.goldDim + "22", 
                }} />
                <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 14,
                    border: `2px solid ${COLORS.gold}`,
                    background: COLORS.goldDim + "33",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 24, flexShrink: 0,
                  }}>{screen.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                      <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: COLORS.white }}>{screen.label}</h2>
                      <span style={{
                        padding: "2px 10px", borderRadius: 12,
                        background: COLORS.goldDim + "44", border: `1px solid ${COLORS.goldDim}`,
                        fontSize: 11, color: COLORS.gold, fontWeight: 600,
                      }}>{screen.category}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: 14, color: COLORS.grayLight }}>{screen.desc}</p>
                  </div>
                  <div style={{
                    display: "flex", alignItems: "center", gap: 6,
                    padding: "6px 14px", borderRadius: 20,
                    background: COLORS.card, border: `1px solid ${COLORS.border}`,
                    fontSize: 12, color: COLORS.grayLight,
                  }}>
                    <span style={{ color: COLORS.gold }}>→</span> {screen.flow}
                  </div>
                </div>
              </div>

              {/* Two Column: Phone Mockup + Details */}
              <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 20 }}>
                {/* Phone Mockup */}
                <div>
                  <div style={{
                    background: "#0A0A18",
                    border: `2px solid ${COLORS.border}`,
                    borderRadius: 32, padding: "12px 8px",
                    boxShadow: `0 20px 60px #00000088, 0 0 0 1px ${COLORS.border}`,
                    position: "relative",
                  }}>
                    {/* Status bar */}
                    <div style={{
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      padding: "0 8px 6px", fontSize: 9, color: COLORS.grayLight,
                    }}>
                      <span>9:41</span>
                      <div style={{ display: "flex", gap: 4 }}>
                        <span>▪▪▪</span><span>WiFi</span><span>🔋</span>
                      </div>
                    </div>
                    {/* Notch */}
                    <div style={{
                      width: 60, height: 16, background: "#0A0A18",
                      borderRadius: 10, margin: "-6px auto 4px",
                      border: `1px solid ${COLORS.border}`,
                    }} />
                    {/* Screen Preview */}
                    <div style={{
                      background: COLORS.bg,
                      borderRadius: 20, padding: 10, minHeight: 320,
                      overflow: "hidden",
                    }}>
                      <MockupContent screen={screen} />
                    </div>
                    {/* Home Indicator */}
                    <div style={{
                      width: 60, height: 4, background: COLORS.gray,
                      borderRadius: 4, margin: "8px auto 0",
                    }} />
                  </div>
                  {/* Screen Label */}
                  <div style={{ textAlign: "center", marginTop: 10, fontSize: 12, color: COLORS.grayLight }}>
                    {screen.label}
                  </div>
                </div>

                {/* Elements & Notes */}
                <div>
                  {/* Elements */}
                  <h3 style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 700, color: COLORS.gold, letterSpacing: 1, textTransform: "uppercase" }}>
                    Ekran Elementlari — {screen.elements.length} ta
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
                    {screen.elements.map((el, i) => (
                      <div key={i} onClick={() => setExpandedElement(expandedElement === i ? null : i)}
                        style={{
                          background: expandedElement === i ? COLORS.cardHover : COLORS.card,
                          border: `1px solid ${expandedElement === i ? COLORS.goldDim : COLORS.border}`,
                          borderRadius: 12, padding: "12px 14px",
                          cursor: "pointer", transition: "all 0.15s",
                          display: "flex", alignItems: "flex-start", gap: 12,
                        }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                          background: (typeColors[el.type] || COLORS.gray) + "22",
                          border: `1px solid ${(typeColors[el.type] || COLORS.border)}44`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 14, color: typeColors[el.type] || COLORS.grayLight,
                        }}>{typeIcons[el.type] || "▪"}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.white, marginBottom: 3 }}>{el.label}</div>
                          <div style={{ fontSize: 12, color: COLORS.grayLight }}>{el.sub}</div>
                        </div>
                        <div style={{ fontSize: 14, color: COLORS.gray, transition: "transform 0.15s", transform: expandedElement === i ? "rotate(90deg)" : "none" }}>›</div>
                      </div>
                    ))}
                  </div>

                  {/* Design Notes */}
                  <h3 style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 700, color: COLORS.gold, letterSpacing: 1, textTransform: "uppercase" }}>
                    Dizayn Qaydlari
                  </h3>
                  <div style={{
                    background: COLORS.card, border: `1px solid ${COLORS.goldDim}66`,
                    borderRadius: 12, padding: "14px 16px",
                    borderLeft: `3px solid ${COLORS.gold}`,
                  }}>
                    <p style={{ margin: 0, fontSize: 13, color: COLORS.grayLight, lineHeight: 1.7 }}>{screen.notes}</p>
                  </div>
                </div>
              </div>

              {/* Navigation flow hint */}
              <div style={{
                marginTop: 20, padding: "12px 16px",
                background: COLORS.card, borderRadius: 12,
                border: `1px solid ${COLORS.border}`,
                display: "flex", alignItems: "center", gap: 10,
                fontSize: 13, color: COLORS.grayLight,
              }}>
                <span style={{ color: COLORS.gold, fontWeight: 700 }}>Navigatsiya oqimi:</span>
                <span style={{ color: COLORS.gold }}>◉</span>
                <span style={{ fontWeight: 600, color: COLORS.white }}>{screen.label}</span>
                <span style={{ color: COLORS.gold }}>{screen.flow}</span>
              </div>
            </div>
          )}
        </div>

        {/* Right: Design System Panel */}
        <div style={{
          width: 200, background: COLORS.surface, borderLeft: `1px solid ${COLORS.border}`,
          overflowY: "auto", padding: "16px 14px", flexShrink: 0,
        }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.gold, letterSpacing: 2, marginBottom: 14, textTransform: "uppercase" }}>Dizayn Tizimi</div>

          {/* Colors */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: COLORS.gray, marginBottom: 8, letterSpacing: 1 }}>RANGLAR</div>
            {[
              { name: "Qora (Fon)", color: "#0D0D1A" },
              { name: "Surface", color: "#13132A" },
              { name: "Karta", color: "#1A1A35" },
              { name: "Tilla", color: "#C9A84C" },
              { name: "Kulrang", color: "#6B6B9A" },
              { name: "Muvaffaqiyat", color: "#50C878" },
              { name: "Xato", color: "#E05555" },
            ].map(c => (
              <div key={c.color} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <div style={{ width: 20, height: 20, borderRadius: 6, background: c.color, border: `1px solid ${COLORS.border}` }} />
                <div>
                  <div style={{ fontSize: 11, color: COLORS.white }}>{c.name}</div>
                  <div style={{ fontSize: 10, color: COLORS.gray }}>{c.color}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ height: 1, background: COLORS.border, marginBottom: 14 }} />

          {/* Typography */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: COLORS.gray, marginBottom: 8, letterSpacing: 1 }}>TIPOGRAFIYA</div>
            {[
              { label: "Display", size: "28px Bold", color: COLORS.white },
              { label: "H1", size: "22px SemiBold", color: COLORS.white },
              { label: "H2", size: "18px SemiBold", color: COLORS.white },
              { label: "Body", size: "14px Regular", color: COLORS.grayLight },
              { label: "Caption", size: "12px Regular", color: COLORS.gray },
              { label: "Gold Label", size: "11px Bold", color: COLORS.gold },
            ].map(t => (
              <div key={t.label} style={{ marginBottom: 8 }}>
                <div style={{ fontSize: 10, color: COLORS.gray }}>{t.label}</div>
                <div style={{ fontSize: 12, color: t.color, fontWeight: t.label.includes("Bold") || t.label.includes("Semi") ? 700 : 400 }}>{t.size}</div>
              </div>
            ))}
          </div>

          <div style={{ height: 1, background: COLORS.border, marginBottom: 14 }} />

          {/* Spacing & Radius */}
          <div>
            <div style={{ fontSize: 11, color: COLORS.gray, marginBottom: 8, letterSpacing: 1 }}>RADIUS</div>
            {[["Kichik", "8px"], ["O'rta", "12px"], ["Katta", "16px"], ["Oval", "24px"], ["Doira", "50%"]].map(([l, v]) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontSize: 11, color: COLORS.grayLight }}>{l}</span>
                <span style={{ fontSize: 11, color: COLORS.gold }}>{v}</span>
              </div>
            ))}
          </div>

          <div style={{ height: 1, background: COLORS.border, margin: "14px 0" }} />

          {/* Summary */}
          <div>
            <div style={{ fontSize: 11, color: COLORS.gray, marginBottom: 8, letterSpacing: 1 }}>STATISTIKA</div>
            {[
              ["Ekranlar", screens.length],
              ["Kategoriyalar", categories.length],
              ["Umumiy element", screens.reduce((a, s) => a + s.elements.length, 0)],
            ].map(([l, v]) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 11, color: COLORS.grayLight }}>{l}</span>
                <span style={{ fontSize: 12, color: COLORS.gold, fontWeight: 700 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MockupContent({ screen }) {
  const previewMap = {
    splash: <SplashPreview />,
    register: <RegisterPreview />,
    otp: <OTPPreview />,
    home: <HomePreview />,
    businessprofile: <BusinessProfilePreview />,
    qr: <QRPreview />,
    subscription: <SubscriptionPreview />,
    categories: <CategoriesPreview />,
    savings: <SavingsPreview />,
    profile: <ProfilePreview />,
    notifications: <NotificationsPreview />,
    onboarding: <OnboardingPreview />,
    businesslist: <BusinessListPreview />,
  };
  return previewMap[screen.id] || <DefaultPreview screen={screen} />;
}

function SplashPreview() {
  return (
    <div style={{ textAlign: "center", paddingTop: 60 }}>
      <div style={{
        width: 64, height: 64, borderRadius: 18,
        background: "linear-gradient(135deg, #C9A84C, #8B6020)",
        margin: "0 auto 12px",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 28, fontWeight: 900, color: "#000",
        boxShadow: "0 8px 24px #C9A84C44",
      }}>N</div>
      <div style={{ fontSize: 13, fontWeight: 800, color: "#C9A84C", letterSpacing: 1 }}>ONEPASS NASIB</div>
      <div style={{ fontSize: 9, color: "#6B6B9A", marginTop: 4 }}>Tejang. Yuring. O'rganing.</div>
      <div style={{ marginTop: 40 }}>
        <div style={{
          width: 40, height: 40, borderRadius: "50%",
          border: "2px solid #C9A84C44", borderTopColor: "#C9A84C",
          margin: "0 auto", animation: "spin 1s linear infinite",
        }} />
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function RegisterPreview() {
  return (
    <div style={{ padding: "8px 6px" }}>
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: "#C9A84C" }}>ONEPASS</div>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#F0F0FF", marginTop: 8 }}>Kirish</div>
        <div style={{ fontSize: 9, color: "#6B6B9A" }}>Telefon raqamingizni kiriting</div>
      </div>
      <div style={{ background: "#1A1A35", borderRadius: 10, padding: "10px 10px", marginBottom: 10, border: "1px solid #2A2A4A" }}>
        <div style={{ fontSize: 9, color: "#6B6B9A", marginBottom: 4 }}>Telefon raqam</div>
        <div style={{ fontSize: 12, color: "#F0F0FF" }}>+998 __ ___ __ __</div>
      </div>
      <div style={{ background: "linear-gradient(135deg, #C9A84C, #8B6020)", borderRadius: 10, padding: "10px", textAlign: "center" }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#000" }}>SMS Yuborish</div>
      </div>
      <div style={{ textAlign: "center", marginTop: 10, fontSize: 8, color: "#4A4A6A" }}>
        Davom etish orqali siz shartlarimizga rozisiz
      </div>
    </div>
  );
}

function OTPPreview() {
  return (
    <div style={{ padding: "8px 6px" }}>
      <div style={{ textAlign: "center", marginBottom: 14 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#F0F0FF" }}>Tasdiqlash</div>
        <div style={{ fontSize: 9, color: "#6B6B9A", marginTop: 4 }}>+998 90 123 45 67 ga SMS yuborildi</div>
      </div>
      <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 14 }}>
        {[1,2,"",3,"",""].map((v, i) => (
          <div key={i} style={{
            width: 28, height: 32, borderRadius: 8,
            background: v ? "#1A1A35" : "#13132A",
            border: `1px solid ${v ? "#C9A84C" : "#2A2A4A"}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 14, fontWeight: 700, color: "#C9A84C",
          }}>{v || ""}</div>
        ))}
      </div>
      <div style={{ textAlign: "center", fontSize: 9, color: "#6B6B9A" }}>
        Qayta yuborish: <span style={{ color: "#E05555" }}>00:47</span>
      </div>
    </div>
  );
}

function HomePreview() {
  return (
    <div style={{ padding: "4px" }}>
      {/* Topbar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <div style={{ fontSize: 8, background: "#1A1A35", padding: "3px 7px", borderRadius: 8, color: "#9999C0" }}>⌕ Qidirish</div>
        <div style={{ fontSize: 8, color: "#C9A84C" }}>📍 Farg'ona</div>
        <div style={{ fontSize: 12 }}>🔔</div>
      </div>
      {/* Stories */}
      <div style={{ display: "flex", gap: 6, marginBottom: 8, overflowX: "hidden" }}>
        {["🍕","☕","💇","🏋","👗"].map((e, i) => (
          <div key={i} style={{
            width: 30, height: 30, borderRadius: "50%", background: "#1A1A35",
            border: `2px solid ${i === 0 ? "#C9A84C" : "#2A2A4A"}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, flexShrink: 0,
          }}>{e}</div>
        ))}
      </div>
      {/* Banner */}
      <div style={{
        background: "linear-gradient(135deg, #1A1A35, #2A2050)",
        borderRadius: 10, padding: "8px 10px", marginBottom: 8,
        border: "1px solid #2A2A4A",
      }}>
        <div style={{ fontSize: 8, color: "#C9A84C", fontWeight: 700 }}>🎁 Maxsus taklif</div>
        <div style={{ fontSize: 9, color: "#F0F0FF", marginTop: 2 }}>Bu hafta 20% ko'proq tejang!</div>
      </div>
      {/* Savings */}
      <div style={{
        background: "#0D2818", borderRadius: 10, padding: "8px 10px", marginBottom: 8,
        border: "1px solid #1A4A2A",
      }}>
        <div style={{ fontSize: 8, color: "#50C878" }}>Bu oy tejadingiz</div>
        <div style={{ fontSize: 13, fontWeight: 800, color: "#50C878" }}>245,000 so'm</div>
      </div>
      {/* Bottom Nav */}
      <div style={{
        display: "flex", justifyContent: "space-around",
        background: "#13132A", borderRadius: 10, padding: "6px 4px",
        border: "1px solid #2A2A4A", marginTop: 6,
      }}>
        {["⌂","⊞","★","⬛","💳","◎","👤"].map((icon, i) => (
          <div key={i} style={{
            fontSize: 12, color: i === 0 ? "#C9A84C" : "#6B6B9A"
          }}>{icon}</div>
        ))}
      </div>
    </div>
  );
}

function BusinessProfilePreview() {
  return (
    <div style={{ padding: "4px" }}>
      <div style={{ background: "#1A1A35", borderRadius: 10, height: 70, marginBottom: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🍕</div>
      <div style={{ fontSize: 12, fontWeight: 700, color: "#F0F0FF", marginBottom: 2 }}>Bella Pizza</div>
      <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
        <span style={{ fontSize: 9, color: "#C9A84C" }}>⭐ 4.8</span>
        <span style={{ fontSize: 9, color: "#6B6B9A" }}>• Pizza • 1.2 km</span>
      </div>
      <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
        {["📱","📍","🚕","📤"].map((icon, i) => (
          <div key={i} style={{
            flex: 1, background: "#1A1A35", borderRadius: 8, padding: "6px 0",
            textAlign: "center", fontSize: 12, border: "1px solid #2A2A4A",
          }}>{icon}</div>
        ))}
      </div>
      <div style={{ fontSize: 9, color: "#6B6B9A", marginBottom: 6 }}>⏰ Bugun: 09:00 – 22:00 • Ochiq</div>
      <div style={{
        background: "linear-gradient(135deg, #C9A84C, #8B6020)",
        borderRadius: 10, padding: "8px", textAlign: "center",
      }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: "#000" }}>QR Olish — 15% chegirma</div>
      </div>
    </div>
  );
}

function QRPreview() {
  return (
    <div style={{ padding: "8px 6px", textAlign: "center" }}>
      <div style={{ fontSize: 9, color: "#50C878", marginBottom: 8 }}>✓ Siz Bella Pizza da ekansiz</div>
      <div style={{ display: "flex", gap: 6, marginBottom: 10, justifyContent: "center" }}>
        <div style={{ flex: 1, background: "#1A1A35", borderRadius: 8, padding: "8px", border: "1px solid #2A2A4A" }}>
          <div style={{ fontSize: 9, color: "#6B6B9A" }}>💵 Naqd</div>
        </div>
        <div style={{ flex: 1, background: "#C9A84C22", borderRadius: 8, padding: "8px", border: "1px solid #C9A84C" }}>
          <div style={{ fontSize: 9, color: "#C9A84C" }}>💳 Karta ✓</div>
        </div>
      </div>
      <div style={{
        width: 90, height: 90, margin: "0 auto 8px",
        background: "#F0F0FF", borderRadius: 12,
        border: "3px solid #C9A84C",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 9, color: "#000", fontWeight: 700,
        boxShadow: "0 0 20px #C9A84C44",
      }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 2, padding: 4 }}>
          {Array(25).fill(0).map((_, i) => (
            <div key={i} style={{ width: 8, height: 8, background: Math.random() > 0.5 ? "#000" : "#fff", borderRadius: 1 }} />
          ))}
        </div>
      </div>
      <div style={{ fontSize: 18, fontWeight: 900, color: "#E05555" }}>00:47</div>
      <div style={{ fontSize: 8, color: "#4A4A6A", marginTop: 4 }}>Bu QR faqat bir marta ishlaydi</div>
    </div>
  );
}

function SubscriptionPreview() {
  const plans = [
    { name: "Standart", price: "29,000", color: "#3A3A6A" },
    { name: "Premium", price: "59,000", color: "#C9A84C", popular: true },
    { name: "VIP", price: "99,000", color: "#9B7FD4" },
    { name: "Exclusive", price: "149,000", color: "#E0A044" },
  ];
  return (
    <div style={{ padding: "4px" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#F0F0FF", marginBottom: 8, textAlign: "center" }}>Tarif Tanlang</div>
      {plans.map(p => (
        <div key={p.name} style={{
          background: p.popular ? "#C9A84C15" : "#1A1A35",
          border: `1px solid ${p.popular ? "#C9A84C" : "#2A2A4A"}`,
          borderRadius: 8, padding: "6px 8px", marginBottom: 6,
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: p.color }}>{p.name} {p.popular ? "⭐" : ""}</div>
            <div style={{ fontSize: 8, color: "#6B6B9A" }}>oylik</div>
          </div>
          <div style={{ fontSize: 10, fontWeight: 800, color: p.popular ? "#C9A84C" : "#F0F0FF" }}>
            {p.price} so'm
          </div>
        </div>
      ))}
    </div>
  );
}

function CategoriesPreview() {
  const cats = ["🍕 Taom", "☕ Kafe", "💇 Go'zallik", "🏋 Sport", "👗 Kiyim", "🏥 Klinika"];
  return (
    <div style={{ padding: "4px" }}>
      <div style={{ background: "#1A1A35", borderRadius: 8, padding: "6px 8px", marginBottom: 8, fontSize: 9, color: "#6B6B9A", border: "1px solid #2A2A4A" }}>
        ⌕ Kategoriya qidirish...
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
        {cats.map(c => (
          <div key={c} style={{
            background: "#1A1A35", borderRadius: 8, padding: "8px 6px",
            textAlign: "center", border: "1px solid #2A2A4A",
          }}>
            <div style={{ fontSize: 16 }}>{c.split(" ")[0]}</div>
            <div style={{ fontSize: 8, color: "#9999C0", marginTop: 2 }}>{c.split(" ")[1]}</div>
            <div style={{ fontSize: 7, color: "#C9A84C" }}>24 ta</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SavingsPreview() {
  return (
    <div style={{ padding: "4px" }}>
      <div style={{
        background: "#0D2818", borderRadius: 10, padding: "10px", marginBottom: 8,
        border: "1px solid #1A4A2A", textAlign: "center",
      }}>
        <div style={{ fontSize: 8, color: "#50C878" }}>Bu obunada jami tejadingiz</div>
        <div style={{ fontSize: 18, fontWeight: 900, color: "#50C878" }}>1,245,000</div>
        <div style={{ fontSize: 8, color: "#50C878" }}>so'm</div>
      </div>
      <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
        {["Joriy", "Bu oy", "Yillik"].map((t, i) => (
          <div key={t} style={{
            flex: 1, textAlign: "center", padding: "4px",
            borderRadius: 6, fontSize: 8,
            background: i === 0 ? "#C9A84C22" : "#1A1A35",
            color: i === 0 ? "#C9A84C" : "#6B6B9A",
            border: i === 0 ? "1px solid #C9A84C44" : "1px solid #2A2A4A",
          }}>{t}</div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 2, alignItems: "flex-end", height: 50, padding: "0 4px" }}>
        {[30, 60, 45, 80, 55, 90, 70].map((h, i) => (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
            <div style={{
              flex: 1, width: "100%", background: i === 5 ? "#C9A84C" : "#2A4A3A",
              borderRadius: "3px 3px 0 0", height: `${h}%`,
            }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfilePreview() {
  return (
    <div style={{ padding: "4px" }}>
      <div style={{ textAlign: "center", marginBottom: 10 }}>
        <div style={{
          width: 50, height: 50, borderRadius: "50%",
          background: "linear-gradient(135deg, #C9A84C, #5A4020)",
          margin: "0 auto 6px", border: "2px solid #C9A84C",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 20,
        }}>👤</div>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#F0F0FF" }}>Umidjon</div>
        <div style={{ fontSize: 8, color: "#C9A84C" }}>Premium Tarifda</div>
      </div>
      {["⚙ Sozlamalar", "💳 Kartalarim", "📊 Statistika", "❓ Yordam", "🚪 Chiqish"].map(item => (
        <div key={item} style={{
          background: "#1A1A35", borderRadius: 8, padding: "7px 10px", marginBottom: 4,
          fontSize: 9, color: "#9999C0", border: "1px solid #2A2A4A",
          display: "flex", justifyContent: "space-between",
        }}>
          <span>{item}</span><span style={{ color: "#4A4A6A" }}>›</span>
        </div>
      ))}
    </div>
  );
}

function NotificationsPreview() {
  const items = [
    { icon: "🎁", title: "Yangi aksiya!", time: "5 daq", unread: true },
    { icon: "⏰", title: "Obuna tugaydi", time: "1 soat", unread: true },
    { icon: "⭐", title: "Baho bering", time: "kecha", unread: false },
  ];
  return (
    <div style={{ padding: "4px" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#F0F0FF", marginBottom: 8 }}>Bildirishnomalar</div>
      {items.map((item, i) => (
        <div key={i} style={{
          background: item.unread ? "#1A1A35" : "#13132A",
          borderRadius: 8, padding: "8px 8px", marginBottom: 6,
          border: `1px solid ${item.unread ? "#C9A84C33" : "#2A2A4A"}`,
          display: "flex", gap: 8, alignItems: "flex-start",
        }}>
          {item.unread && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#C9A84C", marginTop: 3, flexShrink: 0 }} />}
          <div style={{ fontSize: 14 }}>{item.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: "#F0F0FF" }}>{item.title}</div>
            <div style={{ fontSize: 8, color: "#6B6B9A" }}>{item.time} oldin</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function OnboardingPreview() {
  return (
    <div style={{ padding: "8px 6px", textAlign: "center" }}>
      <div style={{ fontSize: 36, marginBottom: 10 }}>🎯</div>
      <div style={{ fontSize: 12, fontWeight: 700, color: "#F0F0FF", marginBottom: 6 }}>QR bilan tejang</div>
      <div style={{ fontSize: 9, color: "#6B6B9A", marginBottom: 16, lineHeight: 1.5 }}>
        Obuna oling, QR skanerlang va chegirmangizni oling. Bu qadar oddiy!
      </div>
      <div style={{ display: "flex", gap: 4, justifyContent: "center", marginBottom: 16 }}>
        {[0,1,2,3].map(i => (
          <div key={i} style={{ width: i===0?16:6, height: 6, borderRadius: 3, background: i===0?"#C9A84C":"#2A2A4A" }} />
        ))}
      </div>
      <div style={{ background: "linear-gradient(135deg, #C9A84C, #8B6020)", borderRadius: 10, padding: "8px", textAlign: "center" }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#000" }}>Keyingisi →</div>
      </div>
    </div>
  );
}

function BusinessListPreview() {
  const items = [
    { icon: "🍕", name: "Bella Pizza", rating: "4.8", dist: "1.2 km", off: "15%" },
    { icon: "☕", name: "Coffee Time", rating: "4.6", dist: "0.8 km", off: "10%" },
    { icon: "💇", name: "Style Pro", rating: "4.9", dist: "2.1 km", off: "20%" },
  ];
  return (
    <div style={{ padding: "4px" }}>
      <div style={{ display: "flex", gap: 4, marginBottom: 8, overflowX: "hidden" }}>
        {["Barchasi", "Yaqin", "Yulduz"].map((f, i) => (
          <div key={f} style={{
            padding: "3px 8px", borderRadius: 12, fontSize: 8,
            background: i===0 ? "#C9A84C22" : "#1A1A35",
            color: i===0 ? "#C9A84C" : "#6B6B9A",
            border: i===0 ? "1px solid #C9A84C44" : "1px solid #2A2A4A",
            whiteSpace: "nowrap",
          }}>{f}</div>
        ))}
      </div>
      {items.map(item => (
        <div key={item.name} style={{
          background: "#1A1A35", borderRadius: 8, padding: "6px 8px", marginBottom: 6,
          border: "1px solid #2A2A4A", display: "flex", gap: 8, alignItems: "center",
        }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "#13132A", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>{item.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#F0F0FF" }}>{item.name}</div>
            <div style={{ fontSize: 8, color: "#6B6B9A" }}>⭐ {item.rating} • {item.dist}</div>
          </div>
          <div style={{ fontSize: 10, fontWeight: 800, color: "#50C878" }}>-{item.off}</div>
        </div>
      ))}
    </div>
  );
}

function DefaultPreview({ screen }) {
  return (
    <div style={{ padding: "8px", opacity: 0.7 }}>
      <div style={{ textAlign: "center", paddingTop: 40 }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>{screen.icon}</div>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#F0F0FF", marginBottom: 6 }}>{screen.label}</div>
        <div style={{ fontSize: 9, color: "#6B6B9A" }}>{screen.elements.length} ta element</div>
      </div>
    </div>
  );
}
