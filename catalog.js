// Official university and funding pages reviewed on 14 December 2026.
// Preserve existing IDs so students' saved shortlists continue to work.
const universities = [
  {
    "name": "University of Glasgow",
    "city": "Glasgow",
    "entry": "https://www.gla.ac.uk/international/country/bangladesh/",
    "courses": [
      {
        "id": "u0c0",
        "name": "Computing Science",
        "award": "BSc",
        "level": "ug",
        "subject": "c",
        "link": "https://www.gla.ac.uk/undergraduate/degrees/computingscience/"
      },
      {
        "id": "u0c1",
        "name": "Data Science & Artificial Intelligence",
        "award": "MSc",
        "level": "pg",
        "subject": "c",
        "link": "https://www.gla.ac.uk/postgraduate/taught/data-science-artificial-intelligence/"
      },
      {
        "id": "u0c2",
        "name": "Business & Management",
        "award": "BSc",
        "level": "ug",
        "subject": "b",
        "link": "https://www.gla.ac.uk/undergraduate/degrees/businessmanagement/"
      },
      {
        "id": "u0c3",
        "name": "Public Health",
        "award": "MPH",
        "level": "pg",
        "subject": "h",
        "link": "https://www.gla.ac.uk/postgraduate/taught/publichealth/"
      }
    ]
  },
  {
    "name": "University of Manchester",
    "city": "Manchester",
    "entry": "https://www.manchester.ac.uk/study/international/country-specific-information/bangladesh/entry-requirements/",
    "courses": [
      {
        "id": "u1c0",
        "name": "Computer Science",
        "award": "BSc",
        "level": "ug",
        "subject": "c",
        "link": "https://www.manchester.ac.uk/study/undergraduate/courses/2027/00560/bsc-computer-science/"
      },
      {
        "id": "u1c1",
        "name": "International Business and Management",
        "award": "MSc",
        "level": "pg",
        "subject": "b",
        "link": "https://www.manchester.ac.uk/study/masters/courses/list/12805/msc-international-business-and-management/"
      },
      {
        "id": "u1c2",
        "name": "Electrical and Electronic Engineering",
        "award": "BEng",
        "level": "ug",
        "subject": "e",
        "link": "https://www.manchester.ac.uk/study/undergraduate/courses/2027/03363/beng-electrical-and-electronic-engineering/"
      },
      {
        "id": "u1c3",
        "name": "Construction Project Management",
        "award": "MSc",
        "level": "pg",
        "subject": "e",
        "link": "https://www.manchester.ac.uk/study/masters/courses/list/04218/msc-construction-project-management/"
      }
    ]
  },
  {
    "name": "University of Greenwich",
    "city": "London",
    "entry": "https://www.gre.ac.uk/international/countries/bangladesh",
    "courses": [
      {
        "id": "u2c0",
        "name": "Accounting and Finance",
        "award": "BA",
        "level": "ug",
        "subject": "b",
        "link": "https://www.gre.ac.uk/undergraduate-courses/business-school/accounting-finance-ba-hons/2027"
      },
      {
        "id": "u2c1",
        "name": "Computer Science",
        "award": "MSc",
        "level": "pg",
        "subject": "c",
        "link": "https://www.gre.ac.uk/postgraduate-courses/engsci/computer-science-msc/2027"
      },
      {
        "id": "u2c2",
        "name": "Law",
        "award": "LLB",
        "level": "ug",
        "subject": "l",
        "link": "https://www.gre.ac.uk/undergraduate-courses/ach/law-llb-hons"
      },
      {
        "id": "u2c3",
        "name": "International Business",
        "award": "MA",
        "level": "pg",
        "subject": "b",
        "link": "https://www.gre.ac.uk/postgraduate-courses/bus/intbus/2027"
      },
      {
        "id": "u2c4",
        "name": "Public Health",
        "award": "BSc",
        "level": "ug",
        "subject": "h",
        "link": "https://www.gre.ac.uk/undergraduate-courses/eduhea/public-health-bsc-hons/2027"
      }
    ]
  },
  {
    "name": "University of Bristol",
    "city": "Bristol",
    "entry": "https://www.bristol.ac.uk/international/countries/",
    "courses": [
      {
        "id": "u3c0",
        "name": "Law",
        "award": "LLB",
        "level": "ug",
        "subject": "l",
        "link": "https://www.bristol.ac.uk/study/undergraduate/2027/law/llb-law/"
      },
      {
        "id": "u3c1",
        "name": "Business Analytics",
        "award": "MSc",
        "level": "pg",
        "subject": "b",
        "link": "https://www.bristol.ac.uk/study/postgraduate/taught/msc-business-analytics/"
      },
      {
        "id": "u3c2",
        "name": "Mechanical Engineering",
        "award": "BEng",
        "level": "ug",
        "subject": "e",
        "link": "https://www.bristol.ac.uk/study/undergraduate/2027/mechanical-engineering/beng-mechanical-engineering/"
      },
      {
        "id": "u3c3",
        "name": "Education",
        "award": "MSc",
        "level": "pg",
        "subject": "d",
        "link": "https://www.bristol.ac.uk/education/study/postgraduate/msc-education/"
      },
      {
        "id": "u3c4",
        "name": "Education Studies",
        "award": "BSc",
        "level": "ug",
        "subject": "d",
        "link": "https://www.bristol.ac.uk/study/undergraduate/2027/education/bsc-education-studies/"
      }
    ]
  },
  {
    "name": "University of Sheffield",
    "city": "Sheffield",
    "entry": "https://sheffield.ac.uk/international/entry-requirements/bangladesh",
    "courses": [
      {
        "id": "u4c0",
        "name": "Computer Science",
        "award": "BSc",
        "level": "ug",
        "subject": "c",
        "link": "https://sheffield.ac.uk/undergraduate/courses/2027/computer-science-bsc"
      },
      {
        "id": "u4c1",
        "name": "Advanced Mechanical Engineering",
        "award": "MSc",
        "level": "pg",
        "subject": "e",
        "link": "https://sheffield.ac.uk/postgraduate/taught/courses/2027/advanced-mechanical-engineering-msc"
      },
      {
        "id": "u4c2",
        "name": "Economics",
        "award": "BSc",
        "level": "ug",
        "subject": "b",
        "link": "https://sheffield.ac.uk/undergraduate/courses/2027/economics-bsc"
      },
      {
        "id": "u4c3",
        "name": "Public Health (Management and Leadership)",
        "award": "MPH",
        "level": "pg",
        "subject": "h",
        "link": "https://sheffield.ac.uk/postgraduate/taught/courses/2027/public-health-management-and-leadership-mph"
      }
    ]
  },
  {
    "name": "Cardiff University",
    "city": "Cardiff",
    "entry": "https://www.cardiff.ac.uk/study/international/your-country/asia/bangladesh/entry-requirements",
    "courses": [
      {
        "id": "u5c0",
        "name": "Business Management",
        "award": "BSc",
        "level": "ug",
        "subject": "b",
        "link": "https://www.cardiff.ac.uk/study/undergraduate/courses/course/business-management-bsc"
      },
      {
        "id": "u5c1",
        "name": "Data Science and Analytics",
        "award": "MSc",
        "level": "pg",
        "subject": "c",
        "link": "https://www.cardiff.ac.uk/study/postgraduate/taught/courses/course/data-science-and-analytics-msc-full-time-september-start"
      },
      {
        "id": "u5c2",
        "name": "Civil Engineering",
        "award": "BEng",
        "level": "ug",
        "subject": "e",
        "link": "https://www.cardiff.ac.uk/study/undergraduate/courses/course/civil-engineering-beng"
      },
      {
        "id": "u5c3",
        "name": "International Commercial Law",
        "award": "LLM",
        "level": "pg",
        "subject": "l",
        "link": "https://www.cardiff.ac.uk/study/postgraduate/taught/courses/course/international-commercial-law-llm"
      }
    ]
  },
  {
    "name": "Queen Mary University of London",
    "city": "London",
    "entry": "https://www.qmul.ac.uk/international-students/regions/south-asia/entry-requirements/bangladesh/index.html",
    "courses": [
      {
        "id": "u6c0",
        "name": "Computer Science",
        "award": "BSc",
        "level": "ug",
        "subject": "c",
        "link": "https://www.qmul.ac.uk/undergraduate/coursefinder/courses/2027/computer-science/index.html"
      },
      {
        "id": "u6c1",
        "name": "Management",
        "award": "MSc",
        "level": "pg",
        "subject": "b",
        "link": "https://www.qmul.ac.uk/postgraduate/taught/coursefinder/courses/management-msc/"
      },
      {
        "id": "u6c2",
        "name": "Law",
        "award": "LLB",
        "level": "ug",
        "subject": "l",
        "link": "https://www.qmul.ac.uk/undergraduate/coursefinder/courses/2027/law/index.html"
      },
      {
        "id": "u6c3",
        "name": "Global Public Health and Policy",
        "award": "MSc",
        "level": "pg",
        "subject": "h",
        "link": "https://www.qmul.ac.uk/postgraduate/taught/coursefinder/courses/global-public-health-and-policy-msc/index.html"
      }
    ]
  },
  {
    "name": "Coventry University",
    "city": "Coventry",
    "entry": "https://www.coventry.ac.uk/international-students-hub/entry-requirements/",
    "courses": [
      {
        "id": "u7c0",
        "name": "Business Management",
        "award": "BA",
        "level": "ug",
        "subject": "b",
        "link": "https://www.coventry.ac.uk/course-structure/ug/fbl/business-management-ba-hons/"
      },
      {
        "id": "u7c1",
        "name": "Cyber Security",
        "award": "MSc",
        "level": "pg",
        "subject": "c",
        "link": "https://www.coventry.ac.uk/course-structure/pg/ees/cyber-security-msc/"
      },
      {
        "id": "u7c2",
        "name": "Automotive Engineering",
        "award": "BEng",
        "level": "ug",
        "subject": "e",
        "link": "https://www.coventry.ac.uk/course-structure/ug/eec/automotive-engineering-mengbeng-hons/"
      },
      {
        "id": "u7c3",
        "name": "International Business Management",
        "award": "MSc",
        "level": "pg",
        "subject": "b",
        "link": "https://www.coventry.ac.uk/course-structure/pg/cbl/international-business-management-msc/"
      }
    ]
  },
  {
    "name": "University of Leicester",
    "city": "Leicester",
    "entry": "https://le.ac.uk/study/international-students/countries/asia/bangladesh",
    "courses": [
      {
        "id": "u8c0",
        "name": "Law",
        "award": "LLB",
        "level": "ug",
        "subject": "l",
        "link": "https://le.ac.uk/courses/law-llb/2027"
      },
      {
        "id": "u8c1",
        "name": "Data Science",
        "award": "MSc",
        "level": "pg",
        "subject": "c",
        "link": "https://le.ac.uk/courses/data-science-msc/2027"
      },
      {
        "id": "u8c2",
        "name": "Business and Management",
        "award": "BA",
        "level": "ug",
        "subject": "b",
        "link": "https://le.ac.uk/courses/management-studies-ba/2027"
      },
      {
        "id": "u8c3",
        "name": "International Education",
        "award": "MA",
        "level": "pg",
        "subject": "d",
        "link": "https://le.ac.uk/courses/international-education-ma/2027"
      }
    ]
  },
  {
    "name": "University of Leeds",
    "city": "Leeds",
    "entry": "https://www.leeds.ac.uk/admissions-qualifications/21774/bangladesh",
    "courses": [
      {
        "id": "u9c0",
        "name": "Computer Science",
        "award": "BSc",
        "level": "ug",
        "subject": "c",
        "link": "https://courses.leeds.ac.uk/f919/computer-science-meng-bsc"
      },
      {
        "id": "u9c1",
        "name": "International Business",
        "award": "MSc",
        "level": "pg",
        "subject": "b",
        "link": "https://courses.leeds.ac.uk/e763/international-business-msc"
      },
      {
        "id": "u9c2",
        "name": "Mechanical Engineering",
        "award": "BEng",
        "level": "ug",
        "subject": "e",
        "link": "https://courses.leeds.ac.uk/5200/mechanical_engineering_beng"
      },
      {
        "id": "u9c3",
        "name": "Global Development and Education",
        "award": "MA",
        "level": "pg",
        "subject": "d",
        "link": "https://courses.leeds.ac.uk/f825/global-development-and-education-ma"
      }
    ]
  }
];
const funding = [
  [
    "GREAT Scholarships",
    "pg",
    "British Council · Bangladesh",
    "For eligible one-year taught postgraduate courses at participating universities. Check the subject list for each award.",
    "অংশগ্রহণকারী বিশ্ববিদ্যালয়ের নির্দিষ্ট এক বছরের পাঠভিত্তিক মাস্টার্স কোর্সের জন্য। বৃত্তি অনুযায়ী বিষয়ের তালিকা দেখুন।",
    "At least £10,000 towards tuition for 2027–28. Deadlines vary.",
    "২০২৭–২৮ শিক্ষাবর্ষে টিউশন ফি বাবদ অন্তত £১০,০০০। সময়সীমা বিশ্ববিদ্যালয়ভেদে আলাদা।",
    "https://study-uk.britishcouncil.org/scholarships-funding/great-scholarships/bangladesh"
  ],
  [
    "Think Big",
    "both",
    "University of Bristol",
    "For international students applying to eligible undergraduate and postgraduate courses at Bristol. Check the exclusions before applying.",
    "ব্রিস্টলের নির্দিষ্ট স্নাতক ও স্নাতকোত্তর কোর্সে আবেদনকারী আন্তর্জাতিক শিক্ষার্থীদের জন্য। কোন কোর্সগুলো বাদ আছে তা আগে দেখুন।",
    "2027 deadline · 19 March, 1 pm UK time.",
    "২০২৭ সালের শেষ সময় ১৯ মার্চ, যুক্তরাজ্যের সময় দুপুর ১টা।",
    "https://www.bristol.ac.uk/international/fees-finance/scholarships/"
  ],
  [
    "International Undergraduate Scholarship",
    "ug",
    "University of Sheffield",
    "Review eligible courses, international fee status and the conditions for retaining the award each year.",
    "কোর্সের যোগ্যতা, আন্তর্জাতিক ফি এবং প্রতি বছর বৃত্তি বহাল রাখার শর্ত দেখুন।",
    "Check Sheffield’s 2027 terms and offer deadlines.",
    "শেফিল্ডের ২০২৭ সালের শর্ত ও অফার গ্রহণের সময়সীমা দেখুন।",
    "https://sheffield.ac.uk/international/fees-and-funding/scholarships/undergraduate"
  ],
  [
    "Chevening",
    "pg",
    "UK Government · Bangladesh",
    "For applicants with leadership experience seeking a one-year master’s. Check work experience and return-home requirements.",
    "নেতৃত্বের অভিজ্ঞতা আছে এমন এক বছরের মাস্টার্সে আগ্রহীদের জন্য। কাজের অভিজ্ঞতা ও দেশে ফেরার শর্ত যাচাই করুন।",
    "2027–28 applications closed. Check the next round.",
    "২০২৭–২৮ সালের আবেদন বন্ধ। পরবর্তী বিজ্ঞপ্তি দেখুন।",
    "https://www.chevening.org/scholarship/bangladesh/"
  ],
  [
    "Commonwealth Master’s Scholarships",
    "pg",
    "Commonwealth Scholarship Commission",
    "For eligible candidates with a development focus. Check nomination routes and the deadlines set by the nominating body.",
    "উন্নয়নমূলক কাজে আগ্রহী যোগ্য শিক্ষার্থীদের জন্য। মনোনয়ন প্রক্রিয়া ও মনোনয়নকারী সংস্থার সময়সীমা দেখুন।",
    "2027–28 applications closed. Check the next round.",
    "২০২৭–২৮ সালের আবেদন বন্ধ। পরবর্তী বিজ্ঞপ্তি দেখুন।",
    "https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships/"
  ]
];
