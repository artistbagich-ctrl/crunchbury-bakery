// Policy text copied from crunchbury.in.
export interface PolicySection {
  heading: string;
  body: string[];
}
export interface Policy {
  title: string;
  sections: PolicySection[];
}

export const policies: Record<string, Policy> = {
  "shipping-policy": {
    "title": "Shipping Policy",
    "sections": [
      {
        "heading": "Thank You for Choosing CrunchBury!",
        "body": [
          "At CrunchBury, we are committed to getting your orders to you in the best possible time and in a safe way. Take a minute to go through our Shipping Policy."
        ]
      },
      {
        "heading": "Order Processing",
        "body": [
          "Order Confirmation: Upon placing an order, you will get an email with the details of your Order,. Please carefully go through the same.",
          "Processing Time: We try and process your order and dispatch it within 2 days of the receipt of the order."
        ]
      },
      {
        "heading": "Shipping Methods",
        "body": [
          "Shipping Partners: We associate with only well-established and responsible courier service providers to ensure that your products are delivered to you safely and on time.",
          "Delivery Time: Deliveries may take 2-5 Business days after shipping within India."
        ]
      },
      {
        "heading": "Shipping Charges",
        "body": [
          "Free Shipping: Get free standard shipping on orders with a minimum quantity of 3 items.",
          "Note: Shipping charge may vary during promotions and discounts. Exact charges will be shown at checkout."
        ]
      },
      {
        "heading": "Tracking Your Order",
        "body": [
          "Tracking Information: An email update will be sent to you with a tracking number to trace your order through its entire delivery once your order ships."
        ]
      },
      {
        "heading": "Shipping Restrictions",
        "body": [
          "Delivery Address: Please check your address for delivery. We cannot be held responsible for delay or non-delivery due to an incorrect address."
        ]
      },
      {
        "heading": "Delivery Issues",
        "body": [
          "Late Deliveries: Though we try to timely effect deliveries, there could arise a situation of late delivery. Please cooperate with us in such instances."
        ]
      },
      {
        "heading": "Contact Us",
        "body": [
          "If you have any questions or need assistance with your order, please do not hesitate to contact our Customer Support team at Care@Crunchbury.in.",
          "Thanks for choosing CrunchBury. We really appreciate for your trust and we look forward to serving you!",
          "Note: This Shipping Policy is subject to change without notice. Please refer to the latest version on our website.",
          "Effective: January 01,2025"
        ]
      }
    ]
  },
  "return-policy": {
    "title": "Return & Refund Policy",
    "sections": [
      {
        "heading": "Return and Refund Policy",
        "body": [
          "At Crunchbury, we believe in making sure that you are satisfied with every order. However, in case any problem crops up, please find our Returns and Refunds Policy as below."
        ]
      },
      {
        "heading": "1. Non-Returnable Purchases",
        "body": [
          "Final Sale: All purchases made from our online store at www.Crunchbury.in are final and not returnable once purchased. Kindly go through your order carefully before making the payment for your purchase."
        ]
      },
      {
        "heading": "2. Product Replacement",
        "body": [
          "Goods Damaged on Delivery: In case any of the products in your delivery have been damaged, then we offer full replacement. All our customers have to do is contact our customer support team through an email or by a phone call for us to verify your damage. Once confirmed, your replacement order is sent out immediately."
        ]
      },
      {
        "heading": "3. Replacement and Refund Timeline",
        "body": [
          "Valid Request Period: Raise the query within 15 days from the date of order placed and request not later than 3 days after receiving your goods from our shipping partner. Only then will a replacement or refund be done.",
          "Processing Limitation: Kindly note that we would not process any query, concern, or replacement or refund request beyond 30 days from the date of order confirmation."
        ]
      },
      {
        "heading": "Cancellation Policy",
        "body": [
          "1. Cancellation Window",
          "Cancellation Before Time: You can cancel your order within a time period of 4 hours from the time you place your order. Kindly send an email to Care@Crunchbury.in mentioning your order number.",
          "2. Refund Policy",
          "Refund Period: The money will be refunded within 5-10 working days back into the source of payment.",
          "We're pretty confident this policy should help clear up our procedures. In case you do have more questions or need assistance most definitely reach out to us at care@crunchbury.in. Thank you for shopping with Crunchbury! Note: This Returns and Refunds Policy is subject to change without notice. Please refer to the latest version on our website. Last Update: January 01,2025"
        ]
      }
    ]
  },
  "privacy-policy": {
    "title": "Privacy Policy",
    "sections": [
      {
        "heading": "Privacy Policy",
        "body": [
          "Effective Date: December 28, 2024",
          "Crunchbury Foods Inc. (\"we,\" \"our,\" \"us\") values your privacy. This Privacy Policy outlines how we collect, use, disclose, and protect your personal information in compliance with the Personal Information Protection and Electronic Documents Act (PIPEDA) and other applicable Indian privacy laws."
        ]
      },
      {
        "heading": "1. Scope of Policy",
        "body": [
          "This Privacy Policy applies to the collection, use, and disclosure of personal information through our website (crunchbury.in) and any related services."
        ]
      },
      {
        "heading": "2. Information We Collect",
        "body": [
          "We collect personal information to provide and improve our services. The types of personal information we collect include:",
          "a. Information You Provide",
          "Name",
          "Email address",
          "Mailing address",
          "Phone number",
          "Payment information (for purchases)",
          "Any other information you choose to provide",
          "b. Automatically Collected Information",
          "IP address",
          "Browser type and version",
          "Time zone settings",
          "Operating system and platform",
          "Usage data, such as the pages you visit and the links you click",
          "c. Cookies and Similar Technologies",
          "We use cookies and similar technologies to:",
          "Enhance user experience",
          "Analyze website performance",
          "Deliver personalized content and advertising",
          "You can manage your cookie preferences through your browser settings."
        ]
      },
      {
        "heading": "3. How We Use Your Information",
        "body": [
          "We use your personal information for the following purposes:",
          "To Provide Services: To process your orders, respond to inquiries, and deliver products.",
          "To Communicate: To send order confirmations, updates, marketing communications (with your consent), and important notices.",
          "To Improve Our Services: To analyze website usage and make improvements.",
          "For Legal and Regulatory Compliance: To comply with applicable laws and regulations."
        ]
      },
      {
        "heading": "4. Disclosure of Your Information",
        "body": [
          "We may share your personal information in the following scenarios:",
          "With Service Providers: To perform business-related functions, such as payment processing, shipping, and analytics.",
          "For Legal Reasons: To comply with legal obligations, enforce our terms of use, or protect the rights, property, or safety of our users.",
          "With Your Consent: When you provide explicit consent for a specific purpose.",
          "We do not sell, rent, or trade your personal information to third parties for marketing purposes."
        ]
      },
      {
        "heading": "5. Children Under the Age of 18",
        "body": [
          "Our website is not intended for individuals under the age of 18. We do not knowingly collect personal information from children under 18 without parental or guardian consent. If we become aware that we have collected information from a child under 18 without consent, we will take immediate steps to delete such information. Parents or guardians who believe their child has provided personal information can contact us at +91 9653713018."
        ]
      },
      {
        "heading": "6. Your Rights",
        "body": [
          "Under PIPEDA, you have the right to:",
          "Access Your Information: Request access to your personal information.",
          "Correct Your Information: Request corrections to inaccurate or incomplete information.",
          "Withdraw Consent: Withdraw your consent for specific uses of your information.",
          "File a Complaint: Lodge a complaint with the Office of the Privacy Commissioner of India if you believe your rights have been violated.",
          "To exercise your rights, contact us at [Crunchbury.in]."
        ]
      },
      {
        "heading": "7. Data Retention",
        "body": [
          "We retain your personal information only as long as necessary to fulfill the purposes outlined in this Privacy Policy or as required by law."
        ]
      },
      {
        "heading": "8. Data Security",
        "body": [
          "We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, alteration, and destruction. However, no method of transmission or storage is 100% secure."
        ]
      },
      {
        "heading": "9. International Transfers",
        "body": [
          "If your personal information is transferred outside India, it will be subject to the laws of the jurisdiction where it is held. By using our website, you consent to such transfers."
        ]
      },
      {
        "heading": "10. Third-Party Links",
        "body": [
          "Our website may contain links to third-party websites. We are not responsible for the privacy practices of these websites. We encourage you to review the privacy policies of third parties."
        ]
      },
      {
        "heading": "11. Changes to This Privacy Policy",
        "body": [
          "We may update this Privacy Policy from time to time. The \"Effective Date\" at the top of this policy indicates when it was last revised. Continued use of our website after changes indicates your acceptance of the updated policy."
        ]
      },
      {
        "heading": "12. Contact Us",
        "body": [
          "If you have any questions, concerns, or requests regarding this Privacy Policy, please contact us:",
          "Email: info@crunchbury.in",
          "Phone: +91 9653713018",
          "Address: 206, Baba Isher Singh Nagar, Chakki Wali Gali, Gali Number 12, Moga, Punjab, India, 142001"
        ]
      }
    ]
  },
  "terms-conditions": {
    "title": "Terms & Conditions",
    "sections": [
      {
        "heading": "TERMS & CONDITIONS",
        "body": [
          "Last Updated: January, 2026",
          "Please read these Terms & Conditions (“Terms”, “Terms of Use”) carefully before accessing or using the website www.crunchbury.in (“Website”).",
          "By accessing, browsing, or using this Website and/or purchasing any products from Crunchbury, you agree to be bound by these Terms in full.",
          "If you do not agree with any part of these Terms, please do not use this Website."
        ]
      },
      {
        "heading": "1. About Crunchbury",
        "body": [
          "Crunchbury (“we”, “our”, “us”) is a healthy snacking brand operated by Crunchbury Foods Private Limited, registered in India. These Terms govern your use of our website, services, and products."
        ]
      },
      {
        "heading": "2. Eligibility",
        "body": [
          "You must be at least 18 years of age to place an order on this Website.",
          "If you are under 18, purchases must be made under the supervision and consent of a parent or legal guardian."
        ]
      },
      {
        "heading": "3. Acceptance of Terms",
        "body": [
          "By:",
          "visiting the Website,",
          "placing an order, or",
          "submitting content,",
          "you confirm that you have read, understood, and agreed to these Terms along with our Privacy Policy."
        ]
      },
      {
        "heading": "4. Use of Website",
        "body": [
          "You agree not to use the Website:",
          "for any unlawful, fraudulent, or malicious purpose",
          "to disrupt, damage, or interfere with Website functionality",
          "to transmit viruses, malware, spyware, or harmful code",
          "to scrape, copy, or harvest data without written consent",
          "to send unsolicited promotional or commercial communications",
          "Unauthorized use may result in immediate suspension or permanent termination of access."
        ]
      },
      {
        "heading": "5. Intellectual Property",
        "body": [
          "All content on this Website—including logos, text, images, product descriptions, graphics, videos, and trademarks—belongs to Crunchbury Foods Private Limited or its licensors.",
          "You may:",
          "view and browse content for personal, non-commercial use only",
          "You may not:",
          "copy, reproduce, modify, distribute, or commercially exploit any content without written permission."
        ]
      },
      {
        "heading": "6. User Submission & Content",
        "body": [
          "If you submit reviews, testimonials, comments, images, or other content (“User Content”):",
          "You grant Crunchbury a royalty-free, perpetual, irrevocable, worldwide license to use, publish, modify, and distribute such content for marketing, promotional, or business purposes.",
          "You confirm that the content is original, lawful, and does not infringe third-party rights.",
          "We reserve the right to remove any content that is offensive, misleading, unlawful, or inappropriate."
        ]
      },
      {
        "heading": "7. Product Information",
        "body": [
          "We strive to ensure accurate product descriptions, ingredient details, and nutritional information. However:",
          "Minor variations may occur due to sourcing or manufacturing updates.",
          "Images are for representation purposes only.",
          "Crunchbury does not guarantee that all products are suitable for individuals with allergies or medical conditions. Customers are advised to read ingredient labels carefully."
        ]
      },
      {
        "heading": "8. Orders & Payments",
        "body": [
          "All prices are listed in INR and are subject to change without notice.",
          "Orders are confirmed only upon successful payment.",
          "Payment information is processed securely through third-party payment gateways.",
          "Crunchbury is not responsible for payment gateway failures, bank issues, or transaction disputes."
        ]
      },
      {
        "heading": "9. Shipping & Delivery",
        "body": [
          "Estimated delivery timelines are indicative and may vary due to location, logistics, or unforeseen circumstances.",
          "Crunchbury is not liable for delays caused by courier partners, weather conditions, or force majeure events."
        ]
      },
      {
        "heading": "10. Returns & Refunds",
        "body": [
          "Refunds, replacements, or cancellations are governed by our Return & Refund Policy, available separately on the Website."
        ]
      },
      {
        "heading": "11. Cookies & Tracking",
        "body": [
          "This Website uses cookies to enhance user experience and analyze performance. By using the Website, you consent to the use of cookies in accordance with our Privacy Policy."
        ]
      },
      {
        "heading": "12. Disclaimer",
        "body": [
          "The Website and its content are provided “ as is” and “ as available”.",
          "Crunchbury makes no warranties regarding uninterrupted access, accuracy, or completeness of content.",
          "Information on the Website does not constitute medical, nutritional, or professional advice."
        ]
      },
      {
        "heading": "13. Limitation of Liability",
        "body": [
          "To the maximum extent permitted by law:",
          "Crunchbury’s total liability shall not exceed the amount paid by the user for the specific order.",
          "We shall not be liable for indirect, incidental, consequential, or special damages."
        ]
      },
      {
        "heading": "14. Indemnity",
        "body": [
          "You agree to indemnify and hold harmless Crunchbury, its directors, employees, partners, and affiliates from any claims, damages, losses, or expenses arising from:",
          "misuse of the Website",
          "violation of these Terms",
          "infringement of third-party rights"
        ]
      },
      {
        "heading": "15. Termination",
        "body": [
          "Crunchbury reserves the right to suspend or permanently terminate access to the Website if these Terms are violated, without prior notice."
        ]
      },
      {
        "heading": "16. Governing Law & Jurisdiction",
        "body": [
          "These Terms shall be governed by the laws of India. All disputes shall be subject to the exclusive jurisdiction of the courts of New Delhi, India."
        ]
      },
      {
        "heading": "17. Changes to Terms",
        "body": [
          "Crunchbury may revise these Terms at any time. Updated Terms will be posted on this page and shall be effective immediately upon publication."
        ]
      },
      {
        "heading": "18. Entire Agreement",
        "body": [
          "These Terms, along with the Privacy Policy, constitute the entire agreement between you and Crunchbury regarding Website use."
        ]
      }
    ]
  }
};
