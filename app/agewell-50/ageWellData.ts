export interface AgeWellItem {
  title: string;
  description: string;
}

export interface AgeWellCategory {
  number: string;
  slug: string;
  shortTitle: string;
  title: string;
  tagline: string;
  subtitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  items: AgeWellItem[];
}

export const AGEWELL_CATEGORIES: AgeWellCategory[] = [
  {
    number: "01",
    slug: "joint-arthritis-care",
    shortTitle: "Joint & Arthritis Care",
    title: "Joint & Arthritis Care",
    tagline: "Move freely, without letting joint pain define your age.",
    subtitle: "Knee · Hip · Arthritis · Replacements",
    summary:
      "Targeted physiotherapy to reduce joint pain, restore smooth mobility, ease stiffness, and guide confident recovery before and after joint replacement surgery.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-bone-joint-health.jpg",
    imageAlt: "Mature adult performing gentle knee and joint mobility exercises in soft light",
    highlights: ["Arthritis Relief", "Joint Mobility", "Pre & Post-Op Care"],
    items: [
      { title: "Knee pain management", description: "Targeted strengthening and alignment care to offload painful knees during walking and stairs." },
      { title: "Hip pain management", description: "Gentle joint mobilisation and deep hip stability exercises for smoother stride and sitting comfort." },
      { title: "Shoulder pain and frozen shoulder", description: "Staged mobility and soft-tissue therapy to restore pain-free reaching and dressing." },
      { title: "Osteoarthritis rehabilitation", description: "Evidence-based joint-friendly loading to lubricate cartilage and ease everyday discomfort." },
      { title: "Rheumatoid arthritis rehabilitation", description: "Paced, low-impact movement routines designed to protect joints during flare-ups and calm phases." },
      { title: "Joint stiffness", description: "Simple morning mobility flows that loosen stiff joints and improve range of motion." },
      { title: "Reduced joint mobility", description: "Hands-on mobilisation paired with active stretching to regain comfortable movement." },
      { title: "Knee replacement rehabilitation", description: "Structured post-surgical strengthening, bending, and gait training back to active daily life." },
      { title: "Hip replacement rehabilitation", description: "Safe progressive recovery focused on hip stability, walking confidence, and precautions." },
      { title: "Pre-operative and post-operative rehabilitation", description: "Prehab conditioning before surgery and guided milestones afterward for faster recovery." },
    ],
  },
  {
    number: "02",
    slug: "muscle-strength-functional-fitness",
    shortTitle: "Muscle Strength & Fitness",
    title: "Muscle Strength & Functional Fitness",
    tagline: "Because strength is not just for the young.",
    subtitle: "Sarcopenia · Strength · Stamina",
    summary:
      "Safe, progressive resistance and functional fitness programmes designed to rebuild muscle mass, boost everyday energy, and keep stairs, chairs, and daily tasks effortless.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/stock/strength-gym.jpg",
    imageAlt: "Strength training and functional fitness equipment representing healthy ageing strength",
    highlights: ["Sarcopenia Care", "Functional Strength", "Age-Safe Training"],
    items: [
      { title: "Age-related muscle loss (Sarcopenia)", description: "Progressive resistance plans specifically designed to rebuild and preserve lean muscle mass." },
      { title: "Muscle weakness", description: "Supervised strengthening targeting major leg, hip, core, and upper-body muscle groups." },
      { title: "Reduced stamina", description: "Gradual conditioning routines that restore energy for outings, chores, and travel." },
      { title: "Strength training", description: "Joint-safe resistance exercises scaled carefully to your current comfort and ability." },
      { title: "Resistance training", description: "Bands, light weights, and bodyweight movements to improve force and bone-muscle health." },
      { title: "Functional fitness", description: "Real-world movement patterns that translate directly into easier daily living." },
      { title: "Muscle endurance", description: "Sustained activity training so you can walk, stand, and enjoy hobbies without tiring quickly." },
      { title: "Difficulty climbing stairs", description: "Targeted quadriceps and glute power drills for steadier, confident stair climbing." },
      { title: "Difficulty standing from a chair", description: "Sit-to-stand strengthening mechanics that protect knees and lower back." },
      { title: "Difficulty lifting everyday objects", description: "Practical upper-body and core control for groceries, bags, and household tasks." },
      { title: "Age-appropriate fitness programmes", description: "Individualised exercise plans built respectfully around your pace and goals." },
    ],
  },
  {
    number: "03",
    slug: "balance-fall-prevention",
    shortTitle: "Balance & Fall Prevention",
    title: "Balance & Fall Prevention",
    tagline: "Stay steady. Stay confident.",
    subtitle: "Balance · Vertigo · Gait confidence",
    summary:
      "Comprehensive balance screening, vestibular rehabilitation, gait training, and practical home safety education to prevent falls and restore fearless walking.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-fitness-active-ageing.jpg",
    imageAlt: "Senior adult performing calm standing balance stretch in sunlit garden studio",
    highlights: ["Fall Risk Screening", "Vestibular Rehab", "Gait Confidence"],
    items: [
      { title: "Balance assessment", description: "Objective screening of static and dynamic balance to identify specific stability needs." },
      { title: "Fall risk assessment", description: "Evaluating strength, stride, reflexes, and daily habits to reduce fall risk proactively." },
      { title: "Fall prevention programmes", description: "Progressive stability drills that build quick protective reactions and sure footing." },
      { title: "Walking difficulties", description: "Targeted gait retraining for smoother, safer, more efficient walking." },
      { title: "Fear of falling", description: "Supportive confidence-building exercises that help you move independently again." },
      { title: "Coordination training", description: "Multi-directional step and eye-hand drills to sharpen body awareness." },
      { title: "Vestibular rehabilitation", description: "Specialised gaze-stabilisation and balance therapy for inner-ear balance issues." },
      { title: "Dizziness and vertigo rehabilitation", description: "Evidence-based repositioning and habituation strategies for spinning or unsteadiness." },
      { title: "Gait assessment", description: "Detailed observation of step symmetry, speed, and posture to guide targeted care." },
      { title: "Walking confidence", description: "Real-world outdoor, uneven-surface, and turning practice for confident independence." },
      { title: "Home fall-prevention education", description: "Practical tips on lighting, rugs, bathroom grab-bars, and safe footwear." },
    ],
  },
  {
    number: "04",
    slug: "spine-posture-pain-management",
    shortTitle: "Spine, Posture & Pain",
    title: "Spine, Posture & Pain Management",
    tagline: "Stand taller. Move better.",
    subtitle: "Back · Neck · Sciatica · Posture",
    summary:
      "Root-cause spine physiotherapy addressing spondylosis, sciatica, stiffness, and age-related postural changes so you can stand taller and live with lasting comfort.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-pain-management.jpg",
    imageAlt: "Gentle neck and shoulder stretching session in serene sunlit room",
    highlights: ["Spondylosis Care", "Sciatica Relief", "Posture Alignment"],
    items: [
      { title: "Neck pain", description: "Gentle cervical mobilisation and muscle release to ease everyday neck tension." },
      { title: "Lower back pain", description: "Core stabilisation and pain-relief therapy for acute or recurring lumbar pain." },
      { title: "Sciatica", description: "Nerve-calming glides, positioning guidance, and targeted spine rehabilitation." },
      { title: "Cervical spondylosis", description: "Safe neck strengthening and ergonomic habits to ease wear-and-tear discomfort." },
      { title: "Lumbar spondylosis", description: "Mobility and lumbar support exercises to reduce morning stiffness and ache." },
      { title: "Rounded shoulders", description: "Chest opening and upper-back strengthening to restore upright, open posture." },
      { title: "Age-related postural changes", description: "Targeted alignment training to counter forward-stooping habits safely." },
      { title: "Spinal stiffness", description: "Controlled thoracic and lumbar mobility flows for smoother turning and bending." },
      { title: "Chronic muscular pain", description: "Compassionate pacing, myofascial release, and gentle strengthening." },
      { title: "Posture correction", description: "Practical cues for sitting, standing, sleeping, and walking taller." },
      { title: "Ergonomic education", description: "Simple chair, pillow, and daily-routine tweaks to protect your spine." },
      { title: "Spinal mobility exercises", description: "Guided movements keeping your entire spine supple and resilient." },
    ],
  },
  {
    number: "05",
    slug: "bone-health-osteoporosis",
    shortTitle: "Bone Health & Osteoporosis",
    title: "Bone Health & Osteoporosis",
    tagline: "Stronger bones for a stronger tomorrow.",
    subtitle: "Osteoporosis · Osteopenia · Fractures",
    summary:
      "Spine-safe weight-bearing exercise, fracture recovery, and preventive bone-health education designed to protect bone density and keep you active and resilient.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/menopause-perimenopause-care.jpg",
    imageAlt: "Graceful mature adult smiling in sunlit linen room representing lifelong bone wellness",
    highlights: ["Spine-Safe Loading", "Fracture Rehab", "Bone Education"],
    items: [
      { title: "Osteoporosis rehabilitation", description: "Carefully dosed weight-bearing and posture training tailored for fragile bones." },
      { title: "Osteopenia management", description: "Proactive resistance exercise to slow bone loss and protect long-term strength." },
      { title: "Bone health assessment and education", description: "Clear guidance on safe movement, risk factors, and strengthening habits." },
      { title: "Weight-bearing exercises", description: "Low-impact loading drills that stimulate healthy bone remodeling safely." },
      { title: "Bone-strengthening exercise programmes", description: "Structured progressive routines targeting hips, spine, and wrists." },
      { title: "Fracture rehabilitation", description: "Gentle mobilisation and strength rebuilding once bone healing is cleared." },
      { title: "Vertebral compression fracture rehabilitation", description: "Extension-focused posture care and safe daily mechanics to protect the spine." },
      { title: "Fall and fracture prevention", description: "Combining balance drills with strength work to lower fracture risk." },
      { title: "Safe movement training", description: "Teaching safe bending, twisting, and lifting patterns for everyday protection." },
      { title: "Calcium and vitamin D awareness", description: "Everyday lifestyle education supporting bone nutrition alongside medical care." },
    ],
  },
  {
    number: "06",
    slug: "functional-independence",
    shortTitle: "Functional Independence",
    title: "Functional Independence",
    tagline: "The ability to do everyday things is a privilege worth protecting.",
    subtitle: "Floor-sitting · Stairs · Daily living",
    summary:
      "One of our strongest differentiating services tailored for Indian families — training floor-sitting, getting up, stair climbing, hand grip, transfers, and caregiver confidence.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/care-modes/home-visit.jpg",
    imageAlt: "Physiotherapist supporting functional independence and daily movement at home",
    highlights: ["Floor-Sitting Training", "Indian Family Focus", "Caregiver Support"],
    items: [
      { title: "Floor-sitting and getting-up training", description: "Safe, step-by-step strategies for sitting comfortably on the floor and rising independently." },
      { title: "Stair-climbing training", description: "Building leg strength, rhythm, and handrail confidence for home stairs." },
      { title: "Walking rehabilitation", description: "Endurance and stride training for indoor rooms and neighbourhood walks." },
      { title: "Bed mobility", description: "Easier, safer techniques for rolling, sitting up, and getting out of bed." },
      { title: "Chair transfer training", description: "Practical body mechanics for rising steadily from sofas, dining chairs, and commodes." },
      { title: "Daily activity rehabilitation", description: "Task-specific practice for cooking, bathing, dressing, and prayer routines." },
      { title: "Self-care independence", description: "Restoring dignity and confidence in personal everyday routines." },
      { title: "Hand grip strengthening", description: "Targeted drills for opening jars, holding utensils, and steady grip." },
      { title: "Finger mobility", description: "Fine-motor exercises for buttoning, writing, and household tasks." },
      { title: "Functional movement training", description: "Reaching, bending, and carrying movements scaled to real life." },
      { title: "Home accessibility assessment", description: "Practical room-by-room recommendations to make movement easier and safer." },
      { title: "Caregiver education", description: "Teaching family members safe assisting techniques that protect both loved ones." },
    ],
  },
  {
    number: "07",
    slug: "heart-lung-stamina-care",
    shortTitle: "Heart, Lung & Stamina",
    title: "Heart, Lung & Stamina Care",
    tagline: "Build the stamina to enjoy life.",
    subtitle: "Cardiac · Pulmonary · Endurance",
    summary:
      "Medically cleared cardiac and pulmonary rehabilitation, breathing retraining, and gentle aerobic conditioning to rebuild endurance, ease breathlessness, and support recovery after illness.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/stock/active-life.jpg",
    imageAlt: "Active outdoor breathing and walking fitness representing heart and lung stamina",
    highlights: ["Cardiac & Pulmonary", "Breathing Therapy", "Post-Hospital Recovery"],
    items: [
      { title: "Cardiac rehabilitation with medical clearance", description: "Carefully monitored, paced exercise programmes coordinated with your physician." },
      { title: "Pulmonary rehabilitation", description: "Breathing mechanics and endurance training for smoother daily activity." },
      { title: "Breathing exercises", description: "Diaphragmatic and pursed-lip breathing techniques to calm breathlessness." },
      { title: "Breathlessness management", description: "Energy-conservation and pacing strategies for stairs and household tasks." },
      { title: "Reduced endurance", description: "Gradual, encouraging stamina plans to help you stay active longer." },
      { title: "Walking endurance training", description: "Structured progression from short indoor walks to longer outdoor outings." },
      { title: "Aerobic fitness", description: "Low-impact heart-healthy movement scaled safely to your vital signs." },
      { title: "Post-hospitalisation rehabilitation", description: "Gentle reconditioning to rebuild strength and energy after discharge." },
      { title: "Fatigue management", description: "Smart rest-activity balance so everyday days feel lighter and more steady." },
      { title: "Medically supervised exercise programmes", description: "Safe monitoring and progression tailored to your health profile." },
    ],
  },
  {
    number: "08",
    slug: "brain-neurological-health",
    shortTitle: "Brain & Neurological Health",
    title: "Brain & Neurological Health",
    tagline: "Keep the mind and body moving.",
    subtitle: "Stroke · Parkinson's · Robotic & AI",
    summary:
      "Advanced neuro-physiotherapy blending compassionate hands-on care with robotic and AI-assisted technologies to restore movement, coordination, hand function, and independence.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-neurological-rehabilitation.jpg",
    imageAlt: "Physiotherapist assisting balance and gait neurological rehabilitation in clinic",
    highlights: ["Stroke & Parkinson's", "Cognitive-Motor", "Robotic & AI Rehab"],
    items: [
      { title: "Stroke rehabilitation", description: "Goal-driven neuroplasticity training to rebuild strength, gait, and arm use." },
      { title: "Parkinson's rehabilitation", description: "Cueing, big-movement, and balance drills supporting smoother mobility." },
      { title: "Neurological weakness", description: "Targeted muscle activation and functional retraining after nerve or brain events." },
      { title: "Tremor-related functional difficulties", description: "Adaptive strategies and control exercises to make daily tasks steadier." },
      { title: "Coordination exercises", description: "Rhythmic multi-limb practice to sharpen timing and control." },
      { title: "Cognitive-motor training", description: "Dual-task drills engaging attention, memory, and movement together." },
      { title: "Hand function rehabilitation", description: "Grasp, release, and fine-motor training for everyday self-reliance." },
      { title: "Neuromuscular rehabilitation", description: "Re-educating nerve-to-muscle communication for stronger, safer motion." },
      { title: "AI-assisted rehabilitation", description: "Smart motion feedback that tracks progress and keeps therapy motivating." },
      { title: "Robotic-assisted rehabilitation where appropriate", description: "Motorised gait and limb support for intensive, consistent repetitions." },
      { title: "Activities of daily living training", description: "Practical task retraining focused on home autonomy and confidence." },
    ],
  },
  {
    number: "09",
    slug: "lifestyle-healthy-ageing",
    shortTitle: "Lifestyle & Healthy Ageing",
    title: "Lifestyle & Healthy Ageing",
    tagline: "Ageing well begins with everyday habits.",
    subtitle: "Metabolic health · Yoga · Sleep · Diet",
    summary:
      "Holistic healthy-ageing guidance uniting exercise programmes for diabetes and blood pressure, qualified nutrition counselling, therapeutic yoga, sleep hygiene, and mental well-being.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/lifestyle-nutrition-preventive-health.jpg",
    imageAlt: "Wholesome Indian vegetarian wellness bowl in morning light representing healthy ageing",
    highlights: ["Metabolic Wellness", "Yoga & Sleep", "Preventive Care"],
    items: [
      { title: "Weight management", description: "Sustainable, joint-friendly movement plans supporting healthy body composition." },
      { title: "Diabetes exercise programmes", description: "Structured strength and aerobic routines to support blood sugar control." },
      { title: "Blood pressure-friendly fitness", description: "Safe, steady activity guidelines designed for cardiovascular calm." },
      { title: "Cholesterol management through lifestyle support", description: "Consistent movement and daily habit coaching alongside medical advice." },
      { title: "Sleep hygiene", description: "Restorative evening routines and gentle movement for deeper sleep." },
      { title: "Stress management", description: "Breathing and relaxation strategies to ease everyday tension." },
      { title: "Nutrition counselling through qualified dietitians", description: "Culturally practical diet support suited to Indian households." },
      { title: "Therapeutic yoga", description: "Physiotherapist-guided gentle yoga respecting joints and spine." },
      { title: "Mental wellbeing support", description: "Uplifting movement and supportive routines for emotional resilience." },
      { title: "Healthy ageing education", description: "Practical preventive insights to stay sharp, active, and independent." },
      { title: "Preventive health assessments", description: "Baseline mobility, strength, and balance check-ups to stay ahead." },
    ],
  },
];

export function getAgeWellBySlug(slug: string): AgeWellCategory | undefined {
  return AGEWELL_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getAgeWellSlugs(): string[] {
  return AGEWELL_CATEGORIES.map((cat) => cat.slug);
}

export const AGEWELL_POOL: string[] = AGEWELL_CATEGORIES.map((c) => c.image).concat([
  "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/care-modes/in-clinic.jpg",
  "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/care-modes/tele-rehab.jpg",
  "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/personalised-womens-health-programs.jpg",
  "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/stock/flexibility.jpg",
]);

export function pickAgeWellSlideImage(
  text: string,
  used: Set<string>,
  idx: number,
  prev: string
): string {
  const lower = text.toLowerCase();
  const preferred: string[] = [];

  if (/(knee|hip|shoulder|arthritis|joint|replacement)/.test(lower))
    preferred.push(AGEWELL_CATEGORIES[0].image);
  if (/(sarcopenia|muscle|strength|resistance|stamina|chair|lift|stair)/.test(lower))
    preferred.push(AGEWELL_CATEGORIES[1].image);
  if (/(balance|fall|vertigo|dizz|vestibular|gait|walk|coord)/.test(lower))
    preferred.push(AGEWELL_CATEGORIES[2].image);
  if (/(spine|neck|back|sciatica|spondylosis|posture|ergonom)/.test(lower))
    preferred.push(AGEWELL_CATEGORIES[3].image);
  if (/(bone|osteoporos|osteopen|fracture|calcium|vitamin d)/.test(lower))
    preferred.push(AGEWELL_CATEGORIES[4].image);
  if (/(floor|bed|transfer|caregiver|home|self-care|grip|finger|daily)/.test(lower))
    preferred.push(AGEWELL_CATEGORIES[5].image);
  if (/(heart|cardiac|lung|pulmonary|breath|aerobic|fatigue|hospital)/.test(lower))
    preferred.push(AGEWELL_CATEGORIES[6].image);
  if (/(stroke|parkinson|neuro|tremor|cognitive|robotic|ai-assisted)/.test(lower))
    preferred.push(AGEWELL_CATEGORIES[7].image);
  if (/(diabetes|blood pressure|cholesterol|sleep|stress|nutrition|diet|yoga|mental)/.test(lower))
    preferred.push(AGEWELL_CATEGORIES[8].image);

  const freshMatch = preferred.find((img) => !used.has(img) && img !== prev);
  if (freshMatch) {
    used.add(freshMatch);
    return freshMatch;
  }

  const freshAny = AGEWELL_POOL.find((img) => !used.has(img) && img !== prev);
  if (freshAny) {
    used.add(freshAny);
    return freshAny;
  }

  const fallback =
    preferred.find((img) => img !== prev) ??
    AGEWELL_POOL[idx % AGEWELL_POOL.length];
  return fallback === prev
    ? AGEWELL_POOL[(idx + 1) % AGEWELL_POOL.length]
    : fallback;
}
