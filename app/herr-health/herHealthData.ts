export interface HerHealthSubItem {
  title: string;
  description: string;
  tag?: string;
}

export interface HerHealthSubGroup {
  name: string;
  description?: string;
  items: HerHealthSubItem[];
}

export interface HerHealthProgram {
  name: string;
  focus: string;
  description: string;
  relatedSlug?: string;
}

export interface HerHealthCategory {
  number: string;
  slug: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  accent: string;
  highlights?: string[];
  groups: HerHealthSubGroup[];
  programs?: HerHealthProgram[];
}

export const HER_HEALTH_CATEGORIES: HerHealthCategory[] = [
  {
    number: "01",
    slug: "hormonal-reproductive-health",
    shortTitle: "Her Hormonal Health",
    title: "Women's Hormonal & Reproductive Health",
    subtitle: "PCOS · Periods · Hormonal changes",
    summary:
      "Evidence-based physiotherapy and lifestyle care designed to support menstrual comfort, endocrine balance, fertility wellness, and hormonal transitions at every stage.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/hormonal-reproductive-health.jpg",
    imageAlt: "Woman stretching joyfully in warm sunlit studio representing hormonal and reproductive wellness",
    accent: "#1f4e3d",
    highlights: ["PCOS & PCOD Support", "Cycle Comfort", "Fertility Wellness"],
    groups: [
      {
        name: "Hormonal & Cycle Care",
        items: [
          {
            title: "PCOS & PCOD management",
            description: "Structured exercise, insulin-sensitivity training, and lifestyle physiotherapy tailored for PCOS/PCOD.",
          },
          {
            title: "Menstrual pain and cramps",
            description: "Gentle pelvic mobility, breathing techniques, and targeted therapy to ease period discomfort.",
          },
          {
            title: "Irregular menstrual cycles",
            description: "Holistic movement and stress-regulation routines that support healthier, more regular cycles.",
          },
          {
            title: "PMS management",
            description: "Evidence-backed movement, relaxation, and recovery strategies to manage premenstrual symptoms.",
          },
          {
            title: "Hormonal health support",
            description: "Individualised physiotherapy programs aligned with your body's natural hormonal rhythms.",
          },
          {
            title: "Endometriosis-related pain management",
            description: "Compassionate pelvic relaxation, myofascial release, and gentle pacing for endometriosis pain.",
          },
          {
            title: "Pelvic pain management",
            description: "Targeted assessment and soft-tissue care to relieve acute or recurring pelvic discomfort.",
          },
          {
            title: "Fertility wellness support",
            description: "Low-stress movement, pelvic circulation, and nervous-system calming to support fertility health.",
          },
          {
            title: "Preconception fitness",
            description: "Strength, core, and pelvic readiness programs to prepare your body thoughtfully before pregnancy.",
          },
          {
            title: "Weight management associated with hormonal changes",
            description: "Sustainable strength and metabolic fitness designed around hormonal weight shifts.",
          },
        ],
      },
    ],
  },
  {
    number: "02",
    slug: "pre-pregnancy-antenatal-care",
    shortTitle: "Her Pregnancy",
    title: "Pre-Pregnancy & Antenatal Care",
    subtitle: "Preconception · Antenatal care",
    summary:
      "Safe, trimester-specific physiotherapy to help you stay strong, comfortable, mobile, and confidently prepared for birth from preconception through delivery.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/pre-pregnancy-antenatal-care.jpg",
    imageAlt: "Expectant mother in serene sunlit room representing pre-pregnancy and antenatal care",
    accent: "#2d5a47",
    highlights: ["Trimester-Safe Fitness", "Birth Prep", "Back & Pelvic Relief"],
    groups: [
      {
        name: "Antenatal & Birth Preparation",
        items: [
          {
            title: "Pre-pregnancy body preparation",
            description: "Core stability, pelvic alignment, and endurance building before you conceive.",
          },
          {
            title: "Antenatal exercise programs",
            description: "Supervised, pregnancy-safe exercise plans tailored to your health and comfort.",
          },
          {
            title: "Pregnancy fitness",
            description: "Guided strength, mobility, and stamina routines to feel energised across pregnancy.",
          },
          {
            title: "Trimester-specific exercises",
            description: "Adapted movements for first, second, and third trimester physiological changes.",
          },
          {
            title: "Pregnancy weight management",
            description: "Healthy, balanced physical activity to support optimal weight gain during pregnancy.",
          },
          {
            title: "Pregnancy-related back pain",
            description: "Hands-on relief and targeted stabilisation to ease lower and upper back strain.",
          },
          {
            title: "Sciatica during pregnancy",
            description: "Gentle nerve glides, positioning guidance, and pelvic support for sciatic nerve relief.",
          },
          {
            title: "Pelvic girdle pain",
            description: "Stabilising exercises and ergonomic coaching to reduce SPD and SI-joint discomfort.",
          },
          {
            title: "Neck and shoulder pain",
            description: "Postural relief and soft-tissue therapy for upper-body tension during pregnancy.",
          },
          {
            title: "Pregnancy-related swelling management",
            description: "Circulation exercises, elevation guidance, and lymphatic techniques for oedema relief.",
          },
          {
            title: "Breathing exercises",
            description: "Diaphragmatic and calming breathwork for stamina, comfort, and labour readiness.",
          },
          {
            title: "Labour preparation",
            description: "Active birth positions, relaxation skills, and movement drills for smoother labour.",
          },
          {
            title: "Birth preparation and education",
            description: "Practical guidance on what to expect, partner support, and confident birthing habits.",
          },
          {
            title: "Pelvic floor preparation",
            description: "Learning both strengthening and timely relaxation of the pelvic floor before birth.",
          },
          {
            title: "Posture correction",
            description: "Adapting alignment safely as your centre of gravity shifts week by week.",
          },
          {
            title: "Pregnancy mobility and flexibility",
            description: "Gentle stretching and hip mobility routines to keep your body moving with ease.",
          },
        ],
      },
    ],
  },
  {
    number: "03",
    slug: "post-pregnancy-postpartum-recovery",
    shortTitle: "Her Postpartum",
    title: "Post-Pregnancy & Postpartum Recovery",
    subtitle: "Motherhood · Recovery",
    summary:
      "One of the strongest verticals of Herr Health — dedicated physical recovery, emotional wellness, and practical motherhood ergonomics to help new mothers heal deeply and thrive.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/post-pregnancy-postpartum-recovery.jpg",
    imageAlt: "Mother gently holding her newborn baby in warm soft light representing postpartum recovery",
    accent: "#1b4332",
    highlights: ["Physical Recovery", "Emotional Wellness", "Motherhood & Lifestyle"],
    groups: [
      {
        name: "Physical recovery",
        description: "Rebuilding core strength, pelvic stability, scar mobility, and pain-free energy after childbirth.",
        items: [
          { title: "Postpartum rehabilitation", description: "Comprehensive staged recovery guided by a women's health physiotherapist." },
          { title: "C-section recovery", description: "Safe, progressive healing support for posture, core, and daily movement after C-section." },
          { title: "Normal delivery recovery", description: "Gentle perineal, pelvic floor, and abdominal restoration after vaginal birth." },
          { title: "C-section scar rehabilitation after healing", description: "Scar desensitisation and gentle mobilisation to reduce tightness and discomfort." },
          { title: "Mommy pouch management", description: "Deep core activation and breath-coordinated exercises to restore abdominal tone." },
          { title: "Diastasis recti rehabilitation", description: "Assessment and progressive closure-support programs for abdominal separation." },
          { title: "Core muscle strengthening", description: "Rebuilding transverse abdominis and deep stabilisers safely and effectively." },
          { title: "Abdominal muscle recovery", description: "Restoring strength, pressure control, and confidence in your midsection." },
          { title: "Pelvic floor recovery", description: "Individualised pelvic floor retraining for strength, endurance, and support." },
          { title: "Postpartum weight management", description: "Gradual, sustainable fitness plans designed for recovering mothers." },
          { title: "Pregnancy-related weight retention", description: "Targeted strength and lifestyle strategies to address lingering postpartum weight." },
          { title: "Postpartum back and neck pain", description: "Pain relief and ergonomic adjustments for carrying, feeding, and sleepless nights." },
          { title: "Wrist pain and mommy thumb", description: "Targeted therapy and bracing guidance for De Quervain's and wrist strain." },
          { title: "Breastfeeding posture correction", description: "Simple postural setups to protect your neck, upper back, and shoulders." },
          { title: "Shoulder pain", description: "Mobility and strengthening care to relieve rounded-shoulder tension." },
          { title: "Postpartum fatigue and physical deconditioning", description: "Energy-friendly pacing and gentle reconditioning to rebuild stamina." },
          { title: "Return to exercise and fitness", description: "Clear milestones to safely return to running, gym workouts, and sports." },
          { title: "Return to work rehabilitation", description: "Ergonomic readiness and strength plans for transitioning back to work." },
          { title: "Postpartum mobility and flexibility", description: "Restorative stretching to release tightness across hips, back, and chest." },
        ],
      },
      {
        name: "Emotional & mental wellness",
        description: "Compassionate support, breathwork, and trusted referrals as you adjust to motherhood.",
        items: [
          { title: "Postpartum depression support and referral", description: "Sensitive screening support, gentle care, and connections to specialist professionals." },
          { title: "Postpartum anxiety support", description: "Grounding breathwork and calming routines alongside appropriate referrals." },
          { title: "Baby blues awareness", description: "Reassuring education to help mothers and families recognise normal vs persistent shifts." },
          { title: "Emotional well-being after childbirth", description: "A safe, supportive space centred on whole-person maternal recovery." },
          { title: "Sleep and recovery education", description: "Practical rest strategies to maximise recovery even with interrupted nights." },
          { title: "Motherhood adjustment support", description: "Gentle pacing and habit guidance for navigating new daily demands." },
          { title: "Body image and confidence", description: "Empowering movement focused on capability, strength, and self-compassion." },
          { title: "Stress management", description: "Evidence-informed relaxation tools for everyday maternal overwhelm." },
          { title: "Relaxation and breathing therapy", description: "Restorative breathwork to calm the nervous system and ease physical tension." },
          { title: "Mental health professional referrals", description: "Trusted pathways to psychologists and counsellors when specialist care helps." },
        ],
      },
      {
        name: "Motherhood & lifestyle",
        description: "Practical daily ergonomics, family education, and holistic nutrition guidance.",
        items: [
          { title: "Breastfeeding ergonomics", description: "Comfort-first positioning to reduce strain on neck, wrists, and lower back." },
          { title: "Baby lifting and carrying techniques", description: "Joint-safe lifting mechanics as your baby grows heavier." },
          { title: "Feeding posture correction", description: "Supportive seated setups for both bottle and breastfeeding sessions." },
          { title: "Mother-baby fitness sessions", description: "Gentle, bonding movement sessions designed for mums with their little ones." },
          { title: "Postpartum nutrition guidance", description: "Recovery-focused nutrition education through qualified professionals." },
          { title: "Lactation consultant referrals", description: "Connecting families with trusted lactation specialists when needed." },
          { title: "Postpartum lifestyle management", description: "Realistic routines that balance recovery, baby care, and personal well-being." },
          { title: "Husband and family education sessions", description: "Practical ways partners and family can actively support postpartum recovery." },
        ],
      },
    ],
  },
  {
    number: "04",
    slug: "pelvic-floor-intimate-health",
    shortTitle: "Her Pelvic Health",
    title: "Pelvic Floor & Intimate Health",
    subtitle: "Bladder · Intimate wellness",
    summary:
      "Private, respectful, and specialised pelvic floor rehabilitation to restore bladder and bowel control, relieve pelvic pain, and support intimate well-being at every age.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/pelvic-floor-intimate-health.svg",
    imageAlt: "Minimalist warm botanical wellness art representing pelvic floor and intimate health",
    accent: "#3a5a40",
    highlights: ["Discreet 1-on-1 Care", "Bladder Control", "Biofeedback Training"],
    groups: [
      {
        name: "Pelvic Floor & Intimate Care",
        items: [
          { title: "Pelvic floor rehabilitation", description: "Dedicated assessment and personalised pelvic muscle therapy in a private setting." },
          { title: "Pelvic floor muscle weakness", description: "Progressive strength and coordination training to restore pelvic support." },
          { title: "Urinary incontinence", description: "Targeted rehabilitation to regain confident daily bladder control." },
          { title: "Stress urinary incontinence", description: "Training pelvic floor timing to prevent leaks during coughing, sneezing, or exercise." },
          { title: "Urge urinary incontinence", description: "Bladder calming strategies and muscle retraining for sudden urgency." },
          { title: "Frequent urination", description: "Habit assessment and bladder retraining to extend comfortable intervals." },
          { title: "Bladder training", description: "Structured behavioural and pelvic floor guidance for healthier bladder habits." },
          { title: "Bowel incontinence rehabilitation", description: "Compassionate neuromuscular retraining for improved bowel control." },
          { title: "Pelvic organ prolapse rehabilitation", description: "Pressure management and strengthening to reduce prolapse symptoms." },
          { title: "Cystocele rehabilitation", description: "Targeted pelvic support exercises for anterior vaginal wall prolapse." },
          { title: "Rectocele rehabilitation", description: "Safe strengthening and bowel-habit coaching for posterior wall support." },
          { title: "Uterine prolapse support", description: "Conservative physiotherapy strategies to support comfort and daily activity." },
          { title: "Pain during intercourse (dyspareunia)", description: "Gentle myofascial release, relaxation, and pacing in a respectful environment." },
          { title: "Vaginismus rehabilitation", description: "Trauma-informed pelvic down-training, breathwork, and progressive relaxation." },
          { title: "Chronic pelvic pain", description: "Whole-body assessment and calm nervous-system retraining for persistent pain." },
          { title: "Pelvic muscle relaxation", description: "Down-training overactive pelvic muscles to ease tension and discomfort." },
          { title: "Kegel training", description: "Ensuring accurate technique, endurance, and coordination — not just squeezing." },
          { title: "Pelvic floor biofeedback", description: "Objective real-time feedback to help you activate and relax effectively." },
          { title: "Intimate health education", description: "Clear, stigma-free answers about pelvic anatomy and lifelong care." },
          { title: "Post-delivery pelvic rehabilitation", description: "Early and late postpartum pelvic recovery for comfort and confidence." },
          { title: "Post-menopausal pelvic rehabilitation", description: "Supporting tissue health, strength, and bladder control through menopause." },
        ],
      },
    ],
  },
  {
    number: "05",
    slug: "menopause-perimenopause-care",
    shortTitle: "Her Menopause",
    title: "Menopause & Perimenopause Care",
    subtitle: "Transition · Strength · Vitality",
    summary:
      "Empowering care for midlife transitions — preserving bone density, muscle strength, joint comfort, pelvic health, sleep quality, and emotional resilience.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/menopause-perimenopause-care.jpg",
    imageAlt: "Confident mature woman smiling in soft natural light representing menopause wellness",
    accent: "#2f5244",
    highlights: ["Bone & Muscle Health", "Joint Relief", "Healthy Midlife"],
    groups: [
      {
        name: "Perimenopause & Menopause Support",
        items: [
          { title: "Perimenopause wellness programs", description: "Proactive strength, mobility, and lifestyle plans during early hormonal shifts." },
          { title: "Menopause rehabilitation", description: "Tailored physiotherapy addressing musculoskeletal and pelvic changes." },
          { title: "Menopause-related weight management", description: "Resistance-led programs designed to support metabolism and body composition." },
          { title: "Muscle loss management", description: "Progressive strength training to preserve lean muscle mass and vitality." },
          { title: "Bone density and bone health", description: "Safe weight-bearing and impact exercises to stimulate stronger bones." },
          { title: "Osteoporosis prevention and management", description: "Spine-safe strengthening, posture, and fall-risk reduction strategies." },
          { title: "Joint pain management", description: "Targeted mobility and strengthening to ease hormonal joint stiffness." },
          { title: "Hot flash coping strategies", description: "Paced breathing, cooling habits, and activity adjustments for daily comfort." },
          { title: "Sleep wellness", description: "Evening movement, breathwork, and routine support for deeper rest." },
          { title: "Fatigue management", description: "Smart energy pacing and restorative exercise to rebuild stamina." },
          { title: "Pelvic floor strengthening", description: "Protecting pelvic support and comfort through midlife hormonal changes." },
          { title: "Bladder control rehabilitation", description: "Practical retraining for urgency, frequency, or leakage concerns." },
          { title: "Balance and fall prevention", description: "Targeted balance drills to build steady confidence in daily movement." },
          { title: "Posture correction", description: "Spinal alignment and upper-back strengthening for tall, comfortable posture." },
          { title: "Strength training", description: "Supervised progressive resistance built specifically for women 40+." },
          { title: "Mobility improvement", description: "Joint-friendly stretching and flow routines for smooth, pain-free motion." },
          { title: "Emotional wellness support", description: "Mindful movement and supportive care through midlife changes." },
          { title: "Lifestyle and nutrition guidance", description: "Evidence-based nutrition referrals and sustainable healthy habits." },
        ],
      },
    ],
  },
  {
    number: "06",
    slug: "womens-pain-management",
    shortTitle: "Her Pain Relief",
    title: "Women's Pain Management",
    subtitle: "Neck · Back · Joints · Chronic pain",
    summary:
      "Root-cause physiotherapy combining manual therapy, posture correction, movement retraining, and modern modalities to bring lasting relief from everyday and chronic pain.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-pain-management.jpg",
    imageAlt: "Woman relaxing peacefully in warm studio lighting representing pain relief physiotherapy",
    accent: "#285943",
    highlights: ["Manual Therapy", "Chronic Pain Care", "Postural Relief"],
    groups: [
      {
        name: "Pain Relief & Rehabilitation",
        items: [
          { title: "Neck pain", description: "Targeted mobilisation and ergonomic care for cervical stiffness and tension." },
          { title: "Back pain", description: "Individualised movement therapy to ease upper and mid-back discomfort." },
          { title: "Lower back pain", description: "Core stabilisation and hands-on relief for acute or recurring low back pain." },
          { title: "Sciatica", description: "Nerve-calming positioning, glides, and lumbar rehabilitation." },
          { title: "Shoulder pain", description: "Rotator cuff strengthening and mobility care for pain-free reaching." },
          { title: "Frozen shoulder", description: "Staged stretching and joint mobilisation to restore full shoulder motion." },
          { title: "Knee pain", description: "Hip-knee-ankle alignment and strength work to offload painful joints." },
          { title: "Hip pain", description: "Targeted glute stability and soft-tissue care for smooth walking and stairs." },
          { title: "Ankle and foot pain", description: "Mobility, stability, and footwear guidance for daily comfort." },
          { title: "Heel pain", description: "Load management and calf-foot strengthening for morning heel pain." },
          { title: "Plantar fasciitis", description: "Evidence-based tissue loading and stretching for lasting heel relief." },
          { title: "Headache and migraine-related physiotherapy", description: "Upper-cervical therapy and tension release for cervicogenic headaches." },
          { title: "Fibromyalgia rehabilitation", description: "Gentle graded movement and nervous-system pacing for widespread pain." },
          { title: "Arthritis management", description: "Joint-friendly strengthening and mobility to keep you active and comfortable." },
          { title: "Joint stiffness", description: "Daily motion routines to ease morning and activity-related stiffness." },
          { title: "Muscle tightness", description: "Myofascial release, stretching, and recovery habits for tight muscles." },
          { title: "Postural pain", description: "Correcting rounded shoulders, forward head, and desk-related strain." },
          { title: "Chronic pain rehabilitation", description: "Compassionate, whole-person care built around sustainable pacing." },
          { title: "Work-from-home related pain", description: "Desk ergonomics and micro-break routines for home and office setups." },
          { title: "Sports injury rehabilitation", description: "Structured return-to-play rehab for active women and athletes." },
        ],
      },
    ],
  },
  {
    number: "07",
    slug: "weight-management-body-transformation",
    shortTitle: "Her Body & Weight",
    title: "Weight Management & Body Transformation",
    subtitle: "Strength · Fat loss · Core",
    summary:
      "Physiotherapist-led, sustainable body transformation built around women's physiology — combining safe strength training, core restoration, and qualified nutrition guidance.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/weight-management-body-transformation.jpg",
    imageAlt: "Woman doing functional strength training in bright natural light representing body transformation",
    accent: "#1f4e3d",
    highlights: ["Sustainable Fat Loss", "Body Composition", "Strength & Core"],
    groups: [
      {
        name: "Body Transformation Programs",
        items: [
          { title: "Healthy weight management", description: "Realistic, science-backed activity plans built for long-term results." },
          { title: "PCOS-related weight management", description: "Strength and low-stress movement tailored for hormonal weight loss." },
          { title: "Post-pregnancy weight management", description: "Safe, progressive postpartum fitness that respects core and pelvic healing." },
          { title: "Menopause-related weight management", description: "Metabolic strength training designed around midlife shifts." },
          { title: "Mommy pouch rehabilitation", description: "Deep abdominal retraining paired with healthy pressure management." },
          { title: "Core strengthening", description: "Functional core workouts that support posture, strength, and stability." },
          { title: "Functional fitness", description: "Real-world strength and movement patterns for everyday confidence." },
          { title: "Fat loss exercise programs", description: "Structured progressive routines combining resistance and conditioning." },
          { title: "Muscle building", description: "Safe hypertrophy and toning programs tailored to women's bodies." },
          { title: "Body composition assessment", description: "Tracking meaningful strength and health markers beyond the scale." },
          { title: "Strength and endurance training", description: "Balanced conditioning to build stamina and athletic resilience." },
          { title: "Lifestyle modification", description: "Practical habit coaching for sleep, daily movement, and consistency." },
          { title: "Nutritional counselling through qualified professionals", description: "Collaborative diet support tailored to your goals and culture." },
          { title: "Sustainable fitness programs", description: "No crash routines — just enjoyable, repeatable progress." },
          { title: "Personalised home exercise programs", description: "Clear, guided routines you can follow easily from home." },
        ],
      },
    ],
  },
  {
    number: "08",
    slug: "adolescent-young-womens-health",
    shortTitle: "Her Youth",
    title: "Adolescent & Young Women's Health",
    subtitle: "Teens · Posture · Sports · Periods",
    summary:
      "Supportive, educational physiotherapy for teenage girls and young women — covering menstrual comfort, healthy posture, scoliosis care, sports safety, and body confidence.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/adolescent-young-womens-health.jpg",
    imageAlt: "Young woman smiling outdoors in soft sunlight representing adolescent and young women's health",
    accent: "#326451",
    highlights: ["Teen Wellness", "Posture & Scoliosis", "Sports Safety"],
    groups: [
      {
        name: "Teen & Young Women's Care",
        items: [
          { title: "Period pain management", description: "Gentle movement and practical comfort tools for school and college days." },
          { title: "PCOS awareness and management", description: "Early, empowering education and active lifestyle habits for PCOS." },
          { title: "Menstrual health education", description: "Clear, stigma-free understanding of cycles and healthy symptoms." },
          { title: "Posture correction", description: "Building strong, confident posture during key growth years." },
          { title: "Text neck and screen-related pain", description: "Relief and study-desk habits for phone and laptop strain." },
          { title: "Scoliosis assessment and rehabilitation", description: "Early screening and tailored curve-friendly strengthening programs." },
          { title: "Backpack-related posture issues", description: "Fit guidance and upper-back strength to protect growing spines." },
          { title: "Sports injury prevention", description: "Warm-up, landing mechanics, and joint stability for young athletes." },
          { title: "Sports rehabilitation", description: "Structured recovery to return safely to school and competitive sports." },
          { title: "Bone health", description: "Active weight-bearing habits that build peak bone mass early in life." },
          { title: "Body image awareness", description: "Positive, strength-first movement that celebrates what bodies can do." },
          { title: "Fitness education", description: "Foundational exercise skills for lifelong confidence and health." },
          { title: "Nutritional guidance", description: "Balanced nutrition education through qualified professionals." },
          { title: "Stress management", description: "Breathing and relaxation strategies for exam and academic pressure." },
          { title: "Pelvic health education", description: "Age-appropriate awareness about pelvic wellness and core habits." },
        ],
      },
    ],
  },
  {
    number: "09",
    slug: "womens-bone-joint-health",
    shortTitle: "Her Bones & Joints",
    title: "Women's Bone & Joint Health",
    subtitle: "Osteoporosis · Arthritis · Mobility",
    summary:
      "Targeted strengthening, balance training, and joint rehabilitation to protect bone density, reduce stiffness, and keep women strong and independent at every decade.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-bone-joint-health.jpg",
    imageAlt: "Woman walking steadily with grace in sunlit wellness studio representing bone and joint health",
    accent: "#1f4e3d",
    highlights: ["Osteoporosis Care", "Joint Strengthening", "Fall Prevention"],
    groups: [
      {
        name: "Bone & Joint Rehabilitation",
        items: [
          { title: "Osteoporosis management", description: "Spine-safe, weight-bearing programs designed to support bone strength." },
          { title: "Osteopenia management", description: "Early proactive resistance training to slow bone loss." },
          { title: "Arthritis rehabilitation", description: "Gentle joint mobility and strength care to ease pain and stiffness." },
          { title: "Knee strengthening", description: "Targeted muscle support for stairs, walking, and kneeling comfort." },
          { title: "Hip strengthening", description: "Building deep hip stability to protect both hips and lower back." },
          { title: "Bone-strengthening exercises", description: "Progressive loading tailored safely to your bone density profile." },
          { title: "Muscle loss and sarcopenia management", description: "Structured resistance plans to rebuild strength and daily energy." },
          { title: "Balance training", description: "Confidence-building stability drills for indoor and outdoor terrain." },
          { title: "Fall prevention", description: "Practical strength, reaction, and home-safety strategies." },
          { title: "Fracture rehabilitation", description: "Guided mobility and strength restoration after bone healing." },
          { title: "Joint replacement rehabilitation", description: "Comprehensive knee or hip replacement recovery back to daily life." },
          { title: "Functional independence training", description: "Practising everyday transfers, stairs, and reaching with ease." },
          { title: "Post-menopausal strength training", description: "Supervised resistance built specifically for post-menopausal bone health." },
        ],
      },
    ],
  },
  {
    number: "10",
    slug: "womens-mental-emotional-wellness",
    shortTitle: "Her Mind",
    title: "Women's Mental & Emotional Wellness",
    subtitle: "Mindfulness · Sleep · Stress relief",
    summary:
      "Mind-body wellness programs pairing breathwork, therapeutic yoga, sleep hygiene, and relaxation therapy with trusted counselling referrals for holistic emotional balance.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-mental-emotional-wellness.jpg",
    imageAlt: "Woman meditating peacefully by a bright window representing mental and emotional wellness",
    accent: "#3d6b58",
    highlights: ["Mind-Body Care", "Sleep Hygiene", "Stress Relief"],
    groups: [
      {
        name: "Emotional & Mind-Body Wellness",
        items: [
          { title: "Stress management", description: "Practical nervous-system calming tools for busy personal and work lives." },
          { title: "Anxiety management support", description: "Grounding breathwork and gentle somatic movement to ease tension." },
          { title: "Postpartum emotional wellness", description: "Gentle emotional support routines tailored for new mothers." },
          { title: "Menopause-related emotional support", description: "Compassionate mind-body care for mood and energy fluctuations." },
          { title: "Sleep hygiene education", description: "Evidence-informed evening habits for deeper, more restorative sleep." },
          { title: "Mindfulness sessions", description: "Guided presence practices to quiet racing thoughts and reconnect." },
          { title: "Meditation", description: "Simple, approachable meditation routines for daily emotional steadiness." },
          { title: "Therapeutic yoga", description: "Physiotherapist-guided restorative yoga safe for joints and spine." },
          { title: "Breathing exercises", description: "Targeted pranayama and diaphragmatic breathwork for calm and clarity." },
          { title: "Relaxation therapy", description: "Progressive muscle relaxation to release deeply held physical stress." },
          { title: "Self-care programs", description: "Sustainable restorative rituals built around real-world schedules." },
          { title: "Mental health counselling referrals", description: "Warm connections to qualified psychologists and therapists when needed." },
        ],
      },
    ],
  },
  {
    number: "11",
    slug: "lifestyle-nutrition-preventive-health",
    shortTitle: "Her Lifestyle",
    title: "Lifestyle, Nutrition & Preventive Health",
    subtitle: "Nutrition · Preventive care · Healthy ageing",
    summary:
      "Whole-person preventive guidance bringing together personalised health assessments, culturally relevant nutrition education (including Vegetarian and Jain diets), and sustainable habits.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/lifestyle-nutrition-preventive-health.jpg",
    imageAlt: "Nourishing wholesome Indian vegetarian meal bowl in warm natural light representing preventive nutrition",
    accent: "#2d5a47",
    highlights: ["Vegetarian & Jain Plans", "Preventive Care", "Healthy Ageing"],
    groups: [
      {
        name: "Lifestyle & Preventive Nutrition",
        items: [
          { title: "Personalised health assessment", description: "Comprehensive baseline screening of mobility, strength, and lifestyle habits." },
          { title: "Lifestyle assessment", description: "Reviewing sleep, stress, movement, and work routines for practical wins." },
          { title: "Nutritional counselling", description: "Qualified dietary guidance aligned with your health goals." },
          { title: "Hormonal health nutrition support", description: "Food habits supporting steady energy, PCOS, and cycle balance." },
          { title: "Pregnancy nutrition guidance", description: "Thoughtful nourishment awareness across every trimester." },
          { title: "Postpartum nutrition guidance", description: "Recovery-rich meals and hydration guidance for new mothers." },
          { title: "Menopause nutrition guidance", description: "Focusing on protein, calcium, and metabolic wellness through midlife." },
          { title: "Bone health nutrition", description: "Everyday dietary support for calcium, vitamin D, and bone strength." },
          { title: "Vegetarian and Jain diet planning", description: "Culturally respectful, practical meal guidance suited to your kitchen." },
          { title: "Protein intake education", description: "Simple ways to meet daily protein needs for muscle and recovery." },
          { title: "Gut health education", description: "Fibre, hydration, and routine habits that support digestive comfort." },
          { title: "Diabetes lifestyle support", description: "Exercise and habit strategies to support healthy blood sugar control." },
          { title: "Prediabetes management support", description: "Early preventive movement and nutrition steps to turn trends around." },
          { title: "Healthy ageing programs", description: "Long-term habits that protect vitality, mobility, and independence." },
          { title: "Preventive health education", description: "Proactive screening awareness and daily wellness fundamentals." },
          { title: "Sleep and recovery programs", description: "Building restorative rest into busy family and career routines." },
        ],
      },
    ],
  },
  {
    number: "12",
    slug: "womens-surgical-rehabilitation",
    shortTitle: "Her Recovery",
    title: "Women's Surgical Rehabilitation",
    subtitle: "Post-op · Scar care · Lymphedema",
    summary:
      "Gentle, staged post-surgical physiotherapy designed to protect healing tissues, restore scar mobility, manage swelling, and help you return confidently to everyday life.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-surgical-rehabilitation.jpg",
    imageAlt: "Calm supportive physiotherapy rehabilitation setting in soft light representing surgical recovery",
    accent: "#1b4332",
    highlights: ["Post-Op Rehab", "Scar Mobility", "Lymphedema Care"],
    groups: [
      {
        name: "Post-Surgical Care",
        items: [
          { title: "Post-hysterectomy rehabilitation", description: "Safe core, pelvic floor, and mobility rebuilding after hysterectomy." },
          { title: "Post-C-section rehabilitation", description: "Progressive abdominal, posture, and scar-care recovery after delivery." },
          { title: "Post-mastectomy rehabilitation", description: "Gentle shoulder range, posture, and upper-body strength restoration." },
          { title: "Breast cancer rehabilitation", description: "Compassionate fatigue management, mobility, and recovery throughout care." },
          { title: "Lymphedema management", description: "Specialised swelling reduction, movement, and skin-care education." },
          { title: "Post-gynaecological surgery rehabilitation", description: "Tailored recovery to restore pelvic comfort and safe daily lifting." },
          { title: "Post-orthopaedic surgery rehabilitation", description: "Structured rehab after ligament, joint, or fracture surgeries." },
          { title: "Scar mobility rehabilitation", description: "Gentle techniques to soften tight scars and restore tissue glide." },
          { title: "Post-surgical strengthening", description: "Gradual, doctor-aligned strength progression back to full function." },
          { title: "Functional recovery programs", description: "Personalised milestones focused on returning to work, home, and hobbies." },
        ],
      },
    ],
  },
  {
    number: "13",
    slug: "womens-neurological-rehabilitation",
    shortTitle: "Her Neuro Rehab",
    title: "Women's Neurological Rehabilitation",
    subtitle: "Stroke · Gait · Robotic & AI rehab",
    summary:
      "Compassionate, technology-assisted neuro-physiotherapy combining gait training, balance therapy, and modern robotic/AI-assisted modalities to maximise independence.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-neurological-rehabilitation.jpg",
    imageAlt: "Warm empathetic physiotherapy assisted balance session in bright clinic representing neuro rehab",
    accent: "#285943",
    highlights: ["Gait & Balance", "Robotic-Assisted", "Independence"],
    groups: [
      {
        name: "Neurological Recovery",
        items: [
          { title: "Stroke rehabilitation", description: "Goal-driven neuroplasticity training for movement, strength, and daily function." },
          { title: "Parkinson's rehabilitation", description: "Cueing, balance, and big-movement therapy to support mobility and confidence." },
          { title: "Balance and coordination training", description: "Targeted drills to improve stability and reduce fall risk." },
          { title: "Gait rehabilitation", description: "Structured walking retraining for smoother, safer stride patterns." },
          { title: "Neuromuscular rehabilitation", description: "Re-educating nerve-to-muscle communication for better control." },
          { title: "Nerve injury rehabilitation", description: "Gentle activation, sensory care, and functional recovery after nerve injury." },
          { title: "Functional independence training", description: "Task-specific practice for transfers, dressing, and everyday autonomy." },
          { title: "Robotic-assisted rehabilitation where appropriate", description: "Advanced motorised gait and limb support for intensive, consistent reps." },
          { title: "AI-assisted rehabilitation technologies", description: "Smart feedback tools that track progress and personalise therapy." },
          { title: "Age-related neurological rehabilitation", description: "Supportive mobility and cognitive-motor care for older women." },
        ],
      },
    ],
  },
  {
    number: "14",
    slug: "womens-fitness-active-ageing",
    shortTitle: "Her Active Ageing",
    title: "Women's Fitness & Active Ageing",
    subtitle: "50+ · 60+ · Mobility · Strength",
    summary:
      "Joyful, joint-smart fitness programs that keep women moving strongly through their 50s, 60s, and beyond — from stair climbing to confident floor-sitting and balance.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-fitness-active-ageing.jpg",
    imageAlt: "Graceful senior Indian woman doing gentle stretching in sunlit garden representing active ageing",
    accent: "#2f5244",
    highlights: ["50+ & 60+ Fitness", "Pilates & Yoga", "Mobility & Balance"],
    groups: [
      {
        name: "Fitness & Active Ageing",
        items: [
          { title: "Functional fitness", description: "Practical strength for carrying, reaching, bending, and thriving daily." },
          { title: "Strength training", description: "Safe progressive resistance to protect muscle, joints, and energy." },
          { title: "Therapeutic yoga", description: "Physiotherapist-led gentle yoga tailored for mobility and balance." },
          { title: "Pilates-based rehabilitation", description: "Controlled core, posture, and spinal articulation exercises." },
          { title: "Mobility training", description: "Keeping hips, spine, ankles, and shoulders supple and pain-free." },
          { title: "Flexibility training", description: "Comfortable stretching routines to ease stiffness and improve posture." },
          { title: "Balance training", description: "Steady, progressive stability work to stay confident on your feet." },
          { title: "Cardiovascular fitness", description: "Heart-healthy endurance training scaled to your current stamina." },
          { title: "Stair-climbing training", description: "Targeted leg power and knee alignment for easier stairs." },
          { title: "Floor-sitting and getting-up training", description: "Safe, practical strategies for sitting comfortably and rising with ease." },
          { title: "Active ageing programs", description: "Holistic movement clubs and plans celebrating lifelong vitality." },
          { title: "50+ women's fitness", description: "Energy-boosting strength and mobility designed for your 50s." },
          { title: "60+ women's mobility", description: "Gentle, effective routines to keep you independent in your 60s and beyond." },
          { title: "Independence and fall prevention programs", description: "Proactive confidence building for safe, active everyday living." },
        ],
      },
    ],
  },
  {
    number: "15",
    slug: "personalised-womens-health-programs",
    shortTitle: "Her Programs",
    title: "Personalised Women's Health Programs",
    subtitle: "15 curated branded care packages",
    summary:
      "Explore our signature branded care packages under Herr Health — each thoughtfully curated around a specific phase, goal, and milestone in a woman's life.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/personalised-womens-health-programs.jpg",
    imageAlt: "Curated holistic women's wellness essentials in warm sage and cream tones representing personalised programs",
    accent: "#1f4e3d",
    highlights: ["15 Signature Programs", "Phase-Specific", "1-on-1 Tailored"],
    groups: [
      {
        name: "Signature Herr Health Packages",
        description: "Swipe through all 15 curated branded programs under Herr Health.",
        items: [],
      },
    ],
    programs: [
      {
        name: "Her Cycle",
        focus: "Menstrual and hormonal health",
        description: "Supportive cycle-care physiotherapy, cramp relief, and hormonal balance education.",
        relatedSlug: "hormonal-reproductive-health",
      },
      {
        name: "Her Balance",
        focus: "PCOS & lifestyle management",
        description: "Structured exercise, stress care, and lifestyle guidance tailored for PCOS/PCOD.",
        relatedSlug: "hormonal-reproductive-health",
      },
      {
        name: "Her Journey",
        focus: "Preconception wellness",
        description: "Thoughtful physical, core, and pelvic preparation before your pregnancy journey.",
        relatedSlug: "pre-pregnancy-antenatal-care",
      },
      {
        name: "Her Bump",
        focus: "Pregnancy fitness",
        description: "Safe, trimester-specific strength, mobility, and comfort throughout pregnancy.",
        relatedSlug: "pre-pregnancy-antenatal-care",
      },
      {
        name: "Her Birth Prep",
        focus: "Antenatal preparation",
        description: "Breathwork, labour positions, pelvic floor prep, and confident birth education.",
        relatedSlug: "pre-pregnancy-antenatal-care",
      },
      {
        name: "Her Recovery",
        focus: "Postpartum rehabilitation",
        description: "Dedicated healing care after normal delivery or C-section, paced around motherhood.",
        relatedSlug: "post-pregnancy-postpartum-recovery",
      },
      {
        name: "Her Core",
        focus: "Mommy pouch & diastasis recti",
        description: "Deep abdominal activation, breath coordination, and diastasis recti rehabilitation.",
        relatedSlug: "post-pregnancy-postpartum-recovery",
      },
      {
        name: "Her Pelvic",
        focus: "Pelvic floor rehabilitation",
        description: "Private, specialist care for bladder control, prolapse, and intimate health.",
        relatedSlug: "pelvic-floor-intimate-health",
      },
      {
        name: "Her Strength",
        focus: "Women's strength & fitness",
        description: "Progressive resistance, endurance, and functional fitness built for women's bodies.",
        relatedSlug: "weight-management-body-transformation",
      },
      {
        name: "Her Pause",
        focus: "Menopause wellness",
        description: "Holistic perimenopause and menopause support for strength, joints, sleep, and mood.",
        relatedSlug: "menopause-perimenopause-care",
      },
      {
        name: "Her Bones",
        focus: "Bone & joint health",
        description: "Weight-bearing bone protection, osteoporosis care, and joint longevity training.",
        relatedSlug: "womens-bone-joint-health",
      },
      {
        name: "Her Mind",
        focus: "Emotional wellness support",
        description: "Mindfulness, breathwork, restorative yoga, sleep wellness, and stress relief.",
        relatedSlug: "womens-mental-emotional-wellness",
      },
      {
        name: "Her Glow",
        focus: "Healthy lifestyle & confidence",
        description: "Sustainable habits, nutrition awareness, posture, and radiant everyday energy.",
        relatedSlug: "lifestyle-nutrition-preventive-health",
      },
      {
        name: "Her Active",
        focus: "Active ageing",
        description: "Mobility, balance, stair strength, and confident independence for 50+ and 60+ women.",
        relatedSlug: "womens-fitness-active-ageing",
      },
      {
        name: "Her Reset",
        focus: "Comprehensive lifestyle program",
        description: "A full-spectrum reset combining assessment, movement, recovery, and sustainable habits.",
        relatedSlug: "lifestyle-nutrition-preventive-health",
      },
    ],
  },
];

export function getHerHealthBySlug(slug: string): HerHealthCategory | undefined {
  return HER_HEALTH_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getHerHealthSlugs(): string[] {
  return HER_HEALTH_CATEGORIES.map((cat) => cat.slug);
}
