export interface Product {
  id: number;
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  description: string;
  images: string[];
  stock: number;
  prescriptionRequired: boolean;
  featured: boolean;
  bestseller: boolean;
}

type ProductEntry = [
  slug: string,
  name: string,
  brand: string,
  price: number,
  originalPrice: number,
  description: string,
];

const productData: Record<string, ProductEntry[]> = {
  Medicines: [
    ["paracetamol-tablets", "Paracetamol Tablets", "Generic", 35, 45, "Paracetamol tablet pack for general medicine catalogue."],
    ["ors-electrolyte", "ORS Electrolyte Sachets", "Electral", 22, 25, "Oral rehydration electrolyte sachets."],
    ["antacid-tablets", "Antacid Tablets", "Digene", 55, 65, "Antacid tablets for acidity relief."],
    ["vitamin-c-tablets", "Vitamin C Tablets", "Limcee", 35, 45, "Vitamin C supplement tablets."],
    ["cetirizine-tablets", "Cetirizine Tablets", "Generic", 25, 35, "Antihistamine medicine product."],
    ["pain-relief-gel", "Pain Relief Gel", "Volini", 120, 145, "Topical pain relief gel product."],
    ["cough-syrup", "Cough Syrup", "Benadryl", 110, 130, "Cough syrup product. Check formulation and label."],
    ["digestive-tablets", "Digestive Tablets", "Hajmola", 30, 40, "Digestive tablets product."],
    ["multivitamin-tablets", "Multivitamin Tablets", "HealthKart", 199, 249, "Multivitamin supplement pack."],
    ["cold-relief-tablets", "Cold Relief Tablets", "Generic", 45, 60, "Cold relief medicine product. Check ingredients and label."],
  ],

  "Medical Equipment": [
    ["digital-thermometer", "Digital Thermometer", "Dr. Morepen", 199, 299, "Digital thermometer for measuring body temperature."],
    ["digital-bp-monitor", "Digital BP Monitor", "Dr. Trust", 1499, 1999, "Digital blood pressure monitor for home use."],
    ["pulse-oximeter", "Pulse Oximeter", "Dr. Morepen", 899, 1199, "Finger pulse oximeter for oxygen saturation readings."],
    ["nebulizer-machine", "Nebulizer Machine", "Omron", 1899, 2299, "Nebulizer machine for aerosol delivery as directed."],
    ["glucometer", "Blood Glucose Meter", "Accu-Chek", 999, 1299, "Blood glucose monitoring device."],
    ["weighing-scale", "Digital Weighing Scale", "HealthSense", 799, 999, "Digital weighing scale for body weight measurement."],
    ["heating-pad", "Electric Heating Pad", "Dr. Trust", 699, 899, "Heating pad for warmth and comfort."],
    ["wheelchair", "Foldable Wheelchair", "Medimove", 5999, 7499, "Foldable wheelchair for mobility assistance."],
    ["walking-stick", "Walking Stick", "Vissco", 499, 699, "Walking stick for mobility support."],
    ["medical-mask", "Disposable Medical Masks", "SafeCare", 99, 149, "Disposable medical masks for daily use."],
  ],

  "Personal Care": [
    ["hand-sanitizer", "Hand Sanitizer 500ml", "Dettol", 120, 150, "Hand sanitizer for everyday hand hygiene."],
    ["gentle-face-wash", "Gentle Face Wash", "Cetaphil", 299, 399, "Gentle facial cleanser for daily skincare."],
    ["moisturizing-cream", "Moisturizing Cream", "Nivea", 199, 249, "Moisturizing cream for daily skin care."],
    ["body-lotion", "Body Lotion", "Vaseline", 250, 299, "Body lotion for skin moisturization."],
    ["shampoo", "Daily Care Shampoo", "Dove", 220, 275, "Shampoo for everyday hair care."],
    ["toothpaste", "Fresh Mint Toothpaste", "Colgate", 110, 145, "Toothpaste for daily oral hygiene."],
    ["toothbrush", "Soft Toothbrush", "Oral-B", 65, 90, "Soft toothbrush for daily oral care."],
    ["lip-balm", "Lip Balm", "Nivea", 99, 125, "Lip balm for dry lips."],
    ["sunscreen", "SPF Sunscreen", "Neutrogena", 399, 499, "Sunscreen for sun protection."],
    ["cotton-buds", "Cotton Buds Pack", "Johnson's", 75, 99, "Cotton buds for personal care."],
  ],
  "Diabetic Care": [
  ["diabetic-glucometer","Blood Glucose Meter","Accu-Chek",999,1299, "Blood glucose monitoring device for diabetes care."],
  ["glucose-test-strips","Glucose Test Strips","Accu-Chek", 599,749,"Compatible glucose test strips for blood sugar monitoring."],
  ["lancets", "Blood Glucose Lancets", "Dr. Morepen", 199, 249, "Lancets for use with compatible blood glucose testing devices."],
  [ "diabetic-footwear", "Diabetic Comfort Footwear", "Vissco", 1299, 1599, "Comfortable footwear designed for foot support." ],
  ["diabetic-socks","Diabetic Comfort Socks","Doctor's Choice",299,399,"Comfort socks designed for people requiring diabetic foot care." ],
  [ "sugar-free-snacks", "Sugar Free Snacks", "Diabexy", 249, 299, "Sugar-conscious snack product." ],
  ["sugar-free-biscuits","Sugar Free Biscuits","Diabexy",149,199,"Biscuits marketed for sugar-conscious diets."],
  ["diabetic-lotion","Diabetic Foot Moisturizing Cream","Footcare",299,399,"Moisturizing cream for dry feet."],
  ["diabetes-care-kit", "Diabetes Monitoring Kit","Dr. Morepen",   1499,   1899,   "Diabetes monitoring kit containing compatible monitoring supplies."],
  ["insulin-cooler-bag","Insulin Cooler Bag","Frio",999,1299,"Insulin storage cooling pouch. Follow medicine storage requirements."
  ],
],

  "Healthcare": [
    ["multivitamin", "Daily Multivitamin", "HealthKart", 399, 499, "Multivitamin supplement product."],
    ["omega-3", "Omega 3 Capsules", "TrueBasics", 599, 799, "Omega 3 supplement capsules."],
    ["protein-powder", "Protein Powder", "MuscleBlaze", 899, 1199, "Protein supplement product."],
    ["calcium-supplement", "Calcium Supplement", "Shelcal", 220, 280, "Calcium supplement product."],
    ["health-drink", "Nutrition Health Drink", "Horlicks", 299, 350, "Nutrition drink powder."],
    ["herbal-tea", "Herbal Tea", "Organic India", 180, 240, "Herbal tea blend."],
    ["fitness-band", "Resistance Fitness Band", "Boldfit", 299, 399, "Resistance band for exercise and fitness."],
    ["yoga-mat", "Yoga Mat", "Strauss", 599, 799, "Yoga mat for exercise and stretching."],
    ["massage-roller", "Body Massage Roller", "HealthSense", 499, 699, "Massage roller for body relaxation."],
    ["hot-water-bottle", "Hot Water Bottle", "Classic", 199, 299, "Hot water bottle for warmth and comfort."],
  ],

  "First Aid": [
    ["first-aid-kit", "Home First Aid Kit", "HealthSense", 499, 699, "First aid kit for basic home healthcare supplies."],
    ["adhesive-bandages", "Adhesive Bandages Pack", "Band-Aid", 50, 70, "Adhesive bandages for minor cuts and scrapes."],
    ["sterile-gauze", "Sterile Gauze Pads", " gauzeCare", 99, 129, "Sterile gauze pads for wound dressing supplies."],
    ["medical-tape", "Medical Adhesive Tape", "3M", 85, 120, "Medical tape for securing dressings."],
    ["antiseptic-liquid", "Antiseptic Liquid", "Dettol", 120, 150, "Antiseptic liquid product."],
    ["cotton-roll", "Absorbent Cotton Roll", "Dyna", 90, 120, "Absorbent cotton roll for first aid supplies."],
    ["instant-cold-pack", "Instant Cold Pack", "Generic", 150, 199, "Instant cold pack for emergency cooling."],
    ["scissors", "First Aid Scissors", "Medicare", 120, 170, "Scissors for first aid kit use."],
    ["crepe-bandage", "Crepe Bandage", "Vissco", 110, 150, "Elastic crepe bandage for support and dressing."],
    ["disposable-gloves", "Disposable Examination Gloves", "SafeCare", 150, 199, "Disposable gloves for basic healthcare use."],
  ],

  "Baby Care": [
    ["baby-diapers", "Baby Diapers Pack", "Pampers", 499, 599, "Baby diapers for everyday care."],
    ["baby-wipes", "Baby Wet Wipes", "Huggies", 149, 199, "Soft baby wipes for gentle cleaning."],
    ["baby-lotion", "Baby Lotion", "Johnson's", 220, 275, "Baby lotion for gentle skin moisturization."],
    ["baby-shampoo", "Baby Shampoo", "Mamaearth", 199, 249, "Baby shampoo for gentle hair cleansing."],
    ["baby-powder", "Baby Powder", "Johnson's", 180, 220, "Baby powder product."],
    ["baby-oil", "Baby Massage Oil", "Dabur", 250, 320, "Baby massage oil product."],
    ["baby-soap", "Baby Bath Soap", "Sebamed", 120, 150, "Baby bathing soap product."],
    ["baby-feeding-bottle", "Baby Feeding Bottle", "Philips Avent", 399, 499, "Baby feeding bottle."],
    ["baby-nail-cutter", "Baby Nail Clipper", "Chicco", 199, 249, "Baby nail care clipper."],
    ["baby-thermometer", "Baby Digital Thermometer", "Dr. Morepen", 249, 349, "Digital thermometer for checking temperature."],
  ],
};

const categoryOrder = [
  "Medicines",
  "Medical Equipment",
  "Personal Care",
  "Diabetic Care",
  "Healthcare",
  "First Aid",
  "Baby Care",
];

export const products: Product[] = categoryOrder.flatMap((category) =>
  productData[category].map((item, index) => {
    const [slug, name, brand, price, originalPrice, description] = item;

    return {
      id: categoryOrder.indexOf(category) * 10 + index + 1,
      slug,
      name,
      brand,
      category,
      price,
      originalPrice,
      rating: Number((4.1 + (index % 5) * 0.1).toFixed(1)),
      reviews: 25 + index * 12,
      description,
      images: [`/images/products/${slug}.jpg`],
      stock: 10 + index * 5,
      prescriptionRequired: false,
      featured: index < 3,
      bestseller: index % 3 === 0,
    };
  })
);