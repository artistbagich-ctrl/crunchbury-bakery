// Brand copy, categories and business details, taken from crunchbury.in.
import { products, type Category, type Product } from "@/data/catalog";

const bySlug = new Map(products.map((p) => [p.slug, p]));

export function getProduct(slug: string): Product | undefined {
  return bySlug.get(slug);
}

/** A product photo by position (1 = pack front). */
export function photo(slug: string, n = 1): string {
  return bySlug.get(slug)?.images[n - 1] ?? "";
}

export function lowestPrice(product: Product): number {
  return Math.min(...product.variants.map((v) => v.price));
}

// Edit these to change the slim bar at the very top of every page.
export const announcements = [
  "Discover Our Premium Cookie Collection",
  "Fresh Flavours. Beautifully Crafted.",
  "Free Shipping on Orders Above ₹1,299",
];

export interface CategoryInfo {
  id: Category;
  name: string;
  blurb: string;
  description: string;
  image: string;
  lifestyle: string;
}

export const categories: CategoryInfo[] = [
  {
    id: "traditional",
    name: "Traditional Cookies",
    blurb: "Classic recipes with a healthy twist",
    description:
      "Baked using authentic recipes, real desi ghee and classic flavour combinations for a rich, bakery-style crunch.",
    image: photo("ajwain-cookie", 1),
    lifestyle: photo("gheeva-cookies", 4),
  },
  {
    id: "sprouted",
    name: "Sprouted Cookies",
    blurb: "Perfectly baked, every bite",
    description:
      "Crafted with sprouted jowar flour and whole grains, in flavours from Chocolate & Almond to Cashew & Pistachio.",
    image: photo("cashew-and-pistachio-cookie", 1),
    lifestyle: photo("sattu-cranberry-cookies", 5),
  },
  {
    id: "wholesome",
    name: "Wholesome Cookies",
    blurb: "Deliciously crunchy, naturally good",
    description:
      "Everyday biscuits in Classic, Artisan and Gourmet styles, from Oats & Honey to Karachi Pista.",
    image: photo("oats-honey-biscuits", 1),
    lifestyle: photo("almond-karachi-biscuits-gourmet", 4),
  },
  {
    id: "bundles",
    name: "Bundle Savers",
    blurb: "Cookie boxes made for sharing",
    description:
      "Trios and five-flavour boxes that bring our favourite cookies together for gifting and family snacking.",
    image: photo("chocolate-classic-trio", 1),
    lifestyle: photo("heritage-cookie-box", 4),
  },
];

export function categoryName(id: Category): string {
  return categories.find((c) => c.id === id)?.name ?? id;
}

export const contact = {
  phone: "+91 9056712324",
  phoneHref: "tel:+919056712324",
  email: "info@crunchbury.in",
  careEmail: "care@crunchbury.in",
  hours: "Mon–Fri: 10 AM – 6 PM",
  manufacturing:
    "P-25, Vardhman Nagar, Sumel Road, Purani Chungi, Agra Road, Jaipur, Rajasthan, India, 302031",
  headOffice:
    "206, Baba Isher Singh Nagar, Chakki Wali Gali, Gali Number 12, Moga, Punjab, India, 142001",
};

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/crunchbury/" },
  { name: "Facebook", href: "https://www.facebook.com/people/Crunchbury/61567842916551/" },
  { name: "YouTube", href: "https://www.youtube.com/@Crunchbury" },
  { name: "X", href: "https://x.com/crunchbury_in" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/crunchbury" },
];

// Customer words as published on crunchbury.in.
export const testimonials = [
  {
    quote:
      "I recently purchased Crunchbury’s Oatmeal and Raisin Cookies as my go-to pre-workout snack and I absolutely loved the taste and crunch. These addictively good, high-protein cookies are worth trying!",
    name: "Priya Sharma",
  },
  {
    quote:
      "The cashew and pistachio cookies are my favourite! Great taste, lovely packaging, and perfect with a cup of chai.",
    name: "Rahul Mehta",
  },
  {
    quote:
      "A delightful snack for busy days. Crunchbury brings together amazing flavours and a premium feel in every bite.",
    name: "Neha Agarwal",
  },
  {
    quote:
      "I love the variety of cookies! They’re perfect for sharing with family and gifting during festivals like Diwali.",
    name: "Amit Verma",
  },
  {
    quote:
      "Delicious flavours and a satisfying crunch. Crunchbury has become one of my favourite snack choices!",
    name: "Ananya Gupta",
  },
];

export const coreValues = [
  {
    title: "Customer First",
    text: "We put your health and happiness at the heart of everything, delivering snacks that fuel you with energy and wellness.",
  },
  {
    title: "Respect Nature",
    text: "Our ingredients are sprouted and sustainably sourced, keeping things natural for you and the planet.",
  },
  {
    title: "Uncompromised Quality",
    text: "Only the best makes it into our snacks. Taste, nutrition, and care — always top-tier.",
  },
  {
    title: "Nutrition Focused",
    text: "Sprouted goodness = smarter snacking. We believe in feeding your body and mind with real, lasting energy.",
  },
  {
    title: "Care for the Community",
    text: "We give back through campaigns promoting healthy habits, wellness, and support for those in need.",
  },
  {
    title: "Honesty & Integrity",
    text: "What you see is what you get. Clean labels, clean conscience.",
  },
  { title: "Better Every Day", text: "We never settle. We're constantly improving to serve you better." },
  {
    title: "United for Good",
    text: "From our team to our community, we work together to make a positive impact.",
  },
  {
    title: "Rooted in Purpose",
    text: "Our mission is bigger than snacks — it's about well-being, sustainability, and kindness.",
  },
  {
    title: "You Matter",
    text: "You’re the reason we do what we do. Your health, your trust, your satisfaction — always comes first.",
  },
];

export interface FaqGroup {
  group: string;
  items: { q: string; a: string }[];
}

// Answers come from the FAQ, Shipping Policy and Return & Refund Policy on crunchbury.in.
export const faqs: FaqGroup[] = [
  {
    group: "Products",
    items: [
      {
        q: "How are Crunchbury’s snacks different from other snack brands?",
        a: "Crunchbury’s snacks are made from wholesome grains, sprouted flours, natural sweeteners and nutrient-rich ingredients. They are best suited for individuals with an active lifestyle.",
      },
      {
        q: "What makes your traditional cookies special?",
        a: "Our traditional cookies are baked using authentic recipes, premium ingredients like real desi ghee, and classic flavour combinations to deliver a rich, bakery-style crunch.",
      },
      {
        q: "Are your cookies ideal for office munching?",
        a: "Yes, we have a wide range of cookies. From choco-almond cookies and pistachio cookies to jeera cookies and oatmeal raisin cookies, you can enjoy them anytime, anywhere.",
      },
      {
        q: "Why do you use sprouted ingredients?",
        a: "Sprouting is a simple, traditional technique rooted in Indian kitchens. We include a carefully measured share of sprouted ingredients in selected recipes. Not every ingredient in our recipes is sprouted.",
      },
    ],
  },
  {
    group: "Orders",
    items: [
      {
        q: "Can I cancel my order?",
        a: "You can cancel your order within 4 hours of placing it. Email care@crunchbury.in and mention your order number.",
      },
      {
        q: "Does Crunchbury provide bulk orders for corporate events or gifting?",
        a: "Yes, we offer bulk orders for corporate events and gifting. Write to us at info@crunchbury.in.",
      },
      {
        q: "How do I contact customer support?",
        a: "Email info@crunchbury.in or call +91 9056712324. We’re available Monday to Friday, 10 AM to 6 PM.",
      },
    ],
  },
  {
    group: "Payments",
    items: [
      {
        q: "When will I receive my refund?",
        a: "Approved refunds are returned to your original payment method within 5–10 working days.",
      },
      {
        q: "Will I get an order confirmation?",
        a: "Yes. After you place an order you receive an email with your order details. Please check it carefully.",
      },
    ],
  },
  {
    group: "Shipping",
    items: [
      {
        q: "How quickly do you dispatch orders?",
        a: "We try to process and dispatch every order within 2 days of receiving it.",
      },
      {
        q: "How long does delivery take?",
        a: "Deliveries within India may take 2–5 business days after shipping.",
      },
      {
        q: "Do you offer free shipping?",
        a: "Yes. Orders above ₹1,299 ship free within India. For smaller orders, the exact shipping charge is shown at checkout.",
      },
      {
        q: "Can I track my order?",
        a: "Yes. Once your order ships, we email you a tracking number so you can follow it all the way to your door.",
      },
    ],
  },
  {
    group: "Returns",
    items: [
      {
        q: "Can I return my order?",
        a: "All purchases are final and not returnable once purchased, so please review your order carefully before paying.",
      },
      {
        q: "What if my cookies arrive damaged?",
        a: "We offer a full replacement for products damaged on delivery. Contact our support team by email or phone so we can verify the damage, and we’ll send your replacement.",
      },
      {
        q: "How long do I have to report a problem?",
        a: "Raise your request within 15 days of ordering and no later than 3 days after receiving your goods. We can’t process requests beyond 30 days from order confirmation.",
      },
    ],
  },
  {
    group: "Storage",
    items: [
      {
        q: "How should I store my cookies?",
        a: "Please follow the storage instructions and best-before date printed on your pack. If anything is unclear, our team is happy to help at info@crunchbury.in.",
      },
    ],
  },
];
