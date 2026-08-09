// Full service menu for Tran Hang Spa, transcribed from the printed menu (2026 prices).
// All prices are expressed in THOUSANDS of VND (e.g. 400 => 400,000₫).
// Structure mirrors the 9 printed menu pages (see /public/images/menu).

export type Bilingual = { en: string; vi: string };

export type Duration = { min: number; price: number };

export type ServiceItem = {
  id: string;
  name: Bilingual;
  desc?: Bilingual;
  durations?: Duration[];
  flatPrice?: number;
  priceRange?: [number, number];
  image?: string;
  signature?: boolean;
};

export type ServiceCategory = {
  id: string;
  name: Bilingual;
  blurb: Bilingual;
  image: string;
  items: ServiceItem[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "body",
    name: { en: "Body Massage", vi: "Mát Xa Toàn Thân" },
    blurb: {
      en: "Full-body therapies that melt away tension and restore your energy.",
      vi: "Liệu trình toàn thân giúp tan căng thẳng và phục hồi năng lượng.",
    },
    image: "/images/gallery/relax.jpg",
    items: [
      {
        id: "vietnamese-massage",
        name: { en: "Vietnamese Massage", vi: "Mát Xa Việt Nam" },
        desc: {
          en: "A gentle, deeply relaxing full-body massage that leaves you feeling completely refreshed.",
          vi: "Mát xa toàn thân nhẹ nhàng, thư giãn sâu, cho cảm giác sảng khoái trọn vẹn.",
        },
        durations: [
          { min: 60, price: 300 },
          { min: 75, price: 350 },
          { min: 90, price: 500 },
          { min: 120, price: 650 },
          { min: 180, price: 800 },
        ],
        image: "/images/gallery/interior.jpg",
      },
      {
        id: "thai-massage",
        name: { en: "Thai Massage", vi: "Mát Xa Thái" },
        desc: {
          en: "Light-to-medium pressure working deep into the muscles to boost circulation, release stress and restore your energy.",
          vi: "Lực vừa phải tác động sâu vào cơ, tăng tuần hoàn, giải toả căng thẳng và phục hồi năng lượng.",
        },
        durations: [
          { min: 60, price: 400 },
          { min: 75, price: 450 },
          { min: 90, price: 550 },
          { min: 120, price: 700 },
          { min: 180, price: 900 },
        ],
      },
    ],
  },
  {
    id: "vip-body",
    name: { en: "VIP Body Massage", vi: "Mát Xa Cao Cấp" },
    blurb: {
      en: "Our premium signature treatments for the deepest relaxation.",
      vi: "Những liệu trình cao cấp đặc trưng cho sự thư giãn sâu nhất.",
    },
    image: "/images/services/herbal.jpg",
    items: [
      {
        id: "hot-stone-massage",
        name: { en: "Hot Stone Massage", vi: "Mát Xa Đá Nóng" },
        desc: {
          en: "Warm basalt stones melt away tension, ease fatigue and help you sleep deeply.",
          vi: "Đá bazan ấm làm tan căng thẳng, giảm mệt mỏi và giúp ngủ sâu.",
        },
        durations: [
          { min: 60, price: 500 },
          { min: 75, price: 550 },
          { min: 90, price: 650 },
          { min: 120, price: 750 },
          { min: 180, price: 950 },
        ],
        image: "/images/gallery/relax.jpg",
      },
      {
        id: "herbal-therapy",
        name: {
          en: "Signature Herbal Massage",
          vi: "Trị Liệu Thảo Dược Trần Hằng",
        },
        signature: true,
        desc: {
          en: "Our signature deep-tissue herbal therapy: relieves pain, improves circulation, releases toxins and restores the whole body.",
          vi: "Liệu trình trị liệu thảo dược chuyên sâu đặc trưng: giảm đau, tăng tuần hoàn, thải độc và phục hồi toàn thân.",
        },
        durations: [
          { min: 60, price: 600 },
          { min: 75, price: 650 },
          { min: 90, price: 750 },
          { min: 120, price: 850 },
          { min: 180, price: 950 },
        ],
        image: "/images/services/herbal.jpg",
      },
      {
        id: "body-scrub",
        name: { en: "Full-Body Scrub", vi: "Tẩy Da Chết Toàn Thân" },
        desc: {
          en: "Removes dead skin cells, unclogs pores and brightens the skin.",
          vi: "Loại bỏ tế bào chết, thông thoáng lỗ chân lông và làm sáng da.",
        },
        durations: [
          { min: 60, price: 400 },
          { min: 75, price: 450 },
          { min: 90, price: 550 },
          { min: 120, price: 650 },
          { min: 180, price: 750 },
        ],
      },
    ],
  },
  {
    id: "upper-body",
    name: { en: "Upper Body Massage", vi: "Mát Xa Thân Trên" },
    blurb: {
      en: "Head, neck, shoulder and back care with natural oils and warm herbs.",
      vi: "Chăm sóc đầu, cổ, vai, lưng với tinh dầu tự nhiên và thảo dược ấm.",
    },
    image: "/images/gallery/interior.jpg",
    items: [
      {
        id: "neck-shoulder-back",
        name: { en: "Neck · Shoulder · Back", vi: "Cổ – Vai – Lưng" },
        durations: [
          { min: 30, price: 200 },
          { min: 45, price: 250 },
          { min: 60, price: 350 },
          { min: 90, price: 500 },
        ],
        image: "/images/gallery/interior.jpg",
      },
      {
        id: "head-neck-shoulder-hand",
        name: {
          en: "Head · Neck · Shoulder · Hand",
          vi: "Đầu – Cổ – Vai – Tay",
        },
        durations: [
          { min: 30, price: 200 },
          { min: 45, price: 250 },
          { min: 60, price: 350 },
          { min: 90, price: 500 },
        ],
      },
    ],
  },
  {
    id: "foot",
    name: { en: "Foot Massage", vi: "Mát Xa Chân" },
    blurb: {
      en: "Your feet carry you all day — let us take care of them.",
      vi: "Đôi chân nâng đỡ bạn cả ngày — hãy để chúng tôi chăm sóc.",
    },
    image: "/images/services/foot.png",
    items: [
      {
        id: "foot-oil",
        name: { en: "Foot Massage with Oil", vi: "Mát Xa Chân Với Dầu" },
        desc: {
          en: "Soothing reflexology with warm aromatic oil.",
          vi: "Bấm huyệt bàn chân thư giãn với dầu thơm ấm.",
        },
        durations: [
          { min: 15, price: 100 },
          { min: 30, price: 150 },
          { min: 45, price: 200 },
          { min: 60, price: 300 },
          { min: 90, price: 400 },
        ],
        image: "/images/services/foot.png",
      },
      {
        id: "foot-hotstone",
        name: {
          en: "Hot Stone & Herbal Foot Massage",
          vi: "Mát Xa Chân Đá Nóng & Thảo Dược",
        },
        desc: {
          en: "Reflexology enhanced with hot stones and a herbal compress.",
          vi: "Bấm huyệt kết hợp đá nóng và túi chườm thảo dược.",
        },
        durations: [
          { min: 15, price: 150 },
          { min: 30, price: 200 },
          { min: 45, price: 250 },
          { min: 60, price: 350 },
          { min: 90, price: 450 },
        ],
      },
    ],
  },
  {
    id: "hair-facial",
    name: { en: "Hair Wash & Facial Care", vi: "Gội Đầu & Chăm Sóc Da Mặt" },
    blurb: {
      en: "Cleanse, refresh and glow — for your hair and skin.",
      vi: "Làm sạch, thư giãn và rạng rỡ — cho tóc và làn da của bạn.",
    },
    image: "/images/services/facial.png",
    items: [
      {
        id: "head-wash",
        name: {
          en: "Herbal Hair Wash & Head Massage",
          vi: "Gội Đầu Dưỡng Sinh",
        },
        desc: {
          en: "Shampoo ritual with face, neck and shoulder massage — improves circulation, reduces stress and leaves you instantly refreshed.",
          vi: "Gội đầu kết hợp massage mặt, cổ, vai — tăng tuần hoàn, giảm căng thẳng, sảng khoái tức thì.",
        },
        durations: [
          { min: 15, price: 100 },
          { min: 30, price: 200 },
          { min: 45, price: 250 },
          { min: 60, price: 300 },
          { min: 90, price: 350 },
        ],
        image: "/images/services/hair-wash.jpg",
      },
      {
        id: "facial-combo",
        name: { en: "Facial Skin Care Combo", vi: "Chăm Sóc Da Mặt" },
        desc: {
          en: "Makeup removal, cleansing, exfoliation, full facial massage, steaming, deep-pore extraction, lifting massage and mask — for brighter, firmer, younger-looking skin.",
          vi: "Tẩy trang, làm sạch, tẩy tế bào chết, massage mặt, xông hơi, hút mụn sâu, nâng cơ và đắp mặt nạ — cho làn da sáng, săn chắc, trẻ trung.",
        },
        durations: [
          { min: 30, price: 300 },
          { min: 45, price: 400 },
          { min: 60, price: 500 },
          { min: 90, price: 700 },
        ],
        image: "/images/services/facial.png",
      },
    ],
  },
  {
    id: "nails",
    name: { en: "Nail Services", vi: "Làm Móng" },
    blurb: {
      en: "Manicure, pedicure, gel and nail art by careful, hygienic technicians.",
      vi: "Làm móng tay, móng chân, sơn gel và vẽ nghệ thuật, sạch sẽ và tỉ mỉ.",
    },
    image: "/images/services/nail.jpg",
    items: [
      { id: "nail-cleaning", name: { en: "Nail Cleaning", vi: "Làm Sạch Móng" }, flatPrice: 50 },
      { id: "nail-cut", name: { en: "Nail Trim & Cuticle Care", vi: "Cắt Móng & Làm Sạch Da" }, flatPrice: 150 },
      { id: "mani-pedi", name: { en: "Basic Manicure or Pedicure", vi: "Làm Sạch Móng Tay / Chân" }, flatPrice: 200 },
      { id: "regular-paint", name: { en: "Regular Polish", vi: "Sơn Thường" }, flatPrice: 200 },
      { id: "gel-polish", name: { en: "Gel Polish", vi: "Sơn Gel" }, flatPrice: 250 },
      { id: "nail-repair", name: { en: "Nail Repair", vi: "Sửa Móng" }, flatPrice: 100 },
      { id: "gel-removal", name: { en: "Gel Removal", vi: "Phá Sơn Gel" }, flatPrice: 150 },
      { id: "nail-extension", name: { en: "Artificial Nail Extensions", vi: "Nối Móng Giả" }, flatPrice: 400 },
      { id: "nail-art", name: { en: "Custom Nail Art", vi: "Vẽ Móng Theo Yêu Cầu" }, flatPrice: 500 },
      { id: "nail-sticker", name: { en: "Nail Stickers", vi: "Dán Hình" }, flatPrice: 400 },
      { id: "heels-scrub", name: { en: "Heel Scrub", vi: "Chà Gót Chân" }, flatPrice: 150 },
    ],
  },
  {
    id: "waxing",
    name: { en: "Waxing & Haircut", vi: "Tẩy Lông & Cắt Tóc" },
    blurb: {
      en: "Smooth, gentle hair removal and haircuts for men and women.",
      vi: "Tẩy lông nhẹ nhàng và cắt tóc cho nam và nữ.",
    },
    image: "/images/services/waxing.jpg",
    items: [
      { id: "wax-face", name: { en: "Waxing — Face", vi: "Tẩy Lông — Mặt" }, flatPrice: 200 },
      { id: "wax-arms", name: { en: "Waxing — Arms", vi: "Tẩy Lông — Tay" }, flatPrice: 300 },
      { id: "wax-underarms", name: { en: "Waxing — Underarms", vi: "Tẩy Lông — Nách" }, flatPrice: 300 },
      { id: "wax-legs", name: { en: "Waxing — Legs", vi: "Tẩy Lông — Chân" }, flatPrice: 400 },
      { id: "wax-chest", name: { en: "Waxing — Chest", vi: "Tẩy Lông — Ngực" }, flatPrice: 400 },
      { id: "wax-back", name: { en: "Waxing — Back", vi: "Tẩy Lông — Lưng" }, flatPrice: 500 },
      { id: "wax-bikini", name: { en: "Waxing — Bikini", vi: "Tẩy Lông — Vùng Kín" }, priceRange: [400, 700] },
      {
        id: "haircut-all",
        name: { en: "Haircut for Men & Women", vi: "Cắt Tóc Nam – Nữ" },
        desc: {
          en: "From 250k to 700k depending on style.",
          vi: "Từ 250k đến 700k tùy kiểu tóc.",
        },
        priceRange: [250, 700],
      },
    ],
  },
  {
    id: "lashes",
    name: { en: "Lashes & Brows", vi: "Mi & Chân Mày" },
    blurb: {
      en: "Lash lifts, extensions and brow tinting to frame your eyes beautifully.",
      vi: "Uốn mi, nối mi và nhuộm chân mày tôn lên ánh mắt của bạn.",
    },
    image: "/images/services/lash.jpg",
    items: [
      { id: "lash-lift", name: { en: "Eyelash Curling / Lash Lift", vi: "Uốn Mi" }, flatPrice: 250, image: "/images/services/lash.jpg" },
      { id: "brow-lash-tint", name: { en: "Eyebrow & Eyelash Tinting", vi: "Nhuộm Lông Mày & Lông Mi" }, flatPrice: 250, image: "/images/services/brow-dye.jpg" },
      { id: "lash-extension", name: { en: "Eyelash Extensions", vi: "Nối Mi" }, priceRange: [400, 800], image: "/images/services/brow.jpg" },
    ],
  },
  {
    id: "combos",
    name: { en: "Trần Hằng Spa Combos", vi: "Gói Combo Tiết Kiệm" },
    blurb: {
      en: "Curated packages that pair our most-loved treatments — the best value.",
      vi: "Gói dịch vụ kết hợp những liệu trình được yêu thích nhất — tiết kiệm nhất.",
    },
    image: "/images/gallery/guests-foot-spa.jpg",
    items: [
      {
        id: "combo-1",
        name: { en: "Combo 1 — Relax & Glow", vi: "Combo 1 — Thư Giãn & Rạng Rỡ" },
        desc: {
          en: "Full-body massage + facial skin care treatment.",
          vi: "Mát xa body + chăm sóc da mặt.",
        },
        durations: [
          { min: 100, price: 690 },
          { min: 130, price: 890 },
        ],
        image: "/images/gallery/guests-foot-spa.jpg",
      },
      {
        id: "combo-2",
        name: { en: "Combo 2 — Scrub & Relax", vi: "Combo 2 — Tẩy Da Chết & Thư Giãn" },
        desc: {
          en: "Full-body scrub + body massage.",
          vi: "Tẩy da chết toàn thân + mát xa body.",
        },
        durations: [
          { min: 100, price: 690 },
          { min: 130, price: 890 },
        ],
      },
      {
        id: "combo-3",
        name: { en: "Combo 3 — Signature Journey", vi: "Combo 3 — Hành Trình Đặc Trưng" },
        signature: true,
        desc: {
          en: "Full-body scrub + Vietnamese body massage + purifying facial treatment.",
          vi: "Tẩy da chết + mát xa body Việt Nam + điều trị da mặt.",
        },
        durations: [{ min: 160, price: 990 }],
      },
    ],
  },
];

// Curated highlights shown on the home page (id must match an item above).
export const highlightIds = [
  "herbal-therapy",
  "hot-stone-massage",
  "foot-oil",
  "facial-combo",
  "vietnamese-massage",
  "combo-1",
] as const;

/** Lowest price across a service item's durations / flat / range (in thousands). */
export function itemFromPrice(item: ServiceItem): number {
  if (item.durations?.length) {
    return Math.min(...item.durations.map((d) => d.price));
  }
  if (typeof item.flatPrice === "number") return item.flatPrice;
  if (item.priceRange) return item.priceRange[0];
  return 0;
}

/** Flatten all items for lookups (e.g. highlights, booking select). */
export function allItems(): (ServiceItem & { categoryId: string })[] {
  return serviceCategories.flatMap((c) =>
    c.items.map((i) => ({ ...i, categoryId: c.id })),
  );
}
