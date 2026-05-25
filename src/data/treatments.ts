import { 
  ClipboardCheck, 
  Sparkles, 
  Grid, 
  Scissors, 
  Layers, 
  Activity, 
  Droplet, 
  ScanLine 
} from "lucide-react";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  title: string;
  description: string;
  duration?: string;
}

export interface Treatment {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  iconName: string;
  benefits: string[];
  symptoms: string[];
  process: ProcessStep[];
  faqs: FAQItem[];
  painManagement: string;
  recoveryTimeline: string;
  priceEstimate: string;
  successRate: string;
  duration: string;
  highlightStat: string;
}

export const treatmentsData: Treatment[] = [
  {
    id: "dental-checkup",
    title: "Dental Checkup",
    shortDesc: "Comprehensive examination, digital analysis, and personalized treatment planning.",
    longDesc: "A routine dental checkup is the cornerstone of lifelong oral health. Dr. Monika Masal uses state-of-the-art diagnostic tools to identify potential concerns before they develop, ensuring your teeth remain strong, healthy, and beautiful.",
    iconName: "ClipboardCheck",
    benefits: [
      "Early detection of tooth decay and gum disease",
      "Oral cancer screening for proactive wellness",
      "Customized hygiene and treatment guidelines",
      "Prevents complex, expensive procedures in the future"
    ],
    symptoms: [
      "Routine preventive check (every 6 months)",
      "Mild tooth sensitivity to hot or cold",
      "Bleeding gums when brushing or flossing",
      "Persistent bad breath or bad taste"
    ],
    process: [
      {
        title: "Digital Imaging & X-Rays",
        description: "High-resolution digital scans to visualize structural integrity below the gumline.",
        duration: "10 mins"
      },
      {
        title: "Clinical Examination",
        description: "Dr. Masal examines teeth, gums, and oral soft tissues using high-definition intraoral cameras.",
        duration: "15 mins"
      },
      {
        title: "Hygiene Planning & Counseling",
        description: "A collaborative review of your scans and discussion of custom care recommendations.",
        duration: "10 mins"
      }
    ],
    faqs: [
      {
        question: "How often should I get a dental checkup?",
        answer: "We recommend a comprehensive dental examination every 6 months to maintain optimal oral health and intercept potential issues early."
      },
      {
        question: "Will the checkup be painful?",
        answer: "Not at all. Checkups are completely non-invasive and painless. We use ultra-gentle techniques to ensure you feel entirely at ease."
      }
    ],
    painManagement: "Completely painless and non-invasive. We use soft-touch diagnostic probes.",
    recoveryTimeline: "No recovery time needed. You can resume normal activities immediately.",
    priceEstimate: "₹300 - ₹500",
    successRate: "99.8%",
    duration: "30 - 45 Minutes",
    highlightStat: "Preventive Care"
  },
  {
    id: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    shortDesc: "Premium aesthetic smile makeovers, porcelain veneers, and whitening systems.",
    longDesc: "Unveil your most confident smile. Our luxury cosmetic dental services combine advanced artistic smile design with premium medical materials to create beautifully symmetrical, bright, and natural-looking smiles.",
    iconName: "Sparkles",
    benefits: [
      "Instantly boosts self-confidence and professional presence",
      "Corrects alignment, spacing, chips, and deep staining",
      "Tailored shape and shade matching to your facial aesthetics",
      "Durable, stain-resistant materials for a lifelong radiant smile"
    ],
    symptoms: [
      "Chipped, cracked, or worn down teeth",
      "Discolored, yellowed, or heavily stained enamel",
      "Asymmetrical spacing, gaps, or overlapping alignment",
      "Desire for a complete digital smile design makeover"
    ],
    process: [
      {
        title: "Digital Smile Mockup",
        description: "We design and preview your ideal smile shade, contour, and alignment on-screen before starting.",
        duration: "1 Day"
      },
      {
        title: "Precision Preparation",
        description: "Minimal micro-shaping of the enamel (if veneers are chosen) and dynamic shade matching.",
        duration: "1-2 Hours"
      },
      {
        title: "Premium Fitting",
        description: "Bonding custom-crafted porcelain veneers or medical resins using high-strength curing lasers.",
        duration: "1-2 Hours"
      }
    ],
    faqs: [
      {
        question: "How long do porcelain veneers last?",
        answer: "With good oral hygiene and regular checkups, premium porcelain veneers can easily last 10 to 15 years or longer."
      },
      {
        question: "Is cosmetic dentistry painful?",
        answer: "Most procedures are minimally invasive. For veneer preparation, we apply localized numbing gels to ensure absolute comfort."
      }
    ],
    painManagement: "Localized numbing gel and micro-anesthetics ensure complete comfort.",
    recoveryTimeline: "Mild sensitivity for 24-48 hours; immediate resume of daily routine.",
    priceEstimate: "Varies by treatment",
    successRate: "98.5%",
    duration: "1 - 2 Sessions",
    highlightStat: "Artistic Design"
  },
  {
    id: "dentures-bridges",
    title: "Dentures & Bridges",
    shortDesc: "High-end crown and bridge restorations and lightweight, natural dentures.",
    longDesc: "Restore full bite function and facial symmetry with our custom prosthetic solutions. Dr. Monika Masal provides highly durable, lightweight, and natural-looking dentures and bridges tailored to your unique jaw anatomy.",
    iconName: "Grid",
    benefits: [
      "Restores natural speaking patterns and chewing ability",
      "Prevents surrounding teeth from shifting out of alignment",
      "Supports facial muscles, preventing a sunken appearance",
      "Designed with ultra-comfortable, biocompatible materials"
    ],
    symptoms: [
      "One or more missing adjacent teeth",
      "Difficulty chewing food or clear pronunciation",
      "Shifting or loose alignment of existing teeth",
      "Sunken facial contours due to bone reabsorption"
    ],
    process: [
      {
        title: "High-Precision Impression",
        description: "3D digital scans or high-detail physical impressions of your jaw and bite alignment.",
        duration: "30 mins"
      },
      {
        title: "Custom Fabrication",
        description: "Our elite dental lab models the crown, bridge, or denture with customized shade and shape.",
        duration: "3-5 Days"
      },
      {
        title: "Final Fitting & Adjustment",
        description: "Precise bonding of the bridge or custom adjustment of the denture for a snug, secure fit.",
        duration: "45 mins"
      }
    ],
    faqs: [
      {
        question: "What is the difference between a bridge and a denture?",
        answer: "A bridge is a fixed restoration bonded permanently to adjacent teeth, whereas a denture is a removable prosthetic designed for partial or full tooth replacement."
      },
      {
        question: "How do I care for my new bridge or denture?",
        answer: "Bridges are brushed and flossed just like natural teeth. Removable dentures are cleaned daily with specialized cleaners and soaked overnight."
      }
    ],
    painManagement: "Mild localized pressure during installation, controlled with gentle touch.",
    recoveryTimeline: "3 to 7 days adjustment period to speak and eat comfortably.",
    priceEstimate: "Based on materials",
    successRate: "97.6%",
    duration: "2 - 3 Visits",
    highlightStat: "Structural Strength"
  },
  {
    id: "tooth-extraction",
    title: "Tooth Extraction",
    shortDesc: "Gentle, atraumatic extraction of damaged, crowded, or impacted wisdom teeth.",
    longDesc: "When a tooth is severely damaged or impacted, a gentle extraction is sometimes the healthiest path forward. Dr. Monika Masal performs atraumatic extractions to minimize post-op discomfort and preserve surrounding bone structure.",
    iconName: "Scissors",
    benefits: [
      "Relieves chronic, severe tooth pain and inflammation",
      "Prevents deep bacterial infection from spreading to adjacent teeth",
      "Corrects crowding to allow for proper orthodontic alignment",
      "Ultra-gentle techniques preserve jawbone thickness for implants"
    ],
    symptoms: [
      "Severe throbbing toothache unresponsive to medication",
      "Swelling around the gums, jaw, or facial structures",
      "Impacted, painful, or infected wisdom teeth",
      "Severe structural fracture of a tooth beneath the gumline"
    ],
    process: [
      {
        title: "Localized Anesthesia",
        description: "Administration of micro-anesthesia to block all nerve sensation in the target zone.",
        duration: "5 mins"
      },
      {
        title: "Atraumatic Extraction",
        description: "Gentle rocking and lifting of the tooth to carefully release it with zero bone damage.",
        duration: "15-30 mins"
      },
      {
        title: "PRF or Socket Preservation",
        description: "Placing biocompatible dressings to encourage swift blood clotting and bone healing.",
        duration: "10 mins"
      }
    ],
    faqs: [
      {
        question: "Will it hurt during the extraction?",
        answer: "You will not feel any pain. The local anesthetic completely numbs the area. You will only feel a mild, brief pressure sensation."
      },
      {
        question: "How long does the socket take to heal?",
        answer: "The gum tissue heals in about 1-2 weeks, while the underlying bone fully regenerates over 3-6 months, preparing it for an implant."
      }
    ],
    painManagement: "Advanced local anesthetics, pain-free injection system, and post-op care guides.",
    recoveryTimeline: "3 - 5 days for full comfort, resume soft food diet in 24 hours.",
    priceEstimate: "₹1,000 - ₹3,000",
    successRate: "99.5%",
    duration: "30 - 60 Minutes",
    highlightStat: "Atraumatic Care"
  },
  {
    id: "dental-fillings",
    title: "Dentist Fillings & Coating",
    shortDesc: "Biocompatible composite tooth-colored fillings and protective pediatric sealants.",
    longDesc: "Treat cavities and protect fragile grooves with our premium composite restorations. Using mercury-free, metal-free materials, we seamlessly reconstruct your tooth's natural shape, color, and strength.",
    iconName: "Layers",
    benefits: [
      "Arrests active tooth decay and seals out bacteria",
      "Tooth-colored composite blends invisibly with natural enamel",
      "Preserves maximal healthy tooth structure during preparation",
      "Bonds directly to the tooth to restore original load strength"
    ],
    symptoms: [
      "Dark spots, holes, or visible pits on the teeth",
      "Sharp pain when eating sweet, hot, or cold foods",
      "Food consistently getting trapped between specific teeth",
      "Rough or jagged edges felt by the tongue"
    ],
    process: [
      {
        title: "Decay Removal",
        description: "Precision micro-cleansing of the cavity to remove compromised enamel and bacteria.",
        duration: "15 mins"
      },
      {
        title: "Composite Layering",
        description: "Applying biocompatible composite resin in thin layers, matching your enamel shade.",
        duration: "15 mins"
      },
      {
        title: "Laser Curing & Polish",
        description: "Hardening the composite with a blue light laser, then shaping and polishing for a smooth bite.",
        duration: "10 mins"
      }
    ],
    faqs: [
      {
        question: "Are your fillings silver or white?",
        answer: "We use only state-of-the-art white composite resin and glass ionomers. They are 100% metal-free, mercury-free, and blend beautifully."
      },
      {
        question: "How long do tooth-colored fillings last?",
        answer: "Composite fillings usually last between 7 to 10 years, and even longer with regular flossing and dental checkups."
      }
    ],
    painManagement: "Minimal to no discomfort. Local numbing gel applied prior to quick local block.",
    recoveryTimeline: "Immediate recovery; wait to eat until the localized numbness wears off.",
    priceEstimate: "₹800 - ₹1,800",
    successRate: "99.1%",
    duration: "30 - 45 Minutes",
    highlightStat: "Composite Artistry"
  },
  {
    id: "root-canal",
    title: "Root Canal Treatment",
    shortDesc: "Painless, rotary endodontic therapy to save severely infected or damaged teeth.",
    longDesc: "Save your natural tooth and eliminate intense pain with our state-of-the-art, computerized rotary root canal treatments. Dr. Monika Masal specializes in single-visit, highly efficient, and virtually painless endodontic procedures.",
    iconName: "Activity",
    benefits: [
      "Provides immediate, permanent relief from severe tooth pain",
      "Saves the natural tooth, preventing bone loss and shifts",
      "Rotary endodontics ensure quick, highly precise treatment",
      "Eliminates the spread of deep infections to the jawbone"
    ],
    symptoms: [
      "Severe, throbbing toothache that worsens when lying down",
      "Prolonged sensitivity to hot or cold foods/liquids",
      "Pimple-like swelling on the gums near the painful tooth",
      "Discoloration or darkening of the affected tooth"
    ],
    process: [
      {
        title: "Access & Cleanse",
        description: "Dr. Masal creates a micro-access point and uses advanced rotary instruments to gently clean the infected pulp canals.",
        duration: "20 mins"
      },
      {
        title: "Biomechanical Shaping",
        description: "Canals are thoroughly disinfected, shaped, and flushed with sterile antibacterial solutions.",
        duration: "15 mins"
      },
      {
        title: "3D Gutta-Percha Sealing",
        description: "Canals are packed with a natural, biocompatible sealant to prevent future bacterial entry.",
        duration: "15 mins"
      }
    ],
    faqs: [
      {
        question: "Is a Root Canal painful?",
        answer: "No. With modern local anesthetics and rotary endodontics, a root canal feels no different than getting a standard filling. It actually relieves your pain!"
      },
      {
        question: "Do I need a crown after a Root Canal?",
        answer: "Yes, we strongly recommend a crown. Since the tooth's living pulp is removed, it becomes brittle over time. A crown protects it from fracturing."
      }
    ],
    painManagement: "Advanced nerve blocks, micro-rotary files for rapid, vibration-free treatment.",
    recoveryTimeline: "Mild soreness for 2-3 days, managed easily with simple over-the-counter medication.",
    priceEstimate: "₹2,500 - ₹5,000",
    successRate: "96.8%",
    duration: "45 - 60 Minutes",
    highlightStat: "Saves Natural Teeth"
  },
  {
    id: "teeth-cleaning",
    title: "Teeth Cleaning & Polishing",
    shortDesc: "Ultrasonic scaling, air-polishing, and deep stain removal for pristine hygiene.",
    longDesc: "Experience a deep, refreshing clean. Using advanced ultrasonic scalers, we sweep away stubborn plaque, tartar, and coffee/tobacco stains that normal brushing cannot reach, giving you fresh breath and healthy gums.",
    iconName: "Droplet",
    benefits: [
      "Removes built-up tartar (calculus) that causes gum disease",
      "Polishes off coffee, tea, and smoking stains for a brighter look",
      "Instantly freshens breath by eliminating bacterial reservoirs",
      "Maintains strong gum attachment and prevents bone loss"
    ],
    symptoms: [
      "Yellow or brown crusty build-up near the gumline",
      "Swollen, tender, or red gums that bleed when flossing",
      "Persistent bad breath (halitosis)",
      "Smoker's stains or dark coffee/tea stains on enamel"
    ],
    process: [
      {
        title: "Ultrasonic Scaling",
        description: "Gentle high-frequency sound waves glide along the teeth, vibrating off calcified tartar.",
        duration: "20 mins"
      },
      {
        title: "Fine Hand Scaling",
        description: "Detailed hand instruments clean hard-to-reach pockets between tight teeth.",
        duration: "10 mins"
      },
      {
        title: "Prophy Jet Polishing",
        description: "A gentle slurry of micro-particles sweeps away residual stains, leaving teeth glassy smooth.",
        duration: "10 mins"
      }
    ],
    faqs: [
      {
        question: "Does ultrasonic teeth cleaning damage the enamel?",
        answer: "No. Ultrasonic scaling uses high-frequency vibrations and water spray to break down tartar. It does not scratch or weaken your natural tooth enamel."
      },
      {
        question: "Will my teeth feel sensitive after a cleaning?",
        answer: "You may feel mild sensitivity to cold for 24 hours if we removed a large amount of tartar. This is completely normal and fades quickly."
      }
    ],
    painManagement: "Water-cooled tip minimizes heat; desensitizing paste applied post-treatment.",
    recoveryTimeline: "Immediate recovery. Gums may feel slightly tingly for a few hours.",
    priceEstimate: "₹1,000 - ₹1,500",
    successRate: "99.9%",
    duration: "30 - 45 Minutes",
    highlightStat: "Fresh Breath"
  },
  {
    id: "dental-xray",
    title: "Dental X-Ray",
    shortDesc: "Ultra-low radiation digital radiography and panoramic intraoral scans.",
    longDesc: "See what lies beneath. Our digital dental X-rays provide instantaneous, highly detailed images of your teeth, roots, and jawbone structure with 90% less radiation than traditional film X-rays.",
    iconName: "ScanLine",
    benefits: [
      "Provides crucial diagnostic data unseen by the naked eye",
      "90% reduction in radiation exposure compared to old film X-rays",
      "Instantaneous image display for immediate discussion",
      "Assists in high-precision implant and root canal mapping"
    ],
    symptoms: [
      "Unexplained pain deep within the jaw or under old fillings",
      "Monitoring child jaw development or wisdom teeth alignment",
      "Pre-surgical mapping for extractions or implants",
      "Assessing bone density loss due to gum disease"
    ],
    process: [
      {
        title: "Positioning the Sensor",
        description: "A small, rounded digital sensor is comfortably placed inside your mouth.",
        duration: "2 mins"
      },
      {
        title: "Exposure",
        description: "The digital X-ray machine is positioned externally; captures image in a fraction of a second.",
        duration: "1 sec"
      },
      {
        title: "Instant Diagnostic Review",
        description: "The image is rendered immediately on the doctor's monitor for patient consultation.",
        duration: "5 mins"
      }
    ],
    faqs: [
      {
        question: "Are digital dental X-rays safe?",
        answer: "Yes, absolutely. Digital radiography uses ultra-low radiation doses, and we provide protective lead aprons for complete safety."
      },
      {
        question: "Why do I need X-rays if my teeth don't hurt?",
        answer: "Many dental conditions, like interdental cavities, bone loss, or cysts, develop silently without any pain. X-rays reveal them early."
      }
    ],
    painManagement: "Entirely non-contact, painless, and completed in seconds.",
    recoveryTimeline: "No recovery. Safe for all patients (we follow strict protocols for pregnancy).",
    priceEstimate: "₹200 - ₹500",
    successRate: "100%",
    duration: "5 - 10 Minutes",
    highlightStat: "Low Radiation"
  }
];
