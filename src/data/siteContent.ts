/**
 * Centralized site copy and structured content for New Bloom Doula & Co.
 * Update copy here to keep text consistent across all pages.
 */

export const SITE_FEATURES = {
  // Hidden until Charlene gathers client testimonials.
  showTestimonials: false,
} as const;

export const SITE_INFO = {
  brandName: 'New Bloom Doula & Co',
  legalName: 'New Bloom Doula & Co',
  doulaName: 'Charlene',
  doulaDisplayName: 'Charlene R.',
  tagline:
    'Providing calm, personalized, non-judgmental postpartum support to families in The Woodlands, Spring, and The Heights.',
  email: 'newbloomdoulaandco@gmail.com',
  phone: '(281) 796-8421',
  phoneHref: 'tel:+12817968421',
  location: 'The Woodlands, Spring & The Heights, TX',
  instagramUrl: '#',
} as const;

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const;

export const FOOTER_SERVICES = [
  { label: 'Daffodil — Daytime Care', to: '/services' },
  { label: 'The Lotus — First Day Home', to: '/services' },
  { label: 'Lilies — Overnight Care', to: '/services' },
  { label: 'The Blooming Bouquet', to: '/services' },
] as const;

export const HOME_CONTENT = {
  hero: {
    badge: 'CERTIFIED POSTPARTUM DOULA • GREATER HOUSTON',
    titlePrefix: 'Nurturing Support for Your',
    titleAccent: 'Fourth Trimester',
    subtitle:
      "Bringing baby home shouldn't mean doing it all alone. Calm, personalized daytime and overnight postpartum care in The Woodlands, Spring, and The Heights.",
    primaryCta: { label: 'View Services', to: '/services' },
    secondaryCta: { label: "Let's Chat", to: '/contact' },
    backgroundImageUrl: '/assets/hero-mother-baby.png',
  },
  trustBadges: [
    { icon: 'verified', label: 'IDL Certified Postpartum Doula' },
    { icon: 'medical_services', label: 'Certified Nursing Assistant (CNA)' },
    { icon: 'favorite', label: '10+ Years Hospital Postpartum Care' },
  ],
  aboutPreview: {
    heading: "Hi, I'm Charlene",
    paragraphs: [
      "I'm a certified nursing assistant and certified postpartum doula with 10 years of experience on the hospital postpartum unit—where I still work part-time while pouring my heart into New Bloom Doula & Co.",
      "After a decade of caring for families in those very first hours, I realized how much moms still need once they leave the hospital. I started this business to be the steady, comforting support I didn't have when I had my daughter—bringing calm, judgment-free newborn care, feeding guidance, and a chance to truly rest right into your home.",
    ],
    ctaLabel: 'Read My Story',
    imageUrl: '/assets/charlene-portrait.jpg',
  },
  servicesOverview: {
    eyebrow: 'Care Packages',
    heading: 'Holistic Postpartum Care',
    subtitle:
      'Botanical-inspired care packages tailored to nurture maternal recovery and support your growing family.',
    items: [
      {
        icon: 'sunny',
        iconWrapperClass: 'bg-amber-100 dark:bg-amber-900/20 text-amber-600',
        title: 'Daffodil',
        subtitle: 'Daytime Care · $40/hr',
        description:
          'Practical, nurturing daytime support so you have space to rest and recover while building confidence in newborn care.',
      },
      {
        icon: 'spa',
        iconWrapperClass: 'bg-fuchsia-100 dark:bg-fuchsia-900/20 text-primary',
        title: 'The Lotus',
        subtitle: 'First Day Home · $300 flat',
        description:
          'A calm, organized 6-hour welcome home within 48 hours of hospital discharge to help your household settle in.',
      },
      {
        icon: 'bedtime',
        iconWrapperClass: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600',
        title: 'Lilies',
        subtitle: 'Overnight Care · $45/hr',
        description:
          'Rest and recover while your newborn receives attentive overnight feeding support, soothing, and resettling.',
      },
      {
        icon: 'local_florist',
        iconWrapperClass: 'bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600',
        title: 'The Blooming Bouquet',
        subtitle: 'Six-Week Care · From $6,480',
        description:
          'Six consecutive weeks of consistent, primarily overnight support (3–4 shifts/week) designed around your family.',
      },
    ],
  },
  testimonials: {
    heading: 'Love Notes from Families',
    subtitle:
      'Hearing from past clients is the best way to understand the impact of doula support.',
    items: [] as Array<{
      quote: string;
      author: string;
      role: string;
      avatarUrl: string;
    }>,
  },
  finalCta: {
    heading: 'Ready to find your village?',
    subtitle:
      "Book a free consultation with Charlene to discuss your family's needs and find the right care package for your fourth trimester.",
    buttonLabel: 'Schedule Consultation',
  },
} as const;

export const ABOUT_CONTENT = {
  eyebrow: 'Hello & Welcome',
  heading: 'Nurturing your transition into parenthood.',
  portraitAlt: 'Charlene R. - Certified Postpartum Doula',
  portraitUrl: '/assets/charlene-portrait.jpg',
  bioParagraphs: [
    "I'm Charlene R., a certified nursing assistant and IDL-certified postpartum doula serving growing families in The Woodlands, Spring, and The Heights.",
    "With 10 years of experience on the hospital postpartum unit—where I still work part-time—I saw firsthand how much support mothers still need once they head home. I founded New Bloom Doula & Co to be the steady, comforting village I didn't have when I had my daughter, helping your whole household rest, recover, and find its rhythm.",
  ],
  philosophy: {
    quote:
      '"I believe that when parents feel supported and cared for, they are better able to care for their babies."',
    paragraphs: [
      'Bringing baby home shouldn’t mean doing it all alone. As an IDL-certified postpartum doula, I provide calm, personalized daytime and overnight care designed to nurture you while caring for your newborn.',
      'There is no one "right" way to parent. I am here to support your unique goals with judgment-free newborn care, feeding guidance, and practical in-home help so you can navigate this transformation with grace and rest.',
    ],
  },
  certificationsHeading: 'Background & Credentials',
  certificationsSubtitle:
    'Combining a decade of hospital postpartum experience with certified in-home doula care.',
  certifications: [
    {
      icon: 'verified',
      title: 'Certified Postpartum Doula',
      sub: 'IDL Certified',
      desc: 'Trained to support maternal recovery, newborn care, feeding routines, safe-sleep education, and smooth family transitions at home.',
    },
    {
      icon: 'medical_services',
      title: 'Certified Nursing Assistant',
      sub: 'CNA • Hospital Postpartum Unit',
      desc: '10 years of hands-on hospital postpartum unit experience caring for newborns and newly postpartum mothers in those vital first hours.',
    },
    {
      icon: 'volunteer_activism',
      title: 'Non-Medical In-Home Support',
      sub: 'Greater Houston Area',
      desc: 'Dedicated non-medical postpartum doula care focused on rest, recovery, and newborn wellbeing, partnering with local clinical providers when needed.',
    },
  ],
} as const;

export const SERVICES_CONTENT = {
  hero: {
    heading: 'Care Packages & Pricing',
    subtitle:
      'Personalized certified postpartum doula care for families in The Woodlands, Spring, and The Heights—with transparent pricing and flexible daytime and overnight options.',
    backgroundImageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAszREzD166fC4YKZm0Xg4eVtuuiEVdgRnuOPSIsl0xJKhYjjlM5SIWFj9krnjOCPBxYCLRbtAP1lOHLK09pxyP3w3S8eKm1yywuBg-2sBBqevl6il1vPQQ1TXBtmfW0g3ypePfOvyez1X3s8o5u_T8ZWMk0ZH46ZN-DoKbROzrZ-BDO_jNNwe-bSRc2AcHtazdSKBeAPVNQANTNxDT4QbSYUlGKOtKF8adMksPzm6t2ylaDCv6eVeSw8dgNc7iyEmQp6yqMGe1aIQ',
  },
  packagesEyebrow: 'Transparent Pricing',
  packagesHeading: 'Choose Your Support Package',
  packages: [
    {
      name: 'Daffodil',
      subtitle: 'Daytime Postpartum Care',
      icon: 'sunny',
      iconWrapperClass: 'bg-amber-100 dark:bg-amber-900/20 text-amber-600',
      badge: null,
      badgeClass: '',
      price: '$40',
      unit: '/ hour',
      note: '4-hour shift minimum ($160/shift)',
      description:
        'Practical, nurturing daytime support so you have space to rest and recover while building confidence in newborn care.',
      backgroundImageUrl: '/assets/package-daffodil.jpg',
      featured: false,
      ctaLabel: 'Request Daffodil',
      features: [
        'Maternal recovery & rest support',
        'Newborn soothing & bathing routines',
        'Safe-sleep education',
        'Light meal & snack preparation',
        'Baby laundry & sibling transition support',
      ],
    },
    {
      name: 'The Lotus',
      subtitle: 'First Day Home Welcome',
      icon: 'spa',
      iconWrapperClass: 'bg-fuchsia-100 dark:bg-fuchsia-900/20 text-primary',
      badge: 'First 48 Hours',
      badgeClass: 'bg-fuchsia-100 text-primary dark:bg-fuchsia-900/40',
      price: '$300',
      unit: 'flat',
      note: 'One 6-hour shift within 48 hours of coming home',
      description:
        'A calm, organized welcome home coordinated around hospital discharge so your family can settle in with ease.',
      backgroundImageUrl: '/assets/package-lotus.jpg',
      featured: false,
      ctaLabel: 'Request The Lotus',
      features: [
        'Coordinated around hospital discharge',
        'Unpack hospital bags & tidy essentials',
        'Set up nursing, pumping & diaper stations',
        'Sanitize feeding gear & prepare a warm meal',
        'Attentive baby care while parents rest',
      ],
    },
    {
      name: 'Lilies',
      subtitle: 'Overnight Newborn Care',
      icon: 'bedtime',
      iconWrapperClass: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600',
      badge: 'Overnight',
      badgeClass: 'bg-slate-800 text-white',
      price: '$45',
      unit: '/ hour',
      note: '8-hr shift ($360) or 10-hr shift ($450)',
      description:
        'Rest and recover while your newborn receives attentive overnight care (10 PM–6 AM or 9 PM–7 AM).',
      backgroundImageUrl: '/assets/package-lilies.jpg',
      featured: false,
      ctaLabel: 'Request Lilies',
      features: [
        'Nighttime soothing, diapering & bottle feeding',
        'Bring baby to mom for nursing & burping',
        'Gentle resettling back to sleep',
        'Pump-part & bottle washing',
        'Restorative overnight sleep for parents',
      ],
    },
    {
      name: 'The Blooming Bouquet',
      subtitle: 'Signature Six-Week Care',
      icon: 'local_florist',
      iconWrapperClass: 'bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600',
      badge: 'Signature',
      badgeClass: 'bg-primary text-white',
      price: '$6,480',
      unit: 'starting',
      note: '6 weeks · 3–4 shifts/wk (8-hr min, $45/hr) · First 2 weeks upfront',
      description:
        "Six weeks of consistent, primarily overnight support tailored to your family's rhythm, with flexible daytime shifts available.",
      backgroundImageUrl: '/assets/package-bouquet.jpg',
      featured: true,
      ctaLabel: 'Request Blooming Bouquet',
      features: [
        '3 shifts/week ($6,480) or 4 shifts/week ($8,640)',
        '8-hour shift minimum (10-hour shifts available)',
        'Primarily overnight, with daytime shifts by arrangement',
        'Consistent support across your first six weeks',
        'First two weeks of care due upfront',
      ],
    },
  ],
  whyChoose: {
    heading: 'Why Choose Postpartum Doula Support?',
    subtitle:
      'Postpartum doula care supports both maternal recovery and newborn wellbeing—helping your whole household feel rested, confident, and cared for.',
    features: [
      {
        icon: 'menu_book',
        title: 'Experienced, Calm Care',
        desc: 'Backed by 10 years of hospital postpartum unit experience and IDL postpartum doula certification.',
      },
      {
        icon: 'volunteer_activism',
        title: 'Non-Judgmental Support',
        desc: 'Support that respects your unique parenting choices, feeding goals, values, and intuition.',
      },
      {
        icon: 'spa',
        title: 'Nurturing the Nurturer',
        desc: 'Focused on both maternal recovery and attentive newborn care so you can truly rest.',
      },
    ],
  },
} as const;

export const BOOKING_CONTENT = {
  heading: 'Check Availability & Request Care',
  subtitle:
    'Select a preferred date and time to schedule a consultation with Charlene and plan your postpartum support.',
  locationPlaceholder: 'e.g. The Woodlands, Spring, or The Heights',
  timeSlots: ['9:00 AM', '10:30 AM', '11:30 AM', '1:30 PM', '3:00 PM', '4:30 PM'],
  supportNeeds: [
    'Daffodil — Daytime Postpartum Care',
    'The Lotus — First Day Home Welcome',
    'Lilies — Overnight Newborn Care',
    'The Blooming Bouquet — Six-Week Care',
    'Feeding & Pumping Support',
    'Sibling Transition Support',
  ],
} as const;

export const CONTACT_CONTENT = {
  headingPrefix: 'Let’s',
  headingAccent: 'work together',
  subtitle:
    'Interested in working with Charlene at New Bloom Doula & Co? Fill out a few details below and we will be in touch shortly!',
  imageUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDwpjvHigfaVK4taU2brm-L1Jtp3ycAVMeI6Fx5BKCpyRue5JRJDlJpVu_iISuXRa_o5W2n22B1bwvWNm2o_cuoWveMUfKqM8u4HgPd5oVffkZNzUZkQGL159EydCcQvykUpL4Td06kY0V24XKNSYLnst6_VZ-LJG3KMGYMjGyR4HUQ1y09z5_2jhvAn5ldiexomrRoo6l6WNhDbQwYO77ePENmY8zEZzJf_vvKmfH_jj7J8HPmlbuk6s_z15Qr36vq1mgA9oPwXko',
  serviceOptions: [
    'Daffodil — Daytime Postpartum Care ($40/hr)',
    'The Lotus — First Day Home Welcome ($300)',
    'Lilies — Overnight Newborn Care ($45/hr)',
    'The Blooming Bouquet — Six-Week Care',
  ],
} as const;
