// Single source of truth for business facts. Change hours / phone / rating HERE only.

const PHONE_INTL = "84349509257";
const PLACE_ID = "ChIJ566ROeF7NjERRNtHkUIHnrg";
const GEO = { lat: 20.2161556, lng: 105.9378512 };

export const site = {
  name: "Tran Hang Spa",
  nameVi: "Trần Hằng Spa",
  fullName: "Trần Hằng Spa Tam Cốc – Massage & Nails",
  domain: "https://tranhangspatamcoc.com",

  phoneIntl: PHONE_INTL,
  phoneDisplay: "+84 349 509 257",
  email: "xekeok86@gmail.com",
  tel: `tel:+${PHONE_INTL}`,
  whatsapp: `https://wa.me/${PHONE_INTL}`,
  zalo: `https://zalo.me/${PHONE_INTL}`,

  address: {
    en: "Doi 2, Van Lam, Tam Coc, Nam Hoa Lu, Ninh Binh, Vietnam",
    vi: "Đội 2, Văn Lâm, Tam Cốc, Nam Hoa Lư, Ninh Bình",
  },
  geo: GEO,

  mapsUrl: `https://www.google.com/maps/search/?api=1&query=Tr%E1%BA%A7n%20H%E1%BA%B1ng%20Spa%20Tam%20C%E1%BB%91c&query_place_id=${PLACE_ID}`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${GEO.lat},${GEO.lng}&destination_place_id=${PLACE_ID}`,
  reviewsUrl: `https://search.google.com/local/reviews?placeid=${PLACE_ID}`,
  writeReviewUrl: `https://search.google.com/local/writereview?placeid=${PLACE_ID}`,
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3436.9006340672317!2d105.9378512!3d20.2161556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31367be13991aee7%3A0xb89e07429147db44!2sTran%20Hang%20Spa!5e0!3m2!1sen!2s!4v1784102770965!5m2!1sen!2s",

  /** Spa opening hours, Asia/Ho_Chi_Minh. Matches Google Business Profile (checked 31 Dec 2026). */
  hours: { open: "08:00", close: "23:30" },
  timeZone: "Asia/Ho_Chi_Minh",

  /** Google rating, checked 31 Dec 2026: 4.9 from 3,004 reviews. "2,900+" matches the Google Ads copy. */
  rating: 4.9,
  reviewCount: 2900,

  social: {
    facebook: "https://www.facebook.com/tranhangspa.tamcoc",
    instagram: "https://www.instagram.com/tranhangspamassagetamcoc721",
    tiktok: "https://www.tiktok.com/@tranhangspatamcoc",
  },
} as const;

export function whatsappLink(message: string) {
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
