const fs = require("fs");

const DATA = {
  "liver-surgery": {
    "dhanmondi": {
      "label": "Liver Tumour & Cyst Surgery in Dhanmondi",
      "tooltip": "Liver tumour and cyst care in Dhanmondi",
      "title": "Consult Dr. M Arefin for Expert Liver Tumour & Cyst Surgery in Dhanmondi, Dhaka"
    },
    "gulshan": {
      "label": "Advanced Hepatic Surgery Care in Gulshan",
      "tooltip": "Advanced hepatic surgical consults in Gulshan",
      "title": "Leading Hepatic Surgeon Dr. M Arefin Providing Advanced Liver Care in Gulshan, Dhaka"
    },
    "uttara": {
      "label": "Specialist Liver Surgery Clinic in Uttara",
      "tooltip": "Specialist liver mass clinic in Uttara",
      "title": "Book Specialist Liver Surgery Consultations with Dr. M Arefin in Uttara, Dhaka"
    },
    "mirpur": {
      "label": "Liver Mass & Lesion Treatment in Mirpur",
      "tooltip": "Expert hepatic lesion evaluations in Mirpur",
      "title": "Comprehensive Liver Mass & Lesion Surgical Treatment for Mirpur Patients by Dr. M Arefin"
    },
    "mohakhali": {
      "label": "Hepatic Surgical Consultations in Mohakhali",
      "tooltip": "Tertiary liver surgical consults in Mohakhali",
      "title": "Top Hepatobiliary Surgeon Dr. M Arefin for Hepatic Surgical Consultations in Mohakhali"
    },
    "banani": {
      "label": "Minimally Invasive Liver Care in Banani",
      "tooltip": "Minimally invasive liver treatments in Banani",
      "title": "Minimally Invasive Liver Surgery Specialist Dr. M Arefin Serving Banani Patients"
    },
    "bashundhara": {
      "label": "Complex Liver Disease Surgery in Bashundhara",
      "tooltip": "Complex liver disease care in Bashundhara",
      "title": "Expert Second Opinions on Complex Liver Disease Surgery for Bashundhara Residents"
    },
    "old-dhaka": {
      "label": "Affordable Liver Surgical Care in Old Dhaka",
      "tooltip": "Affordable liver surgical guidance in Old Dhaka",
      "title": "Affordable & Reliable Liver Surgery Services by Dr. M Arefin for Old Dhaka Patients"
    },
    "wari": {
      "label": "Specialized Hepatic Treatment in Wari",
      "tooltip": "Specialized liver abscess relief in Wari",
      "title": "Specialized Hepatic Treatment & Liver Surgery by Dr. M Arefin for Wari Community"
    },
    "tejgaon": {
      "label": "Liver Operation Specialist in Tejgaon",
      "tooltip": "Prompt liver operation consults in Tejgaon",
      "title": "Experienced Liver Operation Specialist Dr. M Arefin Serving Tejgaon & Farmgate"
    },
    "rangpur-sadar": {
      "label": "Northern Liver Surgery Referral in Rangpur Sadar",
      "tooltip": "Dedicated liver surgery referrals for Rangpur Sadar",
      "title": "Trusted Liver Surgery & HPB Referral Center by Dr. M Arefin for Rangpur Sadar"
    },
    "chattogram": {
      "label": "Advanced Liver Surgery Consult in Chattogram",
      "tooltip": "Priority liver surgery access for Chattogram",
      "title": "Premier Liver Surgery Consultations & Surgical Admissions for Chattogram Patients"
    },
    "sylhet": {
      "label": "Fellowship Liver Surgeon Access in Sylhet",
      "tooltip": "Fellowship liver surgeon consults for Sylhet",
      "title": "Consult Fellowship-Trained Liver Surgeon Dr. M Arefin from Sylhet, Bangladesh"
    },
    "khulna": {
      "label": "Southwest Liver Surgery Center in Khulna",
      "tooltip": "Southwest liver disease referrals for Khulna",
      "title": "Comprehensive Liver Surgery & Hepatic Care Access for Patients Across Khulna Division"
    },
    "rajshahi": {
      "label": "Divisional Liver Care Referral in Rajshahi",
      "tooltip": "Divisional liver care consults for Rajshahi",
      "title": "Rajshahi Referral for Specialized Liver Surgery & Hepatic Procedures by Dr. M Arefin"
    }
  },
  "liver-resection-surgery": {
    "dhanmondi": {
      "label": "Hepatectomy & Liver Resection in Dhanmondi",
      "tooltip": "Precision hepatectomy surgery in Dhanmondi",
      "title": "Precision Hepatectomy & Liver Resection Surgery by Dr. M Arefin in Dhanmondi, Dhaka"
    },
    "gulshan": {
      "label": "Colorectal Liver Metastasis Care in Gulshan",
      "tooltip": "Colorectal liver metastasis resections in Gulshan",
      "title": "Advanced Colorectal Liver Metastasis Resection by Dr. M Arefin Serving Gulshan"
    },
    "uttara": {
      "label": "Major Hepatic Resection Center in Uttara",
      "tooltip": "Major hepatic resection care in Uttara",
      "title": "Major Hepatic Resection & Hepatectomy Surgery Consultations for Uttara Patients"
    },
    "mirpur": {
      "label": "Partial Hepatectomy Surgery in Mirpur",
      "tooltip": "Partial hepatectomy consultations in Mirpur",
      "title": "Partial Hepatectomy & Precision Liver Resection Specialist Dr. M Arefin in Mirpur"
    },
    "mohakhali": {
      "label": "HCC Liver Cancer Resection in Mohakhali",
      "tooltip": "Curative HCC liver resections in Mohakhali",
      "title": "Oncological Liver Resection & HCC Surgery by Dr. M Arefin in Mohakhali Medical Hub"
    },
    "banani": {
      "label": "Anatomic Liver Resection Clinic in Banani",
      "tooltip": "Anatomic liver segmentectomy in Banani",
      "title": "Anatomic Liver Resection & Segmentectomy Consultations for Banani Residents"
    },
    "bashundhara": {
      "label": "Segmental Liver Resection in Bashundhara",
      "tooltip": "Parenchyma-preserving liver resections in Bashundhara",
      "title": "Segmental Liver Resection & Major Hepatectomy Care for Bashundhara R/A Families"
    },
    "old-dhaka": {
      "label": "Liver Tumour Resection Specialist in Old Dhaka",
      "tooltip": "Safe liver tumour removals in Old Dhaka",
      "title": "Expert Liver Tumour Resection Specialist Dr. M Arefin Serving Old Dhaka Communities"
    },
    "wari": {
      "label": "Hepatic Lobectomy Procedures in Wari",
      "tooltip": "Specialized hepatic lobectomy care in Wari",
      "title": "Specialized Hepatic Lobectomy & Liver Resection Consultations for Wari Residents"
    },
    "tejgaon": {
      "label": "Benign Liver Tumor Removal in Tejgaon",
      "tooltip": "Benign liver tumor resections in Tejgaon",
      "title": "Benign Liver Tumor Resection & Hepatectomy Care by Dr. M Arefin in Tejgaon"
    },
    "rangpur-sadar": {
      "label": "Hepatic Resection Second Opinion in Rangpur Sadar",
      "tooltip": "Complex hepatectomy referrals for Rangpur Sadar",
      "title": "Rangpur Sadar Hepatic Resection & Complex Hepatectomy Referral to Dr. M Arefin"
    },
    "chattogram": {
      "label": "Staged Liver Resection Consult in Chattogram",
      "tooltip": "Staged liver resection consults for Chattogram",
      "title": "Complex Staged Liver Resection Consultations for Chattogram Patients in Dhaka"
    },
    "sylhet": {
      "label": "Parenchyma-Sparing Hepatectomy in Sylhet",
      "tooltip": "Parenchyma-sparing liver surgery for Sylhet",
      "title": "Parenchyma-Sparing Liver Resection & Hepatectomy Access for Sylhet Patients"
    },
    "khulna": {
      "label": "Malignant Liver Resection Referral in Khulna",
      "tooltip": "Oncological liver resection care for Khulna",
      "title": "Malignant Liver Resection & Hepatectomy Care by Dr. M Arefin for Khulna Patients"
    },
    "rajshahi": {
      "label": "Hepatic Segmentectomy Specialist in Rajshahi",
      "tooltip": "Hepatic segmentectomy guidance for Rajshahi",
      "title": "Specialized Hepatic Segmentectomy & Liver Resection Solutions for Rajshahi Division"
    }
  },
  "gallbladder-surgery": {
    "dhanmondi": {
      "label": "Laparoscopic Gallbladder Removal in Dhanmondi",
      "tooltip": "Laparoscopic gallstone care in Dhanmondi",
      "title": "Laparoscopic Gallbladder Removal Surgery by Dr. M Arefin in Dhanmondi, Dhaka"
    },
    "gulshan": {
      "label": "Gallstone & Cholecystectomy Care in Gulshan",
      "tooltip": "Expert gallbladder surgery near Gulshan",
      "title": "Gallstone & Laparoscopic Cholecystectomy Specialist Dr. M Arefin Serving Gulshan"
    },
    "uttara": {
      "label": "Minimally Invasive Gallbladder Surgery in Uttara",
      "tooltip": "Minimally invasive biliary care in Uttara",
      "title": "Minimally Invasive Gallbladder Surgery & Gallstone Treatment for Uttara Residents"
    },
    "mirpur": {
      "label": "Best Gallbladder Specialist in Mirpur",
      "tooltip": "Safe keyhole gallbladder removals in Mirpur",
      "title": "Consult the Best Gallbladder Specialist Dr. M Arefin for Mirpur Patients, Dhaka"
    },
    "mohakhali": {
      "label": "Advanced Gallstone Treatment in Mohakhali",
      "tooltip": "Acute gallstone treatment in Mohakhali",
      "title": "Advanced Gallstone Treatment & Emergency Gallbladder Surgery in Mohakhali"
    },
    "banani": {
      "label": "Gentle Cholecystectomy Clinic in Banani",
      "tooltip": "Gentle daycare cholecystectomy in Banani",
      "title": "Gentle Laparoscopic Cholecystectomy Clinic by Dr. M Arefin Serving Banani"
    },
    "bashundhara": {
      "label": "Gallbladder Polyp & Stone Care in Bashundhara",
      "tooltip": "Gallbladder polyp evaluation in Bashundhara",
      "title": "Gallbladder Polyp Evaluation & Gallstone Removal for Bashundhara R/A Residents"
    },
    "old-dhaka": {
      "label": "Affordable Gallbladder Operation in Old Dhaka",
      "tooltip": "Affordable keyhole cholecystectomy in Old Dhaka",
      "title": "Affordable Laparoscopic Gallbladder Operation by Dr. M Arefin for Old Dhaka"
    },
    "wari": {
      "label": "Keyhole Gallstone Surgery in Wari",
      "tooltip": "Fast keyhole gallstone relief in Wari",
      "title": "Keyhole Gallstone Surgery & Cholecystectomy Consultations for Wari Residents"
    },
    "tejgaon": {
      "label": "Acute Cholecystitis Treatment in Tejgaon",
      "tooltip": "Urgent cholecystitis management in Tejgaon",
      "title": "Acute Cholecystitis & Emergency Gallbladder Care by Dr. M Arefin in Tejgaon"
    },
    "rangpur-sadar": {
      "label": "Gallstone Surgery Referral in Rangpur Sadar",
      "tooltip": "Gallstone surgery referrals for Rangpur Sadar",
      "title": "Trusted Gallstone Surgery & Laparoscopic Cholecystectomy for Rangpur Sadar"
    },
    "chattogram": {
      "label": "Complex Gallbladder Surgery in Chattogram",
      "tooltip": "Complex gallbladder surgical care for Chattogram",
      "title": "Expert Care for Complex Gallbladder Disease for Chattogram Patients in Dhaka"
    },
    "sylhet": {
      "label": "Daycare Gallbladder Surgery in Sylhet",
      "tooltip": "Modern daycare gallbladder procedures for Sylhet",
      "title": "Premier Daycare Laparoscopic Gallbladder Surgery Consultations for Sylhet"
    },
    "khulna": {
      "label": "Symptomatic Gallstone Relief in Khulna",
      "tooltip": "Symptomatic gallstone solutions for Khulna",
      "title": "Symptomatic Gallstone Relief & Laparoscopic Surgery by Dr. M Arefin for Khulna"
    },
    "rajshahi": {
      "label": "Expert Cholecystectomy Service in Rajshahi",
      "tooltip": "Reliable laparoscopic cholecystectomy for Rajshahi",
      "title": "Expert Laparoscopic Cholecystectomy Service for Rajshahi Patients by Dr. M Arefin"
    }
  },
  "bile-duct-surgery": {
    "dhanmondi": {
      "label": "CBD Stone & Bile Duct Repair in Dhanmondi",
      "tooltip": "Common bile duct stone removals in Dhanmondi",
      "title": "Expert CBD Stone Removal & Bile Duct Repair by Dr. M Arefin in Dhanmondi, Dhaka"
    },
    "gulshan": {
      "label": "Choledochal Cyst Excision in Gulshan",
      "tooltip": "Choledochal cyst reconstructive surgery in Gulshan",
      "title": "Precision Choledochal Cyst Excision & Biliary Reconstruction Serving Gulshan"
    },
    "uttara": {
      "label": "Biliary Stricture Reconstruction in Uttara",
      "tooltip": "Biliary stricture repair specialists in Uttara",
      "title": "Biliary Stricture Reconstruction & Hepaticojejunostomy Specialist in Uttara"
    },
    "mirpur": {
      "label": "Obstructive Jaundice Surgery in Mirpur",
      "tooltip": "Prompt obstructive jaundice relief in Mirpur",
      "title": "Relief for Obstructive Jaundice & Bile Duct Surgery for Mirpur Patients by Dr. M Arefin"
    },
    "mohakhali": {
      "label": "Bile Duct Cancer Surgery in Mohakhali",
      "tooltip": "Bile duct oncology surgery in Mohakhali",
      "title": "Bile Duct Cancer (Cholangiocarcinoma) Surgery Specialist in Mohakhali, Dhaka"
    },
    "banani": {
      "label": "Hepaticojejunostomy Specialist in Banani",
      "tooltip": "Roux-en-Y hepaticojejunostomy in Banani",
      "title": "Roux-en-Y Hepaticojejunostomy & Bile Duct Specialist Dr. M Arefin Serving Banani"
    },
    "bashundhara": {
      "label": "Post-Cholecystectomy Bile Injury Care in Bashundhara",
      "tooltip": "Post-cholecystectomy bile injury repair in Bashundhara",
      "title": "Expert Repair of Post-Cholecystectomy Bile Duct Injuries for Bashundhara Families"
    },
    "old-dhaka": {
      "label": "Bile Duct Stone Removal in Old Dhaka",
      "tooltip": "Impacted biliary stone clearance in Old Dhaka",
      "title": "Bile Duct Stone (Choledocholithiasis) Surgical Removal for Old Dhaka Residents"
    },
    "wari": {
      "label": "Biliary Tract Infection Treatment in Wari",
      "tooltip": "Acute biliary infection therapy in Wari",
      "title": "Comprehensive Biliary Tract Infection & Stone Treatment Serving Wari Community"
    },
    "tejgaon": {
      "label": "Biliary Bypass Surgery in Tejgaon",
      "tooltip": "Biliary bypass operation consults in Tejgaon",
      "title": "Biliary Bypass Surgery & Obstruction Relief by Dr. M Arefin in Tejgaon, Dhaka"
    },
    "rangpur-sadar": {
      "label": "Complex Biliary Surgery Referral in Rangpur Sadar",
      "tooltip": "Complex biliary reconstruction for Rangpur Sadar",
      "title": "Rangpur Referral for Complex Biliary Tract Reconstruction by Dr. M Arefin"
    },
    "chattogram": {
      "label": "Bile Duct Tumor Evaluation in Chattogram",
      "tooltip": "Hilar cholangiocarcinoma staging for Chattogram",
      "title": "Bile Duct Tumor Evaluation & Hilar Cholangiocarcinoma Surgery for Chattogram"
    },
    "sylhet": {
      "label": "Reconstructive Biliary Surgery in Sylhet",
      "tooltip": "Advanced biliary revision surgery for Sylhet",
      "title": "Advanced Reconstructive Biliary Surgery Consultations for Sylhet Patients"
    },
    "khulna": {
      "label": "Choledocholithiasis Treatment in Khulna",
      "tooltip": "Definitive choledocholithiasis care for Khulna",
      "title": "Effective Choledocholithiasis & Bile Duct Treatment by Dr. M Arefin for Khulna"
    },
    "rajshahi": {
      "label": "Bile Duct Drainage Specialist in Rajshahi",
      "tooltip": "Restorative bile duct surgery for Rajshahi",
      "title": "Bile Duct Drainage & Reconstructive Biliary Specialist for Rajshahi Patients"
    }
  },
  "pancreatic-surgery": {
    "dhanmondi": {
      "label": "Whipple Procedure Specialist in Dhanmondi",
      "tooltip": "High-volume Whipple procedures in Dhanmondi",
      "title": "Whipple Procedure (Pancreaticoduodenectomy) Specialist Dr. M Arefin in Dhanmondi"
    },
    "gulshan": {
      "label": "Pancreatic Cancer Care in Gulshan",
      "tooltip": "Multidisciplinary pancreatic cancer care in Gulshan",
      "title": "Leading Pancreatic Cancer Surgery & Treatment Consultations Serving Gulshan"
    },
    "uttara": {
      "label": "Distal Pancreatectomy Clinic in Uttara",
      "tooltip": "Pancreatic tail resection care in Uttara",
      "title": "Distal Pancreatectomy & Spleen-Preserving Surgery Consultations for Uttara"
    },
    "mirpur": {
      "label": "Chronic Pancreatitis Surgery in Mirpur",
      "tooltip": "Chronic pancreatitis drainage surgery in Mirpur",
      "title": "Chronic Pancreatitis Pain Relief & Surgical Drainage for Mirpur Patients"
    },
    "mohakhali": {
      "label": "Pancreatic Tumor Resection in Mohakhali",
      "tooltip": "Borderline pancreatic tumor resections in Mohakhali",
      "title": "Pancreatic Tumor Resection & Oncology Surgery by Dr. M Arefin in Mohakhali"
    },
    "banani": {
      "label": "Pancreatic Neuroendocrine Care in Banani",
      "tooltip": "Pancreatic neuroendocrine tumor care in Banani",
      "title": "Specialized Pancreatic Neuroendocrine Tumor Surgery Serving Banani Residents"
    },
    "bashundhara": {
      "label": "Pancreatic Cyst & IPMN Surgery in Bashundhara",
      "tooltip": "Pancreatic cyst and IPMN evaluations in Bashundhara",
      "title": "Pancreatic Cyst & IPMN Surgical Evaluation by Dr. M Arefin for Bashundhara"
    },
    "old-dhaka": {
      "label": "Pancreatic Pseudocyst Drainage in Old Dhaka",
      "tooltip": "Pancreatic pseudocyst internal drainage in Old Dhaka",
      "title": "Pancreatic Pseudocyst Surgical Drainage & Care for Old Dhaka Community"
    },
    "wari": {
      "label": "Pancreatic Head Mass Surgery in Wari",
      "tooltip": "Curative pancreatic head surgery in Wari",
      "title": "Pancreatic Head Mass Surgery & Whipple Consultations for Wari Residents"
    },
    "tejgaon": {
      "label": "Acute Necrotizing Pancreatitis Care in Tejgaon",
      "tooltip": "Acute necrotizing pancreatitis treatment in Tejgaon",
      "title": "Acute Necrotizing Pancreatitis Surgical Management by Dr. M Arefin in Tejgaon"
    },
    "rangpur-sadar": {
      "label": "Pancreatic Surgery Referral in Rangpur Sadar",
      "tooltip": "Centralized pancreatic surgery referrals for Rangpur",
      "title": "Rangpur Sadar Referral Center for Advanced Pancreatic Surgery with Dr. M Arefin"
    },
    "chattogram": {
      "label": "Pancreatic Resection Consult in Chattogram",
      "tooltip": "Pre-operative Whipple consults for Chattogram",
      "title": "Comprehensive Pancreatic Resection & Whipple Consultations for Chattogram"
    },
    "sylhet": {
      "label": "Pancreatic Oncology Access in Sylhet",
      "tooltip": "Fellowship-guided pancreatic oncology for Sylhet",
      "title": "Premier Pancreatic Oncology & Surgical Care Access for Sylhet Patients"
    },
    "khulna": {
      "label": "Pancreatic Disease Specialist in Khulna",
      "tooltip": "Complex pancreatic disease treatment for Khulna",
      "title": "Pancreatic Disease Surgical Specialist Dr. M Arefin Serving Khulna Division"
    },
    "rajshahi": {
      "label": "Complex Pancreatic Operation in Rajshahi",
      "tooltip": "Major pancreatic resection care for Rajshahi",
      "title": "Complex Pancreatic Operations & Whipple Procedure Access for Rajshahi Patients"
    }
  },
  "hepatobiliary-surgery": {
    "dhanmondi": {
      "label": "Comprehensive HPB Surgery in Dhanmondi",
      "tooltip": "Integrated HPB multi-organ surgery in Dhanmondi",
      "title": "Comprehensive Hepatobiliary (HPB) Surgery by Dr. M Arefin in Dhanmondi, Dhaka"
    },
    "gulshan": {
      "label": "Specialist HPB Consultation in Gulshan",
      "tooltip": "Leading hepatobiliary consultations in Gulshan",
      "title": "Consult Top Hepatobiliary (HPB) Surgeon Dr. M Arefin Serving Gulshan, Dhaka"
    },
    "uttara": {
      "label": "Combined Liver & Biliary Care in Uttara",
      "tooltip": "Combined liver and biliary treatments in Uttara",
      "title": "Combined Liver & Biliary Surgical Care for Uttara Residents by Dr. M Arefin"
    },
    "mirpur": {
      "label": "Advanced HPB Center Access in Mirpur",
      "tooltip": "Direct tertiary HPB center access in Mirpur",
      "title": "Advanced HPB Surgical Center Access for Mirpur Patients by Dr. M Arefin"
    },
    "mohakhali": {
      "label": "Tertiary Hepatobiliary Surgery in Mohakhali",
      "tooltip": "Complex tertiary hepatobiliary care in Mohakhali",
      "title": "Tertiary Hepatobiliary (HPB) Surgical Care Specialist in Mohakhali, Dhaka"
    },
    "banani": {
      "label": "Fellowship HPB Surgeon in Banani",
      "tooltip": "Fellowship HPB surgical treatments in Banani",
      "title": "Fellowship-Trained Hepatobiliary Surgeon Dr. M Arefin Serving Banani Patients"
    },
    "bashundhara": {
      "label": "Complex Biliary-Hepatic Care in Bashundhara",
      "tooltip": "Challenging HPB second opinions in Bashundhara",
      "title": "Complex Biliary-Hepatic Surgical Consultations for Bashundhara R/A Residents"
    },
    "old-dhaka": {
      "label": "Trusted HPB Surgical Clinic in Old Dhaka",
      "tooltip": "Experienced hepatobiliary surgical clinic in Old Dhaka",
      "title": "Trusted Hepatobiliary (HPB) Surgical Clinic Serving Old Dhaka Communities"
    },
    "wari": {
      "label": "Multidisciplinary HPB Treatment in Wari",
      "tooltip": "Unified liver and pancreatic care in Wari",
      "title": "Multidisciplinary HPB Treatment & Surgical Solutions for Wari Residents"
    },
    "tejgaon": {
      "label": "HPB Trauma & Emergency Surgery in Tejgaon",
      "tooltip": "Emergency hepatobiliary trauma surgery in Tejgaon",
      "title": "HPB Trauma & Emergency Hepatobiliary Surgery by Dr. M Arefin in Tejgaon"
    },
    "rangpur-sadar": {
      "label": "Divisional HPB Referral Hub in Rangpur Sadar",
      "tooltip": "Northern HPB surgical transfers for Rangpur Sadar",
      "title": "Rangpur Sadar HPB Referral Hub for Advanced Hepatobiliary Surgery in Dhaka"
    },
    "chattogram": {
      "label": "Senior HPB Surgeon Consult in Chattogram",
      "tooltip": "Senior HPB surgical reviews for Chattogram",
      "title": "Senior Hepatobiliary (HPB) Surgeon Consultations for Chattogram Patients"
    },
    "sylhet": {
      "label": "International-Standard HPB Care in Sylhet",
      "tooltip": "World-class hepatobiliary procedures for Sylhet",
      "title": "International-Standard Hepatobiliary Surgery for Sylhet Patients by Dr. M Arefin"
    },
    "khulna": {
      "label": "Advanced HPB Operation Access in Khulna",
      "tooltip": "Definitive HPB operation pipeline for Khulna",
      "title": "Advanced Hepatobiliary Operations & HPB Care by Dr. M Arefin for Khulna"
    },
    "rajshahi": {
      "label": "Specialized HPB Surgical Service in Rajshahi",
      "tooltip": "Specialized tertiary HPB interventions for Rajshahi",
      "title": "Specialized HPB Surgical Services & Consultations for Rajshahi Division"
    }
  },
  "laparoscopic-surgery": {
    "dhanmondi": {
      "label": "Advanced Keyhole Surgery in Dhanmondi",
      "tooltip": "Advanced keyhole abdominal procedures in Dhanmondi",
      "title": "Advanced Keyhole & Laparoscopic Surgery by Dr. M Arefin in Dhanmondi, Dhaka"
    },
    "gulshan": {
      "label": "Minimally Invasive Surgery Clinic in Gulshan",
      "tooltip": "Minimal-incision cosmetic surgical care in Gulshan",
      "title": "Premier Minimally Invasive & Laparoscopic Surgery Clinic Serving Gulshan"
    },
    "uttara": {
      "label": "Laparoscopic Hernia Repair in Uttara",
      "tooltip": "TAPP and TEP hernia repairs in Uttara",
      "title": "Laparoscopic Hernia Repair (TEP/TAPP) Specialist Dr. M Arefin in Uttara"
    },
    "mirpur": {
      "label": "Keyhole Appendix & Gallbladder in Mirpur",
      "tooltip": "Emergency keyhole appendix removals in Mirpur",
      "title": "Keyhole Appendix & Gallbladder Laparoscopic Surgery for Mirpur Patients"
    },
    "mohakhali": {
      "label": "Single-Incision Laparoscopy in Mohakhali",
      "tooltip": "Single-incision laparoscopic options in Mohakhali",
      "title": "Single-Incision & Advanced Laparoscopic Surgery Specialist in Mohakhali"
    },
    "banani": {
      "label": "Fast-Track Laparoscopic Care in Banani",
      "tooltip": "Fast-track ERAS keyhole recovery in Banani",
      "title": "Fast-Track Laparoscopic Surgery & Recovery Clinic Serving Banani Residents"
    },
    "bashundhara": {
      "label": "Laparoscopic Abdominal Surgery in Bashundhara",
      "tooltip": "Diagnostic and operative laparoscopy in Bashundhara",
      "title": "Laparoscopic Abdominal Surgery & Diagnostic Laparoscopy for Bashundhara R/A"
    },
    "old-dhaka": {
      "label": "Affordable Keyhole Operation in Old Dhaka",
      "tooltip": "Affordable minimally invasive operations in Old Dhaka",
      "title": "Affordable Keyhole & Laparoscopic Surgical Operations for Old Dhaka Residents"
    },
    "wari": {
      "label": "Laparoscopic Cholecystectomy Specialist in Wari",
      "tooltip": "Gentle keyhole cholecystectomy care in Wari",
      "title": "Laparoscopic Cholecystectomy Specialist Dr. M Arefin Serving Wari Community"
    },
    "tejgaon": {
      "label": "Keyhole Hernia & Wall Repair in Tejgaon",
      "tooltip": "Pre-peritoneal keyhole hernia repair in Tejgaon",
      "title": "Keyhole Hernia & Abdominal Wall Reconstruction by Dr. M Arefin in Tejgaon"
    },
    "rangpur-sadar": {
      "label": "Laparoscopic Surgery Referral in Rangpur Sadar",
      "tooltip": "Modern laparoscopic surgery access for Rangpur Sadar",
      "title": "Rangpur Sadar Referral for Modern Laparoscopic & Keyhole Surgery in Dhaka"
    },
    "chattogram": {
      "label": "Complex Laparoscopic Consult in Chattogram",
      "tooltip": "Complex keyhole surgical consults for Chattogram",
      "title": "Complex Laparoscopic & Minimally Invasive Surgery Consultations for Chattogram"
    },
    "sylhet": {
      "label": "Minimally Invasive Hernia Care in Sylhet",
      "tooltip": "Tension-free keyhole hernia care for Sylhet",
      "title": "Minimally Invasive Laparoscopic Hernia Care for Sylhet Patients by Dr. M Arefin"
    },
    "khulna": {
      "label": "Precision Laparoscopic Operation in Khulna",
      "tooltip": "Precision low-infection keyhole surgery for Khulna",
      "title": "Precision Laparoscopic Operations & Minimally Invasive Surgery for Khulna"
    },
    "rajshahi": {
      "label": "Expert Laparoscopic Surgeon in Rajshahi",
      "tooltip": "Two decades of laparoscopic mastery for Rajshahi",
      "title": "Expert Laparoscopic Surgeon Dr. M Arefin Providing Care for Rajshahi Patients"
    }
  },
  "liver-transplant-coordination": {
    "dhanmondi": {
      "label": "Liver Transplant Assessment in Dhanmondi",
      "tooltip": "Pre-transplant evaluation and MELD optimization in Dhanmondi",
      "title": "Comprehensive Liver Transplant Assessment & Coordination by Dr. M Arefin in Dhanmondi"
    },
    "gulshan": {
      "label": "International Transplant Liaison in Gulshan",
      "tooltip": "Overseas living donor transplant coordination in Gulshan",
      "title": "International Liver Transplant Liaison & Evaluation Services Serving Gulshan"
    },
    "uttara": {
      "label": "End-Stage Liver Disease Care in Uttara",
      "tooltip": "End-stage cirrhosis clinical guidance in Uttara",
      "title": "End-Stage Liver Disease & Transplant Evaluation for Uttara Residents"
    },
    "mirpur": {
      "label": "Liver Donor Evaluation Clinic in Mirpur",
      "tooltip": "Living liver donor screening in Mirpur",
      "title": "Living Liver Donor Evaluation & Transplant Counseling for Mirpur Families"
    },
    "mohakhali": {
      "label": "Cirrhosis & Transplant Referral in Mohakhali",
      "tooltip": "Pre-transplant stabilization protocols in Mohakhali",
      "title": "Advanced Cirrhosis & Liver Transplant Referral Pathway in Mohakhali, Dhaka"
    },
    "banani": {
      "label": "Post-Transplant Surgical Follow-up in Banani",
      "tooltip": "Post-transplant surgical monitoring in Banani",
      "title": "Post-Transplant Surgical Follow-up & Biliary Care Serving Banani Residents"
    },
    "bashundhara": {
      "label": "Transplant Suitability Evaluation in Bashundhara",
      "tooltip": "Milan criteria transplant evaluations in Bashundhara",
      "title": "Liver Transplant Suitability & MELD Score Evaluation for Bashundhara Families"
    },
    "old-dhaka": {
      "label": "Affordable Transplant Guidance in Old Dhaka",
      "tooltip": "Transparent transplant workup counseling in Old Dhaka",
      "title": "Affordable Liver Transplant Guidance & Workup by Dr. M Arefin in Old Dhaka"
    },
    "wari": {
      "label": "Hepatic Failure Management in Wari",
      "tooltip": "Liver failure bridging management in Wari",
      "title": "Hepatic Failure Management & Transplant Coordination for Wari Residents"
    },
    "tejgaon": {
      "label": "Pre-Transplant Workup Clinic in Tejgaon",
      "tooltip": "Comprehensive pre-transplant workup in Tejgaon",
      "title": "Pre-Transplant Medical & Surgical Workup Clinic by Dr. M Arefin in Tejgaon"
    },
    "rangpur-sadar": {
      "label": "Transplant Coordination Referral in Rangpur Sadar",
      "tooltip": "Liver transplant guidance for Rangpur Sadar",
      "title": "Rangpur Sadar Referral for Liver Transplant Counseling with Dr. M Arefin"
    },
    "chattogram": {
      "label": "Living Donor Transplant Consult in Chattogram",
      "tooltip": "Living-donor documentation counseling for Chattogram",
      "title": "Living Donor Liver Transplant Consultations for Chattogram Families in Dhaka"
    },
    "sylhet": {
      "label": "Overseas Transplant Pathway in Sylhet",
      "tooltip": "International transplant center links for Sylhet",
      "title": "Overseas Liver Transplant Pathway & Protocol Guidance for Sylhet Patients"
    },
    "khulna": {
      "label": "Cirrhosis Transplant Specialist in Khulna",
      "tooltip": "Early cirrhosis transplant assessments for Khulna",
      "title": "Cirrhosis & Liver Transplant Evaluation Specialist Dr. M Arefin for Khulna"
    },
    "rajshahi": {
      "label": "Hepatic Transplant Counseling in Rajshahi",
      "tooltip": "Hepatic transplant family counseling for Rajshahi",
      "title": "Hepatic Transplant Counseling & Pre-Surgical Review for Rajshahi Patients"
    }
  },
  "fatty-liver-management": {
    "dhanmondi": {
      "label": "NASH & Fatty Liver Clinic in Dhanmondi",
      "tooltip": "Non-invasive FibroScan liver evaluations in Dhanmondi",
      "title": "NASH & Fatty Liver Disease Clinical Management by Dr. M Arefin in Dhanmondi, Dhaka"
    },
    "gulshan": {
      "label": "Metabolic Liver Health Clinic in Gulshan",
      "tooltip": "Executive metabolic liver reversal in Gulshan",
      "title": "Metabolic Fatty Liver Health & Reversal Clinic by Dr. M Arefin Serving Gulshan"
    },
    "uttara": {
      "label": "Fatty Liver Reversal Program in Uttara",
      "tooltip": "Evidence-based steatosis reduction in Uttara",
      "title": "Comprehensive Fatty Liver Reversal & NASH Management for Uttara Residents"
    },
    "mirpur": {
      "label": "Fibrosis Screening & Liver Care in Mirpur",
      "tooltip": "Early liver fibrosis screening in Mirpur",
      "title": "Liver Fibrosis Screening & Fatty Liver Treatment for Mirpur Patients, Dhaka"
    },
    "mohakhali": {
      "label": "MASLD Steatohepatitis Care in Mohakhali",
      "tooltip": "Targeted MASLD steatohepatitis care in Mohakhali",
      "title": "MASLD & Steatohepatitis Specialist Consultations in Mohakhali Medical Hub"
    },
    "banani": {
      "label": "Executive Liver Wellness in Banani",
      "tooltip": "Comprehensive non-alcoholic liver checkups in Banani",
      "title": "Executive Fatty Liver Wellness & Lifestyle Medicine Serving Banani Residents"
    },
    "bashundhara": {
      "label": "Fatty Liver & Cirrhosis Prevention in Bashundhara",
      "tooltip": "Fatty liver cirrhosis prevention in Bashundhara",
      "title": "Fatty Liver Monitoring & Cirrhosis Prevention for Bashundhara R/A Families"
    },
    "old-dhaka": {
      "label": "Dietary Fatty Liver Treatment in Old Dhaka",
      "tooltip": "Practical dietary liver management in Old Dhaka",
      "title": "Dietary Fatty Liver Management & Health Guidance for Old Dhaka Community"
    },
    "wari": {
      "label": "Early Liver Steatosis Care in Wari",
      "tooltip": "Early hepatic steatosis treatment in Wari",
      "title": "Early Hepatic Steatosis & Fatty Liver Care for Wari Residents by Dr. M Arefin"
    },
    "tejgaon": {
      "label": "Elevated Liver Enzymes Clinic in Tejgaon",
      "tooltip": "Elevated liver enzyme diagnostics in Tejgaon",
      "title": "Elevated Liver Enzymes & Fatty Liver Diagnostic Clinic in Tejgaon, Dhaka"
    },
    "rangpur-sadar": {
      "label": "Fatty Liver Disease Assessment in Rangpur Sadar",
      "tooltip": "Structured fatty liver treatment for Rangpur Sadar",
      "title": "Rangpur Sadar Fatty Liver Disease Assessment & Treatment with Dr. M Arefin"
    },
    "chattogram": {
      "label": "NASH Progression Screening in Chattogram",
      "tooltip": "Progressive NASH screening for Chattogram",
      "title": "NASH Progression Screening & Fatty Liver Management for Chattogram Patients"
    },
    "sylhet": {
      "label": "Advanced Fatty Liver Therapy in Sylhet",
      "tooltip": "Cardiometabolic fatty liver therapy for Sylhet",
      "title": "Advanced Fatty Liver Therapy & Fibrosis Prevention Consultations for Sylhet"
    },
    "khulna": {
      "label": "Hepatic Steatosis Management in Khulna",
      "tooltip": "Metabolic hepatic steatosis assessments for Khulna",
      "title": "Hepatic Steatosis & Fatty Liver Clinical Care by Dr. M Arefin for Khulna"
    },
    "rajshahi": {
      "label": "Chronic Fatty Liver Care in Rajshahi",
      "tooltip": "Chronic fatty liver consultations for Rajshahi",
      "title": "Chronic Fatty Liver Disease Clinical Management for Rajshahi Division"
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
    const words = item.tooltip.split(" ").length;
    if (words < 4 || words > 7) errors.push("Word count out of range (4-7): " + words + " -> " + item.tooltip);
    if (labels.has(item.label)) errors.push("Duplicate label: " + item.label);
    if (tooltips.has(item.tooltip)) errors.push("Duplicate tooltip: " + item.tooltip);
    if (titles.has(item.title)) errors.push("Duplicate title: " + item.title);
    if (item.label.toLowerCase() === item.tooltip.toLowerCase()) errors.push("label === tooltip for " + s + " " + a);
    if (item.label.toLowerCase() === item.title.toLowerCase()) errors.push("label === title for " + s + " " + a);
    if (item.tooltip.toLowerCase() === item.title.toLowerCase()) errors.push("tooltip === title for " + s + " " + a);
    labels.add(item.label);
    tooltips.add(item.tooltip);
    titles.add(item.title);
  }
}

console.log("Total items processed:", count);
console.log("Unique labels:", labels.size);
console.log("Unique tooltips (4-7 words):", tooltips.size);
console.log("Unique titles:", titles.size);
if (errors.length > 0) {
  console.error("Errors found:", errors);
  process.exit(1);
} else {
  console.log("ALL 135 ITEMS ARE 100% UNIQUE, CONCISE, AND VALIDATED!");
}
