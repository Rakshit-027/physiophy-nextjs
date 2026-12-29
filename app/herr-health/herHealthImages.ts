// Verified stock photos (Unsplash) paired with our local AI-generated & clinic assets
const STOCK = {
  yogaStudio:
    "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/stock/yoga-studio.jpg",
  flexibility:
    "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/stock/flexibility.jpg",
  maternity:
    "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/stock/maternity.jpg",
  strengthGym:
    "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/stock/strength-gym.jpg",
  activeLife:
    "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/stock/active-life.jpg",
  training:
    "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/stock/training.jpg",
} as const;

const LOCAL = {
  pregnancy: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/pre-pregnancy-antenatal-care.jpg",
  postpartum: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/post-pregnancy-postpartum-recovery.jpg",
  pelvic: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/pelvic-floor-intimate-health.svg",
  menopause: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/menopause-perimenopause-care.jpg",
  pain: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-pain-management.jpg",
  weight: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/weight-management-body-transformation.jpg",
  youth: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/adolescent-young-womens-health.jpg",
  bones: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-bone-joint-health.jpg",
  mental: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-mental-emotional-wellness.jpg",
  nutrition: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/lifestyle-nutrition-preventive-health.jpg",
  neuro: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-neurological-rehabilitation.jpg",
  activeAgeing: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-fitness-active-ageing.jpg",
  programs: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/personalised-womens-health-programs.jpg",
  inClinic: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/care-modes/in-clinic.jpg",
  homeVisit: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/care-modes/home-visit.jpg",
  teleRehab: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/care-modes/tele-rehab.jpg",
} as const;

// Covers for categories whose AI JPGs hit quota use verified related photos
export const COVER_OVERRIDE: Record<string, string> = {
  "hormonal-reproductive-health": STOCK.yogaStudio,
  "womens-surgical-rehabilitation": LOCAL.inClinic,
};

export const ALL_VERIFIED_IMAGES: string[] = [
  LOCAL.pregnancy,
  LOCAL.postpartum,
  LOCAL.pelvic,
  LOCAL.menopause,
  LOCAL.pain,
  LOCAL.weight,
  LOCAL.youth,
  LOCAL.bones,
  LOCAL.mental,
  LOCAL.nutrition,
  LOCAL.neuro,
  LOCAL.activeAgeing,
  LOCAL.programs,
  LOCAL.inClinic,
  LOCAL.homeVisit,
  LOCAL.teleRehab,
  STOCK.yogaStudio,
  STOCK.flexibility,
  STOCK.maternity,
  STOCK.strengthGym,
  STOCK.activeLife,
  STOCK.training,
];

export function getCoverImage(slug: string, defaultImage: string): string {
  return COVER_OVERRIDE[slug] ?? defaultImage;
}

export function pickSubHeadingImage(
  text: string,
  usedInGroup: Set<string>,
  idx: number,
  prevImage: string
): string {
  const lower = text.toLowerCase();
  const preferred: string[] = [];

  if (/(nutrition|diet|jain|vegetarian|protein|gut|diabetes|prediabetes)/.test(lower))
    preferred.push(LOCAL.nutrition);
  if (/(baby|newborn|breastfeed|feeding|lactation|mommy|postpartum|c-section|normal delivery|husband|family)/.test(lower))
    preferred.push(LOCAL.postpartum);
  if (/(pregnan|antenatal|trimester|labour|birth|preconception|bump)/.test(lower))
    preferred.push(LOCAL.pregnancy, STOCK.maternity);
  if (/(pelvic|bladder|urin|bowel|prolapse|cystocele|rectocele|kegel|vaginismus|dyspareunia|intimate)/.test(lower))
    preferred.push(LOCAL.pelvic);
  if (/(menopause|perimenopause|hot flash)/.test(lower))
    preferred.push(LOCAL.menopause);
  if (/(sleep|mind|meditat|anxiety|depress|stress|relax|emotion|body image|self-care|counsel)/.test(lower))
    preferred.push(LOCAL.mental, LOCAL.programs);
  if (/(bone|osteoporos|osteopen|arthrit|fracture|joint replacement|knee|hip)/.test(lower))
    preferred.push(LOCAL.bones);
  if (/(stroke|parkinson|gait|neuro|nerve|robotic|ai-assisted)/.test(lower))
    preferred.push(LOCAL.neuro, LOCAL.inClinic);
  if (/(50\+|60\+|ageing|aging|stair|floor-sitting|fall)/.test(lower))
    preferred.push(LOCAL.activeAgeing, LOCAL.bones);
  if (/(weight|fat loss|muscle|strength|body composition|endurance|functional fitness)/.test(lower))
    preferred.push(LOCAL.weight, STOCK.strengthGym, STOCK.training);
  if (/(yoga|flexibil|mobil|stretch|pilates|posture|breath)/.test(lower))
    preferred.push(STOCK.yogaStudio, STOCK.flexibility);
  if (/(pain|neck|back|sciatica|shoulder|heel|plantar|migraine|headache|fibromyalgia|stiff|tight|wrist|thumb)/.test(lower))
    preferred.push(LOCAL.pain, LOCAL.inClinic);
  if (/(home exercise|work-from-home|return to work)/.test(lower))
    preferred.push(LOCAL.homeVisit, LOCAL.teleRehab);
  if (/(surgery|surgical|hysterectomy|mastectomy|cancer|lymphedema|scar)/.test(lower))
    preferred.push(LOCAL.inClinic, LOCAL.homeVisit);

  // Prefer a keyword-matched image not yet used in this carousel
  const freshMatch = preferred.find(
    (img) => !usedInGroup.has(img) && img !== prevImage
  );
  if (freshMatch) {
    usedInGroup.add(freshMatch);
    return freshMatch;
  }

  // Otherwise pick any unused verified image before cycling
  const freshAny = ALL_VERIFIED_IMAGES.find(
    (img) => !usedInGroup.has(img) && img !== prevImage
  );
  if (freshAny) {
    usedInGroup.add(freshAny);
    return freshAny;
  }

  // If the category has more slides than available verified images, avoid back-to-back repeat
  const fallback =
    preferred.find((img) => img !== prevImage) ??
    ALL_VERIFIED_IMAGES[idx % ALL_VERIFIED_IMAGES.length];
  if (fallback === prevImage) {
    return ALL_VERIFIED_IMAGES[(idx + 1) % ALL_VERIFIED_IMAGES.length];
  }
  return fallback;
}
