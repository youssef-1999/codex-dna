// All content transcribed from the CODEX "What is DNA Testing?" brochure.

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'how', label: 'How it works' },
  { id: 'tests', label: 'Tests' },
  { id: 'results', label: 'Results' },
  { id: 'order', label: 'Order' },
  { id: 'contact', label: 'Contact' },
]

export const about =
  'DNA testing is a scientific method used to analyze your genetic code — the set of instructions that makes you who you are. Your DNA contains the information that determines everything from your eye color to your risk of developing certain diseases.'

export const howSteps = [
  { title: 'DNA Collection', text: 'Collected simply via a cheek swab.' },
  { title: 'Amplification & Preparation', text: 'DNA is amplified and fragmented.' },
  {
    title: 'Microarray Hybridization',
    text: 'DNA binds to a silicon chip with specific probes. The chip used by Codex is the Illumina Global Screening Array (GSA), containing 650,000 markers in addition to 100,000 positions of interest previously selected as additional information for our analysis.',
  },
  { title: 'Signal Detection', text: 'Fluorescent markers detect matches.' },
  {
    title: 'Bioinformatics Analysis',
    text: 'A computer analyzes over 750,000 of your genetic data points to deliver a full report.',
  },
]

export const stats = [
  { value: 650000, suffix: '', label: 'Markers on the Illumina GSA chip' },
  { value: 100000, suffix: '', label: 'Additional positions of interest' },
  { value: 750000, suffix: '+', label: 'Genetic data points analyzed' },
  { value: 6, suffix: '', label: 'Test sectors in one kit' },
]

export const sampleCollection = [
  { title: 'At-home kit', text: 'Easy at-home collection kits provided.' },
  { title: 'Secure transport', text: 'Samples securely transported from Egypt to the UK lab.' },
  { title: '4–6 weeks', text: 'Approximate turnaround time for your results.' },
  {
    title: 'Digital reports',
    text: 'Clear, detailed reports delivered digitally to patients or healthcare providers.',
  },
]

const susceptibility = [
  'Abdominal aortic aneurysm', 'Abdominal hernia', 'Actinic keratosis', "Addison's disease",
  'Adolescent idiopathic scoliosis', 'Age-related hearing impairment', 'Age-related macular degeneration',
  'Allergic rhinitis', "Alzheimer's disease", 'Amyotrophic lateral sclerosis', 'Angina pectoris', 'Anxiety',
  'Arterial hypertension', 'Asthma', 'Atopic dermatitis', 'Atrial fibrillation', "Barrett's esophagus",
  'Basal cell carcinoma', 'Benign prostatic hyperplasia', 'Bipolar disorder', 'Carpal tunnel syndrome',
  'Cataracts', 'Chronic kidney disease', 'Chronic lymphocytic leukemia', 'Chronic obstructive pulmonary disease',
  'Colon polyp', 'Colorectal cancer', 'Coronary heart disease', "Crohn's disease", 'Cutaneous malignant melanoma',
  'Deep vein thrombosis', 'Depression', 'Diabetes mellitus type 1', 'Diabetes mellitus type 2',
  'Diaphragmatic hernia', 'Diverticulosis / Diverticulitis', "Dupuytren's disease", 'Endometrial cancer',
  'Endometriosis', 'Fasciitis', 'Gallstones', 'Gastroesophageal reflux disease', 'General osteoarthritis',
  'Glioblastoma', 'Glioma', 'Gout', "Graves' disease", 'Haemorrhoidal disease', 'Hallux valgus',
  "Hashimoto's thyroiditis", 'Headaches', 'Heart failure', 'Hypercholesterolemia', 'Hyperlipidemia',
  'Hypothyroidism', 'Idiopathic pulmonary fibrosis', 'Inguinal hernia', 'Intracranial aneurysm',
  'Intrahepatic cholestasis of pregnancy', 'Ischemic stroke', 'Juvenile idiopathic arthritis', 'Keratoconus',
  'Lung cancer', 'Macular telangiectasia type 2', 'Migraines', 'Monoclonal gammopathy of uncertain significance',
  'Multiple myeloma', 'Multiple sclerosis', 'Myeloproliferative neoplasms', 'Myocardial infarction', 'Narcolepsy',
  'Nasal polyps', 'Neuroblastoma', 'Non-alcoholic fatty liver disease', 'Non-celiac intestinal malabsorption',
  'Non-medullary thyroid cancer', 'Non-syndromic cleft lip', 'Non-toxic multinodular goiter', 'Open angle glaucoma',
  'Oral cavity and oropharyngeal cancer', 'Osteoarthritis of the hip', 'Osteoarthritis of the knee', 'Osteoporosis',
  'Pancreatic cancer', "Parkinson's disease", 'Peripheral arterial disease', 'Polycystic ovary syndrome',
  'Primary biliary cirrhosis', 'Prostate cancer', 'Psoriasis', 'Pulmonary embolism', 'Restless legs syndrome',
  'Rheumatoid arthritis', 'Sarcoidosis', 'Schizophrenia', 'Sensorineural hearing loss', 'Spinal canal stenosis',
  'Squamous cell carcinoma of the skin', 'Systemic lupus erythematosus', 'Systemic sclerosis',
  'Testicular germ cell cancer', 'Ulcerative colitis', 'Urolithiasis', 'Uterine leiomyoma', 'Uterine prolapse',
  'Varicose veins', 'Vitiligo',
]

const pharmacogenomic = [
  'Abacavir (Adverse effects)', 'Acenocoumarol', 'Fenprocoumon (Adverse effects)', 'Amifampridine (Dosage)',
  'Aminoglycoside antibiotics (Adverse effects)', 'Amitriptyline (Dosage)', 'Aripiprazole (Dosage)',
  'Atazanavir (Adverse effects)', 'Atomoxetine (Dosage)', 'Atorvastatin (Dosage)', 'Brexpiprazole (Dosage)',
  'Brivaracetam (Dosage)', 'Carbamazepine (Dosage)', 'Celecoxib (Dosage)', 'Citalopram (Dosage)',
  'Clobazam (Adverse Reactions)', 'Clomipramine (Dosage)', 'Clopidogrel (Dosage)', 'Codeine (Dosage)',
  'Desipramine (Dosage)', 'Diazepam (Adverse Reactions)', 'Docetaxel (Adverse effects)', 'Doxepin (Dosage)',
  'Efavirenz (Adverse effects)', 'Escitalopram (Dosage)', 'Fentanyl (Efficacy)', 'Flecainide (Dosage)',
  'Floxacillin (Adverse effects)', 'Fluorouracil, Capecitabine (Dosage)', 'Fluvastatin (Dosage)',
  'Fluvoxamine (Dosage)', 'Furosemide, Torasemide (Efficacy)', 'G6PD Deficiency and Adverse Drug Reactions',
  'Gabapentin (Efficacy)', 'General anesthetics (Adverse effects)',
  'Gonadotrophins and Ovulation Stimulants (Efficacy)', 'Haloperidol (Dosage)',
  'Hormonal contraceptives (Adverse effects)', 'Hydrochlorothiazide (Efficacy)', 'Ibuprofen (Dosage)',
  'Iloperidone (Dosage)', 'Imipramine (Dosage)', 'Inhalation anesthetics and succinylcholine (Adverse Reactions)',
  'Irinotecan (Adverse effects)', 'Isoniazid (Adverse effects)', 'Ivacaftor (Efficacy)',
  'Lansoprazole, Dexlansoprazole (Dosage)', 'Lovastatin (Dosage)', 'Lumacaftor + Ivacaftor (Efficacy)',
  'Methotrexate (Adverse Reactions)', 'Methotrexate in chemotherapy (Adverse effects)',
  'Methotrexate in rheumatoid arthritis (Efficacy)', 'Metoprolol (Dosage)', 'Mirtazapine (Adverse Reactions)',
  'Nortriptyline (Dosage)', 'Olanzapine (Adverse effects)', 'Olanzapine (Efficacy)', 'Olaparib (Efficacy)',
  'Omeprazole (Dosage)', 'Pantoprazole (Dosage)', 'Paroxetin (Dosage)',
  'Peginterferons alfa-2a -2b and ribavirin (Efficacy)', 'Phenytoin (Dosage)', 'Phenytoin (Efficacy)',
  'Pimozide (Dosage)', 'Pitavastatin (Dosage)', 'Pravastatin (Dosage)', 'Quetiapine (Dosage)',
  'Risperidone (Dosage)', 'Rosuvastatin (Dosage)',
  'Selective Serotonin Reuptake Inhibitors (SSRIs) (Adverse effects)', 'Sertraline (Dosage)',
  'Simvastatin (Dosage)', 'Statins (Dosage and risk of myopathy)', 'Tacrolimus (Dosage)', 'Tamoxifen (Efficacy)',
  'Thioguanine, Azathioprine, Mercaptopurine (Dosage)', 'Tramadol (Dosage)', 'Trimipramine (Dosage)',
  'Valproic Acid (Adverse effects)', 'Venlafaxine (Dosage)', 'Voriconazole (Dosage)', 'Vortioxetine (Dosage)',
  'Warfarin (Adverse Reactions)', 'Zuclopenthixol (Dosage)',
]

const familial = [
  'Acute intermittent porphyria', 'Agenesis of the Corpus Callosum with Peripheral Neuropathy (ACCPN)',
  'Alpha-1 Antitrypsin Deficiency', 'Alpha-mannosidosis',
  'ARSACS (Autosomal recessive spastic ataxia of Charlevoix-Saguenay)',
  'Autosomal recessive polycystic kidney disease', 'Beta Thalassemia', 'Biotinidase deficiency',
  'Birt-Hogg-Dube syndrome', 'Bloom syndrome', 'Brugada Syndrome', 'Canavan Disease',
  'cblA Type Methylmalonic aciduria', 'cblB Type Methylmalonic aciduria',
  'Classical homocystinuria due to CBS deficiency',
  'Complete achromatopsia (type 2) and Incomplete achromatopsia',
  'Congenital disorder of glycosylation type 1a (PMM2 CDG)',
  'Congenital muscular alpha-dystroglycanopathy and Walker-Warburg syndrome', 'Congenital myasthenic syndrome',
  'Congenital stationary night blindness 1C', 'Cowden syndrome', 'Cystic fibrosis', 'Cystinosis',
  'D-Bifunctional Protein Deficiency', 'Diastrophic dysplasia', 'Dihydrolipoamide Dehydrogenase Deficiency',
  'Dilated Cardiomyopathy 1A', 'Dubin-Johnson syndrome', 'Ehlers-Danlos Syndrome (EDS)',
  'Familial adenomatous polyposis', 'Familial advanced sleep phase syndrome (FASPS)', 'Familial breast cancer',
  'Familial dysautonomia (Riley-Day syndrome)', 'Familial Hypercholesterolemia',
  'Familial Hypertrophic Cardiomyopathy (HCM)', 'Familial Mediterranean fever', 'Familial Transthyretin Amyloidosis',
  'Familial hyperinsulinism (ABCC8-related)', 'Fanconi Anemia (FANCC-related)', 'Gaucher disease',
  'Glucose-6-phosphate dehydrogenase deficiency (G6PD deficiency)', 'Glutaric Acidemia type 1',
  'Glutaric Acidemia type 2', 'Glycogen storage disease type 1A (Von Gierke Disease)',
  'Glycogen storage disease type 1B', 'Glycogen storage disease type 3', 'Glycogen storage disease type 5',
  'Glycogenosis type 2 or Pompe disease', 'GRACILE syndrome', 'Hemophilia A', 'Hereditary fructose intolerance',
  'Hereditary hemochromatosis associated with HFE', 'Homocystinuria due to MTHFR deficiency',
  'Hypokalemic Periodic Paralysis', 'Hypophosphatasia', 'Junctional Epidermolysis Bullosa',
  'Leigh Syndrome, French-Canadian type (LSFC)', 'Leukoencephalopathy with vanishing white matter',
  'Li-Fraumeni Syndrome', 'Limb-girdle muscular dystrophy',
  'Long-chain 3-hydroxyacyl-CoA dehydrogenase deficiency', 'Lynch syndrome', 'Malignant Hyperthermia',
  'Maple syrup urine disease type 1B', 'Medium-chain acyl-CoA dehydrogenase deficiency (MCADD)',
  'Metachromatic leukodystrophy', 'Methylmalonic aciduria due to methylmalonyl-CoA mutase deficiency',
  'Mucolipidosis IV', 'Mucolipidosis type II', 'Multiple endocrine neoplasia 2B', 'Neurofibromatosis type I',
  'Neuronal Ceroid-Lipofuscinoses type 1 (associated to PPT1)', 'Neuronal Ceroid-Lipofuscinoses type 3 (CLN3)',
  'Neuronal Ceroid-Lipofuscinoses type 5 (CLN5)', 'Neuronal Ceroid-Lipofuscinoses type 6 (CLN6)',
  'Neuronal Ceroid-Lipofuscinoses type 7 (MFSD8)', 'Niemann-Pick disease type A',
  'Non-syndromic mitochondrial hearing loss', 'Nonsyndromic Hearing Loss and Deafness (DFNB1)',
  'Pendred syndrome', 'Peters plus syndrome', 'Phenylketonuria', 'Pontocerebellar hypoplasia',
  'Primary hyperoxaluria type 1 (PH1)', 'Primary hyperoxaluria type 2 (PH2)', 'Pyridoxine-dependent epilepsy',
  'Pyruvate kinase deficiency', 'Refsum disease', 'Retinitis pigmentosa',
  'Rhizomelic Chondrodysplasia Punctata Type 1', 'Salla Disease',
  'Short chain acyl-CoA dehydrogenase deficiency (SCADD)', 'Sjögren-Larsson syndrome', 'Tay-Sachs disease',
  'Type 1 Oculocutaneous albinism (tyrosinase negative)', 'Type 2 Oculocutaneous albinism (tyrosinase positive)',
  'Tyrosinemia type I', 'Usher syndrome', 'Very long chain acyl-CoA dehydrogenase deficiency (VLCADD)',
  'von Willebrand disease', 'Wilson disease', 'Zellweger syndrome',
]

const traits = [
  'Acne vulgaris', 'Alanine aminotransferase levels', 'Alcohol dependence after prolonged consumption',
  'Alcohol flush reaction', 'Alkaline phosphatase levels', 'Asparagus odor detection',
  'Aspartate aminotransferase levels', 'Basal metabolic rate', 'Bilirubin levels', 'Birth weight',
  'Blood coagulation (factor V Leiden and 20210G-A)', 'Blood Group ABO/Rh', 'C-reactive protein levels',
  'Cathepsin D levels', 'CCR5Delta32 and susceptibility to HIV infection', 'Cognitive ability',
  'Corneal curvature', 'Corneal hysteresis', 'Dental caries and periodontitis',
  'Duffy Antigen (malaria resistance)', 'Ear lobe type', 'Early menopause', 'Earwax type / Armpit odor',
  'Eosinophil count', 'Epigenetic aging', 'Estradiol levels', 'Eye clarity', 'Facial aging',
  'Frequency of bowel movements', 'Gamma glutamyl transferase levels', 'Gene COMT', 'Gene MTHFR', 'Gene MTR',
  'Gene MTRR', 'Hair color', 'Hair texture', 'Heat production in response to cold', 'Height', 'HLA-B27 antigen',
  'Insomnia', 'Intensity of itching due to mosquito bites', 'Left-handedness (left lateral)', 'Liver iron levels',
  'Lymphocyte count', 'Male baldness', 'Menarche', 'Mental agility', 'Metabolizer profile CYP2C19',
  'Metabolizer profile CYP2C9', 'Metabolizer profile CYP2D6', 'Metabolizer profile CYP3A5', 'Monocyte count',
  'Morning circadian rhythm (Morning person)', 'Mouth ulcers', 'Nasion prominence', 'Neuroticisms',
  'Neutrophil count', 'Nicotine dependence after prolonged consumption', 'Permanent tooth eruption',
  'Persistence of fetal hemoglobin', 'Photic sneeze reflex', 'Pigmented rings on the iris',
  'Probability of having red hair', 'Probability of snoring', 'PSA (Prostate Specific Antigen) levels',
  'QT Intervals', 'Red blood cell count', 'Resistin levels', 'Resting heart rate', 'Risk tendency',
  'Secretor status and ABH antigens (FUT2 gene)', 'Selectin E levels', 'Serum albumin levels',
  'Sex hormone regulation (SHBG)', 'Skin melanin levels', 'Sleep duration', 'Smell', 'Spleen volume',
  'Telomere length', 'Thyroid function (TSH levels)', 'Tooth morphology', 'Total serum protein levels',
  'Usual walking pace', 'White blood cell count',
]

const wellness = [
  'Apolipoprotein A1 and B levels', 'Bitter taste perception', 'Blood glucose', 'Body fat percentage',
  'Body mass index (BMI)', 'Bone mineral density', 'Caffeine – effect on anxiety',
  'Caffeine – effect on sports performance', 'Caffeine dependence after prolonged consumption', 'Calcium levels',
  'Celiac disease predisposition', 'Creatinine levels', 'Blood pressure (diastolic)', 'Blood pressure (systolic)',
  'Exercise-induced muscle damage – initial phase response',
  'Exercise-induced muscle damage – regeneration capacity',
  'Exercise-induced muscle damage – second phase response', 'Farmer-hunter profile', 'Food intake control',
  'Galectin-3 levels', 'Genetic predisposition to peanut allergy', 'Glycated hemoglobin (HbA1c)',
  'HDL cholesterol levels', 'LDL cholesterol levels', 'Histamine intolerance', 'Intraocular pressure',
  'Lactose intolerance', 'Levels of vitamin A (beta carotene)', 'Long-chain omega fatty acids',
  'Lung function (exhaled air volume)', 'Muscle endurance', 'Myoadenylate deaminase (AMPD1 gene)',
  'Prediction of visceral adipose tissue', 'Preference for sweets', 'Serum phosphate levels',
  'Tendinopathies (lower extremities)', 'Tendinopathies (upper extremities)', 'Urate levels',
  'Vitamin B12 levels', 'Vitamin C levels', 'Vitamin D levels', 'Vitamin E levels',
]

export const sectors = [
  {
    no: '01',
    key: 'ancestry',
    title: 'Ancestry',
    claim: 'Origins & lineage',
    short: 'Origins, maternal and paternal lineage, Neanderthal DNA',
    description:
      'In-depth ancestry analysis, including Origins, Maternal Lineage, Paternal Lineage, and even Neanderthal DNA. Provides a breakdown of ethnic and ancient heritage.',
    items: ['Origins', 'Maternal Lineage', 'Paternal Lineage', 'Neanderthal DNA', 'Ethnic heritage breakdown', 'Ancient heritage breakdown'],
  },
  {
    no: '02',
    key: 'susceptibility',
    title: 'Genetic Susceptibility to Health Disorders',
    claim: 'Over 105 items',
    short: 'Predispositions to heart disease, diabetes, cancer risks and more',
    description:
      'An in-depth analysis of over 105 genetic predispositions to various health conditions, such as heart disease, diabetes, cancer risks, and other complex diseases. This category may provide insight into your susceptibility to certain conditions based on your genetics.',
    items: susceptibility,
  },
  {
    no: '03',
    key: 'pharma',
    title: 'Pharmacogenomic Profile',
    subtitle: 'Personalized Medicine Testing',
    claim: 'Over 75 items',
    short: 'How your body may react to medications',
    description:
      'Examines how your body may react to medications, identifying effectiveness, dosage needs, and potential adverse reactions.',
    items: pharmacogenomic,
  },
  {
    no: '04',
    key: 'familial',
    title: 'Familial Genetic Conditions',
    claim: 'Over 100 items',
    short: 'Carrier status and hereditary risk',
    description: 'Tests for inherited disorders to assess carrier status and hereditary risk — over 100 items.',
    items: familial,
  },
  {
    no: '05',
    key: 'traits',
    title: 'Personal Traits',
    claim: 'Over 80 items',
    short: 'Physical characteristics and behavioral tendencies',
    description:
      'Provides analysis of over 80 personal traits, including physical characteristics (e.g. eye color, hair type) and behavioral traits (e.g. sleep patterns, caffeine sensitivity). Analyzes genetic influences on physical characteristics and behavioral tendencies.',
    items: traits,
  },
  {
    no: '06',
    key: 'wellness',
    title: 'Health & Wellness Genetic Factors',
    claim: 'More than 40 items',
    short: 'Fitness, weight, stress, sleep and lifestyle',
    description:
      'Analyzes more than 40 wellness-related factors, which could include fitness potential, weight management, stress response, sleep quality, and general lifestyle recommendations based on your genetic makeup.',
    items: wellness,
  },
]

export const orderSteps = [
  { title: 'Select Your Test', text: 'Choose one or get the full package.' },
  { title: 'Order Online', text: 'Fast, secure checkout.' },
  { title: 'Receive Your Kit', text: 'Delivered straight to your door.' },
  {
    title: 'Send Your Sample',
    text: 'Simple instructions included.',
    bullets: ['Expert guidance included', 'Your results come with a free medical consultation'],
  },
  {
    title: 'Expert Consultation',
    text: 'A licensed healthcare professional will:',
    bullets: [
      'Explain your DNA results in clear, easy-to-understand terms',
      'Provide personalized recommendations based on your profile',
    ],
  },
]

export const contact = { website: 'www.natixglobal.com', url: 'https://www.natixglobal.com' }
