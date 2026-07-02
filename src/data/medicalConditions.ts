export interface Condition {
  id: string;
  name: string;
  category: string;
  severity: 'low' | 'moderate' | 'high' | 'critical';
  symptoms: string[];
  requiredSymptoms: number;
  description: string;
  recommendations: string[];
  whenToSeeDoctor: string;
  commonTreatments: string[];
}

export const SYMPTOM_CATEGORIES = {
  general: ['Fever', 'Fatigue', 'Weight loss', 'Weight gain', 'Chills', 'Night sweats', 'Loss of appetite', 'Malaise'],
  respiratory: ['Cough', 'Shortness of breath', 'Chest congestion', 'Wheezing', 'Sore throat', 'Runny nose', 'Stuffy nose', 'Sneezing', 'Chest tightness', 'Coughing up phlegm', 'Coughing up blood'],
  cardiovascular: ['Chest pain', 'Heart palpitations', 'Irregular heartbeat', 'Swelling in legs', 'High blood pressure', 'Low blood pressure', 'Cold hands and feet'],
  digestive: ['Nausea', 'Vomiting', 'Diarrhea', 'Constipation', 'Abdominal pain', 'Bloating', 'Heartburn', 'Loss of appetite', 'Blood in stool', 'Stomach cramps', 'Indigestion', 'Gas'],
  neurological: ['Headache', 'Dizziness', 'Confusion', 'Memory loss', 'Numbness', 'Tingling', 'Tremors', 'Seizures', 'Blurred vision', 'Sensitivity to light', 'Difficulty speaking'],
  musculoskeletal: ['Joint pain', 'Muscle pain', 'Back pain', 'Neck pain', 'Stiffness', 'Swelling', 'Weakness', 'Limited movement', 'Bone pain'],
  skin: ['Rash', 'Itching', 'Hives', 'Dry skin', 'Skin discoloration', 'Swelling', 'Bruising', 'Skin lesions', 'Hair loss'],
  psychological: ['Anxiety', 'Depression', 'Insomnia', 'Irritability', 'Mood swings', 'Difficulty concentrating', 'Restlessness', 'Panic attacks'],
  urinary: ['Frequent urination', 'Painful urination', 'Blood in urine', 'Urgent urination', 'Incontinence', 'Dark urine'],
  other: ['Swollen lymph nodes', 'Thirst', 'Dry mouth', 'Sensitivity to cold', 'Sensitivity to heat']
};

export const medicalConditions: Condition[] = [
  // Respiratory Conditions
  {
    id: 'common_cold',
    name: 'Common Cold',
    category: 'Respiratory',
    severity: 'low',
    symptoms: ['Runny nose', 'Stuffy nose', 'Sneezing', 'Sore throat', 'Cough', 'Mild fever', 'Fatigue', 'Headache'],
    requiredSymptoms: 3,
    description: 'A viral infection of the upper respiratory tract that typically resolves within 7-10 days.',
    recommendations: [
      'Get plenty of rest and sleep',
      'Stay hydrated with water, herbal tea, and clear broths',
      'Use saline nasal drops or sprays',
      'Gargle with warm salt water for sore throat',
      'Consider over-the-counter cold medications'
    ],
    whenToSeeDoctor: 'If symptoms last longer than 10 days, or if you have high fever, severe sinus pain, or difficulty breathing.',
    commonTreatments: ['Rest and fluids', 'Decongestants', 'Pain relievers (acetaminophen, ibuprofen)', 'Cough suppressants']
  },
  {
    id: 'influenza',
    name: 'Influenza (Flu)',
    category: 'Respiratory',
    severity: 'moderate',
    symptoms: ['High fever', 'Chills', 'Severe body aches', 'Fatigue', 'Dry cough', 'Sore throat', 'Headache', 'Runny nose', 'Muscle pain'],
    requiredSymptoms: 4,
    description: 'A contagious respiratory illness caused by influenza viruses, more severe than the common cold.',
    recommendations: [
      'Stay home and avoid contact with others',
      'Rest extensively to help your body fight the infection',
      'Drink plenty of fluids to prevent dehydration',
      'Consider antiviral medications if taken within 48 hours of symptoms',
      'Monitor for complications like pneumonia'
    ],
    whenToSeeDoctor: 'Seek immediate medical attention if you have difficulty breathing, chest pain, sudden dizziness, confusion, or severe vomiting.',
    commonTreatments: ['Antiviral medications (oseltamivir, zanamivir)', 'Fever reducers', 'Rest and hydration', 'Supportive care']
  },
  {
    id: 'bronchitis',
    name: 'Acute Bronchitis',
    category: 'Respiratory',
    severity: 'moderate',
    symptoms: ['Persistent cough', 'Coughing up phlegm', 'Chest tightness', 'Shortness of breath', 'Low-grade fever', 'Fatigue', 'Wheezing'],
    requiredSymptoms: 4,
    description: 'Inflammation of the bronchial tubes, often following a cold or respiratory infection.',
    recommendations: [
      'Rest and avoid smoking or secondhand smoke',
      'Use a humidifier or breathe in steam',
      'Drink plenty of fluids to thin mucus',
      'Avoid lung irritants like dust and strong fumes',
      'Consider over-the-counter cough medicines'
    ],
    whenToSeeDoctor: 'If cough lasts more than 3 weeks, prevents sleep, produces blood, or is accompanied by fever above 100.4 F.',
    commonTreatments: ['Rest and fluids', 'Cough medicine', 'Bronchodilators', 'Antibiotics (only if bacterial)']
  },
  {
    id: 'pneumonia',
    name: 'Pneumonia',
    category: 'Respiratory',
    severity: 'high',
    symptoms: ['High fever', 'Cough with phlegm', 'Shortness of breath', 'Chest pain', 'Fatigue', 'Chills', 'Nausea', 'Confusion (in older adults)', 'Rapid heartbeat'],
    requiredSymptoms: 5,
    description: 'An infection that inflames air sacs in one or both lungs, potentially filling them with fluid.',
    recommendations: [
      'Seek medical attention promptly - this is a serious condition',
      'Take all prescribed medications exactly as directed',
      'Get plenty of rest',
      'Drink fluids to prevent dehydration',
      'Follow up with your doctor as recommended'
    ],
    whenToSeeDoctor: 'Immediate medical attention required. Call emergency services if experiencing severe breathing difficulty, persistent chest pain, or confusion.',
    commonTreatments: ['Antibiotics (for bacterial pneumonia)', 'Antiviral medications', 'Fever reducers', 'Hospitalization in severe cases', 'Oxygen therapy']
  },
  {
    id: 'asthma',
    name: 'Asthma',
    category: 'Respiratory',
    severity: 'moderate',
    symptoms: ['Shortness of breath', 'Chest tightness', 'Wheezing', 'Coughing (especially at night)', 'Difficulty breathing', 'Rapid breathing'],
    requiredSymptoms: 3,
    description: 'A chronic condition where airways narrow and swell, producing extra mucus, making breathing difficult.',
    recommendations: [
      'Identify and avoid asthma triggers',
      'Use prescribed inhalers correctly',
      'Follow your asthma action plan',
      'Monitor peak flow if recommended',
      'Keep rescue inhaler accessible'
    ],
    whenToSeeDoctor: 'Seek emergency care if rescue inhaler does not relieve symptoms, lips or nails turn blue, or breathing becomes extremely difficult.',
    commonTreatments: ['Quick-relief inhalers (albuterol)', 'Controller medications (inhaled corticosteroids)', 'Allergy medications', 'Immunotherapy']
  },
  {
    id: 'allergies',
    name: 'Allergic Rhinitis (Hay Fever)',
    category: 'Respiratory',
    severity: 'low',
    symptoms: ['Sneezing', 'Runny nose', 'Stuffy nose', 'Itchy nose', 'Itchy eyes', 'Watery eyes', 'Cough', 'Fatigue', 'Headache'],
    requiredSymptoms: 4,
    description: 'An allergic response to allergens like pollen, dust mites, or pet dander causing cold-like symptoms.',
    recommendations: [
      'Avoid known allergens when possible',
      'Use air purifiers and keep windows closed during high pollen',
      'Shower after being outdoors',
      'Use hypoallergenic bedding',
      'Consider over-the-counter allergy medications'
    ],
    whenToSeeDoctor: 'If symptoms persist despite treatment, affect quality of life significantly, or lead to sinus infections.',
    commonTreatments: ['Antihistamines', 'Nasal corticosteroids', 'Decongestants', 'Allergy shots (immunotherapy)']
  },
  {
    id: 'sinusitis',
    name: 'Acute Sinusitis',
    category: 'Respiratory',
    severity: 'moderate',
    symptoms: ['Facial pain/pressure', 'Stuffy nose', 'Thick nasal discharge', 'Headache', 'Fatigue', 'Cough', 'Fever', 'Loss of smell', 'Ear pressure'],
    requiredSymptoms: 4,
    description: 'Inflammation or swelling of the tissue lining the sinuses, often following a cold.',
    recommendations: [
      'Apply warm compresses to face',
      'Use saline nasal washes',
      'Stay hydrated',
      'Sleep with head elevated',
      'Avoid flying when congested'
    ],
    whenToSeeDoctor: 'If symptoms last more than 10 days, worsen after initial improvement, or include high fever and vision changes.',
    commonTreatments: ['Nasal decongestants', 'Saline irrigation', 'Nasal corticosteroids', 'Antibiotics (if bacterial)']
  },

  // Digestive Conditions
  {
    id: 'gastroenteritis',
    name: 'Gastroenteritis (Stomach Flu)',
    category: 'Digestive',
    severity: 'moderate',
    symptoms: ['Nausea', 'Vomiting', 'Diarrhea', 'Abdominal cramps', 'Low-grade fever', 'Fatigue', 'Loss of appetite', 'Muscle aches'],
    requiredSymptoms: 4,
    description: 'Inflammation of the stomach and intestines, usually caused by viral or bacterial infection.',
    recommendations: [
      'Stay hydrated with clear fluids or oral rehydration solutions',
      'Rest your stomach by avoiding solid foods initially',
      'Gradually reintroduce bland foods (BRAT diet)',
      'Avoid dairy, caffeine, and fatty foods',
      'Get plenty of rest'
    ],
    whenToSeeDoctor: 'If vomiting persists more than 2 days, diarrhea more than 3 days, signs of dehydration appear, or blood in stool.',
    commonTreatments: ['Fluid replacement', 'Antiemetics for vomiting', 'Antidiarrheal medications', 'IV fluids (severe cases)']
  },
  {
    id: 'gerd',
    name: 'GERD (Acid Reflux)',
    category: 'Digestive',
    severity: 'low',
    symptoms: ['Heartburn', 'Chest pain', 'Difficulty swallowing', 'Regurgitation', 'Sour taste in mouth', 'Chronic cough', 'Lump in throat sensation'],
    requiredSymptoms: 3,
    description: 'Chronic acid reflux where stomach acid frequently flows back into the esophagus.',
    recommendations: [
      'Avoid trigger foods (spicy, fatty, acidic, caffeine)',
      'Eat smaller meals more frequently',
      'Do not lie down after eating',
      'Elevate head of bed while sleeping',
      'Maintain healthy weight'
    ],
    whenToSeeDoctor: 'If symptoms occur more than twice weekly, difficulty swallowing, unexplained weight loss, or chest pain.',
    commonTreatments: ['Antacids', 'H2 blockers', 'Proton pump inhibitors', 'Lifestyle modifications']
  },
  {
    id: 'peptic_ulcer',
    name: 'Peptic Ulcer',
    category: 'Digestive',
    severity: 'moderate',
    symptoms: ['Burning stomach pain', 'Bloating', 'Nausea', 'Loss of appetite', 'Weight loss', 'Dark or bloody stools', 'Vomiting blood'],
    requiredSymptoms: 4,
    description: 'Open sores that develop on the inside lining of the stomach or upper portion of the small intestine.',
    recommendations: [
      'Avoid NSAIDs (aspirin, ibuprofen) unless prescribed',
      'Limit or avoid alcohol',
      'Quit smoking',
      'Eat smaller, more frequent meals',
      'Manage stress'
    ],
    whenToSeeDoctor: 'Seek immediate care if vomiting blood, passing black stools, feeling faint, or if pain is severe.',
    commonTreatments: ['Antibiotics (for H. pylori)', 'Proton pump inhibitors', 'H2 blockers', 'Antacids', 'Protective agents (sucralfate)']
  },
  {
    id: 'ibs',
    name: 'Irritable Bowel Syndrome (IBS)',
    category: 'Digestive',
    severity: 'low',
    symptoms: ['Abdominal pain', 'Bloating', 'Cramping', 'Diarrhea', 'Constipation', 'Gas', 'Mucus in stool', 'Feeling of incomplete evacuation'],
    requiredSymptoms: 4,
    description: 'A common disorder affecting the large intestine, causing abdominal discomfort and changing bowel habits.',
    recommendations: [
      'Identify and avoid trigger foods',
      'Eat regular, smaller meals',
      'Drink plenty of fluids daily',
      'Exercise regularly',
      'Manage stress through relaxation techniques'
    ],
    whenToSeeDoctor: 'If symptoms persist despite management, unexplained weight loss, rectal bleeding, or family history of colon cancer.',
    commonTreatments: ['Dietary changes', 'Fiber supplements', 'Antispasmodics', 'Antidepressants (low dose)', 'Probiotics']
  },
  {
    id: 'appendicitis',
    name: 'Appendicitis',
    category: 'Digestive',
    severity: 'critical',
    symptoms: ['Pain around navel moving to lower right abdomen', 'Abdominal swelling', 'Nausea', 'Vomiting', 'Low-grade fever', 'Loss of appetite', 'Inability to pass gas', 'Painful urination'],
    requiredSymptoms: 4,
    description: 'Inflammation of the appendix requiring emergency surgery. This is a medical emergency.',
    recommendations: [
      'Seek immediate emergency medical attention',
      'Do not eat or drink (for surgery preparation)',
      'Do not take pain relievers (can mask symptoms)',
      'Do not apply heat to abdomen',
      'Avoid laxatives or enemas'
    ],
    whenToSeeDoctor: 'IMMEDIATE EMERGENCY MEDICAL CARE REQUIRED. Call emergency services or go to the emergency room immediately.',
    commonTreatments: ['Emergency appendectomy (surgery)', 'Antibiotics', 'Pain management', 'IV fluids']
  },
  {
    id: 'gallstones',
    name: 'Gallstones',
    category: 'Digestive',
    severity: 'moderate',
    symptoms: ['Sudden intense pain in upper right abdomen', 'Pain in right shoulder', 'Nausea', 'Vomiting', 'Fever', 'Jaundice (yellowing of skin)', 'Clay-colored stools'],
    requiredSymptoms: 4,
    description: 'Hardened deposits of digestive fluid that can form in your gallbladder.',
    recommendations: [
      'Avoid fatty and fried foods',
      'Maintain healthy weight',
      'Seek medical evaluation if pain is severe',
      'Monitor for signs of infection',
      'Follow up with healthcare provider'
    ],
    whenToSeeDoctor: 'If abdominal pain is severe, accompanied by fever, jaundice, or persistent vomiting.',
    commonTreatments: ['Surgery (cholecystectomy)', 'Medications to dissolve stones', 'Lifestyle changes', 'Pain management']
  },

  // Cardiovascular Conditions
  {
    id: 'hypertension',
    name: 'Hypertension (High Blood Pressure)',
    category: 'Cardiovascular',
    severity: 'moderate',
    symptoms: ['Headache', 'Dizziness', 'Shortness of breath', 'Nosebleeds', 'Chest pain', 'Visual changes', 'Fatigue'],
    requiredSymptoms: 4,
    description: 'Blood pressure consistently at or above 130/80 mmHg, often called the "silent killer" as it may have no symptoms.',
    recommendations: [
      'Monitor blood pressure regularly',
      'Reduce sodium intake',
      'Exercise regularly (with doctor approval)',
      'Maintain healthy weight',
      'Manage stress',
      'Limit alcohol and quit smoking'
    ],
    whenToSeeDoctor: 'If blood pressure consistently reads above 130/80, or for severe headache, chest pain, vision problems, or difficulty breathing.',
    commonTreatments: ['Lifestyle modifications', 'Antihypertensive medications', 'ACE inhibitors', 'Beta-blockers', 'Diuretics']
  },
  {
    id: 'angina',
    name: 'Angina (Chest Pain)',
    category: 'Cardiovascular',
    severity: 'high',
    symptoms: ['Chest pain or pressure', 'Pain radiating to arm, jaw, or back', 'Shortness of breath', 'Fatigue', 'Dizziness', 'Nausea', 'Sweating'],
    requiredSymptoms: 4,
    description: 'Chest pain caused by reduced blood flow to the heart muscle, often signaling coronary artery disease.',
    recommendations: [
      'Stop activity and rest if chest pain occurs',
      'Take nitroglycerin if prescribed',
      'Seek emergency care if pain is new, severe, or persistent',
      'Avoid heavy exertion and extreme cold',
      'Take all heart medications as prescribed'
    ],
    whenToSeeDoctor: 'Seek emergency care if chest pain is new, severe, lasts more than a few minutes, or does not improve with rest or medication.',
    commonTreatments: ['Nitroglycerin', 'Beta-blockers', 'Calcium channel blockers', 'Statins', 'Medical procedures (angioplasty, bypass)']
  },
  {
    id: 'heart_attack',
    name: 'Myocardial Infarction (Heart Attack)',
    category: 'Cardiovascular',
    severity: 'critical',
    symptoms: ['Crushing chest pain', 'Pain radiating to left arm, jaw, back', 'Shortness of breath', 'Cold sweat', 'Nausea', 'Fatigue', 'Lightheadedness', 'Anxiety', 'Irregular heartbeat'],
    requiredSymptoms: 5,
    description: 'MEDICAL EMERGENCY: Blood flow to part of the heart is blocked, causing heart muscle damage.',
    recommendations: [
      'Call 911 IMMEDIATELY - do not drive yourself',
      'Chew and swallow an aspirin if not allergic',
      'Unlock front door for emergency responders',
      'Sit or lie down comfortably',
      'Take nitroglycerin if prescribed'
    ],
    whenToSeeDoctor: 'IMMEDIATE EMERGENCY MEDICAL CARE REQUIRED. Call 911 or emergency services immediately.',
    commonTreatments: ['Emergency cardiac catheterization', 'Angioplasty and stenting', 'Clot-busting medications', 'Coronary bypass surgery', 'Cardiac rehabilitation']
  },

  // Neurological Conditions
  {
    id: 'migraine',
    name: 'Migraine',
    category: 'Neurological',
    severity: 'moderate',
    symptoms: ['Severe headache (often one-sided)', 'Throbbing pain', 'Nausea', 'Vomiting', 'Sensitivity to light', 'Sensitivity to sound', 'Visual disturbances (aura)', 'Dizziness'],
    requiredSymptoms: 4,
    description: 'A neurological condition causing intense, debilitating headaches often with other symptoms.',
    recommendations: [
      'Rest in a dark, quiet room',
      'Apply cold or warm compresses',
      'Stay hydrated',
      'Take migraine medication at onset',
      'Track triggers in a diary'
    ],
    whenToSeeDoctor: 'If migraines are new, frequency increases, pattern changes, extremely severe and sudden, or accompanied by neurological symptoms.',
    commonTreatments: ['Triptans', 'NSAIDs', 'Anti-nausea medications', 'Preventive medications', 'Lifestyle modifications']
  },
  {
    id: 'tension_headache',
    name: 'Tension Headache',
    category: 'Neurological',
    severity: 'low',
    symptoms: ['Dull, aching head pain', 'Tightness or pressure across forehead', 'Tenderness in scalp, neck, shoulders', 'Fatigue', 'Difficulty concentrating', 'Irritability'],
    requiredSymptoms: 3,
    description: 'The most common type of headache, often caused by stress, tension, or muscle strain.',
    recommendations: [
      'Apply heat or ice to head/neck',
      'Practice relaxation techniques',
      'Maintain good posture',
      'Stay hydrated',
      'Get adequate sleep',
      'Take breaks from screens'
    ],
    whenToSeeDoctor: 'If headaches occur frequently, worsen, disrupt daily life, or are accompanied by other neurological symptoms.',
    commonTreatments: ['OTC pain relievers', 'Stress management', 'Physical therapy', 'Massage', 'Relaxation techniques']
  },
  {
    id: 'stroke',
    name: 'Stroke',
    category: 'Neurological',
    severity: 'critical',
    symptoms: ['Sudden numbness (face, arm, leg - especially one side)', 'Confusion', 'Difficulty speaking', 'Trouble understanding', 'Vision problems', 'Dizziness', 'Severe headache', 'Loss of balance', 'Trouble walking'],
    requiredSymptoms: 4,
    description: 'MEDICAL EMERGENCY: Blood supply to part of the brain is interrupted or reduced.',
    recommendations: [
      'Call 911 IMMEDIATELY',
      'Note the time symptoms began',
      'Keep person lying down with head elevated',
      'Do not give food or drinks',
      'Monitor breathing and consciousness',
      'Remember FAST: Face drooping, Arm weakness, Speech difficulty, Time to call 911'
    ],
    whenToSeeDoctor: 'IMMEDIATE EMERGENCY MEDICAL CARE REQUIRED. Call 911 immediately - time is critical for treatment.',
    commonTreatments: ['Clot-busting medication (tPA) within 3-4.5 hours', 'Mechanical thrombectomy', 'Rehabilitation therapy', 'Antiplatelet medications', 'Blood thinners']
  },

  // Musculoskeletal Conditions
  {
    id: 'osteoarthritis',
    name: 'Osteoarthritis',
    category: 'Musculoskeletal',
    severity: 'low',
    symptoms: ['Joint pain', 'Stiffness (especially in morning)', 'Swelling', 'Decreased range of motion', 'Grating sensation', 'Bone spurs', 'Tenderness'],
    requiredSymptoms: 4,
    description: 'Degenerative joint disease where cartilage wears down over time, most common form of arthritis.',
    recommendations: [
      'Stay active with low-impact exercises',
      'Apply heat or cold to affected joints',
      'Maintain healthy weight',
      'Use assistive devices if needed',
      'Protect joints from overuse'
    ],
    whenToSeeDoctor: 'If joint symptoms interfere with daily activities, significant swelling, or sudden onset of symptoms.',
    commonTreatments: ['NSAIDs', 'Physical therapy', 'Corticosteroid injections', 'Joint replacement surgery (severe cases)', 'Topical pain relievers']
  },
  {
    id: 'rheumatoid_arthritis',
    name: 'Rheumatoid Arthritis',
    category: 'Musculoskeletal',
    severity: 'moderate',
    symptoms: ['Joint pain and swelling', 'Morning stiffness (>1 hour)', 'Fatigue', 'Fever', 'Weight loss', 'Symmetrical joint involvement', 'Joint warmth', 'Joint deformity'],
    requiredSymptoms: 5,
    description: 'An autoimmune disease causing chronic inflammation of joints and potentially affecting other organs.',
    recommendations: [
      'Work with a rheumatologist for treatment plan',
      'Stay physically active',
      'Use joint protection techniques',
      'Apply heat/cold for symptom relief',
      'Get adequate rest and manage stress'
    ],
    whenToSeeDoctor: 'If experiencing persistent joint pain, swelling, and morning stiffness, consult a rheumatologist promptly.',
    commonTreatments: ['DMARDs', 'Biologic agents', 'NSAIDs', 'Corticosteroids', 'Physical therapy', 'Surgery (severe cases)']
  },
  {
    id: 'lower_back_pain',
    name: 'Lower Back Pain',
    category: 'Musculoskeletal',
    severity: 'low',
    symptoms: ['Aching lower back', 'Stiffness', 'Muscle spasms', 'Pain radiating to buttock/leg', 'Difficulty standing straight', 'Limited flexibility', 'Pain worsening with movement'],
    requiredSymptoms: 4,
    description: 'Common condition affecting muscles, nerves, or structures of the lower back.',
    recommendations: [
      'Stay active - bed rest can worsen back pain',
      'Apply heat or cold compresses',
      'Practice good posture',
      'Use proper lifting techniques',
      'Sleep on a firm mattress',
      'Consider gentle stretching/yoga'
    ],
    whenToSeeDoctor: 'If pain follows injury, accompanied by fever, numbness/tingling in legs, bladder/bowel problems, or persists beyond a few weeks.',
    commonTreatments: ['Physical therapy', 'NSAIDs', 'Muscle relaxants', 'Heat/cold therapy', 'Exercise programs', 'Epidural injections (severe cases)']
  },

  // Infectious Diseases
  {
    id: 'urinary_tract_infection',
    name: 'Urinary Tract Infection (UTI)',
    category: 'Infectious',
    severity: 'moderate',
    symptoms: ['Painful urination', 'Frequent urination', 'Urgent need to urinate', 'Cloudy urine', 'Strong-smelling urine', 'Lower abdominal pain', 'Blood in urine', 'Fever'],
    requiredSymptoms: 4,
    description: 'An infection in any part of the urinary system, commonly affecting the bladder.',
    recommendations: [
      'Drink plenty of water to flush bacteria',
      'Avoid irritants (caffeine, alcohol, spicy food)',
      'Use heating pad for abdominal discomfort',
      'Urinate when you feel the urge',
      'Complete full course of prescribed antibiotics'
    ],
    whenToSeeDoctor: 'If symptoms persist, fever develops, back/side pain, or symptoms return after treatment. Seek immediate care if signs of kidney infection.',
    commonTreatments: ['Antibiotics', 'Pain relievers', 'Increased fluid intake', 'Urinary analgesics', 'Prophylactic antibiotics (recurrent UTIs)']
  },
  {
    id: 'strep_throat',
    name: 'Strep Throat',
    category: 'Infectious',
    severity: 'moderate',
    symptoms: ['Severe sore throat', 'Difficulty swallowing', 'Fever', 'Swollen lymph nodes', 'White patches on tonsils', 'Headache', 'Nausea', 'Skin rash'],
    requiredSymptoms: 4,
    description: 'A bacterial infection of the throat and tonsils caused by group A Streptococcus.',
    recommendations: [
      'Get tested promptly for accurate diagnosis',
      'Stay home until fever-free for 24 hours after starting antibiotics',
      'Gargle with warm salt water',
      'Stay hydrated',
      'Use throat lozenges for comfort'
    ],
    whenToSeeDoctor: 'If sore throat is severe, accompanied by fever above 101 F, difficulty swallowing, or symptoms do not improve within 48 hours of antibiotic treatment.',
    commonTreatments: ['Antibiotics (penicillin, amoxicillin)', 'Pain relievers', 'Rest and fluids', 'Gargling with salt water']
  },

  // Endocrine/Metabolic
  {
    id: 'diabetes_type2',
    name: 'Type 2 Diabetes',
    category: 'Endocrine',
    severity: 'moderate',
    symptoms: ['Increased thirst', 'Frequent urination', 'Increased hunger', 'Fatigue', 'Blurred vision', 'Slow-healing sores', 'Frequent infections', 'Weight loss', 'Numbness in hands/feet'],
    requiredSymptoms: 4,
    description: 'A chronic condition affecting how your body metabolizes sugar (glucose).',
    recommendations: [
      'Monitor blood sugar regularly',
      'Follow a balanced diet low in refined sugars',
      'Exercise regularly',
      'Maintain healthy weight',
      'Take medications as prescribed',
      'Monitor for complications'
    ],
    whenToSeeDoctor: 'If experiencing symptoms of diabetes, for regular monitoring, or if blood sugar is consistently high or low. Seek immediate care for symptoms of diabetic ketoacidosis.',
    commonTreatments: ['Lifestyle modifications', 'Metformin', 'Other oral medications', 'Insulin therapy', 'Blood sugar monitoring']
  },
  {
    id: 'hypothyroidism',
    name: 'Hypothyroidism',
    category: 'Endocrine',
    severity: 'low',
    symptoms: ['Fatigue', 'Weight gain', 'Increased sensitivity to cold', 'Dry skin', 'Hair loss', 'Constipation', 'Depression', 'Muscle weakness', 'Slowed heart rate', 'Memory problems'],
    requiredSymptoms: 5,
    description: 'An underactive thyroid gland that does not produce enough thyroid hormone.',
    recommendations: [
      'Take thyroid medication consistently and correctly',
      'Have thyroid levels checked regularly',
      'Report any symptoms to your doctor',
      'Maintain a balanced diet',
      'Be patient - symptom improvement takes weeks to months'
    ],
    whenToSeeDoctor: 'If experiencing persistent symptoms, medication may need adjustment. Seek immediate care for severe symptoms like extreme fatigue, very low heart rate, or confusion.',
    commonTreatments: ['Levothyroxine (synthetic thyroid hormone)', 'Regular monitoring', 'Dose adjustments', 'Long-term management']
  },
  {
    id: 'hyperthyroidism',
    name: 'Hyperthyroidism',
    category: 'Endocrine',
    severity: 'moderate',
    symptoms: ['Rapid heartbeat', 'Weight loss', 'Increased appetite', 'Nervousness', 'Tremor', 'Sweating', 'Heat intolerance', 'Frequent bowel movements', 'Fatigue', 'Sleep difficulties'],
    requiredSymptoms: 5,
    description: 'An overactive thyroid gland producing excess thyroid hormone.',
    recommendations: [
      'Follow treatment plan carefully',
      'Monitor for medication side effects',
      'Report any changes in symptoms',
      'Avoid excessive iodine intake',
      'Manage stress and get adequate rest'
    ],
    whenToSeeDoctor: 'If experiencing rapid or irregular heartbeat, chest pain, shortness of breath, or severe symptoms of thyroid storm (fever, very rapid heart rate).',
    commonTreatments: ['Antithyroid medications', 'Radioactive iodine', 'Beta-blockers', 'Surgery (thyroidectomy)', 'Lifelong thyroid hormone replacement (after treatment)']
  },

  // Mental Health
  {
    id: 'anxiety_disorder',
    name: 'Generalized Anxiety Disorder',
    category: 'Mental Health',
    severity: 'moderate',
    symptoms: ['Excessive worry', 'Restlessness', 'Fatigue', 'Difficulty concentrating', 'Muscle tension', 'Sleep disturbances', 'Irritability', 'Sweating', 'Trembling', 'Nausea'],
    requiredSymptoms: 4,
    description: 'Excessive, ongoing anxiety and worry that interferes with daily activities.',
    recommendations: [
      'Practice relaxation techniques (deep breathing, meditation)',
      'Exercise regularly',
      'Limit caffeine and alcohol',
      'Maintain regular sleep schedule',
      'Consider therapy or counseling',
      'Stay connected with support network'
    ],
    whenToSeeDoctor: 'If anxiety interferes with daily life, causes panic attacks, leads to depression, or if you have thoughts of self-harm.',
    commonTreatments: ['Cognitive behavioral therapy (CBT)', 'Anti-anxiety medications', 'Antidepressants', 'Mindfulness training', 'Support groups']
  },
  {
    id: 'depression',
    name: 'Major Depressive Disorder',
    category: 'Mental Health',
    severity: 'moderate',
    symptoms: ['Persistent sadness', 'Loss of interest in activities', 'Fatigue', 'Sleep changes', 'Appetite/weight changes', 'Feelings of worthlessness', 'Difficulty concentrating', 'Social withdrawal', 'Thoughts of death or suicide'],
    requiredSymptoms: 5,
    description: 'A mood disorder causing persistent feelings of sadness, loss of interest, affecting daily functioning.',
    recommendations: [
      'Seek professional help - depression is treatable',
      'Stay connected with supportive people',
      'Exercise regularly even if you do not feel like it',
      'Set small, achievable daily goals',
      'Avoid isolation and major decisions during episodes',
      'If you have thoughts of self-harm, seek immediate help'
    ],
    whenToSeeDoctor: 'Seek help if symptoms persist beyond two weeks, significantly impact daily life, or if having thoughts of self-harm or suicide. Call 988 (Suicide and Crisis Lifeline) if in crisis.',
    commonTreatments: ['Psychotherapy', 'Antidepressant medications', 'Combination therapy', 'Lifestyle changes', 'Support groups', 'Crisis intervention if needed']
  },
  {
    id: 'insomnia',
    name: 'Insomnia',
    category: 'Mental Health',
    severity: 'low',
    symptoms: ['Difficulty falling asleep', 'Difficulty staying asleep', 'Waking too early', 'Daytime fatigue', 'Irritability', 'Difficulty concentrating', 'Mood disturbances', 'Worrying about sleep'],
    requiredSymptoms: 4,
    description: 'Persistent difficulty falling asleep or staying asleep despite adequate opportunity to sleep.',
    recommendations: [
      'Maintain consistent sleep schedule',
      'Create comfortable sleep environment',
      'Avoid screens before bedtime',
      'Limit caffeine, especially after noon',
      'Exercise regularly but not close to bedtime',
      'Practice relaxation techniques'
    ],
    whenToSeeDoctor: 'If insomnia persists for more than a month, significantly impacts daily functioning, or occurs with other symptoms.',
    commonTreatments: ['Cognitive behavioral therapy for insomnia (CBT-I)', 'Sleep hygiene improvements', 'Relaxation techniques', 'Prescription sleep aids (short-term)', 'Treating underlying conditions']
  },

  // Skin Conditions
  {
    id: 'eczema',
    name: 'Atopic Dermatitis (Eczema)',
    category: 'Skin',
    severity: 'low',
    symptoms: ['Dry skin', 'Itching (often severe)', 'Red/inflamed skin', 'Dark-colored patches', 'Cracked skin', 'Oozing or crusting', 'Thickened skin', 'Swelling'],
    requiredSymptoms: 4,
    description: 'A condition causing inflamed, itchy, cracked, and rough skin.',
    recommendations: [
      'Moisturize frequently with thick creams or ointments',
      'Avoid known triggers (soaps, detergents, allergens)',
      'Use gentle, fragrance-free products',
      'Take short, lukewarm showers',
      'Avoid scratching - keep nails trimmed',
      'Use a humidifier in dry environments'
    ],
    whenToSeeDoctor: 'If symptoms interfere with daily life or sleep, signs of infection (yellow crust, heat, pain), or over-the-counter treatments not effective.',
    commonTreatments: ['Emollients and moisturizers', 'Topical corticosteroids', 'Topical calcineurin inhibitors', 'Antihistamines (for itching)', 'Phototherapy', 'Biologics (severe cases)']
  },
  {
    id: 'contact_dermatitis',
    name: 'Contact Dermatitis',
    category: 'Skin',
    severity: 'low',
    symptoms: ['Red rash', 'Itching', 'Dry, cracked skin', 'Bumps and blisters', 'Swelling', 'Tenderness', 'Burning sensation'],
    requiredSymptoms: 4,
    description: 'Skin reaction caused by contact with allergens or irritants.',
    recommendations: [
      'Identify and avoid the cause',
      'Wash the area thoroughly if recently exposed',
      'Apply cool, wet compresses',
      'Avoid scratching',
      'Protect hands with gloves if needed',
      'Use barrier creams'
    ],
    whenToSeeDoctor: 'If rash covers large area, affects face or genitals, shows signs of infection, or does not improve with self-care.',
    commonTreatments: ['Avoiding triggers', 'Topical corticosteroids', 'Oral antihistamines', 'Barrier creams', 'Moisturizers', 'Wet compresses']
  },

  // Other Common Conditions
  {
    id: 'anemia',
    name: 'Iron Deficiency Anemia',
    category: 'Blood',
    severity: 'low',
    symptoms: ['Fatigue', 'Weakness', 'Pale skin', 'Shortness of breath', 'Dizziness', 'Headache', 'Cold hands and feet', 'Brittle nails', 'Unusual cravings (pica)'],
    requiredSymptoms: 5,
    description: 'Lack of sufficient healthy red blood cells due to inadequate iron.',
    recommendations: [
      'Include iron-rich foods in diet (red meat, leafy greens, beans)',
      'Enhance iron absorption with vitamin C',
      'Avoid substances that reduce iron absorption (tea, coffee with meals)',
      'Take iron supplements as directed',
      'Have iron levels monitored'
    ],
    whenToSeeDoctor: 'If experiencing symptoms, heavy menstrual bleeding, or if supplements do not improve symptoms. Investigate underlying causes.',
    commonTreatments: ['Iron supplements', 'Dietary changes', 'Treating underlying causes', 'IV iron (severe cases)', 'Blood transfusion (rare, severe cases)']
  },
  {
    id: 'dehydration',
    name: 'Dehydration',
    category: 'General',
    severity: 'moderate',
    symptoms: ['Extreme thirst', 'Dry mouth', 'Dark urine', 'Infrequent urination', 'Fatigue', 'Dizziness', 'Confusion', 'Headache', 'Muscle weakness'],
    requiredSymptoms: 4,
    description: 'Occurs when you use or lose more fluid than you take in.',
    recommendations: [
      'Drink water regularly throughout the day',
      'Increase fluid intake in hot weather or during exercise',
      'Avoid excessive alcohol and caffeine',
      'Eat water-rich fruits and vegetables',
      'Monitor urine color - pale yellow is healthy'
    ],
    whenToSeeDoctor: 'If severe dehydration (rapid heartbeat, very dry skin, confusion, fainting), unable to keep fluids down, or dehydration in young children or elderly.',
    commonTreatments: ['Oral rehydration', 'IV fluids (severe cases)', 'Electrolyte replacement', 'Treatment of underlying cause']
  },
  {
    id: 'conjunctivitis',
    name: 'Pink Eye (Conjunctivitis)',
    category: 'Eye',
    severity: 'low',
    symptoms: ['Redness in eye', 'Itchy eyes', 'Eye discharge', 'Excessive tearing', 'Burning eyes', 'Sensitivity to light', 'Blurred vision', 'Crusty eyelids'],
    requiredSymptoms: 4,
    description: 'Inflammation or infection of the transparent membrane lining the eyelid.',
    recommendations: [
      'Practice good hygiene to prevent spread',
      'Avoid touching or rubbing eyes',
      'Use clean towels and washcloths',
      'Remove contact lenses until cleared',
      'Apply warm or cold compresses'
    ],
    whenToSeeDoctor: 'If symptoms are severe, pain in eye, vision changes, symptoms do not improve, or if caused by foreign object or chemical exposure.',
    commonTreatments: ['Artificial tears', 'Antibiotic eye drops/ointment (bacterial)', 'Antiviral medications (viral)', 'Antihistamines (allergic)', 'Warm compresses']
  }
];

export function getAllSymptoms(): string[] {
  const symptoms = new Set<string>();
  medicalConditions.forEach(condition => {
    condition.symptoms.forEach(symptom => symptoms.add(symptom));
  });
  return Array.from(symptoms).sort();
}

export function getSymptomsByCategory(): Record<string, string[]> {
  const allSymptoms = getAllSymptoms();
  const categorized: Record<string, string[]> = {};

  Object.entries(SYMPTOM_CATEGORIES).forEach(([category, categorySymptoms]) => {
    categorized[category] = categorySymptoms.filter(s => allSymptoms.includes(s));
  });

  const categorizedSymptoms = new Set(Object.values(categorized).flat());
  categorized[' uncategorized'] = allSymptoms.filter(s => !categorizedSymptoms.has(s));

  return categorized;
}
