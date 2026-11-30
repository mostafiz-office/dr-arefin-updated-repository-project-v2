const fs = require('fs');

const DATA = {
  'liver-surgery': {
    'dhanmondi': {
      label: 'Liver Tumour & Cyst Surgery in Dhanmondi',
      tooltip: 'Direct clinic consultations and advanced liver tumour evaluations at Popular Medical College Hospital.',
      title: 'Consult Dr. M Arefin for Expert Liver Tumour & Cyst Surgery in Dhanmondi, Dhaka'
    },
    'gulshan': {
      label: 'Advanced Hepatic Surgery Care in Gulshan',
      tooltip: 'Evening appointments and comprehensive hepatic surgical opinions for corporate and diplomatic residents.',
      title: 'Leading Hepatic Surgeon Dr. M Arefin Providing Advanced Liver Care in Gulshan, Dhaka'
    },
    'uttara': {
      label: 'Specialist Liver Surgery Clinic in Uttara',
      tooltip: 'Specialised surgical management for complex liver masses with direct Dhanmondi hospital admissions.',
      title: 'Book Specialist Liver Surgery Consultations with Dr. M Arefin in Uttara, Dhaka'
    },
    'mirpur': {
      label: 'Liver Mass & Lesion Treatment in Mirpur',
      tooltip: 'Fast Metro Rail MRT-6 transit to Dhanmondi for liver lesion workup and surgical treatment.',
      title: 'Comprehensive Liver Mass & Lesion Surgical Treatment for Mirpur Patients by Dr. M Arefin'
    },
    'mohakhali': {
      label: 'Hepatic Surgical Consultations in Mohakhali',
      tooltip: 'Dedicated tertiary referral evaluations for liver tumours along the Mohakhali medical corridor.',
      title: 'Top Hepatobiliary Surgeon Dr. M Arefin for Hepatic Surgical Consultations in Mohakhali'
    },
    'banani': {
      label: 'Minimally Invasive Liver Care in Banani',
      tooltip: 'Fellowship-trained surgical care for benign and malignant liver lesions with international standards.',
      title: 'Minimally Invasive Liver Surgery Specialist Dr. M Arefin Serving Banani Patients'
    },
    'bashundhara': {
      label: 'Complex Liver Disease Surgery in Bashundhara',
      tooltip: 'High-volume HPB tertiary surgical care and second opinions for Bashundhara R/A families.',
      title: 'Expert Second Opinions on Complex Liver Disease Surgery for Bashundhara Residents'
    },
    'old-dhaka': {
      label: 'Affordable Liver Surgical Care in Old Dhaka',
      tooltip: 'Patient-first liver disease diagnosis and operative treatment easily accessible via Hanif Flyover.',
      title: 'Affordable & Reliable Liver Surgery Services by Dr. M Arefin for Old Dhaka Patients'
    },
    'wari': {
      label: 'Specialized Hepatic Treatment in Wari',
      tooltip: 'Reliable surgical care for liver abscess and cysts with convenient 40-minute flyover access.',
      title: 'Specialized Hepatic Treatment & Liver Surgery by Dr. M Arefin for Wari Community'
    },
    'tejgaon': {
      label: 'Liver Operation Specialist in Tejgaon',
      tooltip: 'Rapid 20-minute direct commute to Dhanmondi for pre-op liver imaging and surgical planning.',
      title: 'Experienced Liver Operation Specialist Dr. M Arefin Serving Tejgaon & Farmgate'
    },
    'rangpur-sadar': {
      label: 'Northern Liver Surgery Referral in Rangpur Sadar',
      tooltip: 'Dedicated surgical pathway and scheduled Dhaka operative care for northern division patients.',
      title: 'Trusted Liver Surgery & HPB Referral Center by Dr. M Arefin for Rangpur Sadar'
    },
    'chattogram': {
      label: 'Advanced Liver Surgery Consult in Chattogram',
      tooltip: 'Priority tele-consultation followed by scheduled liver surgery at Dhanmondi tertiary center.',
      title: 'Premier Liver Surgery Consultations & Surgical Admissions for Chattogram Patients'
    },
    'sylhet': {
      label: 'Fellowship Liver Surgeon Access in Sylhet',
      tooltip: 'International-standard HPB surgical solutions for Sylhet diaspora seeking Dhaka tertiary care.',
      title: 'Consult Fellowship-Trained Liver Surgeon Dr. M Arefin from Sylhet, Bangladesh'
    },
    'khulna': {
      label: 'Southwest Liver Surgery Center in Khulna',
      tooltip: 'Definitive hepatic resection and liver cyst management with streamlined Dhaka hospital admission.',
      title: 'Comprehensive Liver Surgery & Hepatic Care Access for Patients Across Khulna Division'
    },
    'rajshahi': {
      label: 'Divisional Liver Care Referral in Rajshahi',
      tooltip: 'Coordinated diagnostic review and operative liver care at Dhaka premier HPB facility.',
      title: 'Rajshahi Referral for Specialized Liver Surgery & Hepatic Procedures by Dr. M Arefin'
    }
  },
  'liver-resection-surgery': {
    'dhanmondi': {
      label: 'Hepatectomy & Liver Resection in Dhanmondi',
      tooltip: 'Safe anatomic liver resections with intraoperative ultrasound at Popular Medical College Hospital.',
      title: 'Precision Hepatectomy & Liver Resection Surgery by Dr. M Arefin in Dhanmondi, Dhaka'
    },
    'gulshan': {
      label: 'Colorectal Liver Metastasis Care in Gulshan',
      tooltip: 'Multidisciplinary surgical planning for metastatic liver disease and staged hepatectomies.',
      title: 'Advanced Colorectal Liver Metastasis Resection by Dr. M Arefin Serving Gulshan'
    },
    'uttara': {
      label: 'Major Hepatic Resection Center in Uttara',
      tooltip: 'Comprehensive residual liver volume assessment and surgical resection for northern Dhaka residents.',
      title: 'Major Hepatic Resection & Hepatectomy Surgery Consultations for Uttara Patients'
    },
    'mirpur': {
      label: 'Partial Hepatectomy Surgery in Mirpur',
      tooltip: 'CUSA-guided liver parenchyma-sparing resections accessible via Metro Rail from Mirpur.',
      title: 'Partial Hepatectomy & Precision Liver Resection Specialist Dr. M Arefin in Mirpur'
    },
    'mohakhali': {
      label: 'HCC Liver Cancer Resection in Mohakhali',
      tooltip: 'Curative liver cancer resections following strict oncology criteria and triphasic CT volumetry.',
      title: 'Oncological Liver Resection & HCC Surgery by Dr. M Arefin in Mohakhali Medical Hub'
    },
    'banani': {
      label: 'Anatomic Liver Resection Clinic in Banani',
      tooltip: 'Precision vascular control and parenchyma-preserving hepatectomy with personalized recovery.',
      title: 'Anatomic Liver Resection & Segmentectomy Consultations for Banani Residents'
    },
    'bashundhara': {
      label: 'Segmental Liver Resection in Bashundhara',
      tooltip: 'Expert second opinions on borderline resectable liver tumors with high-volume HPB ICU support.',
      title: 'Segmental Liver Resection & Major Hepatectomy Care for Bashundhara R/A Families'
    },
    'old-dhaka': {
      label: 'Liver Tumour Resection Specialist in Old Dhaka',
      tooltip: 'Affordable, life-saving hepatic tumor removals with dedicated post-operative ICU care.',
      title: 'Expert Liver Tumour Resection Specialist Dr. M Arefin Serving Old Dhaka Communities'
    },
    'wari': {
      label: 'Hepatic Lobectomy Procedures in Wari',
      tooltip: 'Right and left hemihepatectomies planned with 3D reconstructed CT volumetry via Hanif Flyover.',
      title: 'Specialized Hepatic Lobectomy & Liver Resection Consultations for Wari Residents'
    },
    'tejgaon': {
      label: 'Benign Liver Tumor Removal in Tejgaon',
      tooltip: 'Safe enucleation and resection for giant hepatic hemangiomas and adenomas near Farmgate.',
      title: 'Benign Liver Tumor Resection & Hepatectomy Care by Dr. M Arefin in Tejgaon'
    },
    'rangpur-sadar': {
      label: 'Hepatic Resection Second Opinion in Rangpur Sadar',
      tooltip: 'Tele-review of triphasic CT scans for Rangpur patients needing advanced liver resection in Dhaka.',
      title: 'Rangpur Sadar Hepatic Resection & Complex Hepatectomy Referral to Dr. M Arefin'
    },
    'chattogram': {
      label: 'Staged Liver Resection Consult in Chattogram',
      tooltip: 'Two-stage hepatectomies and portal vein embolization coordination for southeastern patients.',
      title: 'Complex Staged Liver Resection Consultations for Chattogram Patients in Dhaka'
    },
    'sylhet': {
      label: 'Parenchyma-Sparing Hepatectomy in Sylhet',
      tooltip: 'Modern liver-sparing techniques minimizing blood loss for Sylhet patients travelling to Dhaka.',
      title: 'Parenchyma-Sparing Liver Resection & Hepatectomy Access for Sylhet Patients'
    },
    'khulna': {
      label: 'Malignant Liver Resection Referral in Khulna',
      tooltip: 'Definitive surgical oncologic resection for primary and secondary liver cancers.',
      title: 'Malignant Liver Resection & Hepatectomy Care by Dr. M Arefin for Khulna Patients'
    },
    'rajshahi': {
      label: 'Hepatic Segmentectomy Specialist in Rajshahi',
      tooltip: 'Focused segment-oriented liver resections avoiding unnecessary healthy tissue sacrifice.',
      title: 'Specialized Hepatic Segmentectomy & Liver Resection Solutions for Rajshahi Division'
    }
  },
  'gallbladder-surgery': {
    'dhanmondi': {
      label: 'Laparoscopic Gallbladder Removal in Dhanmondi',
      tooltip: 'Same-day or 24-hour discharge laparoscopic cholecystectomy at Popular Medical College Hospital.',
      title: 'Laparoscopic Gallbladder Removal Surgery by Dr. M Arefin in Dhanmondi, Dhaka'
    },
    'gulshan': {
      label: 'Gallstone & Cholecystectomy Care in Gulshan',
      tooltip: 'Discreet executive consultations with gentle post-op recovery protocols for corporate professionals.',
      title: 'Gallstone & Laparoscopic Cholecystectomy Specialist Dr. M Arefin Serving Gulshan'
    },
    'uttara': {
      label: 'Minimally Invasive Gallbladder Surgery in Uttara',
      tooltip: 'Four-port and reduced-port keyhole gallbladder surgery minimizing visible scars and downtime.',
      title: 'Minimally Invasive Gallbladder Surgery & Gallstone Treatment for Uttara Residents'
    },
    'mirpur': {
      label: 'Best Gallbladder Specialist in Mirpur',
      tooltip: 'Critical View of Safety dissection ensuring complete protection against bile duct injuries.',
      title: 'Consult the Best Gallbladder Specialist Dr. M Arefin for Mirpur Patients, Dhaka'
    },
    'mohakhali': {
      label: 'Advanced Gallstone Treatment in Mohakhali',
      tooltip: 'Prompt intervention for acute biliary colic, impacted neck stones, and empyema of gallbladder.',
      title: 'Advanced Gallstone Treatment & Emergency Gallbladder Surgery in Mohakhali'
    },
    'banani': {
      label: 'Gentle Cholecystectomy Clinic in Banani',
      tooltip: 'High-definition Storz laparoscopy with enhanced recovery pathways (ERAS) for swift healing.',
      title: 'Gentle Laparoscopic Cholecystectomy Clinic by Dr. M Arefin Serving Banani'
    },
    'bashundhara': {
      label: 'Gallbladder Polyp & Stone Care in Bashundhara',
      tooltip: 'Careful risk profiling of gallbladder polyps and safe laparoscopic removal before malignancy.',
      title: 'Gallbladder Polyp Evaluation & Gallstone Removal for Bashundhara R/A Residents'
    },
    'old-dhaka': {
      label: 'Affordable Gallbladder Operation in Old Dhaka',
      tooltip: 'Accessible, safe laparoscopic gallstone removal with transparent pricing for Old Dhaka families.',
      title: 'Affordable Laparoscopic Gallbladder Operation by Dr. M Arefin for Old Dhaka'
    },
    'wari': {
      label: 'Keyhole Gallstone Surgery in Wari',
      tooltip: 'Quick 30-minute procedure with fast mobilization and return to normal diet within 24 hours.',
      title: 'Keyhole Gallstone Surgery & Cholecystectomy Consultations for Wari Residents'
    },
    'tejgaon': {
      label: 'Acute Cholecystitis Treatment in Tejgaon',
      tooltip: 'Urgent surgical clearance of severe gallbladder inflammation and infection near Farmgate.',
      title: 'Acute Cholecystitis & Emergency Gallbladder Care by Dr. M Arefin in Tejgaon'
    },
    'rangpur-sadar': {
      label: 'Gallstone Surgery Referral in Rangpur Sadar',
      tooltip: 'Coordinated laparoscopic gallbladder excision in Dhaka for difficult and recurrent stone cases.',
      title: 'Trusted Gallstone Surgery & Laparoscopic Cholecystectomy for Rangpur Sadar'
    },
    'chattogram': {
      label: 'Complex Gallbladder Surgery in Chattogram',
      tooltip: 'Management of gangrenous or frozen gallbladders with expert subtotal cholecystectomy protocols.',
      title: 'Expert Care for Complex Gallbladder Disease for Chattogram Patients in Dhaka'
    },
    'sylhet': {
      label: 'Daycare Gallbladder Surgery in Sylhet',
      tooltip: 'UK-standard laparoscopic gallstone care with minimal hospital stay for Sylhet travelers.',
      title: 'Premier Daycare Laparoscopic Gallbladder Surgery Consultations for Sylhet'
    },
    'khulna': {
      label: 'Symptomatic Gallstone Relief in Khulna',
      tooltip: 'End to chronic indigestion and right upper quadrant colic through definitive keyhole surgery.',
      title: 'Symptomatic Gallstone Relief & Laparoscopic Surgery by Dr. M Arefin for Khulna'
    },
    'rajshahi': {
      label: 'Expert Cholecystectomy Service in Rajshahi',
      tooltip: 'Safe biliary dissection avoiding open conversion in over 99% of scheduled cases.',
      title: 'Expert Laparoscopic Cholecystectomy Service for Rajshahi Patients by Dr. M Arefin'
    }
  },
  'bile-duct-surgery': {
    'dhanmondi': {
      label: 'CBD Stone & Bile Duct Repair in Dhanmondi',
      tooltip: 'Open and laparoscopic exploration of common bile duct with T-tube or primary closure at PMCH.',
      title: 'Expert CBD Stone Removal & Bile Duct Repair by Dr. M Arefin in Dhanmondi, Dhaka'
    },
    'gulshan': {
      label: 'Choledochal Cyst Excision in Gulshan',
      tooltip: 'Congenital biliary cyst excision with definitive Roux-en-Y reconstruction for lasting health.',
      title: 'Precision Choledochal Cyst Excision & Biliary Reconstruction Serving Gulshan'
    },
    'uttara': {
      label: 'Biliary Stricture Reconstruction in Uttara',
      tooltip: 'Tension-free mucosa-to-mucosa hepaticojejunostomy restoring uninterrupted bile drainage.',
      title: 'Biliary Stricture Reconstruction & Hepaticojejunostomy Specialist in Uttara'
    },
    'mirpur': {
      label: 'Obstructive Jaundice Surgery in Mirpur',
      tooltip: 'Fast investigation with MRCP followed by prompt surgical decompression for biliary blockages.',
      title: 'Relief for Obstructive Jaundice & Bile Duct Surgery for Mirpur Patients by Dr. M Arefin'
    },
    'mohakhali': {
      label: 'Bile Duct Cancer Surgery in Mohakhali',
      tooltip: 'Radical resection of cholangiocarcinoma with regional lymphadenectomy and clear margins.',
      title: 'Bile Duct Cancer (Cholangiocarcinoma) Surgery Specialist in Mohakhali, Dhaka'
    },
    'banani': {
      label: 'Hepaticojejunostomy Specialist in Banani',
      tooltip: 'Microsurgical biliary-enteric anastomoses ensuring zero long-term stricture recurrence.',
      title: 'Roux-en-Y Hepaticojejunostomy & Bile Duct Specialist Dr. M Arefin Serving Banani'
    },
    'bashundhara': {
      label: 'Post-Cholecystectomy Bile Injury Care in Bashundhara',
      tooltip: 'Tertiary repair of iatrogenic bile duct injuries referred from hospitals across the country.',
      title: 'Expert Repair of Post-Cholecystectomy Bile Duct Injuries for Bashundhara Families'
    },
    'old-dhaka': {
      label: 'Bile Duct Stone Removal in Old Dhaka',
      tooltip: 'Complete clearance of impacted biliary calculi preventing life-threatening cholangitis.',
      title: 'Bile Duct Stone (Choledocholithiasis) Surgical Removal for Old Dhaka Residents'
    },
    'wari': {
      label: 'Biliary Tract Infection Treatment in Wari',
      tooltip: 'Emergency biliary decompression and antibiotic-guided surgical drainage for acute cholangitis.',
      title: 'Comprehensive Biliary Tract Infection & Stone Treatment Serving Wari Community'
    },
    'tejgaon': {
      label: 'Biliary Bypass Surgery in Tejgaon',
      tooltip: 'Choledochoduodenostomy and bypass procedures for benign and malignant distal obstructions.',
      title: 'Biliary Bypass Surgery & Obstruction Relief by Dr. M Arefin in Tejgaon, Dhaka'
    },
    'rangpur-sadar': {
      label: 'Complex Biliary Surgery Referral in Rangpur Sadar',
      tooltip: 'Dhaka tertiary referral for recurrent pyogenic cholangitis and complex intrahepatic stones.',
      title: 'Rangpur Referral for Complex Biliary Tract Reconstruction by Dr. M Arefin'
    },
    'chattogram': {
      label: 'Bile Duct Tumor Evaluation in Chattogram',
      tooltip: 'Staging of Klatskin tumors (hilar cholangiocarcinoma) and surgical resection planning in Dhaka.',
      title: 'Bile Duct Tumor Evaluation & Hilar Cholangiocarcinoma Surgery for Chattogram'
    },
    'sylhet': {
      label: 'Reconstructive Biliary Surgery in Sylhet',
      tooltip: 'Definitive revision surgery for failed previous biliary interventions with high success rates.',
      title: 'Advanced Reconstructive Biliary Surgery Consultations for Sylhet Patients'
    },
    'khulna': {
      label: 'Choledocholithiasis Treatment in Khulna',
      tooltip: 'Coordinated ERCP and laparoscopic/open common bile duct stone removal protocols.',
      title: 'Effective Choledocholithiasis & Bile Duct Treatment by Dr. M Arefin for Khulna'
    },
    'rajshahi': {
      label: 'Bile Duct Drainage Specialist in Rajshahi',
      tooltip: 'Restoring physiological bile flow to prevent liver cirrhosis caused by chronic biliary stasis.',
      title: 'Bile Duct Drainage & Reconstructive Biliary Specialist for Rajshahi Patients'
    }
  },
  'pancreatic-surgery': {
    'dhanmondi': {
      label: 'Whipple Procedure Specialist in Dhanmondi',
      tooltip: 'High-volume pancreaticoduodenectomy with low complication rates at Popular Medical College.',
      title: 'Whipple Procedure (Pancreaticoduodenectomy) Specialist Dr. M Arefin in Dhanmondi'
    },
    'gulshan': {
      label: 'Pancreatic Cancer Care in Gulshan',
      tooltip: 'Multidisciplinary oncologic assessment and radical surgical resection for pancreatic masses.',
      title: 'Leading Pancreatic Cancer Surgery & Treatment Consultations Serving Gulshan'
    },
    'uttara': {
      label: 'Distal Pancreatectomy Clinic in Uttara',
      tooltip: 'Spleen-preserving distal pancreatectomies for pancreatic tail and body neoplasms.',
      title: 'Distal Pancreatectomy & Spleen-Preserving Surgery Consultations for Uttara'
    },
    'mirpur': {
      label: 'Chronic Pancreatitis Surgery in Mirpur',
      tooltip: 'Frey and Beger drainage procedures providing permanent pain relief from calcific pancreatitis.',
      title: 'Chronic Pancreatitis Pain Relief & Surgical Drainage for Mirpur Patients'
    },
    'mohakhali': {
      label: 'Pancreatic Tumor Resection in Mohakhali',
      tooltip: 'Vascular reconstruction and margin-negative resections for borderline pancreatic tumors.',
      title: 'Pancreatic Tumor Resection & Oncology Surgery by Dr. M Arefin in Mohakhali'
    },
    'banani': {
      label: 'Pancreatic Neuroendocrine Care in Banani',
      tooltip: 'Precise enucleation and targeted resection for functional and non-functional pNETs.',
      title: 'Specialized Pancreatic Neuroendocrine Tumor Surgery Serving Banani Residents'
    },
    'bashundhara': {
      label: 'Pancreatic Cyst & IPMN Surgery in Bashundhara',
      tooltip: 'Surveillance and timely resection of intraductal papillary mucinous neoplasms before cancer.',
      title: 'Pancreatic Cyst & IPMN Surgical Evaluation by Dr. M Arefin for Bashundhara'
    },
    'old-dhaka': {
      label: 'Pancreatic Pseudocyst Drainage in Old Dhaka',
      tooltip: 'Cystogastrostomy and internal drainage for post-pancreatitis fluid collections with rapid recovery.',
      title: 'Pancreatic Pseudocyst Surgical Drainage & Care for Old Dhaka Community'
    },
    'wari': {
      label: 'Pancreatic Head Mass Surgery in Wari',
      tooltip: 'Triphasic pancreatic protocol CT assessment followed by curative pancreatic head resection.',
      title: 'Pancreatic Head Mass Surgery & Whipple Consultations for Wari Residents'
    },
    'tejgaon': {
      label: 'Acute Necrotizing Pancreatitis Care in Tejgaon',
      tooltip: 'Step-up minimally invasive necrosectomy and drainage for infected pancreatic collections.',
      title: 'Acute Necrotizing Pancreatitis Surgical Management by Dr. M Arefin in Tejgaon'
    },
    'rangpur-sadar': {
      label: 'Pancreatic Surgery Referral in Rangpur Sadar',
      tooltip: 'Centralized Dhaka surgical admission for complex pancreatic resections with ICU backup.',
      title: 'Rangpur Sadar Referral Center for Advanced Pancreatic Surgery with Dr. M Arefin'
    },
    'chattogram': {
      label: 'Pancreatic Resection Consult in Chattogram',
      tooltip: 'Pre-operative second opinions and organized travel pathways for Whipple surgery in Dhaka.',
      title: 'Comprehensive Pancreatic Resection & Whipple Consultations for Chattogram'
    },
    'sylhet': {
      label: 'Pancreatic Oncology Access in Sylhet',
      tooltip: 'Fellowship-guided surgical oncology for pancreatic lesions with comprehensive post-op follow-up.',
      title: 'Premier Pancreatic Oncology & Surgical Care Access for Sylhet Patients'
    },
    'khulna': {
      label: 'Pancreatic Disease Specialist in Khulna',
      tooltip: 'Definitive management for pancreatic duct stones, strictures, and benign/malignant growths.',
      title: 'Pancreatic Disease Surgical Specialist Dr. M Arefin Serving Khulna Division'
    },
    'rajshahi': {
      label: 'Complex Pancreatic Operation in Rajshahi',
      tooltip: 'High-volume surgical expertise ensuring smooth recovery from major pancreatic resections.',
      title: 'Complex Pancreatic Operations & Whipple Procedure Access for Rajshahi Patients'
    }
  },
  'hepatobiliary-surgery': {
    'dhanmondi': {
      label: 'Comprehensive HPB Surgery in Dhanmondi',
      tooltip: 'Full-spectrum hepatobiliary and pancreatic surgeries under one senior BSMMU-trained surgeon.',
      title: 'Comprehensive Hepatobiliary (HPB) Surgery by Dr. M Arefin in Dhanmondi, Dhaka'
    },
    'gulshan': {
      label: 'Specialist HPB Consultation in Gulshan',
      tooltip: 'Direct access to leading hepatobiliary specialist for complex abdominal diagnoses.',
      title: 'Consult Top Hepatobiliary (HPB) Surgeon Dr. M Arefin Serving Gulshan, Dhaka'
    },
    'uttara': {
      label: 'Combined Liver & Biliary Care in Uttara',
      tooltip: 'Unified surgical management for multi-organ HPB conditions without juggling multiple doctors.',
      title: 'Combined Liver & Biliary Surgical Care for Uttara Residents by Dr. M Arefin'
    },
    'mirpur': {
      label: 'Advanced HPB Center Access in Mirpur',
      tooltip: 'Direct metro access to specialized tertiary HPB operating theatres and dedicated surgical ICU.',
      title: 'Advanced HPB Surgical Center Access for Mirpur Patients by Dr. M Arefin'
    },
    'mohakhali': {
      label: 'Tertiary Hepatobiliary Surgery in Mohakhali',
      tooltip: 'Expert surgical triage and definitive operative management for complex referred HPB cases.',
      title: 'Tertiary Hepatobiliary (HPB) Surgical Care Specialist in Mohakhali, Dhaka'
    },
    'banani': {
      label: 'Fellowship HPB Surgeon in Banani',
      tooltip: 'International fellowship credentials delivering evidence-based hepatobiliary surgical treatments.',
      title: 'Fellowship-Trained Hepatobiliary Surgeon Dr. M Arefin Serving Banani Patients'
    },
    'bashundhara': {
      label: 'Complex Biliary-Hepatic Care in Bashundhara',
      tooltip: 'Thorough second opinions and custom surgical roadmaps for challenging HPB diagnoses.',
      title: 'Complex Biliary-Hepatic Surgical Consultations for Bashundhara R/A Residents'
    },
    'old-dhaka': {
      label: 'Trusted HPB Surgical Clinic in Old Dhaka',
      tooltip: 'Compassionate, transparent hepatobiliary care backed by 20+ years of surgical experience.',
      title: 'Trusted Hepatobiliary (HPB) Surgical Clinic Serving Old Dhaka Communities'
    },
    'wari': {
      label: 'Multidisciplinary HPB Treatment in Wari',
      tooltip: 'Integrated liver, bile duct, and pancreatic surgery with fast flyover transit to Dhanmondi.',
      title: 'Multidisciplinary HPB Treatment & Surgical Solutions for Wari Residents'
    },
    'tejgaon': {
      label: 'HPB Trauma & Emergency Surgery in Tejgaon',
      tooltip: 'Rapid surgical management for blunt abdominal liver/spleen trauma and acute HPB conditions.',
      title: 'HPB Trauma & Emergency Hepatobiliary Surgery by Dr. M Arefin in Tejgaon'
    },
    'rangpur-sadar': {
      label: 'Divisional HPB Referral Hub in Rangpur Sadar',
      tooltip: 'Direct communication and planned surgical transfers for northern HPB patients.',
      title: 'Rangpur Sadar HPB Referral Hub for Advanced Hepatobiliary Surgery in Dhaka'
    },
    'chattogram': {
      label: 'Senior HPB Surgeon Consult in Chattogram',
      tooltip: 'Review of complex abdominal scans and customized surgical booking at Dhaka HPB center.',
      title: 'Senior Hepatobiliary (HPB) Surgeon Consultations for Chattogram Patients'
    },
    'sylhet': {
      label: 'International-Standard HPB Care in Sylhet',
      tooltip: 'World-class hepatobiliary procedures adhering to international perioperative guidelines.',
      title: 'International-Standard Hepatobiliary Surgery for Sylhet Patients by Dr. M Arefin'
    },
    'khulna': {
      label: 'Advanced HPB Operation Access in Khulna',
      tooltip: 'Reliable surgical pipeline for complex hepatobiliary diseases from southwest Bangladesh.',
      title: 'Advanced Hepatobiliary Operations & HPB Care by Dr. M Arefin for Khulna'
    },
    'rajshahi': {
      label: 'Specialized HPB Surgical Service in Rajshahi',
      tooltip: 'Dedicated tertiary hepatobiliary interventions for chronic and acute upper abdominal diseases.',
      title: 'Specialized HPB Surgical Services & Consultations for Rajshahi Division'
    }
  },
  'laparoscopic-surgery': {
    'dhanmondi': {
      label: 'Advanced Keyhole Surgery in Dhanmondi',
      tooltip: 'State-of-the-art laparoscopy for hernia, gallbladder, and appendix with rapid return to work.',
      title: 'Advanced Keyhole & Laparoscopic Surgery by Dr. M Arefin in Dhanmondi, Dhaka'
    },
    'gulshan': {
      label: 'Minimally Invasive Surgery Clinic in Gulshan',
      tooltip: 'Cosmetic scarless/minimal-incision surgical techniques tailored for active professionals.',
      title: 'Premier Minimally Invasive & Laparoscopic Surgery Clinic Serving Gulshan'
    },
    'uttara': {
      label: 'Laparoscopic Hernia Repair in Uttara',
      tooltip: 'TAPP and TEP keyhole mesh hernia repairs ensuring minimal pain and virtually zero recurrence.',
      title: 'Laparoscopic Hernia Repair (TEP/TAPP) Specialist Dr. M Arefin in Uttara'
    },
    'mirpur': {
      label: 'Keyhole Appendix & Gallbladder in Mirpur',
      tooltip: 'Rapid 24-hour keyhole removals for acute appendicitis and symptomatic gallstones.',
      title: 'Keyhole Appendix & Gallbladder Laparoscopic Surgery for Mirpur Patients'
    },
    'mohakhali': {
      label: 'Single-Incision Laparoscopy in Mohakhali',
      tooltip: 'Advanced reduced-port laparoscopic techniques reducing post-operative analgesic needs.',
      title: 'Single-Incision & Advanced Laparoscopic Surgery Specialist in Mohakhali'
    },
    'banani': {
      label: 'Fast-Track Laparoscopic Care in Banani',
      tooltip: 'Same-day discharge options and rapid mobilization under enhanced surgical recovery (ERAS).',
      title: 'Fast-Track Laparoscopic Surgery & Recovery Clinic Serving Banani Residents'
    },
    'bashundhara': {
      label: 'Laparoscopic Abdominal Surgery in Bashundhara',
      tooltip: 'Precision keyhole interventions for recurrent abdominal pain and unexplained adhesions.',
      title: 'Laparoscopic Abdominal Surgery & Diagnostic Laparoscopy for Bashundhara R/A'
    },
    'old-dhaka': {
      label: 'Affordable Keyhole Operation in Old Dhaka',
      tooltip: 'Modern laparoscopic operations at economical rates without compromising surgical safety.',
      title: 'Affordable Keyhole & Laparoscopic Surgical Operations for Old Dhaka Residents'
    },
    'wari': {
      label: 'Laparoscopic Cholecystectomy Specialist in Wari',
      tooltip: 'Gentle gallstone extraction via tiny 5mm–10mm keyhole incisions with next-day home discharge.',
      title: 'Laparoscopic Cholecystectomy Specialist Dr. M Arefin Serving Wari Community'
    },
    'tejgaon': {
      label: 'Keyhole Hernia & Wall Repair in Tejgaon',
      tooltip: 'Anatomical pre-peritoneal mesh reinforcement for inguinal and incisional abdominal hernias.',
      title: 'Keyhole Hernia & Abdominal Wall Reconstruction by Dr. M Arefin in Tejgaon'
    },
    'rangpur-sadar': {
      label: 'Laparoscopic Surgery Referral in Rangpur Sadar',
      tooltip: 'Planned Dhaka trip for high-definition laparoscopic procedures unavailable locally.',
      title: 'Rangpur Sadar Referral for Modern Laparoscopic & Keyhole Surgery in Dhaka'
    },
    'chattogram': {
      label: 'Complex Laparoscopic Consult in Chattogram',
      tooltip: 'Specialist second opinions on whether your surgery can be safely completed laparoscopically.',
      title: 'Complex Laparoscopic & Minimally Invasive Surgery Consultations for Chattogram'
    },
    'sylhet': {
      label: 'Minimally Invasive Hernia Care in Sylhet',
      tooltip: 'International-standard tension-free keyhole repairs minimizing tissue disruption and downtime.',
      title: 'Minimally Invasive Laparoscopic Hernia Care for Sylhet Patients by Dr. M Arefin'
    },
    'khulna': {
      label: 'Precision Laparoscopic Operation in Khulna',
      tooltip: 'Gentle keyhole techniques with less than 2% post-operative wound infection rates.',
      title: 'Precision Laparoscopic Operations & Minimally Invasive Surgery for Khulna'
    },
    'rajshahi': {
      label: 'Expert Laparoscopic Surgeon in Rajshahi',
      tooltip: 'Over two decades of laparoscopic surgical mastery ensuring smooth and painless recoveries.',
      title: 'Expert Laparoscopic Surgeon Dr. M Arefin Providing Care for Rajshahi Patients'
    }
  },
  'liver-transplant-coordination': {
    'dhanmondi': {
      label: 'Liver Transplant Assessment in Dhanmondi',
      tooltip: 'Complete pre-transplant workup, donor assessment, and MELD optimization at Popular Medical.',
      title: 'Comprehensive Liver Transplant Assessment & Coordination by Dr. M Arefin in Dhanmondi'
    },
    'gulshan': {
      label: 'International Transplant Liaison in Gulshan',
      tooltip: 'Seamless liaison with top living-donor liver transplant centers across India and abroad.',
      title: 'International Liver Transplant Liaison & Evaluation Services Serving Gulshan'
    },
    'uttara': {
      label: 'End-Stage Liver Disease Care in Uttara',
      tooltip: 'Compassionate clinical management for cirrhotic complications and timely transplant listing.',
      title: 'End-Stage Liver Disease & Transplant Evaluation for Uttara Residents'
    },
    'mirpur': {
      label: 'Liver Donor Evaluation Clinic in Mirpur',
      tooltip: 'Rigorous volumetric and vascular imaging review for prospective living liver donors.',
      title: 'Living Liver Donor Evaluation & Transplant Counseling for Mirpur Families'
    },
    'mohakhali': {
      label: 'Cirrhosis & Transplant Referral in Mohakhali',
      tooltip: 'Clinical stabilization of ascites, encephalopathy, and portal hypertension prior to transplant.',
      title: 'Advanced Cirrhosis & Liver Transplant Referral Pathway in Mohakhali, Dhaka'
    },
    'banani': {
      label: 'Post-Transplant Surgical Follow-up in Banani',
      tooltip: 'Specialized monitoring of immunosuppression, biliary stents, and vascular patency after transplant.',
      title: 'Post-Transplant Surgical Follow-up & Biliary Care Serving Banani Residents'
    },
    'bashundhara': {
      label: 'Transplant Suitability Evaluation in Bashundhara',
      tooltip: 'Transparent guidance on Milan criteria and transplant viability for hepatocellular carcinoma.',
      title: 'Liver Transplant Suitability & MELD Score Evaluation for Bashundhara Families'
    },
    'old-dhaka': {
      label: 'Affordable Transplant Guidance in Old Dhaka',
      tooltip: 'Cost-effective pre-transplant diagnostics and honest surgical counseling for families.',
      title: 'Affordable Liver Transplant Guidance & Workup by Dr. M Arefin in Old Dhaka'
    },
    'wari': {
      label: 'Hepatic Failure Management in Wari',
      tooltip: 'Intensive medical stabilization and bridging strategies while arranging definitive transplantation.',
      title: 'Hepatic Failure Management & Transplant Coordination for Wari Residents'
    },
    'tejgaon': {
      label: 'Pre-Transplant Workup Clinic in Tejgaon',
      tooltip: 'Rapid cardiopulmonary, vascular, and psychological clearance for recipient and donor pairs.',
      title: 'Pre-Transplant Medical & Surgical Workup Clinic by Dr. M Arefin in Tejgaon'
    },
    'rangpur-sadar': {
      label: 'Transplant Coordination Referral in Rangpur Sadar',
      tooltip: 'Structured tele-screening and organized Dhaka visits for families considering liver transplant.',
      title: 'Rangpur Sadar Referral for Liver Transplant Counseling with Dr. M Arefin'
    },
    'chattogram': {
      label: 'Living Donor Transplant Consult in Chattogram',
      tooltip: 'Step-by-step guidance on living-donor documentation, safety protocols, and overseas hospital links.',
      title: 'Living Donor Liver Transplant Consultations for Chattogram Families in Dhaka'
    },
    'sylhet': {
      label: 'Overseas Transplant Pathway in Sylhet',
      tooltip: 'Established coordination with premier Indian and regional liver transplant institutes.',
      title: 'Overseas Liver Transplant Pathway & Protocol Guidance for Sylhet Patients'
    },
    'khulna': {
      label: 'Cirrhosis Transplant Specialist in Khulna',
      tooltip: 'Early intervention before decompensation sets in, improving long-term post-transplant survival.',
      title: 'Cirrhosis & Liver Transplant Evaluation Specialist Dr. M Arefin for Khulna'
    },
    'rajshahi': {
      label: 'Hepatic Transplant Counseling in Rajshahi',
      tooltip: 'In-depth counseling on success rates, costs, donor safety, and post-operative recovery.',
      title: 'Hepatic Transplant Counseling & Pre-Surgical Review for Rajshahi Patients'
    }
  },
  'fatty-liver-management': {
    'dhanmondi': {
      label: 'NASH & Fatty Liver Clinic in Dhanmondi',
      tooltip: 'Non-invasive liver fibrosis staging with FibroScan and clinical metabolic management at PMCH.',
      title: 'NASH & Fatty Liver Disease Clinical Management by Dr. M Arefin in Dhanmondi, Dhaka'
    },
    'gulshan': {
      label: 'Metabolic Liver Health Clinic in Gulshan',
      tooltip: 'Personalized lifestyle and medical reversal strategies for corporate executive liver health.',
      title: 'Metabolic Fatty Liver Health & Reversal Clinic by Dr. M Arefin Serving Gulshan'
    },
    'uttara': {
      label: 'Fatty Liver Reversal Program in Uttara',
      tooltip: 'Evidence-based dietary, pharmacological, and weight-loss interventions to reverse steatosis.',
      title: 'Comprehensive Fatty Liver Reversal & NASH Management for Uttara Residents'
    },
    'mirpur': {
      label: 'Fibrosis Screening & Liver Care in Mirpur',
      tooltip: 'Preventing silent progression from simple fatty liver to irreversible cirrhosis and fibrosis.',
      title: 'Liver Fibrosis Screening & Fatty Liver Treatment for Mirpur Patients, Dhaka'
    },
    'mohakhali': {
      label: 'MASLD Steatohepatitis Care in Mohakhali',
      tooltip: 'Targeted management for diabetes-associated steatohepatitis and elevated ALT/AST enzymes.',
      title: 'MASLD & Steatohepatitis Specialist Consultations in Mohakhali Medical Hub'
    },
    'banani': {
      label: 'Executive Liver Wellness in Banani',
      tooltip: 'Comprehensive lipid profile, ultrasound, and non-alcoholic fatty liver risk profiling.',
      title: 'Executive Fatty Liver Wellness & Lifestyle Medicine Serving Banani Residents'
    },
    'bashundhara': {
      label: 'Fatty Liver & Cirrhosis Prevention in Bashundhara',
      tooltip: 'Long-term monitoring preventing fatty liver disease from causing end-stage complications.',
      title: 'Fatty Liver Monitoring & Cirrhosis Prevention for Bashundhara R/A Families'
    },
    'old-dhaka': {
      label: 'Dietary Fatty Liver Treatment in Old Dhaka',
      tooltip: 'Realistic nutritional counseling adapted to traditional diet to control hepatic fat build-up.',
      title: 'Dietary Fatty Liver Management & Health Guidance for Old Dhaka Community'
    },
    'wari': {
      label: 'Early Liver Steatosis Care in Wari',
      tooltip: 'Early detection of Grade 1 and Grade 2 hepatic steatosis before permanent fibrosis develops.',
      title: 'Early Hepatic Steatosis & Fatty Liver Care for Wari Residents by Dr. M Arefin'
    },
    'tejgaon': {
      label: 'Elevated Liver Enzymes Clinic in Tejgaon',
      tooltip: 'Systematic investigation of unexplained SGPT/SGOT elevations and fatty infiltration.',
      title: 'Elevated Liver Enzymes & Fatty Liver Diagnostic Clinic in Tejgaon, Dhaka'
    },
    'rangpur-sadar': {
      label: 'Fatty Liver Disease Assessment in Rangpur Sadar',
      tooltip: 'Structured lifestyle and medical treatment plans for patients across northern Bangladesh.',
      title: 'Rangpur Sadar Fatty Liver Disease Assessment & Treatment with Dr. M Arefin'
    },
    'chattogram': {
      label: 'NASH Progression Screening in Chattogram',
      tooltip: 'Remote monitoring and planned Dhaka evaluations for progressive non-alcoholic steatohepatitis.',
      title: 'NASH Progression Screening & Fatty Liver Management for Chattogram Patients'
    },
    'sylhet': {
      label: 'Advanced Fatty Liver Therapy in Sylhet',
      tooltip: 'Modern pharmacotherapy options and cardiometabolic risk reduction for fatty liver patients.',
      title: 'Advanced Fatty Liver Therapy & Fibrosis Prevention Consultations for Sylhet'
    },
    'khulna': {
      label: 'Hepatic Steatosis Management in Khulna',
      tooltip: 'Complete metabolic evaluation preventing fatty liver from progressing to surgical disease.',
      title: 'Hepatic Steatosis & Fatty Liver Clinical Care by Dr. M Arefin for Khulna'
    },
    'rajshahi': {
      label: 'Chronic Fatty Liver Care in Rajshahi',
      tooltip: 'Dedicated medical guidance for fatty liver patients with concurrent diabetes and obesity.',
      title: 'Chronic Fatty Liver Disease Clinical Management for Rajshahi Division'
    }
  }
};

const labels = new Set();
const tooltips = new Set();
const titles = new Set();
let count = 0;
let errors = [];

for (const s of Object.keys(DATA)) {
  for (const a of Object.keys(DATA[s])) {
    count++;
    const item = DATA[s][a];
    if (labels.has(item.label)) errors.push('Duplicate label: ' + item.label);
    if (tooltips.has(item.tooltip)) errors.push('Duplicate tooltip: ' + item.tooltip);
    if (titles.has(item.title)) errors.push('Duplicate title: ' + item.title);
    if (item.label === item.tooltip) errors.push('label === tooltip for ' + s + ' ' + a);
    if (item.label === item.title) errors.push('label === title for ' + s + ' ' + a);
    if (item.tooltip === item.title) errors.push('tooltip === title for ' + s + ' ' + a);
    labels.add(item.label);
    tooltips.add(item.tooltip);
    titles.add(item.title);
  }
}

console.log('Total items processed:', count);
console.log('Unique labels:', labels.size);
console.log('Unique tooltips:', tooltips.size);
console.log('Unique titles:', titles.size);
if (errors.length > 0) {
  console.error('Errors found:', errors);
  process.exit(1);
} else {
  console.log('ALL 135 ITEMS ARE 100% UNIQUE AND VALIDATED!');
}
