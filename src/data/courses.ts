export type Course = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  duration: string;
  level: string;
  fee: string;
  intake: string;
  requirements: string[];
  skills: string[];
  careerOpportunities: string[];
};

export const courses: Course[] = [
  {
    slug: "hairdressing",
    title: "Certificate in Hairdressing",
    shortDescription:
      "Develop professional hairdressing skills through practical, hands-on training.",
    description:
      "The Certificate in Hairdressing equips students with practical skills in hair care, styling and professional salon services. Students gain hands-on experience while developing the creativity, confidence and technical skills required to work in the beauty industry or establish their own hairdressing business.",
    duration: "6 Months",
    level: "Certificate",
    fee: "KSh 45,000",
    intake: "January, May & September",
    requirements: [
      "KCSE certificate or equivalent",
      "Passion and interest in the beauty industry",
      "Ability to commit to practical training",
    ],
    skills: [
      "Hair cutting and styling",
      "Hair braiding and natural hair care",
      "Hair treatments",
      "Hair colouring",
      "Salon hygiene and safety",
      "Client care and salon management",
    ],
    careerOpportunities: [
      "Hairdresser",
      "Salon stylist",
      "Hair care specialist",
      "Salon entrepreneur",
      "Freelance hair stylist",
    ],
  },

  {
    slug: "nail-technology",
    title: "Certificate in Nail Technology",
    shortDescription:
      "Learn professional nail care, nail enhancement and creative nail artistry.",
    description:
      "The Certificate in Nail Technology provides practical training in professional nail care and nail enhancement services. Students learn techniques used in modern salons while developing the creativity and precision needed to provide quality nail services to clients.",
    duration: "3 Months",
    level: "Certificate",
    fee: "KSh 30,000",
    intake: "January, May & September",
    requirements: [
      "KCSE certificate or equivalent",
      "Passion for beauty and creativity",
      "Commitment to practical training",
    ],
    skills: [
      "Manicure and pedicure",
      "Nail preparation and care",
      "Nail extensions",
      "Gel and acrylic application",
      "Nail art and decoration",
      "Professional hygiene and client care",
    ],
    careerOpportunities: [
      "Nail technician",
      "Nail artist",
      "Salon nail specialist",
      "Freelance nail technician",
      "Nail salon entrepreneur",
    ],
  },

  {
    slug: "wig-installation",
    title: "Certificate in Wig Installation",
    shortDescription:
      "Master professional wig installation, customization and styling techniques.",
    description:
      "The Certificate in Wig Installation focuses on practical techniques for preparing, customizing, installing and maintaining wigs. Students develop the skills required to create professional and natural-looking finishes for different clients and occasions.",
    duration: "3 Months",
    level: "Certificate",
    fee: "KSh 35,000",
    intake: "January, May & September",
    requirements: [
      "KCSE certificate or equivalent",
      "Interest in hair and beauty services",
      "Commitment to practical learning",
    ],
    skills: [
      "Wig preparation",
      "Wig customization",
      "Wig installation",
      "Lace application",
      "Wig styling",
      "Wig maintenance and care",
    ],
    careerOpportunities: [
      "Wig installation specialist",
      "Wig stylist",
      "Hair stylist",
      "Freelance beauty professional",
      "Wig business entrepreneur",
    ],
  },

  {
    slug: "makeup-artistry",
    title: "Certificate in Makeup Artistry",
    shortDescription:
      "Build professional makeup skills for everyday looks, events and special occasions.",
    description:
      "The Certificate in Makeup Artistry introduces students to professional makeup techniques, skin preparation and client-focused beauty services. Students develop the creativity and technical skills needed to create a variety of makeup looks for different occasions.",
    duration: "3 Months",
    level: "Certificate",
    fee: "KSh 35,000",
    intake: "January, May & September",
    requirements: [
      "KCSE certificate or equivalent",
      "Interest in makeup and beauty",
      "Creative approach and willingness to learn",
    ],
    skills: [
      "Skin preparation",
      "Foundation and colour matching",
      "Everyday makeup",
      "Bridal makeup",
      "Event and occasion makeup",
      "Professional makeup hygiene",
    ],
    careerOpportunities: [
      "Makeup artist",
      "Bridal makeup artist",
      "Freelance makeup artist",
      "Beauty consultant",
      "Makeup business entrepreneur",
    ],
  },

  {
    slug: "beauty-therapy",
    title: "Certificate in Beauty Therapy",
    shortDescription:
      "Gain practical skills in skincare, facial treatments and professional beauty therapy.",
    description:
      "The Certificate in Beauty Therapy provides students with practical knowledge and skills in beauty treatments and client care. The programme covers essential beauty therapy techniques while emphasizing professionalism, hygiene and quality service delivery.",
    duration: "6 Months",
    level: "Certificate",
    fee: "KSh 50,000",
    intake: "January, May & September",
    requirements: [
      "KCSE certificate or equivalent",
      "Interest in beauty therapy and skincare",
      "Commitment to practical training",
    ],
    skills: [
      "Facial treatments",
      "Basic skincare",
      "Waxing",
      "Manicure and pedicure",
      "Body care treatments",
      "Client consultation and care",
    ],
    careerOpportunities: [
      "Beauty therapist",
      "Skincare specialist",
      "Salon therapist",
      "Spa therapist",
      "Beauty entrepreneur",
    ],
  },

  {
    slug: "cosmetology",
    title: "Certificate in Cosmetology",
    shortDescription:
      "Develop a broad foundation in hair, nails, skincare, makeup and beauty services.",
    description:
      "The Certificate in Cosmetology provides comprehensive training across multiple areas of the beauty industry. Students develop practical skills in hair, skincare, nails and makeup while gaining a broader understanding of professional beauty services and client care.",
    duration: "6 Months",
    level: "Certificate",
    fee: "KSh 55,000",
    intake: "January, May & September",
    requirements: [
      "KCSE certificate or equivalent",
      "Interest in the beauty industry",
      "Commitment to practical learning",
    ],
    skills: [
      "Hair care and styling",
      "Nail care",
      "Basic skincare",
      "Makeup application",
      "Beauty treatment techniques",
      "Client care and salon management",
    ],
    careerOpportunities: [
      "Cosmetologist",
      "Beauty therapist",
      "Salon professional",
      "Beauty consultant",
      "Beauty business entrepreneur",
    ],
  },
];
