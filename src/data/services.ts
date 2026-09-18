// Full service menu for Tran Hang Spa, transcribed from the 12-page printed menu (2026 prices).
// All prices are expressed in THOUSANDS of VND (e.g. 300 => 300,000₫).
// Structure mirrors the 12 printed menu pages (see /public/images/menu/menu-1.webp to menu-12.webp).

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
  bestseller?: boolean;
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
      en: "Full-body therapies that melt away tension, boost circulation and restore vital energy.",
      vi: "Liệu trình toàn thân giúp giải tỏa căng thẳng, lưu thông khí huyết và phục hồi năng lượng.",
    },
    image: "/images/gallery/interior.jpg",
    items: [
      {
        id: "aroma-massage",
        name: { en: "Aroma Massage", vi: "Mát Xa Hương Thơm (Aroma)" },
        desc: {
          en: "A gentle, relaxing essential oil massage that soothes muscles, calms the mind and promotes deep sleep.",
          vi: "Mát xa tinh dầu thiên nhiên nhẹ nhàng, thư giãn cơ bắp, giải tỏa mệt mỏi và giúp ngủ ngon giấc.",
        },
        durations: [
          { min: 45, price: 260 },
          { min: 60, price: 300 },
          { min: 75, price: 400 },
          { min: 90, price: 500 },
          { min: 120, price: 600 },
        ],
        image: "/images/gallery/relax.jpg",
        bestseller: true,
      },
      {
        id: "vietnamese-massage",
        name: { en: "Vietnamese Massage", vi: "Mát Xa Việt Nam" },
        desc: {
          en: "A traditional massage incorporating coconut and ginger oil, featuring light-to-medium pressure to soothe the body.",
          vi: "Liệu pháp mát xa truyền thống kết hợp dầu dừa và dầu gừng, lực vừa phải giúp thư giãn toàn thân.",
        },
        durations: [
          { min: 45, price: 280 },
          { min: 60, price: 320 },
          { min: 75, price: 420 },
          { min: 90, price: 520 },
          { min: 120, price: 620 },
        ],
        image: "/images/gallery/interior.jpg",
      },
      {
        id: "thai-massage",
        name: { en: "Thai Massage", vi: "Mát Xa Thái" },
        desc: {
          en: "Thai oil massage employs light, moderate to firm pressure working deeply into muscle tissue for physical vitality.",
          vi: "Mát xa dầu kiểu Thái với lực đa dạng tác động sâu vào mô cơ, mang lại cảm giác thư thái và dẻo dai.",
        },
        durations: [
          { min: 45, price: 350 },
          { min: 60, price: 400 },
          { min: 75, price: 450 },
          { min: 90, price: 550 },
          { min: 120, price: 750 },
        ],
      },
      {
        id: "hot-stone-massage",
        name: { en: "Hot Stone Massage", vi: "Mát Xa Đá Nóng" },
        desc: {
          en: "Warm basalt stones and tiger balm oil improve circulation while alleviating chronic fatigue and muscle tension.",
          vi: "Đá bazan hấp nóng kết hợp dầu cù là giúp lưu thông máu, xua tan cảm giác mỏi mệt tức thì.",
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
          en: "Signature Herbal Massage Therapy",
          vi: "Trị Liệu Thảo Dược Trần Hằng",
        },
        signature: true,
        bestseller: true,
        desc: {
          en: "Our flagship therapy: warm herbal compresses and essential oils release stubborn muscle knots and toxins.",
          vi: "Liệu trình độc quyền: chườm túi thảo dược nóng kết hợp ấn huyệt chuyên sâu giúp giải cơ và thải độc.",
        },
        durations: [
          { min: 60, price: 600 },
          { min: 75, price: 650 },
          { min: 90, price: 750 },
          { min: 120, price: 850 },
          { min: 180, price: 1000 },
        ],
        image: "/images/services/herbal.jpg",
      },
      {
        id: "body-scrub",
        name: { en: "Full Body Exfoliation", vi: "Tẩy Da Chết Toàn Thân" },
        desc: {
          en: "Gentle exfoliation removes dead skin cells, cleanses pores and leaves your entire skin luminous and soft.",
          vi: "Tẩy sạch tế bào chết toàn thân, làm thông thoáng lỗ chân lông và giúp làn da mềm mại sáng khỏe.",
        },
        durations: [
          { min: 45, price: 300 },
          { min: 60, price: 400 },
        ],
      },
      {
        id: "combo-upper-cupping",
        name: {
          en: "Combo Upper Body Massage & Cupping",
          vi: "Combo Massage Thân Trên & Giác Hơi",
        },
        desc: {
          en: "A targeted upper-body massage combined with authentic cupping therapy to relieve deep neck and back aches.",
          vi: "Kết hợp massage chuyên sâu vùng cổ vai gáy lưng với liệu pháp giác hơi truyền thống xua tan nhức mỏi.",
        },
        durations: [
          { min: 45, price: 400 },
          { min: 60, price: 450 },
          { min: 75, price: 550 },
          { min: 90, price: 650 },
        ],
      },
      {
        id: "combo-body-sauna",
        name: {
          en: "Full Body Massage & Sauna Combo",
          vi: "Gói Massage Toàn Thân & Xông Hơi",
        },
        desc: {
          en: "A luxurious detox package pairing warm steam therapy with our restoring full-body massage.",
          vi: "Gói phục hồi cao cấp kết hợp xông hơi thải độc và mát xa toàn thân thư thái.",
        },
        durations: [
          { min: 75, price: 600 },
          { min: 90, price: 750 },
          { min: 120, price: 850 },
          { min: 180, price: 1000 },
        ],
      },
    ],
  },
  {
    id: "combos",
    name: { en: "Trần Hằng Spa Combos", vi: "Gói Combo Spa & Trị Liệu" },
    blurb: {
      en: "Curated treatment packages that bundle our most-loved therapies at the best value.",
      vi: "Những gói liệu trình kết hợp tối ưu giúp bạn trải nghiệm spa toàn diện với mức giá tiết kiệm nhất.",
    },
    image: "/images/gallery/guests-foot-spa.jpg",
    items: [
      {
        id: "combo-1",
        name: { en: "Trần Hằng Spa Combo 1", vi: "Trần Hằng Spa Combo 1" },
        bestseller: true,
        desc: {
          en: "Body massage + Facial treatment — total restoration for your body and face.",
          vi: "Mát xa body thư giãn + Chăm sóc điều trị da mặt tươi sáng.",
        },
        durations: [
          { min: 100, price: 690 },
          { min: 130, price: 890 },
        ],
        image: "/images/gallery/guests-foot-spa.jpg",
      },
      {
        id: "combo-2",
        name: { en: "Trần Hằng Spa Combo 2", vi: "Trần Hằng Spa Combo 2" },
        desc: {
          en: "Full body scrub + Body massage — smooth glowing skin and relaxed muscles.",
          vi: "Tẩy da chết toàn thân + Mát xa body thư giãn.",
        },
        durations: [
          { min: 100, price: 690 },
          { min: 130, price: 890 },
        ],
      },
      {
        id: "combo-3",
        name: { en: "Trần Hằng Spa Combo 3", vi: "Trần Hằng Spa Combo 3" },
        signature: true,
        bestseller: true,
        desc: {
          en: "Full body scrub + Vietnamese body massage + Purifying facial treatment — 160 minutes of pure bliss.",
          vi: "Tẩy da chết body + Mát xa body Việt Nam + Điều trị da mặt chuyên sâu — trọn vẹn 160 phút hoàn hảo.",
        },
        durations: [{ min: 160, price: 990 }],
      },
      {
        id: "cupping-therapy",
        name: { en: "Cupping Therapy", vi: "Giác Hơi Truyền Thống" },
        desc: {
          en: "Traditional vacuum cupping to enhance circulation and relieve back stiffness.",
          vi: "Liệu pháp giác hơi cổ truyền giúp hút độc tố, giải hàn và làm dịu đau nhức lưng.",
        },
        flatPrice: 250,
      },
      {
        id: "sauna",
        name: { en: "Herbal Sauna", vi: "Xông Hơi Thảo Dược" },
        desc: {
          en: "Detoxifying steam infused with aromatic Vietnamese herbs.",
          vi: "Xông hơi nước nóng với thảo dược thơm ngát, mở lỗ chân lông và thanh lọc cơ thể.",
        },
        flatPrice: 200,
      },
    ],
  },
  {
    id: "foot",
    name: { en: "Foot Massage", vi: "Mát Xa Chân" },
    blurb: {
      en: "Relieve tired soles and aching calves after cycling or walking the landscapes of Tam Coc.",
      vi: "Xua tan nhức mỏi bàn chân và bắp chuối sau hành trình tham quan hang múa, đầm lúa Tam Cốc.",
    },
    image: "/images/services/foot.png",
    items: [
      {
        id: "foot-oil",
        name: { en: "Foot Massage with Oil", vi: "Mát Xa Chân Với Dầu" },
        desc: {
          en: "A soothing reflexology massage using aromatic massage oil.",
          vi: "Bấm huyệt bàn chân với tinh dầu thơm thư giãn sâu.",
        },
        durations: [
          { min: 15, price: 100 },
          { min: 30, price: 150 },
          { min: 45, price: 250 },
          { min: 60, price: 300 },
          { min: 90, price: 400 },
        ],
        image: "/images/services/foot.png",
      },
      {
        id: "foot-hotstone",
        name: {
          en: "Foot Massage with Tiger Balm, Hot Stones & Herbal Remedies",
          vi: "Mát Xa Chân Đá Nóng, Dầu Cù Là & Thảo Dược",
        },
        signature: true,
        bestseller: true,
        desc: {
          en: "Our best-selling foot care: hot basalt stones, herbal compresses and tiger balm at an unbeatable price.",
          vi: "Gói chân được yêu thích nhất: đá nóng ấm, thảo dược và dầu cù là xoa dịu đôi chân mệt mỏi.",
        },
        durations: [
          { min: 15, price: 100 },
          { min: 30, price: 150 },
          { min: 45, price: 250 },
          { min: 60, price: 300 },
          { min: 90, price: 400 },
        ],
      },
    ],
  },
  {
    id: "upper-body",
    name: { en: "Upper Body Massage", vi: "Mát Xa Thân Trên" },
    blurb: {
      en: "Focused deep pressure on head, neck, shoulders and back for immediate stress relief.",
      vi: "Tập trung xoa bóp, ấn huyệt chuyên sâu vùng đầu, cổ, vai, gáy và lưng giúp giải toả áp lực nhanh chóng.",
    },
    image: "/images/gallery/interior.jpg",
    items: [
      {
        id: "head-face-massage",
        name: { en: "Head and Face Massage", vi: "Mát Xa Đầu và Mặt" },
        desc: {
          en: "Relieves mental tension, clears the mind and soothes tired facial muscles.",
          vi: "Giải toả căng thẳng thần kinh, thư giãn mắt và làm dịu các cơ mặt.",
        },
        durations: [
          { min: 30, price: 200 },
          { min: 45, price: 250 },
          { min: 60, price: 350 },
          { min: 90, price: 500 },
        ],
      },
      {
        id: "neck-shoulder-back",
        name: {
          en: "Neck, Shoulder and Back Massage",
          vi: "Mát Xa Cổ, Vai, Gáy và Lưng",
        },
        desc: {
          en: "Targets deep knots and tight muscles caused by desk posture or traveling.",
          vi: "Tác động vào các điểm co thắt cơ vùng cổ vai gáy, xua tan ê buốt mỏi mệt.",
        },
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
          en: "Head, Neck, Shoulder and Hand Massage",
          vi: "Mát Xa Đầu, Cổ, Vai và Tay",
        },
        desc: {
          en: "Complete upper-body rejuvenation releasing tension down to your fingertips.",
          vi: "Liệu trình chăm sóc toàn diện từ đỉnh đầu, cổ vai gáy đến các khớp ngón tay.",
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
    id: "hair-wash",
    name: { en: "Head Washing & Scalp Care", vi: "Gội Đầu Dưỡng Sinh" },
    blurb: {
      en: "Herbal shampoo rituals with scalp massage, face cleansing and gentle blow dry.",
      vi: "Trải nghiệm gội đầu thảo mộc dưỡng sinh kết hợp massage mặt, ấn huyệt đầu sảng khoái.",
    },
    image: "/images/services/hair-wash.jpg",
    items: [
      {
        id: "basic-hair-wash",
        name: { en: "Basic Hair Wash", vi: "Gội Đầu Cơ Bản" },
        desc: {
          en: "Wash the scalp thoroughly with shampoo and complete blow dry.",
          vi: "Gội sạch sâu da đầu và sấy khô gọn gàng.",
        },
        priceRange: [80, 100],
      },
      {
        id: "premium-hair-wash",
        name: {
          en: "Premium Hair Washing Service (Herbal)",
          vi: "Gội Đầu Dưỡng Sinh Thảo Dược Cao Cấp",
        },
        signature: true,
        bestseller: true,
        desc: {
          en: "Face cleansing & massage, face mask, herbal eye mask, scalp acupressure, hair conditioning, neck-shoulder massage & blow dry.",
          vi: "Rửa & massage mặt, đắp mặt nạ, mặt nạ mắt thảo dược, bấm huyệt da đầu, ủ dưỡng tóc mềm mượt, massage cổ vai gáy và sấy khô.",
        },
        durations: [
          { min: 30, price: 200 },
          { min: 45, price: 250 },
          { min: 60, price: 300 },
          { min: 90, price: 450 },
        ],
        image: "/images/services/hair-wash.jpg",
      },
    ],
  },
  {
    id: "facial",
    name: { en: "Facial Skin Care", vi: "Chăm Sóc Da Mặt" },
    blurb: {
      en: "Deep-cleansing, facial steaming and rejuvenating masks for radiant, youthful skin.",
      vi: "Làm sạch sâu, xông hơi thải độc và đắp mặt nạ giúp da sáng mịn, đàn hồi tự nhiên.",
    },
    image: "/images/services/facial.png",
    items: [
      {
        id: "facial-combo",
        name: { en: "Facial Skin Care Combo", vi: "Chăm Sóc & Trị Liệu Da Mặt Toàn Diện" },
        signature: true,
        bestseller: true,
        desc: {
          en: "10-step treatment: makeup removal, face washing, exfoliation, facial massage, steaming, suction of dirt, acne extraction, toxin elimination, lifting massage & mask.",
          vi: "Quy trình 10 bước: tẩy trang, rửa mặt, tẩy tế bào chết, massage mặt, xông hơi, hút bã nhờn, lấy mụn, thải độc, nâng cơ và đắp mặt nạ dưỡng sáng.",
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
    id: "lashes-waxing",
    name: { en: "Eyelashes & Waxing", vi: "Mi & Tẩy Lông" },
    blurb: {
      en: "Gentle waxing hair removal and delicate eyelash/eyebrow styling.",
      vi: "Dịch vụ tẩy lông êm dịu và làm đẹp mi, chân mày tự nhiên, sắc nét.",
    },
    image: "/images/services/lash.jpg",
    items: [
      { id: "curling-eyelashes", name: { en: "Curling Eyelashes (Lash Lift)", vi: "Uốn Mi Cong" }, flatPrice: 250 },
      { id: "eyebrow-tinting", name: { en: "Eyebrow Tinting", vi: "Nhuộm Lông Mày" }, flatPrice: 150 },
      { id: "eyelashes-tinting", name: { en: "Eyelashes Tinting", vi: "Nhuộm Lông Mi" }, flatPrice: 150 },
      { id: "eyelash-extensions", name: { en: "Eyelash Extensions", vi: "Nối Mi Nghệ Thuật" }, priceRange: [400, 700] },
      { id: "wax-face", name: { en: "Waxing — Face", vi: "Tẩy Lông Mặt" }, flatPrice: 200 },
      { id: "wax-arms", name: { en: "Waxing — Arms", vi: "Tẩy Lông Tay" }, flatPrice: 300 },
      { id: "wax-armpit", name: { en: "Waxing — Armpit", vi: "Tẩy Lông Nách" }, flatPrice: 200 },
      { id: "wax-half-leg", name: { en: "Waxing — Half Leg", vi: "Tẩy Lông 1/2 Chân" }, flatPrice: 300 },
      { id: "wax-whole-leg", name: { en: "Waxing — Whole Leg", vi: "Tẩy Lông Toàn Bộ Chân" }, flatPrice: 500 },
      { id: "wax-chest", name: { en: "Waxing — Chest", vi: "Tẩy Lông Ngực" }, flatPrice: 500 },
      { id: "wax-back", name: { en: "Waxing — Back", vi: "Tẩy Lông Lưng" }, flatPrice: 500 },
      { id: "wax-bikini", name: { en: "Waxing — Bikini", vi: "Tẩy Lông Vùng Kín" }, priceRange: [400, 600] },
    ],
  },
  {
    id: "nails-hair",
    name: { en: "Nail Care & Haircut", vi: "Làm Móng & Cắt Tóc" },
    blurb: {
      en: "Hygienic manicure, gel polish, pedicure combos and professional haircuts for men and women.",
      vi: "Chăm sóc móng sạch sẽ, sơn gel cao cấp, gói combo pedicure và cắt tóc nam nữ.",
    },
    image: "/images/services/nail.jpg",
    items: [
      { id: "nail-cleaning", name: { en: "Nail Cleaning", vi: "Làm Sạch Móng" }, flatPrice: 100 },
      { id: "remove-gel", name: { en: "Remove Old Gel Polish", vi: "Loại Bỏ Lớp Gel Cũ" }, flatPrice: 100 },
      { id: "remove-acrylic", name: { en: "Remove Old Hard Gel / Acrylic", vi: "Phá Móng Bột / Gel Cứng Cũ" }, flatPrice: 150 },
      { id: "regular-paint", name: { en: "Regular Polish", vi: "Sơn Thường" }, flatPrice: 200 },
      { id: "gel-polish", name: { en: "Gel Polish", vi: "Sơn Gel" }, flatPrice: 250 },
      { id: "manicure-biab", name: { en: "Manicure with BIAB Gel & Color", vi: "Làm Móng Tay với Gel BIAB & Sơn Màu" }, flatPrice: 500 },
      { id: "manicure-cat-eye", name: { en: "Manicure with Cat Eye & Color", vi: "Làm Móng Kiểu Mắt Mèo & Sơn" }, flatPrice: 400 },
      { id: "french-manicure", name: { en: "French Manicure Gel", vi: "Sơn Gel Kiểu Pháp (French)" }, flatPrice: 400 },
      { id: "nail-art-req", name: { en: "Nail Painting as Required", vi: "Vẽ Móng Nghệ Thuật Theo Yêu Cầu" }, flatPrice: 500 },
      { id: "refill-full-set", name: { en: "Refill Full Set & Gel Polish", vi: "Dũa Móng (Refill) & Sơn Gel" }, flatPrice: 450 },
      { id: "heels-scrub", name: { en: "Heels Scrub", vi: "Chà Gót Chân" }, flatPrice: 200 },
      {
        id: "pedicure-combo-1",
        name: { en: "Combo 1: Normal Pedicure (Trim & Heel Scrub)", vi: "Combo 1: Cắt Tỉa & Chà Gót Chân" },
        flatPrice: 350,
      },
      {
        id: "pedicure-combo-2",
        name: { en: "Combo 2: Pedicure with Gel Color (Heel Scrub & Color)", vi: "Combo 2: Chà Gót & Sơn Gel Chân" },
        flatPrice: 450,
      },
      {
        id: "pedicure-combo-3",
        name: {
          en: "Combo 3: Pedicure, Foot Mask & Foot Massage (Trim, Scrub, Mask & Massage)",
          vi: "Combo 3: Cắt Tỉa, Chà Gót, Đắp Mặt Nạ & Mát Xa Chân",
        },
        flatPrice: 700,
      },
      {
        id: "pedicure-combo-4",
        name: {
          en: "Combo 4: Normal Pedicure, Foot Mask & Foot Massage (Scrub, Mask & Massage)",
          vi: "Combo 4: Chà Gót, Đắp Mặt Nạ & Mát Xa Chân",
        },
        flatPrice: 600,
      },
      {
        id: "haircut-men",
        name: { en: "Haircut for Men", vi: "Cắt Tóc Nam" },
        priceRange: [250, 400],
      },
      {
        id: "haircut-women",
        name: { en: "Haircut for Women", vi: "Cắt Tóc Nữ" },
        priceRange: [300, 700],
      },
    ],
  },
];

// Curated highlights shown on the home page (id must match an item above).
export const highlightIds = [
  "herbal-therapy",
  "aroma-massage",
  "foot-hotstone",
  "premium-hair-wash",
  "combo-1",
  "facial-combo",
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
