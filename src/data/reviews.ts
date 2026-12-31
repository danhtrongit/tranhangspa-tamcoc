// Real Google reviews, copied word for word from the spa's public Google Maps listing on 31 Dec 2026.
// `image` is a screenshot of the same review on Google Maps. Do not edit the wording.
// To add one: take a screenshot on Google Maps, save it as .webp in public/images/google-reviews/, add a row here.

export type GoogleReview = {
  id: string;
  name: string;
  stars: 5;
  /** month the review was written (approx., Google only shows relative dates) */
  when: string;
  topic: "body" | "foot" | "upper-body" | "hair-wash" | "nails-hair";
  text: string;
  image: string;
  width: number;
  height: number;
};

const img = (id: string) => `/images/google-reviews/${id}.webp`;

export const googleReviews: GoogleReview[] = [
  { id: "melanie-balardelle", name: "Melanie Balardelle", stars: 5, when: "2026-12", topic: "body", image: img("melanie-balardelle"), width: 772, height: 334,
    text: "My body was in pain after the Ha giang loop. I just had a full body Vietnamese massage for one hour and it was what I needed. I am feeling better and so relaxed. Great massage and welcoming salon. Recommend it" },
  { id: "jessie-eilers", name: "Jessie Eilers", stars: 5, when: "2026-12", topic: "body", image: img("jessie-eilers"), width: 772, height: 376,
    text: "Staff were lovely! Massage was amazing. I had a 90 minute full body with hot stones and tiger balm and it was 10/10. If you ask for strong pressure prepare yourself because these ladies are stronggg! Perfect location and good price :))" },
  { id: "alexandre-stevenson", name: "Alexandre Stevenson", stars: 5, when: "2026-12", topic: "foot", image: img("alexandre-stevenson"), width: 772, height: 418,
    text: "Great overall experience. Paid for 30 minute foot massage, and it hit the spot. Just what my wife and I needed after a long day on our feet; reasonable pricing, friendly staff, relaxing atmosphere, and great foot massage. Definitely recommend if you need a relaxing break to your day." },
  { id: "mia-watt", name: "Mia Watt", stars: 5, when: "2026-11", topic: "nails-hair", image: img("mia-watt"), width: 772, height: 334,
    text: "I got gel polish done here and it was such a lovely experience! Very relaxing, free tea and snacks and no rush to choose, the artist was happy to try things and see if I liked them. So happy with the result, thank you!" },
  { id: "ruben-exel", name: "Ruben Exel", stars: 5, when: "2026-11", topic: "body", image: img("ruben-exel"), width: 772, height: 334,
    text: "I had a lovely hot stone massage. They listened carefully and adapted the massage to accommodate my injury. Very relaxing and much appreciated. Highly recommended!" },
  { id: "mackenzie-carroll", name: "Mackenzie Carroll", stars: 5, when: "2026-12", topic: "upper-body", image: img("mackenzie-carroll"), width: 772, height: 292,
    text: "Got the 45 minute neck, head and shoulder massage and it was SO good. 10/10 would recommend! Best massage in Vietnam yet!" },
  { id: "delaney-walters", name: "Delaney Walters", stars: 5, when: "2026-11", topic: "hair-wash", image: img("delaney-walters"), width: 772, height: 334,
    text: "Wonderful experience. Had a facial and a hair wash, was so relaxing! Felt bad though cause my hair was knotty as but they did a great job to tame it 😂 Would recommend!" },
  { id: "savannah-mcmaster", name: "Savannah McMaster", stars: 5, when: "2026-07", topic: "body", image: img("savannah-mcmaster"), width: 772, height: 376,
    text: "This was easily the best massage I’ve had. The hot stone and the herbal heat pack were absolute standouts, I could have fallen asleep right there on the table. There were so many lovely extra touches too - foot wash, fruit, tea. All in all, a fantastic massage." },
];
