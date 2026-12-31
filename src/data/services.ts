// Full service menu for Tran Hang Spa, transcribed from the 12-page printed menu (2026 prices).
// All prices are expressed in THOUSANDS of VND (e.g. 300 => 300,000₫).
// Structure mirrors the 12 printed menu pages (see /public/images/menu/menu-1.webp to menu-12.webp).

/** Base copy. German, French and Spanish live in services.i18n.ts; read names through lib/localize.ts. */
export type Bilingual = { en: string; vi: string };

export type Duration = { min: number; price: number };

export type ServiceItem = {
  id: string;
  name: Bilingual;
  desc?: Bilingual;
  durations?: Duration[];
  flatPrice?: number;
  priceRange?: [number, number];
  signature?: boolean;
  bestseller?: boolean;
};

export type ServiceCategory = {
  id: string;
  name: Bilingual;
  items: ServiceItem[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "body",
    name: { en: "Body Massage", vi: "Mát Xa Toàn Thân" },
    items: [
      {
        id: "aroma-massage",
        name: { en: "Aroma Massage", vi: "Mát Xa Hương Thơm (Aroma)" },
        desc: {
          en: "A gentle, relaxing essential oil massage that soothes tired muscles.",
          vi: "Mát xa tinh dầu thiên nhiên nhẹ nhàng, thư giãn cơ bắp, dễ chịu sau một ngày đi chơi.",
        },
        durations: [
          { min: 45, price: 260 },
          { min: 60, price: 300 },
          { min: 75, price: 400 },
          { min: 90, price: 500 },
          { min: 120, price: 600 },
        ],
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
          en: "Warm basalt stones and tiger balm oil relax tired, tense muscles.",
          vi: "Đá bazan hấp nóng kết hợp dầu cù là giúp cơ bắp mỏi được thư giãn.",
        },
        durations: [
          { min: 60, price: 500 },
          { min: 75, price: 550 },
          { min: 90, price: 650 },
          { min: 120, price: 750 },
          { min: 180, price: 950 },
        ],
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
          en: "Our flagship therapy: warm herbal compresses and essential oils ease tight, knotted muscles.",
          vi: "Liệu trình đặc trưng của spa: chườm túi thảo dược nóng kết hợp ấn huyệt chuyên sâu giúp giãn cơ.",
        },
        durations: [
          { min: 60, price: 600 },
          { min: 75, price: 650 },
          { min: 90, price: 750 },
          { min: 120, price: 850 },
          { min: 180, price: 1000 },
        ],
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
          en: "A targeted upper-body massage followed by traditional cupping, for a tight neck and back.",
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
          en: "A warm herbal sauna followed by a full-body massage.",
          vi: "Xông hơi thảo dược ấm, sau đó mát xa toàn thân thư giãn.",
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
    items: [
      {
        id: "combo-1",
        name: { en: "Trần Hằng Spa Combo 1", vi: "Trần Hằng Spa Combo 1" },
        bestseller: true,
        desc: {
          en: "Body massage + facial.",
          vi: "Mát xa body thư giãn + Chăm sóc da mặt.",
        },
        durations: [
          { min: 100, price: 690 },
          { min: 130, price: 890 },
        ],
      },
      {
        id: "combo-2",
        name: { en: "Trần Hằng Spa Combo 2", vi: "Trần Hằng Spa Combo 2" },
        desc: {
          en: "Full body scrub + body massage.",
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
          en: "Full body scrub + Vietnamese massage + facial.",
          vi: "Tẩy da chết body + Mát xa body Việt Nam + Chăm sóc da mặt.",
        },
        durations: [{ min: 160, price: 990 }],
      },
      {
        id: "cupping-therapy",
        name: { en: "Cupping Therapy", vi: "Giác Hơi Truyền Thống" },
        desc: {
          en: "Traditional cupping for a stiff back and shoulders.",
          vi: "Giác hơi cổ truyền, làm dịu lưng và vai mỏi.",
        },
        flatPrice: 250,
      },
      {
        id: "sauna",
        name: { en: "Herbal Sauna", vi: "Xông Hơi Thảo Dược" },
        desc: {
          en: "Warm steam scented with Vietnamese herbs.",
          vi: "Xông hơi nước nóng với thảo dược thơm.",
        },
        flatPrice: 200,
      },
    ],
  },
  {
    id: "foot",
    name: { en: "Foot Massage", vi: "Mát Xa Chân" },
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
          en: "Our best-selling foot massage: hot stones, herbal compresses and tiger balm.",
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
    items: [
      {
        id: "head-face-massage",
        name: { en: "Head and Face Massage", vi: "Mát Xa Đầu và Mặt" },
        desc: {
          en: "A slow head and face massage to switch off after a long day.",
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
    name: { en: "Hair Wash & Head Spa", vi: "Gội Đầu Dưỡng Sinh" },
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
      },
    ],
  },
  {
    id: "facial",
    name: { en: "Facial Skin Care", vi: "Chăm Sóc Da Mặt" },
    items: [
      {
        id: "facial-combo",
        name: { en: "Facial Skin Care Combo", vi: "Chăm Sóc & Trị Liệu Da Mặt Toàn Diện" },
        signature: true,
        bestseller: true,
        desc: {
          en: "10-step treatment: makeup removal, face washing, exfoliation, facial massage, steaming, pore cleansing, blackhead extraction, lifting massage & mask.",
          vi: "Quy trình 10 bước: tẩy trang, rửa mặt, tẩy tế bào chết, massage mặt, xông hơi, hút bã nhờn, lấy mụn, nâng cơ và đắp mặt nạ dưỡng sáng.",
        },
        durations: [
          { min: 30, price: 300 },
          { min: 45, price: 400 },
          { min: 60, price: 500 },
          { min: 90, price: 700 },
        ],
      },
    ],
  },
  {
    id: "lashes-waxing",
    name: { en: "Eyelashes & Waxing", vi: "Mi & Tẩy Lông" },
    items: [
      { id: "curling-eyelashes", name: { en: "Curling Eyelashes (Lash Lift)", vi: "Uốn Mi Cong" }, flatPrice: 250 },
      { id: "eyebrow-tinting", name: { en: "Eyebrow Tinting", vi: "Nhuộm Lông Mày" }, flatPrice: 150 },
      { id: "eyelashes-tinting", name: { en: "Eyelashes Tinting", vi: "Nhuộm Lông Mi" }, flatPrice: 150 },
      { id: "eyelash-extensions", name: { en: "Eyelash Extensions", vi: "Nối Mi Nghệ Thuật" }, priceRange: [400, 700] },
      { id: "wax-face", name: { en: "Waxing: Face", vi: "Tẩy Lông Mặt" }, flatPrice: 200 },
      { id: "wax-arms", name: { en: "Waxing: Arms", vi: "Tẩy Lông Tay" }, flatPrice: 300 },
      { id: "wax-armpit", name: { en: "Waxing: Armpit", vi: "Tẩy Lông Nách" }, flatPrice: 200 },
      { id: "wax-half-leg", name: { en: "Waxing: Half Leg", vi: "Tẩy Lông 1/2 Chân" }, flatPrice: 300 },
      { id: "wax-whole-leg", name: { en: "Waxing: Whole Leg", vi: "Tẩy Lông Toàn Bộ Chân" }, flatPrice: 500 },
      { id: "wax-chest", name: { en: "Waxing: Chest", vi: "Tẩy Lông Ngực" }, flatPrice: 500 },
      { id: "wax-back", name: { en: "Waxing: Back", vi: "Tẩy Lông Lưng" }, flatPrice: 500 },
      { id: "wax-bikini", name: { en: "Waxing: Bikini", vi: "Tẩy Lông Vùng Kín" }, priceRange: [400, 600] },
    ],
  },
  {
    id: "nails-hair",
    name: { en: "Nail Care & Haircut", vi: "Làm Móng & Cắt Tóc" },
    items: [
      { id: "nail-cleaning", name: { en: "Nail Cleaning", vi: "Làm Sạch Móng" }, flatPrice: 100 },
      { id: "colorless-mani-pedi", name: { en: "Manicure or Pedicure, No Polish", vi: "Làm Sạch Móng Tay hoặc Móng Chân (Không Sơn)" }, flatPrice: 150 },
      { id: "remove-gel", name: { en: "Remove Old Gel Polish", vi: "Loại Bỏ Lớp Gel Cũ" }, flatPrice: 100 },
      { id: "remove-acrylic", name: { en: "Remove Old Hard Gel / Acrylic", vi: "Phá Móng Bột / Gel Cứng Cũ" }, flatPrice: 150 },
      { id: "regular-paint", name: { en: "Regular Polish", vi: "Sơn Thường" }, flatPrice: 200 },
      { id: "gel-polish", name: { en: "Gel Polish", vi: "Sơn Gel" }, flatPrice: 250 },
      { id: "manicure-biab", name: { en: "Manicure or Pedicure with BIAB Gel & Color", vi: "Làm Móng Tay hoặc Móng Chân với Gel BIAB & Sơn Màu" }, flatPrice: 500 },
      { id: "manicure-cat-eye", name: { en: "Manicure or Pedicure with Cat Eye & Color", vi: "Làm Móng Tay hoặc Móng Chân Kiểu Mắt Mèo & Sơn" }, flatPrice: 400 },
      { id: "french-manicure", name: { en: "French Manicure Gel", vi: "Sơn Gel Kiểu Pháp (French)" }, flatPrice: 400 },
      { id: "nail-art-req", name: { en: "Nail Painting as Required", vi: "Vẽ Móng Nghệ Thuật Theo Yêu Cầu" }, flatPrice: 500 },
      { id: "refill-full-set", name: { en: "Refill Full Set & Gel Polish", vi: "Dũa Móng (Refill) & Sơn Gel" }, flatPrice: 450 },
      { id: "nail-extension-acrylic", name: { en: "Nail Extension with Acrylic Gel", vi: "Nối Móng Bằng Gel Acrylic" }, flatPrice: 600 },
      { id: "chrome-gel", name: { en: "Chrome Gel Polish", vi: "Sơn Gel Tráng Gương" }, flatPrice: 450 },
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

// Treatments shown on the home page (ids must match items above).
export const popularIds = [
  "vietnamese-massage",
  "aroma-massage",
  "foot-hotstone",
  "herbal-therapy",
  "premium-hair-wash",
  "gel-polish",
] as const;

/** Flatten all items for lookups (e.g. highlights, booking select). */
export const allItems = (): ServiceItem[] => serviceCategories.flatMap((c) => c.items);
