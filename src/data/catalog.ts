// Generated from the live crunchbury.in catalogue (names, descriptions, pack sizes, prices and photos).
// Prices are in rupees. Edit values here until the catalogue moves to a database.
export type Category = "traditional" | "sprouted" | "wholesome" | "bundles";

export interface Variant {
  id: string;
  label: string;
  price: number;
  compareAt?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  summary: string;
  description?: string;
  images: string[];
  variants: Variant[];
  bestSeller: boolean;
  newArrival: boolean;
  includes?: string[];
}

export const products: Product[] = [
  {
    "id": "1023",
    "slug": "ajwain-cookies",
    "name": "Ajwain and Jaggery Cookies",
    "category": "sprouted",
    "summary": "Crunchy Ajwain and Jaggery cookies are made with sprouted jowar flour and whole wheat flour, making them perfect for tea-time snacking.",
    "images": [
      "/__l5e/assets-v1/70de9b56-90b9-4c2d-8456-ebd1000ffa1a/ajwain-cookies-1.webp",
      "/__l5e/assets-v1/64f8395a-2df0-40c0-802d-f522bd17b08f/ajwain-cookies-2.webp",
      "/__l5e/assets-v1/916b1587-4c24-429c-955e-03a21a6efc60/ajwain-cookies-3.webp",
      "/__l5e/assets-v1/325560c2-63c4-486d-8093-138c114a54b3/ajwain-cookies-4.webp",
      "/__l5e/assets-v1/32831b89-efd8-47e7-acbe-752bee2ea8a5/ajwain-cookies-5.webp"
    ],
    "variants": [
      {
        "id": "13636",
        "label": "180g",
        "price": 170.0
      },
      {
        "id": "13637",
        "label": "500g",
        "price": 340.85,
        "compareAt": 401.0
      },
      {
        "id": "13638",
        "label": "1kg",
        "price": 604.8,
        "compareAt": 756.0
      },
      {
        "id": "13639",
        "label": "2kg",
        "price": 1062.75,
        "compareAt": 1417.0
      }
    ],
    "bestSeller": false,
    "newArrival": false
  },
  {
    "id": "2418",
    "slug": "atta-millet-cookies",
    "name": "Atta and Millet Cookies",
    "category": "sprouted",
    "summary": "Flavorful Atta and Millet cookies are made with sprouted jowar flour and whole wheat flour – an ideal choice for everyday tea-time snacking",
    "images": [
      "/__l5e/assets-v1/e27eba3e-9aee-41b9-a070-2231c6ce52d0/atta-millet-cookies-1.webp",
      "/__l5e/assets-v1/a576d859-19f7-429d-b1e9-aaad51eaff9b/atta-millet-cookies-2.webp",
      "/__l5e/assets-v1/4816bca0-57b3-4b64-9cf4-6bb566504be1/atta-millet-cookies-3.webp",
      "/__l5e/assets-v1/643486b9-eb56-49e9-b95f-cb83ad3b2268/atta-millet-cookies-4.webp",
      "/__l5e/assets-v1/2f2a5d88-d23d-4881-b3f7-64ebebd22fbf/atta-millet-cookies-5.webp"
    ],
    "variants": [
      {
        "id": "13672",
        "label": "180g",
        "price": 170.0
      },
      {
        "id": "13673",
        "label": "500g",
        "price": 340.85,
        "compareAt": 401.0
      },
      {
        "id": "13674",
        "label": "1kg",
        "price": 604.8,
        "compareAt": 756.0
      },
      {
        "id": "13675",
        "label": "2kg",
        "price": 1062.75,
        "compareAt": 1417.0
      }
    ],
    "bestSeller": false,
    "newArrival": false
  },
  {
    "id": "2419",
    "slug": "sattu-pista-cookies",
    "name": "Sattu and Pistachio Cookies",
    "category": "sprouted",
    "summary": "Fine-crafted Sattu & Pistachio Cookies are made with sprouted jowar flour, sattu flour, whole wheat flour, and pistachios – a classic addition to your daily snack routine.",
    "images": [
      "/__l5e/assets-v1/97f50383-4356-4526-8ecf-e738155d36b8/sattu-pista-cookies-1.webp",
      "/__l5e/assets-v1/5177de44-c3bc-4dc4-968a-ba22cb181394/sattu-pista-cookies-2.webp",
      "/__l5e/assets-v1/a84a0054-b836-4483-a01e-99cdeb67da6f/sattu-pista-cookies-3.webp",
      "/__l5e/assets-v1/ee02643b-0d8a-4176-a28a-ee201c4819a7/sattu-pista-cookies-4.webp",
      "/__l5e/assets-v1/4d690989-447b-4c99-9cdd-7b924ccd9521/sattu-pista-cookies-5.webp",
      "/__l5e/assets-v1/150c0fff-5a43-4871-ab23-6e2de36941d7/sattu-pista-cookies-6.webp"
    ],
    "variants": [
      {
        "id": "13676",
        "label": "180g",
        "price": 240.0
      },
      {
        "id": "13677",
        "label": "500g",
        "price": 481.95,
        "compareAt": 567.0
      },
      {
        "id": "13678",
        "label": "1kg",
        "price": 853.6,
        "compareAt": 1067.0
      },
      {
        "id": "13679",
        "label": "2kg",
        "price": 1500.0,
        "compareAt": 2000.0
      }
    ],
    "bestSeller": false,
    "newArrival": false
  },
  {
    "id": "2420",
    "slug": "choco-almond-cookies",
    "name": "Chocolate and Almond Cookies",
    "category": "sprouted",
    "summary": "Wholesome Chocolate and Almond cookies are crafted with sprouted jowar flour, whole wheat flour, nutty almonds and cocoa powder for a satisfying crunch.",
    "images": [
      "/__l5e/assets-v1/a2c7c52b-f804-42ea-96d7-69225c8da821/choco-almond-cookies-1.webp",
      "/__l5e/assets-v1/397d88c4-dfd7-4674-89a2-f620b94ca18a/choco-almond-cookies-2.webp",
      "/__l5e/assets-v1/bd51ce8c-f3f5-4533-8ef9-724675edad9f/choco-almond-cookies-3.webp",
      "/__l5e/assets-v1/fded7af2-864c-4daf-a850-711aaa580f80/choco-almond-cookies-4.webp",
      "/__l5e/assets-v1/7cf94c1d-dea7-466d-958b-8c21b55c2f98/choco-almond-cookies-5.webp",
      "/__l5e/assets-v1/1f74f328-ae89-433c-8f00-9976069c3ac9/choco-almond-cookies-6.webp"
    ],
    "variants": [
      {
        "id": "13668",
        "label": "180g",
        "price": 230.0
      },
      {
        "id": "13669",
        "label": "500g",
        "price": 461.55,
        "compareAt": 543.0
      },
      {
        "id": "13670",
        "label": "1kg",
        "price": 817.6,
        "compareAt": 1022.0
      },
      {
        "id": "13671",
        "label": "2kg",
        "price": 1437.75,
        "compareAt": 1917.0
      }
    ],
    "bestSeller": true,
    "newArrival": false
  },
  {
    "id": "2422",
    "slug": "sattu-cranberry-cookies",
    "name": "Sattu and Cranberry Cookies",
    "category": "sprouted",
    "summary": "Golden-crisp Sattu and Cranberry cookies are made with sprouted jowar flour, sattu flour, whole wheat flour, and cranberry – a tasty treat for a quick energy boost.",
    "images": [
      "/__l5e/assets-v1/453f745d-4e48-4895-b36b-3cff5cba6d27/sattu-cranberry-cookies-1.webp",
      "/__l5e/assets-v1/8b4fa83c-9a80-45fe-a42f-cfb763fa4e85/sattu-cranberry-cookies-2.webp",
      "/__l5e/assets-v1/53500fcd-ec1e-433e-bc3f-b06755c12f27/sattu-cranberry-cookies-3.webp",
      "/__l5e/assets-v1/02936afa-d20f-47a0-a5a9-1ccaf94e7613/sattu-cranberry-cookies-4.webp",
      "/__l5e/assets-v1/88b6e7c8-7c5c-448f-8f14-5e8028c1a07f/sattu-cranberry-cookies-5.webp",
      "/__l5e/assets-v1/6aa60754-fcba-40f3-9c68-65d56e721c7b/sattu-cranberry-cookies-6.webp"
    ],
    "variants": [
      {
        "id": "13660",
        "label": "180g",
        "price": 230.0
      },
      {
        "id": "13661",
        "label": "500g",
        "price": 461.55,
        "compareAt": 543.0
      },
      {
        "id": "13662",
        "label": "1kg",
        "price": 817.6,
        "compareAt": 1022.0
      },
      {
        "id": "13663",
        "label": "2kg",
        "price": 1437.75,
        "compareAt": 1917.0
      }
    ],
    "bestSeller": false,
    "newArrival": false
  },
  {
    "id": "2423",
    "slug": "amaranth-buckwheat-cookies",
    "name": "Amaranth and Buckwheat Cookies",
    "category": "sprouted",
    "summary": "Delicious Amaranth and Buckwheat cookies are handcrafted with sprouted jowar flour, amaranth flour and buckwheat flour – making them your best companion for chai break.",
    "images": [
      "/__l5e/assets-v1/06d3846d-f602-4e94-9423-f71e7ef8132a/amaranth-buckwheat-cookies-1.webp",
      "/__l5e/assets-v1/d4db7c97-8835-4176-afaa-a88cb7b5b80d/amaranth-buckwheat-cookies-2.webp",
      "/__l5e/assets-v1/1078b800-9c4a-4dee-8123-9b0d0895f440/amaranth-buckwheat-cookies-3.webp",
      "/__l5e/assets-v1/f0115720-3d88-4edd-9637-e46fb723e890/amaranth-buckwheat-cookies-4.webp",
      "/__l5e/assets-v1/ff7a1398-4e00-4a6d-bca1-dff20e65e226/amaranth-buckwheat-cookies-5.webp"
    ],
    "variants": [
      {
        "id": "13655",
        "label": "180g",
        "price": 280.0
      },
      {
        "id": "13656",
        "label": "500g",
        "price": 561.85,
        "compareAt": 661.0
      },
      {
        "id": "13657",
        "label": "1kg",
        "price": 995.2,
        "compareAt": 1244.0
      },
      {
        "id": "13658",
        "label": "2kg",
        "price": 1749.75,
        "compareAt": 2333.0
      }
    ],
    "bestSeller": false,
    "newArrival": false
  },
  {
    "id": "2424",
    "slug": "jeera-cookies",
    "name": "Jeera and Millet Cookies",
    "category": "sprouted",
    "summary": "Crispy Jeera & Millet cookies are created from sprouted jowar flour, whole wheat flour, jaggery and jeera – a guilt-free choice for your evening cravings.",
    "images": [
      "/__l5e/assets-v1/83826a78-124b-4401-aba9-58a842fd6bc3/jeera-cookies-1.webp",
      "/__l5e/assets-v1/e0157cec-d56c-489a-89e0-b919f7e7df10/jeera-cookies-2.webp",
      "/__l5e/assets-v1/4e4eacd6-b496-4c59-bff3-55314ad274a2/jeera-cookies-3.webp",
      "/__l5e/assets-v1/774a0a28-a1c3-49bc-89f2-5d9234206c78/jeera-cookies-4.webp",
      "/__l5e/assets-v1/f804cc2e-3f27-4c33-bc87-a31913ee9319/jeera-cookies-5.webp"
    ],
    "variants": [
      {
        "id": "13641",
        "label": "180g",
        "price": 170.0
      },
      {
        "id": "13642",
        "label": "500g",
        "price": 340.85,
        "compareAt": 401.0
      },
      {
        "id": "13643",
        "label": "1kg",
        "price": 604.8,
        "compareAt": 756.0
      },
      {
        "id": "13644",
        "label": "2kg",
        "price": 1062.75,
        "compareAt": 1417.0
      }
    ],
    "bestSeller": false,
    "newArrival": false
  },
  {
    "id": "4525",
    "slug": "coconut-cookies",
    "name": "Coconut and Millet Cookies",
    "category": "sprouted",
    "summary": "Crunchy Coconut and Millet cookies are thoughtfully crafted with sprouted jowar flour amaranth flour, buckwheat flour and coconut powder – a healthy snack for your late-night cravings.",
    "images": [
      "/__l5e/assets-v1/a649ff28-25c8-4fdd-a51a-344b63a8fc28/coconut-cookies-1.webp",
      "/__l5e/assets-v1/e6ee970b-8e72-495b-a620-367cb5c98133/coconut-cookies-2.webp",
      "/__l5e/assets-v1/e06ffbea-7e98-4d61-b289-28ba0e1e0733/coconut-cookies-3.webp",
      "/__l5e/assets-v1/e12b78c0-9187-424a-ad85-83cf87ffb59b/coconut-cookies-4.webp",
      "/__l5e/assets-v1/e393bba0-b631-46df-97e3-db57086e543c/coconut-cookies-5.webp",
      "/__l5e/assets-v1/83d4ce5a-63a4-4fcc-a6ca-f5cb93ce89cb/coconut-cookies-6.webp"
    ],
    "variants": [
      {
        "id": "13681",
        "label": "180g",
        "price": 220.0
      },
      {
        "id": "13682",
        "label": "500g",
        "price": 441.15,
        "compareAt": 519.0
      },
      {
        "id": "13683",
        "label": "1kg",
        "price": 782.4,
        "compareAt": 978.0
      },
      {
        "id": "13684",
        "label": "2kg",
        "price": 1374.75,
        "compareAt": 1833.0
      }
    ],
    "bestSeller": false,
    "newArrival": false
  },
  {
    "id": "4527",
    "slug": "cashew-and-pistachio-cookie",
    "name": "Cashew and Pistachio Cookies",
    "category": "sprouted",
    "summary": "Premium Cashew and Pistachio cookies are baked using sprouted jowar flour and whole wheat flour – a comforting snack for everyday moments.",
    "images": [
      "/__l5e/assets-v1/3e654cdf-a477-4905-8903-5eab103d194f/cashew-and-pistachio-cookie-1.webp",
      "/__l5e/assets-v1/58b67b08-66b8-461f-b0be-86da9fb9b2a0/cashew-and-pistachio-cookie-2.webp",
      "/__l5e/assets-v1/6027ee76-72ce-4379-81c9-e47eff15ffdf/cashew-and-pistachio-cookie-3.webp",
      "/__l5e/assets-v1/be207f2f-13a1-462e-96f2-917dfbf77e9e/cashew-and-pistachio-cookie-4.webp",
      "/__l5e/assets-v1/395ad9a5-658e-4e40-9a07-22c6fadc97c8/cashew-and-pistachio-cookie-5.webp",
      "/__l5e/assets-v1/3ce80986-96d2-4976-9503-d84fa9d9ce24/cashew-and-pistachio-cookie-6.webp"
    ],
    "variants": [
      {
        "id": "13650",
        "label": "180g",
        "price": 280.0
      },
      {
        "id": "13651",
        "label": "500g",
        "price": 561.85,
        "compareAt": 661.0
      },
      {
        "id": "13652",
        "label": "1kg",
        "price": 995.2,
        "compareAt": 1244.0
      },
      {
        "id": "13653",
        "label": "2kg",
        "price": 1749.75,
        "compareAt": 2333.0
      }
    ],
    "bestSeller": true,
    "newArrival": false
  },
  {
    "id": "4529",
    "slug": "tutti-fruity-cookies",
    "name": "Tutti Fruity and Cashew Cookies",
    "category": "sprouted",
    "summary": "Perfectly crisp Tutti Fruity and Cashew cookies are made with sprouted jowar flour, whole wheat flour, tutti fruity, and cashew – making them a comforting snack for kid and adults alike.",
    "images": [
      "/__l5e/assets-v1/fda138aa-e46e-440b-bcbb-e005cd2ae535/tutti-fruity-cookies-1.webp",
      "/__l5e/assets-v1/4ad4d193-588b-49d6-ba5d-97cf305579e1/tutti-fruity-cookies-2.webp",
      "/__l5e/assets-v1/42564ef0-e148-4159-9a22-01944fcd1dbb/tutti-fruity-cookies-3.webp"
    ],
    "variants": [
      {
        "id": "13664",
        "label": "180g",
        "price": 200.0
      },
      {
        "id": "13665",
        "label": "500g",
        "price": 401.2,
        "compareAt": 472.0
      },
      {
        "id": "13666",
        "label": "1kg",
        "price": 711.2,
        "compareAt": 889.0
      },
      {
        "id": "13667",
        "label": "2kg",
        "price": 1250.25,
        "compareAt": 1667.0
      }
    ],
    "bestSeller": false,
    "newArrival": false
  },
  {
    "id": "8483",
    "slug": "oats-and-raisin-cookies",
    "name": "Oats and Raisin Cookies",
    "category": "sprouted",
    "summary": "Light and crunchy Oat & Raisins cookies are skillfully baked using sprouted jowar flour, whole wheat flour, oat flour, oats and raisins – a guilt-free snack choice for evening chai cravings.",
    "images": [
      "/__l5e/assets-v1/62db1d25-62fe-46ab-b827-e5a4aaa0ec34/oats-and-raisin-cookies-1.webp",
      "/__l5e/assets-v1/14679662-2fe4-4b87-a4fd-43bbcb138cc0/oats-and-raisin-cookies-2.webp",
      "/__l5e/assets-v1/2a9ce9c6-947e-4890-8af6-f98c3e8e06e8/oats-and-raisin-cookies-3.webp",
      "/__l5e/assets-v1/b5ac908c-5491-4b22-ad1f-4eeb227c7a56/oats-and-raisin-cookies-4.webp",
      "/__l5e/assets-v1/ea14aebf-afc6-449b-8252-1fbf350c1f19/oats-and-raisin-cookies-5.webp",
      "/__l5e/assets-v1/c170202b-38c7-4fba-8589-e1b96ea04be6/oats-and-raisin-cookies-6.webp"
    ],
    "variants": [
      {
        "id": "13646",
        "label": "180g",
        "price": 180.0
      },
      {
        "id": "13647",
        "label": "500g",
        "price": 361.25,
        "compareAt": 425.0
      },
      {
        "id": "13648",
        "label": "1kg",
        "price": 640.0,
        "compareAt": 800.0
      },
      {
        "id": "13649",
        "label": "2kg",
        "price": 1125.0,
        "compareAt": 1500.0
      }
    ],
    "bestSeller": false,
    "newArrival": false
  },
  {
    "id": "9438",
    "slug": "sprouted-trio",
    "name": "Sprouted Trio",
    "category": "bundles",
    "summary": "Sprouted Trio is a wholesome and delicious combo featuring Chocolate & Almond, Sattu & Cranberry, and Oats & Raisin cookies. Made with nutrient-rich ingredients and crafted for both taste and health, this trio is perfect for guilt-free snacking any time of the day.",
    "images": [
      "/__l5e/assets-v1/cabcbdec-9821-46b4-a191-f13f77015e94/sprouted-trio-1.webp",
      "/__l5e/assets-v1/66700fec-afb7-4da5-be8e-9435124b518e/sprouted-trio-2.webp"
    ],
    "variants": [
      {
        "id": "9438",
        "label": "Box",
        "price": 558.0
      }
    ],
    "bestSeller": false,
    "newArrival": false,
    "includes": [
      "choco-almond-cookies",
      "sattu-cranberry-cookies",
      "oats-and-raisin-cookies"
    ]
  },
  {
    "id": "9439",
    "slug": "chocolate-classic-trio",
    "name": "Chocolate & Classic Trio",
    "category": "bundles",
    "summary": "Chocolate & Classic Trio is a perfectly balanced combo that brings together the richness of Chocolate & Almond, the wholesome goodness of Coconut & Millet, and the timeless taste of Oat & Raisins. Crafted with quality ingredients and comforting flavors, this trio is ideal for everyday snacking and sharing with loved ones.",
    "images": [
      "/__l5e/assets-v1/5b4d7cdb-789a-44a5-94a2-9acb89dd965d/chocolate-classic-trio-1.webp",
      "/__l5e/assets-v1/ef9a6cb8-765c-4851-84d1-e4e6b86bc237/chocolate-classic-trio-2.webp"
    ],
    "variants": [
      {
        "id": "9439",
        "label": "Box",
        "price": 532.0
      }
    ],
    "bestSeller": false,
    "newArrival": false,
    "includes": [
      "choco-almond-cookies",
      "coconut-cookies",
      "oats-and-raisin-cookies"
    ]
  },
  {
    "id": "9440",
    "slug": "health-boost-trio",
    "name": "Health Boost Trio",
    "category": "bundles",
    "summary": "Health Boost Trio is a nourishing blend of Sattu & Cranberry, Coconut & Millet, and Oat & Raisins—crafted to support your everyday wellness. Packed with fiber-rich grains, natural sweetness, and wholesome ingredients, this trio is perfect for guilt-free snacking that fuels your body and satisfies your taste buds.",
    "images": [
      "/__l5e/assets-v1/3d6d4f8d-8c82-4f16-8b2c-27d47d61728a/health-boost-trio-1.webp",
      "/__l5e/assets-v1/1bd75a86-7823-4ebb-bac4-61ae037ec2ef/health-boost-trio-2.webp"
    ],
    "variants": [
      {
        "id": "9440",
        "label": "Box",
        "price": 546.0
      }
    ],
    "bestSeller": false,
    "newArrival": false,
    "includes": [
      "sattu-cranberry-cookies",
      "coconut-cookies",
      "oats-and-raisin-cookies"
    ]
  },
  {
    "id": "9998",
    "slug": "ajwain-cookie",
    "name": "Ajwain Cookie",
    "category": "traditional",
    "summary": "A crispy savory cookie baked with aromatic ajwain and real desi ghee for a bold traditional flavor and crunchy bite.",
    "images": [
      "/__l5e/assets-v1/9f374cbc-a3c6-4990-b383-1ca46dda6a17/ajwain-cookie-1.webp",
      "/__l5e/assets-v1/72eeddf4-acf4-4e3b-b260-715b73b6bcef/ajwain-cookie-2.webp",
      "/__l5e/assets-v1/d453aa5c-0f80-450e-9a11-da9ab156339d/ajwain-cookie-3.webp",
      "/__l5e/assets-v1/a56f4b44-057c-4152-a840-37f2804da4ed/ajwain-cookie-4.webp",
      "/__l5e/assets-v1/eac0dc40-c294-4edc-bf25-f14d131d1848/ajwain-cookie-5.webp",
      "/__l5e/assets-v1/83ef155d-2a62-4b57-88f0-f1da079b9d19/ajwain-cookie-6.webp"
    ],
    "variants": [
      {
        "id": "13618",
        "label": "120g",
        "price": 120.0
      },
      {
        "id": "13619",
        "label": "500g",
        "price": 361.25,
        "compareAt": 425.0
      },
      {
        "id": "13620",
        "label": "1kg",
        "price": 640.0,
        "compareAt": 800.0
      },
      {
        "id": "13621",
        "label": "2kg",
        "price": 1125.0,
        "compareAt": 1500.0
      }
    ],
    "bestSeller": false,
    "newArrival": true
  },
  {
    "id": "9999",
    "slug": "almond-karachi-cookie",
    "name": "Almond Karachi Cookie",
    "category": "traditional",
    "summary": "A cookie inspired by the rich traditional taste of karachi biscuits, crafted with crunchy almonds and real desi ghee for a rich crunchy bite.",
    "images": [
      "/__l5e/assets-v1/0bcf8b25-1634-4d33-ad8b-4e9a96a085d4/almond-karachi-cookie-1.webp",
      "/__l5e/assets-v1/4bfe930e-a0da-4292-94e3-1c264c0dfb64/almond-karachi-cookie-2.webp",
      "/__l5e/assets-v1/bc0391b9-9c3a-4b18-9736-b43ea4796a9b/almond-karachi-cookie-3.webp",
      "/__l5e/assets-v1/bcdca84f-327b-4522-949d-2d3175e3378c/almond-karachi-cookie-4.webp",
      "/__l5e/assets-v1/14cccb55-7620-4019-9c07-d050160872c1/almond-karachi-cookie-5.webp",
      "/__l5e/assets-v1/b4538d25-bc08-4614-8baf-0521f103bede/almond-karachi-cookie-6.webp"
    ],
    "variants": [
      {
        "id": "13632",
        "label": "120g",
        "price": 130.0
      },
      {
        "id": "13633",
        "label": "500g",
        "price": 391.0,
        "compareAt": 460.0
      },
      {
        "id": "13634",
        "label": "1kg",
        "price": 693.6,
        "compareAt": 867.0
      },
      {
        "id": "13635",
        "label": "2kg",
        "price": 1218.75,
        "compareAt": 1625.0
      }
    ],
    "bestSeller": false,
    "newArrival": true
  },
  {
    "id": "10001",
    "slug": "coconut-and-jaggery-cookie",
    "name": "Coconut and Jaggery Cookie",
    "category": "traditional",
    "summary": "A crunchy cookie baked with coconut, natural jaggery, and real desi ghee for a rich traditional taste and satisfying bite.",
    "images": [
      "/__l5e/assets-v1/0b995368-9f0f-4adb-ab82-905de13699cb/coconut-and-jaggery-cookie-1.webp",
      "/__l5e/assets-v1/d8a82e99-e55e-4221-aa60-14798e0552bb/coconut-and-jaggery-cookie-2.webp",
      "/__l5e/assets-v1/03efc882-371d-4dca-986e-4c9d173515a5/coconut-and-jaggery-cookie-3.webp",
      "/__l5e/assets-v1/a6b99891-753b-40c0-8497-4477a16cf810/coconut-and-jaggery-cookie-4.webp",
      "/__l5e/assets-v1/cb7d873d-1e72-4818-9c18-8b039f3660c2/coconut-and-jaggery-cookie-5.webp",
      "/__l5e/assets-v1/286d10fa-8a04-49ac-9be8-32bb6fff788c/coconut-and-jaggery-cookie-6.webp"
    ],
    "variants": [
      {
        "id": "13608",
        "label": "120g",
        "price": 140.0
      },
      {
        "id": "13609",
        "label": "500g",
        "price": 421.6,
        "compareAt": 496.0
      },
      {
        "id": "13610",
        "label": "1kg",
        "price": 746.4,
        "compareAt": 933.0
      },
      {
        "id": "13611",
        "label": "2kg",
        "price": 1312.5,
        "compareAt": 1750.0
      }
    ],
    "bestSeller": true,
    "newArrival": true
  },
  {
    "id": "10787",
    "slug": "gheeva-cookies",
    "name": "Gheeva Cookies",
    "category": "traditional",
    "summary": "A cookie inspired by the rich traditional taste of Indian nankhatai, crafted with suji, aromatic elaichi, and real desi ghee.",
    "images": [
      "/__l5e/assets-v1/3403c3c3-3f2c-4bf8-8a2c-de03836ac935/gheeva-cookies-1.webp",
      "/__l5e/assets-v1/2b11cc0a-442c-4645-86f9-b4120b317ea0/gheeva-cookies-2.webp",
      "/__l5e/assets-v1/0cde42a6-002e-4bae-8594-15ac07186dd6/gheeva-cookies-3.webp",
      "/__l5e/assets-v1/4ea8b43f-4242-413a-84e2-b066e7b92fdd/gheeva-cookies-4.webp",
      "/__l5e/assets-v1/f52c4d34-d7ba-45bf-9c60-bc5ab6811c1a/gheeva-cookies-5.webp",
      "/__l5e/assets-v1/6de43d86-fa5b-4604-83d0-c6b185bc3c84/gheeva-cookies-6.webp"
    ],
    "variants": [
      {
        "id": "13623",
        "label": "120g",
        "price": 140.0
      },
      {
        "id": "13624",
        "label": "500g",
        "price": 421.6,
        "compareAt": 496.0
      },
      {
        "id": "13625",
        "label": "1kg",
        "price": 746.4,
        "compareAt": 933.0
      },
      {
        "id": "13626",
        "label": "2kg",
        "price": 1312.5,
        "compareAt": 1750.0
      }
    ],
    "bestSeller": false,
    "newArrival": true
  },
  {
    "id": "10794",
    "slug": "jeera-cookie",
    "name": "Jeera Cookie",
    "category": "traditional",
    "summary": "A warm savory cookie baked with aromatic jeera and real desi ghee for a rich traditional bakery-style taste and crispy bite.",
    "images": [
      "/__l5e/assets-v1/edde4268-b0cf-4b91-8a68-b59a811e374a/jeera-cookie-1.webp",
      "/__l5e/assets-v1/74c813bd-a88a-4fd4-a750-86efa9e0d03d/jeera-cookie-2.webp",
      "/__l5e/assets-v1/4b4549f9-e7fe-46f0-878b-47fef21e196c/jeera-cookie-3.webp",
      "/__l5e/assets-v1/7ddb7499-2f54-4165-8dcf-bd9bc37e81db/jeera-cookie-4.webp",
      "/__l5e/assets-v1/e67d6c71-ba79-4a4c-8de3-83bf238768ee/jeera-cookie-5.webp",
      "/__l5e/assets-v1/ae4ee5ab-beb6-4128-9ffb-48c4ca05913b/jeera-cookie-6.webp"
    ],
    "variants": [
      {
        "id": "13628",
        "label": "120g",
        "price": 120.0
      },
      {
        "id": "13629",
        "label": "500g",
        "price": 361.25,
        "compareAt": 425.0
      },
      {
        "id": "13630",
        "label": "1kg",
        "price": 640.0,
        "compareAt": 800.0
      },
      {
        "id": "13631",
        "label": "2kg",
        "price": 1125.0,
        "compareAt": 1500.0
      }
    ],
    "bestSeller": false,
    "newArrival": true
  },
  {
    "id": "10808",
    "slug": "tutti-fruity-cookie",
    "name": "Tutti Fruity Cookie",
    "category": "traditional",
    "summary": "A colorful crunchy cookie loaded with sweet tutti fruity pieces and baked with real desi ghee for a delightful everyday treat.",
    "images": [
      "/__l5e/assets-v1/50c9ab02-1d4e-4192-8b7a-0ee4efeb38cc/tutti-fruity-cookie-1.webp",
      "/__l5e/assets-v1/72e3c48f-26e6-472d-9537-6890fa3926a5/tutti-fruity-cookie-2.webp",
      "/__l5e/assets-v1/d92b40c6-18f2-4ad6-bbfa-1ca3c01ed0bd/tutti-fruity-cookie-3.webp",
      "/__l5e/assets-v1/e8f37bde-f5dc-45b0-af46-57120c4f36d4/tutti-fruity-cookie-4.webp",
      "/__l5e/assets-v1/87be0b7b-5e05-4241-a201-4eba54f4e3f2/tutti-fruity-cookie-5.webp",
      "/__l5e/assets-v1/450e5dd7-5d1b-4e00-99af-20ade2d77e58/tutti-fruity-cookie-6.webp"
    ],
    "variants": [
      {
        "id": "13613",
        "label": "120g",
        "price": 120.0
      },
      {
        "id": "13614",
        "label": "500g",
        "price": 361.25,
        "compareAt": 425.0
      },
      {
        "id": "13615",
        "label": "1kg",
        "price": 640.0,
        "compareAt": 800.0
      },
      {
        "id": "13616",
        "label": "2kg",
        "price": 1125.0,
        "compareAt": 1500.0
      }
    ],
    "bestSeller": false,
    "newArrival": true
  },
  {
    "id": "10774",
    "slug": "cocoa-and-almond-cookie",
    "name": "Cocoa and Almond Cookie",
    "category": "traditional",
    "summary": "A rich cocoa cookie blended with crunchy almonds and baked with desi ghee for a smooth indulgent bite.",
    "images": [
      "/__l5e/assets-v1/d38c91aa-12b4-46fb-8c7b-0e920ef0c871/cocoa-and-almond-cookie-1.webp",
      "/__l5e/assets-v1/e9a4c1a0-21a1-4865-9230-927f49566141/cocoa-and-almond-cookie-2.webp",
      "/__l5e/assets-v1/24502032-59ab-4f5b-9955-65c2efe16b4f/cocoa-and-almond-cookie-3.webp",
      "/__l5e/assets-v1/5466e15e-3d9e-4ca4-8d23-57e7a91b9640/cocoa-and-almond-cookie-4.webp",
      "/__l5e/assets-v1/bb250889-7779-442c-8e5f-92abbed308e4/cocoa-and-almond-cookie-5.webp",
      "/__l5e/assets-v1/27c5a2fe-3e14-43ed-883e-cf9348c882c3/cocoa-and-almond-cookie-6.webp"
    ],
    "variants": [
      {
        "id": "10774",
        "label": "1 pack",
        "price": 169.0
      }
    ],
    "bestSeller": false,
    "newArrival": true
  },
  {
    "id": "10801",
    "slug": "pistachio-karachi-cookie",
    "name": "Pistachio Karachi Cookie",
    "category": "traditional",
    "summary": "A cookie inspired by the rich traditional taste of Karachi biscuits, crafted with pistachios and real desi ghee for a crunchy bite.",
    "images": [
      "/__l5e/assets-v1/6ed391c8-f01c-4e8f-90cd-6978b9f02253/pistachio-karachi-cookie-1.webp",
      "/__l5e/assets-v1/953509b1-5870-45a8-8e0b-29626a87d775/pistachio-karachi-cookie-2.webp",
      "/__l5e/assets-v1/94d7b325-21e7-4523-8510-adb3a331af9e/pistachio-karachi-cookie-3.webp",
      "/__l5e/assets-v1/a5f44162-5f50-48db-8f22-3d5111dea5ee/pistachio-karachi-cookie-4.webp",
      "/__l5e/assets-v1/294ccb33-50f8-4ff3-b54e-7e6f29511c06/pistachio-karachi-cookie-5.webp",
      "/__l5e/assets-v1/1e5dfc20-573c-4aea-9e3c-94d9bd433da1/pistachio-karachi-cookie-6.webp"
    ],
    "variants": [
      {
        "id": "10801",
        "label": "1 pack",
        "price": 169.0
      }
    ],
    "bestSeller": false,
    "newArrival": true
  },
  {
    "id": "10986",
    "slug": "family-favourite-box",
    "name": "Family Favourite Box",
    "category": "bundles",
    "summary": "Premium chocolate, almonds, and pistachios, savory jeera, and real coconut goodness – one box, five irresistible cookie flavors.",
    "images": [
      "/__l5e/assets-v1/41a5ab84-f65b-47b7-b432-d609d18489ef/family-favourite-box-1.webp",
      "/__l5e/assets-v1/7515f176-2c99-4dc2-ab28-f538a20f1da4/family-favourite-box-2.webp",
      "/__l5e/assets-v1/4fa3f38a-01ae-4e3f-95e2-00f3b40b9b6a/family-favourite-box-3.webp",
      "/__l5e/assets-v1/adc4c9f2-387c-43d1-adff-5e2d722cb46a/family-favourite-box-4.webp"
    ],
    "variants": [
      {
        "id": "10986",
        "label": "Box",
        "price": 728.0
      }
    ],
    "bestSeller": false,
    "newArrival": false,
    "description": "Are you tired of searching for a nutty and chocolaty cookie family pack to satisfy your sweet tooth? Your search is over! Family Favourite Box is a pack of 5 delicious cookies crafted with refined wheat flour, complemented with premium nuts and jaggery. This lovely cookie pack is best suited for parties, gifting, late-night cravings, on-the-go snacking, or busy mornings.",
    "includes": [
      "cocoa-and-almond-cookie",
      "pistachio-karachi-cookie",
      "almond-karachi-cookie",
      "jeera-cookie",
      "coconut-and-jaggery-cookie"
    ]
  },
  {
    "id": "10988",
    "slug": "heritage-cookie-box",
    "name": "Heritage Cookie Box",
    "category": "bundles",
    "summary": "Wholesome ingredients. Irresistible crunch. Five signature flavours – Pistachio, Almond, Cocoa, Ajwain & Coconut.",
    "images": [
      "/__l5e/assets-v1/dea648c7-a2cb-4b67-87aa-8c2785271d0c/heritage-cookie-box-1.webp",
      "/__l5e/assets-v1/70249d56-72c8-42e5-b541-804b9ec13b76/heritage-cookie-box-2.webp",
      "/__l5e/assets-v1/7dd5707e-e8db-4eec-af89-58324237591e/heritage-cookie-box-3.webp",
      "/__l5e/assets-v1/101135ac-c160-4263-8b4b-44424f1586d6/heritage-cookie-box-4.webp"
    ],
    "variants": [
      {
        "id": "10988",
        "label": "Box",
        "price": 728.0
      }
    ],
    "bestSeller": false,
    "newArrival": false,
    "description": "Presenting a magical combo of Pistachio Karachi Cookie , Almond Karachi Cookie, Cocoa & Almond Cookie, Coconut & Jaggery Cookie and Ajwain Cookie in one pack. Made with wholesome ingredients, premium nuts, and nourishing grains, these healthy cookies deliver crunch, taste, and clean nutrition.",
    "includes": [
      "pistachio-karachi-cookie",
      "almond-karachi-cookie",
      "cocoa-and-almond-cookie",
      "coconut-and-jaggery-cookie",
      "ajwain-cookie"
    ]
  },
  {
    "id": "10989",
    "slug": "ultimate-discovery-box",
    "name": "Ultimate Discovery Box",
    "category": "bundles",
    "summary": "From rich cocoa to nutty pistachios and wholesome sattu—five irresistible cookies, one delicious box.",
    "images": [
      "/__l5e/assets-v1/ce360637-c476-4922-9fdc-2948e7dafd23/ultimate-discovery-box-1.webp",
      "/__l5e/assets-v1/7598affc-2163-4639-b280-7f8e419ebabe/ultimate-discovery-box-2.webp",
      "/__l5e/assets-v1/84065e59-fb56-4846-a822-fc27aaf23e5f/ultimate-discovery-box-3.webp",
      "/__l5e/assets-v1/8cbf9084-0c8d-4b7e-b851-04a6d918f4ae/ultimate-discovery-box-4.webp"
    ],
    "variants": [
      {
        "id": "10989",
        "label": "Box",
        "price": 928.0
      }
    ],
    "bestSeller": false,
    "newArrival": false,
    "description": "From rich nuts to nutrient-dense grains, this combo of five delicious cookies brings flavour and nutrition together. Sattu & Cranberry for indulgence, Almond Karachi for comfort, and Chocolate and Almond for wholesome nourishment and so on — all crafted for guilt-free indulgence.",
    "includes": [
      "pistachio-karachi-cookie",
      "cocoa-and-almond-cookie",
      "sattu-cranberry-cookies",
      "almond-karachi-cookie",
      "choco-almond-cookies"
    ]
  },
  {
    "id": "13099",
    "slug": "ajwain-biscuits-artisan",
    "name": "Ajwain Biscuits – Artisan",
    "category": "wholesome",
    "summary": "A savoury, flavourful biscuit infused with the distinctive taste of ajwain.",
    "images": [
      "/__l5e/assets-v1/13706c10-841e-40fa-92cb-ef6ca1c3592e/ajwain-biscuits-artisan-1.webp",
      "/__l5e/assets-v1/ccfe8c32-8b66-47dc-937e-0316de67e0d1/ajwain-biscuits-artisan-2.webp",
      "/__l5e/assets-v1/7c5b442c-9fe8-45ad-ba78-c807f31c99c1/ajwain-biscuits-artisan-3.webp",
      "/__l5e/assets-v1/c6d95d36-ae71-4219-8c36-d590ae120a2b/ajwain-biscuits-artisan-4.webp",
      "/__l5e/assets-v1/ad4a9eb9-eed2-4c87-be51-ca51925a4027/ajwain-biscuits-artisan-5.webp",
      "/__l5e/assets-v1/9805d007-5f1f-4258-bda1-0ec16ca89ee9/ajwain-biscuits-artisan-6.webp"
    ],
    "variants": [
      {
        "id": "13593",
        "label": "150g",
        "price": 100.0
      },
      {
        "id": "13594",
        "label": "500g",
        "price": 240.55,
        "compareAt": 283.0
      },
      {
        "id": "13595",
        "label": "1kg",
        "price": 426.4,
        "compareAt": 533.0
      },
      {
        "id": "13596",
        "label": "2kg",
        "price": 750.0,
        "compareAt": 1000.0
      }
    ],
    "bestSeller": false,
    "newArrival": false
  },
  {
    "id": "13101",
    "slug": "almond-karachi-biscuits-gourmet",
    "name": "Almond Karachi Biscuits – Gourmet",
    "category": "wholesome",
    "summary": "A rich, traditional Karachi biscuit with the goodness of almonds and indulgent flavours.",
    "images": [
      "/__l5e/assets-v1/ed4a22da-36c2-40f2-8226-9c0642bb0f5b/almond-karachi-biscuits-gourmet-1.webp",
      "/__l5e/assets-v1/4257e12e-d1b2-45d4-83c6-bb75ca451d19/almond-karachi-biscuits-gourmet-2.webp",
      "/__l5e/assets-v1/da85f874-87b1-4f5b-9275-91b6bd821a74/almond-karachi-biscuits-gourmet-3.webp",
      "/__l5e/assets-v1/5216e4eb-bf11-4cda-adff-b5585c242922/almond-karachi-biscuits-gourmet-4.webp",
      "/__l5e/assets-v1/cfb69155-ff2d-4e48-aaab-a162db58171a/almond-karachi-biscuits-gourmet-5.webp",
      "/__l5e/assets-v1/1eedf04e-1a27-4b0e-b4ef-d48b28b48840/almond-karachi-biscuits-gourmet-6.webp"
    ],
    "variants": [
      {
        "id": "13588",
        "label": "150g",
        "price": 110.0
      },
      {
        "id": "13589",
        "label": "500g",
        "price": 265.2,
        "compareAt": 312.0
      },
      {
        "id": "13590",
        "label": "1kg",
        "price": 469.6,
        "compareAt": 587.0
      },
      {
        "id": "13591",
        "label": "2kg",
        "price": 825.0,
        "compareAt": 1100.0
      }
    ],
    "bestSeller": false,
    "newArrival": false
  },
  {
    "id": "13102",
    "slug": "chocolate-almond-biscuits-classic",
    "name": "Chocolate Almond Biscuits – Classic",
    "category": "wholesome",
    "summary": "A delicious chocolate biscuit paired with the rich, nutty crunch of almonds.",
    "images": [
      "/__l5e/assets-v1/4f5f7359-12bb-4fee-965f-f920269fd7f5/chocolate-almond-biscuits-classic-1.webp",
      "/__l5e/assets-v1/63107c38-9c98-479a-8ac3-d71fc7ee1ade/chocolate-almond-biscuits-classic-2.webp",
      "/__l5e/assets-v1/3b776a7d-adf1-46c9-8163-890f6a47700a/chocolate-almond-biscuits-classic-3.webp",
      "/__l5e/assets-v1/d80d2738-d337-4ac2-8942-934896c3384a/chocolate-almond-biscuits-classic-4.webp",
      "/__l5e/assets-v1/ec34d03b-3a2f-4e5c-b741-06d17b11bf69/chocolate-almond-biscuits-classic-5.webp",
      "/__l5e/assets-v1/d381371a-0726-4fe9-bf08-09be15650eb1/chocolate-almond-biscuits-classic-6.webp"
    ],
    "variants": [
      {
        "id": "13102",
        "label": "1 pack",
        "price": 129.0
      }
    ],
    "bestSeller": false,
    "newArrival": false
  },
  {
    "id": "13105",
    "slug": "oats-honey-biscuits",
    "name": "Oats Honey Biscuits – Classic",
    "category": "wholesome",
    "summary": "A wholesome biscuit combining hearty oats with the natural sweetness of honey.",
    "images": [
      "/__l5e/assets-v1/9cc6b432-f026-4d0a-87eb-8240ba1db059/oats-honey-biscuits-1.webp",
      "/__l5e/assets-v1/7471692f-f683-4709-aee7-535d4b0777c7/oats-honey-biscuits-2.webp",
      "/__l5e/assets-v1/ffb74c3a-4ee4-4fd6-ad57-c98106f567dd/oats-honey-biscuits-3.webp",
      "/__l5e/assets-v1/50817756-fd6d-489d-aa57-d033af2bab84/oats-honey-biscuits-4.webp",
      "/__l5e/assets-v1/5bfc8be6-ef6f-42a2-87a7-31551113c41c/oats-honey-biscuits-5.webp",
      "/__l5e/assets-v1/cceac74b-2557-48e7-903c-764b1feaeaa2/oats-honey-biscuits-6.webp"
    ],
    "variants": [
      {
        "id": "13582",
        "label": "150g",
        "price": 100.0
      },
      {
        "id": "13583",
        "label": "500g",
        "price": 240.55,
        "compareAt": 283.0
      },
      {
        "id": "13584",
        "label": "1kg",
        "price": 426.4,
        "compareAt": 533.0
      },
      {
        "id": "13585",
        "label": "2kg",
        "price": 750.0,
        "compareAt": 1000.0
      }
    ],
    "bestSeller": false,
    "newArrival": false
  },
  {
    "id": "13210",
    "slug": "jeera-biscuits-artisan",
    "name": "Jeera Biscuits – Artisan",
    "category": "wholesome",
    "summary": "A savoury, aromatic biscuit infused with the distinctive flavour of cumin.",
    "images": [
      "/__l5e/assets-v1/1a8f410a-1528-449e-95db-1608f2a9f9a8/jeera-biscuits-artisan-1.webp",
      "/__l5e/assets-v1/13eede36-60cb-46e0-8a79-a2466fffd0fe/jeera-biscuits-artisan-2.webp",
      "/__l5e/assets-v1/06c20547-5921-4377-84e4-671819371f78/jeera-biscuits-artisan-3.webp",
      "/__l5e/assets-v1/e00ba8f2-5f2e-4a52-9877-a81e89b5b9cf/jeera-biscuits-artisan-4.webp",
      "/__l5e/assets-v1/8787aab2-bfba-4a4b-8427-a060e55a536b/jeera-biscuits-artisan-5.webp",
      "/__l5e/assets-v1/e11d3c9b-f790-4234-80fe-7ac2d5dbd5d2/jeera-biscuits-artisan-6.webp"
    ],
    "variants": [
      {
        "id": "13598",
        "label": "150g",
        "price": 100.0
      },
      {
        "id": "13599",
        "label": "500g",
        "price": 240.55,
        "compareAt": 283.0
      },
      {
        "id": "13600",
        "label": "1kg",
        "price": 426.4,
        "compareAt": 533.0
      },
      {
        "id": "13601",
        "label": "2kg",
        "price": 750.0,
        "compareAt": 1000.0
      }
    ],
    "bestSeller": false,
    "newArrival": false
  },
  {
    "id": "13217",
    "slug": "karachi-pista-biscuits-gourmet",
    "name": "Karachi Pista Biscuits – Gourmet",
    "category": "wholesome",
    "summary": "A rich, traditional Karachi biscuit elevated with the nutty goodness of pistachios.",
    "images": [
      "/__l5e/assets-v1/9e40d747-01c2-49a5-bc75-1a0ee6ee5aaa/karachi-pista-biscuits-gourmet-1.webp",
      "/__l5e/assets-v1/caae1756-4807-4851-921d-8ff867a43903/karachi-pista-biscuits-gourmet-2.webp",
      "/__l5e/assets-v1/5d57e5e4-7c3a-473a-a454-c5ca21b34ddc/karachi-pista-biscuits-gourmet-3.webp",
      "/__l5e/assets-v1/d253e3d8-3a3f-45b4-894b-b251d41e8ba6/karachi-pista-biscuits-gourmet-4.webp",
      "/__l5e/assets-v1/b80095a6-e07a-481d-a13b-994fcc198236/karachi-pista-biscuits-gourmet-5.webp",
      "/__l5e/assets-v1/655c769e-e287-4d08-b93c-8d75ddc680c7/karachi-pista-biscuits-gourmet-6.webp"
    ],
    "variants": [
      {
        "id": "13217",
        "label": "1 pack",
        "price": 139.0
      }
    ],
    "bestSeller": false,
    "newArrival": false
  },
  {
    "id": "13227",
    "slug": "oats-coconut-biscuits-classic",
    "name": "Oats Coconut Biscuits – Classic",
    "category": "wholesome",
    "summary": "A wholesome biscuit combining hearty oats with the delightful taste of coconut.",
    "images": [
      "/__l5e/assets-v1/89b5c073-b0da-49ed-9df7-59b2a314edcc/oats-coconut-biscuits-classic-1.webp",
      "/__l5e/assets-v1/109d5f61-14ff-4104-baef-d3ab9f039da3/oats-coconut-biscuits-classic-2.webp",
      "/__l5e/assets-v1/52274178-445a-4ac0-9ea6-6e8485328a2c/oats-coconut-biscuits-classic-3.webp",
      "/__l5e/assets-v1/4658512e-61c3-4e47-85b1-125b1b4dd99e/oats-coconut-biscuits-classic-4.webp",
      "/__l5e/assets-v1/61c3aeac-e576-4f57-b9fe-9609b39d76c3/oats-coconut-biscuits-classic-5.webp",
      "/__l5e/assets-v1/d19a11c9-4003-46e7-8053-ce1de479452b/oats-coconut-biscuits-classic-6.webp"
    ],
    "variants": [
      {
        "id": "13576",
        "label": "150g",
        "price": 110.0
      },
      {
        "id": "13577",
        "label": "500g",
        "price": 265.2,
        "compareAt": 312.0
      },
      {
        "id": "13578",
        "label": "1kg",
        "price": 469.6,
        "compareAt": 587.0
      },
      {
        "id": "13579",
        "label": "2kg",
        "price": 825.0,
        "compareAt": 1100.0
      }
    ],
    "bestSeller": false,
    "newArrival": false
  },
  {
    "id": "13234",
    "slug": "tutti-fruity-biscuits-classic",
    "name": "Tutti Fruity Biscuits – Classic",
    "category": "wholesome",
    "summary": "A colourful, delightful biscuit bursting with the sweet, fruity goodness of tutti frutti .",
    "images": [
      "/__l5e/assets-v1/c3395b12-6e9c-44e6-b1c0-a6be0c7358ae/tutti-fruity-biscuits-classic-1.webp",
      "/__l5e/assets-v1/0b85883a-98fa-4a0e-b0e0-85ab34cbadf1/tutti-fruity-biscuits-classic-2.webp",
      "/__l5e/assets-v1/b93a2552-f7da-4d64-855c-29b883d82852/tutti-fruity-biscuits-classic-3.webp",
      "/__l5e/assets-v1/bdb4af12-2d40-4e7e-b823-7a5900091b63/tutti-fruity-biscuits-classic-4.webp",
      "/__l5e/assets-v1/48d69b81-f637-4823-9a46-593383234465/tutti-fruity-biscuits-classic-5.webp",
      "/__l5e/assets-v1/f8fc6d24-5853-479d-8e6b-a8784aa4e75d/tutti-fruity-biscuits-classic-6.webp"
    ],
    "variants": [
      {
        "id": "13603",
        "label": "150g",
        "price": 100.0
      },
      {
        "id": "13604",
        "label": "500g",
        "price": 240.55,
        "compareAt": 283.0
      },
      {
        "id": "13605",
        "label": "1kg",
        "price": 426.4,
        "compareAt": 533.0
      },
      {
        "id": "13606",
        "label": "2kg",
        "price": 750.0,
        "compareAt": 1000.0
      }
    ],
    "bestSeller": false,
    "newArrival": false
  }
];
