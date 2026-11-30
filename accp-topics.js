// ACCP 2023 Pharmacotherapy Didactic Curriculum Toolkit
// 231 topics: 68 Tier 1, 111 Tier 2, 52 Tier 3
const accpToolkitTopics = [
  {
    "tier": 1,
    "label": "Arrhythmias, atrial"
  },
  {
    "tier": 1,
    "label": "Chronic coronary disease (formerly stable ischemic heart disease)"
  },
  {
    "tier": 1,
    "label": "Dyslipidemia"
  },
  {
    "tier": 1,
    "label": "Heart failure, chronic"
  },
  {
    "tier": 1,
    "label": "Hypertension"
  },
  {
    "tier": 1,
    "label": "Venous thromboembolism, prevention, and treatment"
  },
  {
    "tier": 2,
    "label": "Acute coronary syndromes"
  },
  {
    "tier": 2,
    "label": "Advanced cardiac life support"
  },
  {
    "tier": 2,
    "label": "Arrhythmias, ventricular"
  },
  {
    "tier": 2,
    "label": "Heart failure, acute decompensated"
  },
  {
    "tier": 2,
    "label": "Hypertensive crises"
  },
  {
    "tier": 2,
    "label": "Peripheral artery disease"
  },
  {
    "tier": 2,
    "label": "Stroke (ischemic, hemorrhagic, and transient ischemic attack)"
  },
  {
    "tier": 2,
    "label": "Valvular heart disease"
  },
  {
    "tier": 3,
    "label": "Pericarditis"
  },
  {
    "tier": 3,
    "label": "Pulmonary hypertension"
  },
  {
    "tier": 1,
    "label": "Acne vulgaris"
  },
  {
    "tier": 1,
    "label": "Dermatitis"
  },
  {
    "tier": 1,
    "label": "Wounds, minor (e.g., lacerations, punctures, bites, incisions, abrasions, and avulsions)"
  },
  {
    "tier": 2,
    "label": "Alopecia"
  },
  {
    "tier": 2,
    "label": "Burn injuries, minor (e.g., sunburn, self-treated burns)"
  },
  {
    "tier": 2,
    "label": "Insect bites and stings, prevention and treatment"
  },
  {
    "tier": 2,
    "label": "Psoriasis"
  },
  {
    "tier": 2,
    "label": "Sun-induced skin disorders, prevention"
  },
  {
    "tier": 2,
    "label": "Warts, calluses, and corns"
  },
  {
    "tier": 2,
    "label": "Xerosis (dry skin)"
  },
  {
    "tier": 3,
    "label": "Stevens-Johnson syndrome, toxic epidermal necrolysis"
  },
  {
    "tier": 3,
    "label": "Wounds, major (e.g., pressure ulcers)"
  },
  {
    "tier": 1,
    "label": "Allergic rhinitis"
  },
  {
    "tier": 1,
    "label": "Common cold"
  },
  {
    "tier": 1,
    "label": "Cough"
  },
  {
    "tier": 1,
    "label": "Oral lesions (e.g., cold sores, aphthous ulcers)"
  },
  {
    "tier": 1,
    "label": "Otitis externa (e.g., swimmer's ear)"
  },
  {
    "tier": 2,
    "label": "Cerumen impaction"
  },
  {
    "tier": 2,
    "label": "Xerostomia (dry mouth)"
  },
  {
    "tier": 1,
    "label": "Diabetes, type 2 (including prediabetes)"
  },
  {
    "tier": 1,
    "label": "Hypothyroidism"
  },
  {
    "tier": 2,
    "label": "Adrenal gland disorders"
  },
  {
    "tier": 2,
    "label": "Diabetes, type 1 (including latent autoimmune diabetes)"
  },
  {
    "tier": 2,
    "label": "Gender-affirming therapy"
  },
  {
    "tier": 2,
    "label": "Hyperglycemic crises"
  },
  {
    "tier": 2,
    "label": "Hyperthyroidism"
  },
  {
    "tier": 2,
    "label": "Male hypogonadism"
  },
  {
    "tier": 3,
    "label": "Diabetes secondary e.g., monogenic diabetes syndromes, cystic fibrosis, pancreatitis, organ transplantation)"
  },
  {
    "tier": 3,
    "label": "Pituitary gland disorders"
  },
  {
    "tier": 1,
    "label": "Anorectal disorders (e.g., hemorrhoids)"
  },
  {
    "tier": 1,
    "label": "Constipation"
  },
  {
    "tier": 1,
    "label": "Diarrhea"
  },
  {
    "tier": 1,
    "label": "Drug dosing in hepatic dysfunction"
  },
  {
    "tier": 1,
    "label": "Gastroesophageal reflux disease (including heartburn)"
  },
  {
    "tier": 1,
    "label": "Nausea and vomiting, simple (e.g., acute viral gastroenteritis, overindulgence, motion sickness)"
  },
  {
    "tier": 2,
    "label": "Cirrhosis, end-stage liver disease, and complications (e.g., portal hypertension, ascites, varices, hepatic encephalopathy, hepatorenal syndrome)"
  },
  {
    "tier": 2,
    "label": "Inflammatory bowel disease"
  },
  {
    "tier": 2,
    "label": "Irritable bowel syndrome"
  },
  {
    "tier": 2,
    "label": "Metabolic dysfunction-associated fatty liver disease"
  },
  {
    "tier": 2,
    "label": "Nausea and vomiting, complex (e.g., postoperative)"
  },
  {
    "tier": 2,
    "label": "Pancreatitis"
  },
  {
    "tier": 2,
    "label": "Peptic ulcer disease (including stress-related mucosal injury, GI bleeding)"
  },
  {
    "tier": 1,
    "label": "Contraception (including emergency contraception)"
  },
  {
    "tier": 1,
    "label": "Drug safety in pregnancy and lactation"
  },
  {
    "tier": 1,
    "label": "Menopausal symptoms"
  },
  {
    "tier": 2,
    "label": "Diabetes, gestational"
  },
  {
    "tier": 2,
    "label": "Hypertensive disorders of pregnancy (e.g., pregnancy-induced hypertension, preeclampsia, eclampsia)"
  },
  {
    "tier": 2,
    "label": "Labor and delivery (e.g., labor induction, preterm labor, pain management, postpartum hemorrhage)"
  },
  {
    "tier": 2,
    "label": "Menstrual cycle disorders (e.g., dysmenorrhea, menorrhagia, premenstrual dysphoric disorder)"
  },
  {
    "tier": 2,
    "label": "Other pregnancy-induced and chronic conditions (e.g., constipation, gastroesophageal reflux disease, nausea and vomiting, UTI)"
  },
  {
    "tier": 2,
    "label": "Postpartum depression"
  },
  {
    "tier": 2,
    "label": "Pregnancy termination"
  },
  {
    "tier": 3,
    "label": "Endometriosis and uterine fibroids"
  },
  {
    "tier": 3,
    "label": "Female sexual dysfunction"
  },
  {
    "tier": 3,
    "label": "Infertility"
  },
  {
    "tier": 3,
    "label": "Polycystic ovary syndrome"
  },
  {
    "tier": 1,
    "label": "Anemias (e.g., iron deficiency, vitamin B12 deficiency, folic acid deficiency, chronic disease/inflammation)"
  },
  {
    "tier": 2,
    "label": "Heparin-induced thrombocytopenia"
  },
  {
    "tier": 2,
    "label": "Sickle cell disease"
  },
  {
    "tier": 3,
    "label": "Coagulation disorders (e.g., hemophilia, von Willebrand disease, antiphospholipid syndrome, clotting factor deficiencies)"
  },
  {
    "tier": 3,
    "label": "Drug-induced hemolytic anemias"
  },
  {
    "tier": 1,
    "label": "Allergies/drug hypersensitivities (e.g., anaphylaxis)"
  },
  {
    "tier": 2,
    "label": "Drug desensitization (e.g., penicillin skin testing)"
  },
  {
    "tier": 2,
    "label": "Solid organ transplantation"
  },
  {
    "tier": 2,
    "label": "Systemic lupus erythematosus"
  },
  {
    "tier": 1,
    "label": "Clostridioides difficile infection"
  },
  {
    "tier": 1,
    "label": "Common parasitic diseases (e.g., head and body lice, pinworm)"
  },
  {
    "tier": 1,
    "label": "Fungal infections, superficial (e.g., vulvovaginal and oral/esophageal candidiasis, dermatophytoses)"
  },
  {
    "tier": 1,
    "label": "Immunizations (including travel vaccinations)"
  },
  {
    "tier": 1,
    "label": "Influenza viral infection"
  },
  {
    "tier": 1,
    "label": "Lower respiratory tract infections"
  },
  {
    "tier": 1,
    "label": "Skin and soft tissue infections"
  },
  {
    "tier": 1,
    "label": "Upper respiratory tract infections (e.g., otitis media, sinusitis, bronchitis, pertussis)"
  },
  {
    "tier": 1,
    "label": "UTIs, uncomplicated"
  },
  {
    "tier": 2,
    "label": "Antimicrobial prophylaxis in surgery and other procedures"
  },
  {
    "tier": 2,
    "label": "Bloodstream and catheter infections"
  },
  {
    "tier": 2,
    "label": "Bone and joint infections"
  },
  {
    "tier": 2,
    "label": "CNS infections (e.g., meningitis, encephalitis, brain abscess)"
  },
  {
    "tier": 2,
    "label": "Coronavirus disease 2019"
  },
  {
    "tier": 2,
    "label": "Fungal infections, invasive (e.g., endemic fungus, cryptococcosis, aspergillosis, hematogenous candidiasis, mucormycosis)"
  },
  {
    "tier": 2,
    "label": "GI infections (e.g., infectious diarrhea, enterotoxigenic poisonings)"
  },
  {
    "tier": 2,
    "label": "Hepatitis, viral"
  },
  {
    "tier": 2,
    "label": "HIV infection (including pre- and postexposure prophylaxis)"
  },
  {
    "tier": 2,
    "label": "Infective endocarditis"
  },
  {
    "tier": 2,
    "label": "Intra-abdominal infections"
  },
  {
    "tier": 2,
    "label": "Opportunistic infections in patients with altered immunocompetence"
  },
  {
    "tier": 2,
    "label": "Sexually transmitted infections (e.g., syphilis, gonorrhea, chlamydia, trichomoniasis, human papillomavirus, pelvic inflammatory disease)"
  },
  {
    "tier": 2,
    "label": "Tuberculosis"
  },
  {
    "tier": 2,
    "label": "UTIs, complicated"
  },
  {
    "tier": 2,
    "label": "Viral infections (e.g., varicella, cytomegalovirus, herpes simplex, measles, mumps, rabies)"
  },
  {
    "tier": 3,
    "label": "Mycobacterial infections, other (leprosy, nontuberculous mycobacterial infections)"
  },
  {
    "tier": 3,
    "label": "Prostatitis"
  },
  {
    "tier": 3,
    "label": "Tickborne illnesses (e.g., Lyme borreliosis, ehrlichiosis, Rocky Mountain spotted fever, relapsing fever)"
  },
  {
    "tier": 3,
    "label": "Travel medicine (including prevention and treatment)"
  },
  {
    "tier": 1,
    "label": "Chronic kidney disease, prevention of progression"
  },
  {
    "tier": 1,
    "label": "Drug dosing in altered kidney function (excluding dialysis)"
  },
  {
    "tier": 1,
    "label": "Electrolyte disorders (e.g., potassium, calcium, phosphorus, magnesium)"
  },
  {
    "tier": 2,
    "label": "Acid–base disturbances"
  },
  {
    "tier": 2,
    "label": "Acute kidney injury"
  },
  {
    "tier": 2,
    "label": "Chronic kidney disease, secondary complications"
  },
  {
    "tier": 2,
    "label": "Drug dosing in dialysis"
  },
  {
    "tier": 2,
    "label": "Sodium and water disorders (including fluid management)"
  },
  {
    "tier": 3,
    "label": "Kidney replacement therapies"
  },
  {
    "tier": 1,
    "label": "Gout and hyperuricemia"
  },
  {
    "tier": 1,
    "label": "Osteoarthritis"
  },
  {
    "tier": 1,
    "label": "Osteoporosis"
  },
  {
    "tier": 1,
    "label": "Soft tissue injuries (e.g., strains, sprains, myalgias)"
  },
  {
    "tier": 2,
    "label": "Rheumatoid arthritis"
  },
  {
    "tier": 3,
    "label": "Rhabdomyolysis"
  },
  {
    "tier": 1,
    "label": "Headache (e.g., tension-type, migraine, cluster)"
  },
  {
    "tier": 1,
    "label": "Pain, neuropathic (e.g., diabetic, postherpetic)"
  },
  {
    "tier": 1,
    "label": "Pain, nociceptive (acute and chronic)"
  },
  {
    "tier": 2,
    "label": "Epilepsy"
  },
  {
    "tier": 2,
    "label": "Essential tremor"
  },
  {
    "tier": 2,
    "label": "Fibromyalgia"
  },
  {
    "tier": 2,
    "label": "Multiple sclerosis"
  },
  {
    "tier": 2,
    "label": "Neurocognitive disorders (e.g., Alzheimer disease, vascular dementia, frontotemporal dementia)"
  },
  {
    "tier": 2,
    "label": "Parkinson disease"
  },
  {
    "tier": 2,
    "label": "Sleep–wake disorders (e.g., narcolepsy, restless legs syndrome, circadian rhythm disorders; see also “Insomnia” in the Psychiatric and"
  },
  {
    "tier": 2,
    "label": "Status epilepticus"
  },
  {
    "tier": 3,
    "label": "Amyotrophic lateral sclerosis"
  },
  {
    "tier": 3,
    "label": "Huntington disease"
  },
  {
    "tier": 3,
    "label": "Myasthenia gravis"
  },
  {
    "tier": 1,
    "label": "Nutrient deficiency and excess (including vitamins and trace minerals)"
  },
  {
    "tier": 1,
    "label": "Overweight and obesity"
  },
  {
    "tier": 2,
    "label": "Malabsorptive syndrome (including metabolic surgical procedures)"
  },
  {
    "tier": 2,
    "label": "Malnutrition prevention and treatment (e.g., enteral and parenteral nutrition)"
  },
  {
    "tier": 1,
    "label": "Supportive care I (pain, nausea, vomiting, constipation, diarrhea, fatigue, mucositis)"
  },
  {
    "tier": 2,
    "label": "Breast cancer"
  },
  {
    "tier": 2,
    "label": "Colorectal cancer"
  },
  {
    "tier": 2,
    "label": "Gynecologic cancers (cervical, endometrial, ovarian)"
  },
  {
    "tier": 2,
    "label": "Leukemias, acute and chronic"
  },
  {
    "tier": 2,
    "label": "Lung cancer"
  },
  {
    "tier": 2,
    "label": "Lymphomas (Hodgkin lymphoma, non-Hodgkin lymphoma)"
  },
  {
    "tier": 2,
    "label": "Melanoma"
  },
  {
    "tier": 2,
    "label": "Multiple myeloma"
  },
  {
    "tier": 2,
    "label": "Oncologic emergencies (e.g., tumor lysis syndrome, hypercalcemia, coagulopathy, febrile neutropenia)"
  },
  {
    "tier": 2,
    "label": "Prostate cancer"
  },
  {
    "tier": 2,
    "label": "Supportive care II (e.g., myelosuppression, thrombosis, extravasation)"
  },
  {
    "tier": 3,
    "label": "Bladder cancer"
  },
  {
    "tier": 3,
    "label": "Germ cell tumors"
  },
  {
    "tier": 3,
    "label": "Head and neck cancer"
  },
  {
    "tier": 3,
    "label": "Hematopoietic stem cell transplantation, including complications"
  },
  {
    "tier": 3,
    "label": "GI cancers, other (e.g., carcinoid, esophageal, gastric, hepatobiliary, pancreatic)"
  },
  {
    "tier": 3,
    "label": "Myelodysplastic syndromes"
  },
  {
    "tier": 3,
    "label": "Renal cell carcinoma"
  },
  {
    "tier": 3,
    "label": "Skin cancer, nonmelanoma (e.g., basal cell carcinoma, cutaneous squamous cell carcinoma)"
  },
  {
    "tier": 1,
    "label": "Conjunctivitis (e.g., bacterial, viral, allergic)"
  },
  {
    "tier": 1,
    "label": "Keratoconjunctivitis sicca (dry eye syndrome)"
  },
  {
    "tier": 2,
    "label": "Glaucoma"
  },
  {
    "tier": 3,
    "label": "Bacterial keratitis"
  },
  {
    "tier": 3,
    "label": "Blepharitis"
  },
  {
    "tier": 3,
    "label": "Corneal abrasions"
  },
  {
    "tier": 3,
    "label": "Hordeolum (stye)"
  },
  {
    "tier": 3,
    "label": "Macular degeneration"
  },
  {
    "tier": 3,
    "label": "Retinopathy"
  },
  {
    "tier": 1,
    "label": "Anxiety disorders (e.g., generalized anxiety, panic, social anxiety disorder)"
  },
  {
    "tier": 1,
    "label": "Depressive disorders (e.g., major depressive disorder)"
  },
  {
    "tier": 1,
    "label": "Insomnia (see other sleep–wake disorders in the Neurologic Conditions section)"
  },
  {
    "tier": 1,
    "label": "Opioid use disorder (including opioid withdrawal)"
  },
  {
    "tier": 1,
    "label": "Tobacco/nicotine use disorder (including smoking cessation)"
  },
  {
    "tier": 2,
    "label": "Alcohol use disorder (including alcohol withdrawal)"
  },
  {
    "tier": 2,
    "label": "Attention-deficit/hyperactivity disorder"
  },
  {
    "tier": 2,
    "label": "Bipolar disorder (e.g., mania, bipolar depression, maintenance therapy)"
  },
  {
    "tier": 2,
    "label": "Delirium/acute agitation (non-critically ill patients)"
  },
  {
    "tier": 2,
    "label": "Schizophrenia"
  },
  {
    "tier": 2,
    "label": "Trauma- and stressor-related disorders (e.g., posttraumatic stress disorder)"
  },
  {
    "tier": 3,
    "label": "Eating disorders (e.g., anorexia nervosa, bulimia nervosa, binge-eating disorder)"
  },
  {
    "tier": 3,
    "label": "Obsessive-compulsive disorders"
  },
  {
    "tier": 3,
    "label": "Substance use disorders, other (e.g., hallucinogens, stimulants, depressants, performance-enhancing drugs)"
  },
  {
    "tier": 1,
    "label": "Asthma"
  },
  {
    "tier": 1,
    "label": "Chronic obstructive pulmonary disease"
  },
  {
    "tier": 2,
    "label": "Cystic fibrosis"
  },
  {
    "tier": 2,
    "label": "Obstructive sleep apnea"
  },
  {
    "tier": 1,
    "label": "Benign prostatic hypertrophy"
  },
  {
    "tier": 1,
    "label": "Erectile dysfunction"
  },
  {
    "tier": 1,
    "label": "Urinary incontinence (including overactive bladder)"
  },
  {
    "tier": 1,
    "label": "Dehydration and oral replacement therapy"
  },
  {
    "tier": 1,
    "label": "Fever"
  },
  {
    "tier": 1,
    "label": "Pain relief"
  },
  {
    "tier": 1,
    "label": "Pediatric drug dosing"
  },
  {
    "tier": 2,
    "label": "Bronchiolitis (including RSV)"
  },
  {
    "tier": 2,
    "label": "Neonatal and pediatric critical care (e.g., apnea of prematurity, bronchopulmonary dysplasia, sepsis, respiratory distress syndrome)"
  },
  {
    "tier": 3,
    "label": "Congenital heart disease (including patent ductus arteriosus)"
  },
  {
    "tier": 3,
    "label": "Enuresis"
  },
  {
    "tier": 3,
    "label": "Nutrient deficiency in infants and children"
  },
  {
    "tier": 3,
    "label": "Pediatric advanced life support"
  },
  {
    "tier": 1,
    "label": "Safe medication use in older people (e.g., tools for improving medication safety [AGS Beers, STOPP/START, STEADI-Rx], drug dosing and"
  },
  {
    "tier": 2,
    "label": "Acute respiratory distress syndrome"
  },
  {
    "tier": 2,
    "label": "CNS trauma"
  },
  {
    "tier": 2,
    "label": "Pain, agitation, and delirium"
  },
  {
    "tier": 2,
    "label": "Respiratory support (including rapid sequence intubation)"
  },
  {
    "tier": 2,
    "label": "Sepsis"
  },
  {
    "tier": 2,
    "label": "Shock syndromes"
  },
  {
    "tier": 3,
    "label": "Burns, major/severe"
  },
  {
    "tier": 3,
    "label": "Extracorporeal membrane oxygenation, pharmacologic considerations"
  },
  {
    "tier": 3,
    "label": "Mechanical circulatory support devices, pharmacologic considerations"
  },
  {
    "tier": 3,
    "label": "Post-intensive care syndrome"
  },
  {
    "tier": 3,
    "label": "Subarachnoid hemorrhage, aneurysmal"
  },
  {
    "tier": 2,
    "label": "End-of-life care and symptom management"
  },
  {
    "tier": 3,
    "label": "Medical aid in dying"
  },
  {
    "tier": 1,
    "label": "Acetaminophen toxicity"
  },
  {
    "tier": 1,
    "label": "Opioid overdose"
  },
  {
    "tier": 2,
    "label": "Anticoagulation overdose and reversal"
  },
  {
    "tier": 2,
    "label": "Antidepressant overdose (including serotonin syndrome)"
  },
  {
    "tier": 2,
    "label": "Antihypertensive medication toxicity"
  },
  {
    "tier": 2,
    "label": "Benzodiazepine overdose"
  },
  {
    "tier": 2,
    "label": "Digoxin toxicity"
  },
  {
    "tier": 2,
    "label": "Salicylate poisoning"
  },
  {
    "tier": 2,
    "label": "Sympathomimetic toxicity (e.g., cocaine, amphetamines, novel synthetic cathinones)"
  },
  {
    "tier": 2,
    "label": "Toxic alcohol poisoning (e.g., ethylene glycol, methanol)"
  },
  {
    "tier": 3,
    "label": "Anticholinergic toxicity (e.g., atropine, antimuscarinic chemical weapons)"
  },
  {
    "tier": 3,
    "label": "Cannabinoid toxicity"
  },
  {
    "tier": 3,
    "label": "Cholinergic toxicity (e.g., anticholinesterase insecticides, nerve agent chemical weapons)"
  },
  {
    "tier": 3,
    "label": "Envenomations"
  }
];

const diseaseStateTags = accpToolkitTopics.map(topic => topic.label);
