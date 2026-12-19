/* Content lists. Add an entry here and the pages rebuild themselves. */
window.DATA = {

  projects: [
    {
      area: "Liver cancer", visual: "liver", status: "Thesis project", when: "2023 – present",
      title: "Akt1 and Akt2 in liver fibrosis and hepatocellular carcinoma",
      text: "Akt is a kinase that cells rely on for survival, growth and metabolism, and the PI3K/Akt pathway is overactive in many cancers, including hepatocellular carcinoma. What happens across the body when a single Akt isoform is blocked is still poorly understood. I delete Akt1 or Akt2 specifically in the liver, in a mouse model of fibrosis driven by metabolic dysfunction-associated steatohepatitis (MASH), and follow how each deletion changes fibrosis, tumour progression and metabolism. The aim is to identify therapeutic targets for liver cancer.",
      tags: ["Mouse model of MASH fibrosis", "Liver-specific Akt1 and Akt2 deletion", "Tumour metabolism"]
    },
    {
      area: "Prostate cancer", visual: "resist", status: "Ongoing", when: "2023 – present",
      title: "FOXM1 and resistance to Akt inhibition in prostate cancer",
      text: "Akt inhibitors are being developed for cancers in which Akt is overactive, prostate cancer among them, but tumours learn to resist them. FOXM1, a transcription factor downstream of PI3K/Akt signalling, is repeatedly linked to resistance to chemotherapy and targeted therapy. I study how FOXM1 drives resistance to Akt inhibition and which of its target genes are responsible.",
      tags: ["Drug resistance", "FOXM1", "Akt inhibitors"]
    },
    {
      area: "Ovarian cancer", visual: "axis", status: "Completed", when: "2022 – 2023",
      title: "The SRC–YAP axis in ovarian cancer drug resistance",
      text: "YAP helps ovarian tumours survive treatment. This project asked whether SRC compensates when YAP is suppressed, and whether targeting both together, with the SRC inhibitor dasatinib and the YAP inhibitor verteporfin, could overcome drug resistance. Presented as a poster at Cancer Research Day 2023.",
      tags: ["SRC", "YAP", "Combination therapy"]
    },
    {
      area: "Bioinformatics", visual: "variants", status: "Master's research", when: "2018 – 2020",
      title: "Predicting functionally significant variants in PTEN",
      text: "I used a panel of prediction tools (SIFT, PolyPhen-2, PROVEAN, PANTHER, MUpro, I-Mutant, PhD-SNP and SNPs&GO) to identify which single-nucleotide polymorphisms in the tumour suppressor PTEN are likely to be damaging, producing a filtered set of uncharacterised variants and their likely links to disease.",
      tags: ["PTEN", "SNP prediction"]
    },
    {
      area: "Nanobiotechnology", visual: "enzyme", status: "Undergraduate research", when: "2014 – 2018",
      title: "Biodiesel from lipase immobilised on nanoparticles",
      text: "I immobilised lipase on cerium oxide, iron oxide and silica nanoparticles and used it as a reusable biocatalyst for biodiesel production. Yield reached 80 percent, the particles could be recovered and reused with only a small drop in yield, and cerium oxide proved the best support.",
      tags: ["Enzyme immobilisation", "Nanoparticles", "Biocatalysis"]
    }
  ],

  publications: [
    {
      type: "abstract", year: 2025,
      authors: "Ghazi M, El Razek AA, Hay N.",
      title: "Investigating the role of Akt isoforms in hepatocellular carcinoma and liver fibrosis",
      venue: "Cancer Research 85 (8_Supplement_1): 4159",
      note: "Abstract", url: ""
    },
    {
      type: "article", year: 2024,
      authors: "Rukhma, Ghazi M, Mujahid A, Mukhtar H, Sarwar A, Ullah N, Aziz T, Alharbi M, Alasmari A, Albekairi T.",
      title: "Fabrication of polydopamine-functionalized nanobioconjugates for improved stability and catalytic efficiency towards industrial application",
      venue: "Biomass Conversion and Biorefinery 14: 15129–15142",
      url: "https://doi.org/10.1007/s13399-023-05114-8"
    },
    {
      type: "article", year: 2017,
      authors: "Ali S, Ghazi M, Zahra SMR.",
      title: "The clinical features and treatment methodologies of gout",
      venue: "European Journal of Pharmaceutical and Medical Research 4 (6): 202–211",
      note: "Review", url: ""
    }
  ],

  posters: [
    { when: "2025", what: "Role of AKT isoforms in MASH-induced fibrosis and hepatocellular carcinoma", where: "AACR Annual Meeting, Chicago" },
    { when: "2023", what: "SRC–YAP axis and its role in ovarian cancer drug resistance", where: "Cancer Research Day, School of Medicine, University of Missouri, Columbia" }
  ],

  /* Unpublished work: aims and status only. No data or figures.
     stage: 1 Question, 2 Experiments, 3 Analysis, 4 Manuscript */
  inProgress: [
    {
      title: "Akt1 and Akt2 in MASH-driven fibrosis and hepatocellular carcinoma", status: "Thesis project",
      stage: 3, visual: "liver",
      model: "Mouse model of MASH-induced liver fibrosis, with liver-specific deletion of Akt1 or Akt2",
      measures: ["Extent of fibrosis", "Tumour burden and HCC progression", "Metabolic changes in the liver"]
    },
    {
      title: "FOXM1 and resistance to Akt inhibition in prostate cancer", status: "Ongoing",
      stage: 2, visual: "resist",
      model: "Prostate cancer treated with Akt inhibitors",
      measures: ["How FOXM1 drives resistance", "Its downstream transcriptional targets", "Value as a diagnostic or therapeutic target"]
    }
  ],

  /* Invited talks: none are on the CV yet. Replace these placeholders. */
  talks: [
    { when: "[Year]", what: "[Title of invited talk]", where: "[Host institution or meeting, city]", draft: true },
    { when: "[Year]", what: "[Title of invited talk]", where: "[Host institution or meeting, city]", draft: true }
  ],

  chapters: [
    { id: "lahore", place: "Lahore", years: "2014 – 2018", text: "Where it started: a biotechnology degree, three summer internships and a first publication." },
    { id: "islamabad", place: "Islamabad", years: "2018 – 2022", text: "A master's degree in industrial biotechnology, then a year in industry with Nestlé Nutrition." },
    { id: "usa", place: "United States", years: "2022 – present", text: "A Fulbright scholarship, a move across the world, and a doctoral career in cancer biology." }
  ],

  /* kind: degree, lab, work, award, talk */
  timeline: [
    { chapter: "lahore", kind: "degree", when: "2014 – 2018", what: "BS (Hons) in Biotechnology, with distinction", where: "Institute of Industrial Biotechnology, Government College University. Second position overall." },
    { chapter: "lahore", kind: "lab", when: "Summer 2016", what: "Intern, pathology laboratories", where: "Sir Ganga Ram Hospital" },
    { chapter: "lahore", kind: "lab", when: "Summer 2017", what: "Intern, basic science laboratories", where: "Shaukat Khanum Memorial Cancer Hospital and Research Centre. My first cancer research laboratory." },
    { chapter: "lahore", kind: "award", when: "2017", what: "First publication, and runner-up at the All Pakistan Health Awareness Competition", where: "Innovation Summit, Ghulam Ishaq Khan Institute" },
    { chapter: "lahore", kind: "lab", when: "Summer 2018", what: "Intern", where: "Pakistan Biotechnology Information Center" },
    { chapter: "islamabad", kind: "degree", when: "2018 – 2020", what: "MS in Industrial Biotechnology", where: "Atta-ur-Rahman School of Applied Biosciences, NUST" },
    { chapter: "islamabad", kind: "work", when: "2021 – 2022", what: "Medical Delegate, Nestlé Nutrition", where: "Nestlé Pakistan" },
    { chapter: "usa", kind: "award", when: "2022", what: "Awarded a five-year Fulbright scholarship", where: "Pre-academic program at Michigan State University, East Lansing", mark: true },
    { chapter: "usa", kind: "lab", when: "2022 – 2023", what: "First year of the PhD, in Bioengineering", where: "Kannan Cancer Nanobiology Lab, University of Missouri, Columbia" },
    { chapter: "usa", kind: "degree", when: "2023 – present", what: "PhD in Biomedical Sciences; joined the Hay Lab", where: "University of Illinois Chicago, College of Medicine", mark: true },
    { chapter: "usa", kind: "talk", when: "2025", what: "Presented thesis work at the AACR Annual Meeting", where: "Chicago" },
    { chapter: "usa", kind: "degree", when: "August 2027", what: "PhD defense, expected", where: "University of Illinois Chicago" }
  ],

  education: [
    { when: "2023 – 2027 (expected)", what: "PhD, Biomedical Sciences", where: "University of Illinois Chicago, College of Medicine", detail: "Concentration in Biochemistry and Molecular Genetics. Advisor: Nissim Hay. GPA 4.0/4.0." },
    { when: "2022 – 2023", what: "First year of PhD, Bioengineering", where: "University of Missouri, Columbia", detail: "Department of Biomedical, Biological and Chemical Engineering. Transferred to UIC." },
    { when: "2022", what: "Fulbright pre-academic program", where: "English Language Center, Michigan State University" },
    { when: "2018 – 2020", what: "MS, Industrial Biotechnology", where: "Atta-ur-Rahman School of Applied Biosciences, NUST, Islamabad" },
    { when: "2014 – 2018", what: "BS (Hons), Biotechnology, with distinction", where: "Institute of Industrial Biotechnology, GCU Lahore", detail: "Second position overall." }
  ],

  employment: [
    { when: "2023 – present", what: "Graduate Research Assistant", where: "Hay Lab, Molecular Biology Research Building, University of Illinois Chicago" },
    { when: "2022 – 2023", what: "Doctoral Researcher", where: "Kannan Cancer Nanobiology Lab, University of Missouri, Columbia" },
    { when: "2021 – 2022", what: "Medical Delegate, Nestlé Nutrition", where: "Nestlé Pakistan, Islamabad" }
  ],

  internships: [
    { when: "2018", what: "Pakistan Biotechnology Information Center (PABIC)", where: "Lahore" },
    { when: "2017", what: "Basic science laboratories, Shaukat Khanum Memorial Cancer Hospital and Research Centre", where: "Lahore" },
    { when: "2016", what: "Pathology laboratories, Sir Ganga Ram Hospital", where: "Lahore" }
  ],

  awards: [
    { when: "2022", what: "Fulbright Scholar", where: "Five-year, fully funded Fulbright scholarship for the PhD" },
    { when: "2018", what: "Distinction in BS (Hons)", where: "Second position overall, Institute of Industrial Biotechnology, GCU Lahore" },
    { when: "2017", what: "Runner-up, All Pakistan Health Awareness Competition", where: "Innovation Summit 2017, Ghulam Ishaq Khan Institute of Engineering Sciences and Technology" }
  ],

  memberships: [
    "American Association for Cancer Research (AACR), Associate Member",
    "Women In Bio, Active Member",
    "University of Illinois Cancer Center"
  ],

  skills: [
    { group: "Molecular biology", icon: "dna", items: ["PCR", "Cloning", "DNA, RNA and protein extraction", "Agarose gel electrophoresis", "Western blot", "Jess automated western"] },
    { group: "Cell culture", icon: "cell", items: ["Mammalian cell culture", "Primary cell line establishment", "Viability and cytotoxicity assays", "siRNA and drug treatment", "MTT assay", "Cryopreservation"] },
    { group: "In vivo and histology", icon: "microscope", items: ["Mouse handling and husbandry", "IP injection and tumour monitoring", "Dissection and tissue harvest", "Slide preparation", "H&E and IHC staining", "IVIS in vivo imaging"] },
    { group: "Instruments", icon: "gauge", items: ["Flow cytometry", "Seahorse", "Celigo", "Transmission electron microscopy", "Zetasizer", "UV-Vis", "NanoDrop"] },
    { group: "Nanoparticles", icon: "nano", items: ["Gelatin nanoparticles", "Gelatin-G0C14 nanoparticles", "Gold nanoparticles"] },
    { group: "Data analysis", icon: "chart", items: ["RNA-seq analysis in R", "Heatmaps and pathway analysis", "GraphPad", "ImageJ"] }
  ],

  languages: ["Urdu (fluent)", "English (fluent)"]
};
