import type { SchemeRecord } from "@/types/scheme";

export const SCHEMES_DATA: SchemeRecord[] = [
  {
    "slug": "agr3fmsstf",
    "scheme": "AGR 3 (Farm Mechanization) Scheme For ST Farmers",
    "level": "State / UT Government",
    "scope_state": "Gujarat",
    "url": "https://www.myscheme.gov.in/schemes/agr3fmsstf",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [
        "ST"
      ],
      "occupations": [
        "farmer"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "in 208 talukas where the SMAM scheme is not implemented",
        "benefited/adder under the Agriculture Support Program in Tribal Area Sub Plan & Dispersed Tribes (TASP)",
        "purchases the agricultural equipment from the authorized manufacturer"
      ],
      "exclusions": []
    },
    "group": "farmer",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "agr4fmsscf",
    "scheme": "AGR 4 (Farm Mechanization) Scheme For SC Farmers",
    "level": "State / UT Government",
    "scope_state": "Gujarat",
    "url": "https://www.myscheme.gov.in/schemes/agr4fmsscf",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [
        "SC"
      ],
      "occupations": [
        "farmer"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "in 208 talukas where the SMAM scheme is not implemented",
        "purchases from the authorized dealer of the manufacturer included in the panel"
      ],
      "exclusions": [
        "permanent residents of other states"
      ]
    },
    "group": "farmer",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "aicte-ssss",
    "scheme": "AICTE-Swanath Scholarship Scheme For Students",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/aicte-ssss",
    "model": "myscheme-verified-batch3",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 800000,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "higher_education"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "orphan, or lost parent(s) due to COVID-19, or ward of Armed Forces/CAPF martyred in action",
        "currently studying in an AICTE-approved institution"
      ],
      "exclusions": [
        "recipients of any other Central/State/AICTE scholarship"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "amsmhsslc",
    "scheme": "Award For Meritorious Students Of Meghalaya In The HSSLC Examination (Science Stream)",
    "level": "State / UT Government",
    "scope_state": "Meghalaya",
    "url": "https://www.myscheme.gov.in/schemes/amsmhsslc",
    "model": "myscheme-verified-batch4",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [
        "ST"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "post_matric",
        "higher_education"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "tribal student of Meghalaya who passed HSSLC Examination (Science stream) with 60% or above marks"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "apy",
    "scheme": "Atal Pension Yojana",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/apy",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": 18,
      "max_age": 40,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": true,
      "other_conditions": [],
      "exclusions": [
        "income tax payer"
      ]
    },
    "group": "pension",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "bbbp",
    "scheme": "Beti Bachao Beti Padhao",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/bbbp",
    "model": "myscheme-verified-batch3",
    "group": "women_family",
    "rules": {
      "min_age": null,
      "max_age": 10,
      "max_annual_income_inr": null,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "resident Indian family with a girl child below 10 years of age and an eligible Sukanya Samriddhi Account"
      ],
      "exclusions": [
        "NRI citizens"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "cbssc-msy",
    "scheme": "Mahila Samriddhi Yojana",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/cbssc-msy",
    "model": "myscheme-verified-batch3",
    "group": "women_family",
    "rules": {
      "min_age": 18,
      "max_age": 55,
      "max_annual_income_inr": null,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "woman belonging to notified economically and socially backward targeted groups"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "cmenspy",
    "scheme": "Chief Minister Ekal Nari Samman Pension Yojana",
    "level": "State / UT Government",
    "scope_state": "Rajasthan",
    "url": "https://www.myscheme.gov.in/schemes/cmenspy",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": 18,
      "max_age": null,
      "max_annual_income_inr": 48000,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": true,
      "excludes_income_tax_payer": null,
      "other_conditions": [],
      "exclusions": [
        "Central Government",
        "Other State Government",
        "State Government",
        "State Undertaking",
        "pensioner of Central Government",
        "pensioner of Other State Government",
        "pensioner of State Government",
        "pensioner of State Undertaking"
      ]
    },
    "group": "pension",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "cmkry",
    "scheme": "Chief Minister's Krishi Rinn Yojana",
    "level": "State / UT Government",
    "scope_state": "Arunachal Pradesh",
    "url": "https://www.myscheme.gov.in/schemes/cmkry",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "farmer"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "good repayment track record",
        "promptly repay their short-term production credit (crop loan) within one year",
        "crop loans or Kisan Credit Card limits up to Rs. 3.00 lakhs",
        "fulfill the eligibility criteria and documentation requirements set by the banks"
      ],
      "exclusions": [
        "production of perennial food crops",
        "production of plantation crops",
        "engaged in the production of excluded crops",
        "non-farmers or individuals not actively engaged in agricultural activities"
      ]
    },
    "group": "farmer",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "cmkvy",
    "scheme": "Chhattisgarh Mukhyamantri Kanya Vivah Yojana",
    "level": "State / UT Government",
    "scope_state": "Chhattisgarh",
    "url": "https://www.myscheme.gov.in/schemes/cmkvy",
    "model": "myscheme-verified-batch4",
    "group": "women_family",
    "rules": {
      "min_age": 18,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": true,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "Chhattisgarh BPL family (up to two daughters aged 18+); widows, orphans, and destitute girls included"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "cmlby",
    "scheme": "Chief Minister Ladli Behna Yojana",
    "level": "State / UT Government",
    "scope_state": "Madhya Pradesh",
    "url": "https://www.myscheme.gov.in/schemes/cmlby",
    "model": "myscheme-verified-batch2",
    "group": "women_family",
    "rules": {
      "min_age": 23,
      "max_age": 59,
      "max_annual_income_inr": 250000,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [
        "married",
        "widow",
        "divorced",
        "separated",
        "deserted"
      ],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": true,
      "excludes_income_tax_payer": true,
      "other_conditions": [
        "local resident of Madhya Pradesh",
        "married, widowed, divorced, or abandoned woman"
      ],
      "exclusions": [
        "any family member is an income taxpayer",
        "any family member is a regular/contract government employee or retired government pensioner"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "cmnsy",
    "scheme": "Chief Minister Nari Shakti Yojana - Bihar",
    "level": "State / UT Government",
    "scope_state": "Bihar",
    "url": "https://www.myscheme.gov.in/schemes/cmnsy",
    "model": "myscheme-verified-batch4",
    "group": "women_family",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "permanent resident adolescent girl or woman of Bihar (rural or urban)"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "cmossm",
    "scheme": "Chief Minister's Overseas Scholarship Scheme for Minorities - Telangana",
    "level": "State / UT Government",
    "scope_state": "Telangana",
    "url": "https://www.myscheme.gov.in/schemes/cmossm",
    "model": "myscheme-verified-batch4",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": 35,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [
        "Minority"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "higher_education"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "resident of Telangana belonging to minority community pursuing higher studies abroad",
        "only one child per family is eligible"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "cmsasps",
    "scheme": "Chief Minister Specially Abled Samman Pension Scheme - Rajasthan",
    "level": "State / UT Government",
    "scope_state": "Rajasthan",
    "url": "https://www.myscheme.gov.in/schemes/cmsasps",
    "model": "myscheme-verified-batch4",
    "group": "disability",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": true,
      "min_disability_percent": 40,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "resident of Rajasthan of any age with 40% or above certified disability"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "csspostmsossi",
    "scheme": "Centrally Sponsored Scheme of Post-Matric Scholarship for OBC Students for studying in India",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/csspostmsossi",
    "model": "myscheme-verified-batch3",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 250000,
      "genders": [],
      "social_categories": [
        "OBC"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "post_matric",
        "higher_education"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "Indian national belonging to notified OBC community pursuing recognized post-matric or post-secondary course"
      ],
      "exclusions": [
        "Commercial Pilot Licence (CPL) courses",
        "second course at the same educational stage"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "csspremsobcsi",
    "scheme": "Centrally Sponsored Scheme of Pre-matric Scholarship to Other Backward Classes (OBC) for Studies in India",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/csspremsobcsi",
    "model": "myscheme-verified-batch3",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 250000,
      "genders": [],
      "social_categories": [
        "OBC"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "pre_matric",
        "school"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "studying a recognized pre-matric course with at least 60% attendance in previous year"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "csss-cus",
    "scheme": "Central Sector Scheme Of Scholarship For College And University Students",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/csss-cus",
    "model": "myscheme-verified-batch2",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 450000,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "higher_education"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "above 80th percentile in Class 12 board examination",
        "pursuing regular degree course at a recognized college or university"
      ],
      "exclusions": [
        "correspondence, distance mode, or diploma courses",
        "already availing any other scholarship or fee waiver scheme"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "dacsspostmsebcs",
    "scheme": "Dr. Ambedkar Centrally Sponsored Scheme of Post-Matric Scholarships for the Economically Backward Class (EBC) Students",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/dacsspostmsebcs",
    "model": "myscheme-verified-batch3",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 250000,
      "genders": [],
      "social_categories": [
        "General",
        "EWS"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "post_matric",
        "higher_education"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "Indian national belonging to General/EBC category studying recognized post-matric course in a government institution"
      ],
      "exclusions": [
        "Commercial Pilot Licence (CPL) courses",
        "second course at the same educational stage"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "daps",
    "scheme": "Differently Abled Pension Scheme - Tamil Nadu",
    "level": "State / UT Government",
    "scope_state": "Tamil Nadu",
    "url": "https://www.myscheme.gov.in/schemes/daps",
    "model": "myscheme-verified-batch4",
    "group": "disability",
    "rules": {
      "min_age": 18,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": true,
      "min_disability_percent": 40,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": true,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "resident of Tamil Nadu with 40% or above certified disability",
        "not employed in government or government-affiliated organizations"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "dddps-assam",
    "scheme": "Deen Dayal Divyangjan Pension Scheme - Assam",
    "level": "State / UT Government",
    "scope_state": "Assam",
    "url": "https://www.myscheme.gov.in/schemes/dddps-assam",
    "model": "myscheme-verified-batch4",
    "group": "disability",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": true,
      "min_disability_percent": 40,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "resident of Assam with 40% or above Disability Certificate and own bank account"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "ddugku",
    "scheme": "Deen Dayal Upadhyay Grameen Kaushalya Yojana",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/ddugku",
    "model": "myscheme-verified-batch3",
    "group": "livelihood_loans",
    "rules": {
      "min_age": 15,
      "max_age": 35,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "rural youth from poor households (upper age limit 45 years for women, PwDs, PVTGs, and transgender persons)"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "des-sdspdpgc",
    "scheme": "Distance Education Scholarship For Disabled Students (Degree/PG) - Kerala",
    "level": "State / UT Government",
    "scope_state": "Kerala",
    "url": "https://www.myscheme.gov.in/schemes/des-sdspdpgc",
    "model": "myscheme-verified-batch4",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "student"
      ],
      "requires_disability": true,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "higher_education"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "permanent resident of Kerala pursuing Degree or PG course through open university, distance education, or private registration in Kerala"
      ],
      "exclusions": [
        "already receiving financial assistance under another Central/State scholarship"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "dls",
    "scheme": "Delhi Ladli Scheme",
    "level": "State / UT Government",
    "scope_state": "Delhi",
    "url": "https://www.myscheme.gov.in/schemes/dls",
    "model": "myscheme-verified-batch2",
    "group": "women_family",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 100000,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "girl child born in Delhi with family resident in NCT of Delhi for at least 3 years",
        "limited to two surviving girls per family; school-going girls must attend a recognized Delhi school"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "dpmsc",
    "scheme": "Devnarayan Pre-Matric Scholarship Scheme - Rajasthan",
    "level": "State / UT Government",
    "scope_state": "Rajasthan",
    "url": "https://www.myscheme.gov.in/schemes/dpmsc",
    "model": "myscheme-verified-batch4",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [
        "OBC"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "pre_matric",
        "school"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "native of Rajasthan belonging to notified special backward classes (Banjara, Gadia-Lohar, Gurjar, Raika, Gadariya)"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "dpswdwp",
    "scheme": "Delhi Pension Scheme To Women In Distress (Widow Pension)",
    "level": "State / UT Government",
    "scope_state": "Delhi",
    "url": "https://www.myscheme.gov.in/schemes/dpswdwp",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": 18,
      "max_age": null,
      "max_annual_income_inr": 100000,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "residence of a minimum of 5 years in Delhi",
        "annual income less than ₹ 1,00,000/-per annum",
        "single-operated Aadhar-linked account with any bank in the NCT of Delhi",
        "not receiving any pension/ financial assistance from Central Govt./ State Govt./MCD or NDMC and other Governmental/local bodies or any other source for this purpose"
      ],
      "exclusions": []
    },
    "group": "pension",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "dpwb",
    "scheme": "Disability Pension - West Bengal",
    "level": "State / UT Government",
    "scope_state": "West Bengal",
    "url": "https://www.myscheme.gov.in/schemes/dpwb",
    "model": "myscheme-verified-batch4",
    "group": "disability",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": true,
      "min_disability_percent": 40,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "resident of West Bengal with 40% or above disability certified unsuitable for physical work by Medical Officer"
      ],
      "exclusions": [
        "individuals engaged in begging as a profession"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "dpyup",
    "scheme": "Divyang Pension Yojana - Uttar Pradesh",
    "level": "State / UT Government",
    "scope_state": "Uttar Pradesh",
    "url": "https://www.myscheme.gov.in/schemes/dpyup",
    "model": "myscheme-verified-batch4",
    "group": "disability",
    "rules": {
      "min_age": 18,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": true,
      "min_disability_percent": 40,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "permanent resident of Uttar Pradesh aged 18+ with minimum 40% disability"
      ],
      "exclusions": [
        "already receiving old age, widow, or another social security pension"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "famdpwog",
    "scheme": "Financial Assistance For Marriage Of Daughters Of Poor Widows & Orphan Girls - Delhi",
    "level": "State / UT Government",
    "scope_state": "Delhi",
    "url": "https://www.myscheme.gov.in/schemes/famdpwog",
    "model": "myscheme-verified-batch4",
    "group": "women_family",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 100000,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "resident of Delhi for at least 5 years; assistance for marriage of up to two daughters of poor widows or orphan girls"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "gpmsup",
    "scheme": "General Pre Matric Scholarship-Uttar Pradesh",
    "level": "State / UT Government",
    "scope_state": "Uttar Pradesh",
    "url": "https://www.myscheme.gov.in/schemes/gpmsup",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": 12,
      "max_age": 20,
      "max_annual_income_inr": 250000,
      "genders": [],
      "social_categories": [
        "General"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "students cannot receive other scholarships alongside this one (with some exceptions)"
      ],
      "exclusions": [
        "beneficiary's parents' annual income is more than ₹250000/-",
        "beneficiary is a dependent of people in traditionally untouchable occupations",
        "beneficiary's age limit is 12 to 20 years old (as of July 1st)",
        "beneficiary is not a resident of Uttar Pradesh"
      ]
    },
    "group": "scholarship",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "hmneh",
    "scheme": "Horticulture Mission for North Eastern Hill Scheme - Meghalaya",
    "level": "State / UT Government",
    "scope_state": "Meghalaya",
    "url": "https://www.myscheme.gov.in/schemes/hmneh",
    "model": "myscheme-verified-batch4",
    "group": "farmer",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "farmer"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "permanent resident of Meghalaya engaged in agriculture with at least 200 sq.m. owned or leased land"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "igndps",
    "scheme": "Indira Gandhi National Disability Pension Scheme",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/igndps",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": 18,
      "max_age": 79,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": true,
      "min_disability_percent": 80,
      "requires_bpl": true,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "physically or mentally disabled person",
        "more than 80% disability",
        "dwarf"
      ],
      "exclusions": []
    },
    "group": "pension",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "ignoaps-sikkim",
    "scheme": "Indira Gandhi National Old Age Pension Scheme - Sikkim",
    "level": "State / UT Government",
    "scope_state": "Sikkim",
    "url": "https://www.myscheme.gov.in/schemes/ignoaps-sikkim",
    "model": "myscheme-verified-batch4",
    "group": "pension",
    "rules": {
      "min_age": 60,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": true,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "resident senior citizen of Sikkim aged 60+ belonging to BPL household"
      ],
      "exclusions": [
        "receiving pension from Central/State Government or local statutory body"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "ignoapstn",
    "scheme": "Indira Gandhi National Old Age Pension Scheme - Tamil Nadu",
    "level": "State / UT Government",
    "scope_state": "Tamil Nadu",
    "url": "https://www.myscheme.gov.in/schemes/ignoapstn",
    "model": "myscheme-verified-batch4",
    "group": "pension",
    "rules": {
      "min_age": 60,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": true,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "destitute senior citizen resident of Tamil Nadu living Below Poverty Line (BPL)"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "ignwps",
    "scheme": "Indira Gandhi National Widow Pension Scheme",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/ignwps",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": 40,
      "max_age": 79,
      "max_annual_income_inr": null,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": true,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [],
      "exclusions": [
        "remarriage",
        "above poverty line"
      ]
    },
    "group": "pension",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "iu-sss-ner",
    "scheme": "Ishan Uday Special Scholarship Scheme For North Eastern Region",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/iu-sss-ner",
    "model": "myscheme-verified-batch2",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 450000,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "higher_education"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "domicile of North Eastern Region (NER) states",
        "passed Class 12 and admitted to first year of a general, technical, or professional degree course"
      ],
      "exclusions": [
        "Open University courses or management quota admission",
        "already availing another undergraduate scholarship"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "jsy",
    "scheme": "Janani Suraksha Yojana - Mizoram",
    "level": "State / UT Government",
    "scope_state": "Mizoram",
    "url": "https://www.myscheme.gov.in/schemes/jsy",
    "model": "myscheme-verified-batch4",
    "group": "women_family",
    "rules": {
      "min_age": 19,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": true,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "pregnant woman aged 19+ from BPL household in Mizoram (up to two live births)"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "kcc",
    "scheme": "Kisan Credit Card",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/kcc",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "farmer",
        "tenant farmer",
        "share cropper",
        "self help group",
        "joint liability group"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [],
      "exclusions": []
    },
    "group": "farmer",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "kpy",
    "scheme": "Kisan Pension Yojana",
    "level": "State / UT Government",
    "scope_state": "Uttarakhand",
    "url": "https://www.myscheme.gov.in/schemes/kpy",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": 60,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "farmer"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "do farming on the same",
        "should not get pension benefits from any other sources"
      ],
      "exclusions": [
        "permanent resident of Uttarakhand"
      ]
    },
    "group": "pension",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "kvps",
    "scheme": "Kisan Vikas Patra Scheme",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/kvps",
    "model": "myscheme-verified-batch3",
    "group": "livelihood_loans",
    "rules": {
      "min_age": 10,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "resident Indian individual (or parent/guardian on behalf of a minor aged 10+) investing at least ₹1,000"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "lbs",
    "scheme": "Ladli Beti Scheme - Jammu and Kashmir",
    "level": "State / UT Government",
    "scope_state": "Jammu and Kashmir",
    "url": "https://www.myscheme.gov.in/schemes/lbs",
    "model": "myscheme-verified-batch4",
    "group": "women_family",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 75000,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "girl child born on or after 1 April 2015 to resident family of Jammu & Kashmir"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "lly",
    "scheme": "Ladli Laxmi Yojana - Madhya Pradesh",
    "level": "State / UT Government",
    "scope_state": "Madhya Pradesh",
    "url": "https://www.myscheme.gov.in/schemes/lly",
    "model": "myscheme-verified-batch4",
    "group": "women_family",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": true,
      "other_conditions": [
        "girl child born on or after 1 January 2006 to Madhya Pradesh native parents who are non-taxpayers",
        "registered at local Anganwadi centre; family planning adopted for 2 or fewer children"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "lssas",
    "scheme": "Ladli Social Security Allowance Scheme - Haryana",
    "level": "State / UT Government",
    "scope_state": "Haryana",
    "url": "https://www.myscheme.gov.in/schemes/lssas",
    "model": "myscheme-verified-batch4",
    "group": "women_family",
    "rules": {
      "min_age": 45,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "Haryana resident parent(s) aged 45+ having only girl child(ren) and meeting state income rules"
      ],
      "exclusions": [
        "income/sales tax assessees as specified in state rules"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "mcm-min",
    "scheme": "Merit Cum Means Based Scholarship For Students Belonging To The Minority Communities",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/mcm-min",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 250000,
      "genders": [],
      "social_categories": [
        "Minority"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "secured not less than 50% marks (or equivalent grade) in the previous final examination"
      ],
      "exclusions": [
        "violates school discipline",
        "any other terms and conditions of the scholarship",
        "any other scholarship out of all the available Scholarships of Central Government meant for SC/ST/OBC/minority",
        "obtained scholarship by false statement",
        "more than two students from a family",
        "any other scheme for this purpose"
      ]
    },
    "group": "scholarship",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "msssgc",
    "scheme": "CBSE Merit Scholarship Scheme For Single Girl Child",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/msssgc",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": null,
      "max_age": 25,
      "max_annual_income_inr": null,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "secured 60% or more marks in the CBSE Class 10th Examination",
        "studying Class 11th & 12th in School (affiliated with CBSE)",
        "tuition fee should not be more than ₹1,500/- per month during the academic year",
        "total enhancement in tuition fees in such a school shall not be more than 10% of the tuition fee charged",
        "Indian National",
        "continue her school studies in Classes 11th and 12th",
        "passed the CBSE Class 10th Examination in 2019"
      ],
      "exclusions": []
    },
    "group": "scholarship",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "mvspy",
    "scheme": "Mukhyamantri Vriddhjan Samman Pension Yojana",
    "level": "State / UT Government",
    "scope_state": "Rajasthan",
    "url": "https://www.myscheme.gov.in/schemes/mvspy",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": 55,
      "max_age": null,
      "max_annual_income_inr": 48000,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "people belonging to BPL/Antyodaya/Aastha Card holding families/Sahariya/Kathauri, Khairwa castes have been exempted from the income-related condition"
      ],
      "exclusions": []
    },
    "group": "pension",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "nmmss",
    "scheme": "National Means-Cum-Merit Scholarship Scheme",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/nmmss",
    "model": "myscheme-verified-batch2",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 350000,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "pre_matric",
        "school"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "regular student entering Class 9 in a government, government-aided, or local body school",
        "minimum 55% marks in Class 7/8 (50% for SC/ST) and qualifies State MAT/SAT test"
      ],
      "exclusions": [
        "students in Kendriya Vidyalayas, Jawahar Navodaya Vidyalayas, residential schools, or private schools"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "nps-tsep",
    "scheme": "National Pension Scheme For Traders And Self Employed Persons",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/nps-tsep",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": 18,
      "max_age": 40,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "self-employed shop owner",
        "retail owner",
        "vyapari"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": true,
      "other_conditions": [],
      "exclusions": [
        "Covered under any National Pension Scheme contributed by the Central Government",
        "member of EPFO/NPS/ESIC",
        "income taxpayer",
        "Enrolled under Pradhan Mantri Shram Yogi Maandhan Yojana",
        "Enrolled under Pradhan Mantri Kisan Maandhan Yojana"
      ]
    },
    "group": "pension",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "nsap-ignoaps",
    "scheme": "NSAP - Indira Gandhi National Old Age Pension Scheme",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/nsap-ignoaps",
    "model": "myscheme-verified-batch2",
    "group": "pension",
    "rules": {
      "min_age": 60,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": true,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "citizen of India living Below Poverty Line (BPL)"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "oap",
    "scheme": "Old Age Pension Scheme",
    "level": "State / UT Government",
    "scope_state": "Uttarakhand",
    "url": "https://www.myscheme.gov.in/schemes/oap",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": 60,
      "max_age": null,
      "max_annual_income_inr": 48000,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": true,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "son or son is more than 20 years of age",
        "beneficiary over 60 years of age but not belong to a BPL family"
      ],
      "exclusions": [
        "government employees"
      ]
    },
    "group": "pension",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "oapsp",
    "scheme": "Old Age Pension Scheme - Punjab",
    "level": "State / UT Government",
    "scope_state": "Punjab",
    "url": "https://www.myscheme.gov.in/schemes/oapsp",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": 58,
      "max_age": null,
      "max_annual_income_inr": 60000,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "Annual Income of Beneficiary should not be more than Rs. 60,000/- per year",
        "Beneficiary should own any of the below mentioned amount of land :-Maximum 2.5 Acre Nehri or Chahi Land, ORMaximum 5 Acre Barani Land, ORWaterlogged 5 Acre Land"
      ],
      "exclusions": []
    },
    "group": "pension",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "obcpms",
    "scheme": "OBC Pre Matric Scholarship-Uttar Pradesh",
    "level": "State / UT Government",
    "scope_state": "Uttar Pradesh",
    "url": "https://www.myscheme.gov.in/schemes/obcpms",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": 12,
      "max_age": 20,
      "max_annual_income_inr": 200000,
      "genders": [],
      "social_categories": [
        "OBC"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "Beneficiary's parents' annual income should not be more than ₹2,00,000/-",
        "All the children of the applicant's parents will be eligible",
        "Students cannot receive other scholarships alongside this one (with some exceptions)"
      ],
      "exclusions": [
        "untouchable occupations"
      ]
    },
    "group": "scholarship",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pkvy",
    "scheme": "Paramparagat Krishi Vikas Yojana",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pkvy",
    "model": "myscheme-verified-batch3",
    "group": "farmer",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "farmer"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": 2.0,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "farmer or farming group adopting cluster-based organic farming (maximum 2 hectares landholding)"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pm-kisan",
    "scheme": "Pradhan Mantri Kisan Samman Nidhi",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pm-kisan",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "farmer"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": true,
      "excludes_income_tax_payer": true,
      "other_conditions": [],
      "exclusions": [
        "All Institutional Land holders",
        "Former and present holders of constitutional posts",
        "Former and present Ministers/ State Ministers and former/present Members of LokSabha/ RajyaSabha/ State Legislative Assemblies/ State Legislative Councils, former and present Mayors of Municipal Corporations, former and present Chairpersons of District Panchayats",
        "All serving or retired officers and employees of Central/ State Government Ministries /Offices/Departments and its field units Central or State PSEs and Attached offices /Autonomous Institutions under Government as well as regular employees of the Local Bodies (Excluding Multi Tasking Staff /Class IV/Group D employees)",
        "All superannuated/retired pensioners whose monthly pension is Rs.10,000/- or more (Excluding Multi Tasking Staff / Class IV/Group D employees)",
        "All Persons who paid Income Tax in last assessment year",
        "Professionals like Doctors, Engineers, Lawyers, Chartered Accountants, and Architects registered with Professional bodies and carrying out profession by undertaking practices."
      ]
    },
    "group": "farmer",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pm-kusum",
    "scheme": "Pradhan Mantri Kisan Urja Suraksha Evam Utthan Mahabhiyan (PM-KUSUM)",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pm-kusum",
    "model": "myscheme-verified-batch3",
    "group": "farmer",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "farmer"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "individual farmer, group of farmers, FPO, or cooperative installing solar agricultural pumps or solar plants"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pm-svanidhi",
    "scheme": "PM Street Vendor's AtmaNirbhar Nidhi (PM SVANidhi)",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pm-svanidhi",
    "model": "myscheme-verified-batch3",
    "group": "livelihood_loans",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "self-employed shop owner",
        "worker"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "urban street vendor possessing Certificate of Vending / Identity Card or Letter of Recommendation from ULB"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pm-yasasvipmsobcebcdnts",
    "scheme": "PM-YASASVI: Post-Matric Scholarship for OBC, EBC and DNT Students",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pm-yasasvipmsobcebcdnts",
    "model": "myscheme-verified-batch2",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 250000,
      "genders": [],
      "social_categories": [
        "OBC"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "post_matric",
        "higher_education"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "belongs to notified OBC, EBC, or DNT community of the domicile State/UT",
        "studying a recognized post-matric or post-secondary course"
      ],
      "exclusions": [
        "studying a second course at the same educational stage (e.g., B.Sc. after B.A.)"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pm-yasasvitcceobcebcdnts",
    "scheme": "PM-YASASVI: Top Class College Education for OBC, EBC and DNT Students",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pm-yasasvitcceobcebcdnts",
    "model": "myscheme-verified-batch3",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 250000,
      "genders": [],
      "social_categories": [
        "OBC"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "higher_education"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "OBC, EBC, or DNT student pursuing full-time studies beyond Class 12 in a notified top-class institution"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pmay-u",
    "scheme": "Pradhan Mantri Awas Yojana - Urban",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pmay-u",
    "model": "myscheme-verified-batch3",
    "group": "housing",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 1800000,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "urban household under EWS (up to ₹3L), LIG (₹3L–₹6L), MIG-1 (₹6L–₹12L), or MIG-2 (₹12L–₹18L)",
        "family does not own a pucca house anywhere in India"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pmfby",
    "scheme": "Pradhan Mantri Fasal Bima Yojna",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pmfby",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "farmer"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "have a valid and authenticated land ownership certificate or a valid land tenancy agreement",
        "have applied for insurance coverage within the prescribed time frame",
        "have not received any compensation for the same crop loss from any other source",
        "have a valid bank account and provide details of their bank account, along with a valid identity proof, at the time of enrollment",
        "are growing notified crops in a notified area during the season",
        "have an insurable interest in the crop"
      ],
      "exclusions": [
        "War & kindred perils",
        "nuclear risks",
        "riots",
        "malicious damage",
        "theft",
        "act of enmity",
        "grazed and/or destroyed by domestic and/or wild animals",
        "Post-Harvest losses",
        "harvested crop bundled and heaped at a place before threshing",
        "other preventable risks"
      ]
    },
    "group": "farmer",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pmjjby",
    "scheme": "Pradhan Mantri Jeevan Jyoti Bima Yojana",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pmjjby",
    "model": "myscheme-verified-batch2",
    "group": "pension",
    "rules": {
      "min_age": 18,
      "max_age": 50,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "holds an individual bank or post office savings account with auto-debit consent"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pmksypdmc",
    "scheme": "Pradhan Mantri Krishi Sinchayee Yojana: Per Drop More Crop",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pmksypdmc",
    "model": "myscheme-verified-batch3",
    "group": "farmer",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "farmer"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": 5.0,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "farmer adopting BIS-marked micro-irrigation systems (drip/sprinkler); subsidy capped at 5 hectares"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pmmvy",
    "scheme": "Pradhan Mantri Matru Vandana Yojana",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pmmvy",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": 19,
      "max_age": null,
      "max_annual_income_inr": 800000,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [
        "employed"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": true,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "first live birth",
        "second girl child",
        "second pregnancy",
        "partial disability",
        "full disability",
        "beneficiary under PMJAY",
        "beneficiary under Kisan Samman Nidhi",
        "beneficiary under MGNREGA",
        "beneficiary under NFSA",
        "beneficiary under Ayushman Bharat",
        "beneficiary under Pradhan Mantri Jan Aarogya Yojana",
        "beneficiary under PMMVY 2.0"
      ],
      "exclusions": [
        "beneficiary's husband's Aadhaar is not mandatory",
        "beneficiary in regular employment with the Central Government or State Government or Public Sector Undertaking or those who are in receipt of similar benefits under any law for the time being in force"
      ]
    },
    "group": "women_family",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pmmy",
    "scheme": "Pradhan Mantri Mudra Yojana",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pmmy",
    "model": "myscheme-verified-batch3",
    "group": "livelihood_loans",
    "rules": {
      "min_age": 18,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "non-corporate, non-farm small or micro enterprise borrower with satisfactory credit track record"
      ],
      "exclusions": [
        "defaulter to any bank or financial institution"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pmsby",
    "scheme": "Pradhan Mantri Suraksha Bima Yojana",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pmsby",
    "model": "myscheme-verified-batch2",
    "group": "pension",
    "rules": {
      "min_age": 18,
      "max_age": 70,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "holds an individual bank account and gives consent for auto-debit enrollment"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pmsfss",
    "scheme": "Post-Matric Scholarship for SC students",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pmsfss",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 250000,
      "genders": [],
      "social_categories": [
        "SC"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "passed Matriculation, Higher Secondary, or a higher examination of a recognized university or Board of Secondary Education",
        "parents' or guardians' income does not exceed ₹ 2,50,000/- per annum",
        "studying in the same stage of education in a different subject after passing one stage of education is not eligible",
        "studying through correspondence or online courses is eligible",
        "all children of any parent or guardian are entitled to receive benefits of the scheme",
        "a scholarship holder under this scheme will not hold any other scholarship or stipend"
      ],
      "exclusions": [
        "government employees"
      ]
    },
    "group": "scholarship",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pmuy",
    "scheme": "Pradhan Mantri Ujjwala Yojana",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pmuy",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": 18,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [
        "male"
      ],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "not falling in the above 2 categories",
        "submit 14-point declaration"
      ],
      "exclusions": [
        "male member"
      ]
    },
    "group": "women_family",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pmv",
    "scheme": "PM Vishwakarma",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pmv",
    "model": "myscheme-verified-batch3",
    "group": "livelihood_loans",
    "rules": {
      "min_age": 18,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "worker",
        "self-employed shop owner"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": true,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "artisan or craftsperson working with hands and tools in one of the 18 traditional trades on self-employment basis"
      ],
      "exclusions": [
        "person in government service and their family members"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pmyasasvipmsobcebcdnts",
    "scheme": "PM-YASASVI: Pre-Matric Scholarship for OBC, EBC and DNT Students",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pmyasasvipmsobcebcdnts",
    "model": "myscheme-verified-batch3",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 250000,
      "genders": [],
      "social_categories": [
        "OBC"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "pre_matric",
        "school"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "OBC, EBC, or DNT student studying full-time in Class 9 or Class 10 in a government school"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "post-dis",
    "scheme": "Post Matric Scholarship Students With Disabilities",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/post-dis",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 250000,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "student"
      ],
      "requires_disability": true,
      "min_disability_percent": 40,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "disabled percentage of 40% or above",
        "total annual income of parents/guardians not exceeding ₹ 2.50 Lakh per Annum",
        "not availing any other scholarship by the govt",
        "not the third sibling of the family who has been given this scholarship"
      ],
      "exclusions": [
        "more than two students from a family",
        "second child is a twin",
        "cannot hold any other scholarship or stipend",
        "furnishes false information / document",
        "has to repeat a class"
      ]
    },
    "group": "scholarship",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pre-sc",
    "scheme": "Centrally-Sponsored Scheme Of Pre-Matric Scholarship For Scheduled Caste Students Studying In Classes 9th & 10th",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pre-sc",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": null,
      "max_age": 25,
      "max_annual_income_inr": 250000,
      "genders": [],
      "social_categories": [
        "SC"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [],
      "exclusions": [
        "repeating a class",
        "false statements"
      ]
    },
    "group": "scholarship",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "pre-st",
    "scheme": "Pre Matric Scholarship For Scheduled Tribe Students",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/pre-st",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": null,
      "max_age": 25,
      "max_annual_income_inr": 250000,
      "genders": [],
      "social_categories": [
        "ST"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "not availing of any other scholarship by the govt."
      ],
      "exclusions": []
    },
    "group": "scholarship",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "presm",
    "scheme": "Pre Matric Scholarship For Minorities",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/presm",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": null,
      "max_age": 25,
      "max_annual_income_inr": 100000,
      "genders": [],
      "social_categories": [
        "Minority"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "secured not less than 50% marks in the previous final examination",
        "not availing any other scholarship by the govt",
        "not the third sibling in his/her family who has been given this scholarship"
      ],
      "exclusions": [
        "violating school discipline",
        "availing any other scholarship out of all the available Scholarships of Central Government meant for SC/ST/OBC/minority",
        "obtaining benefits under this scheme",
        "obtaining benefits under any other scheme for this purpose",
        "obtaining a scholarship by false statement"
      ]
    },
    "group": "scholarship",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "psgs-deg",
    "scheme": "Pragati Scholarship Scheme For Girl Students (Technical Degree)",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/psgs-deg",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 800000,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "pursuing either the First year of the degree course OR the Second year of the Degree course through lateral entry",
        "family income not more than ₹ 8,00,000/- per annum",
        "eligible girls from 13 Union Territories and North Eastern States",
        "maximum of two girl children in a family"
      ],
      "exclusions": [
        "failed/drops out in a subsequent year",
        "in receipt of financial assistance from any other source",
        "gap period between qualifying examination and admission session more than two years"
      ]
    },
    "group": "scholarship",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "rgkny",
    "scheme": "Rajiv Gandhi Kisan Nyay Yojana",
    "level": "State / UT Government",
    "scope_state": "Chhattisgarh",
    "url": "https://www.myscheme.gov.in/schemes/rgkny",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": 18,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "marginal_farmer",
        "small_farmer",
        "large_farmer"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [],
      "exclusions": []
    },
    "group": "farmer",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "sak-deg",
    "scheme": "AICTE - Saksham Scholarship Scheme For Specially-Abled Student (Degree)",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/sak-deg",
    "model": "myscheme-verified-batch2",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 800000,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "student"
      ],
      "requires_disability": true,
      "min_disability_percent": 40,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "higher_education"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "admitted to 1st year (or 2nd year lateral entry) of degree course in an AICTE-approved institution",
        "certified disability of at least 40%"
      ],
      "exclusions": [
        "gap period of more than two years after qualifying exam",
        "failing or dropping out in a subsequent year"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "sak-dip",
    "scheme": "AICTE - Saksham Scholarship Scheme For Specially-Abled Student (Diploma)",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/sak-dip",
    "model": "myscheme-verified-batch3",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 800000,
      "genders": [],
      "social_categories": [],
      "occupations": [
        "student"
      ],
      "requires_disability": true,
      "min_disability_percent": 40,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "post_matric",
        "higher_education"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "admitted to 1st year (or 2nd year lateral entry) of diploma course in an AICTE-approved institution",
        "certified disability of at least 40%"
      ],
      "exclusions": [
        "gap of more than two years after qualifying exam",
        "failing or dropping out"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "ssy",
    "scheme": "Sukanya Samriddhi Yojana",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/ssy",
    "model": "qwen2.5:3b",
    "rules": {
      "min_age": 0,
      "max_age": 10,
      "max_annual_income_inr": null,
      "genders": [
        "female"
      ],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "account holder shall have a single account under this Scheme",
        "An account under this Scheme may be opened for a maximum of two girl children in one family",
        "more than two accounts may be opened in a family if such children are born in the first or in the second order of birth or in both",
        "the above proviso shall not apply to the girl child of the second order of birth if the first order of birth in the family results in two or more surviving girl children"
      ],
      "exclusions": []
    },
    "group": "women_family",
    "verification_tier": "benchmarked"
  },
  {
    "slug": "sui",
    "scheme": "Stand-Up India",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/sui",
    "model": "myscheme-verified-batch3",
    "group": "livelihood_loans",
    "rules": {
      "min_age": 18,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [],
      "occupations": [],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": null,
      "education_stages": [],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "setting up a greenfield enterprise; applicant must be a woman entrepreneur OR a male SC/ST entrepreneur"
      ],
      "exclusions": [
        "defaulter to any bank or financial institution"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "tce-sc",
    "scheme": "Top Class Education For Scheduled Caste Students",
    "level": "Central Government",
    "scope_state": null,
    "url": "https://www.myscheme.gov.in/schemes/tce-sc",
    "model": "myscheme-verified-batch3",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": 800000,
      "genders": [],
      "social_categories": [
        "SC"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "higher_education"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "Scheduled Caste student pursuing full-time studies beyond Class 12 in a notified top-class institution"
      ],
      "exclusions": [
        "more than 2 siblings in the same family"
      ]
    },
    "verification_tier": "benchmarked"
  },
  {
    "slug": "tmtsbg-pme",
    "scheme": "The Meghalaya Tribal Students' Book Grant (Post-Matric Education)",
    "level": "State / UT Government",
    "scope_state": "Meghalaya",
    "url": "https://www.myscheme.gov.in/schemes/tmtsbg-pme",
    "model": "myscheme-verified-batch4",
    "group": "scholarship",
    "rules": {
      "min_age": null,
      "max_age": null,
      "max_annual_income_inr": null,
      "genders": [],
      "social_categories": [
        "ST"
      ],
      "occupations": [
        "student"
      ],
      "requires_disability": null,
      "min_disability_percent": null,
      "requires_bpl": null,
      "requires_student": true,
      "education_stages": [
        "post_matric",
        "higher_education"
      ],
      "marital_statuses": [],
      "max_land_hectares": null,
      "excluded_genders": [],
      "excludes_govt_employee": null,
      "excludes_income_tax_payer": null,
      "other_conditions": [
        "permanent resident of Meghalaya belonging to Khasi-Jaintia, Garo, or notified tribal community",
        "scored at least 60% aggregate marks in the preceding board/university examination"
      ],
      "exclusions": []
    },
    "verification_tier": "benchmarked"
  }
];
