import {
  Building2,
  Home as HomeIcon,
  Video,
  Activity,
  HeartPulse,
  Brain,
  Bone,
  Dumbbell,
  Baby,
  Users,
  Heart,
  Sparkles,
} from "lucide-react";
import {
  CoreServiceItem,
  ClinicalSpecialityItem,
  SpecializedTherapyItem,
  VerticalBrandItem,
  TreatedCondition,
} from "./types";

/**
 * 1. PHYSIOPHY — Core Care Services
 * Delivery channels: In-Clinic (2 Nagpur branches), Home Visits, and Tele-rehab.
 */
export const coreServicesData: CoreServiceItem[] = [
  {
    id: "in-clinic",
    title: "In-Clinic",
    location: "Dhantoli & Shri Krishna Nagar",
    description:
      "Comprehensive in-clinic physiotherapy across our two Nagpur branches, featuring modern electrotherapy, robotic modalities, and private recovery suites.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/care-modes/in-clinic.jpg",
    icon: Building2,
    badge: "2 Nagpur Branches",
    href: "#bookappoitment",
    actionLabel: "Book Clinic Visit",
  },
  {
    id: "home-visits",
    title: "Home Visits",
    location: "Rehabilitation at home",
    description:
      "Personalized, one-on-one physiotherapy delivered directly to your doorstep. Ideal for post-surgery patients, elderly care, and acute pain management.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/care-modes/home-visit.jpg",
    icon: HomeIcon,
    badge: "Doorstep Service",
    href: "#home-visit",
    actionLabel: "Book Home Visit",
  },
  {
    id: "tele-rehab",
    title: "Tele-rehab",
    location: "Online rehabilitation",
    description:
      "Interactive live video sessions and digital rehabilitation programs guided by senior physiotherapists, bringing expert care wherever you are.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/care-modes/tele-rehab.jpg",
    icon: Video,
    badge: "Online Anywhere",
    href: "#bookappoitment",
    actionLabel: "Book Online Rehab",
  },
];

/**
 * 2. What do we specialise in? (OUR SPECIALITIES)
 * Complete clinical pillars with slugs and comprehensive conditions.
 */
export const clinicalSpecialitiesData: ClinicalSpecialityItem[] = [
  {
    id: "pediatric-rehab",
    title: "Pediatric Rehabilitation",
    category: "Pediatric Health & Child Development",
    description:
      "Specialized pediatric therapy designed to help children overcome developmental delays, neurological disorders, and congenital conditions to reach developmental milestones.",
    longDescription:
      "At Physiophy, our Pediatric Rehabilitation vertical focuses on early intervention and evidence-based neuro-developmental therapy (NDT) to assist infants, toddlers, and adolescents in building motor milestones, sensory integration, and self-confidence in daily life.",
    heroImage:
      "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/stock/pediatric.jpg",
    conditions: [
      {
        name: "Developmental Delay",
        slug: "developmental-delay",
        desc: "Support for delayed motor milestones such as head holding, sitting, crawling, and walking.",
        overview:
          "Developmental delay occurs when a child does not reach age-appropriate milestones in physical, cognitive, or motor domains. Early physiotherapy provides sensory-motor stimulation to bridge these developmental gaps.",
        symptoms: [
          "Delayed head control or unsteadiness at 4-6 months",
          "Inability to sit unassisted by 9 months",
          "Delayed crawling, pulling to stand, or walking by 15-18 months",
          "Unusual muscle stiffness (hypertonia) or floppiness (hypotonia)",
        ],
        causes: [
          "Premature birth or low birth weight",
          "Perinatal hypoxia or birth complications",
          "Genetic or metabolic factors",
          "Post-illness developmental lag",
        ],
        treatments: [
          "Neuro-Developmental Therapy (NDT) to facilitate milestones",
          "Sensory integration and vestibular stimulation",
          "Core stabilization and postural muscle activation",
          "Parent education and developmental home exercise programs",
        ],
        recoveryTimeline: "Consistent progress observed within 8-12 weeks with home follow-through.",
        whoItAffects: "Infants and young children between 0-5 years displaying milestone lags.",
      },
      {
        name: "Cerebral Palsy",
        slug: "cerebral-palsy",
        desc: "Movement disorder management through specialized neuro-pediatric exercises, gait training, and spasticity reduction.",
        overview:
          "Cerebral palsy is a non-progressive condition caused by damage to the developing brain. Our specialized rehabilitation aims to maximize physical independence, reduce spasticity, and prevent joint deformities.",
        symptoms: [
          "Spasticity, rigid limbs, or involuntary motor movements",
          "Toe walking, scissoring gait, or asymmetric limb usage",
          "Poor balance, motor coordination, and fine motor delays",
          "Difficulty maintaining head and trunk posture",
        ],
        causes: [
          "Brain injury during prenatal development or childbirth",
          "Lack of oxygen (hypoxic-ischemic encephalopathy)",
          "Severe neonatal jaundice or early infant infections",
        ],
        treatments: [
          "Bobath & NDT techniques for movement facilitation",
          "Hydrotherapy for low-impact muscle relaxation and movement",
          "Gait retraining and orthotic alignment support",
          "Passive and active joint mobilization to prevent contractures",
        ],
        recoveryTimeline: "Long-term goal-oriented continuum with quarterly functional milestones.",
        whoItAffects: "Children with congenital or early acquired neurological movement disorders.",
      },
      {
        name: "Autism Spectrum Disorder (ASD)",
        slug: "autism-spectrum-disorder",
        desc: "Motor skill and sensory integration therapy for improved physical coordination, balance, and spatial awareness.",
        overview:
          "While ASD primarily affects communication, children with autism often experience motor planning difficulties, toe walking, low muscle tone, and sensory sensitivities. Physiotherapy targets physical confidence and body awareness.",
        symptoms: [
          "Persistent toe walking and heel cord tightness",
          "Clumsiness, frequent falls, and motor planning difficulties",
          "Poor hand-eye coordination and balance unsteadiness",
          "Sensory seeking or tactile defensiveness",
        ],
        causes: [
          "Neurobiological developmental differences",
          "Sensory processing dysregulation",
          "Proprioceptive and vestibular integration gaps",
        ],
        treatments: [
          "Sensory integration gym activities and balance courses",
          "Calf stretching and gait re-education for toe walking",
          "Gross motor strength and bilateral coordination drills",
          "Structured play therapy to improve physical focus",
        ],
        recoveryTimeline: "Functional motor improvements within 3-6 months of consistent therapy.",
        whoItAffects: "Children diagnosed with ASD or sensory motor planning challenges.",
      },
      {
        name: "Down Syndrome",
        slug: "down-syndrome",
        desc: "Therapy to enhance low muscle tone (hypotonia), joint stability, and daily functional gross motor skills.",
        overview:
          "Children with Down syndrome typically have hypotonia (low muscle tone) and ligamentous laxity. Physiotherapy strengthens core muscles, stabilizes hypermobile joints, and promotes independent walking.",
        symptoms: [
          "Low muscle tone and extreme joint flexibility",
          "Delayed gross motor milestones (sitting, crawling, standing)",
          "Hyperextension of knees and flat feet during standing",
          "Fatigue during physical play and low postural endurance",
        ],
        causes: [
          "Trisomy 21 chromosomal condition leading to connective tissue laxity",
        ],
        treatments: [
          "Graduated resistance training to improve muscle tone",
          "Balance beam and perturbation exercises for joint stability",
          "Proper footwear and supramalleolar orthotic guidance",
          "Cardiorespiratory endurance and joyful movement play",
        ],
        recoveryTimeline: "Progressive milestone attainment alongside growth spurts.",
        whoItAffects: "Infants, toddlers, and young children with Down syndrome.",
      },
      {
        name: "Muscular Dystrophy",
        slug: "muscular-dystrophy",
        desc: "Therapy to preserve muscle strength, mobility, and joint flexibility while preventing painful contractures.",
        overview:
          "Muscular dystrophy involves progressive muscle weakness. Our therapy focuses on conserving energy, delaying contractures, optimizing respiratory capacity, and prolonging active mobility.",
        symptoms: [
          "Progressive difficulty climbing stairs or getting up from the floor",
          "Frequent falls and waddling gait",
          "Calf muscle pseudohypertrophy",
          "Joint tightness in Achilles tendons, hips, and knees",
        ],
        causes: [
          "Genetic mutations affecting muscle protein dystrophin synthesis",
        ],
        treatments: [
          "Sub-maximal, fatigue-free active assistive exercise",
          "Daily gentle passive stretching to prevent contractures",
          "Hydrotherapy for weightless mobility and joy",
          "Chest physiotherapy and breathing capacity preservation",
        ],
        recoveryTimeline: "Ongoing maintenance protocols to preserve function and quality of life.",
        whoItAffects: "Children diagnosed with Duchenne, Becker, or related muscular dystrophies.",
      },
      {
        name: "Traumatic Brain Injury",
        slug: "traumatic-brain-injury-pediatric",
        desc: "Rehabilitation for pediatric cognitive and physical motor recovery following traumatic accidents.",
        overview:
          "Pediatric brain trauma requires sensitive, neuroplasticity-focused therapy to re-learn motor tasks, regain balance, and rehabilitate asymmetric limb function.",
        symptoms: [
          "One-sided weakness or uncoordinated limb movement",
          "Impaired balance, ataxia, and dizziness",
          "Cognitive-motor integration delay",
          "Muscle spasticity or joint contractures",
        ],
        causes: [
          "Falls, road traffic injuries, or concussions in young children",
        ],
        treatments: [
          "Constraint-induced movement therapy where indicated",
          "Vestibular and balance retraining systems",
          "Strength rebuilding and gait re-education",
          "Fine motor dexterity and functional play drills",
        ],
        recoveryTimeline: "Significant functional gains in the first 6-12 months of neuroplastic rehab.",
        whoItAffects: "Children recovering from head trauma or post-surgical neuro intervention.",
      },
      {
        name: "Spina Bifida",
        slug: "spina-bifida",
        desc: "Rehabilitation to improve mobility, spinal posture, and lower limb motor independence.",
        overview:
          "Spina bifida is a neural tube defect that can impair nerve signals to the legs and lower body. Physiotherapy focuses on maximizing unassisted or assisted mobility and skin integrity.",
        symptoms: [
          "Variable lower limb weakness or sensory loss",
          "Foot deformities or muscle imbalance",
          "Difficulty with trunk balance and sitting stability",
          "Dependence on assistive devices or mobility aids",
        ],
        causes: [
          "Incomplete closure of the embryonic neural tube during pregnancy",
        ],
        treatments: [
          "Trunk and pelvic stabilization therapy",
          "Brace and orthotic fitting alignment (AFOs, KAFOs)",
          "Transfer training (wheelchair to bed, sitting to standing)",
          "Lower extremity strengthening and contracture prevention",
        ],
        recoveryTimeline: "Long-term developmental support tailored to growing children.",
        whoItAffects: "Infants and children living with spina bifida and myelomeningocele.",
      },
      {
        name: "Brachial Plexus Injury",
        slug: "brachial-plexus-injury",
        desc: "Rehabilitation to restore arm movement, shoulder mobility, and nerve function after birth injury.",
        overview:
          "Occurring during difficult childbirths (Erb’s palsy), stretching of the brachial plexus nerves weakens the arm. Early physiotherapy stimulates nerve recovery and prevents shoulder stiffness.",
        symptoms: [
          "Arm hanging limply by the side with elbow extended",
          "Inability to bend elbow or lift arm above head",
          "Weak or absent grasp reflex on the affected side",
          "Asymmetric arm movement during crying or play",
        ],
        causes: [
          "Traction injury on the neck and shoulder during difficult delivery",
        ],
        treatments: [
          "Gentle range-of-motion to maintain shoulder and elbow flexibility",
          "Sensory stimulation and electrical muscle stimulation (where safe)",
          "Active bimanual play activities to encourage arm use",
          "Positional splinting to prevent joint subluxation",
        ],
        recoveryTimeline: "Gradual nerve re-innervation over 6-18 months with early intervention.",
        whoItAffects: "Newborns and infants with obstetric brachial plexus palsy.",
      },
      {
        name: "Juvenile Arthritis",
        slug: "juvenile-arthritis",
        desc: "Gentle pain relief, swelling management, and joint preservation therapy for young patients.",
        overview:
          "Juvenile idiopathic arthritis causes joint inflammation and stiffness in children. Physiotherapy reduces joint pain, keeps joints flexible, and strengthens surrounding muscles safely.",
        symptoms: [
          "Joint swelling, morning stiffness, and limping",
          "Reluctance to play or participate in sports",
          "Warmth or redness over knees, wrists, or ankles",
          "Muscle weakness around affected joints",
        ],
        causes: [
          "Autoimmune joint inflammation in individuals under 16",
        ],
        treatments: [
          "Hydrotherapy in warm water to reduce joint compressive forces",
          "Gentle range of motion exercises during flare-downs",
          "Isometric strengthening to protect vulnerable joints",
          "Joint protection techniques and posture coaching",
        ],
        recoveryTimeline: "Ongoing management with symptom reduction in 4-8 weeks.",
        whoItAffects: "Children and teenagers diagnosed with juvenile idiopathic arthritis.",
      },
      {
        name: "Clubfoot & Post-Surgical Pediatric Rehab",
        slug: "clubfoot-post-surgical-pediatric",
        desc: "Foot deformity correction, casting follow-up, and surgical recovery support for pediatric mobility.",
        overview:
          "Clubfoot (talipes equinovarus) causes an infant’s foot to turn inward. Physiotherapy works alongside the Ponseti method and post-surgical phases to ensure normal, pain-free walking.",
        symptoms: [
          "Inward and downward turned foot at birth",
          "Tight Achilles tendon and calf muscle tightness",
          "Abnormal weight bearing on the outer edge of the foot",
          "Relapse stiffness after cast removal or surgery",
        ],
        causes: [
          "Congenital musculoskeletal positional or structural condition",
        ],
        treatments: [
          "Stretching protocols to maintain dorsiflexion and eversion",
          "Ankle and calf strengthening through active play",
          "Brace (boots and bar) compliance monitoring and comfort adjustment",
          "Normal heel-to-toe gait retraining once walking begins",
        ],
        recoveryTimeline: "Monitored until early childhood walking age with excellent outcomes.",
        whoItAffects: "Infants and toddlers with congenital clubfoot or post-op releases.",
      },
    ],
    icon: Baby,
    badge: "Pediatric Health",
    accentColor: "#f59e0b",
    iconBgClass: "bg-amber-50 text-amber-600",
    ringClass: "ring-amber-200",
  },
  {
    id: "neuro-rehab",
    title: "Neuro Rehabilitation",
    category: "Spine & Brain Health",
    description:
      "Stroke, paralysis, spinal cord injury, neurological conditions, and functional mobility recovery.",
    longDescription:
      "PhysioPhy's Neuro Rehabilitation program harnesses neuroplasticity—the brain’s ability to rewire and form new neural pathways. Guided by Dr. Tanvi Katariya, our neurophysiotherapists deliver intensive protocols for stroke survivors, paralysis patients, and neuromuscular disorders.",
    heroImage:
      "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/stock/neuro-rehab.jpg",
    conditions: [
      {
        name: "Stroke & Hemiplegia",
        slug: "stroke-hemiplegia",
        desc: "Intensive therapy to restore movement, speech coordination, and daily function after a stroke.",
        overview:
          "Stroke causes acute blood disruption to the brain, frequently resulting in hemiplegia (one-sided weakness or paralysis). Early neuro-rehabilitation utilizes repetitive task training to restore functional independence.",
        symptoms: [
          "Loss of movement or sensation on one side of the body",
          "Difficulty walking, balance loss, and asymmetric gait",
          "Spasticity and muscle stiffness in arm or leg",
          "Difficulty with hand grasp and daily self-care tasks",
        ],
        causes: [
          "Ischemic stroke (arterial blockage) or hemorrhagic stroke (brain bleed)",
        ],
        treatments: [
          "Neuroplastic task-oriented motor retraining",
          "Functional Electrical Stimulation (FES) for foot drop and hand opening",
          "Balance and weight-shifting retraining on computerized platforms",
          "Mirror therapy and mental motor imagery",
        ],
        recoveryTimeline: "Fastest gains in the first 3-6 months; continued improvements over 1-2 years.",
        whoItAffects: "Adults recovering from ischemic or hemorrhagic stroke.",
      },
      {
        name: "Bell’s Palsy",
        slug: "bells-palsy",
        desc: "Facial nerve muscle stimulation and re-education to restore symmetrical expression and eyelid control.",
        overview:
          "Bell’s palsy is sudden temporary paralysis of facial muscles caused by inflammation of the 7th cranial nerve. Physiotherapy stimulates circulation, prevents synkinesis, and restores facial symmetry.",
        symptoms: [
          "Sudden drooping of one side of the face and mouth",
          "Inability to close eye or raise eyebrow on affected side",
          "Difficulty smiling, chewing, or drinking without spillage",
          "Pain behind the ear or altered taste sensation",
        ],
        causes: [
          "Viral inflammation (HSV, Herpes Zoster) of the facial nerve",
          "Cold draft exposure or acute immune stress",
        ],
        treatments: [
          "Gentle facial neuromuscular re-education exercises in front of a mirror",
          "Targeted low-frequency electrical stimulation for weak muscles",
          "Kinesio taping for facial muscle support and symmetry",
          "Gentle manual lymphatic drainage to reduce nerve canal edema",
        ],
        recoveryTimeline: "Substantial recovery within 3-8 weeks with prompt therapy.",
        whoItAffects: "Adults and adolescents experiencing acute unilateral facial paralysis.",
      },
      {
        name: "Multiple Sclerosis (MS)",
        slug: "multiple-sclerosis",
        desc: "Rehabilitation to manage mobility, reduce neurological fatigue, and preserve balance and muscle tone.",
        overview:
          "MS is an autoimmune condition affecting nerve sheaths. Our rehabilitation focuses on energy conservation, heat-sensitive exercise, fall prevention, and sustaining independent ambulation.",
        symptoms: [
          "Profound fatigue that worsens with heat or exertion",
          "Numbness, tingling, or weakness in legs and arms",
          "Loss of balance, coordination deficits, and unsteady gait",
          "Muscle spasticity, stiffness, or tremor",
        ],
        causes: [
          "Autoimmune demyelination of central nervous system nerves",
        ],
        treatments: [
          "Energy conservation and pacing techniques",
          "Gentle progressive resistance and core conditioning",
          "Balance perturbation training and visual cueing",
          "Hydrotherapy for temperature-regulated muscle relaxation",
        ],
        recoveryTimeline: "Continuous adaptive therapy to maintain peak functional reserve.",
        whoItAffects: "Adults diagnosed with relapsing-remitting or progressive MS.",
      },
      {
        name: "Parkinson’s Disease",
        slug: "parkinsons-disease",
        desc: "Targeted therapy to enhance movement fluency, reduce tremors, overcome freezing, and prevent falls.",
        overview:
          "Parkinson’s causes progressive dopamine loss, leading to rigidity, tremors, and bradykinesia (slowness). Physiotherapy incorporates high-amplitude movement (LSVT BIG principles) and auditory-visual cueing to break through freezing.",
        symptoms: [
          "Resting tremor, muscle rigidity, and slowness of movement",
          "Shuffling gait with shortened steps and reduced arm swing",
          "Freezing episodes when initiating walking or turning",
          "Stooped posture and impaired balance reactions",
        ],
        causes: [
          "Degeneration of dopamine-producing neurons in the substantia nigra",
        ],
        treatments: [
          "High-amplitude movement training (BIG therapy movements)",
          "Rhythmic auditory and visual cueing to overcome freezing",
          "Postural realignment and thoracic spine mobility exercises",
          "Fall prevention and dynamic dual-task training",
        ],
        recoveryTimeline: "Measurable improvements in gait and confidence within 6-8 weeks.",
        whoItAffects: "Older adults and individuals living with Parkinson's disease.",
      },
      {
        name: "Spinal Cord Injuries",
        slug: "spinal-cord-injuries",
        desc: "Comprehensive neuro-rehabilitation to regain independence, trunk stability, and motor control.",
        overview:
          "Spinal cord injuries require dedicated, long-term functional retraining. Physiotherapy emphasizes wheelchair independence, standing frame training, sensory stimulation, and neuro-recovery protocols.",
        symptoms: [
          "Paraplegia or quadriplegia depending on injury level",
          "Loss of voluntary motor control and sensory perception",
          "Spasticity and hyperreflexia below the injury site",
          "Risk of pressure sores, joint contractures, and postural hypotension",
        ],
        causes: [
          "Traumatic vehicular accidents, falls, or spinal tumors/infections",
        ],
        treatments: [
          "Robotic gait training and body-weight supported treadmill therapy",
          "Trunk core balance and wheelchair transfer retraining",
          "Functional Electrical Stimulation (FES) to preserve muscle bulk",
          "Passive stretching to prevent severe joint contractures",
        ],
        recoveryTimeline: "Milestone-driven progressive journey spanning 6-24 months.",
        whoItAffects: "Patients recovering from traumatic or medical spinal cord lesions.",
      },
      {
        name: "Diabetic Neuropathy",
        slug: "diabetic-neuropathy",
        desc: "Rehabilitation to improve peripheral nerve sensation, manage burning pain, and prevent falls.",
        overview:
          "Chronic elevated blood sugar damages peripheral nerves, leading to numbness, tingling, and foot drop. Physiotherapy focuses on balance retraining, circulation enhancement, and foot preservation.",
        symptoms: [
          "Burning, tingling 'pins and needles' sensation in feet and legs",
          "Loss of balance when walking in the dark or on uneven ground",
          "Weakness in ankle dorsiflexors leading to foot drop or scuffing",
          "Numbness increasing the risk of unperceived blisters and ulcers",
        ],
        causes: [
          "Prolonged diabetic hyperglycemia causing microvascular nerve damage",
        ],
        treatments: [
          "Proprioceptive balance training on balance pads and boards",
          "Lower extremity circulation stimulation and gentle strengthening",
          "Diabetic foot inspection coaching and sensory re-education",
          "Gait retraining with appropriate orthotics and cushioning",
        ],
        recoveryTimeline: "Noticeable balance and pain improvements within 6-10 weeks.",
        whoItAffects: "Individuals with Type 1 or Type 2 diabetes experiencing nerve symptoms.",
      },
    ],
    icon: Brain,
    badge: "Neuro Health",
    accentColor: "#6c68dd",
    iconBgClass: "bg-[#f0f0ff] text-[#6c68dd]",
    ringClass: "ring-[#dcdaff]",
  },
  {
    id: "ortho-rehab",
    title: "Orthopaedic Rehabilitation",
    category: "Bones, Joints & Musculoskeletal Health",
    description:
      "Joint pain, arthritis, fractures, post-operative recovery, and complete musculoskeletal rehabilitation.",
    longDescription:
      "Our Orthopaedic Rehabilitation vertical treats injuries and degenerative conditions of bones, joints, ligaments, and tendons. We combine hands-on joint mobilization, targeted strengthening, and advanced electrotherapy for swift recovery.",
    heroImage:
      "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/stock/ortho-rehab.jpg",
    conditions: [
      {
        name: "Osteoarthritis",
        slug: "osteoarthritis",
        desc: "Targeted joint decompression, cartilage protection, and knee/hip pain reduction.",
        overview:
          "Osteoarthritis causes gradual wear and tear of protective cartilage. Physiotherapy strengthens supporting muscles (quadriceps, hamstrings) to take the load off the joint, significantly reducing pain and avoiding premature surgery.",
        symptoms: [
          "Knee or hip stiffness especially upon waking or standing up",
          "Crepitus (grating or cracking sensations in the joint)",
          "Pain during walking, climbing stairs, or prolonged standing",
          "Gradual joint swelling and loss of full bending or straightening",
        ],
        causes: [
          "Age-related joint degeneration, prior joint injuries, or excess weight",
        ],
        treatments: [
          "Non-weight-bearing isometric and closed kinetic chain exercises",
          "Manual joint traction and patellofemoral mobilization",
          "Therapeutic ultrasound and electrotherapy for deep pain relief",
          "Weight management and biomechanical offloading brace fitting",
        ],
        recoveryTimeline: "Pain relief and improved mobility in 4-6 weeks.",
        whoItAffects: "Adults aged 40+ and individuals with prior knee or hip injuries.",
      },
      {
        name: "Frozen Shoulder",
        slug: "frozen-shoulder",
        desc: "Mobilization techniques to restore full shoulder range of motion and eliminate night pain.",
        overview:
          "Adhesive capsulitis causes severe inflammation and thickening of the shoulder capsule, locking the joint. Our phased therapy relieves night pain and systematically restores overhead reaching.",
        symptoms: [
          "Severe, aching shoulder pain that disturbs sleep",
          "Inability to reach behind the back or lift the arm overhead",
          "Stiffness progressing from free movement to a 'frozen' joint",
          "Difficulty dressing, combing hair, or reaching for objects",
        ],
        causes: [
          "Post-injury immobilization, diabetes, thyroid conditions, or idiopathic onset",
        ],
        treatments: [
          "Gentle Maitland and Mulligan joint mobilization",
          "Myofascial release of rotator cuff and scapular stabilizers",
          "Heat therapy followed by low-load, long-duration stretching",
          "Scapulohumeral rhythm re-education and progressive strengthening",
        ],
        recoveryTimeline: "Marked progress within 6-12 weeks across thawing phases.",
        whoItAffects: "Adults between 40-65, with higher prevalence among diabetics.",
      },
      {
        name: "Cervical & Lumbar Spondylosis",
        slug: "spondylosis-cervical-lumbar",
        desc: "Relieving vertebral compression, morning stiffness, and radiating nerve pain.",
        overview:
          "Spondylosis is spinal osteoarthritis affecting neck (cervical) and lower back (lumbar) vertebrae. Physiotherapy decompresses nerve exits, restores disc hydration, and strengthens the postural core.",
        symptoms: [
          "Neck or lower back stiffness, especially in the morning",
          "Radiating tingling or numbness down the arms or legs",
          "Muscle spasms along the paraspinal muscles",
          "Headaches originating from the base of the skull",
        ],
        causes: [
          "Degenerative disc changes, bone spurs (osteophytes), and prolonged poor posture",
        ],
        treatments: [
          "Targeted mechanical and manual spinal traction",
          "Deep neck flexor and core transversus abdominis training",
          "Ergonomic workstation restructuring",
          "Dry needling for chronic paraspinal trigger points",
        ],
        recoveryTimeline: "Symptom alleviation within 3-6 weeks of targeted care.",
        whoItAffects: "Office workers, desk professionals, and adults aged 35+.",
      },
      {
        name: "Post-Joint Replacement Rehab",
        slug: "post-joint-replacement-rehab",
        desc: "Accelerated, structured recovery following knee or hip replacement surgeries.",
        overview:
          "Following total knee (TKR) or hip replacement (THR), structured rehabilitation is critical to regain full knee flexion, eliminate limp, and ensure the prosthesis lasts for decades.",
        symptoms: [
          "Post-surgical joint stiffness and localized swelling",
          "Weakness in the quadriceps and gluteal muscles",
          "Hesitation or pain during weight bearing and stair climbing",
          "Fear of falling or reliance on walker/crutches",
        ],
        causes: [
          "Recent total or partial joint arthroplasty surgery",
        ],
        treatments: [
          "Early passive and active-assisted range of motion drills",
          "Lymphatic drainage and cryotherapy for post-op swelling",
          "Progressive gait retraining without walker dependency",
          "Functional stair climbing and balance independence training",
        ],
        recoveryTimeline: "Independent walking in 2-4 weeks; full functional vitality in 8-12 weeks.",
        whoItAffects: "Patients recovering from knee or hip arthroplasty surgeries.",
      },
      {
        name: "Plantar Fasciitis",
        slug: "plantar-fasciitis",
        desc: "Heel and arch pain relief with deep tissue therapy, shockwave therapy, and biomechanical correction.",
        overview:
          "Plantar fasciitis causes stabbing heel pain, especially during the first morning steps. Physiotherapy relieves tension in the calf and plantar fascia, correcting gait mechanics.",
        symptoms: [
          "Stabbing heel pain upon taking the first morning steps",
          "Aching in the arch after standing or walking for long periods",
          "Tightness along the Achilles tendon and calf muscles",
          "Pain worsening after (rather than during) intense exercise",
        ],
        causes: [
          "Repetitive stress, flat feet (overpronation), tight calf muscles, or unsupportive footwear",
        ],
        treatments: [
          "Plantar fascia and gastrocnemius-soleus deep tissue release",
          "Ultrasound and electrotherapy to stimulate collagen healing",
          "Intrinsic foot muscle strengthening and balance drills",
          "Custom arch support recommendations and night splint guidance",
        ],
        recoveryTimeline: "Significant pain reduction within 3-6 weeks.",
        whoItAffects: "Walkers, runners, teachers, nurses, and individuals who stand for long hours.",
      },
    ],
    icon: Bone,
    badge: "Orthopaedic Care",
    accentColor: "#0284c7",
    iconBgClass: "bg-sky-50 text-sky-600",
    ringClass: "ring-sky-200",
  },
  {
    id: "spine-rehab",
    title: "Spine Rehabilitation",
    category: "Spine & Posture Wellness",
    description:
      "Evidence-based spinal decompression, sciatica relief, disc repair, and non-surgical postural alignment.",
    longDescription:
      "Our Spine Rehabilitation program delivers non-surgical solutions for disc herniations, sciatica, and chronic back pain. Using scientific biomechanics and core decompression, we help patients avoid invasive spinal surgery.",
    heroImage:
      "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/stock/spine-yoga.jpg",
    conditions: [
      {
        name: "Slipped Disc & Disc Bulge",
        slug: "slipped-disc-herniation",
        desc: "Targeted spinal traction and core stabilization to retract bulging discs and relieve nerve pressure.",
        overview:
          "A herniated or bulging disc puts direct pressure on spinal nerves, triggering acute local pain and sharp radiating shocks down the leg or arm. Physiotherapy safely retracts the herniation and protects the spine.",
        symptoms: [
          "Sharp, shooting pain in the lower back or neck when bending forward",
          "Pain that radiates into the buttocks, thigh, or foot (sciatica)",
          "Numbness, tingling, or weakness in the foot or toes",
          "Difficulty sitting for more than 15-20 minutes without severe pain",
        ],
        causes: [
          "Heavy lifting with poor posture, sudden twisting, or sedentary spinal deconditioning",
        ],
        treatments: [
          "McKenzie Method (MDT) directional preference exercises",
          "Non-surgical spinal decompression traction therapy",
          "Core stability training (Transversus Abdominis & Multifidus)",
          "Ergonomic lifting and sitting posture re-education",
        ],
        recoveryTimeline: "Substantial relief in 4-8 weeks without surgical intervention.",
        whoItAffects: "Adults aged 20-55, particularly desk workers and heavy lifters.",
      },
      {
        name: "Sciatica & Radiculopathy",
        slug: "sciatica-radiculopathy",
        desc: "Decompressing the sciatic nerve pathway to eliminate radiating leg pain, numbness, and tingling.",
        overview:
          "Sciatica is inflammation or compression of the body's longest nerve—the sciatic nerve. Physiotherapy releases piriformis spasms and spinal nerve roots, restoring pain-free walking.",
        symptoms: [
          "Burning or electric-shock-like pain running down the back of the leg",
          "Constant dull ache in one buttock",
          "Pins-and-needles sensation or foot numbness",
          "Pain worsening when coughing, sneezing, or sitting",
        ],
        causes: [
          "Lumbar disc herniation (L4-L5, L5-S1), bone spurs, or piriformis syndrome",
        ],
        treatments: [
          "Neural tissue mobilization (nerve glides/flossing)",
          "Piriformis muscle release and dry needling",
          "Spinal decompression and pelvic alignment",
          "Core and gluteal progressive strengthening",
        ],
        recoveryTimeline: "Pain significantly diminished in 2-4 weeks; full resolution in 6-8 weeks.",
        whoItAffects: "Individuals suffering from compressed or irritated lumbar spinal nerves.",
      },
      {
        name: "Chronic Neck & Upper Back Pain",
        slug: "chronic-neck-pain",
        desc: "Relieving muscular spasms, tech-neck strain, and postural vertebral compression.",
        overview:
          "Long hours on laptops and smartphones cause 'text-neck,' where the cervical spine bears 5x its normal weight, leading to chronic muscle knots, tension headaches, and stiffness.",
        symptoms: [
          "Aching, tight knots in the upper traps and shoulder blades",
          "Stiff neck when checking blind spots or looking down",
          "Tension headaches spreading from the neck to the temples",
          "Mid-back burning pain between the shoulder blades",
        ],
        causes: [
          "Forward head posture, computer work, stress, and weak cervical stabilizers",
        ],
        treatments: [
          "Deep cervical flexor muscle activation and endurance drills",
          "Thoracic spine extension mobilization and foam roller releases",
          "Myofascial trigger point release and cupping therapy",
          "Ergonomic monitor and chair alignment coaching",
        ],
        recoveryTimeline: "Relief within 1-2 weeks; lasting correction in 4-6 weeks.",
        whoItAffects: "Software engineers, students, drivers, and heavy phone users.",
      },
    ],
    icon: Activity,
    badge: "Spine Health",
    accentColor: "#16a34a",
    iconBgClass: "bg-emerald-50 text-emerald-600",
    ringClass: "ring-emerald-200",
  },
  {
    id: "womens-health-care",
    title: "Women's Health (ANC / PNC)",
    category: "Women's Health, Pelvic Wellness & Counseling",
    description:
      "Dedicated clinical vertical focused on antenatal (ANC), postnatal (PNC), pelvic floor recovery, and hormonal wellbeing.",
    longDescription:
      "Herr Health by PhysioPhy is a confidential, specialized space led by certified female physiotherapists. We address the unique musculoskeletal demands of pregnancy, childbirth, hormonal transitions, and pelvic floor conditioning.",
    heroImage:
      "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/stock/womens-wellness.jpg",
    conditions: [
      {
        name: "ANC / PNC Rehabilitation",
        slug: "anc-pnc-rehabilitation",
        desc: "Prenatal trimester care and postnatal recovery for strength, pelvic alignment, and healing.",
        overview:
          "Antenatal (ANC) and Postnatal (PNC) physiotherapy prepares the female body for a comfortable pregnancy, smooth labor, and safe postpartum physical restoration.",
        symptoms: [
          "Pregnancy-related lower back pain, pelvic girdle pain (PGP), or sciatica",
          "Swelling in the feet and ankles during the third trimester",
          "Postpartum core weakness and difficulty lifting the baby",
          "Pelvic heaviness or tailbone pain after childbirth",
        ],
        causes: [
          "Hormonal joint laxity (relaxin), shifting center of gravity, and childbirth trauma",
        ],
        treatments: [
          "Safe trimester-specific core and pelvic floor conditioning",
          "Breathing techniques and labor positioning guidance",
          "Postpartum pelvic realignment and gentle abdominal re-engagement",
          "Ergonomic nursing and infant-lifting postural counseling",
        ],
        recoveryTimeline: "Progressive trimester support and 6-12 week postpartum recovery phase.",
        whoItAffects: "Expectant and new mothers seeking comfortable pregnancy and healthy recovery.",
      },
      {
        name: "Diastasis Recti Correction",
        slug: "diastasis-recti-correction",
        desc: "Targeted non-surgical therapy to heal abdominal muscle separation following pregnancy.",
        overview:
          "Diastasis recti is the separation of the rectus abdominis muscles along the linea alba. Without proper therapy, standard crunches can worsen the gap. We provide specialized deep core activation to close the separation.",
        symptoms: [
          "Visible doming or coning in the middle of the abdomen when sitting up",
          "Persistent 'postpartum belly' months or years after delivery",
          "Lower back pain and feeling of instability in the core",
          "Poor posture and pelvic floor weakness",
        ],
        causes: [
          "Extreme intra-abdominal pressure and tissue stretching during pregnancy",
        ],
        treatments: [
          "Transversus abdominis activation using ultrasound biofeedback principles",
          "Hypopressive breathing and intra-abdominal pressure management",
          "Graduated functional core re-integration avoiding coning movements",
          "Postural support and gentle compression garment guidance",
        ],
        recoveryTimeline: "Measurable closure and core strength within 8-16 weeks.",
        whoItAffects: "Postpartum women experiencing abdominal separation after delivery.",
      },
      {
        name: "Pelvic Floor Strengthening",
        slug: "pelvic-floor-strengthening",
        desc: "Therapy to treat pelvic dysfunction, stress urinary incontinence, and core instability.",
        overview:
          "The pelvic floor supports the bladder, bowel, and uterus. Weakness or hypertonicity leads to embarrassing leaks or pain. Our confidential therapy restores bladder control and pelvic strength.",
        symptoms: [
          "Urine leakage during coughing, sneezing, laughing, or exercising (stress incontinence)",
          "Frequent or urgent need to urinate",
          "Sensation of heaviness, fullness, or bulging in the pelvic area",
          "Pain during intercourse or general pelvic tension",
        ],
        causes: [
          "Childbirth, hormonal changes during menopause, heavy lifting, or chronic coughing",
        ],
        treatments: [
          "Correct pelvic floor muscle contraction re-education (beyond basic Kegels)",
          "Biofeedback and pelvic relaxation techniques for hypertonic muscles",
          "Core and diaphragm coordination drills",
          "Lifestyle and bladder training strategies",
        ],
        recoveryTimeline: "Significant improvement in bladder control in 6-10 weeks.",
        whoItAffects: "Women of all ages experiencing incontinence, prolapse symptoms, or pelvic weakness.",
      },
    ],
    icon: Heart,
    badge: "Women's Health",
    accentColor: "#e11d48",
    iconBgClass: "bg-rose-50 text-rose-600",
    ringClass: "ring-rose-200",
  },
  {
    id: "geriatric-rehab",
    title: "Geriatric Rehabilitation",
    category: "Active Ageing & Senior Independence",
    description:
      "Dedicated senior rehabilitation focused on fall prevention, preserving dynamic balance, and maintaining vitality.",
    longDescription:
      "Agewell 50+ is our specialized geriatric program helping seniors move without fear of falling. Through gentle, evidence-based strength and balance training, we help older adults preserve freedom and independent living.",
    heroImage:
      "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/stock/geriatric-active.jpg",
    conditions: [
      {
        name: "Geriatric Fall Prevention",
        slug: "geriatric-fall-prevention",
        desc: "Dynamic balance and gait stability training for older adults to prevent dangerous fractures.",
        overview:
          "Falls are the leading cause of injury and loss of independence in older adults. Our scientific balance training tests sensory, vestibular, and muscular systems to eliminate fall risks.",
        symptoms: [
          "Unsteadiness or wobbling when standing or walking",
          "Fear of falling leading to reduced physical activity",
          "History of near-falls or catching on rugs or thresholds",
          "Difficulty rising from a low chair without using hands",
        ],
        causes: [
          "Age-related muscle loss (sarcopenia), inner ear changes, and sensory decline",
        ],
        treatments: [
          "Otago and Berg-based balance and perturbation exercises",
          "Lower body functional strengthening (squats, calf raises, step-ups)",
          "Home hazard assessment and safety guidance",
          "Assistive cane or walker prescription and gait training",
        ],
        recoveryTimeline: "Measurable balance score improvements within 4-8 weeks.",
        whoItAffects: "Adults aged 55+ seeking to stay safe, confident, and mobile.",
      },
      {
        name: "Osteoporosis & Bone Density Care",
        slug: "osteoporosis-bone-health",
        desc: "Safe, low-impact resistance training to build bone density and prevent fragility fractures.",
        overview:
          "Osteoporosis weakens bone architecture, increasing fracture risk. Our physiotherapists design safe, non-impact and weight-bearing exercise programs that stimulate bone mineralization without risking spine fractures.",
        symptoms: [
          "Gradual loss of height or stooping posture (dowager’s hump)",
          "Sudden severe back pain from undiagnosed vertebral micro-fractures",
          "Low bone mineral density (T-score below -2.5 on DEXA scan)",
          "Fragility fractures from minor stumbles or bumps",
        ],
        causes: [
          "Post-menopausal estrogen decline, calcium/Vitamin D deficiency, or sedentary lifestyle",
        ],
        treatments: [
          "Safe progressive resistance training (isometric and closed chain)",
          "Weight-bearing walking protocols to trigger osteoblast activity",
          "Spine extension strengthening (avoiding dangerous forward spinal flexion)",
          "Safe movement coaching for daily bending and household tasks",
        ],
        recoveryTimeline: "Ongoing lifelong bone health conditioning with biannual reviews.",
        whoItAffects: "Post-menopausal women and older adults with osteopenia or osteoporosis.",
      },
    ],
    icon: Users,
    badge: "Active Ageing",
    accentColor: "#8b5cf6",
    iconBgClass: "bg-purple-50 text-purple-600",
    ringClass: "ring-purple-200",
  },
];

/**
 * 3. Specialized Advanced Therapies
 * Dedicated therapeutic modalities for clinical precision.
 */
export const specializedTherapiesData: SpecializedTherapyItem[] = [
  {
    name: "Dry Needling",
    desc: "A Western medical technique using fine filiform needles to release painful myofascial trigger points and relieve deep muscle spasm.",
    badge: "Trigger Point Therapy",
  },
  {
    name: "Hydro Therapy",
    desc: "Low-impact rehabilitation conducted in warm water to reduce joint stress, improve buoyancy, and ease movement.",
    badge: "Aquatic Rehab",
  },
  {
    name: "Cupping Therapy",
    desc: "Decompression therapy using specialized suction cups to stimulate circulation, release fascial restrictions, and flush toxins.",
    badge: "Fascial Release",
  },
  {
    name: "Kinesio Taping",
    desc: "Elastic therapeutic taping applied strategically to support muscles, stabilize joints, and reduce localized inflammation.",
    badge: "Biomechanical Support",
  },
  {
    name: "Electrotherapy & Pain Management",
    desc: "Clinical stimulation (TENS, IFT, Therapeutic Ultrasound) to block acute pain signals and accelerate tissue healing.",
    badge: "Pain Relief",
  },
  {
    name: "Moxa Fire Therapy",
    desc: "Targeted thermal therapy to stimulate healing circulation, dispel chronic cold stiffness, and relieve arthritic joints.",
    badge: "Thermal Therapy",
  },
  {
    name: "Lymphatic Drainage Therapy",
    desc: "Gentle specialized manual technique to stimulate the lymphatic system, reducing post-surgical swelling and fluid retention.",
    badge: "Edema Management",
  },
  {
    name: "Myofascial Release (MFR)",
    desc: "Hands-on sustained pressure therapy to eliminate pain and restore motion by releasing tight fascial restrictions.",
    badge: "Soft Tissue Care",
  },
  {
    name: "Manual Therapy & Joint Mobilization",
    desc: "Skilled passive joint movements to restore normal joint biomechanics, alleviate stiffness, and reduce pain.",
    badge: "Hands-On Care",
  },
  {
    name: "Hand & Fine Motor Rehab",
    desc: "Specialized therapeutic exercises to restore hand strength, finger coordination, pinch grip, and dexterity.",
    badge: "Fine Motor Care",
  },
  {
    name: "Gait Training & Balance Therapy",
    desc: "Systematic walking re-education and neuro-proprioceptive exercises to improve balance and prevent falls.",
    badge: "Mobility & Balance",
  },
  {
    name: "Ergonomics & Postural Correction",
    desc: "Workstation biomechanical assessments and targeted postural exercises to reverse chronic repetitive strain.",
    badge: "Postural Health",
  },
];

/**
 * 4. Our Specialised Vertical Brands
 * Sub-brands: HERR HEALTH by PhysioPHY & AGEWELL 50+ by PhysioPHY.
 */
export const verticalBrandsData: VerticalBrandItem[] = [
  {
    id: "her-health",
    brandName: "HERR HEALTH",
    byline: "by PhysioPHY",
    category: "Women's Health & Rehabilitation",
    summary:
      "A dedicated clinical vertical engineered around women's health needs, prenatal and postpartum wellness, and pelvic floor care.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/post-pregnancy-postpartum-recovery.jpg",
    tags: ["Pregnancy", "PCOS", "Menopause", "Pelvic Health"],
    icon: Heart,
    theme: {
      primaryColor: "#e11d48",
      gradientFrom: "from-rose-500",
      gradientTo: "to-pink-600",
      badgeBg: "bg-rose-50",
      badgeText: "text-rose-700",
      badgeBorder: "border-rose-200",
      accentGlow: "rgba(225, 29, 72, 0.15)",
    },
    modalDetails: {
      heading: "HERR HEALTH by PhysioPHY — Dedicated Women's Clinical Care",
      description:
        "Herr Health is Physiophy's flagship vertical specifically crafted to champion women through every phase of life. From pregnancy comfort and labour prep to postnatal recovery and pelvic floor rehabilitation, our certified female specialists provide safe, evidence-based, compassionate care.",
      keyPrograms: [
        "Antenatal & Trimester-Specific Exercise Therapy",
        "Postnatal Diastasis Recti & Core Rehabilitation",
        "Pelvic Floor Muscle Dysfunction & Incontinence Care",
        "PCOS, Endometriosis & Pelvic Pain Management",
        "Menopausal Bone Density & Postural Conditioning",
      ],
      idealFor: [
        "Expectant mothers seeking pain-free pregnancy & pelvic conditioning",
        "New mothers recovering from normal delivery or C-section",
        "Women experiencing core weakness, backache, or pelvic floor concerns",
        "Women looking for safe, doctor-supervised conditioning for PCOS or menopause",
      ],
      benefits: [
        "100% private, discreet consultation & therapy suites",
        "Led by certified women's health physiotherapists",
        "Available in-clinic or in the comfort of your home via home visits",
      ],
    },
    bookHref: "#bookappoitment",
  },
  {
    id: "agewell-50",
    brandName: "AGEWELL 50+",
    byline: "by PhysioPHY",
    category: "Active Ageing & Independence",
    summary:
      "Dedicated geriatric and functional mobility care designed to help older adults move pain-free, preserve balance, and live independently.",
    image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-fitness-active-ageing.jpg",
    tags: ["Strength", "Balance", "Mobility", "Healthy Ageing"],
    icon: Users,
    theme: {
      primaryColor: "#0284c7",
      gradientFrom: "from-sky-500",
      gradientTo: "to-blue-600",
      badgeBg: "bg-sky-50",
      badgeText: "text-sky-700",
      badgeBorder: "border-sky-200",
      accentGlow: "rgba(2, 132, 199, 0.15)",
    },
    modalDetails: {
      heading: "AGEWELL 50+ by PhysioPHY — Vitality & Lifelong Independence",
      description:
        "Agewell 50+ is our specialized vertical devoted to healthy ageing, mobility preservation, and fall prevention. Designed by clinical specialists, our programs empower seniors to regain balance, alleviate joint stiffness, and maintain vibrant independence.",
      keyPrograms: [
        "Dynamic Balance & Scientific Fall Prevention Training",
        "Osteoarthritis, Osteoporosis & Joint Mobility Care",
        "Functional Strength & Endurance for Daily Activities",
        "Post-Joint Replacement & Fracture Rehabilitation",
        "Neurological Ageing Care (Parkinson's, Tremors, Stroke recovery)",
      ],
      idealFor: [
        "Adults 50+ looking to stay active, agile, and pain-free",
        "Seniors dealing with knee, hip, or back osteoarthritis",
        "Individuals with balance unsteadiness or fear of falling",
        "Elderly family members requiring gentle, compassionate doorstep therapy",
      ],
      benefits: [
        "Gentle, respectful, patient-paced treatment protocols",
        "Available at our clinic branches and through doorstep home visits",
        "Regular progress assessments and home safety guidance for families",
      ],
    },
    bookHref: "#bookappoitment",
  },
];

/**
 * Lookup helper functions for dynamic routes
 */
export function getSpecialityBySlug(slug: string): ClinicalSpecialityItem | undefined {
  return clinicalSpecialitiesData.find((s) => s.id === slug);
}

export function getConditionBySlug(
  specialitySlug: string,
  conditionSlug: string
): { speciality: ClinicalSpecialityItem; condition: TreatedCondition } | undefined {
  const speciality = getSpecialityBySlug(specialitySlug);
  if (!speciality) return undefined;
  const condition = speciality.conditions.find((c) => c.slug === conditionSlug);
  if (!condition) return undefined;
  return { speciality, condition };
}
