// Question bank split into sections that follow the source files.
// Each subject keeps the same { mcq: [...], tf: [...] } shape; questionSections
// says which slice of those two arrays belongs to which section.
const questionBank = {
    pediatricNursing: {
        mcq: [
        {
            question: "Nursing interventions for β-thalassemia include all EXCEPT:",
            options: ["Promoting infection prevention", "Monitoring for transfusion reactions", "Encouraging physical therapy and rest", "Administering aspirin to reduce iron overload"],
            answer: "Administering aspirin to reduce iron overload"
        },
        {
            question: "Precipitating factor or trigger of sickle cell crises is:",
            options: ["Hypoxia", "Alkalosis", "Hypertension", "Fluid overload"],
            answer: "Hypoxia"
        },
        {
            question: "Vaso-occlusive crises can result in a variety of skeletal problems. One of the most frequent is:",
            options: ["Kyphosis", "Osteoporosis", "Dactylitis", "Bone marrow hyperplasia"],
            answer: "Dactylitis",
            repeatCount: 6,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Final 2025 (First term)", "Final 2025 (Second term)", "Mid-Term 2026 (First term)", "First Pediatrics Theory Quiz 2026", "Neonatal examination paper"]
        },
        {
            question: "Vaso-occlusive crises can result in a variety of skeletal problems. One of the more frequent is................, which occurs primarily in young children ages 6 months to 2 years.",
            options: ["Bone marrow hyperplasia", "Dactylitis", "Osteoporosis", "Kyphosis"],
            answer: "Dactylitis",
            repeatCount: 6,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Final 2025 (First term)", "Final 2025 (Second term)", "Mid-Term 2026 (First term)", "First Pediatrics Theory Quiz 2026", "Neonatal examination paper"]
        },
        {
            question: "The important aim of treatment plan for children with sickle cell anemia is:",
            options: ["Adequate oxygenation & hemodilution", "Balanced diet", "Regular exercises", "Psychotherapy"],
            answer: "Adequate oxygenation & hemodilution"
        },
        {
            question: "The most life-threatening complication that occurs in children with hemophilia is:",
            options: ["Epistaxis", "Intracranial hemorrhage", "Hemarthroses", "Abdominal bleeding"],
            answer: "Intracranial hemorrhage"
        },
        {
            question: "It hemorrhages into the joint cavities, especially elbows, knees, and ankles, with joint stiffness, warmth, redness, swelling, and severe pain:",
            options: ["Hematopoiesis", "Hematoma", "Hemarthrosis", "Hemochromatosis"],
            answer: "Hemarthrosis"
        },
        {
            question: "For relieving symptoms in vaso-occlusive crises in children with sickle cell anemia, the nurse should apply:",
            options: ["Dry compresses", "Warm compresses", "Anticoagulant application", "Cold compresses"],
            answer: "Warm compresses"
        },
        {
            question: "The most common manifestations of β-Thalassemia Major are the following EXCEPT:",
            options: ["Markedly enlarged spleen", "Decrease ferritin level", "Enlarged head and maxilla", "Hemosiderosis"],
            answer: "Decrease ferritin level"
        },
        {
            question: "The severity of hemophilia depends on:",
            options: ["Gender of patient", "Clotting factor activity", "Age at diagnosis", "Vitamin K intake"],
            answer: "Clotting factor activity",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Mid-Term 2026 (First term)"]
        },
        {
            question: "Select the options that simulate the formation of antibodies:",
            options: ["Antibiotic", "Antibodies", "Antibiol", "Antigen"],
            answer: "Antigen"
        },
        {
            question: "One of the following type of immunity in which antibodies produced after recovery from sickness:",
            options: ["Artificial passive immunity", "Natural active immunity", "Natural passive immunity", "Artificial active immunity"],
            answer: "Natural active immunity"
        },
        {
            question: "Antibodies produced after recovery from sickness.",
            options: ["Natural active immunity", "Natural passive immunity", "Artificial active immunity", "Artificial passive immunity"],
            answer: "Natural active immunity",
            repeatCount: 5,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Final 2024 (Summer)", "Final 2025 (First term)", "Mid-Term 2026 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "The most important vitamin in treatment of measles is:",
            options: ["Vitamin D", "Vitamin B", "Vitamin C", "Vitamin A"],
            answer: "Vitamin A",
            repeatCount: 4,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Final 2024 (Summer)", "Mid-Term 2026 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "The most important vitamin in treatment of measles.",
            options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
            answer: "Vitamin A",
            repeatCount: 4,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Final 2024 (Summer)", "Mid-Term 2026 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "One of the following type of immunity in which antibodies produced as a result from vaccination is known as:",
            options: ["Artificial active immunity", "Natural active immunity", "Natural passive immunity", "Artificial passive immunity"],
            answer: "Artificial active immunity"
        },
        {
            question: "Antibodies produced as a result from vaccination is known as",
            options: ["Natural active immunity", "Natural passive immunity", "Artificial active immunity", "Artificial passive immunity"],
            answer: "Artificial active immunity",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Final 2025 (Second term)"]
        },
        {
            question: "It is the time that elapses between the invasion of microorganism and the appearance of signs and symptoms of the disease:",
            options: ["Transmission period", "Incubation period", "Communicable period", "Invasion period"],
            answer: "Incubation period",
            repeatCount: 5,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Quizzes 2025 (Second term)", "Mid-Term 2024 (Summer)", "Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "The time that elapses between the invasion of microorganism and the appearance of signs and symptoms of the disease",
            options: ["Communicability period", "Incubation period", "Latent period", "None"],
            answer: "Incubation period",
            repeatCount: 8,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Quizzes 2025 (Second term)", "Mid-Term 2024 (Summer)", "Mid-term 2024 (Second term)", "Quizzes 2022", "Final 2024 (Summer)", "Final Summer Pediatric 2025", "Neonatal examination paper"]
        },
        {
            question: "The most common communicable disease caused by bacteria:",
            options: ["Measles", "German Measles", "Diphtheria", "Typhoid"],
            answer: "Diphtheria",
            repeatCount: 4,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Rash highly pruritic begins as macule, rapidly progresses to papule and then vesicle in:",
            options: ["Rubella", "Measles", "Chicken pox", "Mumps"],
            answer: "Chicken pox",
            repeatCount: 5,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Mid-Term 2024 (Summer)", "Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Rash highly pruritic begins as macule, rapidly progresses to papule and then",
            options: ["Chicken pox", "Rubella", "Measles", "Rubeola"],
            answer: "Chicken pox",
            repeatCount: 5,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Mid-Term 2024 (Summer)", "Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "After a vaginal birth, a preterm neonate is to receive oxygen via mask. While administering the oxygen, the nurse would place the neonate in the:",
            options: ["Left side, with the neck slightly flexed", "Abdomen, with the head down", "Back, with the neck slightly extended", "Back, with the head turned to the left side"],
            answer: "Back, with the neck slightly extended"
        },
        {
            question: "The following signs indicate that the infant is sick:",
            options: ["Birth weight of 1500 g (or less)", "Delivery by Caesarean section", "Apnoea", "Preterm delivery"],
            answer: "Apnoea"
        },
        {
            question: "Which intervention is not a treatment for RDS?",
            options: ["Oxygen administration", "Administration of surfactant", "Monitor blood glucose", "Thermoregulation"],
            answer: "Monitor blood glucose"
        },
        {
            question: "The importance of monitoring a high-risk infant is:",
            options: ["Obtain hospital records", "Detect problems", "Treat the neonate", "Reassure the parents"],
            answer: "Detect problems"
        },
        {
            question: "The first step in the management of a high-risk infant is:",
            options: ["Monitor the vital signs", "Identify the expected problem", "Take steps to prevent the problem", "Treat clinical problem as early as possible"],
            answer: "Identify the expected problem"
        },
        {
            question: "Assessment of a term neonate at 2 hours after birth reveals a heart rate of < 100 bpm, periods of apnea approximately 25 to 30 seconds, mild cyanosis around the mouth. The nurse notifies the health care provider based on the interpretation that these findings may be:",
            options: ["Intraventricular hemorrhage", "Epiglottitis", "Respiratory arrest", "Bronchial pneumonia"],
            answer: "Respiratory arrest"
        },
        {
            question: "Is the most common type of apnea among neonates:",
            options: ["Obstructed apnea", "Apnea of prematurity", "Mixed apnea", "Central apnea"],
            answer: "Mixed apnea",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Mid-term 2024 (Second term)"]
        },
        {
            question: "The correct technique for suctioning a newborn's mouth and nose is to:",
            options: ["Suction the nose first, then the mouth", "Suction deeply and aggressively to clear all fluids", "Avoid suctioning unless there is visible obstruction", "Suction the mouth first, then the nose"],
            answer: "Suction the mouth first, then the nose"
        },
        {
            question: "The Moro reflex is correctly elicited by:",
            options: ["Allowing the infant's head to drop back slightly (simulating a sensation of falling)", "Stroking the side of the infant's mouth", "Placing pressure on the infant's palms"],
            answer: "Allowing the infant's head to drop back slightly (simulating a sensation of falling)"
        },
        {
            question: "To prevent heat loss during immediate care, the nurse should:",
            options: ["Pre-warm towels and hats, use a preheated radiant warmer, and dry quickly", "Place the infant on a cold scale only for a moment", "Bathe the newborn immediately to remove vernix", "Keep the infant wrapped in a single dry blanket"],
            answer: "Pre-warm towels and hats, use a preheated radiant warmer, and dry quickly"
        },
        {
            question: "The Apgar score is assessed at 1 and 6 minutes of life. Which of the following is NOT a component of the Apgar score?",
            options: ["Heart rate", "Reflex irritability", "Blood pressure", "Respiratory effort"],
            answer: "Blood pressure"
        },
        {
            question: "Clinically, a portion of lung that collapsed is known as:",
            options: ["Respiratory acidosis", "Retractor", "Atelectasis", "Hypoxemia"],
            answer: "Atelectasis"
        },
        {
            question: "Which vital sign finding in a newborn requires immediate intervention?",
            options: ["Axillary temperature of 36.5°C (97.7°F)", "Blood pressure of 65/40 mmHg", "Respiratory rate of 70 breaths/min with grunting and nasal flaring", "Apical heart rate of 120 bpm while sleeping"],
            answer: "Respiratory rate of 70 breaths/min with grunting and nasal flaring",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Final 2025 (Second term)"]
        },
        {
            question: "The Ballard Scale (New Ballard Score) is used primarily to:",
            options: ["Determine birth weight percentiles", "Estimate gestational age based on neuromuscular and physical maturity", "Calculate caloric requirements", "Assess for signs of neonatal sepsis"],
            answer: "Estimate gestational age based on neuromuscular and physical maturity"
        },
        {
            question: "When assessing for jaundice, the nurse should:",
            options: ["Assume jaundice in the first 24 hours is physiologic", "Only be concerned if the face and chest are yellow", "Rely solely on visual inspection in daylight", "Check the sclera and press on the skin over a bony prominence (sternum) to assess for blanching and yellow color"],
            answer: "Check the sclera and press on the skin over a bony prominence (sternum) to assess for blanching and yellow color"
        },
        {
            question: "Milia are:",
            options: ["Large red pustules", "Small pinpoint white papules", "Yellow crusts", "Bluish nodules"],
            answer: "Small pinpoint white papules"
        },
        {
            question: "Small, white, pearl-like epidermal cysts on the newborn's face are called:",
            options: ["Neonatal acne", "Milia", "Erythema toxicum", "Milaria"],
            answer: "Milia"
        },
        {
            question: "The axillary temperature of a newborn should be maintained between:",
            options: ["36.5°C - 37.5°C (97.7°F - 99.5°F)", "38.0°C - 38.5°C (100.4°F - 101.3°F)", "37.5°C - 38.0°C (99.5°F - 100.4°F)", "35.5°C - 36.0°C (95.9°F - 96.8°F)"],
            answer: "36.5°C - 37.5°C (97.7°F - 99.5°F)"
        },
        {
            question: "The recommended best practice for umbilical cord clamping in a vigorous term newborn is to:",
            options: ["Delay clamping for at least 30-60 seconds", "Milk the cord towards the infant three times before clamping", "Delay clamping only if the infant is preterm", "Clamp and cut immediately (within 15 seconds)"],
            answer: "Delay clamping for at least 30-60 seconds"
        },
        {
            question: "The recommended method for drying the newborn is to:",
            options: ["Quickly wipe and then leave wet to promote bonding", "Use pre-warmed towels and dry thoroughly, especially the head", "Only dry if the baby appears cold", "Use cool towels to stimulate breathing"],
            answer: "Use pre-warmed towels and dry thoroughly, especially the head"
        },
        {
            question: "The nurse assesses a 15-hour-old infant and finds jaundice. The priority action the nurse needs to take:",
            options: ["Notify the health care provider of the finding", "Continue with normal newborn care", "Wait and assess the skin color when the infant is over 24 hours old", "Provide an extra feeding for the infant"],
            answer: "Notify the health care provider of the finding"
        },
        {
            question: "A neonate with RDS is receiving continuous positive airway pressure (CPAP). What assessment finding indicates a positive response to CPAP therapy?",
            options: ["Improved chest excursion and decreased work of breathing", "Increased retractions and nasal flaring", "Decreased oxygen saturation", "Presence of grunting during exhalation"],
            answer: "Improved chest excursion and decreased work of breathing",
            repeatCount: 3,
            repeatedIn: ["Quizzes 2025 (Second term)", "Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "................has previously been associated with enteral feedings in acutely ill or distressed infants.",
            options: ["TEF", "TTN", "NEC", "TOF"],
            answer: "NEC",
            repeatCount: 4,
            repeatedIn: ["Quizzes 2025 (Second term)", "Final 2024 (First term)", "Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: ".........is minimal enteral feeding with as little as 0.1 to 4 ml/kg of breast milk or preterm formula preventing mucosal atrophy and may be given by gavage as soon as the infant is medically stable.",
            options: ["Gavage Feeding", "NNS", "Trophic feeding", "Fortified feeding"],
            answer: "Trophic feeding",
            repeatCount: 4,
            repeatedIn: ["Quizzes 2025 (Second term)", "Final 2024 (First term)", "Final 2025 (First term)", "Neonatal examination paper"]
        },
        {
            question: "Preventing mucosal atrophy and may be given by gavage as soon as the infant is medically stable",
            options: ["NNS", "Gavage Feeding", "Trophic feeding", "Fortified feeding"],
            answer: "Trophic feeding",
            repeatCount: 5,
            repeatedIn: ["Quizzes 2025 (Second term)", "Final 2024 (First term)", "Final 2024 (Summer)", "Final 2025 (First term)", "Neonatal examination paper"]
        },
        {
            question: "The nurse's priority action immediately following the birth of a newborn is to:",
            options: ["Place the infant on the mother's chest for skin-to-skin contact", "Clamp and cut the umbilical cord", "Dry the infant thoroughly and stimulate crying", "Suction the mouth and nose with a bulb syringe"],
            answer: "Dry the infant thoroughly and stimulate crying",
            repeatCount: 3,
            repeatedIn: ["Quizzes 2025 (Second term)", "Mid-Term 2025 (First term)", "Midterm Exam Pediatric 2025-2026"]
        },
        {
            question: "A newborn's mother is alarmed to find small amounts of blood on her infant girl's diaper. Which explanation to the newborn's mother is most appropriate?",
            options: ["Some infants experience menstruation like bleeding", "The baby probably passed a small kidney stone", "It appears your baby has a kidney infection", "Some infants experience lack of vitamin C in the breast milk"],
            answer: "Some infants experience menstruation like bleeding",
            repeatCount: 5,
            repeatedIn: ["Quizzes 2025 (Second term)", "Mid-Term 2025 (First term)", "Mid-Term 2024 (Second term) - absentees", "Mid-term 2023 (Second term)", "Midterm Exam Pediatric 2025-2026"]
        },
        {
            question: "When teaching umbilical cord care to a new mother, the nurse would include which information?",
            options: ["Wash the cord with soap and water each day during a tub bath", "Apply peroxide to the cord with each diaper change", "Keep the cord dry and open to air", "All of the above"],
            answer: "Keep the cord dry and open to air",
            repeatCount: 3,
            repeatedIn: ["Quizzes 2025 (Second term)", "First Pediatrics Theory Quiz 2026", "Midterm Exam of Pediatric 2023"]
        },
        {
            question: "When child with sickle cell anemia expose to splenic sequestration crises, it is very important to administer immediately:",
            options: ["Alternative pain management", "Give high flow oxygen", "Give amino acid derivatives", "Saline until initiation of blood transfusion 0.9%"],
            answer: "Saline until initiation of blood transfusion 0.9%"
        },
        {
            question: "A child with beta-thalassemia usually suffering from excess iron deposition in the tissues associated with tissues damage, which called:",
            options: ["Hemochromatosis", "Hematopoiesis", "Hemosiderosis", "Hemoglobinopathy"],
            answer: "Hemochromatosis",
            repeatCount: 2,
            repeatedIn: ["Quizzes 2025 (Second term)", "Final 2025 (First term)"]
        },
        {
            question: "Small, irregular red spots with a minute, bluish-white center first seen on buccal mucosa opposite molars 2 days before rash:",
            options: ["Koplik spots", "Coryza", "Red bluish spots", "Red marks"],
            answer: "Koplik spots",
            repeatCount: 5,
            repeatedIn: ["Quizzes 2025 (Second term)", "Final 2024 (Summer)", "Final 2025 (First term)", "Mid-Term 2026 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "......... is a scaly, raised, coin-shaped rash that appears on the face, scalp, or arms in children with Systemic Lupus Erythematosus.",
            options: ["Mucosal ulcers", "Photosensitivity", "Butterfly rash", "Discoid rash"],
            answer: "Discoid rash",
            repeatCount: 3,
            repeatedIn: ["Quizzes 2025 (Second term)", "Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "......................is a scaly, raised, coin-shaped rash that appears on the face, scalp, or arms in children with SLE.",
            options: ["Mucosal ulcers", "Photosensitivity", "Butterfly rash", "Discoid rash"],
            answer: "Discoid rash",
            repeatCount: 3,
            repeatedIn: ["Quizzes 2025 (Second term)", "Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "......... is a red rash occurring over the cheeks and over the bridge of the nose in children with systemic lupus erythematosus.",
            options: ["Mucosal ulcers", "Photosensitivity", "Discoid rash", "Butterfly rash"],
            answer: "Butterfly rash",
            repeatCount: 3,
            repeatedIn: ["Quizzes 2025 (Second term)", "Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "Congenital heart defect is characterized by a persistent opening between the aorta and pulmonary artery, leading to a continuous \"machinery\" murmur.",
            options: ["Atrial Septal Defect (ASD)", "Ventricular Septal Defect (VSD)", "Patent Ductus Arteriosus (PDA)", "Coarctation of the Aorta"],
            answer: "Patent Ductus Arteriosus (PDA)"
        },
        {
            question: "At age of ....... month the infant can change from prone to sitting position.",
            options: ["Five", "Eight", "Ten", "Eleven"],
            answer: "Ten",
            repeatCount: 2,
            repeatedIn: ["Quizzes 2025 (Second term)", "Final 2025 (Second term)"]
        },
        {
            question: "An infant weighed 3 kg at birth, should the infant weigh at 6 months?",
            options: ["6 kg", "6.8 kg", "7 kg", "7.8 kg"],
            answer: "6 kg",
            repeatCount: 3,
            repeatedIn: ["Quizzes 2025 (Second term)", "Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "The following heart defects is considered a cyanotic lesion:",
            options: ["Ventricular Septal Defect (VSD)", "Patent Ductus Arteriosus (PDA)", "Atrial Septal Defect (ASD)", "Tetralogy of Fallot"],
            answer: "Tetralogy of Fallot"
        },
        {
            question: "At age of ....... months the child can walk up and down stairs with one foot on a step.",
            options: ["12", "18", "24", "30"],
            answer: "30"
        },
        {
            question: "It's toddlers playing in which the children are playing with toys, but they are not playing together. This type of play is known as?",
            options: ["Solitary play", "Parallel play", "Associate play", "Co-operative"],
            answer: "Parallel play"
        },
        {
            question: "At age of ....... months the child walks upstairs with one handheld.",
            options: ["12", "18", "24", "30"],
            answer: "18"
        },
        {
            question: "At age of ....... months the infant has neat pincer grasp.",
            options: ["Five", "Eight", "Ten", "Eleven"],
            answer: "Eleven"
        },
        {
            question: "The nurse observes a newborn's head to be elongated, with overriding sagittal sutures. The nurse documents this as:",
            options: ["Caput succedancum", "Molding", "Craniosynostosis", "Cephalohematoma"],
            answer: "Molding",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2025 (First term)", "Midterm Exam Pediatric 2025-2026"]
        },
        {
            question: "The purpose of state-mandated newborn screening (the heel stick) is to:",
            options: ["Diagnose common viral infections", "Check the newborn's blood type", "Assess for anemia", "Detect genetic, metabolic & endocrine disorders"],
            answer: "Detect genetic, metabolic & endocrine disorders",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2025 (First term)", "Midterm Exam Pediatric 2025-2026"]
        },
        {
            question: "Thirty seconds after birth a baby, who appears preterm, has exhibited no effort to breathe even after being stimulated. The heart rate is assessed at 50 bpm. Which of the following actions should the nurse perform first?",
            options: ["Inflate the lungs with positive pressure", "Provide external chest compressions", "Perform a gestational age assessment", "Assess the oxygen saturation level"],
            answer: "Inflate the lungs with positive pressure",
            repeatCount: 5,
            repeatedIn: ["Mid-Term 2025 (First term)", "Mid-term 2024 (Second term)", "Mid-term 2023 (Second term)", "Midterm Exam Pediatric 2025-2026", "Midterm Exam of Pediatric 2023"]
        },
        {
            question: "Which intervention helps a hospitalized toddler feel a sense of control?",
            options: ["Require parents to stay with the child", "Put cover over child's crib", "Assign the same nurses to care for the child", "Follow the child's routines for feeding and bedtime"],
            answer: "Follow the child's routines for feeding and bedtime",
            repeatCount: 4,
            repeatedIn: ["Mid-Term 2025 (First term)", "Final 2025 (First term)", "First Pediatrics Theory Quiz 2026", "Midterm Exam Pediatric 2025-2026"]
        },
        {
            question: "For caring with hospitalized child, the length of the session of preparation process should be essentially tailored to the child's",
            options: ["Level of activity", "Family existence", "Coping abilities", "Attention span"],
            answer: "Attention span"
        },
        {
            question: "Separation anxiety is something that affects children when they are hospitalized. Each developmental stage has a somewhat different reaction as they deal with this difficulty. Which stage corresponds to the adolescent stage?",
            options: ["May demonstrate separation anxiety by refusing to eat, difficulty in sleeping, crying quietly for their parents, continually asking when parents will visit or withdrawing from others", "Separation anxiety comes in stages: protest, despair, detachment", "Loss of peer group contact may pose a severe emotional threat because of loss of group status, inability to exert group control or leadership, and loss of group acceptance", "May need and desire parental guidance or support from other adult figures but may be unable or unwilling to ask for it."],
            answer: "Loss of peer group contact may pose a severe emotional threat because of loss of group status, inability to exert group control or leadership, and loss of group acceptance",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2025 (First term)", "Midterm Exam Pediatric 2025-2026"]
        },
        {
            question: "Proximodistal law means that the infant can:",
            options: ["Uses his arm before his hands", "Stands before he walks", "Sits steadily before he stands", "Raise his head before his chest"],
            answer: "Uses his arm before his hands",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2025 (First term)", "Midterm Exam Pediatric 2025-2026"]
        },
        {
            question: "When a toddler gains a greater sense of personal control, he will develop sense of:",
            options: ["Trust", "Autonomy", "Initiative", "Industry"],
            answer: "Autonomy",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2025 (First term)", "Midterm Exam Pediatric 2025-2026"]
        },
        {
            question: "When assessing a 2-month-old infant. Which finding below is a normal milestone that should be reached by this infant at this age?",
            options: ["The infant can sit up with support", "The infant smiles at its parent", "The infant holds a rattle", "The infant is afraid of strangers"],
            answer: "The infant holds a rattle",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2025 (First term)", "Midterm Exam Pediatric 2025-2026"]
        },
        {
            question: "The weight of 4 years old child is:",
            options: ["6 kg", "14 kg", "10 kg", "16 kg"],
            answer: "16 kg"
        },
        {
            question: "Commando crawling occurs at the",
            options: ["11th month", "9th month", "12th month", "10th month"],
            answer: "9th month",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2025 (First term)", "Midterm Exam Pediatric 2025-2026"]
        },
        {
            question: "Children generally double their birth weight by 6 months of age. This is an example of:",
            options: ["Heredity", "State of health", "Development", "Physical growth"],
            answer: "Physical growth",
            repeatCount: 3,
            repeatedIn: ["Mid-Term 2025 (First term)", "Final 2025 (Second term)", "Midterm Exam Pediatric 2025-2026"]
        },
        {
            question: "What explains the process when an infant grasps an object with the hand then uses the thumb and forefingers in grasping?",
            options: ["General to specific", "Simple to complex", "Proximodistal", "Cephalocaudal"],
            answer: "Proximodistal",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2025 (First term)", "Midterm Exam Pediatric 2025-2026"]
        },
        {
            question: "Iron Deficiency Anemia is caused by an inadequate supply or loss of iron and it is mostly in children prevailed from.......of age.",
            options: ["2-6 months", "6-24months", "2-4years", "4-6years"],
            answer: "6-24months",
            repeatCount: 4,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Final 2024 (Summer)", "Midterm Summer Pediatric 2025", "Neonatal examination paper"]
        },
        {
            question: "Children with sickle cell anemia are exposed to many types of sickle cell crises, one of the most life threatening one is:",
            options: ["Vaso-occlusive crisis", "Aplastic crisis", "Hyper-hemolytic crisis", "Splenic sequestration crisis"],
            answer: "Splenic sequestration crisis",
            repeatCount: 4,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Final 2024 (Summer)", "Midterm Summer Pediatric 2025", "Final Summer Pediatric 2025"]
        },
        {
            question: "Iron deficiency anemia in children occurs due to many causes as:",
            options: ["Deficient iron intake", "Blood loss", "Impaired absorption of iron", "All of the above"],
            answer: "All of the above",
            repeatCount: 3,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Final 2024 (Summer)", "Midterm Summer Pediatric 2025"]
        },
        {
            question: "The hematology nurse instructs parents of a child with sickle cell anemia about the precipitating factors of sickle cell crisis, which include the following EXCEPT:",
            options: ["Infection", "Hypoxia", "Fluid overload", "Dehydration"],
            answer: "Fluid overload",
            repeatCount: 5,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Final 2025 (First term)", "Final 2025 (Second term)", "Blood Disorder", "Midterm Summer Pediatric 2025"]
        },
        {
            question: "The following are manifestations of B-thalassemia major EXCEPT:",
            options: ["Hemochromatosis", "Hemosiderosis", "Enlarged head and maxilla", "Decrease serum ferritin"],
            answer: "Decrease serum ferritin",
            repeatCount: 4,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Final 2024 (Summer)", "Midterm Summer Pediatric 2025", "Final Summer Pediatric 2025"]
        },
        {
            question: "Nurse notes that a 6-hour-old neonate has cyanotic hands and feet. Which of the following actions by the nurse is appropriate?",
            options: ["Place baby in isolate", "Administer oxygen", "Apply pulse oximeter", "Swaddle baby in blanket"],
            answer: "Swaddle baby in blanket",
            repeatCount: 4,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Final 2024 (Summer)", "Midterm Summer Pediatric 2025", "Final Summer Pediatric 2025"]
        },
        {
            question: "When performing a physical examination on an infant, the nurse in charge notes abnormally low- set ears. This finding is associated with:",
            options: ["Tracheoesophageal fistula", "Renal anomalies", "Congenital heart defects", "Hirschsprung"],
            answer: "Renal anomalies",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Midterm Summer Pediatric 2025"]
        },
        {
            question: "The following reasons would a nurse report to the neonatologist that a newborn appears to be preterm",
            options: ["Newborn has a square window angle of 90°", "Newborn has popliteal angle of 90°", "Newborn has leathery and cracked skin", "Newborn has pronounced plantar creases"],
            answer: "Newborn has a square window angle of 90°",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Neonatal examination paper"]
        },
        {
            question: "A nurse prepares to administer a vitamin K injection to a newborn infant. The mother asks the nurse why her newborn infant needs the injection. The best response by the nurse would be:",
            options: ["Your infant needs vitamin K to develop immunity", "The vitamin K will protect your infant from being jaundiced", "Newborn infants are deficient in vitamin K, and this injection prevents your infant from abnormal bleeding", "Newborn infants have sterile bowels, and vitamin K promotes the growth of bacteria in the bowel."],
            answer: "Newborn infants are deficient in vitamin K, and this injection prevents your infant from abnormal bleeding",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Neonatal examination paper"]
        },
        {
            question: "A parent brings a toddler, age 19 months, to the clinic for a regular check-up. When palpating the toddler's fontanels, what should the nurse expects to find?",
            options: ["Closed anterior fontanel and open posterior fontanel", "Open anterior and fontanel and closed posterior fontanel", "Closed anterior and posterior fontanels", "Open anterior and posterior fontanels"],
            answer: "Closed anterior and posterior fontanels",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Neonatal examination paper"]
        },
        {
            question: "Disease caused by discharges from mucous membranes of nose and Naso-pharynx, skin and other lesions of infected person",
            options: ["Measles", "Diphtheria", "German Measles", "Typhoid"],
            answer: "Diphtheria",
            repeatCount: 3,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Disease caused by discharges from mucous membranes of nose and nasopharynx, skin, and other lesions of infected person.",
            options: ["Measles", "German Measles", "Diphtheria", "Typhoid"],
            answer: "Diphtheria",
            repeatCount: 3,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Foreign substances, that stimulate the formation of antibodies?",
            options: ["Antigen", "Antibodies", "Antibiotic", "Anti dot"],
            answer: "Antigen"
        },
        {
            question: "The nurse provides home care instruction to the mother of child with chicken pox about preventing the transmission of the virus, which instruction should the nurse include",
            options: ["Isolate the child until the skin vesicles have dried and crusted", "Ensure that the child uses for elimination", "Bring all household members to the clinic immediately for varicella vaccine", "Ask the health care provider for prescription for antibiotic all household members"],
            answer: "Isolate the child until the skin vesicles have dried and crusted",
            repeatCount: 3,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "The nurse provides home care instruction to the mother of child with chicken pox about preventing the transmission of the virus, which instruction should nurse include",
            options: ["Isolate the child until the skin vesicles have dried and crusted", "Ensure that the child uses the for elimination", "Bring all household members to the clinic immediately for varicella vaccine", "Ask the health care provider for prescription for antibiotic all household members"],
            answer: "Isolate the child until the skin vesicles have dried and crusted",
            repeatCount: 3,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "A neonatal nurse is providing instructions to the mother of a newborn with hyperbilirubinemia who is being breastfed. The nurse provides which most appropriate instructions to the mother?",
            options: ["Switch to bottle-feeding the baby for 2 weeks", "Continue to breast-feed every 2-4 hours", "Feed the newborn infant less frequently", "Stop the breastfeeding and switch to bottle-feeding permanently"],
            answer: "Continue to breast-feed every 2-4 hours"
        },
        {
            question: "By keeping the NICU temperature warm and wrapping the neonate in blankets, the nurse is preventing which type of heat loss?",
            options: ["Conduction", "Convection", "Evaporation", "Radiation"],
            answer: "Convection"
        },
        {
            question: "Poor Moro reflex, poor feeding, vomiting, high-pitched cry, decreased tone and lethargy are all characteristics of stage .... kernicterus",
            options: ["I", "II", "III", "IV"],
            answer: "I",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2024 (Second term) - absentees", "Neonatal examination paper"]
        },
        {
            question: "In most preterm infants, the skin barrier properties resemble those of the term infant by",
            options: ["Immediate after birth", "2 to 4 weeks' postnatal age", "Prenatal", "3 to 5 weeks' postnatal age"],
            answer: "2 to 4 weeks' postnatal age",
            repeatCount: 5,
            repeatedIn: ["Mid-Term 2024 (Second term) - absentees", "Mid-term 2024 (Second term)", "Quizzes 2023", "Final 2024 (Summer)", "Midterm Exam of Pediatric 2023"]
        },
        {
            question: "In most preterm infants, the skin barrier properties resemble those of the term infant by ..............weeks' postnatal age, regardless of gestational age at birth",
            options: ["1 to 2", "2 to 4", "3 to 5", "4 to 6"],
            answer: "2 to 4",
            repeatCount: 5,
            repeatedIn: ["Mid-Term 2024 (Second term) - absentees", "Mid-term 2024 (Second term)", "Quizzes 2023", "Final 2024 (Summer)", "Midterm Exam of Pediatric 2023"]
        },
        {
            question: "A nurse is assessing preterm baby boy with a gestational age 32 weeks and birth weight of 1.380grams. he has yellowish discoloration in skin and mucous membrane, his bilirubin level was 13 mg/dl at day three, so he was put on double phototherapy. Which of the following signs if present would be a possible indication of RDS",
            options: ["Expiratory grunting and intercostal retraction", "Mild nasal flaring and heart rate 140bt/min", "Respiratory rate of 46 br/ /min and presence of acrocyanosis", "Bradycardia and bounding pulse"],
            answer: "Expiratory grunting and intercostal retraction"
        },
        {
            question: "Immediately on the arrival of a premature baby to the neonatal intensive care unit, the nurse should do which of the following:",
            options: ["Take temperature rectally", "Check airway for patency", "Examine for anomalies", "Cleanse skin of vernix"],
            answer: "Check airway for patency"
        },
        {
            question: "For which of the following reasons would a nurse in the well-baby nursery report to the neonatologist that a newborn appears to be preterm",
            options: ["Baby has a square window angle of 90°", "Baby has popliteal angle of 90°", "Baby has leathery and cracked skin", "Baby has pronounced plantar creases"],
            answer: "Baby has a square window angle of 90°"
        },
        {
            question: "Hemorrhagic diseases in neonates are caused by deficiency in",
            options: ["Vitamin A", "Vitamin C", "Vitamin K", "Vitamin D"],
            answer: "Vitamin K"
        },
        {
            question: "Breast feeding should be started following birth within",
            options: ["1 hour", "after dr order", "2 hour", "3 hour"],
            answer: "1 hour"
        },
        {
            question: "For clinical purposes, preterm and post-term infants are defined as:",
            options: ["Preterm before 34 weeks if appropriate for gestational age (AGA) and before 37 weeks if small for gestational age (SGA)", "Preterm before 37 weeks, and post-term beyond 42 weeks, no matter the size for gestational age at birth", "Post-term after 40 week if large for gestational age (LGA) & beyond 42 weeks if AGA", "Preterm, SGA before 38 to 40 weeks, and post-term, LGA beyond 40 to 42 weeks"],
            answer: "Preterm before 37 weeks, and post-term beyond 42 weeks, no matter the size for gestational age at birth",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2024 (Second term) - absentees", "Quizzes 2022"]
        },
        {
            question: "Iron deficiency anemia caused by an inadequate supply or loss of iron and it is mostly prevailed from ...... of age",
            options: ["2-6 months", "2-4 years", "6-24 months", "4-6 years."],
            answer: "6-24 months"
        },
        {
            question: "Hematopoiesis process of blood cells occurs in sites vary throughout developmental stage, during childhood it's occurring in:",
            options: ["Yolk sac, liver and spleen", "Bone marrow in all skeleton bone", "Ribs and sternum", "Vertebrae and pelvis"],
            answer: "Bone marrow in all skeleton bone"
        },
        {
            question: "Girl came to the hospital with thalassemia. She is given blood transfusion every 3 weeks. She came to hospital for blood transfusion and the doctor ordered lab investigation before administration; He found on results increase ferritin level. What should the nurse give for her to prevent complication?",
            options: ["Iron supplement", "Ringer lactate", "Sodium chloride", "Deferoxamine"],
            answer: "Deferoxamine",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2024 (Second term) - absentees", "Neonatal examination paper"]
        },
        {
            question: "A child with congenital heart disease is at risk for infective endocarditis. What is the nurse's priority teaching for the parents?",
            options: ["Administering anticoagulant therapy at home", "Encouraging a diet high in iron", "Need for prophylactic antibiotics before dental procedures", "Importance of regular exercise"],
            answer: "Need for prophylactic antibiotics before dental procedures",
            repeatCount: 4,
            repeatedIn: ["Important questions in lecture 2024 (Second term)", "Final 2025 (First term)", "Final 2025 (Second term)", "First Pediatrics Theory Quiz 2026"]
        },
        {
            question: "While feeding a 3-month-old infant, who has Tetralogy of Fallot, you notice the infant's skin begins to bluish and the breathing rate has increased. Your immediate nursing action is to",
            options: ["Continue feeding and place the infant on oxygen", "Stop feeding and provide suction", "Stop feeding, administer oxygen and place the infant in the knee-chest position", "Continue feeding, and assess the infant's heart rate and rhythm"],
            answer: "Stop feeding, administer oxygen and place the infant in the knee-chest position",
            repeatCount: 2,
            repeatedIn: ["Important questions in lecture 2024 (Second term)", "Final 2025 (First term)"]
        },
        {
            question: "A child with congenital heart disease is receiving digoxin. The nurse notes that the child's heart rate is 58 beats per minute. What is the priority nursing action?",
            options: ["Administer the next scheduled dose of digoxin", "Hold the digoxin and notify the healthcare provider", "Assess for signs of digoxin toxicity", "Document the findings and continue monitoring"],
            answer: "Hold the digoxin and notify the healthcare provider",
            repeatCount: 2,
            repeatedIn: ["Important questions in lecture 2024 (Second term)", "Final 2025 (First term)"]
        },
        {
            question: "During play, a toddler with a history of tetralogy of Fallot (TOF) might assume which position when tiered?",
            options: ["Standing", "Squatting", "Sitting", "Supine"],
            answer: "Squatting",
            repeatCount: 5,
            repeatedIn: ["Important questions in lecture 2024 (Second term)", "Quiz 1 2024 (Second term)", "Quiz 2 2024 (Second term)", "Final 2024 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "The nurse is caring for a 5-month-old infant with a diagnosis of intussusception; Vital signs are stable. The physician elects to give an enema. The parents ask the purpose of the enema. Select the nurse's most appropriate response.",
            options: ["The enema will confirm the diagnosis. If the test result is positive, your child will need to have surgery to correct the intussusception.", "The enema will confirm the diagnosis and the enema may also help fix the intussusception, but it is not recommended", "The enema will help confirm the diagnosis and has a good chance of fixing the intussusception", "The enema will help confirm the diagnosis and may temporarily fix the intussusception"],
            answer: "The enema will help confirm the diagnosis and has a good chance of fixing the intussusception",
            repeatCount: 4,
            repeatedIn: ["Important questions in lecture 2024 (Second term)", "Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "While assessing a newborn with cleft lip, the nurse would be alert that which of the following will most likely be compromised?",
            options: ["Sucking ability", "Respiratory status", "Locomotion", "GI function"],
            answer: "Sucking ability",
            repeatCount: 4,
            repeatedIn: ["Important questions in lecture 2024 (Second term)", "Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Constipation is usually one of the first signs due to some disease except:",
            options: ["Anal fissure", "Imperforate anus", "Pyloric stenosis", "Hirschsprung's disease"],
            answer: "Pyloric stenosis"
        },
        {
            question: "The clinical manifestation of Chlamydia Trachomatis includes all of the following except:",
            options: ["Edema and congestion of conjunctiva", "Minimal discharge developing 1-2 week after birth & lasting several weeks of recurrences", "Fever"],
            answer: "Fever"
        },
        {
            question: "The predominant manifestation of gonorrhea is developed from:",
            options: ["2-5 days after birth", "1:3 weeks after birth", "2-3 months after birth"],
            answer: "2-5 days after birth"
        },
        {
            question: "Impetigo Neonatorum is one of hospital acquisition infection characterized by bullas vesicular lesions the initial management of these lesions is:",
            options: ["Warm saline compresses, systematic antibiotics and corticosteroids", "Systematic antibiotics and corticosteroids only", "Let it exposed and give antibiotics"],
            answer: "Warm saline compresses, systematic antibiotics and corticosteroids"
        },
        {
            question: "The specific and early clinical manifestation of necrotizing enterocolitis is:",
            options: ["Distended abdomen (often shiny)", "Blood in stool or gastric content", "Bilious Vomiting"],
            answer: "Distended abdomen (often shiny)"
        },
        {
            question: "The causative organism of oral moniliasis is:",
            options: ["Candida Albicans", "Staphylococcus aurous", "Streptococcus aurous"],
            answer: "Candida Albicans"
        },
        {
            question: "The most common neonatal sepsis and meningitis infections seen within 24 hours after birth are caused by which organism",
            options: ["Escherichia coli", "Group B beta-hemolytic streptococci", "Chlamydia trachomatis", "Candida albicans"],
            answer: "Group B beta-hemolytic streptococci",
            repeatCount: 2,
            repeatedIn: ["Important questions in lecture 2024 (Second term)", "Mid-term 2024 (Second term)"]
        },
        {
            question: "After a child with a potential diagnosis of leukemia is admitted to the hospital, the nurse should expect which of the following?",
            options: ["Pallor and dehydration", "Skin rash and joint pain", "Cough and dyspnea", "Bruising, fever, and weakness"],
            answer: "Bruising, fever, and weakness",
            repeatCount: 3,
            repeatedIn: ["Important questions in lecture 2024 (Second term)", "Mid-term 2024 (Second term)", "Final 2024 (Summer)"]
        },
        {
            question: "What is the bleeding tendency of a child with a severe degree of hemophilia?",
            options: ["Petechial rash", "Nosebleeds after minor trauma", "Spontaneous bleeding without trauma", "Menorrhagia"],
            answer: "Spontaneous bleeding without trauma"
        },
        {
            question: "Which of the following are precipitating factors or triggers of sickle cell anemia?",
            options: ["Hypoxia", "Severe bleeding", "Trauma", "All of the above"],
            answer: "All of the above"
        },
        {
            question: "What is the gold standard investigation to confirm thalassemia?",
            options: ["CBC", "Peripheral smear", "Hemoglobin electrophoresis", "Serum ferritin"],
            answer: "Hemoglobin electrophoresis"
        },
        {
            question: "What is a main manifestation of sickle cell anemia?",
            options: ["Jaundice", "Ischemia", "Bleeding", "Hepatomegaly"],
            answer: "Ischemia"
        },
        {
            question: "Vaso-occlusive crisis in sickle cell anemia commonly affects skeletal system causing:",
            options: ["Hand-foot syndrome (dactylitis)", "Osteomyelitis", "Rickets", "Club foot"],
            answer: "Hand-foot syndrome (dactylitis)"
        },
        {
            question: "What is the gold standard for diagnosing G6PD deficiency?",
            options: ["CBC", "Hemoglobin electrophoresis", "Rapid fluorescent spot test", "Reticulocyte count"],
            answer: "Rapid fluorescent spot test"
        },
        {
            question: "During which age range is a child at most risk for iron deficiency anemia?",
            options: ["0-6 months", "6-24 months", "2-4 years", "After 5 years"],
            answer: "6-24 months"
        },
        {
            question: "If iron is given intramuscularly, which technique should be used?",
            options: ["Subcutaneous method", "Z-track method", "Straight injection", "Deltoid push method"],
            answer: "Z-track method"
        },
        {
            question: "What is the term for bleeding in the joints, often seen in hemophilia?",
            options: ["Hemarthrosis", "Epistaxis", "Ecchymosis", "Hematemesis"],
            answer: "Hemarthrosis"
        },
        {
            question: "What complication occurs in children with beta-thalassemia due to repeated blood transfusions?",
            options: ["Anemia", "Hepatomegaly", "Excess iron deposition", "Splenomegaly"],
            answer: "Excess iron deposition"
        },
        {
            question: "Deposition of excess iron with tissue damage is called:",
            options: ["Hemochromatosis", "Hemosiderosis", "Thalassemia", "Pancytopenia"],
            answer: "Hemochromatosis"
        },
        {
            question: "Deposition of excess iron without tissue damage is called:",
            options: ["Hemochromatosis", "Iron overload", "Hemoglobinopathy", "Hemosiderosis"],
            answer: "Hemosiderosis"
        },
        {
            question: "Treatment that is given to decrease hemosiderosis or hemochromatosis:",
            options: ["Vitamin C", "Blood transfusion", "Chelation therapy (Deferoxamine)", "Iron supplements"],
            answer: "Chelation therapy (Deferoxamine)"
        },
        {
            question: "Most common leukemia in children is:",
            options: ["Chronic myeloid leukemia", "Acute lymphoid leukemia", "Hodgkin lymphoma", "Acute myeloid leukemia"],
            answer: "Acute lymphoid leukemia"
        },
        {
            question: "The most common type of anemia in children with leukemia is:",
            options: ["Iron deficiency anemia", "Aplastic anemia", "Pancytopenia anemia", "Hemolytic anemia"],
            answer: "Pancytopenia anemia"
        },
        {
            question: "A child with blue extremities, the nursing intervention is:",
            options: ["Start antibiotics", "Call the doctor immediately", "Work with him in servo and cover him with blanket", "Give oxygen"],
            answer: "Work with him in servo and cover him with blanket"
        },
        {
            question: "Which viral infection is absent in children but present in adults and adolescents?",
            options: ["Measles", "Mumps", "Rubella", "Varicella"],
            answer: "Rubella"
        },
        {
            question: "Which infection typically presents with a rash that first appears on the face and then spreads downward",
            options: ["Chickenpox", "Measles", "Roseola", "Rubella"],
            answer: "Rubella"
        },
        {
            question: "Which infection is characterized by a rash that begins as macules and rapidly progresses to papules and then vesicles?",
            options: ["Measles", "Rubella", "Chickenpox", "Fifth disease"],
            answer: "Chickenpox"
        },
        {
            question: "What is the recommended incubator temperature (in °C) for a newborn weighing 1000 grams who is 6 hours old?",
            options: ["35.5", "35.0", "36.5", "36.0"],
            answer: "35.5"
        },
        {
            question: "Is a surgical incision of the eardrum, to alleviate the severe pain of AOM and to provide drainage of infected middle ear fluid",
            options: ["Myringotomy", "Tympanostomy tube", "Tracheostomy", "Grommet"],
            answer: "Myringotomy"
        },
        {
            question: "The definitive diagnosis of leukemia is mainly based on the present of",
            options: ["Lymphadenopathy", "Hypercellular with blast cells in bone marrow", "Pancytopenia", "Ventricular enlargement"],
            answer: "Hypercellular with blast cells in bone marrow"
        },
        {
            question: "The most important factors for determining long-term survival for children with A.L.L in addition to treatment are",
            options: ["The initial WBCs count", "The type of cell involved", "The child's age at the time of diagnosis", "All of the above"],
            answer: "All of the above"
        },
        {
            question: "All of the following consider the main characteristics of nephrotic syndrome EXCEPT",
            options: ["Hyperlipidemia", "Heavy proteinuria", "Hematuria", "Recurrent relapses"],
            answer: "Hematuria",
            repeatCount: 2,
            repeatedIn: ["Quiz 1 2024 (Second term)", "Final 2025 (Second term)"]
        },
        {
            question: "A child with congenital heart disease is admitted to the pediatric unit with increased respiratory distress. The nurse notes cyanosis, tachypnea, and a decrease in oxygen? saturation. What is the priority nursing intervention",
            options: ["Providing emotional support to parents", "Administering pain medication", "Initiating oxygen therapy", "Assessing peripheral edema"],
            answer: "Initiating oxygen therapy"
        },
        {
            question: "A newborn has severe coarctation of the aorta. What signs and symptoms would you expect? to find in this patient",
            options: ["Absent/diminished pulses in the upper extremities", "Absent/diminished femoral pulses", "Warm legs and feet", "Machine-like murmur only on the systole"],
            answer: "Absent/diminished femoral pulses",
            repeatCount: 4,
            repeatedIn: ["Quiz 1 2024 (Second term)", "Final 2025 (First term)", "Final 2025 (Second term)", "First Pediatrics Theory Quiz 2026"]
        },
        {
            question: "The urine analysis result or a child with APSGN is expected to have significant proteinuria and casts",
            options: ["WBC casts", "RBCs casts", "Lipid casts", "B. Hyaline casts"],
            answer: "RBCs casts"
        },
        {
            question: "The first phase to eradicate leukemic cell almost immediately after confirmation of the diagnosis is begun and lasts 4 to 6 weeks is called",
            options: ["Remission Induction", "Maintenance therapy", "Consolidation therapy", "Reinduction therapy"],
            answer: "Remission Induction"
        },
        {
            question: "Daily intake of protein in children with nephrotic syndrome should be.... than daily requirements",
            options: ["+2 gm/kg/day", "-1 gm/kg/day", "+1 gm/kg/day", "+3 gm/kg/day"],
            answer: "+1 gm/kg/day",
            repeatCount: 2,
            repeatedIn: ["Quiz 1 2024 (Second term)", "Final 2025 (Second term)"]
        },
        {
            question: "Cooley's anemia is known as",
            options: ["Thalassemia major", "Thalassemia minor", "Thalassemia intermedia", "Sickle cell disease"],
            answer: "Thalassemia major"
        },
        {
            question: "A 5-month-old has a low-grade fever, nasal congestion, and a mild cough, nursing care management of this child include",
            options: ["Avoiding contact with family members", "Keeping the head of the bed flat", "Instilling saline nose drops and bulb", "Maintaining strict bedrest"],
            answer: "Instilling saline nose drops and bulb"
        },
        {
            question: "What is the most important nursing intervention to be included in a treatment plan for a child in vaso-occlusive crisis?",
            options: ["Immobilizing the affected part", "Managing pain", "Restricting fluid", "Providing a cool environment"],
            answer: "Managing pain",
            repeatCount: 2,
            repeatedIn: ["Quiz 2 2024 (Second term)", "Final 2025 (First term)"]
        },
        {
            question: "Type of shock that occurs due to either obstruction of venous return as pneumothorax & cardiac tamponade or obstruction of arterial flow as critical aortic stenosis & critical coarctation.",
            options: ["Septic shock", "Obstructive shock", "Cardiogenic shock", "Hypovolemic shock"],
            answer: "Obstructive shock",
            repeatCount: 2,
            repeatedIn: ["Quiz 2 2024 (Second term)", "Final 2024 (Summer)"]
        },
        {
            question: "Maged, with suspected rheumatic fever, is admitted to pediatric unit. When obtaining the child's history, the nurse considers which information to be most important?",
            options: ["A fever that started 3 days ago", "Lack of interest in food", "A recent episode of pharyngitis", "Vomiting for 2 days"],
            answer: "A recent episode of pharyngitis",
            repeatCount: 2,
            repeatedIn: ["Quiz 2 2024 (Second term)", "Final 2024 (First term)"]
        },
        {
            question: "An infant has weight loss, delayed capillary refill time, and decreased skin turgor. The priority nursing diagnosis is",
            options: ["Knowledge deficit", "High risk for altered skin integrity", "Fluid volume deficit", "Altered nutrition, more than body requirements"],
            answer: "Fluid volume deficit"
        },
        {
            question: "Which of the following does the nurse recognize as an appropriate nursing objective when caring for the child with B-thalassemia?",
            options: ["Promote physical therapy to prevent bone changes", "Promote compliance with transfusion and chelation therapy", "Foster the family's adjustment to the acute illness", "Teach family to prevent tissue deoxygenation"],
            answer: "Promote compliance with transfusion and chelation therapy",
            repeatCount: 2,
            repeatedIn: ["Quiz 2 2024 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "Which abnormal lung sound would require immediate intervention?",
            options: ["Crackles", "Stridor", "Wheezing", "Ronchi"],
            answer: "Stridor"
        },
        {
            question: "A 5-day-old neonate weighing 1100g is placed in an incubator. What should the incubator temperature be set to?",
            options: ["33°C", "34°C", "35°C", "36.5°C"],
            answer: "35°C"
        },
        {
            question: "What is the most common type of apnea in neonates?",
            options: ["Central apnea", "Obstructive apnea", "Mixed apnea", "Periodic breathing"],
            answer: "Mixed apnea"
        },
        {
            question: "A newborn presents with peripheral cyanosis (bluish extremities). What is the first action you should take?",
            options: ["Cover the baby with a blanket", "Administer oxygen immediately", "Assess oxygen saturation", "Begin CPR"],
            answer: "Cover the baby with a blanket"
        },
        {
            question: "A child with leukemia who experienced a relapse after initial treatment will most likely receive which of the following?",
            options: ["Maintenance therapy", "Radiotherapy", "Palliative care", "Reinduction therapy"],
            answer: "Reinduction therapy"
        },
        {
            question: "Communicable diseases) A child presents with mild fever, lymphadenopathy, and a maculopapular rash that started on the face and spread downward. What is the most likely diagnosis?",
            options: ["Measles", "Chickenpox", "Rubella", "Scarlet fever"],
            answer: "Rubella"
        },
        {
            question: "A child presents with mild fever, lymphadenopathy, and a maculopapular rash that started on the face and spread downward. What is the most likely diagnosis?",
            options: ["Measles", "Chickenpox", "Rubella", "Scarlet fever"],
            answer: "Rubella",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2024 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "Bleeding into joint cavities is known as:",
            options: ["Hematuria", "Hematemesis", "Hemoptysis", "Hemarthrosis"],
            answer: "Hemarthrosis",
            repeatCount: 3,
            repeatedIn: ["Mid-term 2024 (Second term)", "Blood Disorder", "Essay and short-answer questions"]
        },
        {
            question: "At what age is iron deficiency anemia most common in infants?",
            options: ["0-6 months", "6-24 months", "2-5 years", "After 5 years"],
            answer: "6-24 months"
        },
        {
            question: "What is the most common early manifestation of sickle cell anemia in infants?",
            options: ["Fever", "Hand-foot syndrome (Dactylitis)", "Anemia", "Jaundice"],
            answer: "Hand-foot syndrome (Dactylitis)"
        },
        {
            question: "What is the term for iron accumulation in tissues leading to organ damage?",
            options: ["Hemosiderosis", "Hemochromatosis", "Iron overload", "Ferritinopathy"],
            answer: "Hemochromatosis"
        },
        {
            question: "What is the gold standard diagnostic test for G6PD deficiency?",
            options: ["Blood smear", "Fluorescent spot test", "Hemoglobin electrophoresis", "Coombs test"],
            answer: "Fluorescent spot test"
        },
        {
            question: "What is the gold standard diagnostic test for thalassemia and sickle cell disease?",
            options: ["CBC", "Ferritin level", "Hemoglobin electrophoresis", "Reticulocyte count"],
            answer: "Hemoglobin electrophoresis"
        },
        {
            question: "What is the most common type of leukemia in children with generally good prognosis?",
            options: ["Acute myeloid leukemia", "Acute lymphoid leukemia", "Chronic lymphoid leukemia", "Chronic myeloid leukemia"],
            answer: "Acute lymphoid leukemia"
        },
        {
            question: "If iron must be given by injection, which method is preferred to avoid complications?",
            options: ["Intravenous (IV) push", "Subcutaneous injection", "Intramuscular injection without technique", "Intramuscular injection using Z-track method"],
            answer: "Intramuscular injection using Z-track method"
        },
        {
            question: "What is the treatment used to decrease iron overload in beta thalassemia patients?",
            options: ["Iron supplements", "Vitamin C injections", "Chelation therapy", "Folic acid"],
            answer: "Chelation therapy"
        },
        {
            question: "Some sucking and swallowing activities are not fully synchronized until ..... weeks of gestation.",
            options: ["32 to 34", "35 to 36", "36 to 37", "38 to 40"],
            answer: "36 to 37",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2024 (Second term)", "Quizzes 2023"]
        },
        {
            question: "After a child with a potential diagnosis of leukemia is admitted to the hospital, which of the following findings should the nurse expect?",
            options: ["Cyanosis and cough", "Bruising, fever, and weakness", "Weight gain and edema", "Joint stiffness and rash"],
            answer: "Bruising, fever, and weakness",
            repeatCount: 3,
            repeatedIn: ["Important questions in lecture 2024 (Second term)", "Mid-term 2024 (Second term)", "Final 2024 (Summer)"]
        },
        {
            question: "What is the most likely presentation of a child with severe hemophilia?",
            options: ["Mild bruising after trauma", "Frequent nosebleeds only", "Spontaneous bleeding without trauma", "Delayed tooth eruption"],
            answer: "Spontaneous bleeding without trauma"
        },
        {
            question: "Which of the following is a known precipitating factor for a sickle cell crisis?",
            options: ["Hypoxia", "Severe bleeding", "Trauma", "All of the above"],
            answer: "All of the above"
        },
        {
            question: "What is the main cause of the manifestations in sickle cell anemia?",
            options: ["Anemia", "Infection", "Ischemia", "Electrolyte imbalance"],
            answer: "Ischemia"
        },
        {
            question: "Which type of anemia is most commonly present in a child with leukemia?",
            options: ["Iron deficiency anemia", "Pernicious anemia", "Pancytopenia", "Hemolytic anemia"],
            answer: "Pancytopenia"
        },
        {
            question: "What is the first action a nurse should take immediately after the birth of a female newborn?",
            options: ["Administer vitamin K injection", "Clamp and cut the umbilical cord", "Assess the labia majora", "Perform the first bath"],
            answer: "Assess the labia majora"
        },
        {
            question: "Which of the following Live attenuated virus vaccine",
            options: ["MMR", "DPT", "Typhoid", "DT"],
            answer: "MMR"
        },
        {
            question: "When assessing the preterm neonate, the nurse understands that compared with the term infant, the preterm infant has:",
            options: ["More subcutaneous fat", "Few blood vessels visible through skin", "More sole creases", "Greater surface area"],
            answer: "Greater surface area",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2023 (Second term)", "Mid-term 2023 (First term)"]
        },
        {
            question: "The nurse is caring for an 8-week-old infant being evaluated for pyloric stenosis. Which statement by the parent would be typical for a child with this diagnosis?",
            options: ["The baby is a very fussy eater and just does not want to eat", "The baby tends to have vomiting episode about 30 minutes after most feedings", "The baby is always hungry after vomiting so I refeed", "The baby is happy in spite of getting Really upset after vomiting"],
            answer: "The baby is always hungry after vomiting so I refeed",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2023 (Second term)", "Mid-term 2023 (First term)"]
        },
        {
            question: "Which intervention would best protect the newborn from the most common form of heat loss?",
            options: ["Removing wet linens from the isolate", "Placing newborn away from air currents", "Pre-warming exam table", "Drying newborn thoroughly"],
            answer: "Drying newborn thoroughly",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2023 (Second term)", "Quizzes 2022"]
        },
        {
            question: "After teaching the parents of an infant diagnosed with Hirschsprung's disease, the nurse determines that they understand the diagnosis when they state which of the following",
            options: ["There is no rectal opening for stool to pass", "There is invagination of part of colon into another part", "The nerves at the end of the large colon are missing", "The muscle below the stomach is too tight"],
            answer: "The nerves at the end of the large colon are missing"
        },
        {
            question: "The nurse is caring for an infant following a cleft lip repair. While comforting the infant, the nurse should avoid:",
            options: ["Holding the infant", "Restraints hands", "Offering a pacifier", "Rinsing suture line with sterile water"],
            answer: "Offering a pacifier",
            repeatCount: 4,
            repeatedIn: ["Mid-term 2023 (Second term)", "Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Baby Melody is a neonate who has a very low-birth-weight. Nurse Josie carefully monitors inspiratory pressure and oxygen (02) concentration to prevent which of the following?",
            options: ["Meconium aspiration syndrome", "Broncho pulmonary dysplasia (BPD)", "Respiratory syncytial virus (RSV)", "Respiratory distress syndrome (RDS)"],
            answer: "Broncho pulmonary dysplasia (BPD)"
        },
        {
            question: "Fred is a 12-year-old boy diagnosed with pneumococcal pneumonia. Which of the following would Nurse Nica expect to assess?",
            options: ["Mild cough", "Slight fever", "Chest pain", "Bulging fontanel"],
            answer: "Chest pain",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2023 (Second term)", "Final 2024 (First term)"]
        },
        {
            question: "Beta-adrenergic agonists such as albuterol are given to Reggie, a child with asthma. Such drugs are administered primarily to do which of the following?",
            options: ["Dilate the bronchioles", "Reduce secondary infections", "Decrease postnasal drip", "Reduce airway inflammation"],
            answer: "Dilate the bronchioles"
        },
        {
            question: "Veronica's parents were told that their daughter needs ribavirin (Virazole). This drug is used to treat which of the following?",
            options: ["Cystic fibrosis", "Otitis media", "Respiratory syncytial virus (RSV)", "Bronchitis"],
            answer: "Respiratory syncytial virus (RSV)",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2023 (Second term)", "Final 2024 (First term)"]
        },
        {
            question: "A woman whose 32-week-gestation neonate is to begin oral feedings is expressing breast milk (EBM) for the baby. The neonatologist is recommending that fortifier be added to the milk because which of the following needs of the baby are not met by the EBM?",
            options: ["Need for calcium and phosphorus", "Need for sodium and potassium", "Need for protein and fat", "Need for iron and zinc"],
            answer: "Need for calcium and phosphorus"
        },
        {
            question: "A nurse working with a 24-hour-old neonate in the well-baby nursery has made the following nursing diagnosis: Risk for altered growth. Which of the following assessments would warrant this diagnosis",
            options: ["The baby exhibited signs of torticollis", "The baby has not urinated since birth", "The baby weighed 3,000 grams at birth", "Baby has lost 8% of weight since birth."],
            answer: "Baby has lost 8% of weight since birth."
        },
        {
            question: "Usually a tiny, white, plastic spool-shaped and are pressure-equalizer (PE) tubes that facilitate continued drainage of fluid and allow ventilation of the middle ear",
            options: ["Grommet", "Myringotomy", "Tympanostomy", "AOM"],
            answer: "Grommet"
        },
        {
            question: "A nurse in the newborn nursery is monitoring a preterm newborn infant for respiratory distress syndrome. Which assessment signs if noted in the newborn infant would alert the nurse to the possibility of this syndrome?",
            options: ["Hypotension and Bradycardia", "Tachypnea and retractions", "Acrocyanosis and grunting", "Presence of barrel chest with grunting"],
            answer: "Tachypnea and retractions"
        },
        {
            question: "Occurs when the air that usually fills the small airways in lungs is replaced with something else as fluid, such as pus, blood, or water. a solid, such as stomach contents or cells",
            options: ["Plural effusion", "Hemothorax", "Lung consolidation", "Tension pneumothorax"],
            answer: "Lung consolidation"
        },
        {
            question: "During a well-child checkup for an infant with tetralogy of Fallot (TOF), the child develops severe respiratory distress and becomes cyanotic. The nurse's first action should be to:",
            options: ["Lay the child flat to promote hemostasis", "Lay the child flat with legs elevated to increase blood flow to the heart", "Sit the child on the parent's lap, with legs dangling, to promote venous pooling", "Hold the child in knee-chest position to decrease venous blood return"],
            answer: "Hold the child in knee-chest position to decrease venous blood return"
        },
        {
            question: "Most important treatment for diarrhea during attack",
            options: ["Oral rehydration therapy", "Slowing peristalsis", "Antibiotics", "Eating bulky foods"],
            answer: "Oral rehydration therapy"
        },
        {
            question: "A 6-month-old who has episodes of cyanosis after crying could have the congenital heart defect (CHD) of decreased pulmonary blood flow called",
            options: ["Ventricular septal defect", "Patent ductus arteriosus", "Tetralogy of Fallot", "Atrial septal defect"],
            answer: "Tetralogy of Fallot"
        },
        {
            question: "Aspirin (salicylates) has been ordered for the child with rheumatic fever (RF) in order to",
            options: ["Reduce joint inflammation", "Decrease swelling of strawberry tongue", "Keep the patent ductus arteriosus (PDA) open", "Treat ventricular hypertrophy of endocarditis"],
            answer: "Reduce joint inflammation"
        },
        {
            question: "The mother of 4days old of delivery states baby's skin is slightly yellow. what should the nurse explain to the mother?",
            options: ["Physiologic jaundice is normal and peaks at this age", "Newborn's liver is not working as it should", "Baby is yellow because bowels are not excreting bilirubin", "Yellow color indicates the brain damage might be occurring"],
            answer: "Physiologic jaundice is normal and peaks at this age"
        },
        {
            question: "The nurse is assessing the reflexes of a newborn infant. In eliciting the Moro reflex, the nurse should perform which action?",
            options: ["Make a loud, abrupt noise to startle the newborn", "Stimulate the perioral cavity of the newborn infant with a finger", "Stimulate the ball of the foot of the newborn", "Stimulate the pads of the newborn infant's hands by firm pressure"],
            answer: "Make a loud, abrupt noise to startle the newborn",
            repeatCount: 3,
            repeatedIn: ["Mid-term 2023 (First term)", "Quizzes 2023", "Quizzes 2022"]
        },
        {
            question: "The nurse is caring for a 7-week-old scheduled for a pyloromyotomy in 24 hours. Which would the nurse expect to find in the plan of care?",
            options: ["Keep infant NPO; begin intravenous fluids at maintenance", "Keep infant NPO; begin intravenous fluids maintenance, place nasogastric tube (NGT) to low wall suction", "Obtain serum electrolytes; keep infant NPO; don't attempt to pass NGT due to obstruction", "Offer infant small frequent feedings; keep NPO 6 to 8 hours before surgery"],
            answer: "Keep infant NPO; begin intravenous fluids maintenance, place nasogastric tube (NGT) to low wall suction",
            repeatCount: 3,
            repeatedIn: ["Mid-term 2023 (First term)", "Quizzes 2023", "Midterm Exam of Pediatric 2023"]
        },
        {
            question: "In which congenital heart defect (CHD) would the nurse need to take upper and lower extremity BPS",
            options: ["Transposition of the great vessels", "Aortic stenosis (AS)", "Coarctation of the aorta (COA)", "Tetralogy of Fallot (TOF)"],
            answer: "Coarctation of the aorta (COA)"
        },
        {
            question: "A client with group AB blood whose husband has group O has just given birth. The major sign of ABO blood incompatibility in the neonate is which complication or test result?",
            options: ["Negative Coombs test", "Bleeding from the nose and ear", "Jaundice after the first 24 hours of life", "Jaundice within the first 24 hours of life"],
            answer: "Jaundice within the first 24 hours of life"
        },
        {
            question: "A 3-month-old infant is admitted to the pediatric unit with a diagnosis of Hirschsprung's disease. What is most important when monitoring the infant's status?",
            options: ["Weigh the infant every morning", "Measure abdominal girth every 4 hours", "Maintain intake and output records", "Check serum electrolyte levels"],
            answer: "Measure abdominal girth every 4 hours",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2022 (First term)", "Mid-term 2022 (Second term)"]
        },
        {
            question: "A 7-week-old infant boy is admitted with projectile vomiting, decreased bowel movements and weight loss. The nurse observes left-to-right peristaltic waves. The nurse would expect to find which of the following during the physical assessment?",
            options: ["Hirschsprung's disease", "Intussusception", "A palpable pyloric mass", "Lymphadenopathy"],
            answer: "A palpable pyloric mass"
        },
        {
            question: "Which neonate is at greatest risk for developing respiratory distress syndrome?",
            options: ["A neonate with a history of intrauterine growth retardation", "A neonate born at less than 35 weeks' gestation", "A neonate whose mother experienced prolonged rupture of membranes", "A neonate born at 38 weeks' gestation"],
            answer: "A neonate born at less than 35 weeks' gestation",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2022 (First term)", "Mid-term 2022 (Second term)"]
        },
        {
            question: "A newborn born by elective caesarean section under general anesthesia. He is in (20) th percentile in intrauterine growth chart. Which of the following is the classification of this newborn by using intrauterine growth chart?",
            options: ["He is appropriate for gestational age", "He is small for gestational age", "He is extremely low birth weight", "He is very low birth weight"],
            answer: "He is appropriate for gestational age"
        },
        {
            question: "30 weeks of gestational age preterm is admitted to the neonatal intensive care unit 2 hours. the neonate starts to have grunting tachypnea, and nasal flaring. Which of the following is responsible factors for diagnosis of the premature?",
            options: ["Bronchial spasm", "Lack of surfactant", "Immature bronchioles", "Pulmonary over load"],
            answer: "Lack of surfactant",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2022 (First term)", "Neonatal examination paper"]
        },
        {
            question: "A baby has been admitted to the neonatal intensive care unit with a diagnosis of post maturity. The nurse expects to find which of the following during the initial newborn assessment?",
            options: ["Abundant lanugo", "Flat breast tissue", "Prominent clitoris", "Wrinkled skin"],
            answer: "Wrinkled skin",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2022 (First term)", "Midterm Exam of Pediatric 2023"]
        },
        {
            question: "The staff on the maternity unit is developing a protocol for nurses to follow after a baby is delivered who fails to breathe spontaneously. Which of the following should be included in the protocol as the first action for the nurse to take?",
            options: ["Prepare epinephrine for administration", "Provide positive pressure oxygen", "Administer chest compressions", "Rub the back and feet of the baby"],
            answer: "Rub the back and feet of the baby"
        },
        {
            question: "Which of the neonates should be monitored closely by nurse for respiratory distress?",
            options: ["The neonate whose mother has diabetes mellitus", "The neonate whose mother has lung cancer", "The neonate whose mother has hypothyroidism", "The neonate whose mother has asthma"],
            answer: "The neonate whose mother has diabetes mellitus"
        },
        {
            question: "A nurse is caring for a 5-year-old child diagnosed with bronchial asthma. Which statement is most important for the nurse to make when teaching the parents?",
            options: ["Bronchial asthma is also called hyperactive airway disease", "Severe respiratory alkalosis can result from respiratory failure in asthma", "Frequent occurrences of bronchiolitis before 5 years of age could be a sign of asthma", "Severe bronchoconstriction can occur when exposed to cold air and irritating odors"],
            answer: "Severe bronchoconstriction can occur when exposed to cold air and irritating odors"
        },
        {
            question: "Which goal should a nurse deem as essential when caring for a 14-month-old infant with bronchiolitis?",
            options: ["Promoting and maintaining adequate Hydration", "Ensuring that antibiotics are ordered", "Setting up and facilitating the use of a mist tent", "Providing a cough suppressant as necessary"],
            answer: "Promoting and maintaining adequate Hydration"
        },
        {
            question: "A nurse is caring for a 3-year-old client who is postoperative tonsil and adenoidectomy surgery. The nurse should suspect complications when assessing:",
            options: ["Complaints of sore throat and difficulty swallowing", "Frequent swallowing and clearing of the throat", "Secretions and dried blood at the corners of the mouth", "The presence of \"dark coffee ground\" emesis"],
            answer: "Frequent swallowing and clearing of the throat"
        },
        {
            question: "A 10-month-old child is being treated for otitis media. What is the most important nursing action to prevent recurrence of the infection?",
            options: ["Administer acetaminophen as ordered", "Encourage the parents to maintain a smoke-free home environment", "Explain to the parents that they must give the child all of prescribed antibiotic therapy", "Encourage the parents to bottle-feed the child in an upright position"],
            answer: "Explain to the parents that they must give the child all of prescribed antibiotic therapy"
        },
        {
            question: "A 6-year-old boy has tetralogy of Fallot. He is being admitted for surgery. The nurse that which problem is not associated with tetralogy of Fallot?",
            options: ["Severe atrial septal defect", "Right ventricular hypertrophy", "Pulmonary stenosis", "Overriding aorta"],
            answer: "Severe atrial septal defect"
        },
        {
            question: "The nurse is teaching the mother of a newborn who has a cleft lip and palate to feed the infant. Which would be least appropriate to include?",
            options: ["Place the tip of the syringe at the front of the baby's mouth so that the baby can suck", "Rinse the mouth with saline after each feeding to minimize infections", "Feed the baby in an upright position and bubble frequently to reduce air in the stomach", "Apply lanolin to lips to reduce dryness associated with mouth breathing"],
            answer: "Place the tip of the syringe at the front of the baby's mouth so that the baby can suck",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2022 (Second term)", "Questions from Previous Exams"]
        },
        {
            question: "Which assessment finding the nurse expects in an infant diagnosed with pyloric stenosis?",
            options: ["Abdominal rigidity", "Visible waves of peristalsis", "Red currant jelly stools", "Rectal prolapse"],
            answer: "Visible waves of peristalsis"
        },
        {
            question: "The nurse is feeding newborn infant glucose water. Which finding would make the nurse suspect that the infant has esophageal atresia?",
            options: ["The infant has projectile vomiting", "The infant sucks very slowly", "The infant chokes after taking a few sucks of water", "The infant seems fatigued after only a few sucks"],
            answer: "The infant chokes after taking a few sucks of water"
        },
        {
            question: "A 2-day-old newborn is admitted to the nursery. While the nurse is administering oral feeding, the milk returns through the child's nose and mouth and the infant cough and become cyanotic. Which of the following condition the newborn should have",
            options: ["Tracheoesophageal fistula", "Anorectal malformation", "Cleft lip and palate", "Cardiac condition"],
            answer: "Tracheoesophageal fistula",
            repeatCount: 4,
            repeatedIn: ["Quizzes 2023", "Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "A 2-day-old newborn is admitted to the nursery. While the nurse is administering oral feeding, the milk returns through the child's nose and mouth and the infant cough, and becomes cyanotic. Which of the following condition should the newborn have.",
            options: ["Anorectal malformation", "Cleft lip and palate", "Cardiac condition", "Tracheoesophageal fistula"],
            answer: "Tracheoesophageal fistula",
            repeatCount: 4,
            repeatedIn: ["Quizzes 2023", "Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "An infant whose birth weight is between 1.500-2.499 grams, regardless of gestational age they are classified as:",
            options: ["moderate low birth weight", "Very low birth weight", "mild low birth weight", "Extremely low birth weight"],
            answer: "moderate low birth weight",
            repeatCount: 2,
            repeatedIn: ["Quizzes 2023", "Neonatal examination paper"]
        },
        {
            question: "The nurse practicing in the perinatal setting should promote kangaroo care regardless of an infant's gestational age. This intervention:",
            options: ["Gets infants ready for breastfeeding", "Is adopted from classical British nursing traditions", "Help infant to interact directly with their parent & enhance their temperature regulation", "Helps infants with motor and central nervous system impairment"],
            answer: "Help infant to interact directly with their parent & enhance their temperature regulation"
        },
        {
            question: "The nurse prepares to administer a vitamin K injection to a newborn, and the mother asks the nurse why her infant needs the injection. What best response should the nurse provide?",
            options: ["The vitamin K will protect your newborn from being jaundiced\".", "\"Newborns are deficient in vitamin K, and this injection prevents your newborn from bleeding\".", "\"Your newborn needs vitamin K to develop immunity\".", "Newborns have sterile bowels, and vitamin K promotes the growth of bacteria in the bowel.\""],
            answer: "\"Newborns are deficient in vitamin K, and this injection prevents your newborn from bleeding\".",
            repeatCount: 5,
            repeatedIn: ["Quizzes 2023", "Final 2024 (Summer)", "Midterm Summer Pediatric 2025", "Final Summer Pediatric 2025", "Neonatal examination paper"]
        },
        {
            question: "The nurse prepares to administer a vitamin K injection to a newborn, and mother asks the nurse why her infant needs the injection. What best response should nurse provide?",
            options: ["Vitamin K will protect your newborn from being jaundiced", "Newborns have sterile bowels, and vitamin K promotes growth of bacteria in bowel", "Newborn needs vitamin K to develop immunity", "Newborns are deficient in vitamin K & this injection prevents newborns from bleeding"],
            answer: "Newborns are deficient in vitamin K & this injection prevents newborns from bleeding",
            repeatCount: 5,
            repeatedIn: ["Quizzes 2023", "Final 2024 (Summer)", "Midterm Summer Pediatric 2025", "Final Summer Pediatric 2025", "Neonatal examination paper"]
        },
        {
            question: "A child's parent asks the nurse what treatment the child will need for the diagnosis of strep throat. Which is the nurse's best response?",
            options: ["\"Your child will need to be admitted to the hospital for 5 days of intravenous antibiotics\".", "\"Your child will be sent home on bedrest and should recover in a few days without any intervention\".", "\"Your child will need to have the tonsils removed to prevent future strep infections\".", "\"Your child will need oral penicillin for 10 days and should feel better in a few days\"."],
            answer: "\"Your child will need oral penicillin for 10 days and should feel better in a few days\"."
        },
        {
            question: "The parent of a child with glomerulonephritis asks the nurse why the urine is such cola- color. Which is the nurse's best response?",
            options: ["Because urine is very concentrated", "A diet may cause the urine to be tea-colored", "It is common during receiving steroids medications.", "There is blood in your child's urine that causes it to be tea-colored"],
            answer: "There is blood in your child's urine that causes it to be tea-colored"
        },
        {
            question: "A nurse is evaluating an infant brought to the clinic with severe diarrhea. What signs and symptoms indicate that the infant has severe dehydration?",
            options: ["Tachycardia, decreased tears, 5% weight loss", "Tachycardia, capillary refill greater than 3 seconds, very sunken eyes and fontanel", "Irritability, moderate thirst, normal eyes and fontanel", "Normal pulse and blood pressure, intense thirst"],
            answer: "Tachycardia, capillary refill greater than 3 seconds, very sunken eyes and fontanel",
            repeatCount: 2,
            repeatedIn: ["Quizzes 2023", "Quizzes 2022"]
        },
        {
            question: "Pre-renal causes of acute renal failure",
            options: ["Acute glomerulonephritis", "Dehydration", "Functional vesicourethral reflux", "Acquired stones or clots"],
            answer: "Dehydration"
        },
        {
            question: "Dehydration results in more loss of electrolyte than water is:",
            options: ["Hypertonic dehydration", "Hypotonic dehydration", "Severe dehydration", "Isotonic dehydration"],
            answer: "Hypotonic dehydration"
        },
        {
            question: "Which laboratory result will provide the most important information regarding the respiratory status of a child with an acute asthma exacerbation?",
            options: ["CBC", "ABG", "BUN", "PTT"],
            answer: "ABG"
        },
        {
            question: "Which should be included in instructions to the parent of a child prescribed amoxicillin to treat an ear infection?",
            options: ["\"Administer an over-the-counter antihistamine with the antibiotic\".", "\"Allow your child to administer his own dose of amoxicillin\".", "\"Administer the amoxicillin until all the medication is gone\".", "\"Continue the amoxicillin until the child's symptoms subside.\""],
            answer: "\"Administer the amoxicillin until all the medication is gone\"."
        },
        {
            question: "Which of the following measures are not included in management of neonates under phototherapy:",
            options: ["Weighing the newborn", "Change position frequently", "Lubricate skin frequently with oil & ointment", "Shield the newborn eyes"],
            answer: "Lubricate skin frequently with oil & ointment"
        },
        {
            question: "A healthy baby is born normally via vaginal delivery and when transferred to newborn until the nurse administered vitamin K intramuscularly, which site recommended for vitamin",
            options: ["Vastus lateralis", "Deltoid", "Biceps", "Gluteus Maximus"],
            answer: "Vastus lateralis"
        },
        {
            question: "A result of large body surface in relation to weight, the preterm infant is at high risk for heat loss and cold stress, the nurse knows that the infant is experiencing cold stress when he or she",
            options: ["Mottled skin with acrocyanosis", "Increased physical activity", "Decreased respiratory rate", "Bradycardia followed by increased heart rate"],
            answer: "Bradycardia followed by increased heart rate"
        },
        {
            question: "Infants of mothers with diabetes (IMS) are at higher risk for developing:",
            options: ["Anemia", "Hyponatremia", "Sepsis", "Respiratory distress syndrome"],
            answer: "Respiratory distress syndrome"
        },
        {
            question: "The mother of a newborn calls the clinic and reports that when cleaning the umbilical cord, she noticed that the cord was moist and that discharge was present. What the most appropriate nursing instruction for this mother?",
            options: ["Increase the number of times that the cord is cleaned per day.", "Monitor the cord for another 24 to 48 hours and call the clinic if the discharge continues.", "This is a normal occurrence", "Bring the infant to the clinic."],
            answer: "Bring the infant to the clinic."
        },
        {
            question: "The mother of 3 days old calls and states baby's skin is slightly yellow. what should the nurse explain to the mother?",
            options: ["Physiologic jaundice is normal and peaks at this age.", "Newborns liver is not working as well as it should", "Baby is yellow because bowels are not excreting bilirubin", "Yellow color indicates the brain damage might be occurring"],
            answer: "Physiologic jaundice is normal and peaks at this age."
        },
        {
            question: "The nurse is performing Apgar scoring for a newborn immediately after birth. nurse notes that the heart rate is less than 100, respiratory effort is irregular and muscle tone shows extremity flexion, nurse should document which of the following Apgar scores",
            options: ["7", "5", "10", "3"],
            answer: "3",
            repeatCount: 3,
            repeatedIn: ["Quizzes 2022", "Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "A mother of a term neonate asks what the thick, white, cheesy coating is on his skin. Which correctly describes this finding?",
            options: ["Lanugo", "Milia", "Vernix Caseosa", "None of them"],
            answer: "Vernix Caseosa",
            repeatCount: 3,
            repeatedIn: ["Quizzes 2022", "Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "A newborn girl who was born at 32 weeks of gestation weighs 2500 g and is between the 10th and 90th percentile in weight. The nurse recognizes that the girl classified as which of the following:",
            options: ["Term, small for gestational age and low birth weight infant", "Term, small for gestational age and very low birth weight infant", "Late preterm, large for gestational age and low birth weight infant", "Late preterm and appropriate for gestational age"],
            answer: "Late preterm and appropriate for gestational age"
        },
        {
            question: "The most common cause of pathologic hyper bilirubinemia is:",
            options: ["Congenital heart defect", "Post maturity", "Hemolytic disorders in the newborn", "Hepatic disease"],
            answer: "Hemolytic disorders in the newborn"
        },
        {
            question: "Why dose jaundice occurs?",
            options: ["Infant received too many RBC after delivery because cord wasn't clamped immediately", "Yellow color indicates breastfeeding too much", "Liver of an infant is not fully mature, and doesn't conjugate the bilirubin for excretion", "abnormal finding r/t baby's bowels not excreting bilirubin as they should"],
            answer: "Liver of an infant is not fully mature, and doesn't conjugate the bilirubin for excretion"
        },
        {
            question: "When assessing the preterm infant, the nurse understands that compared with the term infant, the preterm infant has:",
            options: ["Well-developed flexor muscles", "Few blood vessels visible through skin", "More subcutaneous fat", "Greater surface area in proportion to weight"],
            answer: "Greater surface area in proportion to weight"
        },
        {
            question: "4-month-old has had vomiting and diarrhea for 24 hours. The infant is fussy, and the anterior fontanel is sunken. Which task will help confirm the diagnosis of dehydration?",
            options: ["Analysis of serum electrolytes", "Analysis of cerebrospinal fluid", "Urinalysis obtained by bagged specimen", "Urinalysis obtained by sterile catheterization"],
            answer: "Analysis of serum electrolytes"
        },
        {
            question: "A preschooler with severe vomiting and diarrhea was admitted to the hospital. The vomiting has stopped and rehydration has begun intravenously. When should the nurse begin feeding the child solid food?",
            options: ["After the child has been rehydrated", "When the IV rehydration can be stopped", "After the diarrhea has stopped for 24 hours", "When the parents give their permission to feed their child"],
            answer: "After the child has been rehydrated"
        },
        {
            question: "Diagnosed when a child has chest indrawing",
            options: ["Pneumonia", "Severe pneumonia", "Very severe pneumonia", "None"],
            answer: "Severe pneumonia"
        },
        {
            question: "Surgical treatment by tonsillectomy & adenoidectomy which are indicated in all conditions except:",
            options: ["Suspected malignancy", "Recurrent tonsillitis", "Peritonsillar abscess", "Sever upper airway obstruction"],
            answer: "Sever upper airway obstruction"
        },
        {
            question: "A macrosomic infant is born after a difficult forceps-assisted delivery. After stabilization the infant is weighed, and the birth weight is 4550 g (9 pounds, 6 ounces). The nurse's most appropriate action is to:",
            options: ["Take the infant immediately to the nursery", "Perform gestational age assessment to determine whether infant is large for gestational age", "Monitor blood glucose levels frequently and observe closely for signs of hypoglycemia", "Leave the infant in the room with the mother"],
            answer: "Monitor blood glucose levels frequently and observe closely for signs of hypoglycemia"
        },
        {
            question: "To care adequately for infants at risk for neonatal bacterial infection, nurses should be aware that:",
            options: ["Congenital infection progresses more slowly than does nosocomial infection", "The clinical sign of a rapid, high fever makes infection easier to diagnose", "Infections occur with about the same frequency in boy and girl infants, although female mortality is higher", "Nosocomial infection can be prevented by effective hand washing: early-onset infections cannot."],
            answer: "Nosocomial infection can be prevented by effective hand washing: early-onset infections cannot."
        },
        {
            question: "Five-year-old child is brought to the ER with a temperature of 37.5°C, a barky cough, stridor, and hoarseness. Which nursing intervention should the nurse prepare for?",
            options: ["Immediate IV placement", "A tracheostomy set at the bedside", "Informing the child's parents about a tonsillectomy", "Respiratory treatment of racemic epinephrine (adrenalin)"],
            answer: "Respiratory treatment of racemic epinephrine (adrenalin)"
        },
        {
            question: "The stridor sound in respiratory croup is usually...........while wheezing is........sound most of times:",
            options: ["Inspiratory & expiratory", "Expiratory & inspiratory", "Inspiratory & inspiratory", "Expiratory & expiratory"],
            answer: "Inspiratory & expiratory"
        },
        {
            question: "The child with hypovolemic shock is in need of clotting factors. Which type of fluid would best benefit this child?",
            options: ["Platelets", "Albumin", "Fresh Frozen Plasma", "Packed Red Blood Cells"],
            answer: "Fresh Frozen Plasma",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (First term)", "Final 2024 (Summer)"]
        },
        {
            question: "In pathophysiological changes that occur after major trauma, blood loss and fall in BP lead to stimulation of:",
            options: ["Chemoreceptors", "Baroreceptors"],
            answer: "Baroreceptors"
        },
        {
            question: "In case of anaphylactic shock, ...........is immediately given SC. or I.V in dose 0.01 mg/kg and can be repeated after 5-10min if response is inadequate or can be given in ET in dose.",
            options: ["Hydrocortisone", "Adrenalin", "Anti-allergic", "Antihistamine"],
            answer: "Adrenalin",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (First term)", "Final 2024 (Summer)"]
        },
        {
            question: "Early septic shock, anaphylactic shock and neurogenic shock are the classic three examples of",
            options: ["Hypovolemic", "Obstructive", "Cardiogenic", "Distributive"],
            answer: "Distributive",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (First term)", "Final 2024 (Summer)"]
        },
        {
            question: "Shock not responding to fluid resuscitation and without an obvious external blood loss, rapidly expanding abdominal circumference and aspirated blood from the NG are all indicator for",
            options: ["Intracranial hemorrhage", "Intraabdominal hemorrhage", "Hypovolemic shock", "Distributive"],
            answer: "Intraabdominal hemorrhage"
        },
        {
            question: "Assessment of a child reveals tension pneumothorax. The nurse would prepare the child for which of the following?",
            options: ["Needle thoracotomy", "Suctioning", "Intubation", "Defibrillation"],
            answer: "Needle thoracotomy"
        },
        {
            question: "Which medication is used for symptomatic bradycardia unresponsive to ventilation and oxygenation?",
            options: ["Atropine", "Sodium bicarbonate", "Naloxone", "Calcium carbonate"],
            answer: "Atropine"
        },
        {
            question: "The secondary survey of the child should include",
            options: ["Breath and heart sounds", "Glasgow Coma Scale Score", "Palpation of the abdomen", "All of the above"],
            answer: "All of the above",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (First term)", "Midterm Exam of Pediatric 2023"]
        },
        {
            question: "A nurse assesses that a 3-day-old neonate who was born at 34 weeks' gestation has abdominal distention & vomiting. These assessment findings are most likely related to:",
            options: ["Respiratory Distress Syndrome (RDS)", "Periventricular Hemorrhage (PVH)", "Bronchopulmonary Dysplasia (BPD)", "Necrotizing Enterocolitis (NEC)"],
            answer: "Necrotizing Enterocolitis (NEC)"
        },
        {
            question: "A full-term neonate who is 30 hours old has a bilirubin level of 10 mg/dL. The neonate has a yellowish tint to the skin of the face. The mother is breastfeeding her newborn. nurse caring for this neonate would anticipate which of the following interventions?",
            options: ["Phototherapy", "Feeding neonate every 2 to 3 hours", "Assess red blood cell count", "Switch from breastfeeding to bottle feeding"],
            answer: "Feeding neonate every 2 to 3 hours",
            repeatCount: 5,
            repeatedIn: ["Final 2024 (First term)", "Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025", "Neonatal examination paper"]
        },
        {
            question: "A term newborn with clear airways correctly positioned, and heart rate (HR) above 100/min is having labored breathing. Next step in management is:",
            options: ["Start positive pressure ventilation", "Start chest compression", "Deep pharyngeal suction", "Continuous positive airway pressure (CPAP)"],
            answer: "Continuous positive airway pressure (CPAP)",
            repeatCount: 7,
            repeatedIn: ["Final 2024 (First term)", "Final 2024 (Summer)", "Final 2025 (First term)", "Final 2025 (Second term)", "Mid-Term 2026 (First term)", "Final Summer Pediatric 2025", "Neonatal examination paper"]
        },
        {
            question: "A sick infant should be handled as little as possible because:",
            options: ["Handling may cause bruising", "Excessive handling may cause apnea", "Handling slows an infant's weight gain", "Handling increases the risk of bacterial infection"],
            answer: "Excessive handling may cause apnea",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (First term)", "Final 2024 (Summer)", "Final 2025 (First term)"]
        },
        {
            question: "The normal capillary filling time is",
            options: ["1 second or less", "5 seconds or less", "3 seconds or less", "More than 5 seconds"],
            answer: "3 seconds or less"
        },
        {
            question: "What clinical characteristic often distinguishes cardiogenic shock from hypovolemic shock?",
            options: ["Increased respiratory effort", "Narrow pulse pressure", "Tachycardia", "Polyuria"],
            answer: "Narrow pulse pressure"
        },
        {
            question: "Acute otitis media usually presents with:",
            options: ["Sudden onset of severe pain in the ear (earache)", "Pain when the pinna (external ear) is pulled.", "Green discharge from the nose", "Deafness"],
            answer: "Sudden onset of severe pain in the ear (earache)"
        },
        {
            question: "Epiglottitis presents with:",
            options: ["Wheezing", "A mild fever and cough", "Drooling and difficulty swallowing", "A barking cough and stridor"],
            answer: "Drooling and difficulty swallowing"
        },
        {
            question: "An important nursing measure for a 6-month-old infant with bronchiolitis is",
            options: ["Promoting stimulating activities that meet the infant's developmental needs", "Discouraging visits from the parents during the acute phase to conserve infant's energy", "Making regular assessments of the infant's skin color, anterior fontanel, and vital signs", "Maintaining airborne precautions including wearing a gown, cap, mask, and gloves when giving care to the infant"],
            answer: "Making regular assessments of the infant's skin color, anterior fontanel, and vital signs"
        },
        {
            question: "A Veronica's parents were told that their daughter needs ribavirin (Virazole). This drug is used to treat which of the following?",
            options: ["Cystic fibrosis", "Respiratory syncytial virus (RSV)", "Otitis media", "Bronchitis"],
            answer: "Respiratory syncytial virus (RSV)"
        },
        {
            question: "Which pain scale would be the most appropriate for a patient who is unable to communicate their pain or in an unconscious state?",
            options: ["Flacc", "Numerical", "Faces", "Verbal"],
            answer: "Flacc"
        },
        {
            question: "Which pain scale is the most sensitive to gender and ethnic differences?",
            options: ["Flacc", "Numerical", "Faces", "Verbal"],
            answer: "Numerical"
        },
        {
            question: "Which pain scale is the most used in preterm neonates",
            options: ["Faces", "PIPP", "Flacc", "Numerical"],
            answer: "PIPP"
        },
        {
            question: "A newborn with suspected Tracheoesophageal Fistula /Esophageal Atresia is admitted to the neonatal intensive care unit (NICU). What is PRIORITY nursing intervention?",
            options: ["Initiate oral feeding", "Maintain a patent airway", "Administer routine vaccinations", "Obtain a detailed family history"],
            answer: "Maintain a patent airway"
        },
        {
            question: "A Pediatric client presents with tachycardia, edema, dyspnea, and crackles A nurse performs a physical assessment on the client and notifies the physician immediately of which condition the nurse most likely suspect",
            options: ["Right-side heart failure", "Left-side heart failure", "Kawasaki disease", "Rheumatic fever"],
            answer: "Left-side heart failure"
        },
        {
            question: "A nurse is caring for an infant with TEF/EA who has a nasogastric (NG) tube placed in the upper esophageal pouch. What is the primary purpose of this NG tube?",
            options: ["To provide nutrition", "To administer medications", "To give gavage feeding", "To suction or evacuate esophageal pouch"],
            answer: "To suction or evacuate esophageal pouch",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Normal newborn temperature range (axillary) is:",
            options: ["35.0-36.0 °C", "37.5-38.5 °C", "36.5-37.5 °C", "34.0-35.0 °C"],
            answer: "36.5-37.5 °C",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "The anterior fontanel normally closes by:",
            options: ["2-4 months", "12-18 months", "6-8 months", "24 months"],
            answer: "12-18 months",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Following a successful hydrostatic reduction for intussusception, which of following assessment findings would indicate a RECURRENCE of the signs of the condition?",
            options: ["Increased appetite and weight gain", "Return of bowel sounds", "Decreased heart rate and blood pressure", "Intermittent abdominal pain and \"current jelly stools\""],
            answer: "Intermittent abdominal pain and \"current jelly stools\"",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "An infant with Hirschsprung disease presents chronic constipation, abdominal distention & failure to thrive. What is PRIMARY underlying cause of these symptoms",
            options: ["Increased peristalsis", "Overgrowth of gut bacteria", "Excessive fluid intake", "Lack of ganglion cells in the distal colon"],
            answer: "Lack of ganglion cells in the distal colon",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "A nurse notes that a 6-hour-old neonate has cyanotic hands and feet. Which of the following action by the nurse is appropriate?",
            options: ["Place baby in isolate", "Apply pulse oximeter", "Administer oxygen", "Swaddle baby in blanket for warming"],
            answer: "Swaddle baby in blanket for warming",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Midterm Summer Pediatric 2025", "Final Summer Pediatric 2025"]
        },
        {
            question: "The nurse is doing discharge planning and establishing long-term goals for an infant who has cleft lip and cleft palate repair.",
            options: ["Preventing joint contractures", "Promote adequate speech", "Promote bowel regularity", "Prevent infection of surgical incision"],
            answer: "Promote adequate speech",
            repeatCount: 4,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Midterm Exam of Pediatric 2023", "Final Summer Pediatric 2025"]
        },
        {
            question: "Immediately after birth, the nurse prevents hypothermia as a result of evaporation in the preterm babies by doing the following",
            options: ["Warming the crib pad", "Drying the baby with a warm blanket", "Closing the doors of the room", "Turning on the overhead radiant warmer"],
            answer: "Drying the baby with a warm blanket",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "The Apgar score is assessed at which times after birth ?",
            options: ["At 1 and 2 minutes", "At 5 and 10 minutes", "At 1 and 5 minutes", "Immediately and at 10 minutes"],
            answer: "At 1 and 5 minutes",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Which physical finding suggests a preterm infant?",
            options: ["Abundant lanugo", "Firm sole creases", "Well-developed ear cartilage", "Descended testes in males"],
            answer: "Abundant lanugo",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Which of the following is considered an abnormal finding in neonates?",
            options: ["Mongolian spots on the buttocks", "Milia on the nose", "Persistent central cyanosis after 10 minutes of birth", "Presence of vernix caseosa"],
            answer: "Persistent central cyanosis after 10 minutes of birth",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "A healthy newborn's skin is usually:",
            options: ["Pale with central cyanosis", "Smooth, pink, with possible acrocyanosis", "Yellowish within 12 hours of birth", "Always dry and cracked"],
            answer: "Smooth, pink, with possible acrocyanosis",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "When the nurse performing a physical assessment for a 3-days old newborn, which of the following signs suggesting Hirschsprung Disease",
            options: ["Ominous sign", "Ribbon like, foul-smelling stools", "Failure to thrive", "Delayed passage of meconium"],
            answer: "Delayed passage of meconium",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "The nurse is assessing the reflexes of a newborn. The nurse assesses which of the following reflexes by placing a finger in the newborn's mouth?",
            options: ["Moro reflex", "Sucking reflex", "Babinski reflex", "Rooting reflex"],
            answer: "Sucking reflex",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "A neonatal assessment, caput succedaneum is :",
            options: ["A swelling in soft tissues of scalp that crosses suture lines", "A swelling soft tissue of scalp that does not cross suture lines", "Associated with intracranial bleeding", "A normal finding in the abdomen"],
            answer: "A swelling in soft tissues of scalp that crosses suture lines",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "After a child with a potential diagnosis of leukemia is admitted to the hospital, the nurse should expect for which of the following?",
            options: ["Elevation of the thrombocytes", "Bruising easily, fever, and weakness", "Elevation of the leukocytes (especially neutrophils)", "Recent weight gain"],
            answer: "Bruising easily, fever, and weakness",
            repeatCount: 3,
            repeatedIn: ["Important questions in lecture 2024 (Second term)", "Mid-term 2024 (Second term)", "Final 2024 (Summer)"]
        },
        {
            question: "A child with leukemia is expected to find with anemia, thrombocytopenia, and leukopenia. which is called......",
            options: ["Fanconi anemia", "Pancytopenia", "Pernicious anemia", "Hemarthrosis"],
            answer: "Pancytopenia",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (Second term)"]
        },
        {
            question: "When the presence of leukemic cells is observed in the bone marrow, C.N.S. or other sites, the child has relapsed. Therapy for the child who has relapsed includes...",
            options: ["Maintenance therapy", "Consolidation therapy", "Re-induction therapy", "Remission induction therapy"],
            answer: "Re-induction therapy",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (Second term)"]
        },
        {
            question: "The most common form of leukemia in children that generally recognized is:",
            options: ["Acute lymphoid leukemia", "Chronic lymphoid leukemia", "Acute myeloid leukemia", "Chronic myeloid leukemia"],
            answer: "Acute lymphoid leukemia",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (Second term)"]
        },
        {
            question: "Bronchiolitis is an acute respiratory infection affecting the bronchioles, and usually caused by:",
            options: ["Respiratory Syncytial Virus", "Parainfluenza virus", "Group B streptococci", "H. influenzae"],
            answer: "Respiratory Syncytial Virus"
        },
        {
            question: "Which of the following does the nurse recognize as an important nursing objective when caring for the child with B-thalassemia?",
            options: ["Promote physical therapy to prevent bone changes", "Foster the family's adjustment to the acute illness", "Promote compliance with transfusion and chelation therapy", "Teach family to prevent tissue deoxygenation"],
            answer: "Promote compliance with transfusion and chelation therapy",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Prodromal stage absent in children, present in adults and adolescents in",
            options: ["Chicken pox", "Measles", "Rubella", "Rubeola"],
            answer: "Rubeola",
            repeatCount: 4,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final 2025 (Second term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Rash first appears on face and rapidly spreads downward to neck, arms, trunk & legs in",
            options: ["Chicken pox", "Rubella", "Measles", "Mumps Flagged in the errata list: the printed answer looks doubtful. Shown here exactly as the paper prints it."],
            answer: "Rubella",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Incubation period for Diphtheria is",
            options: ["From 2-4 day", "From 2-5 days", "From 2-7 days", "From 2-8 days"],
            answer: "From 2-5 days",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Rash fad on pressure and disappears in same order as it began and is usually gone by third day more common in.",
            options: ["Chicken pox", "Rubella", "Measles", "Rubeola"],
            answer: "Rubella",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)"]
        },
        {
            question: "Which of the following type of vaccine given during the first 24 hours",
            options: ["Hepatitis", "DPT", "BCG", "Typhoid"],
            answer: "Hepatitis",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Foreign proteins, that stimulate the formation of antibodies.",
            options: ["Antigen", "Antibiotic", "Antibodies", "Anti dot"],
            answer: "Antigen",
            repeatCount: 4,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Mid-Term 2026 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Antibodies contained from mother to baby from breast milk or placenta.",
            options: ["Natural active immunity", "Natural passive immunity", "Artificial active immunity", "Artificial passive immunity"],
            answer: "Natural passive immunity",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Why is it important to monitor that preterm?",
            options: ["To obtain hospital records", "To reassure the parents", "To detect problems", "To treat the infant"],
            answer: "To detect problems",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Which of the following is called a vital sign?",
            options: ["Birth weight", "Heart rate", "Jaundice", "Oedema"],
            answer: "Heart rate",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "If a patient has a blood volume of 5 Liters and loses 2 Liters, what is the percentage amount of volume loss this patient has experienced?",
            options: ["25%", "40%", "30%", "10%"],
            answer: "40%"
        },
        {
            question: "A patient who is experiencing hypovolemic shock has decreased cardiac output, which contributes to ineffective tissue perfusion. The decrease in cardiac output occurs due to",
            options: ["An increase in cardiac preload", "An increase in stroke volume", "A decrease in cardiac preload", "A decrease in cardiac contractility"],
            answer: "A decrease in cardiac preload"
        },
        {
            question: "A one-month-old with acute otitis media is prescribed oral amoxicillin 320 mg every 12 hours. The suspension comes 400 mg/5ml. The mother asks how many ml. she could administer",
            options: ["3.5 ml", "3 ml", "4.5 ml", "4 ml"],
            answer: "4 ml"
        },
        {
            question: "It is considered a cause for excessive hemolysis leading to pathological jaundice in newborn",
            options: ["ABO grouping", "Decreased feeding", "Caput succedaneum", "Mild cephalo-hematoma"],
            answer: "ABO grouping",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "It is considered a cause for excessive hemolysis leading to pathological jaundice:",
            options: ["ABO grouping", "Decreased feeding", "Caput succedaneum", "Mild cephalo-hematoma"],
            answer: "ABO grouping",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Which of the following signs indicates that the infant is sick?",
            options: ["Preterm delivery", "Delivery by Caesarean section", "Birth weight of 1500 g", "Apnea"],
            answer: "Apnea",
            repeatCount: 4,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final 2025 (Second term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Photo therapy is method for treatment of",
            options: ["Neonatal jaundice", "Hypoxic is chemical encephalopathy", "Neonatal sepsis", "Infant of diabetic mother"],
            answer: "Neonatal jaundice",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Which of the following is the most critical physiological need required for the newborn after birth?",
            options: ["Closure of fetal shunts in the heart", "Stabilization of body temperature", "Stabilization of fluid and electrolytes", "Stabilization of breathing"],
            answer: "Stabilization of breathing",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Oxygen therapy through continuous positive airway pressure is a method that is used for treatment of",
            options: ["HIE", "NJ", "RDS", "IDM"],
            answer: "RDS",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "When neonate is born with birth weight less than 1000g this is called",
            options: ["VLBW", "ELBW", "LBW", "AGA"],
            answer: "ELBW",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Exchange transfusion procedure is used in neonates with very high level of",
            options: ["Glucose", "Bilirubin", "Creatinine", "CO2"],
            answer: "Bilirubin",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Hypoglycemia is a crucial sign that usually seen in neonates with:",
            options: ["Infant of diabetic mother (IDM)", "Neonatal jaundice", "RDS", "Hypoxia"],
            answer: "Infant of diabetic mother (IDM)",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "The nurse measures the circumference of the neonate's head and chest, then explains to the mother that when the two measurements are compared, the head is normally about:",
            options: ["The same size as the chest", "3 cm smaller than the chest", "2 cm larger than the chest", "4 cm larger than the chest"],
            answer: "2 cm larger than the chest",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "First Pediatrics Theory Quiz 2026", "Final Summer Pediatric 2025"]
        },
        {
            question: "Keeping preterm neonates in ......... position is preferable to conserve energy and to maintain sense of equilibrium.",
            options: ["Prone", "Semi fowler", "Supine", "Right side"],
            answer: "Prone"
        },
        {
            question: "...........is minimal enteral feeding with as little as 0.1 to 4 ml/kg of breast milk or formula preventing mucosal atrophy and may be given by gavage as soon as the infant is stable",
            options: ["NNS", "Trophic feeding", "Gavage Feeding", "Fortified feeding"],
            answer: "Trophic feeding",
            repeatCount: 4,
            repeatedIn: ["Quizzes 2025 (Second term)", "Final 2024 (First term)", "Final 2025 (First term)", "Neonatal examination paper"]
        },
        {
            question: "A full-term neonate who is 30 hours old has a bilirubin level of 10 mg/dL. The neonate has yellowish tint to the skin of the face. The mother is breastfeeding her newborn. The nurse caring for this neonate would anticipate which of the following interventions?",
            options: ["Phototherapy", "Feeding neonate every 2 to 3 hours", "Assess red blood cell count", "Switch from breastfeeding to bottle feeding"],
            answer: "Feeding neonate every 2 to 3 hours",
            repeatCount: 5,
            repeatedIn: ["Final 2024 (First term)", "Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025", "Neonatal examination paper"]
        },
        {
            question: "A term newborn with clear airways correctly positioned, and heart rate (HR) above 100/m is having labored breathing. Next step in management is:",
            options: ["Start positive pressure ventilation", "Continuous positive airway pressure", "Start chest compression", "Deep pharyngeal suction"],
            answer: "Continuous positive airway pressure",
            repeatCount: 7,
            repeatedIn: ["Final 2024 (First term)", "Final 2024 (Summer)", "Final 2025 (First term)", "Final 2025 (Second term)", "Mid-Term 2026 (First term)", "Final Summer Pediatric 2025", "Neonatal examination paper"]
        },
        {
            question: "Tactile stimulation is one of the most important methods that can be used in treat ........... in preterm neonates",
            options: ["PDA", "Apnea", "TTN", "MAS"],
            answer: "Apnea"
        },
        {
            question: "The normal plasma glucose in neonates of normoglycemic mothers is approximately...",
            options: ["70-80mg/dl", "30-35mg/dl", "70-110mg/dl", "40-45mg/dl"],
            answer: "40-45mg/dl",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "A nurse is discharging a 5-year-old child who has diabetes mellitus from a pediatric unit. Which of the following statements by parents indicates need for further teaching?",
            options: ["\"I will check my child's blood glucose four times a day\"", "\"I will give my child insulin injections before meal\"", "\"I will keep some candy handy in case my child has low blood sugar\"", "\"I will let my child eat what he wants as long as he takes his insulin\""],
            answer: "\"I will let my child eat what he wants as long as he takes his insulin\""
        },
        {
            question: "A nurse is admitting 3-year-old child who has pneumonia to a pediatric unit. Which of the following actions should the nurse take first?",
            options: ["Obtain a set of a baseline vital sign", "Review the child's immunization record", "Perform a head-to-toe physical assessment", "Ask any known drug allergy"],
            answer: "Obtain a set of a baseline vital sign"
        },
        {
            question: "Stage of separation in which the child becomes more interested in the surroundings, plays with others, and seems to form new relationships",
            options: ["Protest", "Detachment or denial", "Stranger phobia", "Denial"],
            answer: "Detachment or denial"
        },
        {
            question: "For caring for a hospitalized child, the length of the session of preparation process should be essentially tailored to the child's",
            options: ["Level of activity", "Coping abilities", "Attention span", "Family existence"],
            answer: "Attention span"
        },
        {
            question: "The nurse teaches parents how to help their pre-school children learn impulse control and social behaviors. This would occur during which of the stages of development defined by Erikson?",
            options: ["Trust versus mistrust", "Industry versus inferiority", "Initiative versus guilt", "Autonomy vs. Shame and doubt"],
            answer: "Initiative versus guilt"
        },
        {
            question: "In 6-8-year-old child, what is the expected motor skill?",
            options: ["Ride a bicycle", "Throws balls skillfully", "Enjoy all physical activities", "Dress self completely"],
            answer: "Ride a bicycle"
        },
        {
            question: "Which characteristic best describes the gross motor skills of a 24-month-old child?",
            options: ["Skips", "Rides tricycle", "Broad jumps", "Walks up and down stairs"],
            answer: "Walks up and down stairs"
        },
        {
            question: "A mother of a 3-year-old tells a clinic nurse that the child is rebelling constantly and having temper tantrums. What the best action that the nurse advice mother to do:",
            options: ["Punish the child every time the child says \"no\", to change the behavior", "Allow the behavior because this is normal at this age period", "Set limits on the child's behavior", "Ignore child when this behavior occurs"],
            answer: "Set limits on the child's behavior"
        },
        {
            question: "The nurse understands that the infant will gain control over center or midline of the body before periphery based on:",
            options: ["Proximodistal development", "Gender", "Genetic principles", "Cephalocaudal growth"],
            answer: "Proximodistal development",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "A newborn with gastroschisis is being prepared for surgical repair. What is the MOST appropriate method for maintaining fluid and electrolyte balance prior to and immediately after the surgery?",
            options: ["IV boluses of normal saline as needed", "Oral feedings with frequent small amounts", "Peripheral Hyper alimentation", "Continuous nasogastric (NG) feeds Flagged in the errata list: the printed answer looks doubtful. Shown here exactly as the paper prints it."],
            answer: "Peripheral Hyper alimentation"
        },
        {
            question: "A newborn has severe coarctation of the aorta. What signs and symptoms would you find in this patient?",
            options: ["Machine-like murmur only on systole", "Absent/diminished pulses in the upper extremities", "Warm legs and feet", "Absent/diminished femoral pulses"],
            answer: "Absent/diminished femoral pulses",
            repeatCount: 4,
            repeatedIn: ["Quiz 1 2024 (Second term)", "Final 2025 (First term)", "Final 2025 (Second term)", "First Pediatrics Theory Quiz 2026"]
        },
        {
            question: "Following a successful hydrostatic reduction for intussusception, which of the following findings would indicate a RECURRENCE of the signs of the condition?",
            options: ["Increased appetite and weight gain", "Return of bowel sounds and passing gas", "Intermittent abdominal pain and \"currant jelly\" stools", "Decreased heart rate and blood pressure"],
            answer: "Intermittent abdominal pain and \"currant jelly\" stools",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "An infant with Hirschsprung disease presents chronic constipation, abdominal distention, and failure to thrive. What is the PRIMARY underlying cause of these symptoms?",
            options: ["Increased peristalsis", "Lack of ganglion cells in the distal colon", "Overgrowth of gut bacteria", "Excessive fluid intake"],
            answer: "Lack of ganglion cells in the distal colon",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "The nurse is doing discharge planning and establishing long-term goals for an infant after cleft lip and cleft palate repair.",
            options: ["Preventing joint contractures", "Promote bowel regularity", "Promote adequate speech", "Prevent infection of surgical incision"],
            answer: "Promote adequate speech",
            repeatCount: 4,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Midterm Exam of Pediatric 2023", "Final Summer Pediatric 2025"]
        },
        {
            question: "Immediately after birth, the nurse prevents hypothermia as a result of evaporation in the babies by doing the following",
            options: ["Warming the crib pad", "Closing the doors of the room", "Drying the baby with a warm blanket", "Turning on the overhead radiant warmer"],
            answer: "Drying the baby with a warm blanket",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "In neonatal assessment, caput succedaneum is:",
            options: ["A swelling in soft tissues of scalp that crosses suture lines", "A swelling soft tissue of scalp that does not cross suture lines", "Associated with intracranial bleeding", "A normal finding in the abdomen"],
            answer: "A swelling in soft tissues of scalp that crosses suture lines",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "A child with spina bifida is experiencing limited mobility in the lower extremities. What is the MOST important nursing intervention to promote mobility?",
            options: ["Encouraging the child to remain in bed", "Limiting physical therapy", "Keeping the affected limbs in a fixed position", "Ensuring proper positioning & providing a passive range of motion exercises"],
            answer: "Ensuring proper positioning & providing a passive range of motion exercises"
        },
        {
            question: "......................causes inflammation in five or more joints, often the small joints of the fingers and hands.",
            options: ["Systemic JIA", "Oligoarticular JIA", "Polyarticular JIA", "Enthesitis-related JIA"],
            answer: "Polyarticular JIA",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "Children with sickle cell anemia are exposed to many crises, one of them characterized by decrease or absence of production of RBCs due to suppression of bone marrow.",
            options: ["Vaso-occlusive crisis", "Aplastic crisis", "Hyper-hemolytic crisis", "Splenic sequestration crisis"],
            answer: "Aplastic crisis",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "......................It hemorrhages into the joint's cavities, especially elbows, knees, and ankles. Associated with joint stiffness, warmth, redness, swelling, and severe pain.",
            options: ["Hemochromatosis", "Hemosiderosis", "Hemarthrosis", "Hematoma"],
            answer: "Hemarthrosis",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "The hematology nurse instructs parents of a child with sickle cell anemia precipitating factors of sickle cell crisis, which include the following except:",
            options: ["Infection", "Fluid overload", "Hypoxia", "Stress"],
            answer: "Fluid overload",
            repeatCount: 5,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Final 2025 (First term)", "Final 2025 (Second term)", "Blood Disorder", "Midterm Summer Pediatric 2025"]
        },
        {
            question: "Vaso-occlusive crises can result in a variety of skeletal problems. One of the most is ......................, which occurs primarily in young children ages 6 months to 2 years.",
            options: ["Bone marrow hyperplasia", "Dactylitis", "Osteoporosis", "Kyphosis"],
            answer: "Dactylitis",
            repeatCount: 6,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Final 2025 (First term)", "Final 2025 (Second term)", "Mid-Term 2026 (First term)", "First Pediatrics Theory Quiz 2026", "Neonatal examination paper"]
        },
        {
            question: "For confirmation child's diagnosis with thalassemia, we should perform:",
            options: ["Rapid fluorescent spot test", "Complete blood count", "Hemoglobin electrophoresis", "Clotting factors essay"],
            answer: "Hemoglobin electrophoresis",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "One of the most life-threatening crises in sickle cell anemia is:",
            options: ["Splenic sequestration crises", "Aplastic crisis", "Vaso-occlusive Crisis", "Hyper-hemolytic crisis"],
            answer: "Splenic sequestration crises",
            repeatCount: 5,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)", "Mid-Term 2026 (First term)", "Blood Disorder", "First Pediatrics Theory Quiz 2026"]
        },
        {
            question: "Hematopoiesis is the process of development of blood cells and other formed element occurs in childhood period at:",
            options: ["Yolk sac, liver and spleen", "Sternum, vertebrae & pelvis", "Bone marrow in all skeleton bone", "Only in vertebrae"],
            answer: "Bone marrow in all skeleton bone",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "......................it is one of the commonest congenital coagulation disorders due to defic functional abnormality of factor............demonstrated as a sex-linked recessive trait.",
            options: ["Von willebrand disease - VII", "Hemophilia A - VIII", "Hemophilia B - IX", "Hemophilia C - XI"],
            answer: "Hemophilia A - VIII",
            repeatCount: 3,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)", "First Pediatrics Theory Quiz 2026"]
        },
        {
            question: ".....................it is one of the commonest congenital coagulation disorders due to deficiency or functional abnormality of factor..........demonstrated as a sex- linked recessive trait.",
            options: ["Von willebrand disease - VII", "Hemophilia A - VIII", "Hemophilia B -IX", "Hemophilia C -XI"],
            answer: "Hemophilia A - VIII",
            repeatCount: 3,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)", "First Pediatrics Theory Quiz 2026"]
        },
        {
            question: "In Systemic Lupus Erythematosus, this test is increased when disease is active and can help physician to measure the degree of disease activity.",
            options: ["Anti-SM antibodies", "Anti-native DNA", "Antinuclear antibodies", "C-reactive protein"],
            answer: "Anti-native DNA",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "Parents and child with SLE should be educated to avoid triggers for flaring of disease such as",
            options: ["Ultraviolet light", "Viral infection", "Physical and psychological stress", "All of the above"],
            answer: "All of the above"
        },
        {
            question: "The bleeding tendency in children with severe degree of hemophilia is:",
            options: ["Bleeding with trauma", "Bleeding with surgery", "No bleeding", "Bleeding spontaneously without trauma"],
            answer: "Bleeding spontaneously without trauma",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Mid-Term 2026 (First term)"]
        },
        {
            question: "Auto antibodies are found almost exclusively in systemic lupus erythematosus, and often to confirm the diagnosis:",
            options: ["Anti-native DNA antibodies", "Anti-SM antibodies", "Anti-phospholipids antibodies", "Antinuclear antibodies"],
            answer: "Anti-SM antibodies",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "Precipitating factors or triggers of sickle cell crises is:",
            options: ["Acidosis", "Bleeding", "Hypoxia", "All of the above"],
            answer: "All of the above",
            repeatCount: 3,
            repeatedIn: ["Important questions in lecture 2024 (Second term)", "Final 2025 (First term)", "Mid-Term 2026 (First term)"]
        },
        {
            question: "A child with beta-thalassemia usually suffering from excess iron deposition in the associated with tissues damage, which called:",
            options: ["Hemosiderosis", "Hemochromatosis", "Hematopoiesis", "Hemoglobinopathy"],
            answer: "Hemosiderosis",
            repeatCount: 2,
            repeatedIn: ["Quizzes 2025 (Second term)", "Final 2025 (First term)"]
        },
        {
            question: "The most common manifestations of beta-Thalassemia Major are:",
            options: ["Markedly enlarged spleen", "Enlarged head and maxilla", "Hemosiderosis", "All of the above"],
            answer: "All of the above",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Neonatal examination paper"]
        },
        {
            question: "A philosophy of care that requires rethinking the relationships between the infant, family and healthcare providers in the NICU.",
            options: ["Preterm Care", "Developmental Care", "Nursing Care in NICU", "Family Care"],
            answer: "Developmental Care"
        },
        {
            question: "One of the following sources of chronic stress in the neonatal intensive care units",
            options: ["Pain and stress from diseases", "Appropriate handling", "Appropriate positioning", "Little level of noise and light"],
            answer: "Pain and stress from diseases"
        },
        {
            question: "The American Academy of Pediatrics (AAP) recommends that noise levels should not exceed in NICU",
            options: ["40-45 dB", "80-120 dB", "30-35dB", "100-120 Db"],
            answer: "40-45 dB"
        },
        {
            question: "The most appropriate position for preterm infants",
            options: ["Prone positioning", "Supine position", "Side left lying positioning", "Semi-fowler position"],
            answer: "Prone positioning"
        },
        {
            question: "Co-bedding means the practice of placing medically stable twins, and higher-order multiples together in the same warmer or incubator.",
            options: ["Cobedding of multiples", "Containment", "Handling", "Positioning"],
            answer: "Cobedding of multiples"
        },
        {
            question: "No food or fluids given for infant who breast feed for 6 months of age is known as.",
            options: ["Exclusive breastfeeding", "Complementary feeding", "Supportive feeding", "Substitutive feeding"],
            answer: "Exclusive breastfeeding"
        },
        {
            question: "Rash fad on pressure and disappears in same order as it began and is usually more common in:",
            options: ["Chicken pox", "Rubella", "Measles", "Rubeola"],
            answer: "Rubella",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)"]
        },
        {
            question: "One of the following adverse consequences of bright light",
            options: ["Oxygen desaturation", "Decreased incidence of retinopathy", "Developing optic structures", "Improved sleep patterns"],
            answer: "Oxygen desaturation"
        },
        {
            question: "Positioning disorders of preterm infants can caused by",
            options: ["Neuromuscular immaturity", "the effects of gravity on the preterm", "weak muscle tone", "All of the above"],
            answer: "All of the above"
        },
        {
            question: "Position keeps hands near the mouth to provide the infant with midline orientation and facilitate hand to mouth activities",
            options: ["Nesting position", "Supine position", "Roll out position", "Prone position"],
            answer: "Nesting position",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "Adequate hydration assists in the treatment of hyperbilirubinemia through",
            options: ["Decreasing excretion of bilirubin in urine", "Increasing the reabsorption of bilirubin", "Promoting excretion of bilirubin in urine", "Inhibiting the production of bilirubin"],
            answer: "Promoting excretion of bilirubin in urine",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Mid-Term 2026 (First term)"]
        },
        {
            question: "Commercial formulas contain 20 calories per 30 mL. A 1-day-old infant was fed 45 mL every 3 hours. What is the total amount of calories the infant received today?",
            options: ["160 calories", "240 calories", "200 calories", "280 calories"],
            answer: "240 calories",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Mid-Term 2026 (First term)"]
        },
        {
            question: "Neonate born at 33 weeks gestation with a birth weight of 2400 grams would be classified as",
            options: ["Very low birth weight", "Extremely low birth weight", "Very premature", "Low birth weight"],
            answer: "Low birth weight"
        },
        {
            question: "Grunting is an important sign of respiratory distress and is heard during:",
            options: ["Inspiration", "Crying", "Apnea", "Expiration"],
            answer: "Expiration",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Mid-Term 2026 (First term)"]
        },
        {
            question: "When performing an assessment on a neonate, which assessment finding is most suggestive of hypothermia",
            options: ["Bradycardia", "Hyperglycemia", "Shivering", "Metabolic alkalosis"],
            answer: "Bradycardia",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Mid-Term 2026 (First term)"]
        },
        {
            question: "The nurse teaches parents how to understand their toddler child behaviors. The toddler is in which stages of development defined by Erikson:",
            options: ["Trust versus mistrust", "Industry versus inferiority", "Initiative versus guilt", "Autonomy vs. Shame and doubt"],
            answer: "Autonomy vs. Shame and doubt"
        },
        {
            question: "By 2 years primary dentition of ............ while ............ by age of 30 months",
            options: ["20 & 32", "16 & 20", "6 & 8", "8 & 12"],
            answer: "16 & 20"
        },
        {
            question: "At one year head circumference (HC)..............chest circumference (CC)",
            options: ["More than", "Equal", "Less than", "No difference"],
            answer: "More than"
        },
        {
            question: "At age of 11 months, the expected weight is",
            options: ["11Kg", "8 Kg", "9Kg", "10 Kg"],
            answer: "10 Kg"
        },
        {
            question: "The nurse should recognize as an important nursing objective when caring for the child with B-thalassemia, which include:",
            options: ["Promote physical therapy to prevent bone changes", "Foster the family's adjustment to the acute illness", "Promote compliance with transfusion and chelation therapy", "Teach family to prevent tissue deoxygenation"],
            answer: "Promote compliance with transfusion and chelation therapy"
        },
        {
            question: "A child diagnosed with leukemia when admitted to the hospital, the nurse should expect for which of the following complains:",
            options: ["Elevation of the thrombocytes", "Elevation of the leukocytes (neutrophils)", "Bruising easily, fever, and weakness", "Recent weight gain"],
            answer: "Bruising easily, fever, and weakness"
        },
        {
            question: "A child with leukemia is expected to find with anemia, thrombocytopenia & leukopenia, which is called........................",
            options: ["Fanconi anemia", "Pancytopenia", "Hemarthrosis", "Pernicious anemia"],
            answer: "Pancytopenia",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (Second term)"]
        },
        {
            question: "Delivers radiation either inside a body cavity or within body tissue is called:",
            options: ["Brachytherapy radiation", "Beam radiation", "Systemic radiation", "External radiation"],
            answer: "Brachytherapy radiation"
        },
        {
            question: "Classic manifestations of leukemia include all EXCEPT:",
            options: ["Pallor and fatigue", "Easy bruising and bleeding", "Hepatomegaly and splenomegaly", "Hyperpigmentation of the skin"],
            answer: "Hyperpigmentation of the skin"
        },
        {
            question: "Induction therapy in leukemia aims to:",
            options: ["Maintain remission", "Eradicate leukemic cells", "Reduce side effects", "Support nutrition"],
            answer: "Eradicate leukemic cells"
        },
        {
            question: "Children with sickle cell anemia are exposed to many crises, one of them characterized by a decrease or absence of production of RBCs due to suppression of bone marrow.",
            options: ["Vaso-occlusive crisis", "Aplastic crisis", "Hyper-hemolytic crisis", "Splenic sequestration crisis"],
            answer: "Aplastic crisis",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "Hematopoiesis is the process of development of blood cells and other formed elements, which occurs in childhood period at:",
            options: ["Yolk sac, liver and spleen", "Sternum, vertebrae & pelvis", "Bone marrow in all skeleton bone", "Only in vertebrae"],
            answer: "Bone marrow in all skeleton bone",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "In Systemic Lupus Erythematosus, this test is increased when disease is active and can help the physician to measure the degree of disease activity.",
            options: ["Anti-SM antibodies", "Anti- native DNA", "Antinuclear antibodies", "C- reactive protein"],
            answer: "Anti- native DNA",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "The priority in the treatment plan for a child with vaso-occlusive crisis should be include:",
            options: ["Managing pain", "Providing cool environment", "Restricting fluid", "Immobilizing the affected part"],
            answer: "Managing pain"
        },
        {
            question: "Auto antibodies are found almost exclusively in systemic lupus erythematosus, and often help to confirm the diagnosis:",
            options: ["Anti-native DNA antibodies", "Anti-SM antibodies", "Anti phospholipids antibodies", "Antinuclear antibodies"],
            answer: "Anti-SM antibodies",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "The urine analysis result of child with APSGN is expected to have significant proteinuria and .................. casts.",
            options: ["Lipid casts", "Hyaline casts", "WBC casts", "RBCs casts"],
            answer: "RBCs casts"
        },
        {
            question: "The peak incidence of nephrotic syndrome ( MCNS) in children from:",
            options: ["1-2 years", "2-5 years", "5-10 years", "10-12 years"],
            answer: "2-5 years"
        },
        {
            question: "It is a renal infection of the kidney pelvis and parenchyma",
            options: ["Pyelonephritis", "Renal failure", "Acute glomerulonephritis", "Urinary tract infection"],
            answer: "Pyelonephritis"
        },
        {
            question: "It is greatest incidence 2 months to 2 years. It occurs more frequently in girls than boys",
            options: ["Pyelonephritis", "Renal failure", "Acute glomerulonephritis", "Urinary tract infection"],
            answer: "Urinary tract infection"
        },
        {
            question: "Which of the following remove excess fluid, electrolytes and waste from your bloodstream and pass them into your urine",
            options: ["Distal convoluted tubules", "Collecting tubes", "Loop of Henle", "Glomerulus"],
            answer: "Glomerulus"
        },
        {
            question: "What the condition in which both sexes are equally affected",
            options: ["Pyelonephritis", "Renal failure", "Acute glomerulonephritis", "Urinary tract infection"],
            answer: "Renal failure"
        },
        {
            question: "It is clinical state involving increased glomerular permeability to plasma protein",
            options: ["Pyelonephritis", "Nephrotic syndrome", "Acute glomerulonephritis", "Urinary tract infection"],
            answer: "Nephrotic syndrome"
        },
        {
            question: "In nephrotic syndrome, reduction of edema of administration of furosemide of .... dose",
            options: ["2mg/kg", "3mg/kg", "4mg/kg", "1mg/kg"],
            answer: "1mg/kg"
        },
        {
            question: "Position keeps hands near the mouth to provide the infant with midline orientation and to facilitate hand to mouth activities",
            options: ["Nesting position", "Supine position", "Roll out position", "Prone position"],
            answer: "Nesting position",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "One of the following is true of noise exposure for preterm infants in NICUs.",
            options: ["A safe range to decrease physiologic stress is 100-120 dB", "The human voice does not generally exceed the recommended decibel level", "Increased environmental noise levels are a stressor to all infants, including preterm, term, ill, and well", "being inside an incubator sufficiently protects the infant from excessive decibel levels"],
            answer: "Increased environmental noise levels are a stressor to all infants, including preterm, term, ill, and well"
        },
        {
            question: "Kangaroo mother care is:",
            options: ["A natural way of caring for infants", "Expensive way of providing infant care", "Only useful in poor countries", "Only used in intensive care units of large hospitals"],
            answer: "A natural way of caring for infants",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "High Risk Neonate"]
        },
        {
            question: "The NICU environment usually provides sound levels between ....... dB.",
            options: ["80-120 dB", "50-60 dB", "60-70 dB", "30-60 dB"],
            answer: "60-70 dB"
        },
        {
            question: "The infant of kangaroo care should be returned to the incubator if any persisting signs of stress are identified, including",
            options: ["Tachypnea, tachycardia, temperature instability", "Oxygen desaturation, and stable temperature", "Bradycardia and fever", "High oxygen saturation and stable temperature"],
            answer: "Tachypnea, tachycardia, temperature instability"
        },
        {
            question: "Involvement of parents, as much as possible, in the care of their One of the following, they are a key diagnostic indicator of measles",
            options: ["Koplik spots", "Red bluish spots", "Red marks", "Coryza"],
            answer: "Koplik spots"
        },
        {
            question: "One of the following are flat, red spots emerge on the face, often behind the ears and at the hairline",
            options: ["Varicella rash", "Measles rash", "Rubella rash", "Skin rash"],
            answer: "Measles rash"
        },
        {
            question: "Papules develop into thin-walled blisters filled with fluid is known as",
            options: ["Macule", "Crust", "Papule", "Vesicle"],
            answer: "Vesicle",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Mid-Term 2026 (First term)"]
        },
        {
            question: "In a school outbreak of a communicable disease, mode of transmission would be most critical to address in order to prevent further spread",
            options: ["Foodborne transmission", "Vector-borne transmission", "Indirect contact", "Respiratory droplets"],
            answer: "Respiratory droplets"
        },
        {
            question: "Which of the following disease that no Koplik spots appear on it",
            options: ["Chicken pox", "Rubella", "Measles", "Rubeola"],
            answer: "Rubella"
        },
        {
            question: "While feeding 3-month-old infant, who has Tetralogy of Fallot, you notice infant's skin begins to bluish & breathing rate has increased. Your immediate nursing action is to",
            options: ["Continue feeding and place the infant on oxygen", "Stop feeding and provide suction", "Stop feeding, administer oxygen and place the infant in the knee-chest position", "Continue feeding, and assess the infant's heart rate and rhythm"],
            answer: "Stop feeding, administer oxygen and place the infant in the knee-chest position"
        },
        {
            question: "The Apgar score is assessed at 1 and 5 minutes of life. Which of the following is NOT a component of the Apgar score?",
            options: ["Heart rate", "Respiratory effort", "Blood pressure", "Reflex irritability"],
            answer: "Blood pressure"
        },
        {
            question: "The primary goal of drying and stimulating the newborn immediately after birth is to:",
            options: ["Prevent hyperthermia", "Facilitate the initiation of respirations and crying", "Promote maternal-infant bonding", "Allow for accurate Apgar scoring"],
            answer: "Facilitate the initiation of respirations and crying"
        },
        {
            question: "During play, a toddler with a history of tetralogy of Fallot (TOF) might assume which position when tired?",
            options: ["Sitting", "Squatting", "Supine", "Standing"],
            answer: "Squatting",
            repeatCount: 5,
            repeatedIn: ["Important questions in lecture 2024 (Second term)", "Quiz 1 2024 (Second term)", "Quiz 2 2024 (Second term)", "Final 2024 (First term)", "Final 2025 (Second term)"]
        },
        {
            question: "The following complication is a child with an untreated Atrial Septal Defect (ASD) most at risk for developing later in life",
            options: ["Endocarditis", "Aortic aneurysm", "Pulmonary hypertension", "Rheumatic fever"],
            answer: "Pulmonary hypertension"
        },
        {
            question: "Which anomaly is characterized by the four findings: VSD, overriding aorta, pulmonary stenosis, and right ventricular hypertrophy?",
            options: ["Ventricular Septal Defect", "Patent Ductus Arteriosus", "Atrial Septal Defect", "Tetralogy of Fallot"],
            answer: "Tetralogy of Fallot"
        },
        {
            question: "An 8-year-old child was diagnosed with heart failure. Which of the following shows that he is strictly following the directed therapeutic regimen?",
            options: ["Daily use of an antibiotic", "Normal weight for age", "Pulse rate less than 50 beats/minute", "Elevation in red blood cell (RBC) count"],
            answer: "Normal weight for age"
        },
        {
            question: "A nurse provides medication instructions regarding digoxin to a first-time mother. Which statement made by the mother indicates a need for further instructions?",
            options: ["I will offer my child a juice drink after swallowing the medication.", "I will give my child a toy after giving the medication.", "\"I should administer the oral medication sitting in an upright position and with the head elevated.\"", "\"I should mix the medication in the baby food and give it when I feed the child\"."],
            answer: "\"I should mix the medication in the baby food and give it when I feed the child\"."
        },
        {
            question: "The nurse is planning care for a toddler with complex CHD who has been hospitalized multiple times. A key developmental intervention is to:",
            options: ["Keep the child in bed to conserve energy", "Encourage age-appropriate play and normalize the environment", "Limit parental visitation to reduce infection risk", "Restrict fluids to prevent overload"],
            answer: "Encourage age-appropriate play and normalize the environment"
        },
        {
            question: "Precipitating factors or triggers of sickle cell crises include:",
            options: ["All of the above", "Acidosis", "Hypoxia", "Bleeding"],
            answer: "All of the above",
            repeatCount: 3,
            repeatedIn: ["Important questions in lecture 2024 (Second term)", "Final 2025 (First term)", "Mid-Term 2026 (First term)"]
        },
        {
            question: "Small, irregular red spots with a minute bluish-white center first seen on the buccal mucosa opposite the molars 2 days before rash are called:",
            options: ["Red bluish spots", "Koplik spots", "Red marks", "Coryza"],
            answer: "Koplik spots",
            repeatCount: 5,
            repeatedIn: ["Quizzes 2025 (Second term)", "Final 2024 (Summer)", "Final 2025 (First term)", "Mid-Term 2026 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Foreign proteins that stimulate the formation of antibodies are called:",
            options: ["Antibodies", "Antigen", "Antibiotic", "Anti-dot"],
            answer: "Antigen",
            repeatCount: 4,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Mid-Term 2026 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Charts having intrauterine curves, for showing relationships between gestational age and physical growth characteristics of weight, length and head circumference:",
            options: ["High-risk period", "Intrauterine growth chart", "Percentile", "High-risk neonates"],
            answer: "Intrauterine growth chart"
        },
        {
            question: "A severe chronic hemolytic disease in which normal adult hemoglobin A (Hgb A) is completely replaced by abnormal sickle hemoglobin (Hgb S):",
            options: ["Thalassemia", "Favism", "Sickle cell anemia", "Hemophilia"],
            answer: "Sickle cell anemia"
        },
        {
            question: "Surfactant is first produced at about ...... weeks of gestational age, but the type II cells in the lung are not fully mature until about ...... weeks of gestation:",
            options: ["24 & 36", "28 & 38", "24 & 38", "28 & 36"],
            answer: "24 & 36"
        },
        {
            question: "An infant whose birth weight is less than 1000 g is classified as:",
            options: ["LBW", "ELBW", "AGA", "VLBW"],
            answer: "ELBW"
        },
        {
            question: "In this level, care for extremely low-birth-weight (ELBW) infants includes high-frequency ventilation, inhaled nitric oxide, advanced diagnostic imaging and pediatric surgery:",
            options: ["Level IIA", "Level IIB", "Level IIIA", "Level IIIB"],
            answer: "Level IIIB"
        },
        {
            question: "The following diseases are referred to as pediatric communicable diseases:",
            options: ["Genetic disorders common in children", "Non-infectious diseases prevalent in childhood", "Infectious diseases that can be transmitted among children", "Chronic diseases affecting children's growth"],
            answer: "Infectious diseases that can be transmitted among children"
        },
        {
            question: "For preventing crippling effects of bleeding episodes on the joints of children with hemophilia, the nurse should perform:",
            options: ["Deep breathing exercises", "No exercises recommended", "Active range of motion exercises", "Passive range of motion exercises"],
            answer: "Active range of motion exercises"
        },
        {
            question: "...... is a supportive therapy used in children with beta-thalassemia major to minimize the development of hemosiderosis and hemochromatosis:",
            options: ["Corticosteroids", "Chelation therapy", "Blood transfusion", "Gamma globin"],
            answer: "Chelation therapy"
        },
        {
            question: "An infant whose birth weight falls above the 90th percentile on intrauterine growth charts is:",
            options: ["SFD", "LGA", "ELBW", "AGA"],
            answer: "LGA"
        },
        {
            question: "Disease caused by discharges from mucous membranes of the nose and nasopharynx, skin and other lesions of an infected person:",
            options: ["Typhoid", "Diphtheria", "Measles", "German measles"],
            answer: "Diphtheria"
        },
        {
            question: "For confirmation of a child's diagnosis with thalassemia, we should perform:",
            options: ["Rapid fluorescent spot test", "Clotting factors assay", "CBC", "Hemoglobin electrophoresis"],
            answer: "Hemoglobin electrophoresis",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2026 (First term)", "First Pediatrics Theory Quiz 2026"]
        },
        {
            question: "One of the following is a key diagnostic indicator of measles:",
            options: ["Coryza", "Koplik spots", "Red marks", "Red bluish spots"],
            answer: "Koplik spots"
        },
        {
            question: "The most important diagnostic procedure that should be done for an infant of a diabetic mother (IDM) is:",
            options: ["Abdominal sonar", "ECHO", "Brain sonar", "CBC"],
            answer: "ECHO"
        },
        {
            question: "Bleeding in joint cavities, especially the knees, elbows and ankles, leads to pain, limiting fibrous ankylosis of joints and crippling. This is called:",
            options: ["Hematoma", "Hemarthrosis", "Hemosiderosis", "Hemochromatosis"],
            answer: "Hemarthrosis"
        },
        {
            question: "A term newborn with clear airways correctly positioned and heart rate above 100/min is having labored breathing. The next step in management is:",
            options: ["Start positive pressure ventilation", "Start chest compression", "Continuous positive airway pressure", "Deep pharyngeal suction"],
            answer: "Continuous positive airway pressure",
            repeatCount: 7,
            repeatedIn: ["Final 2024 (First term)", "Final 2024 (Summer)", "Final 2025 (First term)", "Final 2025 (Second term)", "Mid-Term 2026 (First term)", "Final Summer Pediatric 2025", "Neonatal examination paper"]
        },
        {
            question: "Papules develop into thin-walled blisters filled with fluid. This is known as:",
            options: ["Macule", "Vesicle", "Papule", "Crust"],
            answer: "Vesicle",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Mid-Term 2026 (First term)"]
        },
        {
            question: "In which stage of kernicterus do long-term sequelae include spasticity, quadriplegia, deafness and mental retardation?",
            options: ["Stage I", "Stage II", "Stage IV", "Stage III"],
            answer: "Stage IV"
        },
        {
            question: "For a vaso-occlusive crisis, initial management includes:",
            options: ["Restricting fluids", "Analgesics, hydration, blood transfusion", "Long-term antibiotic only", "Immediate splenectomy"],
            answer: "Analgesics, hydration, blood transfusion"
        },
        {
            question: "One of the following rashes consists of flat, red spots that emerge on the face, often behind the ears and at the hairline:",
            options: ["Rubella rash", "Varicella rash", "Measles rash", "Skin rash"],
            answer: "Measles rash"
        },
        {
            question: "The most important point in the prophylactic plan for children with hemophilia is:",
            options: ["Administration of anti-hemophilic factor", "Corticosteroids", "Deferoxamine", "Fresh frozen plasma"],
            answer: "Administration of anti-hemophilic factor"
        },
        {
            question: "The insertion depth of an endotracheal tube in a preterm neonate whose gestational age is 31 weeks and weight is 1300 g is:",
            options: ["6.5 cm", "7 cm", "8 cm", "7.5 cm"],
            answer: "7 cm"
        },
        {
            question: "The period of communicability in the context of infectious diseases means:",
            options: ["The incubation period before symptoms appear", "The duration of symptoms experienced by an infected individual", "The time taken for a vaccine to become effective", "The time frame during which an infected person can transmit the disease to others"],
            answer: "The time frame during which an infected person can transmit the disease to others"
        },
        {
            question: "The clinical manifestations of sickle cell anemia are caused by ...... resulting from severe hemolytic anemia and chronic vaso-occlusive episodes:",
            options: ["None of the above", "Ischemia", "Bleeding", "Anemia"],
            answer: "Ischemia",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Mid-Term 2026 (First term)"]
        },
        {
            question: "Antibodies produced after recovery from sickness represent:",
            options: ["Natural active immunity", "Natural passive immunity", "Artificial active immunity", "Artificial passive immunity"],
            answer: "Natural active immunity",
            repeatCount: 5,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Final 2024 (Summer)", "Final 2025 (First term)", "Mid-Term 2026 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "In VLBW and ELBW infants, heat loss from radiation, evaporation and transepidermal water loss is ...... the larger neonate:",
            options: ["7 times greater than", "3 to 5 times greater than", "Less than", "The same as"],
            answer: "3 to 5 times greater than"
        },
        {
            question: "Regarding nutrition of a preterm neonate whose weight is 1100 g, it should be calculated as ...... mL/kg at the 2nd day of life:",
            options: ["180", "150", "120", "100"],
            answer: "120"
        },
        {
            question: "Vaso-occlusive crises can result in a variety of skeletal problems. One of the more frequent problems, occurring primarily in young children aged 6 months to 2 years, is:",
            options: ["Kyphosis", "Hand-and-foot syndrome", "Osteoporosis", "Bone marrow hyperplasia"],
            answer: "Hand-and-foot syndrome",
            repeatCount: 6,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Final 2025 (First term)", "Final 2025 (Second term)", "Mid-Term 2026 (First term)", "First Pediatrics Theory Quiz 2026", "Neonatal examination paper"]
        },
        {
            question: "The process of hematopoiesis of blood cells in children occurs in:",
            options: ["Vertebrae & pelvis", "Bone marrow in all skeleton bones", "Ribs & sternum", "Yolk sac, liver and spleen"],
            answer: "Bone marrow in all skeleton bones"
        },
        {
            question: "A child with β-thalassemia usually suffering from excess iron deposition in the tissues associated with tissue damage which called:",
            options: ["Hemoglobinopathy", "Hemochromatosis", "Hemosiderosis", "Hematopoiesis"],
            answer: "Hemochromatosis"
        },
        {
            question: "Growth can be viewed as: Growth is referred to... Growth is best defined as:",
            options: ["Qualitative change only", "Quantitative change in body size", "Change in behavior and skills", "Emotional and social maturation"],
            answer: "Quantitative change in body size"
        },
        {
            question: "Which psychologist is known for discovering and explaining the concept of mental growth in children?",
            options: ["Sigmund Freud", "Erik Erikson", "Jean Piaget", "Lawrence Kohlberg"],
            answer: "Jean Piaget"
        },
        {
            question: "During the toddler stage (1-3 years), which psychosocial conflict does Erikson describe?",
            options: ["Trust vs. Mistrust", "Autonomy vs. Shame and Doubt", "Initiative vs. Guilt", "Industry vs. Inferiority"],
            answer: "Autonomy vs. Shame and Doubt"
        },
        {
            question: "Which of the following best describes the Cephalocaudal pattern of growth?",
            options: ["Growth progresses from the center of the body outward", "Growth starts from the feet and moves upward", "Growth starts from the head and proceeds toward the feet", "Growth develops equally in all body parts at the same time"],
            answer: "Growth starts from the head and proceeds toward the feet"
        },
        {
            question: "Which growth pattern describes development from the head toward the feet?",
            options: ["Proximodistal", "Cephalocaudal", "General to specific", "Lateral"],
            answer: "Cephalocaudal"
        },
        {
            question: "Chest circumference in a newborn is less than head circumference within:",
            options: ["2-3 cm", "1-2 cm", "4-5 cm", "3-4 cm"],
            answer: "2-3 cm"
        },
        {
            question: "At what age do infants usually double their birth weight?",
            options: ["3-4 months", "5-6 months", "7-8 months", "10-12 months"],
            answer: "5-6 months"
        },
        {
            question: "Which formula is used to calculate the normal weight of a child over 1 year of age?",
            options: ["Weight (kg) = Age (years) × 3 + 4", "Weight (kg) = Age (years) × 4 + 10", "Weight (kg) = Age (years) × 2 + 8", "Weight (kg) = Age (years) × 5 ± 2"],
            answer: "Weight (kg) = Age (years) × 2 + 8"
        },
        {
            question: "Which formula is used to calculate the normal height of a child over 1 year of age?",
            options: ["Height (cm) = Age (years) × 4 + 15", "Height (cm) = Age (years) × 6 + 77", "Height (cm) = Age (years) × 5 + 80", "Height (cm) = Age (years) × 4 + 85"],
            answer: "Height (cm) = Age (years) × 6 + 77"
        },
        {
            question: "What age do most children achieve daytime control of bladder and bowel?",
            options: ["12-18 months", "18-24 months", "24-30 months", "30-36 months"],
            answer: "24-30 months"
        },
        {
            question: "Which of the following behaviors are considered forms of aggression in children to feel important and control others?",
            options: ["Crying and whining", "Lying, stealing, cheating", "Playing and sharing", "Sleeping and eating"],
            answer: "Lying, stealing, cheating"
        },
        {
            question: "What causes a sudden acceleration (\"spurt\") in physical growth in children?",
            options: ["Growth spurt (rapid acceleration in growth rate)", "Complete stop of growth", "Loss of motor coordination", "Decrease in bone density"],
            answer: "Growth spurt (rapid acceleration in growth rate)"
        },
        {
            question: "How is a child affected if raised in an environment lacking proper nutrition and with high exposure to diseases?",
            options: ["Impaired growth, weakened immunity, and potential developmental/health delays", "Accelerated growth without any health issues", "Complete immunity to infections", "No effect on growth or development"],
            answer: "Impaired growth, weakened immunity, and potential developmental/health delays"
        },
        {
            question: "How long does the embryonic stage last after conception?",
            options: ["Up to 8 weeks (about 2 months)", "Up to 1 year", "Up to 5 years", "From birth to 2 years"],
            answer: "Up to 8 weeks (about 2 months)"
        },
        {
            question: "When is the developing child referred to as a \"fetus\"?",
            options: ["From around 8 weeks (2 months) of gestation until birth", "From birth until 1 year of age", "During the preschool period", "After starting school"],
            answer: "From around 8 weeks (2 months) of gestation until birth"
        },
        {
            question: "What is the child called from conception up to 8 weeks (2 months)?",
            options: ["Embryo", "Infant", "Toddler", "Preschooler"],
            answer: "Embryo"
        },
        {
            question: "What does \"viability\" mean in relation to fetal development?",
            options: ["The ability of the fetus to survive outside the uterus", "The child's height in centimeters", "The eruption of primary teeth", "The ability to walk independently"],
            answer: "The ability of the fetus to survive outside the uterus"
        },
        {
            question: "What does \"viability\" mean?",
            options: ["The duration or period during which the fetus/newborn can survive outside the uterus", "The total number of fetal deaths after 20 weeks of gestation", "The baby's birth weight at full term", "The frequency of heartbeats per minute"],
            answer: "The duration or period during which the fetus/newborn can survive outside the uterus",
            repeatCount: 2,
            repeatedIn: ["Growth and Development", "High Risk Neonate"]
        },
        {
            question: "How does a child's weight increase during growth?",
            options: ["Through predictable age-related milestones (doubling, tripling, quadrupling) and monthly/formula-based increments", "By a fixed identical weight every single day for life", "Only after 10 years of age", "Independently of age and nutrition"],
            answer: "Through predictable age-related milestones (doubling, tripling, quadrupling) and monthly/formula-based increments"
        },
        {
            question: "At what age does an infant's birth weight typically double?",
            options: ["6 months", "2 months", "18 months", "3 years"],
            answer: "6 months"
        },
        {
            question: "At what age does a child's birth weight typically triple?",
            options: ["1 year (12 months)", "3 months", "4 years", "6 years"],
            answer: "1 year (12 months)"
        },
        {
            question: "At what age does a child's birth weight typically quadruple?",
            options: ["2 years (24 months)", "6 months", "5 years", "8 years"],
            answer: "2 years (24 months)"
        },
        {
            question: "If a baby is born weighing 3 kg, what is the expected weight at 6 months of age?",
            options: ["6 kg", "3 kg", "9 kg", "12 kg"],
            answer: "6 kg"
        },
        {
            question: "If a mother gave birth at home and the birth weight is unknown, how can the infant's weight be estimated at 9 months?",
            options: ["Using the age-based estimation formula: (Age in months + 9) / 2", "By multiplying age in years by 10", "By measuring chest circumference only", "It cannot be estimated"],
            answer: "Using the age-based estimation formula: (Age in months + 9) / 2"
        },
        {
            question: "When is the estimation formula (Age in months + 9) / 2 used?",
            options: ["When the birth weight is unknown (e.g., unrecorded or home birth)", "Whenever the exact birth weight is already known", "Only in school-age children", "Only for height calculation"],
            answer: "When the birth weight is unknown (e.g., unrecorded or home birth)"
        },
        {
            question: "If an infant's birth weight is 4 kg, what is the expected weight at 1 year (12 months)?",
            options: ["12 kg", "4 kg", "8 kg", "16 kg"],
            answer: "12 kg"
        },
        {
            question: "After how long following birth is true weight gain judged?",
            options: ["After the first two weeks (10–14 days), following the normal initial physiological weight loss", "Immediately at birth", "Only after 1 year", "Only after 5 years"],
            answer: "After the first two weeks (10–14 days), following the normal initial physiological weight loss"
        },
        {
            question: "How much weight does an infant typically gain per month during the first 6 months?",
            options: ["About 3/4 kg (0.75 kg) per month", "About 2 kg per month", "About 100 g per month", "About 5 kg per month"],
            answer: "About 3/4 kg (0.75 kg) per month"
        },
        {
            question: "How much weight does an infant typically gain per month during the second 6 months (6–12 months)?",
            options: ["About 1/2 kg (0.5 kg) per month", "About 3 kg per month", "About 50 g per month", "About 4 kg per month"],
            answer: "About 1/2 kg (0.5 kg) per month"
        },
        {
            question: "How much does head circumference increase by the end of the first month?",
            options: ["About 2 cm", "About 10 cm", "About 0.2 cm", "About 8 cm"],
            answer: "About 2 cm"
        },
        {
            question: "Using the formula (Age in years × 5) + 80, what is the expected height of a 3-year-old child?",
            options: ["95 cm", "85 cm", "105 cm", "80 cm"],
            answer: "95 cm"
        },
        {
            question: "How does head circumference compare to chest circumference from birth through early childhood?",
            options: ["Head circumference is larger at birth, becomes nearly equal around 1 year, and chest circumference exceeds head circumference after 1 year", "Chest circumference is larger at birth and remains larger forever", "Head circumference is always larger until age 10", "They remain equal from birth"],
            answer: "Head circumference is larger at birth, becomes nearly equal around 1 year, and chest circumference exceeds head circumference after 1 year"
        },
        {
            question: "At what age does a child roll from back to side?",
            options: ["4 months", "1 month", "9 months", "12 months"],
            answer: "4 months"
        },
        {
            question: "At what age does a child roll from abdomen (prone) to back?",
            options: ["5 months", "1 month", "10 months", "18 months"],
            answer: "5 months"
        },
        {
            question: "At what age does a child roll from back to abdomen (prone)?",
            options: ["6 months", "2 months", "12 months", "24 months"],
            answer: "6 months"
        },
        {
            question: "At what age does a child sit with support?",
            options: ["4 months", "1 month", "12 months", "24 months"],
            answer: "4 months"
        },
        {
            question: "At what age does a child sit alone leaning forward on hands?",
            options: ["7 months", "2 months", "15 months", "24 months"],
            answer: "7 months"
        },
        {
            question: "At what age does a child sit alone without support?",
            options: ["8 months", "3 months", "18 months", "24 months"],
            answer: "8 months"
        },
        {
            question: "At what age does a child creep up stairs?",
            options: ["Around 15 months", "Around 4 months", "Around 6 months", "Around 4 years"],
            answer: "Around 15 months"
        },
        {
            question: "At what age does a child walk up stairs holding one hand / rail?",
            options: ["Around 18 months", "Around 6 months", "Around 9 months", "Around 5 years"],
            answer: "Around 18 months"
        },
        {
            question: "At what age does a child walk up and down stairs putting both feet on each step?",
            options: ["Around 2 years (24 months)", "Around 6 months", "Around 12 months", "Around 5 years"],
            answer: "Around 2 years (24 months)"
        },
        {
            question: "Should a child be seated on a potty for toilet training before being able to sit, stand, and walk?",
            options: ["No, physical and neuromuscular readiness (sitting, standing, walking stability) is required first", "Yes, immediately from the newborn period", "Readiness is not needed", "Only during the first month of life"],
            answer: "No, physical and neuromuscular readiness (sitting, standing, walking stability) is required first"
        },
        {
            question: "What is the most critical period during infancy?",
            options: ["Neonatal period (day 1 to day 28)", "Post-neonatal period (day 29 to 1 year)", "Toddlerhood (1 to 3 years)", "Adolescence"],
            answer: "Neonatal period (day 1 to day 28)"
        },
        {
            question: "What is the name of the assessment done for the baby right after birth at the first and fifth minutes?",
            options: ["Apgar score", "Glasgow Coma Scale", "Ballard score", "Dubowitz score"],
            answer: "Apgar score"
        },
        {
            question: "What are the five criteria used in the Apgar score?",
            options: ["Heart rate, respiratory effort, muscle tone, reflex irritability, and color", "Weight, length, head circumference, chest circumference, and temperature", "Blood pressure, pulse, oxygen saturation, temperature, and crying", "Feeding reflex, Moro reflex, grasp reflex, rooting reflex, and Babinski reflex"],
            answer: "Heart rate, respiratory effort, muscle tone, reflex irritability, and color"
        },
        {
            question: "What does the infant use for innate reflexes during adaptation to extrauterine life, such as sucking?",
            options: ["Innate reflexes", "Conditioned responses", "Voluntary motor skills", "Cognitive reasoning"],
            answer: "Innate reflexes"
        },
        {
            question: "Who taught the infant how to suck?",
            options: ["No one; it is an innate reflex", "The mother during pregnancy", "The nurse in the delivery room", "The pediatrician"],
            answer: "No one; it is an innate reflex"
        },
        {
            question: "Who taught the infant how to coordinate sucking, swallowing, and breathing during feeding?",
            options: ["No one; it is an innate reflex", "The mother through practice", "Speech therapists", "The infant learns by trial and error after weaning"],
            answer: "No one; it is an innate reflex"
        },
        {
            question: "Why does breastfeeding require a big effort from the infant compared to formula feeding?",
            options: ["Because the infant must coordinate sucking, swallowing, and breathing while stimulating prolactin release to get milk", "Because breast milk is thicker than artificial formula", "Because the baby has to bite the nipple to release milk", "Because breastfeeding only happens when the baby is standing"],
            answer: "Because the infant must coordinate sucking, swallowing, and breathing while stimulating prolactin release to get milk"
        },
        {
            question: "Which hormone does the infant stimulate via the hypothalamus and pituitary gland during breastfeeding?",
            options: ["Prolactin hormone", "Insulin hormone", "Thyroxine hormone", "Growth hormone"],
            answer: "Prolactin hormone"
        },
        {
            question: "What is \"nipple confusion\"?",
            options: ["Confusion in the infant between sucking on a bottle teat and breastfeeding from the mother's breast", "Confusion of the mother about which breast to offer first", "A skin rash around the nipple", "Blocked milk ducts"],
            answer: "Confusion in the infant between sucking on a bottle teat and breastfeeding from the mother's breast"
        },
        {
            question: "What is the percentage of water in foremilk (the first milk that comes down during breastfeeding)?",
            options: ["About 80% water", "About 20% water", "About 50% water", "About 10% water"],
            answer: "About 80% water"
        },
        {
            question: "Why does foremilk contain a high percentage of water?",
            options: ["To lubricate the stomach and stimulate digestive enzymes before nutrients/fats follow", "To replace the need for solid food until two years of age", "To cool down the infant's body temperature", "To prevent digestion in the stomach"],
            answer: "To lubricate the stomach and stimulate digestive enzymes before nutrients/fats follow"
        },
        {
            question: "What does \"gastric emptying time\" mean?",
            options: ["The time the stomach takes to empty/digest the milk or food", "The time required to wash the baby's feeding bottle", "The time between two vaccinations", "The duration of a single breastfeeding session"],
            answer: "The time the stomach takes to empty/digest the milk or food"
        },
        {
            question: "How long does artificial formula stay in the stomach before emptying?",
            options: ["At least three hours (3 hours)", "Thirty minutes", "One hour", "Twelve hours"],
            answer: "At least three hours (3 hours)"
        },
        {
            question: "How often are babies fed artificial formula in nurseries (care schedules)?",
            options: ["Every three hours", "Every 30 minutes", "Once a day", "Every eight hours"],
            answer: "Every three hours"
        },
        {
            question: "What is a high-risk neonate?",
            options: ["A newborn who, regardless of gestational age and birth weight, has a greater-than-average chance of morbidity or mortality", "Any newborn weighing more than 4 kg at birth", "Any newborn delivered by cesarean section", "Any newborn fed exclusively breast milk"],
            answer: "A newborn who, regardless of gestational age and birth weight, has a greater-than-average chance of morbidity or mortality"
        },
        {
            question: "Can a fetus/infant be smaller in weight/growth than expected for its gestational age while its gestational age itself is normal or different?",
            options: ["Yes, intrauterine growth restriction (IUGR) can cause a baby to have smaller growth/weight than expected for gestational age", "No, weight and gestational age are always identical", "Only twins can differ in size", "Only post-term babies differ in size"],
            answer: "Yes, intrauterine growth restriction (IUGR) can cause a baby to have smaller growth/weight than expected for gestational age"
        },
        {
            question: "Give an example of a condition where the baby's growth/weight inside the uterus is less than expected for gestational age (IUGR).",
            options: ["Placental insufficiency / poor placental perfusion or maternal undernutrition", "Excessive maternal weight gain alone", "Normal uncomplicated twin pregnancy at term", "Hyperglycemia with macrosomia"],
            answer: "Placental insufficiency / poor placental perfusion or maternal undernutrition"
        },
        {
            question: "What do we call a baby whose growth/size is smaller than expected for its gestational age / dates?",
            options: ["Small for gestational age (SGA) / Small for dates (SFD) / IUGR", "Large for gestational age (LGA)", "Appropriate for gestational age (AGA)", "Post-mature infant"],
            answer: "Small for gestational age (SGA) / Small for dates (SFD) / IUGR"
        },
        {
            question: "How do we classify a neonate according to size/weight (LGA, AGA, SGA / LBW, VLBW, ELBW)?",
            options: ["By comparing birth weight/growth parameters against standard growth curves/percentiles for gestational age or weight categories", "By eye color and hair length", "By blood group only", "By delivery room temperature"],
            answer: "By comparing birth weight/growth parameters against standard growth curves/percentiles for gestational age or weight categories"
        },
        {
            question: "Does a growth curve alone reflect the infant's exact gestational age in weeks?",
            options: ["No, it does not directly tell exact gestational age; it gives a measurement/percentile comparison", "Yes, it always gives the exact day of conception", "Yes, it replaces ultrasound completely", "No, growth curves are not used for infants"],
            answer: "No, it does not directly tell exact gestational age; it gives a measurement/percentile comparison"
        },
        {
            question: "When is the infant's weight measured?",
            options: ["Daily", "Once a month", "Once a year", "Only at discharge"],
            answer: "Daily"
        },
        {
            question: "When are head circumference and chest circumference measured?",
            options: ["Weekly", "Every hour", "Every five years", "Only at birth"],
            answer: "Weekly"
        },
        {
            question: "When is abdominal girth measured?",
            options: ["Before each feeding", "Once a week", "Once a month", "Only after bathing"],
            answer: "Before each feeding"
        },
        {
            question: "If an infant's birth weight is 4 kg, what is the expected weight at 2 years (24 months)?",
            options: ["16 kg", "8 kg", "12 kg", "20 kg"],
            answer: "16 kg"
        },
        {
            question: "At what age does a child walk up and down stairs alternating feet (one foot per step)?",
            options: ["Around 2.5 years (30 months)", "Around 8 months", "Around 12 months", "Around 6 years"],
            answer: "Around 2.5 years (30 months)"
        },
        {
            question: "What marks the end of the preschool age stage?",
            options: ["Around 5 to 6 years of age (prior to school entry)", "1 year of age", "2 years of age", "Infancy"],
            answer: "Around 5 to 6 years of age (prior to school entry)"
        },
        {
            question: "A newborn who has a greater than average chance of morbidity or mortality, regardless of gestational age or birth weight, is called:",
            options: ["Low Birth Weight infant", "Preterm neonate", "High Risk Neonate", "Normal neonate"],
            answer: "High Risk Neonate"
        },
        {
            question: "The Most Common Example For SGA (Small Gestational Age) is:",
            options: ["MAS", "IUGR", "RDS", "TTM"],
            answer: "IUGR"
        },
        {
            question: "Extremely low-birth-weight (ELBW) infant is defined as an infant whose birth weight is:",
            options: ["Less than 2000 g", "Less than 1500 g", "Less than 1000 g", "Less than 500 g"],
            answer: "Less than 1000 g"
        },
        {
            question: "Which term describes an infant whose birth weight is less than 2500 g regardless of gestational age?",
            options: ["Appropriate-for-gestational-age infant", "Large-for-gestational-age infant", "Low-birth-weight infant", "Small-for-gestational-age infant"],
            answer: "Low-birth-weight infant"
        },
        {
            question: "An infant whose birth weight is less than 1500 g is classified as:",
            options: ["Extremely low-birth-weight infant", "Very low-birth-weight infant", "Low-birth-weight infant", "Small-for-date infant"],
            answer: "Very low-birth-weight infant"
        },
        {
            question: "Which term describes an infant whose weight falls between the 10th and 90th percentiles on intrauterine growth curves?",
            options: ["Small-for-date infant", "Large-for-gestational-age infant", "Appropriate-for-gestational-age infant", "Low-birth-weight infant"],
            answer: "Appropriate-for-gestational-age infant"
        },
        {
            question: "An infant whose intrauterine growth was slowed and whose birth weight falls below the 10th percentile is called:",
            options: ["Small-for-gestational-age infant", "Appropriate-for-gestational-age infant", "Large-for-gestational-age infant", "Very low-birth-weight infant"],
            answer: "Small-for-gestational-age infant"
        },
        {
            question: "Large-for-gestational-age infants have birth weight:",
            options: ["Between 10th-90th percentiles", "Below 10th percentile", "Above 90th percentile", "Below 5th percentile"],
            answer: "Above 90th percentile"
        },
        {
            question: "An infant weighs 1300 g. This infant is classified as:",
            options: ["Low-birth-weight infant", "Very low-birth-weight infant", "Extremely low-birth-weight infant", "Small-for-gestational-age infant"],
            answer: "Very low-birth-weight infant"
        },
        {
            question: "A newborn has a birth weight of 900 g. This newborn is considered:",
            options: ["Very low-birth-weight infant", "Extremely low-birth-weight infant", "Low-birth-weight infant", "Appropriate-for-gestational-age infant"],
            answer: "Extremely low-birth-weight infant"
        },
        {
            question: "A neonate weighs 2200 g at birth. This infant is:",
            options: ["Low-birth-weight infant", "Very low-birth-weight infant", "Appropriate-for-gestational-age infant", "Large-for-gestational-age infant"],
            answer: "Low-birth-weight infant"
        },
        {
            question: "A newborn's birth weight is 3100 g, and this weight is between the 10th and 90th percentiles. The infant is:",
            options: ["Small-for-gestational-age infant", "Appropriate-for-gestational-age infant", "Large-for-gestational-age infant", "Very low-birth-weight infant"],
            answer: "Appropriate-for-gestational-age infant"
        },
        {
            question: "An infant weighs 1800 g and his birth weight is below the 10th percentile. This infant is:",
            options: ["Low-birth-weight infant", "Small-for-gestational-age infant", "Large-for-gestational-age infant", "Extremely low-birth-weight infant"],
            answer: "Small-for-gestational-age infant"
        },
        {
            question: "A baby is born weighing 4200 g, and this weight is above the 90th percentile. This baby is:",
            options: ["Small-for-date infant", "Large-for-gestational-age infant", "Appropriate-for-gestational-age infant", "Low-birth-weight infant"],
            answer: "Large-for-gestational-age infant"
        },
        {
            question: "A preterm infant weighs 1450 g. This weight category is:",
            options: ["Extremely low-birth-weight", "Very low-birth-weight", "Low-birth-weight", "Large-for-gestational-age"],
            answer: "Very low-birth-weight"
        },
        {
            question: "An infant's birth weight is 980 g. According to classification, this infant is:",
            options: ["Low-birth-weight", "Very low-birth-weight", "Extremely low-birth-weight", "Small-for-gestational-age"],
            answer: "Extremely low-birth-weight"
        },
        {
            question: "A term infant weighs 2600 g, placing him between the 10th and 90th percentiles. He is:",
            options: ["Appropriate-for-gestational-age infant", "Small-for-date infant", "Low-birth-weight infant", "Very low-birth-weight infant"],
            answer: "Appropriate-for-gestational-age infant"
        },
        {
            question: "A newborn weighs 1900 g but falls below the 10th percentile for gestational age. This infant is:",
            options: ["Low-birth-weight infant", "Small-for-gestational-age infant", "Large-for-gestational-age infant", "Appropriate-for-gestational-age infant"],
            answer: "Small-for-gestational-age infant"
        },
        {
            question: "A newborn is delivered at 35 weeks of gestation. This infant is:",
            options: ["Full-term infant", "Preterm infant", "Late-preterm infant", "Post-term infant"],
            answer: "Preterm infant"
        },
        {
            question: "A baby is born at 33 weeks of gestation. This baby is classified as:",
            options: ["Preterm infant", "Late-preterm infant", "Full-term infant", "Post-term infant"],
            answer: "Preterm infant"
        },
        {
            question: "An infant born at 39 weeks of gestation is considered:",
            options: ["Late-preterm", "Preterm", "Full-term infant", "Post-term"],
            answer: "Full-term infant"
        },
        {
            question: "A neonate delivered at 42 weeks exactly is classified as:",
            options: ["Preterm infant", "Full-term infant", "Late-preterm infant", "Post-term infant"],
            answer: "Post-term infant"
        },
        {
            question: "A newborn is delivered at 43 weeks of gestation. This is considered:",
            options: ["Full-term infant", "Preterm infant", "Late-preterm infant", "Post-term infant"],
            answer: "Post-term infant"
        },
        {
            question: "A baby is born at 36 weeks of gestation. This infant is:",
            options: ["Full-term infant", "Preterm infant", "Late-preterm infant", "Post-term infant"],
            answer: "Late-preterm infant"
        },
        {
            question: "An infant delivered at 27 weeks of gestation is:",
            options: ["Post-term", "Preterm infant", "Late-preterm infant", "Full-term"],
            answer: "Preterm infant"
        },
        {
            question: "A baby is born at 38 weeks and 2 days. This infant is:",
            options: ["Preterm", "Late-preterm", "Full-term infant", "Post-term"],
            answer: "Full-term infant"
        },
        {
            question: "A newborn delivered at 41 weeks of gestation is classified as:",
            options: ["Post-term", "Full-term infant", "Preterm infant", "Late-preterm infant"],
            answer: "Full-term infant"
        },
        {
            question: "An infant is born at 34 weeks of gestation. This infant is:",
            options: ["Preterm", "Late-preterm", "Full-term", "Post-term"],
            answer: "Preterm"
        },
        {
            question: "A baby is delivered at 37 weeks exactly. This infant is:",
            options: ["Preterm infant", "Full-term infant", "Late-preterm infant", "Post-term infant"],
            answer: "Full-term infant"
        },
        {
            question: "An infant is born at 40 weeks and 5 days. This baby is:",
            options: ["Full-term infant", "Late-preterm infant", "Preterm infant", "Post-term infant"],
            answer: "Full-term infant"
        },
        {
            question: "A newborn is delivered at 32 weeks. This infant is classified as:",
            options: ["Late-preterm", "Preterm infant", "Full-term infant", "Post-term infant"],
            answer: "Preterm infant"
        },
        {
            question: "A baby is born at 44 weeks of gestation. This infant is:",
            options: ["Full-term", "Late-preterm", "Preterm", "Post-term infant"],
            answer: "Post-term infant"
        },
        {
            question: "An infant delivered at 34 weeks and 6 days is:",
            options: ["Full-term infant", "Preterm infant", "Late-preterm infant", "Post-term infant"],
            answer: "Preterm infant"
        },
        {
            question: "A neonate born at 28 weeks is considered:",
            options: ["Post-term", "Late-preterm", "Preterm infant", "Full-term"],
            answer: "Preterm infant"
        },
        {
            question: "A baby is delivered at 38 weeks exactly, without complications. This infant is:",
            options: ["Preterm", "Late-preterm", "Full-term", "Post-term"],
            answer: "Full-term"
        },
        {
            question: "An infant born at 41 weeks and 6 days is:",
            options: ["Full-term infant", "Late-preterm infant", "Preterm infant", "Post-term infant"],
            answer: "Full-term infant"
        },
        {
            question: "A newborn is delivered at 30 weeks due to maternal complications. This infant is:",
            options: ["Late-preterm", "Full-term", "Preterm infant", "Post-term"],
            answer: "Preterm infant"
        },
        {
            question: "A baby is born at 35 weeks and 2 days. This infant is:",
            options: ["Full-term infant", "Late-preterm infant", "Post-term infant", "Preterm infant"],
            answer: "Preterm infant"
        },
        {
            question: "A mother delivered her baby at 36 weeks after experiencing premature rupture of membranes. The baby shows mild respiratory distress but stable vitals. The infant is classified as:",
            options: ["Full-term infant", "Preterm infant", "Late-preterm infant", "Post-term infant"],
            answer: "Late-preterm infant"
        },
        {
            question: "A neonate was born at 31 weeks due to maternal hypertension. The infant requires NICU admission. This baby is:",
            options: ["Preterm infant", "Full-term infant", "Late-preterm infant", "Post-term infant"],
            answer: "Preterm infant"
        },
        {
            question: "An infant born at 34 weeks of gestation is MOST accurately classified as:",
            options: ["Preterm infant", "Late-preterm infant", "Full-term infant", "Post-term infant"],
            answer: "Preterm infant"
        },
        {
            question: "A newborn delivered at 43 weeks presents with dry, peeling skin and long nails. The gestational age places him as:",
            options: ["Full-term infant", "Late-preterm infant", "Post-term infant", "Preterm infant"],
            answer: "Post-term infant"
        },
        {
            question: "A baby is delivered at 38 weeks, but he is small in size due to intrauterine growth restriction (IUGR). His gestational age category is:",
            options: ["Preterm infant", "Late-preterm infant", "Full-term infant", "Post-term infant"],
            answer: "Full-term infant"
        },
        {
            question: "A nurse is assessing a newborn delivered at 37 weeks. Which statement is TRUE?",
            options: ["The infant is still considered preterm", "The infant is considered late-preterm", "The infant is considered full-term", "The infant is considered post-term"],
            answer: "The infant is considered full-term"
        },
        {
            question: "A baby is delivered at 35 weeks, but weighs 3900 g. What is the gestational age classification?",
            options: ["Full-term", "Late-preterm", "Post-term", "Preterm"],
            answer: "Preterm"
        },
        {
            question: "A newborn 34 weeks, 1800 g, moderately ill, expected to recover quickly, and not requiring subspecialty care.",
            options: ["Level I", "Level IIA", "Level IIB", "Level III"],
            answer: "Level IIB"
        },
        {
            question: "A newborn 30 weeks, 1400 g, requiring CPAP and possibly mechanical ventilation for <24 hours.",
            options: ["Level I", "Level IIA", "Level IIB", "Level IIIA"],
            answer: "Level IIIA"
        },
        {
            question: "A newborn 27 weeks, 900 g, requiring high-frequency ventilation.",
            options: ["Level IIA", "Level IIB", "Level IIIA", "Level IIIB"],
            answer: "Level IIIB"
        },
        {
            question: "A term newborn, 3000 g, requiring only routine maternal-newborn care.",
            options: ["Level I", "Level IIA", "Level IIB", "Level III"],
            answer: "Level I"
        },
        {
            question: "A newborn 29 weeks, 1100 g, requiring conventional mechanical ventilation only.",
            options: ["Level IIB", "Level IIIA", "Level IIIB", "Level IIIC"],
            answer: "Level IIIA"
        },
        {
            question: "A newborn with a severe congenital cardiac defect, requiring ECMO and cardiac surgery.",
            options: ["Level IIIA", "Level IIIB", "Level IIIC", "Level IIB"],
            answer: "Level IIIC"
        },
        {
            question: "Increase of RDS (HMD). \"hyaline membrane disease\"... the most crucial treatment is:",
            options: ["O2 (Oxygen therapy)", "CPAP (Continuous Positive Airway Pressure)", "SRD (Surfactant Replacement Dose)", "IVF (Intravenous Fluids)"],
            answer: "SRD (Surfactant Replacement Dose)"
        },
        {
            question: "Infant weighs 1300 g and is 5 days old. What is the incubator temperature?",
            options: ["32.0 °C", "33.0 °C", "34.0 °C", "35.0 °C"],
            answer: "33.0 °C"
        },
        {
            question: "Infant weighs 1200 g and is 10 days old. What is the incubator temperature?",
            options: ["33.0 °C", "35.0 °C", "36.0 °C", "32.5 °C"],
            answer: "33.0 °C"
        },
        {
            question: "Infant weighs 1800 g and is 15 days old. What is the incubator temperature?",
            options: ["33.5 °C", "34.5 °C", "35.5 °C", "32.5 °C"],
            answer: "32.5 °C"
        },
        {
            question: "Infant weighs 2300 g and is 5 days old. What is the incubator temperature?",
            options: ["33.0 °C", "34.0 °C", "32.5 °C", "35.0 °C"],
            answer: "32.5 °C"
        },
        {
            question: "Infant weighs 2800 g and is 10 days old. What is the incubator temperature?",
            options: ["32.0 °C", "33.0 °C", "34.0 °C", "31.5 °C"],
            answer: "31.5 °C"
        },
        {
            question: "Infant weighs 3200 g and is 5 days old. What is the incubator temperature?",
            options: ["32.0 °C", "33.0 °C", "34.0 °C", "31.5 °C"],
            answer: "32.0 °C"
        },
        {
            question: "Infant weighs 900 g and is 0 day old. What is the incubator temperature?",
            options: ["35.5 °C", "34.5 °C", "36.0 °C", "33.5 °C"],
            answer: "35.5 °C"
        },
        {
            question: "Infant weighs 1500 g and is 10 days old. What is the incubator temperature?",
            options: ["32.5 °C", "33.5 °C", "34.5 °C", "35.0 °C"],
            answer: "32.5 °C"
        },
        {
            question: "Infant weighs 2500 g and is 15 days old. What is the incubator temperature?",
            options: ["31.0 °C", "32.0 °C", "33.0 °C", "34.0 °C"],
            answer: "31.0 °C"
        },
        {
            question: "Infant weighs 1800 g on Day 0. What is the incubator temperature?",
            options: ["35.0 °C", "34.0 °C", "33.5 °C", "36.0 °C"],
            answer: "34.0 °C"
        },
        {
            question: "Infant 2000-2500 g at Day 5 should be set at 33.0 °C. (T/F)",
            options: ["True", "False", "Not applicable", "Unknown"],
            answer: "False"
        },
        {
            question: "Infant weighing 3000 g at Day 15 needs 32.0 °C. (T/F)",
            options: ["True", "False", "Not applicable", "Unknown"],
            answer: "False"
        },
        {
            question: "Lower birth weight infants require higher incubator temperature. (T/F)",
            options: ["True", "False", "Not applicable", "Unknown"],
            answer: "True"
        },
        {
            question: "What is the first immediate action done after birth to prevent neonatal hypothermia?",
            options: ["Early bathing", "Skin-to-skin contact", "Eye prophylaxis", "Umbilical cord care"],
            answer: "Skin-to-skin contact"
        },
        {
            question: "Skin-to-skin contact helps the newborn mainly by:",
            options: ["Increasing oxygen need", "Increasing heat loss", "Providing thermal protection", "Delaying bonding"],
            answer: "Providing thermal protection"
        },
        {
            question: "Kangaroo Mother Care (KMC) includes which of the following?",
            options: ["Incubator care only", "Early skin-to-skin contact", "Formula feeding", "Delayed breastfeeding"],
            answer: "Early skin-to-skin contact"
        },
        {
            question: "What is the first nursing action immediately after birth?",
            options: ["Provide privacy", "Assess Apgar score", "Prevent hypothermia", "Clean the umbilical cord"],
            answer: "Prevent hypothermia"
        },
        {
            question: "The leading cause of early neonatal death is:",
            options: ["Sepsis", "Birth injury", "Hypothermia", "Respiratory distress"],
            answer: "Hypothermia"
        },
        {
            question: "Which therapy is most commonly used in the management of RDS (Hyaline Membrane Disease) in neonates?",
            options: ["Oxygen therapy", "SRT (Surfactant Replacement Therapy)", "Antibiotics", "Corticosteroids"],
            answer: "SRT (Surfactant Replacement Therapy)"
        },
        {
            question: "SRT (Surfactant Replacement Therapy) is used to:",
            options: ["Reduce alveolar surface tension", "Increase mucus production", "Treat infections", "Replace red blood cells"],
            answer: "Reduce alveolar surface tension",
            repeatCount: 2,
            repeatedIn: ["High Risk Neonate", "Essay and short-answer questions"]
        },
        {
            question: "Which infant is at highest risk for RDS (Hyaline Membrane Disease)?",
            options: ["Full-term infant", "Preterm infant", "Infant with congenital heart disease", "Infant with jaundice"],
            answer: "Preterm infant"
        },
        {
            question: "The main complication of untreated RDS is:",
            options: ["Alveolar collapse", "Pneumothorax", "Bronchitis", "Asthma"],
            answer: "Alveolar collapse"
        },
        {
            question: "Which type of respiratory sound is most commonly heard in infants with obstructive lung disease?",
            options: ["Inspiratory", "Expiratory", "Both equally", "None"],
            answer: "Expiratory"
        },
        {
            question: "Expiratory wheezing is indicative of:",
            options: ["Upper airway obstruction", "Lower airway obstruction", "Normal lung", "Cardiac problem"],
            answer: "Lower airway obstruction"
        },
        {
            question: "Which type of feeding is associated with a higher risk of complications compared to breast milk in preterm infants?",
            options: ["Breast milk", "Donor milk", "Artificial formula", "Minimal enteral feeding"],
            answer: "Artificial formula"
        },
        {
            question: "A newborn has tachypnea (>60/min) and nasal flaring. What is the grade?",
            options: ["Grade I", "Grade II", "Grade III", "Grade IV"],
            answer: "Grade I"
        },
        {
            question: "Which finding is essential for diagnosing Grade II respiratory distress?",
            options: ["Grunting", "Subcostal retraction", "Cyanosis", "Nasal flaring only"],
            answer: "Subcostal retraction"
        },
        {
            question: "A baby has tachypnea, retractions, and grunting. The baby is pink in room air. What is the grade?",
            options: ["Grade I", "Grade II", "Grade III", "Grade IV"],
            answer: "Grade III"
        },
        {
            question: "What sign distinguishes Grade IV from Grade III?",
            options: ["Grunting", "Cyanosis on room air", "Retractions", "Tachypnea"],
            answer: "Cyanosis on room air"
        },
        {
            question: "Grunting in RDS is heard during:",
            options: ["Expiration", "Inspiration", "Both", "None"],
            answer: "Expiration"
        },
        {
            question: "Which type of apnea is considered the most common in newborns?",
            options: ["Central apnea", "Obstructive apnea", "Mixed apnea", "Secondary apnea"],
            answer: "Central apnea"
        },
        {
            question: "Which serum glucose level indicates hypoglycemia in a term neonate?",
            options: ["55 mg/dl", "48 mg/dl", "40 mg/dl", "60 mg/dl"],
            answer: "40 mg/dl"
        },
        {
            question: "Hypoglycemia in a preterm neonate is diagnosed when serum glucose level is:",
            options: ["<40 mg/dl", "<30 mg/dl", "<50 mg/dl", "<45 mg/dl"],
            answer: "<50 mg/dl"
        },
        {
            question: "The normal plasma glucose level in neonates of normoglycemic mothers is approximately:",
            options: ["90-95 mg/dl", "80-85 mg/dl", "78-80 mg/dl", "75-78 mg/dl"],
            answer: "78-80 mg/dl"
        },
        {
            question: "A newborn is diagnosed with hypoglycemia and needs 5% glucose at a dose of 2 ml per kilogram. If the baby weighs 2.5 kg, how much glucose solution should be given?",
            options: ["3 ml", "4 ml", "5 ml", "6 ml"],
            answer: "5 ml"
        },
        {
            question: "Which sleeping position is most strongly associated with Sudden Infant Death Syndrome (SIDS)?",
            options: ["Lateral position", "Supine position", "Prone position", "Semi-fowler position"],
            answer: "Prone position"
        },
        {
            question: "What technique using a pacifier can help bring the infant to a quiet alert state before feeding?",
            options: ["Rooting reflex", "Breast massage", "Nonnutritive sucking (NNS)", "Burping the infant"],
            answer: "Nonnutritive sucking (NNS)"
        },
        {
            question: "The breakdown products of the blood in Hutch hematoma can lead to:",
            options: ["Normal brain function", "Pathological jaundice", "Physiological jaundice", "No complications"],
            answer: "Pathological jaundice"
        },
        {
            question: "Heat loss that results from conversion of liquid on an exposed surface to vapor is called:",
            options: ["Conduction", "Radiation", "Evaporation", "Convection"],
            answer: "Evaporation"
        },
        {
            question: "Heat loss due to direct contact between the infant's skin and a cold solid object is:",
            options: ["Convection", "Conduction", "Evaporation", "Radiation"],
            answer: "Conduction"
        },
        {
            question: "Heat loss that results from exposure of the infant to air currents is:",
            options: ["Radiation", "Convection", "Conduction", "Evaporation"],
            answer: "Convection"
        },
        {
            question: "Keeping the infant away from cold walls or windows prevents which type of heat loss?",
            options: ["Evaporation", "Conduction", "Radiation", "Convection"],
            answer: "Radiation"
        },
        {
            question: "Drying the infant immediately after birth mainly prevents:",
            options: ["Conduction", "Evaporation", "Convection", "Radiation"],
            answer: "Evaporation"
        },
        {
            question: "An infant weighing 500-600 g usually requires an ET tube depth of:",
            options: ["6.5 cm", "5.5 cm", "7.0 cm", "8.0 cm"],
            answer: "5.5 cm"
        },
        {
            question: "The appropriate ET tube depth for a baby weighing 1100-1400 g is:",
            options: ["6.0 cm", "6.5 cm", "7.0 cm", "8.5 cm"],
            answer: "7.0 cm"
        },
        {
            question: "A neonate with gestational age 35-37 weeks typically weighs:",
            options: ["500-600 g", "900-1000 g", "1900-2400 g", "2500-3100 g"],
            answer: "2500-3100 g"
        },
        {
            question: "The ET tube depth for a 2500-3100 g newborn is:",
            options: ["7.5 cm", "8.0 cm", "8.5 cm", "9.0 cm"],
            answer: "8.0 cm"
        },
        {
            question: "A baby with GA 38-40 weeks usually requires ET tube depth:",
            options: ["8.5 cm", "9.0 cm", "7.0 cm", "6.5 cm"],
            answer: "9.0 cm"
        },
        {
            question: "What do we call a baby whose gestational characteristics indicate 25 weeks while their actual age is 36 weeks?",
            options: ["Small for gestational age (SGA)", "Large for gestational age (LGA)", "Appropriate for gestational age (AGA)", "Preterm infant"],
            answer: "Small for gestational age (SGA)"
        },
        {
            question: "When the elbow crosses the midline during the scarf sign, does that decrease or increase the score?",
            options: ["Decreases the score", "Increases the score", "Has no effect on the score", "Makes the score invalid"],
            answer: "Decreases the score"
        },
        {
            question: "Which infants make up the majority of large for gestational age (LGA) cases?",
            options: ["Infants of diabetic mothers (IDM)", "Infants born with intrauterine growth restriction (IUGR)", "Late preterm infants", "Post-term infants"],
            answer: "Infants of diabetic mothers (IDM)"
        },
        {
            question: "What is the first manifestation or first cause of infant of diabetic mother (IDM) that we must think of right after birth?",
            options: ["Hypoglycemia in the newborn", "Hypercalcemia in the newborn", "Polycythemia in the newborn", "Hyperbilirubinemia in the newborn"],
            answer: "Hypoglycemia in the newborn"
        },
        {
            question: "What is the most important examination that should be done for an infant of a diabetic mother (IDM)?",
            options: ["Echocardiogram", "Brain ultrasound", "Abdominal ultrasound", "Complete blood count (CBC)"],
            answer: "Echocardiogram"
        },
        {
            question: "What is the classical example of small for gestational age (SGA)?",
            options: ["Intrauterine growth restriction (IUGR)", "Infant of diabetic mother (IDM)", "Post-term infant", "Late preterm infant"],
            answer: "Intrauterine growth restriction (IUGR)"
        },
        {
            question: "If a baby is born at 35 weeks of gestation, what is their classification?",
            options: ["Late preterm", "Full term", "Post-term", "Extreme preterm"],
            answer: "Late preterm"
        },
        {
            question: "What do we call a baby born after 42 weeks of gestation?",
            options: ["Post-term", "Preterm", "Term", "Late preterm"],
            answer: "Post-term"
        },
        {
            question: "What do we call a baby born alive, even if they die shortly after birth, such as after a few seconds or minutes?",
            options: ["Live birth", "Stillbirth", "Fetal death", "Abortion"],
            answer: "Live birth"
        },
        {
            question: "What do we call a fetus inside the uterus before birth, versus after birth?",
            options: ["Fetus inside the uterus, and newborn after birth", "Newborn inside the uterus, and infant after birth", "Infant inside the uterus, and fetus after birth", "Embryo inside the uterus, and toddler after birth"],
            answer: "Fetus inside the uterus, and newborn after birth"
        },
        {
            question: "What do we call a baby born before 20 weeks of gestation (before viability)?",
            options: ["Abortion", "Live birth", "Stillbirth", "Neonatal death"],
            answer: "Abortion"
        },
        {
            question: "What do we call a baby who is born alive and then dies at 10 seconds of age?",
            options: ["Live birth", "Stillbirth", "Fetal death", "Intrauterine death"],
            answer: "Live birth"
        },
        {
            question: "What is the calculation or meaning of perinatal mortality?",
            options: ["Total number of fetal deaths (after 20 weeks of gestation) and early neonatal deaths per live births", "Total number of abortions and late neonatal deaths per total births", "Total number of infant deaths under one year per live births", "Total number of maternal deaths per live births"],
            answer: "Total number of fetal deaths (after 20 weeks of gestation) and early neonatal deaths per live births"
        },
        {
            question: "What does \"manifest\" mean in this context?",
            options: ["To appear or show signs or symptoms", "To undergo surgical resuscitation", "To be transferred to another hospital", "To be discharged home immediately"],
            answer: "To appear or show signs or symptoms"
        },
        {
            question: "What does \"perinatal mortality\" mean?",
            options: ["Total number of fetal deaths and early neonatal deaths per 1,000 live births", "Total number of abortions before 20 weeks per 1,000 live births", "Total number of deaths after one year of age per 1,000 live births", "Total number of maternal deaths during pregnancy per 1,000 births"],
            answer: "Total number of fetal deaths and early neonatal deaths per 1,000 live births"
        },
        {
            question: "If we have 50 children at 18 weeks of gestational age, 100 children aged one month, 100 children aged 25 days, and 100 children at 27 weeks of gestation, calculate the percentage of perinatal mortality.",
            options: ["Cannot be calculated accurately because the required total number of live births is missing from the given data (and the 18-week group is below 20 weeks / abortion threshold, while the 1-month group is beyond the early/neonatal period)", "10%", "25%", "50%"],
            answer: "Cannot be calculated accurately because the required total number of live births is missing from the given data (and the 18-week group is below 20 weeks / abortion threshold, while the 1-month group is beyond the early/neonatal period)"
        },
        {
            question: "For a fetus or infant at 19 weeks of gestation, do we include them in the perinatal mortality calculation or exclude them?",
            options: ["Exclude them because before 20 weeks of gestation it is considered an abortion rather than a viable fetus/perinatal death", "Include them as early neonatal deaths", "Include them as late neonatal deaths", "Include them regardless of gestational age"],
            answer: "Exclude them because before 20 weeks of gestation it is considered an abortion rather than a viable fetus/perinatal death"
        },
        {
            question: "If we have 100 children who were born and died at 31 days of age, are they included in the perinatal mortality calculation?",
            options: ["No, because 31 days exceeds the 28-day neonatal period", "Yes, they are counted as early neonatal deaths", "Yes, they are counted as fetal deaths", "Yes, because any infant who dies after birth is counted"],
            answer: "No, because 31 days exceeds the 28-day neonatal period"
        },
        {
            question: "What is the neonatal period?",
            options: ["From birth up to 28 days of life", "From birth up to 7 days of life", "From 20 weeks of gestation up to birth", "From 1 month up to 1 year of life"],
            answer: "From birth up to 28 days of life"
        },
        {
            question: "If a child is 25 days old and dies, is that child included in the perinatal mortality calculation?",
            options: ["Yes, because 25 days is within the first 28 days (neonatal period)", "No, because only children over 28 days are included", "No, because perinatal mortality only counts deaths inside the uterus", "No, because 25 days is considered an abortion"],
            answer: "Yes, because 25 days is within the first 28 days (neonatal period)"
        },
        {
            question: "If a child is born at 23 weeks of gestation (viable / intrauterine), is that child included or not included?",
            options: ["Included because 23 weeks is past the 20-week threshold of viability", "Not included because anything under 28 weeks is an abortion", "Not included because only full-term babies are counted", "Not included because viability starts at 30 weeks"],
            answer: "Included because 23 weeks is past the 20-week threshold of viability"
        },
        {
            question: "A pregnant mother comes at 19 weeks of gestation and the fetus is found dead—is that counted as a perinatal death?",
            options: ["No, because under 20 weeks of gestation it is classified as an abortion", "Yes, because any dead fetus is counted as perinatal mortality", "Yes, because 19 weeks is considered a late neonatal death", "Yes, if the mother has no other children"],
            answer: "No, because under 20 weeks of gestation it is classified as an abortion"
        },
        {
            question: "If a baby is born at 28 weeks of gestation and is healthy, is that baby included in the perinatal mortality calculation?",
            options: ["No, because the baby is alive and healthy, not a fetal or neonatal death", "Yes, because 28 weeks is always counted as a death", "Yes, because any preterm baby is counted in mortality", "Yes, if the baby weighs more than 1,000 grams"],
            answer: "No, because the baby is alive and healthy, not a fetal or neonatal death"
        },
        {
            question: "What are the causes of preterm birth or high-risk neonates?",
            options: ["Maternal conditions such as diabetes, hypertension, family history, substance addiction, poor nutrition, cardiac problems, multiple gestation, or cesarean delivery", "Only exposure to cold weather after birth", "Drinking plain water during pregnancy", "Having a birth weight above 4,000 grams"],
            answer: "Maternal conditions such as diabetes, hypertension, family history, substance addiction, poor nutrition, cardiac problems, multiple gestation, or cesarean delivery"
        },
        {
            question: "What does \"guilt feeling\" mean?",
            options: ["Feeling of remorse or self-blame", "Feeling of extreme happiness", "Feeling of hunger after a shift", "Feeling of sleepiness during a lecture"],
            answer: "Feeling of remorse or self-blame"
        },
        {
            question: "How should we care for or assign infants in the unit according to level of care?",
            options: ["Assign critical infants one-to-one, less critical infants one-to-three or one-to-four depending on stability and care needs", "Assign all infants randomly regardless of condition", "Place all critical infants with a single nurse alongside ten healthy infants", "Never adjust nurse-to-infant ratios based on acuity"],
            answer: "Assign critical infants one-to-one, less critical infants one-to-three or one-to-four depending on stability and care needs"
        },
        {
            question: "If infants are on a ventilator or need intensive care, what is the appropriate nurse-to-infant ratio?",
            options: ["One-to-one (1:1)", "One-to-ten (1:10)", "One-to-eight (1:8)", "One-to-six (1:6)"],
            answer: "One-to-one (1:1)"
        },
        {
            question: "Which level of care facility applies to an infant weighing more than 1,500 grams, with gestational age over 32 weeks, and moderate illness/problems that resolve rapidly?",
            options: ["Level 2A", "Level 1 (Normal nursery)", "Level 3C", "Level 4"],
            answer: "Level 2A"
        },
        {
            question: "Which level of care facility applies to an infant weighing more than 1,500 grams and gestational age over 32 weeks who requires mechanical ventilation for 24 hours only?",
            options: ["Level 2B", "Level 1 (Normal nursery)", "Level 3C", "Outpatient clinic"],
            answer: "Level 2B"
        },
        {
            question: "Which infants can be placed on mechanical ventilation for 24 hours only?",
            options: ["Infants who need brief ventilatory support (such as for surfactant administration) and then improve rapidly", "Infants with complete organ failure who do not respond to treatment", "Healthy full-term babies with no respiratory issues", "Infants who are already discharged home"],
            answer: "Infants who need brief ventilatory support (such as for surfactant administration) and then improve rapidly"
        },
        {
            question: "Which level of care facility applies to an infant weighing more than 1,000 grams, gestational age over 28 weeks, and requiring mechanical ventilation for more than 24 hours?",
            options: ["Level 3A", "Level 1 (Normal nursery)", "Level 2A", "Well-baby clinic"],
            answer: "Level 3A"
        },
        {
            question: "What is the gestational age in Level 3B?",
            options: ["Around or less than 28 weeks (or extremely preterm / variable depending on local viability thresholds)", "Exactly 42 weeks", "Exactly 40 weeks", "Over 38 weeks"],
            answer: "Around or less than 28 weeks (or extremely preterm / variable depending on local viability thresholds)"
        },
        {
            question: "Which level of care facility applies to infants weighing less than 1,000 grams and less than 28 weeks of gestation who require ECMO (extracorporeal membrane oxygenation)?",
            options: ["Level 3C", "Level 1 (Normal nursery)", "Level 2A", "Postnatal ward"],
            answer: "Level 3C"
        },
        {
            question: "What are four handicaps or complications of prematurity?",
            options: ["Respiratory distress syndrome (RDS) due to immature lungs/surfactant deficiency, neonatal jaundice (hyperbilirubinemia) due to immature liver, hypothermia due to immature thermoregulation, and increased susceptibility to infection due to immature immune system", "High blood pressure in adulthood, baldness, dental cavities, and arthritis", "Sprained ankle, broken collarbone, myopia, and sunburn", "Increased muscle mass, early walking at two months, high hemoglobin, and immunity to all viruses"],
            answer: "Respiratory distress syndrome (RDS) due to immature lungs/surfactant deficiency, neonatal jaundice (hyperbilirubinemia) due to immature liver, hypothermia due to immature thermoregulation, and increased susceptibility to infection due to immature immune system"
        },
        {
            question: "What does \"RDS\" (Respiratory Distress Syndrome / HMD) stand for and specifically mean?",
            options: ["Respiratory distress syndrome / hyaline membrane disease, typically caused by surfactant deficiency in premature lungs", "Renal dialysis syndrome caused by kidney stones", "Retinal detachment syndrome caused by bright light", "Rheumatoid digestive syndrome caused by milk allergy"],
            answer: "Respiratory distress syndrome / hyaline membrane disease, typically caused by surfactant deficiency in premature lungs"
        },
        {
            question: "Why does a newborn with infection rapidly develop septicemia?",
            options: ["Because the newborn has an immature immune system and limited ability to localize infection", "Because the newborn drinks too much water", "Because the newborn sleeps too much", "Because the newborn has extra white blood cells"],
            answer: "Because the newborn has an immature immune system and limited ability to localize infection"
        },
        {
            question: "At what age does kidney (renal) filtration/function mature completely?",
            options: ["Around two years of age", "At one day of age", "At one week of age", "At ten years of age"],
            answer: "Around two years of age"
        },
        {
            question: "What is the most common cause of death in children under five years of age?",
            options: ["Respiratory infections / respiratory causes (such as pneumonia)", "Road traffic accidents only", "Heart disease in old age", "Sunstroke"],
            answer: "Respiratory infections / respiratory causes (such as pneumonia)"
        },
        {
            question: "What is the most common cause of death in neonates, especially preterm neonates?",
            options: ["Hypothermia (alongside prematurity complications and infection)", "High blood sugar", "Vitamin D toxicity", "Excess sleep"],
            answer: "Hypothermia (alongside prematurity complications and infection)"
        },
        {
            question: "Who is considered a high-risk neonate?",
            options: ["A full-term, healthy newborn with normal birth weight", "Any newborn with a higher-than-usual chance of morbidity or mortality due to prematurity, low birth weight, or perinatal/postnatal complications", "Only a newborn who requires surgical intervention immediately after birth", "Only a newborn delivered via cesarean section"],
            answer: "Any newborn with a higher-than-usual chance of morbidity or mortality due to prematurity, low birth weight, or perinatal/postnatal complications"
        },
        {
            question: "For what is the mortality rate being calculated in this context?",
            options: ["Maternal mortality rate", "Neonatal or perinatal mortality rate", "Adult hospital mortality rate", "Crude birth rate"],
            answer: "Neonatal or perinatal mortality rate"
        },
        {
            question: "What does classifying the neonate involve?",
            options: ["Categorizing newborns based on gestational age, birth weight, and clinical risk status", "Grouping newborns only by hospital room number", "Classifying infants only after six months of age", "Determining sex chromosomes only"],
            answer: "Categorizing newborns based on gestational age, birth weight, and clinical risk status"
        },
        {
            question: "What are the levels of care facilities for neonates?",
            options: ["Primary, secondary, and tertiary care levels", "Outpatient clinic and pharmacy only", "Emergency room and radiology unit only", "Home care and school health only"],
            answer: "Primary, secondary, and tertiary care levels"
        },
        {
            question: "For what condition or parameter is the rate being calculated?",
            options: ["Neonatal or perinatal mortality", "Blood glucose level", "Head circumference", "Oxygen saturation"],
            answer: "Neonatal or perinatal mortality"
        },
        {
            question: "If the timeframe is not specified, do you calculate based on early or late?",
            options: ["Early", "Late", "Neither early nor late", "Both equally at all times"],
            answer: "Early"
        },
        {
            question: "If it is left open/unspecified, what do you base the calculation on?",
            options: ["The standard or default definition/reference (such as worldwide or early period as defined)", "A random number chosen by the examiner", "Only surgical cases", "Only twin pregnancies"],
            answer: "The standard or default definition/reference (such as worldwide or early period as defined)"
        },
        {
            question: "If it is left unspecified, on a worldwide basis, how many weeks is viability defined at?",
            options: ["20 weeks", "28 weeks", "37 weeks", "40 weeks"],
            answer: "20 weeks"
        },
        {
            question: "When calculating a rate such as mortality or a proportion, how is it expressed relative to the total?",
            options: ["Number of affected/specific cases divided by the total number (and multiplied by 100 for percentage or 1,000 for rate per 1,000)", "Total number divided by the number of affected cases", "Number of affected cases added to the total number", "Subtracting the total from the affected cases"],
            answer: "Number of affected/specific cases divided by the total number (and multiplied by 100 for percentage or 1,000 for rate per 1,000)"
        },
        {
            question: "Who wants to participate in the competition right now?",
            options: ["Volunteers from the students (boys and girls)", "Only the instructor", "Only visiting guests", "No one in the hall"],
            answer: "Volunteers from the students (boys and girls)"
        },
        {
            question: "Why does a neonate or high-risk neonate have many problems?",
            options: ["Because of physiological and anatomical immaturity of organs and systems (such as lungs, liver, kidneys, skin, and immune system)", "Because neonates have fully mature organ systems at birth", "Because neonates never experience infections or temperature changes", "Because neonates do not need nursing care"],
            answer: "Because of physiological and anatomical immaturity of organs and systems (such as lungs, liver, kidneys, skin, and immune system)"
        },
        {
            question: "What does renal immaturity or renal problems in a neonate mean?",
            options: ["Reduced ability of the immature kidneys to filter waste and concentrate urine effectively", "Complete absence of both kidneys in all neonates", "Excessive kidney maturity causing hypertension in all cases", "Normal adult glomerular filtration rate at birth"],
            answer: "Reduced ability of the immature kidneys to filter waste and concentrate urine effectively"
        },
        {
            question: "What is the hemoglobin level, right?",
            options: ["Hemoglobin is an essential blood component measured in a CBC alongside platelets and white blood cells", "Hemoglobin is a white blood cell type", "Hemoglobin is a clotting factor found only in urine", "Hemoglobin is measured only in bone marrow"],
            answer: "Hemoglobin is an essential blood component measured in a CBC alongside platelets and white blood cells"
        },
        {
            question: "What are the platelet count and white blood cell count, right?",
            options: ["Platelets and white blood cells are core CBC parameters evaluated alongside hemoglobin", "Platelets fight viruses while white blood cells only clot blood", "White blood cells are absent in neonates", "Platelets are measured only by X-ray"],
            answer: "Platelets and white blood cells are core CBC parameters evaluated alongside hemoglobin"
        },
        {
            question: "What does \"differential\" mean in a CBC?",
            options: ["The breakdown/percentages of different types of white blood cells (such as neutrophils/bands/segmented, lymphocytes, monocytes, eosinophils, and basophils)", "The difference between arterial and venous blood pressure", "The total red blood cell volume only", "The patient's weight before and after feeding"],
            answer: "The breakdown/percentages of different types of white blood cells (such as neutrophils/bands/segmented, lymphocytes, monocytes, eosinophils, and basophils)"
        },
        {
            question: "How does the white blood cell \"army\" work?",
            options: ["Different white blood cell types respond to and defend against specific pathogens or triggers (such as bacteria, viruses, parasites, or allergens)", "All white blood cells perform the exact same single function", "White blood cells only exist in the digestive tract", "White blood cells work only during sleep"],
            answer: "Different white blood cell types respond to and defend against specific pathogens or triggers (such as bacteria, viruses, parasites, or allergens)"
        },
        {
            question: "Which white blood cell components/types are part of the differential?",
            options: ["Bands, segmented neutrophils, monocytes, lymphocytes, eosinophils, and basophils", "Red blood cells, platelets, and albumin", "Sodium, potassium, and calcium", "Insulin, glucagon, and cortisol"],
            answer: "Bands, segmented neutrophils, monocytes, lymphocytes, eosinophils, and basophils"
        },
        {
            question: "What is the function of these white blood cell components?",
            options: ["To recognize foreign invaders/antigens/microbes and mount an appropriate immune defense response", "To carry oxygen from the lungs to tissues", "To store calcium in bones", "To digest dietary fats in the stomach"],
            answer: "To recognize foreign invaders/antigens/microbes and mount an appropriate immune defense response"
        },
        {
            question: "When bacteria enter, which cells respond/come out to attack bacteria?",
            options: ["Neutrophils (bands and segmented neutrophils)", "Basophils only", "Red blood cells only", "Platelets only"],
            answer: "Neutrophils (bands and segmented neutrophils)"
        },
        {
            question: "If there is an allergic reaction, which cells are associated/respond?",
            options: ["Basophils", "Neutrophils only", "Reticulocytes only", "Osteoblasts only"],
            answer: "Basophils"
        },
        {
            question: "Should an antibiotic be given or not when bacterial infection/neutrophils are indicated?",
            options: ["Yes, antibiotic therapy is indicated when bacterial infection is present/suspected, while viral infections do not benefit from antibiotics", "Antibiotics should be given for every viral cold without exception", "Antibiotics are never used in bacterial infections", "Antibiotics cure parasitic worms directly"],
            answer: "Yes, antibiotic therapy is indicated when bacterial infection is present/suspected, while viral infections do not benefit from antibiotics"
        },
        {
            question: "If lymphocytes are elevated (suggesting a viral infection), do you give an antibiotic?",
            options: ["No, viral infections are not treated with antibiotics; supportive care is used unless a secondary bacterial infection occurs", "Yes, always give broad-spectrum antibiotics for every virus", "Yes, give double-dose antibiotics immediately", "Only give antibiotics if the child is sleeping"],
            answer: "No, viral infections are not treated with antibiotics; supportive care is used unless a secondary bacterial infection occurs"
        },
        {
            question: "What is the resulting value in the calculation?",
            options: ["Approximately 0.44 (above the 0.2 threshold)", "0.05", "0.01", "1.50"],
            answer: "Approximately 0.44 (above the 0.2 threshold)"
        },
        {
            question: "Didn't we say that if the band-to-neutrophil (I/T) ratio is 0.2 or more, it indicates bacterial infection?",
            options: ["Yes, a ratio of 0.2 or more indicates likely bacterial infection", "No, 0.2 or more rules out all infections", "No, the threshold is 50.0", "None of the above"],
            answer: "Yes, a ratio of 0.2 or more indicates likely bacterial infection"
        },
        {
            question: "So right now, does this child have a bacterial infection or not?",
            options: ["Yes, because the calculated ratio (around 0.44) is 0.2 or more", "No, because the ratio is zero", "Cannot be determined without age", "None of the above"],
            answer: "Yes, because the calculated ratio (around 0.44) is 0.2 or more"
        },
        {
            question: "What do you do for a respiratory infection in a young infant (under 6 months)?",
            options: ["Assess carefully and administer appropriate antibiotic coverage targeting relevant gram-positive/gram-negative and bacterial pathogens for that age group along with supportive care", "Ignore respiratory symptoms in infants under 6 months", "Give adult-strength medications without assessment", "Discharge immediately without follow-up"],
            answer: "Assess carefully and administer appropriate antibiotic coverage targeting relevant gram-positive/gram-negative and bacterial pathogens for that age group along with supportive care"
        },
        {
            question: "Haven't you heard about Amikin?",
            options: ["Yes, it is a known antibiotic used in hospital/clinical practice", "It is not used in medicine", "It is only a topical cream", "None of the above"],
            answer: "Yes, it is a known antibiotic used in hospital/clinical practice"
        },
        {
            question: "Why is using an agent like Amikin (second-line antibiotic) more cautious/serious?",
            options: ["Because it is used for stronger/resistant infections or specific clinical situations and carries risks such as nephrotoxicity (and ototoxicity), requiring kidney function monitoring and dose tracking", "Because it has zero side effects", "Because it is given only for mild seasonal allergies", "Because it acts only on hair follicles"],
            answer: "Because it is used for stronger/resistant infections or specific clinical situations and carries risks such as nephrotoxicity (and ototoxicity), requiring kidney function monitoring and dose tracking"
        },
        {
            question: "Why do you write Day 1, Day 2, Day 3 next to antibiotics/medications?",
            options: ["To track the duration of therapy because many antibiotic courses have a maximum duration (such as around 7–10 days) and prolonged exposure increases toxicity risk (such as nephrotoxicity)", "To decorate the patient chart", "Because medications expire after 3 minutes", "None of the above"],
            answer: "To track the duration of therapy because many antibiotic courses have a maximum duration (such as around 7–10 days) and prolonged exposure increases toxicity risk (such as nephrotoxicity)"
        },
        {
            question: "Who performs clearance of medications/substances from the body?",
            options: ["The kidneys (and liver/renal excretion)", "The fingernails", "The outer ear", "The eyebrows"],
            answer: "The kidneys (and liver/renal excretion)"
        },
        {
            question: "Does changing the regimen/antibiotic mean changing the type of antibiotic?",
            options: ["Yes, switching or escalating/changing the antibiotic agent when clinically indicated", "No, it means changing the color of the bedsheet", "No, it means stopping water intake only", "None of the above"],
            answer: "Yes, switching or escalating/changing the antibiotic agent when clinically indicated"
        },
        {
            question: "Which organ is the largest/most supported by brown fat?",
            options: ["The kidneys (and surrounding vessels/structures; in the context discussed, the kidneys are highlighted as a key organ supported by brown fat)", "The cornea of the eye", "The tooth enamel", "The gallbladder"],
            answer: "The kidneys (and surrounding vessels/structures; in the context discussed, the kidneys are highlighted as a key organ supported by brown fat)"
        },
        {
            question: "What happens to the body when fat stores (such as brown fat) are depleted?",
            options: ["The body loses a major source of heat production (thermal energy) and organ support/protection, increasing vulnerability to hypothermia", "The body immediately stops needing oxygen", "The body becomes immune to all cold", "Bones dissolve completely"],
            answer: "The body loses a major source of heat production (thermal energy) and organ support/protection, increasing vulnerability to hypothermia"
        },
        {
            question: "Why does the body use brown fat / to what end?",
            options: ["To generate heat (non-shivering thermogenesis / thermal energy) to maintain body temperature", "To produce red blood cells only", "To digest proteins in the colon", "To filter urine"],
            answer: "To generate heat (non-shivering thermogenesis / thermal energy) to maintain body temperature"
        },
        {
            question: "Why is a preterm infant more prone to hypothermia?",
            options: ["Because of a large surface-area-to-body-mass ratio, thin immature skin, little subcutaneous/brown fat, immature hypothalamic temperature control, lack of effective shivering, and less flexed posture", "Because preterm infants have excessive insulating fat", "Because preterm infants have higher metabolic heat reserves than full-term infants", "Because preterm infants sweat excessively like adults"],
            answer: "Because of a large surface-area-to-body-mass ratio, thin immature skin, little subcutaneous/brown fat, immature hypothalamic temperature control, lack of effective shivering, and less flexed posture"
        },
        {
            question: "What does \"large surface area in proportion to body mass\" mean?",
            options: ["A newborn has a relatively large body surface area compared to body weight, allowing faster heat exchange/loss with the environment", "The child is taller than an adult", "The child's head is smaller than a pinhead", "The child has no skin"],
            answer: "A newborn has a relatively large body surface area compared to body weight, allowing faster heat exchange/loss with the environment"
        },
        {
            question: "Do they (preterm infants/neonates) have wide skin pores or why do they lose heat/fluids easily?",
            options: ["Premature infants have thin, immature skin and high transepidermal water/heat loss rather than wide adult-like sweat pores", "They have thick calloused skin like palms", "They have waterproof scales", "None of the above"],
            answer: "Premature infants have thin, immature skin and high transepidermal water/heat loss rather than wide adult-like sweat pores"
        },
        {
            question: "When you are hot, what happens?",
            options: ["Sweating and vasodilation occur to help dissipate heat and cool the body", "Shivering begins immediately", "Hair stands on end to trap heat", "Body temperature drops below freezing immediately"],
            answer: "Sweating and vasodilation occur to help dissipate heat and cool the body"
        },
        {
            question: "When sweating occurs, what leaves/cools the body?",
            options: ["Heat (via evaporation of sweat) and fluid/electrolytes", "Solid bone tissue", "Teeth", "Hair follicles"],
            answer: "Heat (via evaporation of sweat) and fluid/electrolytes"
        },
        {
            question: "If someone loses fluids/heat continuously, does the body cool down or not?",
            options: ["It cools down (loses heat) if heat loss exceeds heat production", "It never loses heat under any condition", "It only heats up indefinitely", "None of the above"],
            answer: "It cools down (loses heat) if heat loss exceeds heat production"
        },
        {
            question: "What is the second factor/reason for heat loss or vulnerability in preterm infants?",
            options: ["Thin immature skin layers / limited subcutaneous fat / thermoregulatory immaturity", "Excessive muscle mass", "High body fat percentage", "Adult-level sweating mechanisms"],
            answer: "Thin immature skin layers / limited subcutaneous fat / thermoregulatory immaturity"
        },
        {
            question: "What else contributes to hypothermia / heat loss?",
            options: ["Immature hypothalamus, lack of shivering mechanism, and extended (less flexed) posture that increases exposed surface area", "High ambient incubator warmth", "Dry warm blankets", "Skin-to-skin kangaroo care"],
            answer: "Immature hypothalamus, lack of shivering mechanism, and extended (less flexed) posture that increases exposed surface area"
        },
        {
            question: "What does hibernation mean?",
            options: ["A state of inactivity and lowered metabolic rate/body temperature used by certain animals during cold/winter periods", "A surgical procedure on the heart", "A type of blood transfusion", "A respiratory virus"],
            answer: "A state of inactivity and lowered metabolic rate/body temperature used by certain animals during cold/winter periods"
        },
        {
            question: "Why are hibernating animals inactive during cold periods?",
            options: ["To conserve energy and metabolic resources when environmental temperatures are low and food is scarce", "Because they are running a marathon", "Because they have high fever", "None of the above"],
            answer: "To conserve energy and metabolic resources when environmental temperatures are low and food is scarce"
        },
        {
            question: "If you are cold as a human, what do you do?",
            options: ["Put on warmer clothing, seek a warm environment, move/shiver, or have a warm drink", "Stand naked in cold wind", "Pour ice water over yourself", "Open all windows in winter"],
            answer: "Put on warmer clothing, seek a warm environment, move/shiver, or have a warm drink"
        },
        {
            question: "Does a newborn/preterm infant have these voluntary and mature thermoregulatory mechanisms?",
            options: ["No, infants cannot adjust clothing or environment themselves and have immature thermoregulation and minimal/absent shivering", "Yes, a newborn can put on a sweater and turn on a heater independently", "Yes, a newborn shivers vigorously like an adult", "None of the above"],
            answer: "No, infants cannot adjust clothing or environment themselves and have immature thermoregulation and minimal/absent shivering"
        },
        {
            question: "Isn't infection supposed to raise temperature; how can a neonate have hypothermia with infection? Who can answer?",
            options: ["Neonates—especially preterm or seriously ill neonates—often have an immature immune and thermoregulatory response, so sepsis/infection commonly presents with hypothermia (or temperature instability) rather than fever", "Infection never causes hypothermia in neonates", "Only adults get hypothermia from infection", "Temperature never changes during infection"],
            answer: "Neonates—especially preterm or seriously ill neonates—often have an immature immune and thermoregulatory response, so sepsis/infection commonly presents with hypothermia (or temperature instability) rather than fever"
        },
        {
            question: "Are there specific methods/mechanisms of heat loss that cause a child to lose heat?",
            options: ["Yes: evaporation, conduction, convection, and radiation", "No, heat only leaves through the eyes", "No, heat is never lost", "None of the above"],
            answer: "Yes: evaporation, conduction, convection, and radiation"
        },
        {
            question: "Such as what methods of heat loss, kids?",
            options: ["Evaporation, conduction, convection, and radiation", "Filtration, osmosis, and diffusion", "Transcription, translation, and replication", "None of the above"],
            answer: "Evaporation, conduction, convection, and radiation"
        },
        {
            question: "Does a scenario-based question require a student who understands or a student who merely memorizes?",
            options: ["A student who understands and can apply concepts to clinical scenarios", "A student who only memorizes without understanding", "Neither understanding nor knowledge", "None of the above"],
            answer: "A student who understands and can apply concepts to clinical scenarios"
        },
        {
            question: "What would you tell a student asking if the exact same questions are repeated?",
            options: ["Study the lecture topics thoroughly and understand the concepts and mechanisms so you can answer both direct and scenario-based questions", "Do not study at all", "Memorize only one word", "None of the above"],
            answer: "Study the lecture topics thoroughly and understand the concepts and mechanisms so you can answer both direct and scenario-based questions"
        },
        {
            question: "What does radiation mean in heat transfer/loss?",
            options: ["Transfer of heat through electromagnetic waves/air between surfaces that are not in direct physical contact (e.g., heat loss to cold walls/windows or heat gain from a radiant warmer)", "Direct physical touch between two solid objects", "Evaporation of liquid water into vapor", "Blood clotting in vessels"],
            answer: "Transfer of heat through electromagnetic waves/air between surfaces that are not in direct physical contact (e.g., heat loss to cold walls/windows or heat gain from a radiant warmer)"
        },
        {
            question: "What do you do to warm up using convection?",
            options: ["Circulate/provide warm air (such as a warm incubator/environment without cold drafts) to transfer heat to the infant", "Blow cold air directly onto the infant", "Open windows to cold wind", "Use ice packs"],
            answer: "Circulate/provide warm air (such as a warm incubator/environment without cold drafts) to transfer heat to the infant"
        },
        {
            question: "When does surfactant activation return/increase again?",
            options: ["Around 34–38 weeks of gestation (maturing/activating again near term)", "At 2 weeks of gestation", "Never after birth", "Only after 10 years of age"],
            answer: "Around 34–38 weeks of gestation (maturing/activating again near term)"
        },
        {
            question: "What is the gastric emptying time for breast milk?",
            options: ["One and a half hours (1.5 hours)", "Three hours (3 hours)", "Six hours (6 hours)", "Fifteen minutes"],
            answer: "One and a half hours (1.5 hours)"
        },
        {
            question: "How do we determine whether a neonate is AGA, SGA, or LGA?",
            options: ["By plotting weight/growth measurements on a growth chart/percentile curve for gestational age", "By measuring only blood sugar", "By counting the number of cries in the first minute", "By checking the mother's height only"],
            answer: "By plotting weight/growth measurements on a growth chart/percentile curve for gestational age"
        },
        {
            question: "If breathing is still not initiated after birth, the newborn will need:",
            options: ["Oxygen only", "Observation", "Resuscitation", "Identification band"],
            answer: "Resuscitation"
        },
        {
            question: "Oxygen (O2) administration to the newborn depends on the result of:",
            options: ["Birth weight", "Gestational age", "APGAR score", "Body temperature"],
            answer: "APGAR score"
        },
        {
            question: "A newborn with a heart rate of 120 beats/min will score:",
            options: ["0", "1", "2", "3"],
            answer: "2"
        },
        {
            question: "Pink body with blue hands and feet indicates which APGAR score for color?",
            options: ["0", "1", "2", "3"],
            answer: "1"
        },
        {
            question: "Absence of cyanosis with completely pink skin gives a color score of:",
            options: ["0", "1", "2", "3"],
            answer: "2"
        },
        {
            question: "No respiration at birth is scored as:",
            options: ["2", "1", "0", "3"],
            answer: "0"
        },
        {
            question: "Slow respiration with weak cry indicates a respiration score of:",
            options: ["0", "1", "2", "3"],
            answer: "1"
        },
        {
            question: "Strong active movement of the newborn gives a muscle tone score of:",
            options: ["0", "1", "2", "3"],
            answer: "2"
        },
        {
            question: "Limp newborn with no movement scores muscle tone as:",
            options: ["0", "1", "2", "3"],
            answer: "0"
        },
        {
            question: "The 5-minute APGAR score is mainly used to determine:",
            options: ["Gestational age of the neonate", "The neonate's status including neurologic impairment or impending death", "Birth weight of the newborn", "Presence of congenital anomalies"],
            answer: "The neonate's status including neurologic impairment or impending death"
        },
        {
            question: "APGAR scores of 4 to 6 indicate:",
            options: ["Normal adjustment to extrauterine life", "Severe distress requiring vigorous resuscitation", "Moderate difficulty requiring resuscitation intervention", "Neonatal death"],
            answer: "Moderate difficulty requiring resuscitation intervention"
        },
        {
            question: "A newborn with an APGAR score of 8 most likely requires:",
            options: ["Immediate vigorous resuscitation", "Oxygen therapy only", "Observation", "Mechanical ventilation"],
            answer: "Observation"
        },
        {
            question: "The surgical procedure called circumcision involves the removal of the ... of the penis.",
            options: ["Testes", "Glans", "Foreskin", "Urethra"],
            answer: "Foreskin"
        },
        {
            question: "Circumcision is most commonly practiced in:",
            options: ["Hindu faiths", "Christian faiths", "Islamic faiths", "Buddhist faiths"],
            answer: "Islamic faiths"
        },
        {
            question: "The New Ballard Score is used to assess:",
            options: ["Newborns as young as 28 weeks of gestation", "Newborns as young as 20 weeks of gestation", "Only full-term newborns", "Only post-term newborns"],
            answer: "Newborns as young as 20 weeks of gestation"
        },
        {
            question: "The tool used to assess gestational age in newborns as young as 20 weeks is called:",
            options: ["Apgar Score", "Dubowitz Method", "Ballard and Scale", "Newborn Reflexes"],
            answer: "Ballard and Scale"
        },
        {
            question: "The skin color of a newborn primarily depends on:",
            options: ["Gestational age", "Race", "Birth weight", "Apgar score"],
            answer: "Race"
        },
        {
            question: "Vernix caseosa usually disappears within:",
            options: ["12-24 hours", "24-48 hours", "48-72 hours", "One week"],
            answer: "24-48 hours"
        },
        {
            question: "A soft, fine growth observed on the shoulders, back, extremities, forehead, and temples of the neonate is called:",
            options: ["Vernix caseosa", "Lanugo Hair", "Milia", "Mongolian spot"],
            answer: "Lanugo Hair"
        },
        {
            question: "Mongolian spots are commonly found in:",
            options: ["Asian and European babies", "Mediterranean and Negro babies", "Only full-term babies", "All newborns equally"],
            answer: "Mediterranean and Negro babies"
        },
        {
            question: "The shape of Mongolian spots is usually described as:",
            options: ["Red raised bumps", "Normal bluish area of the skin", "Yellow scaly patches", "Dark brown crusts"],
            answer: "Normal bluish area of the skin"
        },
        {
            question: "Mongolian spots usually disappear during which period?",
            options: ["Infancy year", "Toddler year", "Preschool year", "School age year"],
            answer: "Toddler year"
        },
        {
            question: "Physiological jaundice in newborns usually appears:",
            options: ["Immediately after birth", "2-3 days after delivery", "After 2 weeks", "Only in preterm babies"],
            answer: "2-3 days after delivery"
        },
        {
            question: "Physiological jaundice in newborns is mainly due to the destruction of:",
            options: ["WBC", "RBC", "Platelets", "Plasma cells"],
            answer: "RBC"
        },
        {
            question: "Physiological jaundice usually disappears after:",
            options: ["3-5 days", "7-10 days", "2 weeks", "1 month"],
            answer: "7-10 days"
        },
        {
            question: "Milia appear mainly due to:",
            options: ["Blockage of sebaceous glands", "Viral infection", "Allergic reaction", "Trauma"],
            answer: "Blockage of sebaceous glands"
        },
        {
            question: "Milia usually disappear within:",
            options: ["1-2 weeks", "1 month", "3-4 days", "6 months"],
            answer: "1-2 weeks"
        },
        {
            question: "How can Milia be felt?",
            options: ["By touching with fingers", "By looking only", "By pressing with feet", "Cannot be felt at all"],
            answer: "By touching with fingers"
        },
        {
            question: "How many bones compose the human skull?",
            options: ["4", "6", "8", "10"],
            answer: "8"
        },
        {
            question: "What are the bands of connective tissue between the junctions of the skull bones called?",
            options: ["Ligaments", "Tendons", "Sutures", "Cartilage"],
            answer: "Sutures"
        },
        {
            question: "What are the wider spaces of unossified membranous tissue at the junction of the sutures called?",
            options: ["Ligaments", "Fontanels", "Cartilage", "Tendons"],
            answer: "Fontanels"
        },
        {
            question: "The fontanels are composed of:",
            options: ["Bone", "Unossified membranous tissue", "Muscle", "Cartilage"],
            answer: "Unossified membranous tissue"
        },
        {
            question: "The point where the heartbeat is felt is called:",
            options: ["Apex", "Tissue", "Sternal angle", "Cardiac notch"],
            answer: "Apex"
        },
        {
            question: "The PMI (Point of Maximum Intensity) is located in:",
            options: ["2nd-3rd intercostal space", "3rd-4th intercostal space", "4th-5th intercostal space", "5th-6th intercostal space"],
            answer: "4th-5th intercostal space"
        },
        {
            question: "Slight sternal retraction is evident:",
            options: ["During expiration", "During inspiration", "At rest", "During crying"],
            answer: "During inspiration"
        },
        {
            question: "Antero-posterior diameter and lateral diameter of the chest in newborn:",
            options: ["Are unequal", "Are equal", "Are decreasing", "Are enlarged"],
            answer: "Are equal"
        },
        {
            question: "Cough reflex in newborns is:",
            options: ["Present at birth", "Absent at birth", "Fully developed at birth", "Not developed until 1 month"],
            answer: "Absent at birth"
        },
        {
            question: "Cough reflex becomes present by:",
            options: ["12 hours", "1-2 days", "3-5 days", "1 week"],
            answer: "1-2 days"
        },
        {
            question: "The newborn usually passes urine:",
            options: ["Immediately at birth or within 24 hours", "After 48 hours", "After 3 days", "After 1 week"],
            answer: "Immediately at birth or within 24 hours"
        },
        {
            question: "The Tonic Neck Reflex disappears by:",
            options: ["3-4 months", "6-7 months", "1 year", "Permanent"],
            answer: "3-4 months"
        },
        {
            question: "The Babinski Reflex disappears by:",
            options: ["6 months", "End of 1st year", "3-4 months", "Permanent"],
            answer: "End of 1st year"
        },
        {
            question: "The Blink Reflex is:",
            options: ["Temporary", "Permanent", "Disappears in 3 months", "Disappears in 1 year"],
            answer: "Permanent"
        },
        {
            question: "The Palmer Grasp Reflex disappears by:",
            options: ["1 month", "3-4 months", "6-7 months", "Permanent"],
            answer: "3-4 months"
        },
        {
            question: "The Plantar Grasp Reflex disappears by:",
            options: ["1 month", "3-4 months", "6 months", "1 year"],
            answer: "6 months"
        },
        {
            question: "The Rooting Reflex disappears by:",
            options: ["1 month", "3-4 months", "6 months", "Permanent"],
            answer: "3-4 months"
        },
        {
            question: "The Suck Reflex disappears by:",
            options: ["1 month", "3-4 months", "6 months", "Permanent"],
            answer: "3-4 months"
        },
        {
            question: "The Knee Reflex is:",
            options: ["Temporary", "Permanent", "Disappears in 3-4 months", "Disappears in 6-7 months"],
            answer: "Permanent"
        },
        {
            question: "The Moro Reflex (sudden loss of support) disappears in about:",
            options: ["1-2 months", "3-4 months", "4-6 months", "Permanent"],
            answer: "3-4 months"
        },
        {
            question: "How many days long is the neonatal period starting from day 1?",
            options: ["7 days", "14 days", "28 days", "60 days"],
            answer: "28 days"
        },
        {
            question: "When suctioning a newborn's secretions, which should be suctioned first?",
            options: ["Mouth (M)", "Nose (N)", "Ears", "Eyes"],
            answer: "Mouth (M)"
        },
        {
            question: "So what do you suction first when clearing a newborn's airway?",
            options: ["Mouth", "Nose", "Stomach", "Trachea"],
            answer: "Mouth"
        },
        {
            question: "If a newborn does not start breathing immediately, what should you do to stimulate breathing?",
            options: ["Rub the back or flick the soles of the feet", "Shake the baby gently", "Hold the baby upside down", "Give oral fluids immediately"],
            answer: "Rub the back or flick the soles of the feet"
        },
        {
            question: "What does an Apgar score below 7 indicate in a newborn?",
            options: ["The newborn has a problem and needs close monitoring or intervention", "The newborn is completely healthy and needs no care", "The newborn is post-term", "The newborn has a congenital heart defect"],
            answer: "The newborn has a problem and needs close monitoring or intervention"
        },
        {
            question: "What is the normal range for an Apgar score?",
            options: ["1 to 5", "5 to 7", "7 to 10", "0 to 4"],
            answer: "7 to 10"
        },
        {
            question: "If a newborn is not doing well and has a low Apgar score or poor breathing, what should you start doing?",
            options: ["Provide oxygen and resuscitation support", "Delay care for one hour", "Feed solid food", "Place the baby in a cold room"],
            answer: "Provide oxygen and resuscitation support"
        },
        {
            question: "In immediate newborn care, what is the second priority after establishing/clearing the airway?",
            options: ["Oxygenation and supporting respiration", "Bathing the newborn", "Weighing the newborn", "Cutting the fingernails"],
            answer: "Oxygenation and supporting respiration"
        },
        {
            question: "What are the four mechanisms of heat loss in a newborn?",
            options: ["Conduction, convection, radiation, and evaporation", "Conduction, diffusion, filtration, and evaporation", "Radiation, osmosis, convection, and absorption", "Evaporation, condensation, diffusion, and radiation"],
            answer: "Conduction, convection, radiation, and evaporation"
        },
        {
            question: "How does heat loss by conduction occur in a newborn?",
            options: ["Through direct physical contact between the newborn's body and a cooler or warmer surface", "Through air currents circulating around the newborn", "Through heat rays traveling across an empty room", "Through sweating from the skin"],
            answer: "Through direct physical contact between the newborn's body and a cooler or warmer surface"
        },
        {
            question: "Which of the following is an example of heat loss by conduction in a newborn?",
            options: ["Touching a cold stethoscope or cold scale", "A draft from an open window", "Radiant heat from a nearby cold wall", "Moisture drying off wet skin"],
            answer: "Touching a cold stethoscope or cold scale"
        },
        {
            question: "What does heat loss by convection mean in a newborn?",
            options: ["Heat transfer through moving air currents around the newborn", "Heat transfer through direct touch with a cold object", "Heat loss from moisture evaporating off the skin", "Heat transfer through blood circulation"],
            answer: "Heat transfer through moving air currents around the newborn"
        },
        {
            question: "How does heat loss by evaporation occur in a newborn?",
            options: ["Through evaporation of amniotic fluid or moisture from the newborn's wet skin when not dried promptly", "Through touching a cold metal surface", "Through air blowing from a fan without moisture", "Through direct contact with a warm blanket"],
            answer: "Through evaporation of amniotic fluid or moisture from the newborn's wet skin when not dried promptly"
        },
        {
            question: "By which mechanism does a newborn lose heat when a cold IV bottle is left in direct contact with the baby?",
            options: ["Conduction", "Convection", "Evaporation", "Diffusion"],
            answer: "Conduction"
        },
        {
            question: "By which mechanism does heat exchange occur when a cold IV fluid bottle is placed near the baby in an incubator without touching?",
            options: ["Radiation", "Conduction", "Evaporation", "Filtration"],
            answer: "Radiation"
        },
        {
            question: "Leaving an incubator door open while installing a camera causes the newborn to lose heat primarily through which mechanisms?",
            options: ["Convection and/or radiation", "Conduction only", "Evaporation only", "Osmosis"],
            answer: "Convection and/or radiation"
        },
        {
            question: "What medication is routinely given to a newborn after birth for protection from hemorrhage?",
            options: ["Vitamin K", "Vitamin D", "Iron dextran", "Epinephrine"],
            answer: "Vitamin K"
        },
        {
            question: "What does proper newborn identification involve?",
            options: ["Applying identification bands (such as on the wrist and ankle) with mother and baby identifiers rather than relying on a name alone", "Writing the baby's name on the diaper only", "Using no bands until discharge", "Relying on memory of the staff"],
            answer: "Applying identification bands (such as on the wrist and ankle) with mother and baby identifiers rather than relying on a name alone"
        },
        {
            question: "When is vitamin K given during immediate or delivery room newborn care?",
            options: ["Shortly after birth as part of immediate newborn care", "At six months of age", "Only after discharge home", "At one year of age"],
            answer: "Shortly after birth as part of immediate newborn care"
        },
        {
            question: "If a newborn is unusually sleepy, lethargic, and inactive, what could this indicate?",
            options: ["Newborn infection or sepsis", "Normal hunger cry", "Excess maturity", "Normal waking state"],
            answer: "Newborn infection or sepsis"
        },
        {
            question: "If a newborn's maturity assessment estimates 32 weeks while the actual gestational age is 35 weeks, what does this mean?",
            options: ["The newborn's assessed maturity is less than the actual gestational age (small for gestational age)", "The newborn is post-term by two months", "The assessment is invalid due to normal growth", "The newborn has no growth variation"],
            answer: "The newborn's assessed maturity is less than the actual gestational age (small for gestational age)"
        },
        {
            question: "When a newborn's estimated maturity is lower than the actual gestational age, how is the newborn classified?",
            options: ["Small for gestational age (SGA)", "Large for gestational age (LGA)", "Appropriate for gestational age (AGA)", "Post-mature"],
            answer: "Small for gestational age (SGA)"
        },
        {
            question: "A newborn with growth restriction or small size for gestational age may have this condition due to which of the following?",
            options: ["Intrauterine growth restriction (IUGR)", "Excess amniotic fluid from overfeeding", "Normal post-natal weight gain", "Routine vaccination"],
            answer: "Intrauterine growth restriction (IUGR)"
        },
        {
            question: "If a newborn's maturity score indicates 33 weeks while the stated gestational age is 28 weeks, what does this mean?",
            options: ["The newborn is large or more mature for the stated gestational age (LGA)", "The newborn has severe hypothermia", "The newborn has no umbilical cord", "The newborn is anemic"],
            answer: "The newborn is large or more mature for the stated gestational age (LGA)"
        },
        {
            question: "In newborn growth classification, what does \"LGA\" stand for?",
            options: ["Large for gestational age", "Low gestational age", "Late gestational assessment", "Linear growth average"],
            answer: "Large for gestational age"
        },
        {
            question: "Is a Mongolian spot an indicator of a specific disease?",
            options: ["No, it is a benign congenital birthmark and not an indicator of a disease", "Yes, it indicates a congenital heart defect", "Yes, it indicates neonatal sepsis", "Yes, it indicates severe jaundice"],
            answer: "No, it is a benign congenital birthmark and not an indicator of a disease"
        },
        {
            question: "Is a Mongolian spot genetic in origin?",
            options: ["No, it is not inherited as a genetic disease", "Yes, it is always inherited as an autosomal dominant trait", "Yes, it is inherited only through the father", "Yes, it is caused by a chromosomal deletion"],
            answer: "No, it is not inherited as a genetic disease"
        },
        {
            question: "Does a Mongolian spot highlight or indicate an underlying disease?",
            options: ["No, it does not highlight or indicate an underlying disease", "Yes, it highlights an underlying metabolic disorder", "Yes, it highlights an underlying infection", "Yes, it highlights an underlying bleeding disorder"],
            answer: "No, it does not highlight or indicate an underlying disease"
        },
        {
            question: "Is a Mongolian spot genetic, meaning if a female newborn has it, will her children necessarily have it?",
            options: ["No, it is not genetic in that way and does not necessarily pass to her children", "Yes, all of her children will definitely have it", "Yes, only her sons will have it", "Yes, only her daughters will have it"],
            answer: "No, it is not genetic in that way and does not necessarily pass to her children"
        },
        {
            question: "Between caput succedaneum and cephalohematoma, which is more serious or dangerous?",
            options: ["Cephalohematoma", "Caput succedaneum", "Both carry the exact same level of risk", "Neither carries any risk"],
            answer: "Cephalohematoma"
        },
        {
            question: "Which condition takes longer to resolve or disappear?",
            options: ["Cephalohematoma", "Caput succedaneum", "Both resolve within a few hours", "Neither resolves over time"],
            answer: "Cephalohematoma"
        },
        {
            question: "How many times is vitamin K typically given in the traditional or single-dose approach?",
            options: ["Once", "Twice", "Three times", "Four times"],
            answer: "Once"
        },
        {
            question: "When is vitamin K repeated or given a second time in that schedule?",
            options: ["After 12 hours", "After 24 hours", "After 48 hours", "After 72 hours"],
            answer: "After 12 hours"
        },
        {
            question: "What is the first vaccine a newborn receives at birth?",
            options: ["Hepatitis B (Hep B) vaccine", "BCG vaccine", "Rotavirus vaccine", "MMR vaccine"],
            answer: "Hepatitis B (Hep B) vaccine"
        },
        {
            question: "What does a maturity assessment score of 32 weeks mean when the stated gestational age is 35 weeks?",
            options: ["The newborn's assessed maturity is lower than the stated gestational age (small for gestational age)", "The newborn is post-term by 3 weeks", "The newborn is large for gestational age", "The newborn is overdue by 1 month"],
            answer: "The newborn's assessed maturity is lower than the stated gestational age (small for gestational age)"
        },
        {
            question: "According to the previous question, what is this indicator likely due to?",
            options: ["Intrauterine growth restriction (IUGR)", "Cesarean section delivery", "Post-term gestation", "Macrosomic baby of a diabetic mother"],
            answer: "Intrauterine growth restriction (IUGR)"
        },
        {
            question: "Systemic lupus erythematosus (SLE) is best described as a disease characterized by:",
            options: ["Bacterial infection limited to one system", "Formation of autoantibodies and immune complexes causing multi-organ damage", "Hormonal imbalance with predictable course", "Genetic defect affecting only the skin"],
            answer: "Formation of autoantibodies and immune complexes causing multi-organ damage"
        },
        {
            question: "Systemic lupus erythematosus (SLE) is more common in:",
            options: ["Males", "Females", "Equal in both sexes", "Children only"],
            answer: "Females"
        },
        {
            question: "The female to male ratio in systemic lupus erythematosus (SLE) is:",
            options: ["1:1", "5:1", "10:1", "1:10"],
            answer: "10:1"
        },
        {
            question: "What is the most commonly affected tissue in systemic lupus erythematosus (SLE)?",
            options: ["Renal tissue", "Nervous tissue", "Cardiovascular tissue", "Musculoskeletal tissue"],
            answer: "Musculoskeletal tissue"
        },
        {
            question: "To help diagnose systemic lupus erythematosus (SLE), physicians of the American Rheumatism Association established:",
            options: ["5 criteria", "8 criteria", "11 criteria", "15 criteria"],
            answer: "11 criteria"
        },
        {
            question: "Which of the following is a common skin manifestation of SLE characterized by a red rash over the cheeks and bridge of the nose?",
            options: ["Malar (\"butterfly\") rash", "Psoriasis", "Eczema", "Urticaria"],
            answer: "Malar (\"butterfly\") rash"
        },
        {
            question: "Discoid lupus lesions are more commonly seen in which group of children?",
            options: ["White children", "Asian children", "Black children", "Hispanic children"],
            answer: "Black children"
        },
        {
            question: "Arthritis may cause pain that is migratory, which means:",
            options: ["Pain stays in one joint permanently", "Pain moves to the same joint on both sides of the body", "Pain occurs only at night", "Pain is limited to the back"],
            answer: "Pain moves to the same joint on both sides of the body"
        },
        {
            question: "Which condition is defined as inflammation of a serous sac?",
            options: ["Arthritis", "Mucosal ulcers", "Pleuritis", "Skin rash"],
            answer: "Pleuritis"
        },
        {
            question: "Which antibody is most specific for the diagnosis of Systemic Lupus Erythematosus?",
            options: ["ANA", "Anti-dsDNA", "Anti-Sm", "Rheumatoid factor"],
            answer: "Anti-Sm"
        },
        {
            question: "Increased level of Anti-dsDNA antibodies indicates:",
            options: ["Remission phase", "Stable disease", "Disease flare", "Complete recovery"],
            answer: "Disease flare"
        },
        {
            question: "A patient with SLE in remission phase should receive:",
            options: ["High dose corticosteroids", "Intensive steroid therapy", "Conservative treatment", "Immunosuppressive pulse therapy"],
            answer: "Conservative treatment"
        },
        {
            question: "High-dose corticosteroid therapy is mainly indicated in SLE patients with:",
            options: ["Stable disease", "Mild symptoms", "Disease flare", "Complete remission"],
            answer: "Disease flare"
        },
        {
            question: "The destruction of red blood cells is called:",
            options: ["Leukopenia", "Thrombocytopenia", "Hemolysis", "Coagulation"],
            answer: "Hemolysis"
        },
        {
            question: "A decrease in white blood cells is called:",
            options: ["Anemia", "Thrombocytopenia", "Leukopenia", "Hemolysis"],
            answer: "Leukopenia"
        },
        {
            question: "A decrease in platelet count is called:",
            options: ["Leukopenia", "Hemolysis", "Anemia", "Thrombocytopenia"],
            answer: "Thrombocytopenia"
        },
        {
            question: "Anti-native DNA antibodies are found primarily in patients with:",
            options: ["Rheumatoid arthritis", "Systemic lupus erythematosus (SLE)", "Osteoarthritis", "Diabetes mellitus"],
            answer: "Systemic lupus erythematosus (SLE)"
        },
        {
            question: "Anti-native DNA antibody levels increase when SLE is:",
            options: ["Controlled", "In remission", "Mild", "Active"],
            answer: "Active"
        },
        {
            question: "Systemic Juvenile Idiopathic Arthritis (JIA) is characterized by:",
            options: ["Arthritis in four or fewer joints only", "Inflammation in one or more joints with high fever for at least 2 weeks and skin rash", "Arthritis associated with psoriasis", "Tenderness at tendon insertion sites"],
            answer: "Inflammation in one or more joints with high fever for at least 2 weeks and skin rash"
        },
        {
            question: "Which of the following is a systemic manifestation of Systemic JIA?",
            options: ["Uveitis", "Psoriasis", "Inflammation of the heart or lungs, anemia, or liver and spleen involvement", "Involvement of small joints only"],
            answer: "Inflammation of the heart or lungs, anemia, or liver and spleen involvement"
        },
        {
            question: "Oligoarticular Juvenile Idiopathic Arthritis (JIA) is best defined as:",
            options: ["Arthritis affecting five or more small joints", "Arthritis in four or fewer joints, usually large joints", "Arthritis associated with high fever and rash", "Arthritis occurring with psoriasis"],
            answer: "Arthritis in four or fewer joints, usually large joints"
        },
        {
            question: "A common associated condition with Oligoarticular Juvenile Idiopathic Arthritis (JIA) is:",
            options: ["Anemia", "Psoriasis", "Uveitis", "Carditis"],
            answer: "Uveitis"
        },
        {
            question: "Polyarticular Juvenile Idiopathic Arthritis (JIA) is defined as:",
            options: ["Arthritis affecting one joint only", "Inflammation in five or more joints, often small joints of fingers and hands", "Arthritis associated with high fever and rash", "Arthritis occurring with psoriasis"],
            answer: "Inflammation in five or more joints, often small joints of fingers and hands"
        },
        {
            question: "Juvenile Psoriatic Arthritis is best described as:",
            options: ["Arthritis that usually occurs with a skin disorder called psoriasis", "Arthritis affecting four or fewer joints", "Arthritis with systemic fever and rash", "Tenderness at tendon insertion sites"],
            answer: "Arthritis that usually occurs with a skin disorder called psoriasis"
        },
        {
            question: "Enthesitis-related Juvenile Idiopathic Arthritis (JIA) is characterized by:",
            options: ["Inflammation of the skin and joints", "Tenderness where the bone meets a tendon, ligament, or other connective tissue", "Arthritis affecting only large joints", "Arthritis associated with chronic eye inflammation"],
            answer: "Tenderness where the bone meets a tendon, ligament, or other connective tissue"
        },
        {
            question: "Disease-modifying anti-rheumatic drugs are commonly called:",
            options: ["Analgesics", "DMARDs", "Antibiotics", "Corticosteroids"],
            answer: "DMARDs"
        },
        {
            question: "Nonsteroidal anti-inflammatory drugs (NSAIDs) used to control arthritis pain include:",
            options: ["Prednisone", "Hydroxychloroquine", "Aspirin", "Azathioprine"],
            answer: "Aspirin"
        },
        {
            question: "Antimalarial drugs used in SLE for treating photosensitive skin rashes include:",
            options: ["Cyclophosphamide", "Aspirin", "Hydroxychloroquine", "Prednisolone"],
            answer: "Hydroxychloroquine"
        },
        {
            question: "Immunosuppressive agents used in SLE include:",
            options: ["Paracetamol", "Aspirin", "Azathioprine", "Hydroxychloroquine"],
            answer: "Azathioprine"
        },
        {
            question: "Glucocorticosteroids used in SLE to reduce inflammation and suppress immune system activity include:",
            options: ["Aspirin", "Hydroxychloroquine", "Prednisone", "Azathioprine"],
            answer: "Prednisone"
        },
        {
            question: "The incidence of Juvenile Idiopathic Arthritis (JIA) occurs in children between: > (36 ) (Blood Disorder Communicable Disease Supportive Developmental Care ) > (Copy-Paste)",
            options: ["Birth and 3 months", "6 months and 16 years", "5 years and 20 years", "10 years and adulthood"],
            answer: "6 months and 16 years"
        },
        {
            question: "What is the process called that involves the development of blood cells and other formed elements, with changing sites throughout development?",
            options: ["Hematopoiesis", "Hemostasis", "Erythroblastosis", "Leukocytosis"],
            answer: "Hematopoiesis"
        },
        {
            question: "It is genetically inherited disorder (autosomal recessive) characterized by replacement of normal adult hemoglobin (HbA) with abnormal hemoglobin (HbS), leading to chronic hemolytic anemia due to premature destruction of abnormally shaped RBCs:",
            options: ["Thalassemia major", "Iron deficiency anemia", "Sickle cell anemia", "Aplastic anemia"],
            answer: "Sickle cell anemia"
        },
        {
            question: "What is the primary pathophysiological problem in sickle cell anemia?",
            options: ["Excessive production of red blood cells", "Destruction of red blood cells due to abnormal hemoglobin S", "Iron accumulation in the liver", "Vitamin B12 deficiency"],
            answer: "Destruction of red blood cells due to abnormal hemoglobin S"
        },
        {
            question: "A sickle cell crisis is a sudden, painful episode that occurs in individuals with sickle cell disease.",
            options: ["Hemophilia bleeding episode", "Aplastic anemia", "Sickle cell crisis", "Iron overload crisis"],
            answer: "Sickle cell crisis"
        },
        {
            question: "What is the most common type of sickle cell crisis experienced by patients with sickle cell disease?",
            options: ["Aplastic crisis", "Sequestration crisis", "Hyperhemolytic crisis", "Vaso-occlusive crisis"],
            answer: "Vaso-occlusive crisis"
        },
        {
            question: "Which type of sickle cell crisis is considered the most life-threatening in infants with sickle cell disease?",
            options: ["Aplastic crisis", "Hyperhemolytic crisis", "Vaso-occlusive crisis", "Splenic sequestration crisis"],
            answer: "Splenic sequestration crisis"
        },
        {
            question: "Which of the following factors is most likely to increase the risk of a sickle cell crisis in a patient with sickle cell disease?",
            options: ["Warm weather and hydration", "Exposure to cold weather and physical exertion", "Adequate rest and stress reduction", "Low altitudes and oxygen therapy"],
            answer: "Exposure to cold weather and physical exertion"
        },
        {
            question: "Dactylitis (painful swelling of hands and feet) is a common early manifestation of sickle cell disease. It most commonly occurs at which of the following age ranges?",
            options: ["Birth to 3 months", "3 to 6 months", "6 months to 2 years", "5 to 10 years"],
            answer: "6 months to 2 years"
        },
        {
            question: "A sudden halt in RBC production leading to severe anemia, pallor, fatigue, and low reticulocyte count is called:",
            options: ["Dactylitis", "Vaso-occlusive crisis", "Splenic sequestration", "Aplastic crisis"],
            answer: "Aplastic crisis"
        },
        {
            question: "Which of the following is the most appropriate nursing intervention to help prevent sickling episodes in a child with sickle cell disease?",
            options: ["Encourage fluid intake of at least 150 mL/kg/day", "Limit oxygen administration to prevent dependency", "Promote physical activity in hot environments", "Restrict fluid intake to reduce cardiac workload"],
            answer: "Encourage fluid intake of at least 150 mL/kg/day"
        },
        {
            question: "Which of the following is a priority intervention in the management of a child with splenic sequestration crisis and hemoglobin <5 g/dL?",
            options: ["Administer morphine for pain relief", "Start 10 mL/kg packed red blood cell transfusion", "Elevate the legs to reduce pooling of blood", "Apply cold compresses to the abdomen"],
            answer: "Start 10 mL/kg packed red blood cell transfusion"
        },
        {
            question: "In managing splenic sequestration crisis in children, why is 0.9% normal saline administered?",
            options: ["To treat hypervolemia and support circulation", "To treat hypovolemia and increase vascular resistance", "To reduce hemolysis and correct hypoxia", "To promote sedation and pain relief"],
            answer: "To treat hypovolemia and increase vascular resistance"
        },
        {
            question: "Which of the following is part of the symptomatic treatment for vaso-occlusive crisis in children with sickle cell disease?",
            options: ["Cold compresses and limb immobilization", "Administering antibiotics to prevent splenic rupture", "Hydration with 0.9% saline bolus followed by maintenance fluids", "Transfusion of 10 mL/kg packed red cells for hemoglobin >12 g/dL"],
            answer: "Hydration with 0.9% saline bolus followed by maintenance fluids"
        },
        {
            question: "Which of the following is considered a new treatment modality for sickle cell anemia?",
            options: ["Bone marrow transplantation and gene therapy", "Regular hydration and analgesic therapy", "Monthly blood transfusions", "Oxygen therapy and antibiotic prophylaxis"],
            answer: "Bone marrow transplantation and gene therapy"
        },
        {
            question: "Which of the following is the most common form of thalassemia worldwide?",
            options: ["B-Thalassemia Major (Cooley's Anemia)", "A-Thalassemia Minor", "A-Thalassemia Major", "B-Thalassemia Minor"],
            answer: "B-Thalassemia Major (Cooley's Anemia)"
        },
        {
            question: "Which of the following is a clinical manifestation of anemia commonly seen in B-Thalassemia Major?",
            options: ["Hypertension", "Poor feeding and enlarged spleen", "Hyperactivity and weight gain", "Bradycardia and cyanosis"],
            answer: "Poor feeding and enlarged spleen"
        },
        {
            question: "Which of the following symptoms is most likely associated with progressive anemia and tissue hypoxia in B-Thalassemia Major?",
            options: ["High fever and jaundice", "Epistaxis and hemosiderosis", "Cough and shortness of breath", "Bone pain & decreased exercise tolerance"],
            answer: "Bone pain & decreased exercise tolerance"
        },
        {
            question: "Which skeletal abnormality is characteristic of untreated older children with B-Thalassemia Major?",
            options: ["Short limbs and scoliosis", "Depressed nasal bridge and maxillary enlargement", "Clubbing and chest retraction", "Bowing of the legs and wrist swelling"],
            answer: "Depressed nasal bridge and maxillary enlargement"
        },
        {
            question: "What is the primary goal of supportive (chelation) therapy in the management of B-Thalassemia Major?",
            options: ["To cure the genetic disorder", "To prevent iron absorption from the diet", "To maintain hemoglobin levels and prevent tissue hypoxia", "To eliminate the need for blood transfusions"],
            answer: "To maintain hemoglobin levels and prevent tissue hypoxia"
        },
        {
            question: "Which of the following organs is the most intolerant to excessive iron deposition in patients with B-Thalassemia Major?",
            options: ["Liver", "Spleen", "Heart", "Pancreas"],
            answer: "Heart"
        },
        {
            question: "What is the term for the deposition of excess iron in tissues that leads to tissue damage?",
            options: ["Hemosiderosis", "Hemochromatosis", "Hemophilia", "Thrombocytosis"],
            answer: "Hemochromatosis"
        },
        {
            question: "What is the term for the deposition of excess iron in tissues without causing tissue damage?",
            options: ["Hemochromatosis", "Anisocytosis", "Leukocytosis", "Hemosiderosis"],
            answer: "Hemosiderosis"
        },
        {
            question: "What is the most common cause of death in patients with B-Thalassemia Major?",
            options: ["Liver failure", "Heart failure due to iron overload", "Stroke", "Kidney failure"],
            answer: "Heart failure due to iron overload"
        },
        {
            question: "What is the gold standard investigation for diagnosing sickle cell anemia and B-Thalassemia?",
            options: ["Complete blood count (CBC)", "Peripheral blood smear", "Hemoglobin electrophoresis", "Serum ferritin level"],
            answer: "Hemoglobin electrophoresis"
        },
        {
            question: "Which of the following best describes Hemophilia (Classic Hemophilia)?",
            options: ["An autosomal dominant disorder caused by factor VII deficiency", "Congenital bleeding disorder caused by factor VIII deficiency, inherited as sex-linked recessive trait", "A disorder of platelet function leading to excessive clotting", "A clotting disorder related to vitamin K deficiency"],
            answer: "Congenital bleeding disorder caused by factor VIII deficiency, inherited as sex-linked recessive trait"
        },
        {
            question: "Which of the following is the characteristic bleeding tendency for severe hemophilia?",
            options: ["Spontaneous bleeding without trauma", "No bleeding tendency", "Bleeding only with severe trauma or surgery", "Bleeding with minor trauma"],
            answer: "Spontaneous bleeding without trauma"
        },
        {
            question: "In moderate hemophilia, the bleeding tendency is most commonly observed:",
            options: ["With severe trauma or surgery", "Spontaneously without any trauma", "Bleeding with any trauma", "Only after major surgery"],
            answer: "Bleeding with any trauma"
        },
        {
            question: "What is the factor VIII activity level and bleeding tendency in mild hemophilia?",
            options: ["Factor VIII activity 1%-5%, bleeding with trauma", "Factor VIII activity 1%, spontaneous bleeding without trauma", "Factor VIII activity above 50%, no bleeding tendency", "Factor VIII activity 5%-50%, bleeding with severe trauma or surgery"],
            answer: "Factor VIII activity 5%-50%, bleeding with severe trauma or surgery"
        },
        {
            question: "What is Hemarthrosis, a common complication in patients with hemophilia?",
            options: ["Bleeding into the abdominal cavity causing ascites", "Bleeding into joint cavities, especially knees, elbows, and ankles, and is caused by limping fibrous ankylosis of joints", "Bleeding under the skin causing petechiae", "Bleeding in the brain causing seizures"],
            answer: "Bleeding into joint cavities, especially knees, elbows, and ankles, and is caused by limping fibrous ankylosis of joints"
        },
        {
            question: "What is the most fatal (life-threatening) manifestation of hemophilia?",
            options: ["Intracranial hemorrhage", "Epistaxis", "Hemarthrosis", "Gastrointestinal bleeding"],
            answer: "Intracranial hemorrhage"
        },
        {
            question: "Which of the following is a serious complication of hemophilia that may lead to death?",
            options: ["Intracranial bleeding and airway obstruction", "Increased red blood cell production", "Muscle cramps and dehydration", "Chronic cough and fever"],
            answer: "Intracranial bleeding and airway obstruction"
        },
        {
            question: "What is the primary therapy for managing hemophilia?",
            options: ["Iron supplementation", "Antibiotic therapy", "Replacement of missing clotting factor", "Platelet transfusion"],
            answer: "Replacement of missing clotting factor"
        },
        {
            question: "A child with B-thalassemia usually suffering from excess iron deposition in the tissues associated with tissue damage, which is called:",
            options: ["Hemosidrosis", "Hemoglobinopathy", "Hematopoiesis", "Hemochromatosis"],
            answer: "Hemochromatosis"
        },
        {
            question: "Ahmed, 12 years old, admitted to emergency department with sickle cell crisis. Your intervention will be:",
            options: ["Giving blood transfusion", "Giving antibiotics & analgesics", "Prepare for splenectomy", "Increase fluid intake & give analgesics"],
            answer: "Increase fluid intake & give analgesics"
        },
        {
            question: "The primary nursing objective in caring for a child with sickle cell anemia in Vaso-occlusive crisis?",
            options: ["Providing a cool environment", "Managing pain", "Restricting fluids", "Immobilizing the affected part"],
            answer: "Managing pain"
        },
        {
            question: "Ali, 10 years old, with history of hemophilia. Which of the following leisure activities is recommended for Ali?",
            options: ["Baseball", "Football", "Cross-country running", "Swimming"],
            answer: "Swimming"
        },
        {
            question: "Samy is 9 years old diagnosed with hemophilia & brought to emergency department after being hit on the neck with a baseball. The focus of immediate assessment will be:",
            options: ["Airway obstruction", "Factor VIII deficiency", "Spontaneous hematuria", "Headache & slurred speech"],
            answer: "Airway obstruction"
        },
        {
            question: "Which of the following types of anemia is caused by congenital defect of hemoglobin synthesis?",
            options: ["Iron deficiency anemia", "Pernicious anemia", "Hemolytic", "Thalassemia major \"Cooley's anemia\""],
            answer: "Thalassemia major \"Cooley's anemia\""
        },
        {
            question: "Children with sickle cell anemia have increased hemoglobin S:",
            options: ["True", "False", "Not applicable", "Unknown"],
            answer: "True"
        },
        {
            question: "Which of the following drugs is given for thalassemic children as iron chelating agent to reduce the toxic effect of increased iron level in the blood?",
            options: ["Lasix", "Deferoxamine (Desferal)", "Hydrocortisone", "Diclofen sodium"],
            answer: "Deferoxamine (Desferal)"
        },
        {
            question: "The nurse is teaching the parents of a child with hemophilia regarding bleeding episodes. The nurse should emphasize that the greatest danger from bleeding is due to:",
            options: ["Bleeding into the joints", "Cutaneous bleeding", "Bleeding into the oral cavity", "Intracranial bleeding"],
            answer: "Intracranial bleeding"
        },
        {
            question: "The therapeutic management of children with B-thalassemia major consists primarily of which of the following?",
            options: ["Oxygen therapy", "Supplemental iron", "Adequate hydration", "Frequent blood transfusions"],
            answer: "Frequent blood transfusions"
        },
        {
            question: "A 12-year-old child with newly diagnosed thalassemia is brought to clinic exhibiting delayed sexual maturation, fatigue, anorexia, pallor, and complaints of headache. She seems listless and small for her age and has frontal bossing. What should the nurse expect to note on review of the results of the laboratory tests? *( : 48 57 1 10 )*",
            options: ["Macrocytosis and hyperchromia", "Excessive red blood cell production", "Excessive mature erythrocyte proliferation", "Deficient production of functional hemoglobin"],
            answer: "Deficient production of functional hemoglobin"
        },
        {
            question: "Which of the following defines immunity correctly?",
            options: ["A state where an individual is always sick", "A state where an individual is resistant to a specific agent", "A state where antibodies are never produced", "A state caused only by vaccination"],
            answer: "A state where an individual is resistant to a specific agent"
        },
        {
            question: "Active immunity is:",
            options: ["Antibodies obtained from others", "Antibodies produced by the body itself", "Only temporary", "Only through breast milk"],
            answer: "Antibodies produced by the body itself",
            repeatCount: 9,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Final 2024 (Summer)", "Final 2025 (First term)", "Final 2025 (Second term)", "Mid-Term 2026 (First term)", "Communicable Disease", "Final Summer Pediatric 2025", "Neonatal examination paper", "Essay and short-answer questions"]
        },
        {
            question: "Passive immunity can be acquired:",
            options: ["Only naturally through mother", "Only by vaccination", "Only after sickness", "Only lifelong"],
            answer: "Only naturally through mother"
        },
        {
            question: "Natural active immunity occurs when:",
            options: ["Antibodies are produced after recovery from sickness", "Antibodies are obtained from injection", "Antibodies are transferred from mother", "No antibodies are formed"],
            answer: "Antibodies are produced after recovery from sickness"
        },
        {
            question: "Artificial passive immunity means:",
            options: ["Antibodies obtained through injection of serum", "Antibodies produced after infection", "Antibodies transferred through placenta", "Immunity without antibodies"],
            answer: "Antibodies obtained through injection of serum",
            repeatCount: 8,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Final 2024 (Summer)", "Final 2025 (First term)", "Final 2025 (Second term)", "Mid-Term 2026 (First term)", "Communicable Disease", "Final Summer Pediatric 2025", "Neonatal examination paper"]
        },
        {
            question: "The incubation period of Chickenpox (Varicella) is usually:",
            options: ["1-3 days", "5-7 days", "14-16 days", "20-25 days"],
            answer: "14-16 days"
        },
        {
            question: "The period of communicability for Chickenpox is:",
            options: ["1 day before to 6 days after rash appears", "Only after rash disappears", "Only during fever", "2-3 weeks"],
            answer: "1 day before to 6 days after rash appears"
        },
        {
            question: "The primary source of varicella infection is:",
            options: ["Urine of infected person", "Primary secretions of respiratory tract & skin lesions", "Blood only", "Contaminated food"],
            answer: "Primary secretions of respiratory tract & skin lesions"
        },
        {
            question: "Which of the following is a mode of transmission of Chickenpox?",
            options: ["Droplet spread", "Only sexual contact", "Only contaminated food", "None of the above"],
            answer: "Droplet spread"
        },
        {
            question: "Specific treatment for varicella includes:",
            options: ["Antihistamines", "Cyclovir (Zovirax)", "Antibiotics", "Aspirin"],
            answer: "Cyclovir (Zovirax)"
        },
        {
            question: "The incubation period of Measles (Rubeola) is:",
            options: ["2-5 days", "10-20 days", "21-28 days", "1-3 days"],
            answer: "10-20 days"
        },
        {
            question: "Measles is transmitted mainly through:",
            options: ["Contaminated food", "Direct contact with droplets", "Blood transfusion", "Insect bites"],
            answer: "Direct contact with droplets"
        },
        {
            question: "Koplik spots appear during which stage of Measles?",
            options: ["Rash stage", "Prodromal stage", "Recovery stage", "Communicability period"],
            answer: "Prodromal stage"
        },
        {
            question: "The Measles rash usually appears:",
            options: ["On the chest first", "On the face first", "On the arms first", "On the legs first"],
            answer: "On the face first"
        },
        {
            question: "Therapeutic management of Rubella is not:",
            options: ["Antibiotics", "Immunization", "Equine antitoxin", "Aspirin"],
            answer: "Equine antitoxin"
        },
        {
            question: "Which of the following aren't sources and modes of transmission of Pertussis?",
            options: ["Discharge from respiratory tract of infected persons", "Droplet spread", "Direct contact", "Contaminated food"],
            answer: "Contaminated food"
        },
        {
            question: "Which of the following aren't clinical manifestations during Catarrhal stage?",
            options: ["Coryza", "Sneezing", "Lacrimation (tearing)", "Rash"],
            answer: "Rash"
        },
        {
            question: "Which of the following aren't clinical manifestations during Paroxysmal stage?",
            options: ["Short, rapid coughs", "Cheeks flushed or cyanotic", "Eyes bulge and tongue protrudes", "Diarrhea"],
            answer: "Diarrhea"
        },
        {
            question: "Which of the following aren't complications of Pertussis?",
            options: ["Pneumonia", "Otitis media", "Weight loss & dehydration", "Diabetes"],
            answer: "Diabetes"
        },
        {
            question: "Which of the following are not therapeutic management strategies for Pertussis?",
            options: ["Immunization", "Antimicrobial therapy", "Oxygen and humidity", "Aspirin"],
            answer: "Aspirin"
        },
        {
            question: "Iron deficiency anemia is caused by an inadequate supply or loss of iron and is most prevalent in children of age:",
            options: ["2-6 months", "6-24 months", "2-4 years", "4-6 years"],
            answer: "6-24 months",
            repeatCount: 4,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Final 2024 (Summer)", "Midterm Summer Pediatric 2025", "Neonatal examination paper"]
        },
        {
            question: "Children with sickle cell anemia are exposed to many types of sickle cell crises. One of the most life-threatening is:",
            options: ["Vaso-occlusive crisis", "Aplastic crisis", "Hyper-hemolytic crisis", "Splenic sequestration crisis"],
            answer: "Splenic sequestration crisis",
            repeatCount: 4,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Final 2024 (Summer)", "Midterm Summer Pediatric 2025", "Final Summer Pediatric 2025"]
        },
        {
            question: "A nurse notes that a 6-hour-old neonate has cyanotic hands and feet. Which of the following actions by the nurse is appropriate?",
            options: ["Place baby in isolette", "Administer oxygen", "Wrap with a blanket", "Apply pulse oximeter"],
            answer: "Wrap with a blanket",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Midterm Summer Pediatric 2025", "Final Summer Pediatric 2025"]
        },
        {
            question: "The following reasons would make a nurse report to the neonatologist that a newborn appears to be preterm:",
            options: ["Newborn has a square window angle of 90°", "Newborn has leathery and cracked skin", "Newborn has popliteal angle of 90°", "Newborn has pronounced plantar creases"],
            answer: "Newborn has a square window angle of 90°"
        },
        {
            question: "The nurse prepares to administer a vitamin K injection to a newborn. When the parent asks why the infant needs the injection, the best response should be:",
            options: ["The vitamin K will protect your newborn from being jaundiced", "Fetus needs vitamin K to develop immunity", "Newborns have sterile bowels, and vitamin K promotes the growth of bacteria in the intestines", "Newborns are deficient in vitamin K, and the injection prevents your newborn from bleeding"],
            answer: "Newborns are deficient in vitamin K, and the injection prevents your newborn from bleeding",
            repeatCount: 5,
            repeatedIn: ["Quizzes 2023", "Final 2024 (Summer)", "Midterm Summer Pediatric 2025", "Final Summer Pediatric 2025", "Neonatal examination paper"]
        },
        {
            question: "A parent brings a 19-month-old toddler to the clinic for a well-child checkup. Regarding the toddler's fontanels, the nurse should expect to find:",
            options: ["Closed anterior fontanel and open posterior fontanel", "Open anterior fontanel and open posterior fontanel", "Closed anterior and posterior fontanels", "Open anterior and posterior fontanel"],
            answer: "Closed anterior and posterior fontanels"
        },
        {
            question: "For caring for a hospitalized child, the length of the preparation session should be essentially tailored to the child's:",
            options: ["Level of activity", "Coping abilities", "Family existence", "Attention span"],
            answer: "Attention span"
        },
        {
            question: "Separation anxiety is something that affects children when they are hospitalized. Each developmental stage has a somewhat different reaction. Which stage corresponds to the adolescent stage?",
            options: ["May demonstrate separation anxiety by refusing to eat, difficulty in sleeping, crying quietly for their parents, continually asking when the parents will visit, or withdrawing from others", "Separation anxiety comes in stages: protest, despair, detachment", "Loss of peer group contact may pose a severe emotional threat because of loss of group status, inability to exert group control or leadership, and loss of group acceptance", "May need and desire parental guidance or support from other adult figures but may be unable or unwilling to ask for it"],
            answer: "Loss of peer group contact may pose a severe emotional threat because of loss of group status, inability to exert group control or leadership, and loss of group acceptance",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2025 (First term)", "Midterm Exam Pediatric 2025-2026"]
        },
        {
            question: "When a toddler gains a greater sense of personal control, he will develop a sense of:",
            options: ["Trust", "Initiative", "Autonomy", "Industry"],
            answer: "Autonomy",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2025 (First term)", "Midterm Exam Pediatric 2025-2026"]
        },
        {
            question: "The weight of a 4-year-old child is:",
            options: ["6 kg", "10 kg", "14 kg", "16 kg"],
            answer: "16 kg"
        },
        {
            question: "What explains the process when an infant grasps an object with the hand then uses the thumb and forefinger in grasping? > (Midterm 2023 Final Summer Pediatric 2025) > (Midterm Exam of Pediatric 2023 Final Summer Pediatric 2025) (Copy-Paste)",
            options: ["General to specific", "Proximodistal", "Simple to complex", "Cephalocaudal"],
            answer: "General to specific",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2025 (First term)", "Midterm Exam Pediatric 2025-2026"]
        },
        {
            question: "An infant is born with an esophageal atresia and tracheoesophageal fistula. Which preoperative nursing diagnosis is the priority for this infant?",
            options: ["Risk for Aspiration Related to Regurgitation", "Acute Pain Related to Esophageal Defect", "Ineffective Infant Feeding Pattern Related to Uncoordinated Suck and Swallow", "Ineffective Tissue Perfusion: Gastrointestinal, Related to Decreased Circulation"],
            answer: "Risk for Aspiration Related to Regurgitation"
        },
        {
            question: "When the nurse is performing a physical assessment for a 3-day-old newborn, which of the following signs suggests Hirschsprung Disease?",
            options: ["Ominous sign", "Failure to thrive", "Ribbon-like, foul-smelling stools", "Delayed passage of meconium"],
            answer: "Delayed passage of meconium"
        },
        {
            question: "The major stress from middle infancy throughout the preschool years is separation anxiety which occurs at:",
            options: ["From 18 to 24 months", "From 6 to 30 months", "Neonatal period", "From 3 to 5 years"],
            answer: "From 6 to 30 months"
        },
        {
            question: "In most preterm infants, the skin barrier properties resemble those of the term infant regardless of gestational age at birth by:",
            options: ["2 to 4 weeks' postnatal age", "3 to 5 weeks' postnatal age", "Immediate at birth", "2 weeks after birth"],
            answer: "2 to 4 weeks' postnatal age",
            repeatCount: 5,
            repeatedIn: ["Mid-Term 2024 (Second term) - absentees", "Mid-term 2024 (Second term)", "Quizzes 2023", "Final 2024 (Summer)", "Midterm Exam of Pediatric 2023"]
        },
        {
            question: "As the nurse, you know that in order for hypovolemic shock to occur, the patient would need to lose ... of their blood volume.",
            options: ["<15%", ">25%", ">15%", ">10%"],
            answer: ">15%"
        },
        {
            question: "In this stage, the child is inactive, withdraws from others, depressed, sad, lacks interest in the environment, and is uncommunicative.",
            options: ["Protest", "Detachment", "Despair", "Denial"],
            answer: "Despair"
        },
        {
            question: "Coordination between sucking and swallowing activities does not occur until approximately:",
            options: ["36 to 37 weeks of gestation", "As soon as the newborn sucks", "Immediate postnatal", "32 to 34 weeks of gestation"],
            answer: "32 to 34 weeks of gestation"
        },
        {
            question: "The eleven-pattern tool that includes questions related to activities of daily living is used as:",
            options: ["Pain management tool", "Maintaining child's routine and independence tool", "Assessment tool on admission", "Nutritional assessment tool"],
            answer: "Assessment tool on admission"
        },
        {
            question: "Assessment of a child reveals a tension pneumothorax. The nurse would prepare the child for which of the following?",
            options: ["Needle thoracotomy", "Suctioning", "Intubation", "Defibrillation"],
            answer: "Needle thoracotomy"
        },
        {
            question: "When used by a pacifier, it may help bring the infant to a quiet alert state in preparation for feeding.",
            options: ["NNS (Non-nutritive Sucking)", "NEC (Necrotizing Enterocolitis)", "TPN (Total Parenteral Nutrition)", "None of the above"],
            answer: "NNS (Non-nutritive Sucking)"
        },
        {
            question: "Breastfeeding should be started following birth within:",
            options: ["1 hour", "3 hours", "After doctor order", "After 6 hours"],
            answer: "1 hour"
        },
        {
            question: "Hemorrhagic disease in neonates is caused by deficiency in:",
            options: ["Vitamin A", "Vitamin K", "Vitamin D", "Vitamin C"],
            answer: "Vitamin K"
        },
        {
            question: "The nurse is doing discharge planning and establishing long-term goals for an infant who had a cleft palate repair.",
            options: ["Prevent joint contractures", "Promote adequate speech", "Promote bowel regularity", "Prevent infection of surgical incision"],
            answer: "Promote adequate speech",
            repeatCount: 4,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Midterm Exam of Pediatric 2023", "Final Summer Pediatric 2025"]
        },
        {
            question: "A baby has been admitted to the neonatal intensive care unit with a diagnosis of postmaturity. The nurse expects to find which of the following during the initial newborn assessment?",
            options: ["Abundant lanugo", "Prominent clitoris", "Flat breast tissue", "Wrinkled skin"],
            answer: "Wrinkled skin",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2022 (First term)", "Midterm Exam of Pediatric 2023"]
        },
        {
            question: "When does the sucking reflex in an infant disappear and become voluntary?",
            options: ["2 months", "6 months", "4 months", "12 months"],
            answer: "4 months"
        },
        {
            question: "A 6-year-old boy has tetralogy of Fallot. Which problem is NOT associated with tetralogy of Fallot?",
            options: ["Severe atrial septal defect", "Right ventricular hypertrophy", "Pulmonary stenosis", "Overriding aorta"],
            answer: "Severe atrial septal defect"
        },
        {
            question: "The nurse is teaching the mother of a newborn who has a cleft lip and palate to feed the infant. Which is least appropriate?",
            options: ["Place syringe tip at front of mouth", "Rinse the mouth with saline after feeding", "Feed infant upright and burp frequently", "Apply lanolin to lips"],
            answer: "Place syringe tip at front of mouth",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2022 (Second term)", "Questions from Previous Exams"]
        },
        {
            question: "A 3-month-old infant with Hirschsprung's disease. What is most important to monitor?",
            options: ["Daily weight", "Abdominal girth every four hours", "Intake and output", "Serum electrolytes"],
            answer: "Abdominal girth every four hours"
        },
        {
            question: "Which finding is expected in pyloric stenosis?",
            options: ["Abdominal rigidity", "Visible peristaltic waves", "Red currant jelly stools", "Rectal prolapse"],
            answer: "Visible peristaltic waves"
        },
        {
            question: "Which finding suggests esophageal atresia?",
            options: ["Projectile vomiting", "Slow sucking", "Choking after a few sucks", "Fatigue during feeding"],
            answer: "Choking after a few sucks"
        },
        {
            question: "Which neonate is at greatest risk for respiratory distress syndrome?",
            options: ["IUGR neonate", "Born before 35 weeks", "Prolonged rupture of membranes", "Born at 38 weeks"],
            answer: "Born before 35 weeks"
        },
        {
            question: "Which newborn finding at 24 hours should be reported immediately?",
            options: ["Jaundice", "Heart rate 120/min", "Positive grasp reflex", "High-pitched cry"],
            answer: "Jaundice"
        },
        {
            question: "One factor contributing to a high-risk neonate is:",
            options: ["Maternal medical illness", "Maternal temperature", "Maternal weight", "None"],
            answer: "Maternal medical illness"
        },
        {
            question: "Appropriate activity for a child with rheumatic fever on bed rest:",
            options: ["Stringing beads", "Felt crafts", "Pillow fighting", "Watching television"],
            answer: "Watching television"
        },
        {
            question: "Extremely low birth weight infant weighs:",
            options: ["2700-4000 g", "≤2500 g", "<1500 g", "<1000 g"],
            answer: "<1000 g",
            repeatCount: 3,
            repeatedIn: ["High Risk Neonate", "Questions from Previous Exams", "Essay and short-answer questions"]
        },
        {
            question: "Nursing action during hypoxic spell in cyanotic heart disease:",
            options: ["Oxygen and squatting position", "Side-lying and morphine", "Ask parents to leave", "Give oxygen and notify physician"],
            answer: "Oxygen and squatting position"
        },
        {
            question: "Disease transmitted from reservoir to susceptible host is:",
            options: ["Contagious disease", "Communicable disease", "Chronic disease", "Iatrogenic disease"],
            answer: "Communicable disease"
        },
        {
            question: "A 2-day-old newborn is admitted to the nursery. While the nurse is administrating oral feeding, the milk returns through the child's nose and mouth and the infant cough, and becomes cyanotic. Which of the following condition should the newborn have?",
            options: ["Anorectal malformation", "Cleft lip and palate", "Cardiac condition", "Tracheoesophageal fistula"],
            answer: "Tracheoesophageal fistula",
            repeatCount: 4,
            repeatedIn: ["Quizzes 2023", "Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Rash fade on pressure and disappears in same order as it began and is usually gone by third day more common in:",
            options: ["Chicken pox", "Rubella", "Measles", "Rubeola"],
            answer: "Rubella"
        },
        {
            question: "A mother of a term neonate asks what the thick, white, cheesy coating is on his skin, Which correctly describes this finding? > (MCQs) True/False (Essay / Short Answer) > (True / False) (Copy-Paste)",
            options: ["Lanugo", "Milia", "Vernix Caseosa", "None of them"],
            answer: "Vernix Caseosa",
            repeatCount: 3,
            repeatedIn: ["Quizzes 2022", "Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "The nurse is assessing the reflexes of a newbom. The nurse assesses which of the following reflexes by placing a finger in the newbom's mouth?",
            options: ["Moro reflex", "Sucking reflex", "Babinski reflex", "Rooting reflex"],
            answer: "Sucking reflex"
        },
        {
            question: "A neonatal assessinent, caput succedaneum is:",
            options: ["A swelling in soft tissues of scalp that crosses suture lines", "A swelling soft tissue of scalp that does not cross suture lines", "Associated with intracranial bleeding", "A normal finding in the abdomen"],
            answer: "A swelling in soft tissues of scalp that crosses suture lines"
        },
        {
            question: "The following are manifestations of B-thalasseinia major EXCEPT:",
            options: ["Enlarged head and maxilla", "Decrease serum ferritin", "Hemochromatosis", "Hemosiderosis"],
            answer: "Decrease serum ferritin",
            repeatCount: 4,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Final 2024 (Summer)", "Midterm Summer Pediatric 2025", "Final Summer Pediatric 2025"]
        },
        {
            question: "Why is it important to monitor that preten?",
            options: ["To obtain hospital records", "To reassure the parents", "To detect problems", "To treat the infant"],
            answer: "To detect problems",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "The murse measures the circumference of the neonate's head and chest, then explains to the mother that when the two measurements are compared, the head is normally about:",
            options: ["The same size as the chest", "2 cm larger than the chest", "3 cm smaller than the chest", "4 cm larger than the chest"],
            answer: "2 cm larger than the chest"
        },
        {
            question: "A mother of a term neonate asks what the thick, white, cheesy costing is on his skin, Which correctly describes this finding?",
            options: ["Lanugo", "Milia", "Vernix Caseosa", "None of them"],
            answer: "Vernix Caseosa",
            repeatCount: 3,
            repeatedIn: ["Quizzes 2022", "Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "The time that elapses between the invasion of microorganism and the appearance of signs and symptoms of the disease is called:",
            options: ["Incubation period", "Communicability period", "Latent period", "None"],
            answer: "Incubation period",
            repeatCount: 8,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Quizzes 2025 (Second term)", "Mid-Term 2024 (Summer)", "Mid-term 2024 (Second term)", "Quizzes 2022", "Final 2024 (Summer)", "Final Summer Pediatric 2025", "Neonatal examination paper"]
        },
        {
            question: "Which of the following is a Live attenuated virus vaccine?",
            options: ["MMR", "DPT", "DT", "Typhoid"],
            answer: "MMR"
        },
        {
            question: "A newborn born by elective caesarian section under general anesthesia. He is in 20th percentile in intrauterine growth chart. Which of the following is the classification of this newborn by using intrauterine growth chart?",
            options: ["He is small for gestational age", "He is appropriate for gestational age", "He is very low birth weight", "He is extremely low birth weight"],
            answer: "He is appropriate for gestational age"
        },
        {
            question: "A 30 weeks of gestational age preterm is admitted to the neonatal intensive care unit 2 hours. The neonate starts to have grunting tachypnea, and nasal flaring. Which of the following is responsible factors for diagnosis of the premature?",
            options: ["Lack of surfactant", "Bronchial spasm", "Pulmonary overload", "Immature bronchioles"],
            answer: "Lack of surfactant"
        },
        {
            question: "An infant whose birth weight is between 1,500-2,499 grams, regardless of gestational age, is classified as:",
            options: ["Very low birth weight", "Moderate low birth weight", "Extremely low birth weight", "Mild low birth weight"],
            answer: "Moderate low birth weight",
            repeatCount: 2,
            repeatedIn: ["Quizzes 2023", "Neonatal examination paper"]
        },
        {
            question: "The nurse prepares to administer a vitamin K injection to a newborn, and the mother asks why her infant needs the injection. What best response should the nurse provide?",
            options: ["\"The vitamin K will protect your newborn from being jaundiced.\"", "\"Newborns are deficient in vitamin K, and this injection prevents your newborn from bleeding.\"", "\"Your newborn needs vitamin K to develop immunity.\"", "\"Newborns have sterile bowels, and vitamin K promotes the growth of bacteria in the bowel.\""],
            answer: "\"Newborns are deficient in vitamin K, and this injection prevents your newborn from bleeding.\"",
            repeatCount: 5,
            repeatedIn: ["Quizzes 2023", "Final 2024 (Summer)", "Midterm Summer Pediatric 2025", "Final Summer Pediatric 2025", "Neonatal examination paper"]
        },
        {
            question: "_ is minimal enteral feeding with as little as 0.1 to 4 ml/kg of breast milk or preterm formula preventing mucosal atrophy and may be given by gavage as soon as the infant is medically stable.",
            options: ["Gavage Feeding", "NNS", "Trophic feeding", "Fortified feeding"],
            answer: "Trophic feeding"
        },
        {
            question: "A full-term neonate who is 30 hours old has a bilirubin level of 10 mg/dL The neonate has a yellowish tint to the skin of the face. The mother is breastfeeding her newborn. A nurse caring for this neonate would anticipate which of the following interventions?",
            options: ["Feeding neonate every 2 to 3 hours", "Phototherapy", "Switch from breastfeeding to bottle feeding", "Assess red blood cell count"],
            answer: "Feeding neonate every 2 to 3 hours",
            repeatCount: 5,
            repeatedIn: ["Final 2024 (First term)", "Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025", "Neonatal examination paper"]
        },
        {
            question: "Which of the following does the nurse recognize as an appropriate nursing objective when caring for the child with \\beta-thalassemia?",
            options: ["Promote physical therapy to prevent bone changes", "Promote compliance with transfusion and chelation therapy", "Foster the family's adjustment to the acute illness", "Teach family to prevent tissue deoxygenation"],
            answer: "Promote compliance with transfusion and chelation therapy",
            repeatCount: 2,
            repeatedIn: ["Quiz 2 2024 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "Nursing interventions for \\beta-thalassemia include all EXCEPT:",
            options: ["Promoting infection prevention", "Monitoring for transfusion reactions", "Encouraging physical therapy and rest", "Administering aspirin to reduce iron overload"],
            answer: "Administering aspirin to reduce iron overload"
        },
        {
            question: "The most common manifestations of \\beta-Thalassemia Major are the following EXCEPT:",
            options: ["Markedly enlarged spleen", "Decrease ferritin level", "Hemosiderosis", "Enlarged head and maxilla"],
            answer: "Decrease ferritin level",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Neonatal examination paper"]
        },
        {
            question: "Select the option that stimulates the formation of antibodies:",
            options: ["Antibodies", "Antibiotic", "Antigen", "Antibiol"],
            answer: "Antigen"
        },
        {
            question: "One of the following type of immunity in which antibodies are produced after recovery from sickness:",
            options: ["Natural active immunity", "Artificial passive immunity", "Artificial active immunity", "Natural passive immunity"],
            answer: "Natural active immunity"
        },
        {
            question: "One of the following type of immunity in which antibodies are produced as a result from vaccination is known as:",
            options: ["Artificial active immunity", "Natural active immunity", "Artificial passive immunity", "Natural passive immunity"],
            answer: "Artificial active immunity"
        },
        {
            question: "The following sign indicates that the infant is sick:",
            options: ["Delivery by Caesarean section", "Birth weight of 1500 g (or less)", "Apnoea", "Preterm delivery"],
            answer: "Apnoea"
        },
        {
            question: "The weight of a 4 years old child is:",
            options: ["6 kg", "14 kg", "10 kg", "16 kg"],
            answer: "16 kg"
        },
        {
            question: "Iron Deficiency Anemia is caused by an inadequate supply or loss of iron and it is mostly prevailed in children from _ of age.",
            options: ["2-6 months", "6-24 months", "4-6 years", "2-4 years"],
            answer: "6-24 months",
            repeatCount: 4,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Final 2024 (Summer)", "Midterm Summer Pediatric 2025", "Neonatal examination paper"]
        },
        {
            question: "The following are manifestations of \\beta-thalassemia major EXCEPT:",
            options: ["Hemochromatosis", "Hemosiderosis", "Enlarged head and maxilla", "Decrease serum ferritin"],
            answer: "Decrease serum ferritin"
        },
        {
            question: "For which of the following reasons would a nurse report to the neonatologist that a newborn appears to be preterm?",
            options: ["Newborn has a square window angle of 90", "Newborn has popliteal angle of 90", "Newborn has leathery and cracked skin", "Newborn has pronounced plantar creases"],
            answer: "Newborn has a square window angle of 90"
        },
        {
            question: "A nurse prepares to administer a vitamin K injection to a newborn infant. The mother asks why her newborn infant needs the injection. The best response by the nurse would be:",
            options: ["\"Your infant needs vitamin K to develop immunity.\"", "\"The vitamin K will protect your infant from being jaundiced.\"", "\"Newborn infants are deficient in vitamin K, and this injection prevents your infant from abnormal bleeding.\"", "\"Newborn infants have sterile bowels, and vitamin K promotes the growth of bacteria in the bowel.\""],
            answer: "\"Newborn infants are deficient in vitamin K, and this injection prevents your infant from abnormal bleeding.\"",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Neonatal examination paper"]
        },
        {
            question: "A parent brings a toddler, age 19 months, to the clinic for a regular check-up. When palpating the toddler's fontanels, what should the nurse expect to find?",
            options: ["Closed anterior fontanel and open posterior fontanel", "Open anterior fontanel and closed posterior fontanel", "Closed anterior and posterior fontanels", "Open anterior and posterior fontanels"],
            answer: "Closed anterior and posterior fontanels",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2024 (Summer)", "Neonatal examination paper"]
        },
        {
            question: "The nurse provides home care instruction to the mother of a child with chicken pox about preventing transmission of the virus. Which instruction should the nurse include?",
            options: ["Isolate the child until the skin vesicles have dried and crusted", "Ensure that the child uses specific single-use utensils", "Bring all household members to the clinic immediately for varicella vaccine", "Ask the health care provider for a prescription for antibiotics for all household members"],
            answer: "Isolate the child until the skin vesicles have dried and crusted"
        },
        {
            question: "Poor Moro reflex, poor feeding, vomiting, high-pitched cry, decreased tone and lethargy are all characteristics of which stage of kernicterus?",
            options: ["Stage I", "Stage II", "Stage III", "Stage IV"],
            answer: "Stage I",
            repeatCount: 2,
            repeatedIn: ["Mid-Term 2024 (Second term) - absentees", "Neonatal examination paper"]
        },
        {
            question: "A girl came to the hospital with thalassemia. She is given blood transfusion every 3 weeks. She came to hospital for blood transfusion and the doctor ordered lab investigation before administration; He found on results increased ferritin level. What should the nurse give for her to prevent complication?",
            options: ["Ringer lactate", "Iron supplement", "Deferoxamine", "Sodium chloride"],
            answer: "Deferoxamine"
        },
        {
            question: "A 8-year-old child was diagnosed with heart failure. Which of the following shows that he is strictly following the directed therapeutic regimen?",
            options: ["Daily use of an antibiotic", "Normal weight for age", "Pulse rate less than 50 beats/minute", "Elevation in red blood cell (RBC) count"],
            answer: "Normal weight for age"
        },
        {
            question: "Respiratory Distress Syndrome (RDS) has many causes?",
            options: ["Yes, RDS has multiple causes, although prematurity causing surfactant deficiency is the main cause", "No, RDS has only one cause", "RDS only occurs in full-term infants", "Surfactant deficiency never causes RDS"],
            answer: "Yes, RDS has multiple causes, although prematurity causing surfactant deficiency is the main cause"
        },
        {
            question: "If lung maturity is complete, will it decrease?",
            options: ["No, it becomes active", "Yes, surfactant production stops completely", "It turns into hyaline membrane disease", "It disappears before birth"],
            answer: "No, it becomes active"
        },
        {
            question: "Should I listen to her or listen to you?",
            options: ["Listen to the student asking a relevant scientific question", "Ignore all students during the lecture", "Only listen to students sitting in the front row", "Stop the lecture completely"],
            answer: "Listen to the student asking a relevant scientific question"
        },
        {
            question: "So should I listen to her or what?",
            options: ["Listen to her question and answer it scientifically", "End the session immediately", "Ask her to leave without answering", "Change the topic without addressing the question"],
            answer: "Listen to her question and answer it scientifically"
        },
        {
            question: "Why does a pregnant mother who is going to deliver at term need an antenatal corticosteroid (such as betamethasone or dexamethasone) injection?",
            options: ["To prepare and stimulate the fetal body/lungs as if under stress to enhance surfactant maturity and readiness", "To stop labor permanently", "To increase maternal blood sugar only", "Because a term infant always lacks surfactant"],
            answer: "To prepare and stimulate the fetal body/lungs as if under stress to enhance surfactant maturity and readiness"
        },
        {
            question: "So why wouldn't I give it when indicated?",
            options: ["Because giving antenatal corticosteroids when indicated helps prepare the fetus and reduce the risk of respiratory distress at birth", "Because it always harms the fetus", "Because it prevents normal delivery", "Because it has no effect on fetal readiness"],
            answer: "Because giving antenatal corticosteroids when indicated helps prepare the fetus and reduce the risk of respiratory distress at birth"
        },
        {
            question: "Why is an infant born with a congenital problem even when conditions appear normal?",
            options: ["The exact cause may be unknown or multifactorial despite normal expectations", "It is always caused by poor maternal nutrition alone", "It only happens after the first month of life", "It can always be prevented by antibiotics"],
            answer: "The exact cause may be unknown or multifactorial despite normal expectations"
        },
        {
            question: "Who is the highest-ranking person who will come to you after that in the pediatric department?",
            options: ["No one above the head of the pediatric department within the department hierarchy", "The resident doctor", "The intern nurse", "The ward clerk"],
            answer: "No one above the head of the pediatric department within the department hierarchy"
        },
        {
            question: "What do you say to it (the endotracheal/tracheal tube and positioning)?",
            options: ["Adjust positioning and suctioning/care properly according to lung lobes and clinical protocol", "Leave the tube unsecured without checking position", "Remove the tube immediately after insertion", "Ignore lung lobe anatomy"],
            answer: "Adjust positioning and suctioning/care properly according to lung lobes and clinical protocol"
        },
        {
            question: "The lung has an upper lobe and a _ lobe.",
            options: ["Lower lobe", "Middle-only lobe", "Gastric lobe", "Hepatic lobe"],
            answer: "Lower lobe"
        },
        {
            question: "Why do I give it in the second mode (SIMV)?",
            options: ["Because synchronized intermittent mandatory ventilation coordinates with the infant's breath so the infant does not fight the ventilator", "To prevent the infant from breathing on their own forever", "To turn off the oxygen sensor", "To cause barotrauma intentionally"],
            answer: "Because synchronized intermittent mandatory ventilation coordinates with the infant's breath so the infant does not fight the ventilator"
        },
        {
            question: "My ventilator parameters are set for how long / based on what?",
            options: ["Set according to the infant's clinical condition and reassessed/adjusted as needed", "Fixed once for the entire life of the infant", "Chosen randomly without assessment", "Independent of oxygen and respiratory status"],
            answer: "Set according to the infant's clinical condition and reassessed/adjusted as needed"
        },
        {
            question: "What are the four main parameters of a mechanical ventilator?",
            options: ["FiO2, respiratory rate, pressure, and mode", "Heart rate, temperature, blood pressure, and weight", "Hemoglobin, bilirubin, glucose, and sodium", "Tidal volume only, humidity, alarm, and battery"],
            answer: "FiO2, respiratory rate, pressure, and mode"
        },
        {
            question: "What percentage of oxygen is in the room air around us?",
            options: ["21%", "50%", "78%", "100%"],
            answer: "21%"
        },
        {
            question: "Which mode do I put on which patient?",
            options: ["Choose the mode based on the infant's clinical condition and ability to breathe spontaneously", "Always use the same mode for every infant regardless of condition", "Use CPAP when full mandatory ventilation is required", "Use CMV when the infant only needs continuous positive airway pressure"],
            answer: "Choose the mode based on the infant's clinical condition and ability to breathe spontaneously"
        },
        {
            question: "Is it difficult, easy, or okay?",
            options: ["It becomes clear and manageable once broken down step by step with clinical examples", "Impossible to understand for nursing students", "Unrelated to pediatric nursing care", "Only theoretical with no bedside value"],
            answer: "It becomes clear and manageable once broken down step by step with clinical examples"
        },
        {
            question: "So it means hypoglycemia in a full-term infant is below what level?",
            options: ["Below 40 mg/dL", "Below 10 mg/dL", "Above 80 mg/dL", "Equal to 120 mg/dL"],
            answer: "Below 40 mg/dL"
        },
        {
            question: "Should I stop the IV infusion (IVI) now?",
            options: ["No, do not stop until blood glucose stabilizes across at least three consecutive readings", "Yes, stop after a single reading", "Stop immediately before checking blood glucose", "Stop as soon as the infant cries once"],
            answer: "No, do not stop until blood glucose stabilizes across at least three consecutive readings"
        },
        {
            question: "What else among the things that cause pathological jaundice?",
            options: ["Blood group / ABO or Rh incompatibility, hemolytic processes, infection, or large hematomas/bruising", "Normal breast milk feeding on day three alone", "Normal physiological liver immaturity resolving normally", "Adequate hydration and normal feeding"],
            answer: "Blood group / ABO or Rh incompatibility, hemolytic processes, infection, or large hematomas/bruising"
        },
        {
            question: "What happens in blood group or Rh incompatibility?",
            options: ["Maternal antibodies can cross and cause red blood cell breakdown (hemolysis), leading to increased bilirubin and pathological jaundice", "Red blood cells increase in number without breakdown", "Bilirubin drops to zero immediately", "The liver stops producing bile salts permanently"],
            answer: "Maternal antibodies can cross and cause red blood cell breakdown (hemolysis), leading to increased bilirubin and pathological jaundice"
        },
        {
            question: "What is the purpose of this device (transcutaneous bilirubinometer) for infants?",
            options: ["To screen/measure bilirubin non-invasively without frequent painful heel/blood pricks every time", "To deliver mechanical ventilation breaths", "To measure blood glucose intravenously", "To administer phototherapy light"],
            answer: "To screen/measure bilirubin non-invasively without frequent painful heel/blood pricks every time"
        }
        ],
        tf: [
        {
            question: "Children with varicella should be treated with aspirin",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 3,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "Cyanosis may occur in VSD when blood shunt is reversed from left to right",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 3,
            repeatedIn: ["Quiz 2 2024 (Second term)", "Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "A child with cleft lip must not be feed milk immediately postoperatively",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 4,
            repeatedIn: ["Mid-term 2023 (Second term)", "Mid-term 2022 (Second term)", "Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Umbilical cord has two veins and one artery.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2022 (Second term)", "Questions from Previous Exams"]
        },
        {
            question: "Intussusception is an acquired type of intestinal obstruction",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Congenital anomalies are also known as birth defects",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Surgical intervention is always the first-line treatment for intussusception",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "The classical symptom of pyloric stenosis is projectile non-bilious vomiting",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 3,
            repeatedIn: ["Final 2024 (Summer)", "Final 2025 (First term)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Bronchiolitis is a chronic inflammatory disorder of the airway characterized by T hypersensitivity of bronchi after exposure to a stimulus",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "One of the most important nursing interventions to be included in a treatment plan for a child in vaso-occlusive crisis is managing pain.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Citrus fluids or juices are preferred post operatively to children with tonsillectomy",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Otitis media is an inflammation of the middle ear without reference to etiology or pathogenesis",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The child with tonsillectomy should discourage from coughing or clearing the throat post operatively",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Chest wheezing, dyspnea, and prolonged expiratory phase are common manifestations of bronchial asthma",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Hemochromatosis is excess iron accumulation in the tissue without damage of it",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Bone changes as enlarged head, prominent frontal and parietal bosses are manifestations can occur in thalassemia.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "Surgical treatment by tonsillectomy is indicated when present of peritonsillar abscess",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Bronchial asthma is an acute respiratory viral infection mainly affecting bronchioles",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "At the age of 8 months, an infant can drink from cup with assistance.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Kidney involvement is present in nearly all children with Systemic Lupus Erythematosus",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Children with oligoarthritic are more likely to get uveitis than those with the other subtypes.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "To make a formal diagnosis of SLE, the child must have had at least 7 from 11 revised criteria",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 3,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "Aspirin or any aspirin-containing compound should be used in children with hemophilia.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 3,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "The clinical manifestations of sickle cell anemia are caused by ischemia resulting from hemolytic anemia and chronic vaso-occlusive episodes.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (First term)", "Mid-Term 2026 (First term)"]
        },
        {
            question: "Juvenile Idiopathic Arthritis is a collagen vascular disease characterized by autoantibodies directed against self-antigens, immune complex formation, and immune dysregulation.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "1. Enthesitis-related JIA is characterized by tenderness where the bone meets a tendon.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "Enthesitis-related JIA is characterized by tenderness where the bone meets a tendon, ligament or other connective tissue.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "2. Aspirin or any aspirin-containing compound should be used in children with hemophilia.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "3. To make a formal diagnosis of SLE, the child must have had at least 7 out of these 11 revised criteria.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "To make a formal diagnosis of SLE, the child must have had at least 7 out of these 11 revised criteria.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 3,
            repeatedIn: ["Final 2025 (First term)", "Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "4. Vaso-occlusive crises can result in a variety of skeletal problems. One of the more frequent is hand foot syndrome.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 4,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Final 2025 (Second term)", "First Pediatrics Theory Quiz 2026", "Neonatal examination paper"]
        },
        {
            question: "Vaso-occlusive crises can result in a variety of skeletal problems. One of the more frequent is hand foot syndrome.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 6,
            repeatedIn: ["Mid-Term 2025 (Second term)", "Final 2025 (First term)", "Final 2025 (Second term)", "Mid-Term 2026 (First term)", "First Pediatrics Theory Quiz 2026", "Neonatal examination paper"]
        },
        {
            question: "5. Children with oligoarthritis are more likely to get uveitis than those with the other subtypes.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "Children with oligoarthritis are more likely to get uveitis than those with the other subtypes.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "6. Swaddling simulates in-utero feeling and it makes the infant less jittery and less prone to startle.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "Swaddling simulates in-utero feeling and it makes the infant less jittery and less prone to startle",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "7. Appropriate handling results in the infant crying and squirming.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "Appropriate handling results in the infant crying and squirming.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "8. Massage: the touching and stroking of preterm stimulate nerve pathways and aid in myelination.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "Massage: the touching and stroking of preterm stimulate nerve pathways and aid in myelination",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "9. Color coding of all equipment and monitors is used to ensure proper identification co-multiple twins.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "Color coding of all equipment and monitors is used to ensure proper identification co-multiple twins",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "Non-nutritive sucking (NNS) is the sucking activity in which fluid or nutrition is delivered to the infant",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "The measles rash typically appears 3-5 days after the initial symptoms of fever, cough, and runny nose",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "Zovirax is the most common treatment for diphtheria",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Final 2025 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "No photophobia appears on children with rubella",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Birth weight normally doubles at 6 months, triples at 1 year, and quadruples at 2 years.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The estimation formula (Age in months + 9) / 2 is used when the infant's birth weight is unknown.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "True weight gain is evaluated starting immediately at birth without waiting for the first two weeks. Correction: True weight gain is judged after the first two weeks (10–14 days), after the normal initial weight loss has occurred.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "True weight gain is evaluated starting immediately at birth without waiting for the first two weeks.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "At birth, head circumference is larger than chest circumference, whereas after 1 year of age chest circumference becomes larger than head circumference.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A child typically rolls from back to side at 4 months, from abdomen to back at 5 months, and from back to abdomen at 6 months.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A child typically sits with support at 4 months, sits leaning forward on hands at 7 months, and sits alone without support at 8 months.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A child should be forced onto a potty before developing the ability to sit, stand, and walk. Correction: Toilet training requires physical and developmental readiness, including the ability to sit, stand, and walk.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "A child should be forced onto a potty before developing the ability to sit, stand, and walk.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "The preschool period ends around 5 to 6 years of age.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The neonatal period is from day 1 to day 28 of life.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The Apgar score is assessed at the first and fifth minutes after birth.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A preterm infant always has a well-developed ability to initiate breathing immediately at birth.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Breast milk has the same fixed composition as artificial formula and does not change according to the mother's diet or stage of feeding.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Breast milk takes about 1.5 hours to empty from the stomach, whereas artificial formula takes at least 3 hours.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A high-risk neonate is defined solely by having a low birth weight under 2.5 kg.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Abdominal girth is measured after feeding rather than before feeding.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "KMC is not effective in preventing neonatal hypothermia.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "The first nursing priority after birth is providing privacy to the mother.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Preventing heat loss is the first immediate intervention for a newborn because hypothermia is a leading cause of death.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In neonates with RDS, inspiratory crackles may be detected on auscultation.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Increasing gestational age is usually associated with increased body weight.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A neonate weighing 700-800 g requires ET depth 7.5 cm.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Babies 1500-1800 g require ET depth approximately 7.5 cm.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "ET tube depth for infants 3200-4200 g is around 9 cm.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Gestational age 23-24 weeks corresponds to weight 1500-1800 g.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Evaporation increases if the infant is wet after birth.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Conduction occurs when heat transfers between the baby and cooler objects without direct contact.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Convection heat loss increases with drafts and moving air.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Radiation requires direct contact between the infant and the heat source.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Wrapping the baby prevents evaporative heat loss.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A baby whose actual age is 36 weeks while their Ballard score indicates 25 weeks is classified as small for gestational age (SGA).",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Ninety percent of infants of diabetic mothers (IDM) have cardiac problems.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A baby born at 35 weeks of gestation is classified as late preterm because their survival and improvement chances are better than earlier preterm infants.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A baby born alive who dies after 10 seconds is recorded as a stillbirth.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "A baby born at 28 weeks of gestation who is healthy is counted as a perinatal death.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Placing a critical infant with one nurse (1:1 ratio) is appropriate for intensive care.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Renal filtration function is fully mature at birth.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Respiratory infections are a leading cause of death in children under five years of age.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Hypothermia is a major cause of neonatal mortality, especially in preterm infants.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A high-risk neonate is right to be considered a primary focus in neonatal care.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Viability, neonatal classification, and levels of facility are difficult concepts.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "The neonatal period extends up to 28 days of life.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The first week of life is called the early neonatal period.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "When the period is not specified, you calculate based on the late neonatal period rather than the early period.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "If the timeframe is specified as through the neonatal period, it covers up to 28 days.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "If left unspecified, calculation is based on the specified reference/criterion.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Worldwide, viability is defined at 20 weeks of gestation.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In Egypt, viability is defined at 28 weeks of gestation.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Calculating mortality or a proportion involves dividing the number of specific cases by the total number.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Neonates and high-risk neonates have many problems due to immaturity of their body systems.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Renal immaturity in neonates can cause problems with fluid/electrolyte/waste handling.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In children, a complete blood count (CBC) is evaluated with a differential.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Hemoglobin is one of the basic parameters checked in a CBC.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The differential refers to the breakdown of different types of white blood cells.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "White blood cells act like a defense army against pathogens.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Bands and segmented neutrophils are types of white blood cells.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "White blood cell components function to recognize and respond to foreign agents/microbes.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Neutrophils respond primarily to bacterial infections.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Lymphocytes respond primarily to viral infections.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Basophils are associated with allergic reactions.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Eosinophils are associated with parasitic infections (such as worms/parasites) and allergies.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Antibiotics should be given indiscriminately for viral infections.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "If lymphocytes are elevated due to a virus, an antibiotic should always be given.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "A band/neutrophil ratio of 0.2 or more indicates a likely bacterial infection.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Antibiotics are not needed in the nursery even when infection risk or invasive lines are present.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Amikin (amikacin) is a strong/second-line antibiotic that requires careful monitoring.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Medications like Amikin can cause nephrotoxicity and therefore require monitoring kidney function.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Writing Day 1, Day 2, Day 3 next to antibiotics helps track treatment duration and limit toxicity risk.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The kidneys play a major role in clearing drugs and waste from the body.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Changing an antibiotic regimen can mean switching to another appropriate antibiotic.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Brown fat plays a role in heat production and supporting organs/vessels.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Depleting fat stores reduces heat production and increases vulnerability to hypothermia.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The body uses brown fat to produce thermal energy (heat).",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Preterm infants are more prone to hypothermia than full-term infants.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Having a large surface area relative to body mass increases heat loss risk in infants.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Sweating helps cool the body by losing heat through evaporation.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Continuous fluid/heat loss without adequate replacement/warmth causes the body to cool down.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Immature skin, lack of shivering, immature hypothalamus, and extended posture contribute to hypothermia in preterm infants.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Human infants undergo true winter hibernation like hibernating animals.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Infection in a neonate can present with hypothermia rather than fever.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Heat loss occurs through evaporation, conduction, convection, and radiation.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Scenario-based exam questions test understanding and clinical application rather than rote memorization alone.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Radiation involves heat transfer without direct physical contact.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Convection involves heat transfer through moving air or fluid.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Surfactant helps prevent alveolar collapse by reducing surface tension.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Surfactant production/maturation changes across gestational weeks (starting around 24 weeks, maturing around 28 weeks, and increasing/activating again later in gestation around 34–38 weeks).",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Sucking and coordinating sucking, swallowing, and breathing are innate reflexes.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Foremilk has a high water content (around 80%) to help lubricate the stomach and stimulate digestive enzymes.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Weight is measured daily, while head and chest circumferences are measured weekly.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "If the newborn does not start breathing spontaneously, resuscitation may be required.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Oxygen should be given routinely to all newborns regardless of the APGAR score.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "A newborn who responds to suction by crying scores 2 in reflex response.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Pallor or generalized cyanosis scores 1 for color.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Heart rate less than 100 beats/min scores 1 in APGAR.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Evaluation of the five APGAR categories is initially done at one minute after birth.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "APGAR score assessment is done only at 5 minutes after birth.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Scores from 0 to 3 indicate severe distress and require vigorous resuscitation.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Scores from 7 to 10 indicate severe neonatal distress.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "The more premature a baby is, the more lanugo is present.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Lanugo disappears immediately after birth.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Mongolian spots appear as red or bruised areas on the skin.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Mongolian spots aren't bruise marks.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Mongolian spots are a sign of ill treatment.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Mongolian spots are not a sign of ill treatment.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Mongolian spots are associated with mental retardation.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Mongolian spots aren't associated with mental retardation.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Physiological jaundice appears 2-3 days after delivery.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Physiological jaundice appears 2-3 days before delivery.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Physiological jaundice is not caused by destruction of WBC or Platelets.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Physiological jaundice does not increase for a few days.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Milia does not appear on the nose and chin.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Milia disappear within 1-2 weeks.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The swallowing reflex follows the sucking reflex.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The swallowing reflex precedes the sucking reflex.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "An Apgar score helps assess how well a newborn is adapting to extrauterine life.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Skin-to-skin contact can be practiced immediately after birth, even while the umbilical cord is still intact and before the placenta is delivered.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Skin-to-skin contact is restricted only to mothers and cannot be practiced by fathers. Correction: Skin-to-skin contact is not restricted to mothers only; fathers can also provide skin-to-skin contact to support bonding and warmth.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Mongolian spots are an indicator of a specific disease. Correction: Mongolian spots are benign congenital birthmarks and are not an indicator of a specific disease.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Mongolian spots are genetic in origin. Correction: Mongolian spots are benign congenital birthmarks (dermal melanocytosis) and are not inherited as a genetic disease.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Mongolian spots are a harmful health condition that requires medical treatment. Correction: Mongolian spots are harmless and typically fade over time without requiring treatment.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Mongolian spots highlight or indicate an underlying disease. Correction: Mongolian spots do not indicate or highlight an underlying disease.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Lanugo hair is fine, soft hair often seen more abundantly in preterm newborns, especially over the forehead, scapulae, and thighs, and it is an indicator of prematurity rather than a sign of being \"hairy\" or abnormal.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Mongolian spots typically cross suture lines and are a dangerous condition that causes severe bleeding or jaundice. Correction: Mongolian spots are benign, harmless congenital birthmarks that do not indicate disease or cause danger.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Cephalohematoma is a subperiosteal hemorrhage (blood collection between the skull bone and periosteum) that does not cross suture lines, whereas caput succedaneum is a diffuse, edematous swelling of the scalp soft tissue that may cross suture lines.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Cephalohematoma resolves much faster than caput succedaneum and never contributes to neonatal jaundice. Correction: Cephalohematoma takes longer to resolve than caput succedaneum and, because of red blood cell breakdown (hemorrhage), can contribute to neonatal jaundice (hyperbilirubinemia).",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Squeezing or expressing an enlarged newborn breast bud (\"witch's milk\" / physiological engorgement) is recommended to relieve axillary odor and swelling. Correction: Squeezing a newborn's breast bud is strictly contraindicated (\"never ever\") because it can cause trauma, infection, or abscess formation; physiological breast enlargement related to maternal hormones resolves on its own.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "The Moro reflex is one of the important primitive reflexes used to help assess central nervous system integrity in a newborn.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Checking a newborn's sucking ability or feeding response is best done by inserting a bare, ungloved adult finger into the baby's mouth. Correction: Never insert an ungloved adult finger into a newborn's mouth; use a clean/gloved finger or observe feeding/sucking appropriately with infection control precautions.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Tracheoesophageal fistula (TEF) involves an abnormal connection between the trachea and esophagus, which can cause choking, coughing, or regurgitation during feeding and requires careful airway and feeding management.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Systemic lupus erythematosus (SLE) is more common in males than females.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "SLE diagnosis is based on a set of 11 criteria established by the American Rheumatism Association.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Anti-Sm antibodies are essential for confirming the diagnosis of Systemic Lupus Erythematosus.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Corticosteroids are used mainly during the remission phase of SLE.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Anti-native DNA antibody levels decrease when SLE is active.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Undifferentiated Juvenile Arthritis does fit into any specific subtype.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Undifferentiated Juvenile Arthritis may show features of two or more different subtypes.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Partial Thromboplastin Time (PTT) is prolonged in patients with hemophilia.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Prothrombin Time (PT) and Bleeding Time are usually normal in hemophilia.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Antibody is a protein formed in response to a specific antigen.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Communicable disease cannot be transmitted through indirect contact.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Skin lesions of Chickenpox are non-infectious.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Aspirin should be avoided in children with Chickenpox.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Immunization is a preventive measure for Chickenpox.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Vitamin A can be used as part of Measles treatment.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Complications of Measles may include otitis media, pneumonia, and obstructive laryngitis.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Nursing care for a child with Measles includes encouraging activity and play during prodromal stage.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Eye care in Measles includes cleaning eyelids with warm saline solution.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Isolation is required for children with Rubella.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Hospitalization may be required for infants with dehydration or complications of Pertussis.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Positioning the infant on the side helps decrease aspiration during vomiting.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Nasopharyngeal culture is important for diagnosis of Pertussis.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Antibiotic therapy should only be given to the sick child, not to household contacts.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Pertussis booster (Tdap) is part of preventive care.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Heat loss due to air draft is convection.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Very low birth weight infant weighs less than 1500g.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Nursing care for measles photophobia includes dim light.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Oily lotions are avoided during phototherapy because they block light penetration.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In coarctation of aorta, legs may be cooler than arms.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A child with cleft lip must not be fed milk postoperatively.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Questions from Previous Exams", "Neonatal examination paper"]
        },
        {
            question: "Appropriate for gestational age is between the 10th and 90th percentile.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Posterior fontanel is diamond shaped.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2022 (Second term)", "Questions from Previous Exams"]
        },
        {
            question: "Phototherapy may cause loose stool.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In cleft lip and palate, lip repair is done first.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Fetal gas exchange occurs in uterus.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "5% glucose at 8-10 mg/kg/min treats hypoglycemia.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Tetralogy of Fallot consists of three defects.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Bone changes as enlarged head, prominent frontal and parietal bosses are manifestations can occur in thalassemia. > Case > : (Final Summer Pediatric 2025)",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Final 2024 (Summer)", "Final Summer Pediatric 2025"]
        },
        {
            question: "One of the most important mursing interventions to be included in a treatment plan for a child in vaso-occlusive crisis is managing pain.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Treatment of rubeola includes Vitamin A.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Appropriate for gestational age means an infant whose weight falls between the 10th and 90th percentiles.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2022 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "A child with cleft lip must not be fed milk immediately postoperatively.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In spina bifida occulta, there is protrusion of interspinal contents and the spinal cord.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Mid-term 2023 (Second term)", "Neonatal examination paper"]
        },
        {
            question: "10. Non-nutritive sucking (NNS) is the sucking activity in which fluid or nutrition is delivered to the infant.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "11. Children with varicella should be treated with aspirin.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "12. The measles rash typically appears 3–5 days after the initial symptoms of fever, cough, and runny nose.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "13. Zovirax is the most common treatment for diphteria.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "14. No photophobia appear on children with rubella.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "15. Cyanosis may occur in VSD when blood shunt is reversed from left to right.",
            options: ["True", "False"],
            answer: "False"
        }
        ]
    },
    pediatricMedicine: {
        mcq: [
        {
            question: "What is the cut-off point (duration) used to distinguish acute diarrhea from persistent diarrhea?",
            options: ["Fewer than 7 days", "Fewer than 14 days", "More than 30 days", "More than 60 days"],
            answer: "Fewer than 14 days"
        },
        {
            question: "What duration defines chronic diarrhea?",
            options: ["More than 3 days", "More than 7 days", "More than 14 days", "More than 1 month (over 30 days)"],
            answer: "More than 1 month (over 30 days)"
        },
        {
            question: "Gastroenteritis is diarrhea caused by which of the following?",
            options: ["Infectious etiology", "Excessive sugar intake alone", "Overfeeding alone", "Laxative use alone"],
            answer: "Infectious etiology"
        },
        {
            question: "Are there non-infectious causes of diarrhea?",
            options: ["Yes, non-infectious causes exist alongside infectious causes", "No, all diarrhea is caused by infection", "No, only viruses cause diarrhea", "No, only bacteria cause diarrhea"],
            answer: "Yes, non-infectious causes exist alongside infectious causes"
        },
        {
            question: "What is diarrhea caused by an infectious etiology called?",
            options: ["Gastroenteritis", "Constipation", "Appendicitis", "Gastritis"],
            answer: "Gastroenteritis"
        },
        {
            question: "What does the term \"gastroenteritis\" literally mean?",
            options: ["Inflammation of the stomach and intestines", "Inflammation of the kidneys and bladder", "Inflammation of the lungs and bronchi", "Inflammation of the liver and spleen"],
            answer: "Inflammation of the stomach and intestines"
        },
        {
            question: "Most cases of infectious gastroenteritis are caused by what type of pathogen?",
            options: ["Microorganisms (such as viruses, bacteria, or parasites)", "Heavy metals", "Radiation", "Autoantibodies"],
            answer: "Microorganisms (such as viruses, bacteria, or parasites)"
        },
        {
            question: "An infection located outside the gastrointestinal tract that is associated with diarrhea is called:",
            options: ["Parenteral (extra-intestinal) infection", "Enteral infection", "Intraluminal infection", "Mucosal infection"],
            answer: "Parenteral (extra-intestinal) infection"
        },
        {
            question: "Which term refers to the gastrointestinal tract, such as feeding directly into the gut?",
            options: ["Enteral", "Parenteral", "Intravenous", "Subcutaneous"],
            answer: "Enteral"
        },
        {
            question: "What is the most common cause of acute gastroenteritis in children (frequently tested in MCQs)?",
            options: ["Rotavirus", "Mycobacterium tuberculosis", "Plasmodium falciparum", "Candida albicans"],
            answer: "Rotavirus"
        },
        {
            question: "Which of the following is the leading cause of viral gastroenteritis in infants and young children?",
            options: ["Rotavirus", "Hepatitis A virus", "Rabies virus", "Measles virus"],
            answer: "Rotavirus"
        },
        {
            question: "What is the defining clinical feature of dysentery?",
            options: ["Blood in stool", "Dry cough", "Jaundice", "Rash on the palms"],
            answer: "Blood in stool"
        },
        {
            question: "What does the term \"tenesmus\" refer to?",
            options: ["A persistent sense of incomplete evacuation (feeling the need to defecate)", "Sudden loss of vision", "Hearing loss", "Joint swelling"],
            answer: "A persistent sense of incomplete evacuation (feeling the need to defecate)"
        },
        {
            question: "Blood in stool in dysentery primarily points toward affection of which part of the gastrointestinal tract?",
            options: ["Large gut (colon)", "Esophagus", "Gallbladder", "Pancreas"],
            answer: "Large gut (colon)"
        },
        {
            question: "Why does secretory diarrhea often not stop immediately even when a patient stops eating for a day?",
            options: ["Secretory mechanisms drive fluid and electrolyte loss into the lumen independent of recent food intake", "Because the stomach stops producing acid", "Because the liver stops making bile", "Because the kidneys stop filtering urine"],
            answer: "Secretory mechanisms drive fluid and electrolyte loss into the lumen independent of recent food intake"
        },
        {
            question: "How does the luminal surface of the small intestine appear?",
            options: ["Covered with finger-like projections (villi) to increase surface area for absorption", "Completely flat and smooth like a table", "Lined with squamous keratinized skin", "Filled with bone marrow"],
            answer: "Covered with finger-like projections (villi) to increase surface area for absorption"
        },
        {
            question: "What is the first food a newborn infant typically receives in life?",
            options: ["Milk", "Solid meat", "Fried potatoes", "Coffee"],
            answer: "Milk"
        },
        {
            question: "Why can persistent or post-enteritis diarrhea fail to improve until lactose-free milk is given?",
            options: ["Temporary lactase deficiency leads to unabsorbed lactose drawing water into the gut and fermenting", "Because whole milk is toxic to the kidneys", "Because lactose causes bone fractures", "Because milk blocks airway passage"],
            answer: "Temporary lactase deficiency leads to unabsorbed lactose drawing water into the gut and fermenting"
        },
        {
            question: "When does the body's acid-base balance shift toward acidosis?",
            options: ["When acids increase or bases (alkalis) decrease relative to each other", "Only when blood pressure is high", "Only during sleep", "Only when body temperature is normal"],
            answer: "When acids increase or bases (alkalis) decrease relative to each other"
        },
        {
            question: "Which well-known alkali is commonly discussed in relation to correcting metabolic acidosis?",
            options: ["Sodium bicarbonate", "Hydrochloric acid", "Sulfuric acid", "Acetic acid"],
            answer: "Sodium bicarbonate"
        },
        {
            question: "Does the body still require energy (calories) during illness with vomiting or diarrhea?",
            options: ["Yes, basal metabolic processes such as heart beating, breathing, and thermoregulation continue to require energy", "No, energy needs drop to zero during illness", "Only when running a marathon", "Only during winter"],
            answer: "Yes, basal metabolic processes such as heart beating, breathing, and thermoregulation continue to require energy"
        },
        {
            question: "Which breathing pattern can be seen in patients with metabolic acidosis?",
            options: ["Rapid, deep breathing (such as Kussmaul / air hunger breathing)", "Complete absence of breathing", "Slow shallow sighs only during sleep", "Hiccups alone"],
            answer: "Rapid, deep breathing (such as Kussmaul / air hunger breathing)"
        },
        {
            question: "Is potassium present in muscles?",
            options: ["Yes, potassium is essential in muscle tissues (skeletal, smooth, and cardiac)", "No, potassium is absent from all muscles", "Only in fingernails", "Only in hair"],
            answer: "Yes, potassium is essential in muscle tissues (skeletal, smooth, and cardiac)"
        },
        {
            question: "Significant hypokalemia causing muscle weakness in the abdominal wall and gut can lead to which abdominal finding?",
            options: ["Abdominal distension", "Splenomegaly", "Hepatomegaly", "Caput medusae"],
            answer: "Abdominal distension"
        },
        {
            question: "What can cause a child to present with fixed staring gaze, convulsive movements/stiffness, and cyanosis during severe electrolyte/acid-base disturbances?",
            options: ["Tetany / neuromuscular irritability (e.g., related to hypocalcemia or alkalosis/electrolyte shifts) and respiratory compromise", "Normal healthy growth", "Sunburn", "Earwax buildup"],
            answer: "Tetany / neuromuscular irritability (e.g., related to hypocalcemia or alkalosis/electrolyte shifts) and respiratory compromise"
        },
        {
            question: "What is typically observed on the tongue/oral mucosa in hypertonic (hypernatremic) dehydration?",
            options: ["Dry (\"woody\"/parched) tongue with reduced saliva", "Excessively wet and drooling tongue", "Blue-black discoloration from ink", "Swollen bleeding gums only"],
            answer: "Dry (\"woody\"/parched) tongue with reduced saliva"
        },
        {
            question: "Do all six signs have to be present in the column to diagnose severe dehydration?",
            options: ["Yes, all six signs must be present", "No, at least two signs are sufficient, with at least one being a \"star\" sign", "Yes, at least four signs must be present", "No, a single sign is enough"],
            answer: "No, at least two signs are sufficient, with at least one being a \"star\" sign"
        },
        {
            question: "Is this mild, moderate, or severe dehydration? (Referring to a child with two signs from the moderate column, still irritable and not lethargic)",
            options: ["Mild dehydration", "Moderate dehydration (some dehydration)", "Severe dehydration", "No dehydration"],
            answer: "Moderate dehydration (some dehydration)"
        },
        {
            question: "How many milliliters of water do we dissolve a packet of oral rehydration solution (ORS) in?",
            options: ["100 mL", "200 mL", "500 mL", "1000 mL"],
            answer: "200 mL"
        },
        {
            question: "What does \"milliliter\" mean?",
            options: ["One-tenth of a liter", "One-thousandth of a liter (equal to one cubic centimeter)", "One hundred cubic centimeters", "One-tenth of a cubic centimeter"],
            answer: "One-thousandth of a liter (equal to one cubic centimeter)"
        },
        {
            question: "What is a cup of 200 mL equivalent to in everyday life?",
            options: ["A large mug", "A small water glass or a regular tea cup", "A one-liter bottle", "A tablespoon"],
            answer: "A small water glass or a regular tea cup"
        },
        {
            question: "What is \"modified ORS\"?",
            options: ["ORS with lower osmolarity and lower sodium", "ORS containing zinc", "ORS containing starch instead of glucose", "ORS containing amino acids instead of glucose, or all of these modifications"],
            answer: "ORS containing amino acids instead of glucose, or all of these modifications"
        },
        {
            question: "How is it treated? (Referring to moderate dehydration)",
            options: ["With oral rehydration solution (ORS) by mouth", "Immediately by intravenous drip in all cases", "With antiemetics only", "With surgery"],
            answer: "With oral rehydration solution (ORS) by mouth"
        },
        {
            question: "Where is moderate dehydration treated first?",
            options: ["At home", "In a health facility / treatment center", "In the street", "Without fluids"],
            answer: "In a health facility / treatment center"
        },
        {
            question: "How much fluid is given in moderate dehydration?",
            options: ["50 mL/kg", "75 mL/kg over 4–6 hours", "100 mL/kg over 3–4 hours", "200 mL/kg over 24 hours"],
            answer: "75 mL/kg over 4–6 hours"
        },
        {
            question: "Why don't we give the full amount rapidly at once in moderate dehydration?",
            options: ["Because giving it too fast can trigger vomiting, especially in a thirsty child", "Because the kidney cannot excrete water", "Because ORS is toxic when drunk quickly", "Because it causes hyperkalemia immediately"],
            answer: "Because giving it too fast can trigger vomiting, especially in a thirsty child"
        },
        {
            question: "How do we treat severe dehydration?",
            options: ["At home with ORS", "In the hospital with intravenous (IV) fluids rapidly (100 mL/kg, e.g., 30 mL/kg then 70 mL/kg)", "With oral antibiotics only", "With starch solution by mouth"],
            answer: "In the hospital with intravenous (IV) fluids rapidly (100 mL/kg, e.g., 30 mL/kg then 70 mL/kg)"
        },
        {
            question: "Oral or intravenous in moderate dehydration?",
            options: ["Oral (ORS)", "Intravenous (IV)", "Intramuscular", "Intraosseous"],
            answer: "Oral (ORS)"
        },
        {
            question: "Do you treat using a serum or blood bag/transfusion?",
            options: ["No, dehydration is treated with crystalloid/rehydration fluids, not blood transfusion", "Yes, every dehydrated child needs a blood transfusion", "Yes, plasma is the first-line treatment for dehydration", "Yes, whole blood is given for mild dehydration"],
            answer: "No, dehydration is treated with crystalloid/rehydration fluids, not blood transfusion"
        },
        {
            question: "Is a child with ordinary gastroenteritis treated at home with intravenous fluids?",
            options: ["No, IV fluids are given in a hospital/clinical setting, not casually at home", "Yes, IV fluids are routinely given at home", "Yes, parents insert IV lines at home", "Only if the child is sleeping"],
            answer: "No, IV fluids are given in a hospital/clinical setting, not casually at home"
        },
        {
            question: "How do we treat a child with no dehydration (Plan A)?",
            options: ["Give extra fluids as much as the child will take, continue feeding, and advise when to return (danger signs)", "Give 100 mL/kg IV immediately", "Stop all food and milk for 24 hours", "Give antibiotics for 7 days"],
            answer: "Give extra fluids as much as the child will take, continue feeding, and advise when to return (danger signs)"
        },
        {
            question: "How much ORS do we give after each loose stool in Plan A?",
            options: ["Up to 50–100 mL (about half a small cup) for younger children and 100–200 mL for older children", "1 liter after every stool", "None at all", "500 mL after every stool"],
            answer: "Up to 50–100 mL (about half a small cup) for younger children and 100–200 mL for older children"
        },
        {
            question: "Are there specific investigations needed in every case of diarrhea?",
            options: ["No, routine laboratory tests are not needed in uncomplicated cases, though stool exam/culture, electrolytes, or blood tests may be ordered when indicated", "Yes, a full CT scan and blood culture are mandatory in every mild case", "Yes, a bone marrow biopsy is always required", "No tests ever exist for diarrhea"],
            answer: "No, routine laboratory tests are not needed in uncomplicated cases, though stool exam/culture, electrolytes, or blood tests may be ordered when indicated"
        },
        {
            question: "If there is a lot of pus/blood in the stool, what test might be ordered?",
            options: ["Stool culture / stool microscopy", "Chest X-ray", "Echocardiogram", "Electrocardiogram (ECG)"],
            answer: "Stool culture / stool microscopy"
        },
        {
            question: "Are the complications of diarrhea limited to the gastrointestinal tract, or can they involve other systems?",
            options: ["They can involve multiple systems beyond the GI tract (such as cardiovascular/shock, metabolic/acid-base and electrolytes, renal, neurological, and systemic infections)", "They only ever affect the stomach", "They never affect circulation or kidneys", "They only affect the skin"],
            answer: "They can involve multiple systems beyond the GI tract (such as cardiovascular/shock, metabolic/acid-base and electrolytes, renal, neurological, and systemic infections)"
        },
        {
            question: "Which type of shock occurs in dehydration?",
            options: ["Hypovolemic shock", "Cardiogenic shock as primary cause", "Anaphylactic shock", "Neurogenic shock"],
            answer: "Hypovolemic shock"
        },
        {
            question: "What are the clinical signs of shock in a child?",
            options: ["Tachycardia, weak/thready pulses, cool/mottled extremities, delayed capillary refill, altered consciousness/lethargy, tachypnea, and poor urine output/oliguria", "Bradycardia and bounding pulses", "Warm flushed skin and hyperactivity", "Weight gain and edema"],
            answer: "Tachycardia, weak/thready pulses, cool/mottled extremities, delayed capillary refill, altered consciousness/lethargy, tachypnea, and poor urine output/oliguria"
        },
        {
            question: "What happens in the gastrointestinal tract as a complication of diarrhea?",
            options: ["Paralytic ileus, intussusception, rectal prolapse, malabsorption/secondary lactose intolerance, or worsening malnutrition", "Appendicitis always", "Gallstones immediately", "Esophageal varices"],
            answer: "Paralytic ileus, intussusception, rectal prolapse, malabsorption/secondary lactose intolerance, or worsening malnutrition"
        },
        {
            question: "Can diarrhea lead to disseminated intravascular coagulation (DIC)?",
            options: ["Yes, in severe sepsis or shock, consumption coagulopathy / DIC can occur with both thrombosis and bleeding tendencies", "No, DIC never occurs in pediatric infections", "Only in healthy adults", "Only after drinking water"],
            answer: "Yes, in severe sepsis or shock, consumption coagulopathy / DIC can occur with both thrombosis and bleeding tendencies"
        },
        {
            question: "In hypoxia, is the cause cardiac or pulmonary?",
            options: ["It can be pulmonary (respiratory) or cardiac (circulatory), and response to 100% oxygen helps differentiate pulmonary hypoxia from cardiac/shunt/low-output causes", "It is always cardiac", "It is always pulmonary", "Neither heart nor lungs are involved in hypoxia"],
            answer: "It can be pulmonary (respiratory) or cardiac (circulatory), and response to 100% oxygen helps differentiate pulmonary hypoxia from cardiac/shunt/low-output causes"
        },
        {
            question: "Does hepatitis need a definition?",
            options: ["Yes, it needs a clear medical definition", "No, its meaning is self-explanatory from the term itself", "Only in chronic cases", "Unclear"],
            answer: "No, its meaning is self-explanatory from the term itself"
        },
        {
            question: "What does autoimmune mean?",
            options: ["The immune system attacks the body's own cells/tissues", "An infection transmitted from animals", "A genetic enzyme deficiency", "Unclear"],
            answer: "The immune system attacks the body's own cells/tissues"
        },
        {
            question: "Is a drug or substance excreted via the liver or the kidneys?",
            options: ["Excreted via the liver", "Excreted via the kidneys", "Excreted via both equally in all cases", "Unclear"],
            answer: "Excreted via the liver"
        },
        {
            question: "What is tropical medicine?",
            options: ["The branch of medicine dealing with diseases prevalent in tropical/endemic regions", "The study of surgical instruments", "The study of autoimmune disorders only", "Unclear"],
            answer: "The branch of medicine dealing with diseases prevalent in tropical/endemic regions"
        },
        {
            question: "Does this virus affect only the liver?",
            options: ["Yes, only to the liver", "No, it can affect the liver as part of multiple organs/systems in the body", "It goes only to the spleen", "Unclear"],
            answer: "No, it can affect the liver as part of multiple organs/systems in the body"
        },
        {
            question: "What gland does mumps affect more than the liver?",
            options: ["Salivary gland", "Thyroid gland", "Adrenal gland", "Unclear"],
            answer: "Salivary gland"
        },
        {
            question: "What is the difference between hepatotropic and non-hepatotropic causes affecting the liver?",
            options: ["Hepatotropic specifically targets the liver, whereas non-hepatotropic affects the liver along with other organs or as part of a systemic process", "They are identical in organ specificity", "Non-hepatotropic only affects the kidneys", "Unclear"],
            answer: "Hepatotropic specifically targets the liver, whereas non-hepatotropic affects the liver along with other organs or as part of a systemic process"
        },
        {
            question: "How is hepatitis A transmitted?",
            options: ["Fecal-oral route (food and drink)", "Blood transfusion only", "Airborne droplets", "Unclear"],
            answer: "Fecal-oral route (food and drink)"
        },
        {
            question: "When does transmission or infection occur?",
            options: ["From the last days before the appearance of symptoms until about two weeks after symptoms appear", "Only after complete recovery", "Only during the first hour of exposure", "Unclear"],
            answer: "From the last days before the appearance of symptoms until about two weeks after symptoms appear"
        },
        {
            question: "Which is better for preventing infection: good hygiene or just trying to avoid the sick person?",
            options: ["Good hygiene", "Just trying to avoid the sick person", "Neither has an effect", "Unclear"],
            answer: "Good hygiene"
        },
        {
            question: "Which antibody is used to diagnose acute hepatitis infection: IgM or IgG?",
            options: ["IgM", "IgG", "Both are always positive in acute infection", "Unclear"],
            answer: "IgM"
        },
        {
            question: "Which antibody diagnoses active or current hepatitis?",
            options: ["IgM", "IgG", "IgA", "Unclear"],
            answer: "IgM"
        },
        {
            question: "Is chronic hepatitis A common or uncommon?",
            options: ["Not common", "Common", "Occurs in all cases", "Unclear"],
            answer: "Not common"
        },
        {
            question: "How long is the incubation period of hepatitis A?",
            options: ["Around one month", "Three to six months", "Two to three days", "Unclear"],
            answer: "Around one month"
        },
        {
            question: "How do symptoms of hepatitis A start to appear?",
            options: ["Non-specific pre-icteric symptoms followed by icteric symptoms (jaundice, dark urine, abdominal discomfort)", "Sudden coma without any preceding symptoms", "Skin rash only", "Unclear"],
            answer: "Non-specific pre-icteric symptoms followed by icteric symptoms (jaundice, dark urine, abdominal discomfort)"
        },
        {
            question: "What are the complications of hepatitis A?",
            options: ["Fulminant hepatic failure, aplastic anemia, relapsing hepatitis, and chronic hepatitis (rare)", "Appendicitis and kidney stones", "Cataracts and hearing loss", "Unclear"],
            answer: "Fulminant hepatic failure, aplastic anemia, relapsing hepatitis, and chronic hepatitis (rare)"
        },
        {
            question: "Does hepatitis A have a specific antiviral treatment?",
            options: ["No, management is mainly supportive (rest and appropriate diet)", "Yes, a specific curative drug exists for everyone", "Surgical removal of the liver is required", "Unclear"],
            answer: "No, management is mainly supportive (rest and appropriate diet)"
        },
        {
            question: "Is fecal-oral transmission one of the modes of spread of hepatitis A?",
            options: ["Yes", "No", "Unclear"],
            answer: "Yes"
        },
        {
            question: "What is the role or use of serology?",
            options: ["To detect specific antibodies/antigens to aid in diagnosis and evaluation of infection", "To measure bone length", "To replace clinical examination completely", "Unclear"],
            answer: "To detect specific antibodies/antigens to aid in diagnosis and evaluation of infection"
        },
        {
            question: "What is the genetic material of hepatitis A?",
            options: ["RNA", "DNA", "Both DNA and RNA", "Unclear"],
            answer: "RNA"
        },
        {
            question: "Why doesn't hepatitis D occur on its own?",
            options: ["Because it is an incomplete virus that requires hepatitis B virus to replicate/infect", "Because it only lives in water", "Because it is a bacterium", "Unclear"],
            answer: "Because it is an incomplete virus that requires hepatitis B virus to replicate/infect"
        },
        {
            question: "Is there a proven relationship between treated hepatitis C and hepatocellular carcinoma?",
            options: ["A potential association/concern is discussed, though not definitively established as a simple rule", "Definitely no relationship under any circumstances", "Definitely 100% in every single patient", "Unclear"],
            answer: "A potential association/concern is discussed, though not definitively established as a simple rule"
        },
        {
            question: "What does a predominance of lymphocytes indicate regarding the etiology of the infection?",
            options: ["Viral or tuberculosis (TB) etiology", "Bacterial etiology", "Fungal etiology", "Parasitic etiology"],
            answer: "Viral or tuberculosis (TB) etiology"
        },
        {
            question: "What does a predominance of neutrophils (pus cells) indicate regarding the etiology of the infection?",
            options: ["Bacterial etiology", "Viral etiology", "Allergic etiology", "Autoimmune etiology"],
            answer: "Bacterial etiology"
        },
        {
            question: "When do gastrointestinal infections (gastroenteritis) typically occur more frequently?",
            options: ["In summer", "In winter", "In spring", "In autumn"],
            answer: "In summer"
        },
        {
            question: "What is the most common causative virus of winter diarrhea (gastroenteritis in autumn and winter)?",
            options: ["Rotavirus", "Adenovirus", "Norovirus", "Astrovirus"],
            answer: "Rotavirus"
        },
        {
            question: "Which virus is the most common cause of acute bronchiolitis in infants?",
            options: ["Respiratory syncytial virus (RSV)", "Rhinovirus", "Influenza virus", "Parainfluenza virus"],
            answer: "Respiratory syncytial virus (RSV)"
        },
        {
            question: "What are the typical manifestations of a common cold?",
            options: ["Watery eyes (lacrimation), nasal discharge (coryza/rhinorrhea), and cough with sputum", "High fever, severe chest pain, and hemoptysis", "Joint pain, skin rash, and jaundice", "Dysphagia, neck stiffness, and photophobia"],
            answer: "Watery eyes (lacrimation), nasal discharge (coryza/rhinorrhea), and cough with sputum"
        },
        {
            question: "What does \"grunting\" mean in a respiratory-distressed infant?",
            options: ["Active expiratory effort against a partially closed glottis", "Inspiratory stridor due to upper airway obstruction", "High-pitched wheezing during inspiration", "Dry hacking cough at night"],
            answer: "Active expiratory effort against a partially closed glottis"
        },
        {
            question: "Why does a respiratory-distressed infant grunt?",
            options: ["To keep alveoli open and improve gas exchange", "To clear secretions from the stomach", "To lower body temperature", "To reduce heart rate"],
            answer: "To keep alveoli open and improve gas exchange"
        },
        {
            question: "When cyanosis is present in a patient, what can help determine whether the cause is cardiac or respiratory?",
            options: ["Hyperoxia test (administering 100% oxygen)", "Complete blood count (CBC)", "Serum electrolytes", "Liver function tests"],
            answer: "Hyperoxia test (administering 100% oxygen)"
        },
        {
            question: "When administering 100% oxygen in the hyperoxia test, which type of cyanosis improves?",
            options: ["Respiratory cyanosis", "Cardiac cyanosis", "Peripheral cyanosis due to cold exposure", "Methemoglobinemia"],
            answer: "Respiratory cyanosis"
        },
        {
            question: "When administering 100% oxygen in the hyperoxia test, which type of cyanosis does not improve?",
            options: ["Cardiac cyanosis", "Respiratory cyanosis", "Hypoxic cyanosis from mild bronchospasm", "Cyanosis from altitude sickness"],
            answer: "Cardiac cyanosis"
        },
        {
            question: "Between acute bronchiolitis and bronchial asthma, which responds to bronchodilators?",
            options: ["Bronchial asthma", "Acute bronchiolitis", "Both equally", "Neither"],
            answer: "Bronchial asthma"
        },
        {
            question: "Which condition is typically associated with a family history of atopy or allergy?",
            options: ["Bronchial asthma", "Acute bronchiolitis", "Foreign body aspiration", "Tracheomalacia"],
            answer: "Bronchial asthma"
        },
        {
            question: "Which condition is more likely to have clear precipitating factors (triggers) and recurrent episodes?",
            options: ["Bronchial asthma", "Acute bronchiolitis", "Congenital lobar emphysema", "Neonatal respiratory distress syndrome"],
            answer: "Bronchial asthma"
        },
        {
            question: "Which condition responds well to bronchodilators?",
            options: ["Bronchial asthma", "Acute bronchiolitis", "Vascular ring compression", "Gastroesophageal reflux disease (GERD)"],
            answer: "Bronchial asthma"
        },
        {
            question: "Which condition occurs in a younger age group (typically infants, especially 2 to 10 months, up to 2 years)?",
            options: ["Acute bronchiolitis", "Bronchial asthma", "COPD", "Silicosis"],
            answer: "Acute bronchiolitis"
        },
        {
            question: "Which condition has identifiable precipitating factors/triggers?",
            options: ["Bronchial asthma", "Acute bronchiolitis", "Simple viral coryza", "Otitis media"],
            answer: "Bronchial asthma"
        },
        {
            question: "Which condition presents with recurrent attacks rather than typically a single acute illness?",
            options: ["Bronchial asthma", "Acute bronchiolitis", "Acute bacterial tonsillitis", "Measles"],
            answer: "Bronchial asthma"
        },
        {
            question: "When should a patient with respiratory distress or bronchiolitis be managed as an inpatient (hospitalized) rather than as an outpatient?",
            options: ["When moderate-to-severe distress or higher grades (e.g., grunting, cyanosis, marked retractions, poor feeding) are present", "When the child has only mild rhinorrhea and is feeding normally", "When the child is afebrile and playful at home", "Whenever a mild cough is present without distress"],
            answer: "When moderate-to-severe distress or higher grades (e.g., grunting, cyanosis, marked retractions, poor feeding) are present"
        },
        {
            question: "What is the main treatment for winter diarrhea (viral gastroenteritis)?",
            options: ["Rehydration therapy (oral or intravenous fluids/nutrition) rather than antibiotics or routine antiprotozoals", "Broad-spectrum antibiotics", "Antiparasitic drugs such as metronidazole or nitazoxanide", "Corticosteroids"],
            answer: "Rehydration therapy (oral or intravenous fluids/nutrition) rather than antibiotics or routine antiprotozoals"
        },
        {
            question: "Between acute bronchiolitis and bronchial asthma, which occurs at a younger age?",
            options: ["Acute bronchiolitis", "Bronchial asthma", "Both occur equally in late adolescence", "Neither occurs in children"],
            answer: "Acute bronchiolitis"
        },
        {
            question: "Between acute bronchiolitis and bronchial asthma, which is associated with a family history of allergy/atopy?",
            options: ["Bronchial asthma", "Acute bronchiolitis", "Both equally without difference", "Neither"],
            answer: "Bronchial asthma"
        },
        {
            question: "Between acute bronchiolitis and bronchial asthma, which has clear precipitating triggers?",
            options: ["Bronchial asthma", "Acute bronchiolitis", "Both equally", "Neither"],
            answer: "Bronchial asthma"
        },
        {
            question: "What is the mainstay (core) treatment of acute bronchiolitis?",
            options: ["Routine systemic antibiotics and oral corticosteroids", "Humidified oxygen and hydration", "Immediate bronchoscopy and surgical drainage", "Antiviral therapy for all infants"],
            answer: "Humidified oxygen and hydration"
        },
        {
            question: "What is the most common (most famous) microbe causing diarrhea, especially winter/viral diarrhea?",
            options: ["Rotavirus", "Vibrio cholerae", "Entamoeba histolytica", "Giardia lamblia"],
            answer: "Rotavirus"
        },
        {
            question: "What is the most common causative organism of acute bronchiolitis?",
            options: ["Rhinovirus", "Influenza virus", "Respiratory syncytial virus (RSV)", "Adenovirus"],
            answer: "Respiratory syncytial virus (RSV)"
        },
        {
            question: "What does \"grunting\" mean in a patient with respiratory distress?",
            options: ["Rapid shallow breathing caused by fever alone", "Active expiratory effort against a partially closed glottis", "Complete cessation of breathing for more than 20 seconds", "High-pitched whistling sound heard mainly during inspiration"],
            answer: "Active expiratory effort against a partially closed glottis"
        },
        {
            question: "How is acute bronchiolitis best diagnosed?",
            options: ["By complete blood count (CBC) and laboratory tests", "By chest X-ray", "By bronchoscopy / endoscopy", "Clinically (clinical diagnosis)"],
            answer: "Clinically (clinical diagnosis)"
        },
        {
            question: "Which condition typically occurs in early infancy (first two years, peak 2–10 months) rather than older children, and shows poor response to bronchodilators?",
            options: ["Bronchial asthma", "Acute bronchiolitis", "Allergic rhinitis", "Seasonal allergic conjunctivitis"],
            answer: "Acute bronchiolitis"
        },
        {
            question: "Which condition is characterized by a strong family history of allergy, triggers like dust or smoke, recurrent episodes, and good response to bronchodilators?",
            options: ["Acute bronchiolitis", "Bronchial asthma", "Rotavirus gastroenteritis", "Neonatal hypothermia burn"],
            answer: "Bronchial asthma"
        },
        {
            question: "Which virus is associated with winter diarrhea in infants and has no specific antiviral cure, relying mainly on rehydration?",
            options: ["Rotavirus", "Hepatitis C virus", "Herpes simplex virus", "Rabies virus"],
            answer: "Rotavirus"
        },
        {
            question: "Why is calcium considered the best drug in a mismatched blood transfusion reaction?",
            options: ["It counteracts hypocalcemia/citrate toxicity and supports cardiac contractility", "It kills bacteria in stored blood", "It dilates cerebral arteries", "It dissolves blood clots"],
            answer: "It counteracts hypocalcemia/citrate toxicity and supports cardiac contractility"
        },
        {
            question: "Why is atropine considered the best drug for a vasovagal attack?",
            options: ["It blocks vagal (parasympathetic) bradycardia/asystole", "It acts as a broad-spectrum antibiotic", "It increases serum potassium", "It constricts bronchioles"],
            answer: "It blocks vagal (parasympathetic) bradycardia/asystole"
        },
        {
            question: "What are the general symptoms and chest symptoms of respiratory infection/pneumonia?",
            options: ["General symptoms like fever and malaise, and chest symptoms like cough and dyspnea", "Only joint pain and skin rash", "Only hearing loss and tinnitus", "Only hair loss and weight gain"],
            answer: "General symptoms like fever and malaise, and chest symptoms like cough and dyspnea"
        },
        {
            question: "Which microbe characteristically tends to go toward the lung apices?",
            options: ["Mycobacterium tuberculosis (tuberculosis)", "Rhinovirus", "Streptococcus pyogenes", "Giardia lamblia"],
            answer: "Mycobacterium tuberculosis (tuberculosis)"
        },
        {
            question: "Where is apical pneumonia referred to clinically?",
            options: ["The neck / meninges (meningism / neck stiffness)", "The right big toe", "The scalp", "The heel"],
            answer: "The neck / meninges (meningism / neck stiffness)"
        },
        {
            question: "Where is basal (lower lobe) pneumonia referred to clinically?",
            options: ["The abdomen", "The forehead", "The ear canal", "The palm of the hand"],
            answer: "The abdomen"
        },
        {
            question: "In \"smoke\" mentioned on the asthma slides, does the young child smoke cigarettes?",
            options: ["No, it refers to passive/second-hand smoke exposure (or environmental smoke)", "Yes, children actively smoke packs daily", "No, it refers to drinking hot tea", "Yes, it is a mandatory treatment for asthma"],
            answer: "No, it refers to passive/second-hand smoke exposure (or environmental smoke)"
        },
        {
            question: "What type of pneumonia does not improve despite giving injections/antibiotics?",
            options: ["Pneumonia caused by an inappropriate/resistant organism or underlying condition such as tuberculosis or immunodeficiency", "Mild viral rhinitis", "Simple muscle strain", "Seasonal hay fever"],
            answer: "Pneumonia caused by an inappropriate/resistant organism or underlying condition such as tuberculosis or immunodeficiency"
        },
        {
            question: "Are the alveoli normally empty or full?",
            options: ["Empty of exudate/fluid (containing air)", "Full of pus and fibrin", "Full of clotted blood", "Solidified with scar tissue"],
            answer: "Empty of exudate/fluid (containing air)"
        },
        {
            question: "What does erythropoiesis mean?",
            options: ["The process of red blood cell production", "The breakdown of hemoglobin into bilirubin", "The destruction of white blood cells in the spleen", "The clotting of blood by platelets"],
            answer: "The process of red blood cell production"
        },
        {
            question: "What does embryo mean?",
            options: ["The developing organism in its early stages (in English/Latin, specifically the first 12 weeks of gestation, whereas in Arabic it is often used broadly like fetus)", "A fully grown adult human", "A mature red blood cell", "A type of white blood cell"],
            answer: "The developing organism in its early stages (in English/Latin, specifically the first 12 weeks of gestation, whereas in Arabic it is often used broadly like fetus)"
        },
        {
            question: "At what age does the switch occur from fetal/embryonic hemoglobin to adult hemoglobin?",
            options: ["Around 6 months of age", "At birth (0 days)", "At 5 years of age", "At puberty"],
            answer: "Around 6 months of age"
        },
        {
            question: "When do symptoms of chronic hemolytic anemia (such as thalassemia) typically appear?",
            options: ["After 6 months of age", "Immediately at birth", "Only after 18 years of age", "Never before menopause"],
            answer: "After 6 months of age"
        },
        {
            question: "Does a mature red blood cell have a nucleus?",
            options: ["No, a mature red blood cell does not have a nucleus", "Yes, it has a large central nucleus", "Yes, it has two nuclei", "Only during fetal life"],
            answer: "No, a mature red blood cell does not have a nucleus"
        },
        {
            question: "What does hemolytic anemia mean?",
            options: ["Anemia caused by increased destruction (breakdown) of red blood cells / shortened red blood cell lifespan", "Anemia caused solely by lack of vitamin C", "High hemoglobin levels in the blood", "Low platelet count due to dengue fever"],
            answer: "Anemia caused by increased destruction (breakdown) of red blood cells / shortened red blood cell lifespan"
        },
        {
            question: "Do red blood cells break down after their normal lifespan?",
            options: ["Yes, they break down after their normal lifespan of about 90 to 120 days", "No, they never break down", "They break down every 5 minutes", "Only in athletes"],
            answer: "Yes, they break down after their normal lifespan of about 90 to 120 days"
        },
        {
            question: "Are the red blood cells a person is born with the same ones they have for life?",
            options: ["No, red blood cells have a finite lifespan and are continuously replaced", "Yes, the exact same red blood cells stay for life", "Yes, until age 40", "Only in women"],
            answer: "No, red blood cells have a finite lifespan and are continuously replaced"
        },
        {
            question: "What is the lifespan of red blood cells?",
            options: ["About 90 to 120 days (around 3 to 4 months)", "About 1 to 2 days", "About 5 to 10 years", "About 24 hours"],
            answer: "About 90 to 120 days (around 3 to 4 months)"
        },
        {
            question: "Why is the hemoglobin level high in newborns?",
            options: ["Because in utero the fetus relies on red blood cells carrying oxygen across the placenta from maternal blood, resulting in a high red cell mass at birth", "Because newborns drink large amounts of iron syrup in the womb", "Because newborns do not have a liver", "Because of high dietary meat intake in utero"],
            answer: "Because in utero the fetus relies on red blood cells carrying oxygen across the placenta from maternal blood, resulting in a high red cell mass at birth"
        },
        {
            question: "When the baby is born and takes the first breath, does the baby still need all those extra fetal red blood cells?",
            options: ["No, once breathing starts on its own, the excess fetal red blood cells are no longer needed and break down", "Yes, it needs twice as many immediately", "Yes, for the first 10 years", "Only if born in winter"],
            answer: "No, once breathing starts on its own, the excess fetal red blood cells are no longer needed and break down"
        },
        {
            question: "What are the two most famous green vegetables rich in folic acid (among leafy greens)?",
            options: ["Spinach and cabbage/broccoli-like greens (specifically mentioned in the lecture: spinach and cabbage/cauliflower-type greens)", "Potatoes and white rice", "Apples and bananas", "Sugar and salt"],
            answer: "Spinach and cabbage/broccoli-like greens (specifically mentioned in the lecture: spinach and cabbage/cauliflower-type greens)"
        },
        {
            question: "Can iron deficiency anemia be caused by something other than decreased production/low iron intake?",
            options: ["Yes, such as chronic blood loss (e.g., heavy menstruation, bleeding hemorrhoids/piles) or increased demand", "No, it is only caused by low dietary iron", "Only by high blood sugar", "Only by vitamin A excess"],
            answer: "Yes, such as chronic blood loss (e.g., heavy menstruation, bleeding hemorrhoids/piles) or increased demand"
        },
        {
            question: "What are the dietary sources of iron?",
            options: ["Animal sources like red meat and liver (with high bioavailability), as well as plant sources like legumes/beans, raisins, apples, and black molasses (though plant iron has lower bioavailability due to inhibitors like fiber)", "Pure distilled water", "Refined white sugar only", "Vitamin D capsules only"],
            answer: "Animal sources like red meat and liver (with high bioavailability), as well as plant sources like legumes/beans, raisins, apples, and black molasses (though plant iron has lower bioavailability due to inhibitors like fiber)"
        },
        {
            question: "Is iron absorption higher from meat or from bread and beans (fava beans)?",
            options: ["Higher from meat (heme iron has higher bioavailability than non-heme plant iron inhibited by fiber/phytates)", "Higher from beans and bread", "Equal in both", "Zero in meat"],
            answer: "Higher from meat (heme iron has higher bioavailability than non-heme plant iron inhibited by fiber/phytates)"
        },
        {
            question: "What is the most common cause of microcytic hypochromic anemia?",
            options: ["Iron deficiency anemia (and also thalassemia among chronic hemolytic anemias)", "Vitamin B12 deficiency alone", "Excess water intake", "High platelet count"],
            answer: "Iron deficiency anemia (and also thalassemia among chronic hemolytic anemias)"
        },
        {
            question: "What are the two most famous causes of megaloblastic (macrocytic) anemia?",
            options: ["Folic acid deficiency and vitamin B12 deficiency", "Iron excess and calcium deficiency", "Vitamin C excess and zinc deficiency", "High cholesterol and low sodium"],
            answer: "Folic acid deficiency and vitamin B12 deficiency"
        },
        {
            question: "What is the very first thing that improves when treating iron deficiency anemia with iron?",
            options: ["Neurological/mental functions such as concentration/focus, memory, mood/irritability, and appetite (before hemoglobin/red blood cell count visibly rises)", "Hair color turns white", "Height increases by 10 cm overnight", "Blood type changes"],
            answer: "Neurological/mental functions such as concentration/focus, memory, mood/irritability, and appetite (before hemoglobin/red blood cell count visibly rises)"
        },
        {
            question: "Why does concentration, memory, mood, and appetite improve first with iron therapy?",
            options: ["Because iron is essential not only for hemoglobin/oxygen transport but also for brain neurotransmission and enzymes (such as monoamine oxidase), and the brain is prioritized early", "Because iron turns directly into glucose", "Because iron stops the heart from beating", "Because iron dissolves fat in the stomach"],
            answer: "Because iron is essential not only for hemoglobin/oxygen transport but also for brain neurotransmission and enzymes (such as monoamine oxidase), and the brain is prioritized early"
        },
        {
            question: "In a child with iron deficiency anemia, what is the correct answer to the classic exam question: What is the first thing that improves after starting iron?",
            options: ["Concentration/focus, memory, mood, or appetite", "Reticulocyte count only", "Erythroid hyperplasia in the bone marrow", "Skin color turning blue"],
            answer: "Concentration/focus, memory, mood, or appetite"
        },
        {
            question: "Does the inheritance pattern of G6PD deficiency (favism) affect males or females more commonly?",
            options: ["Males (it is X-linked recessive, so a single affected X chromosome in a male causes disease, whereas females usually need two affected X chromosomes to manifest full disease and are often carriers)", "Females only", "Both equally at 50/50 in all cases", "Neither males nor females"],
            answer: "Males (it is X-linked recessive, so a single affected X chromosome in a male causes disease, whereas females usually need two affected X chromosomes to manifest full disease and are often carriers)"
        },
        {
            question: "Why is packed red blood cells preferred over whole blood in severe anemia?",
            options: ["Because packed RBCs deliver concentrated red cells/hemoglobin with less fluid volume, reducing the risk of volume overload and heart failure", "Because whole blood has no red blood cells", "Because packed RBCs contain more water than whole blood", "Because whole blood cannot be stored"],
            answer: "Because packed RBCs deliver concentrated red cells/hemoglobin with less fluid volume, reducing the risk of volume overload and heart failure"
        },
        {
            question: "Under gravity, which settles at the bottom and which stays on top in blood/sedimented blood?",
            options: ["Red blood cells (heavier/denser) settle at the bottom and plasma/fluid stays on top", "Plasma settles at the bottom and red blood cells float on top", "Both float equally at the top", "Both sink to the bottom while air stays in the middle"],
            answer: "Red blood cells (heavier/denser) settle at the bottom and plasma/fluid stays on top"
        },
        {
            question: "In hemolytic anemia, is the bilirubin predominantly direct (conjugated) or indirect (unconjugated)?",
            options: ["Indirect (unconjugated) bilirubin", "Direct (conjugated) bilirubin", "Neither direct nor indirect", "Equal amounts of both with zero unconjugated bilirubin"],
            answer: "Indirect (unconjugated) bilirubin"
        },
        {
            question: "What is the type of anemia in iron deficiency anemia?",
            options: ["Microcytic hypochromic anemia", "Macrocytic hyperchromic anemia", "Megaloblastic anemia", "Aplastic anemia"],
            answer: "Microcytic hypochromic anemia"
        },
        {
            question: "What is the type of anemia in folic acid and vitamin B12 deficiency?",
            options: ["Megaloblastic (macrocytic) anemia", "Microcytic hypochromic anemia", "Sickle cell anemia only", "Iron deficiency anemia"],
            answer: "Megaloblastic (macrocytic) anemia"
        },
        {
            question: "Most chronic hemolytic anemias are normocytic normochromic—what is the notable exception mentioned in the lecture (especially common in Egypt)?",
            options: ["Thalassemia (which is microcytic hypochromic)", "Iron deficiency anemia", "Pernicious anemia", "Folate deficiency anemia"],
            answer: "Thalassemia (which is microcytic hypochromic)"
        },
        {
            question: "Where do reticulocytes increase markedly?",
            options: ["In hemolytic anemia / acute blood loss with active bone marrow response (increased erythropoiesis)", "In complete bone marrow aplasia", "In healthy sleep", "In normal hair growth"],
            answer: "In hemolytic anemia / acute blood loss with active bone marrow response (increased erythropoiesis)"
        },
        {
            question: "Can G6PD deficiency be transmitted from father to son (male-to-male transmission)?",
            options: ["No, because a father passes a Y chromosome (not an X chromosome) to his son", "Yes, always to every son", "Yes, in 50% of sons", "Only if the father has two X chromosomes"],
            answer: "No, because a father passes a Y chromosome (not an X chromosome) to his son"
        },
        {
            question: "Can a female be affected by an X-linked recessive condition (like G6PD deficiency), and how?",
            options: ["Yes, rarely/exceptionally, such as in Turner syndrome (XO), homozygosity (both X chromosomes carrying the affected gene), or skewed X-inactivation (lyonization)", "No, females can never have the gene or condition under any circumstance", "Only if she has a Y chromosome", "Only after age 80"],
            answer: "Yes, rarely/exceptionally, such as in Turner syndrome (XO), homozygosity (both X chromosomes carrying the affected gene), or skewed X-inactivation (lyonization)"
        },
        {
            question: "What are girls called when they carry the gene for G6PD deficiency?",
            options: ["Carriers", "Affected patients", "Normal non-carriers", "Homozygous mutants"],
            answer: "Carriers"
        },
        {
            question: "If a girl has one X chromosome carrying the mutated gene and another normal X chromosome, is she healthy or affected?",
            options: ["Healthy (carrier)", "Severely affected with acute hemolytic anemia", "Always symptomatic from birth", "Lacking X chromosomes"],
            answer: "Healthy (carrier)"
        },
        {
            question: "What do we call a person who is clinically healthy in between healthy and diseased, carrying a mutated gene to pass on to future generations?",
            options: ["Carrier", "Diseased", "Healthy", "Homozygous patient"],
            answer: "Carrier"
        },
        {
            question: "What should be avoided in acute hemolytic anemia related to G6PD deficiency?",
            options: ["Yes, avoiding triggers such as fava beans, sulfa drugs, certain antibiotics (except paracetamol), synthetic vitamin K, and INH is essential", "No, all of those medications and foods are completely safe", "Only fava beans need to be avoided", "Only vitamin K needs to be avoided"],
            answer: "Yes, avoiding triggers such as fava beans, sulfa drugs, certain antibiotics (except paracetamol), synthetic vitamin K, and INH is essential"
        },
        {
            question: "In a newborn, are red blood cells and hemoglobin high or low?",
            options: ["High", "Low", "Absent", "Lower than in a 3-to-4-year-old child"],
            answer: "High"
        },
        {
            question: "In spherocytosis, what shape are the cells?",
            options: ["Spherical", "Biconcave disc", "Sickle-shaped", "Star-shaped"],
            answer: "Spherical"
        },
        {
            question: "Why are normal red blood cells not spherical?",
            options: ["Because normal red blood cells are biconcave discs", "Because normal red blood cells are cubic", "Because normal red blood cells are triangular", "Because normal red blood cells have no shape"],
            answer: "Because normal red blood cells are biconcave discs"
        },
        {
            question: "Is sickle cell disease inherited as a dominant or recessive condition?",
            options: ["Recessive (autosomal recessive)", "Dominant", "Sex-linked dominant", "Acquired viral"],
            answer: "Recessive (autosomal recessive)"
        },
        {
            question: "What is the clinical picture of thalassemia?",
            options: ["Severe anemia (pallor, jaundice, dark urine), hepatosplenomegaly, bony changes/facies (such as frontal/maxillary bossing and crew-cut appearance on skull X-ray), and growth and iron-overload complications in major or transfusion-dependent forms", "Mild seasonal rash without anemia", "Isolated hearing loss only", "Hair loss without blood changes"],
            answer: "Severe anemia (pallor, jaundice, dark urine), hepatosplenomegaly, bony changes/facies (such as frontal/maxillary bossing and crew-cut appearance on skull X-ray), and growth and iron-overload complications in major or transfusion-dependent forms"
        },
        {
            question: "What is indirect (unconjugated) bilirubin produced from?",
            options: ["Heme breakdown from destroyed red blood cells before hepatic conjugation", "Biliary obstruction of conjugated bilirubin", "Gallbladder stones alone", "Pancreatic enzyme secretion"],
            answer: "Heme breakdown from destroyed red blood cells before hepatic conjugation"
        },
        {
            question: "What is direct (conjugated) bilirubin associated with?",
            options: ["Conjugated bilirubin excreted via bile and the biliary tract (associated with hepatocellular or obstructive/cholestatic pathways)", "Red blood cell destruction in the spleen", "Bone marrow erythropoiesis", "Platelet aggregation"],
            answer: "Conjugated bilirubin excreted via bile and the biliary tract (associated with hepatocellular or obstructive/cholestatic pathways)"
        },
        {
            question: "Why do the symptoms of hemolytic anemia occur?",
            options: ["Because decreased red blood cells reduce tissue oxygenation, while increased red blood cell destruction increases breakdown products and stimulates compensatory erythropoiesis", "Because the patient drank too much water", "Because red blood cells stop moving permanently", "Because of a vitamin A overdose"],
            answer: "Because decreased red blood cells reduce tissue oxygenation, while increased red blood cell destruction increases breakdown products and stimulates compensatory erythropoiesis"
        },
        {
            question: "Why does splenomegaly occur in hemolytic anemia?",
            options: ["Due to increased work destroying abnormal or damaged red blood cells (reticuloendothelial hyperplasia/congestion) and/or extramedullary hematopoiesis", "Because the spleen turns into bone", "Because of air trapped in the abdomen", "Because of lack of sleep"],
            answer: "Due to increased work destroying abnormal or damaged red blood cells (reticuloendothelial hyperplasia/congestion) and/or extramedullary hematopoiesis"
        },
        {
            question: "Why are iron supplements generally avoided in transfusion-dependent thalassemia?",
            options: ["Because hemolysis releases iron from heme and repeated transfusions add more iron, leading to iron overload (hemosiderosis/secondary hemochromatosis) that damages the heart, liver, and endocrine organs", "Because iron turns blood green", "Because iron blocks oxygen in the stomach", "Because iron is a virus"],
            answer: "Because hemolysis releases iron from heme and repeated transfusions add more iron, leading to iron overload (hemosiderosis/secondary hemochromatosis) that damages the heart, liver, and endocrine organs"
        },
        {
            question: "When may some individuals develop antibodies that attack the joints, heart, and basal ganglia after streptococcal infection?",
            options: ["Only in people with genetic susceptibility, not in all people", "In all people infected with Group A beta-hemolytic streptococci", "Only in people living in crowded areas", "Only in adults over 40 years old"],
            answer: "Only in people with genetic susceptibility, not in all people"
        },
        {
            question: "Is tonsillectomy effective in preventing rheumatic fever?",
            options: ["No, because streptococcal infection can affect the pharyngeal mucosa and throat, not just the tonsils", "Yes, removing the tonsils completely prevents Group A streptococcal pharyngitis", "Yes, if done after the first episode of acute rheumatic fever", "Only when combined with a single dose of antibiotic"],
            answer: "No, because streptococcal infection can affect the pharyngeal mucosa and throat, not just the tonsils"
        },
        {
            question: "Which medication is used for long-term prophylaxis against recurrent rheumatic fever?",
            options: ["Long-acting penicillin (such as benzathine penicillin G)", "Tonsillectomy", "Short-course antipyretics alone", "Daily corticosteroid tablets"],
            answer: "Long-acting penicillin (such as benzathine penicillin G)"
        },
        {
            question: "Does rheumatic arthritis typically affect small joints or large joints?",
            options: ["Large joints", "Small joints", "Only the spine and sacroiliac joints", "Only the toes"],
            answer: "Large joints"
        },
        {
            question: "Is distinguishing large-joint involvement from small-joint involvement straightforward in acute rheumatic fever?",
            options: ["Yes, it is straightforward", "No, it is not straightforward"],
            answer: "Yes, it is straightforward"
        },
        {
            question: "Is joint involvement in acute rheumatic fever classified as arthritis or arthralgia?",
            options: ["Arthritis", "Arthralgia", "Osteoarthritis", "Gouty arthritis"],
            answer: "Arthritis"
        },
        {
            question: "What are the cardinal signs of inflammation in arthritis?",
            options: ["Redness, tenderness, warmth/heat, swelling, and loss of function", "Pain only without swelling or warmth", "Joint stiffness only in the morning without redness", "Bone deformity without inflammation"],
            answer: "Redness, tenderness, warmth/heat, swelling, and loss of function"
        },
        {
            question: "Does joint involvement in acute rheumatic fever represent true inflammation (arthritis) or pain alone (arthralgia)?",
            options: ["True inflammation (arthritis) with inflammatory signs, not just pain alone", "Mere pain (arthralgia) without any inflammatory signs", "Purely mechanical cartilage wear", "Nerve compression pain without inflammation"],
            answer: "True inflammation (arthritis) with inflammatory signs, not just pain alone"
        },
        {
            question: "Which characteristic feature helps distinguish rheumatic arthritis from other types of arthritis, such as rheumatoid arthritis?",
            options: ["Migratory (fleeting) nature with a dramatic response to salicylates/anti-inflammatory therapy", "Permanent joint ankylosis and symmetric small-joint deformity", "Presence of tophi around joints", "Absence of any response to anti-inflammatory drugs"],
            answer: "Migratory (fleeting) nature with a dramatic response to salicylates/anti-inflammatory therapy"
        },
        {
            question: "How many layers does the heart have?",
            options: ["Three layers (endocardium, myocardium, and pericardium)", "Two layers", "Four layers", "One layer"],
            answer: "Three layers (endocardium, myocardium, and pericardium)"
        },
        {
            question: "What does the prefix 'pan-' mean in pancarditis?",
            options: ["Involving all layers of the heart (endocardium, myocardium, and pericardium)", "Involving only the heart valves", "Involving only the right atrium", "Involving only the coronary arteries"],
            answer: "Involving all layers of the heart (endocardium, myocardium, and pericardium)"
        },
        {
            question: "What can happen if the pericardium (the sac surrounding the heart) becomes inflamed?",
            options: ["Chest pain and/or pericardial effusion", "Isolated interphalangeal joint swelling", "Increased hair growth", "Hearing loss"],
            answer: "Chest pain and/or pericardial effusion"
        },
        {
            question: "What can happen if the myocardium (heart muscle) becomes inflamed?",
            options: ["Cardiomegaly and heart failure (with dilatation and weakened contractility)", "Calcification of the femur", "Increased visual acuity", "Constipation"],
            answer: "Cardiomegaly and heart failure (with dilatation and weakened contractility)"
        },
        {
            question: "How many Jones criteria are generally required to diagnose acute rheumatic fever?",
            options: ["Two major criteria, or one major criterion plus two minor criteria (with evidence of preceding streptococcal infection)", "Five major criteria regardless of minor criteria", "One minor criterion alone", "Zero criteria if fever is absent"],
            answer: "Two major criteria, or one major criterion plus two minor criteria (with evidence of preceding streptococcal infection)"
        },
        {
            question: "How can evidence of a preceding Group A streptococcal infection be obtained when the throat culture may already be negative?",
            options: ["By measuring antistreptococcal antibodies such as ASO (antistreptolysin O) titer", "By performing a plain X-ray of the knee", "By measuring serum creatinine only", "By checking blood group"],
            answer: "By measuring antistreptococcal antibodies such as ASO (antistreptolysin O) titer"
        },
        {
            question: "Which medication is classically used to treat rheumatic arthritis?",
            options: ["Salicylates (aspirin)", "Insulin", "Levothyroxine", "Digoxin"],
            answer: "Salicylates (aspirin)"
        },
        {
            question: "Which anti-inflammatory medication may be used when carditis is present, especially in severe carditis or heart failure?",
            options: ["Systemic corticosteroids (such as prednisolone)", "Antacids", "Vitamin B12 alone", "Laxatives"],
            answer: "Systemic corticosteroids (such as prednisolone)"
        },
        {
            question: "Should tonsillectomy be performed for secondary prophylaxis against rheumatic fever?",
            options: ["No, long-acting antibiotic prophylaxis (such as benzathine penicillin G) is used, not tonsillectomy", "Yes, tonsillectomy is the primary prophylaxis", "Yes, tonsillectomy replaces all antibiotics", "Only in patients with heart failure"],
            answer: "No, long-acting antibiotic prophylaxis (such as benzathine penicillin G) is used, not tonsillectomy"
        },
        {
            question: "What does heart failure mean?",
            options: ["Inability of the heart to pump sufficient blood to meet the body's metabolic demands", "Complete stoppage of breathing", "Excess production of red blood cells in the bone marrow", "Inflammation of the urinary bladder"],
            answer: "Inability of the heart to pump sufficient blood to meet the body's metabolic demands"
        },
        {
            question: "What are the clinical manifestations of heart failure?",
            options: ["Signs of congestion (systemic and/or pulmonary) and low cardiac output such as tachycardia, tachypnea, dyspnea/orthopnea, cardiomegaly, hepatomegaly, and edema", "High blood sugar and polyuria", "Rash on the palms only", "Deafness and tinnitus"],
            answer: "Signs of congestion (systemic and/or pulmonary) and low cardiac output such as tachycardia, tachypnea, dyspnea/orthopnea, cardiomegaly, hepatomegaly, and edema"
        },
        {
            question: "What are the characteristic signs of right-sided heart failure?",
            options: ["Systemic venous congestion including enlarged tender liver, distended/pulsatile neck veins, and peripheral/generalized edema", "Isolated dry cough without venous congestion", "Hearing loss", "Decreased skin pigmentation"],
            answer: "Systemic venous congestion including enlarged tender liver, distended/pulsatile neck veins, and peripheral/generalized edema"
        },
        {
            question: "Does systemic hypertension typically lead to right-sided or left-sided heart failure?",
            options: ["Left-sided heart failure (due to increased afterload on the left ventricle)", "Right-sided heart failure only", "Neither right- nor left-sided heart failure", "Only valvular stenosis without ventricular strain"],
            answer: "Left-sided heart failure (due to increased afterload on the left ventricle)"
        },
        {
            question: "Does chronic obstructive pulmonary disease (COPD) or chronic lung disease associated with heavy smoking typically predispose a patient to right-sided or left-sided heart failure?",
            options: ["Right-sided heart failure (cor pulmonale)", "Left-sided heart failure primarily", "Neither", "Only renal failure"],
            answer: "Right-sided heart failure (cor pulmonale)"
        },
        {
            question: "Which of the following is a predisposing factor for rheumatic fever?",
            options: ["High socioeconomic status", "Viral pharyngitis", "Family history of rheumatic fever", "Vaccination history"],
            answer: "Family history of rheumatic fever"
        },
        {
            question: "What is the peak age for the presentation of rheumatic fever?",
            options: ["2 years", "5 years", "8 years", "15 years"],
            answer: "8 years"
        },
        {
            question: "Which of the following best describes the type of arthritis seen in rheumatic fever?",
            options: ["Non-inflammatory and chronic", "Fixed and localized", "Migratory and affects large joints", "Degenerative and symmetrical"],
            answer: "Migratory and affects large joints"
        },
        {
            question: "Which of the following best describes carditis in rheumatic fever?",
            options: ["It affects only the heart valves", "It involves all layers of the heart (pancarditis)", "It is limited to the myocardium only", "It causes acute coronary artery inflammation"],
            answer: "It involves all layers of the heart (pancarditis)"
        },
        {
            question: "What is the characteristic finding during auscultation in pericarditis associated with rheumatic fever?",
            options: ["Muffled heart sounds", "Pericardial friction rub", "Continuous murmur", "S3 gallop"],
            answer: "Pericardial friction rub"
        },
        {
            question: "What is a possible complication of myocarditis in rheumatic fever?",
            options: ["Hypertension", "Heart failure", "Renal failure", "Stroke"],
            answer: "Heart failure"
        },
        {
            question: "Which of the following murmur findings strongly suggests rheumatic carditis?",
            options: ["Continuous murmur since birth", "Murmur heard best when lying on the left side", "Systolic murmur heard only during fever", "Change in character of a previously known murmur"],
            answer: "Murmur heard best when lying on the left side"
        },
        {
            question: "Which of the following best describes the typical presentation of Sydenham chorea in rheumatic fever?",
            options: ["Occurs 8 months after streptococcal infection with involuntary movements and emotional instability", "Occurs 2 weeks after streptococcal infection with muscle cramps and fever", "Occurs 2–6 months after streptococcal infection with involuntary movements and emotional instability", "Occurs 2 years after streptococcal infection with generalized fatigue and joint stiffness"],
            answer: "Occurs 2–6 months after streptococcal infection with involuntary movements and emotional instability"
        },
        {
            question: "Which of the following combinations is sufficient to diagnose an initial attack of rheumatic fever according to the Jones criteria?",
            options: ["1 major + 1 minor + evidence of streptococcal infection", "2 major + no evidence of streptococcal infection", "2 minor + evidence of streptococcal infection", "1 major + 2 minor + evidence of streptococcal infection"],
            answer: "1 major + 2 minor + evidence of streptococcal infection"
        },
        {
            question: "Which of the following combinations is acceptable for diagnosing a recurrent attack of rheumatic fever?",
            options: ["1 major only", "3 minor manifestations without evidence of GABHS infection", "3 minor manifestations with evidence of GABHS infection", "1 major and 1 minor with evidence of GABHS infection"],
            answer: "3 minor manifestations with evidence of GABHS infection"
        },
        {
            question: "Which of the following drugs is the treatment of choice for arthritis in rheumatic fever?",
            options: ["Penicillin", "Paracetamol", "Salicylates (aspirin)", "Steroids"],
            answer: "Salicylates (aspirin)"
        },
        {
            question: "Which of the following drugs is commonly used to treat severe carditis in rheumatic fever?",
            options: ["Ibuprofen", "Paracetamol", "Steroid (prednisone)", "Amoxicillin"],
            answer: "Steroid (prednisone)"
        },
        {
            question: "In the primary prevention of rheumatic fever, what is the appropriate dose of benzathine penicillin G for a child weighing 20 kg?",
            options: ["1,200,000 IU IM", "600,000 IU IM", "400,000 IU IM", "No antibiotic needed"],
            answer: "600,000 IU IM"
        },
        {
            question: "How is rheumatic fever best classified?",
            options: ["Autoimmune degenerative disease", "Inflammatory disease following streptococcal infection", "Genetic cardiac malformation", "Viral illness affecting the joints"],
            answer: "Inflammatory disease following streptococcal infection"
        },
        {
            question: "Which of the following is necessary for diagnosing rheumatic fever?",
            options: ["Positive rheumatoid factor", "Elevated ESR alone", "Evidence of recent streptococcal infection", "Low hemoglobin level"],
            answer: "Evidence of recent streptococcal infection"
        },
        {
            question: "Which of the following is a typical feature of arthritis in rheumatic fever?",
            options: ["It affects small joints and is non-painful", "It is a painless swelling with no redness or heat", "It causes painful, hot, red, and swollen joints with fever", "It is associated with deformity and joint destruction"],
            answer: "It causes painful, hot, red, and swollen joints with fever"
        },
        {
            question: "All of the following are considered major criteria of rheumatic fever EXCEPT:",
            options: ["Carditis", "Subcutaneous nodules", "Erythema marginatum", "Fever"],
            answer: "Fever"
        },
        {
            question: "Which of the following is most likely associated with systemic venous congestion?",
            options: ["Dyspnea and orthopnea", "Pink frothy sputum", "Elevated jugular venous pressure (right-sided heart failure)", "Fine crackles heard over lung bases"],
            answer: "Elevated jugular venous pressure (right-sided heart failure)"
        },
        {
            question: "Which of the following symptoms is most commonly associated with pulmonary congestion?",
            options: ["Leg swelling", "Abdominal distension", "Shortness of breath with tachypnea and wheezing", "Neck vein distension"],
            answer: "Shortness of breath with tachypnea and wheezing"
        },
        {
            question: "Which of the following correctly defines anemia?",
            options: ["Increase in RBC count above normal for age and sex", "Reduction in hemoglobin only without change in RBC count", "Reduction in RBC count or Hb% below normal ranges for age and sex (-2 SD)", "Reduction in hematocrit only regardless of age"],
            answer: "Reduction in RBC count or Hb% below normal ranges for age and sex (-2 SD)"
        },
        {
            question: "Which of the following best defines hemolytic anemia?",
            options: ["RBC lifespan longer than 120 days", "Decreased RBC production in bone marrow", "Increased RBC destruction >1% per day or lifespan <100 days", "Iron deficiency due to chronic blood loss"],
            answer: "Increased RBC destruction >1% per day or lifespan <100 days"
        },
        {
            question: "What is the expected normal hemoglobin level in a healthy 2-month-old infant?",
            options: ["13.5 g/dL", "12.0 g/dL", "9.0 g/dL", "10.5 g/dL"],
            answer: "9.0 g/dL"
        },
        {
            question: "A 3-year-old child has a hemoglobin level of 10 g/dL. How is this value classified?",
            options: ["Normal for age", "Below normal for age", "Above normal for age", "Normal for neonates only"],
            answer: "Below normal for age"
        },
        {
            question: "Which of the following hemoglobin levels is considered normal for a 17-year-old male adolescent?",
            options: ["10.5 g/dL", "11.5 g/dL", "12.0 g/dL", "13.0 g/dL"],
            answer: "13.0 g/dL"
        },
        {
            question: "A 5-year-old boy has a hemoglobin level of 10.5 g/dL during a routine check-up. What should be the expected normal hemoglobin level for his age?",
            options: ["9.0 g/dL", "10.0 g/dL", "11.5 g/dL", "13.0 g/dL"],
            answer: "11.5 g/dL"
        },
        {
            question: "A 2-year-old child presents with irritability, poor attention span, frequent breath-holding spells, and delayed motor development. Which deficiency is most likely responsible?",
            options: ["Vitamin D deficiency", "Iodine deficiency", "Iron deficiency", "Vitamin B12 deficiency"],
            answer: "Iron deficiency"
        },
        {
            question: "Which of the following is a recognized central nervous system manifestation of iron deficiency in children?",
            options: ["Night blindness and photophobia", "Breath-holding spells and decreased attention span", "Seizures and hypotonia", "Visual hallucinations and euphoria"],
            answer: "Breath-holding spells and decreased attention span"
        },
        {
            question: "What is the earliest clinical improvement observed after starting iron therapy in a child with iron deficiency anemia?",
            options: ["Increase in hemoglobin level", "Normalization of serum ferritin", "Improvement in irritability and attention span", "Correction of papilledema"],
            answer: "Improvement in irritability and attention span"
        },
        {
            question: "Which laboratory pattern is most typical of active iron deficiency anemia?",
            options: ["Increased serum iron and increased ferritin", "Decreased serum ferritin and serum iron, increased iron-binding capacity", "Normal serum iron, increased ferritin, decreased iron-binding capacity", "Increased serum iron and decreased iron-binding capacity"],
            answer: "Decreased serum ferritin and serum iron, increased iron-binding capacity"
        },
        {
            question: "Which of the following statements about glucose-6-phosphate dehydrogenase (G6PD) deficiency is correct?",
            options: ["It is an autosomal dominant disorder affecting both sexes equally", "It is an X-linked disorder that commonly affects males", "It is more common in females due to hormonal effects", "It is a mitochondrial disorder transmitted only through mothers"],
            answer: "It is an X-linked disorder that commonly affects males"
        },
        {
            question: "Which of the following can trigger hemolytic episodes in patients with G6PD deficiency?",
            options: ["Paracetamol, dairy products, and citrus fruits", "Sulfonamides, fava beans, naphthalene, and antipyretics", "Antacids, bananas, and multivitamins", "Iron supplements and antihistamines"],
            answer: "Sulfonamides, fava beans, naphthalene, and antipyretics"
        },
        {
            question: "Which of the following is a common presentation during an acute hemolytic crisis in G6PD deficiency?",
            options: ["Hypertension, rash, and bradycardia", "Pallor, jaundice, and dark red urine", "Fever, sweating, and blurred vision", "Cyanosis, dry mouth, and constipation"],
            answer: "Pallor, jaundice, and dark red urine"
        },
        {
            question: "What is the most common type of anemia seen in glucose-6-phosphate dehydrogenase (G6PD) deficiency?",
            options: ["Microcytic hypochromic anemia", "Normocytic normochromic anemia", "Macrocytic hyperchromic anemia", "Dimorphic anemia"],
            answer: "Normocytic normochromic anemia"
        },
        {
            question: "Which of the following is commonly seen in the gastrointestinal manifestations of iron deficiency?",
            options: ["Polyphagia, epistaxis, and tremors", "Anorexia, pica, atrophic glossitis, and dysphagia", "Hyperphagia, vomiting, and ascites", "Hematemesis, bradycardia, and constipation"],
            answer: "Anorexia, pica, atrophic glossitis, and dysphagia"
        },
        {
            question: "Which of the following is true regarding the management of G6PD deficiency with hemolytic anemia?",
            options: ["Whole blood transfusion is preferred if Hb <9 g/dL", "Avoidance of oxidative drugs is not necessary", "Treatment involves giving packed RBCs if Hb drops below 9 g/dL", "Iron supplements are the first-line treatment"],
            answer: "Treatment involves giving packed RBCs if Hb drops below 9 g/dL"
        },
        {
            question: "What is the mode of inheritance of hereditary spherocytosis?",
            options: ["X-linked recessive", "Autosomal recessive", "Autosomal dominant", "Mitochondrial"],
            answer: "Autosomal dominant"
        },
        {
            question: "What is the confirmatory diagnostic test used for hereditary spherocytosis?",
            options: ["Coombs test", "Hemoglobin electrophoresis", "Osmotic fragility test", "Reticulocyte count"],
            answer: "Osmotic fragility test"
        },
        {
            question: "How is hereditary spherocytosis best classified?",
            options: ["Acute anemia", "Chronic hemolytic anemia", "Megaloblastic anemia", "Aplastic anemia"],
            answer: "Chronic hemolytic anemia"
        },
        {
            question: "What is the definitive treatment option for severe hereditary spherocytosis?",
            options: ["Iron therapy", "Splenectomy", "Blood transfusion", "Bone marrow transplant"],
            answer: "Splenectomy"
        },
        {
            question: "What is the mode of inheritance of thalassemia?",
            options: ["Autosomal dominant", "Autosomal recessive", "X-linked recessive", "Mitochondrial"],
            answer: "Autosomal recessive"
        },
        {
            question: "Which type of thalassemia is also known as Cooley's anemia?",
            options: ["Beta-thalassemia minor", "Alpha-thalassemia trait", "Beta-thalassemia major", "Beta-thalassemia intermediate"],
            answer: "Beta-thalassemia major"
        },
        {
            question: "Which type of beta-thalassemia is characterized by a hemoglobin level usually higher than 7 g/dL?",
            options: ["Minor", "Intermediate", "Major", "Alpha trait"],
            answer: "Intermediate"
        },
        {
            question: "Which of the following is the most common form of beta-thalassemia?",
            options: ["Alpha-thalassemia major", "Beta-thalassemia minor", "Beta-thalassemia intermediate", "Beta-thalassemia major"],
            answer: "Beta-thalassemia major"
        },
        {
            question: "Which of the following symptoms in thalassemia is caused by hemolysis (destruction of RBCs)?",
            options: ["Dizziness", "Bone pain", "Dark-colored urine", "Abdominal swelling"],
            answer: "Dark-colored urine"
        },
        {
            question: "Which of the following is a manifestation of anemia in beta-thalassemia major?",
            options: ["Anorexia", "Hepatomegaly", "Skeletal deformities", "Thalassemic facies"],
            answer: "Anorexia"
        },
        {
            question: "Which of the following is caused by increased medullary erythropoiesis?",
            options: ["Dyspnea on effort", "Cardiac decompensation", "Skeletal deformities", "Hepatomegaly"],
            answer: "Skeletal deformities"
        },
        {
            question: "What causes hepatomegaly in beta-thalassemia major?",
            options: ["Cardiac failure", "Iron deficiency", "Extramedullary erythropoiesis", "Bone marrow suppression"],
            answer: "Extramedullary erythropoiesis"
        },
        {
            question: "All of the following are complications of beta-thalassemia major EXCEPT:",
            options: ["Hemosiderosis", "Pigment gallstones", "Liver cirrhosis", "Nephrotic syndrome"],
            answer: "Nephrotic syndrome"
        },
        {
            question: "Which of the following is not commonly seen as a complication of thalassemia?",
            options: ["Aplastic crisis", "Pulmonary hemosiderosis", "Hyperthyroidism", "Cardiac complications"],
            answer: "Hyperthyroidism"
        },
        {
            question: "What type of anemia is typically seen in patients with thalassemia?",
            options: ["Macrocytic hyperchromic", "Normocytic normochromic", "Microcytic hypochromic", "Hemolytic normocytic"],
            answer: "Microcytic hypochromic"
        },
        {
            question: "Which of the following findings is increased in the peripheral blood of a patient with beta-thalassemia major?",
            options: ["Reticulocyte count", "Platelet count", "MCV", "Neutrophils"],
            answer: "Reticulocyte count"
        },
        {
            question: "Which of the following red blood cell abnormalities is commonly seen in the peripheral blood smear of a patient with thalassemia?",
            options: ["Schistocytes", "Target cells", "Spherocytes", "Tear drop cells"],
            answer: "Target cells"
        },
        {
            question: "Which of the following laboratory findings best differentiates thalassemia from iron deficiency anemia?",
            options: ["Decreased hemoglobin", "Increased reticulocyte count", "Elevated serum ferritin", "Microcytic hypochromic RBCs"],
            answer: "Elevated serum ferritin"
        },
        {
            question: "Which of the following is most likely to be decreased in a patient with beta-thalassemia major?",
            options: ["Serum iron", "Total iron-binding capacity (TIBC)", "Serum ferritin", "Reticulocyte count"],
            answer: "Total iron-binding capacity (TIBC)"
        },
        {
            question: "What is the most accurate investigation used to confirm the diagnosis of beta-thalassemia?",
            options: ["Complete blood count (CBC)", "Reticulocyte count", "Hemoglobin electrophoresis", "Peripheral blood smear"],
            answer: "Hemoglobin electrophoresis"
        },
        {
            question: "Ultrasound is helpful in patients with thalassemia for detecting which of the following?",
            options: ["Spherocytes", "Pigment gallstones", "Bone deformities", "Target cells"],
            answer: "Pigment gallstones"
        },
        {
            question: "Cardiomegaly seen on echocardiography in patients with thalassemia is mainly due to:",
            options: ["Chronic infections", "Vitamin B12 deficiency", "Iron overload", "Dehydration"],
            answer: "Iron overload"
        },
        {
            question: "The most common life-threatening complications of beta-thalassemia major involve which of the following organs?",
            options: ["Lungs, brain, pancreas", "Heart, liver, spleen", "Kidney, intestines, lungs", "Bones, skin, lymph nodes"],
            answer: "Heart, liver, spleen"
        },
        {
            question: "What is the target hemoglobin level to be maintained in a patient with beta-thalassemia major?",
            options: ["6–7 g/dL", "7–8 g/dL", "8–9.5 g/dL", "Above 12 g/dL"],
            answer: "8–9.5 g/dL"
        },
        {
            question: "In beta-thalassemia major, what is the appropriate treatment if the hemoglobin level drops below 8 g/dL?",
            options: ["Whole blood transfusion", "Platelet transfusion", "Packed red blood cell transfusion", "Bone marrow biopsy"],
            answer: "Packed red blood cell transfusion"
        },
        {
            question: "In which of the following situations is splenectomy indicated in beta-thalassemia major?",
            options: ["Mild anemia with stable spleen size", "Low ferritin levels", "Huge spleen with hypersplenism", "Normal hemoglobin with no symptoms"],
            answer: "Huge spleen with hypersplenism"
        },
        {
            question: "Hypersplenism in beta-thalassemia is diagnosed when all of the following are present EXCEPT:",
            options: ["Splenomegaly", "Pancytopenia", "Hypoactive bone marrow", "Hyperactive bone marrow"],
            answer: "Hypoactive bone marrow"
        },
        {
            question: "What is the most appropriate treatment for hypersplenism with massive splenomegaly in a patient with beta-thalassemia major?",
            options: ["Iron chelation therapy", "Splenectomy", "Bone marrow transplant", "Folic acid supplementation"],
            answer: "Splenectomy"
        },
        {
            question: "Which of the following is true regarding splenectomy in beta-thalassemia major?",
            options: ["It is preferred before age 2 to avoid splenic complications", "No vaccination is needed before the surgery", "It is performed after age 5, with proper vaccination", "Vaccines are only given after the surgery"],
            answer: "It is performed after age 5, with proper vaccination"
        },
        {
            question: "What is the correct postoperative antibiotic protocol following splenectomy in beta-thalassemia major?",
            options: ["Antibiotics are not required after splenectomy", "Antibiotics should be given for 2 days only", "Antibiotics are given for at least 2 weeks to prevent infection", "Antibiotics are given only if fever occurs"],
            answer: "Antibiotics are given for at least 2 weeks to prevent infection"
        },
        {
            question: "What is the most appropriate treatment plan for a child with beta-thalassemia major suffering from chronic anemia and iron overload?",
            options: ["Bone marrow transplantation + Vitamin B12", "Iron supplementation + Splenectomy", "Bone marrow transplantation + Iron chelation therapy", "Oral folic acid + Corticosteroids"],
            answer: "Bone marrow transplantation + Iron chelation therapy"
        },
        {
            question: "During premarital screening, an HbA2 level above which of the following values suggests a beta-thalassemia carrier state?",
            options: ["2.5%", "3.0%", "3.5%", "4.5%"],
            answer: "3.5%"
        },
        {
            question: "What is the correct definition of diarrhea?",
            options: ["Passage of blood with stool", "Decrease in stool frequency and consistency", "Increase in stool frequency and/or fluidity compared to the individual's normal pattern", "Passage of formed stool more than three times per day"],
            answer: "Increase in stool frequency and/or fluidity compared to the individual's normal pattern"
        },
        {
            question: "Which type of diarrhea is defined as lasting more than 14 days but less than 30 days?",
            options: ["Acute diarrhea", "Chronic diarrhea", "Persistent diarrhea", "Recurrent diarrhea"],
            answer: "Persistent diarrhea"
        },
        {
            question: "Acute diarrhea is defined as diarrhea that lasts for:",
            options: ["Less than 7 days", "Less than 10 days", "Less than 14 days", "More than 14 days"],
            answer: "Less than 14 days"
        },
        {
            question: "Chronic diarrhea is defined as diarrhea that continues for:",
            options: ["More than 14 days", "More than 3 weeks", "More than 4 weeks", "More than 6 weeks"],
            answer: "More than 4 weeks"
        },
        {
            question: "What is the medical term used when diarrhea is caused by an infection of the intestines?",
            options: ["Enterocolitis", "Colitis", "Gastroenteritis", "Gastritis"],
            answer: "Gastroenteritis"
        },
        {
            question: "Which of the following is the most common viral cause of diarrhea in children?",
            options: ["Adenovirus", "Norovirus", "Rotavirus", "Hepatitis A virus"],
            answer: "Rotavirus"
        },
        {
            question: "Which of the following infections can cause diarrhea even though it originates outside the gastrointestinal tract?",
            options: ["Rotavirus", "Salmonella", "Otitis media", "Giardia lamblia"],
            answer: "Otitis media"
        },
        {
            question: "Which of the following is a non-infectious cause of diarrhea?",
            options: ["Rotavirus", "Giardia lamblia", "Anxiety", "Shigella"],
            answer: "Anxiety"
        },
        {
            question: "What is the correct definition of dysentery?",
            options: ["Increase in frequency and fluidity of stool", "Passage of black tarry stool", "Presence of blood in stool", "Foul-smelling, fatty stool"],
            answer: "Presence of blood in stool"
        },
        {
            question: "Which of the following is a common cause of secretory diarrhea?",
            options: ["Shigella", "Magnesium salts", "Giardia", "Lactose intolerance"],
            answer: "Giardia"
        },
        {
            question: "Invasive diarrhea is typically associated with:",
            options: ["Viral infection", "Parasitic invasion with inflammation", "Osmotic imbalance from lactose", "Antibiotic use"],
            answer: "Parasitic invasion with inflammation"
        },
        {
            question: "Which of the following is an example of osmotic diarrhea?",
            options: ["Cholera", "Shigella", "Lactose intolerance", "Giardia"],
            answer: "Lactose intolerance"
        },
        {
            question: "What is the primary mechanism by which viral diarrhea (Rotavirus) develops?",
            options: ["Invasion of colonic mucosa with inflammation", "Inhibition of intestinal motility", "Destruction of villus tips leading to impaired absorption", "Stimulation of bile acid secretion"],
            answer: "Destruction of villus tips leading to impaired absorption"
        },
        {
            question: "What is the definition of dehydration?",
            options: ["Excess accumulation of fluid in body cavities", "Increase in extracellular fluid volume", "Abnormal loss of body water and electrolytes", "Increase in blood volume and pressure"],
            answer: "Abnormal loss of body water and electrolytes"
        },
        {
            question: "Which of the following can cause dehydration?",
            options: ["Increased blood pressure", "Excessive sweating and vomiting", "High protein intake", "Constipation"],
            answer: "Excessive sweating and vomiting"
        },
        {
            question: "Clinical signs of dehydration in children typically begin to appear after what percentage of body weight is lost?",
            options: ["2%", "3%", "5%", "10%"],
            answer: "5%"
        },
        {
            question: "What is the normal range of serum sodium level in mEq/L?",
            options: ["120-130", "125-140", "135-145", "145-155"],
            answer: "135-145"
        },
        {
            question: "In isotonic dehydration, the serum sodium level is typically:",
            options: ["<130 mEq/L", "Between 130-150 mEq/L", ">150 mEq/L", "<120 mEq/L"],
            answer: "Between 130-150 mEq/L"
        },
        {
            question: "A child presenting with very dry tongue, intense thirst, and irritability is likely suffering from which type of dehydration?",
            options: ["Isotonic", "Hypotonic", "Hypertonic", "Normovolemic"],
            answer: "Hypertonic"
        },
        {
            question: "Which of the following is a typical feature of hypotonic dehydration?",
            options: ["Serum sodium above 150 mEq/L", "Woody tongue", "Cellular dehydration", "Convulsions due to brain edema"],
            answer: "Convulsions due to brain edema"
        },
        {
            question: "A child with dehydration presents with rapid deep breathing. What is the most likely acid-base disturbance?",
            options: ["Metabolic alkalosis", "Respiratory alkalosis", "Metabolic acidosis", "Respiratory acidosis"],
            answer: "Metabolic acidosis"
        },
        {
            question: "Hypokalemia is typically associated with which of the following clinical signs?",
            options: ["Bradycardia", "Woody tongue", "Abdominal distension", "Excessive salivation"],
            answer: "Abdominal distension"
        },
        {
            question: "What is the main cause of metabolic acidosis in a dehydrated child with severe diarrhea?",
            options: ["Excessive glucose in blood", "Excess loss of bicarbonate", "Increased potassium intake", "Vomiting"],
            answer: "Excess loss of bicarbonate"
        },
        {
            question: "Which of the following potassium levels indicates hypokalemia?",
            options: ["2.8 mEq/L", "4.3 mEq/L", "5.1 mEq/L", "5.8 mEq/L"],
            answer: "2.8 mEq/L"
        },
        {
            question: "A child who lost less than 5% of their body weight due to diarrhea is classified as having:",
            options: ["Moderate dehydration", "Severe dehydration", "Mild dehydration", "No dehydration"],
            answer: "Mild dehydration"
        },
        {
            question: "A child with diarrhea is diagnosed with severe dehydration. What is the most likely percentage of body weight lost?",
            options: ["Less than 5%", "Between 5% and 10%", "More than 10%", "Exactly 5%"],
            answer: "More than 10%"
        },
        {
            question: "A child with diarrhea has lost about 7% of their body weight and shows signs of dry mouth and increased thirst. What is the most likely degree of dehydration?",
            options: ["No dehydration", "Mild dehydration", "Moderate dehydration", "Severe dehydration"],
            answer: "Moderate dehydration"
        },
        {
            question: "In Plan A of diarrhea management (no dehydration), what is the correct action a mother should take after each episode of diarrhea?",
            options: ["Give antibiotics to stop diarrhea", "Give the child half a cup (100 ml) of ORS solution", "Stop breastfeeding immediately", "Give the child one liter of water at once"],
            answer: "Give the child half a cup (100 ml) of ORS solution"
        },
        {
            question: "In Plan B management of some dehydration, how much ORS should be given to the child?",
            options: ["50 ml per kg body weight", "75 ml per kg body weight", "100 ml per kg body weight", "200 ml per kg body weight"],
            answer: "75 ml per kg body weight"
        },
        {
            question: "In Plan C for managing severe dehydration, what is the correct initial fluid therapy if the child is in shock?",
            options: ["ORS 100 ml/kg over 4 hours", "Ringer lactate 20 ml/kg bolus", "Glucose water 5% 50 ml/kg", "Normal saline 10 ml/kg slowly"],
            answer: "Ringer lactate 20 ml/kg bolus"
        },
        {
            question: "A child with severe dehydration but no signs of shock is admitted to the hospital. What is the correct fluid management?",
            options: ["Ringer lactate 20 ml/kg bolus", "ORS 75 ml/kg orally", "IV fluids 100 ml/kg over 6 hours", "No treatment required"],
            answer: "IV fluids 100 ml/kg over 6 hours"
        },
        {
            question: "A 2-year-old child has had mild diarrhea since yesterday. He is alert, drinks well, his eyes are normal, tears are present, tongue is moist, and skin pinch returns quickly. What is the appropriate management?",
            options: ["Start IV fluids and admit the child to hospital", "Give antibiotics and antidiarrheal medications", "Give oral rehydration solution at 75 ml/kg over 4 hours and observe", "Give extra fluids at home, continue feeding, and advise the mother about warning signs"],
            answer: "Give extra fluids at home, continue feeding, and advise the mother about warning signs"
        },
        {
            question: "A 1.5-year-old girl presents with 2-day history of diarrhea. She is restless and drinks eagerly. Her eyes are sunken, no tears are present, tongue is dry, and skin pinch returns slowly. What is the appropriate treatment?",
            options: ["Encourage breastfeeding only and send her home", "Give oral rehydration solution 75 ml/kg over 4 hours and reassess", "Start IV fluids immediately", "Withhold feeding for 24 hours"],
            answer: "Give oral rehydration solution 75 ml/kg over 4 hours and reassess"
        },
        {
            question: "A 3-year-old boy is brought to the ER after 3 days of severe diarrhea. He is lethargic, drinks poorly, has very sunken eyes, no tears, very dry tongue, and skin pinch returns very slowly. What is the best initial management?",
            options: ["Begin oral fluids slowly at home", "Give IV Ringer lactate 100 ml/kg monitor, and support airway and oxygen if needed", "Give only antibiotics and send home", "Give high doses of glucose and stop feeding"],
            answer: "Give IV Ringer lactate 100 ml/kg monitor, and support airway and oxygen if needed"
        },
        {
            question: "What is the most common age group affected by tonsillopharyngitis?",
            options: ["Below 1 year", "1-3 years", "4-7 years", "10-12 years"],
            answer: "4-7 years"
        },
        {
            question: "What is the most common cause of tonsillopharyngitis?",
            options: ["Bacterial infection", "Fungal infection", "Viral infection", "Allergic reaction"],
            answer: "Viral infection"
        },
        {
            question: "Which of the following viruses is commonly associated with conjunctivitis, rhinitis, and hoarseness in tonsillopharyngitis?",
            options: ["Coxsackie virus", "Epstein-Barr virus", "Streptococcus", "Adenovirus"],
            answer: "Adenovirus"
        },
        {
            question: "Which bacterial organism is most commonly associated with severe tonsillopharyngitis and complications?",
            options: ["Staphylococcus aureus", "Streptococcus pneumoniae", "Group A beta-hemolytic streptococcus", "Mycoplasma pneumoniae"],
            answer: "Group A beta-hemolytic streptococcus"
        },
        {
            question: "Which of the following clinical features is most likely found in streptococcal tonsillopharyngitis?",
            options: ["Hoarseness", "Conjunctivitis", "Pseudomembrane and yellow pus", "Vesicles and ulcers"],
            answer: "Pseudomembrane and yellow pus"
        },
        {
            question: "The presence of vesicles and ulcers in the oropharynx suggests infection with:",
            options: ["Epstein-Barr virus", "Coxsackie virus", "Adenovirus", "Rhinovirus"],
            answer: "Coxsackie virus"
        },
        {
            question: "Epstein-Barr virus typically causes which of the following in tonsillopharyngitis?",
            options: ["Skin rash", "Laryngospasm", "Generalized lymphadenopathy", "Hepatic failure"],
            answer: "Generalized lymphadenopathy"
        },
        {
            question: "Which of the following is not a possible complication of tonsillopharyngitis?",
            options: ["Otitis media", "Acute glomerulonephritis", "Bronchial asthma", "Rheumatic fever"],
            answer: "Bronchial asthma"
        },
        {
            question: "What is the first-line diagnostic tool for confirming streptococcal tonsillopharyngitis?",
            options: ["X-ray", "Chest CT", "Throat swab", "Urine analysis"],
            answer: "Throat swab"
        },
        {
            question: "The recommended duration of antibiotic treatment for streptococcal tonsillopharyngitis is:",
            options: ["3 days", "5 days", "7 days", "10 days"],
            answer: "10 days"
        },
        {
            question: "Which of the following is an absolute indication for tonsillectomy?",
            options: ["Mild recurrent sore throat", "Hoarseness of voice", "Airway obstruction", "Fever"],
            answer: "Airway obstruction"
        },
        {
            question: "Tonsillectomy is considered if the child had how many attacks in one year?",
            options: ["3", "4", "6 or more", "10"],
            answer: "6 or more"
        },
        {
            question: "If the abnormal breath sound is bronchial in origin, it is most likely:",
            options: ["Inspiratory", "Expiratory", "Biphasic", "Continuous"],
            answer: "Expiratory"
        },
        {
            question: "Stridor is caused by:",
            options: ["Complete airway obstruction", "Partial upper airway obstruction", "Nasal congestion", "Bronchial asthma"],
            answer: "Partial upper airway obstruction"
        },
        {
            question: "Which part of the airway is commonly involved in stridor?",
            options: ["Alveoli", "Bronchioles", "Larynx and trachea", "Nasopharynx"],
            answer: "Larynx and trachea"
        },
        {
            question: "In laryngomalacia, stridor appears:",
            options: ["Immediately at birth", "Few days after birth", "At 1 year old", "After 2 years"],
            answer: "Few days after birth"
        },
        {
            question: "Which gender is more commonly affected by laryngomalacia?",
            options: ["Female", "Male", "Equal in both", "Depends on delivery mode"],
            answer: "Male"
        },
        {
            question: "Which position improves symptoms in laryngomalacia?",
            options: ["Supine", "Prone", "Sitting", "Lateral"],
            answer: "Prone"
        },
        {
            question: "A feature of mild laryngomalacia:",
            options: ["Constant cyanosis", "Stridor only when baby is disturbed", "Severe dyspnea at rest", "Requires immediate surgery"],
            answer: "Stridor only when baby is disturbed"
        },
        {
            question: "Which of the following is true about laryngomalacia?",
            options: ["Always requires surgery", "Self-limited by age 1-2 years", "Caused by bacteria", "Causes productive cough"],
            answer: "Self-limited by age 1-2 years"
        },
        {
            question: "The most common virus causing acute viral laryngitis:",
            options: ["Measles virus", "Adenovirus", "Parainfluenza virus", "Influenza B"],
            answer: "Parainfluenza virus"
        },
        {
            question: "Typical age group affected by acute viral laryngitis:",
            options: ["Newborns", "<3 months", "3 months - 3 years", ">5 years"],
            answer: "3 months - 3 years"
        },
        {
            question: "Symptoms of acute viral laryngitis include all EXCEPT:",
            options: ["Croupy cough", "Hoarseness", "High-grade fever", "Mild rhinitis"],
            answer: "High-grade fever"
        },
        {
            question: "Which is the most common cause of laryngotracheobronchitis?",
            options: ["RSV", "Adenovirus", "Parainfluenza virus", "Bacterial infection"],
            answer: "Parainfluenza virus"
        },
        {
            question: "A distinguishing feature of laryngotracheobronchitis:",
            options: ["Only inspiratory stridor", "No respiratory distress", "Both inspiratory and expiratory stridor", "No fever"],
            answer: "Both inspiratory and expiratory stridor"
        },
        {
            question: "Respiratory distress is common in:",
            options: ["Acute viral laryngitis", "Laryngomalacia (mild cases)", "Laryngotracheobronchitis", "Rhinitis"],
            answer: "Laryngotracheobronchitis"
        },
        {
            question: "Which of the following is a treatment option for laryngomalacia in severe cases?",
            options: ["Antibiotics", "Tracheostomy", "Nasal decongestants", "Antivirals"],
            answer: "Tracheostomy"
        },
        {
            question: "A 2-year-old child suddenly wakes up at night with a loud barking cough and hoarseness. He has no fever and symptoms improve within a few hours. What is the most likely diagnosis?",
            options: ["Acute epiglottitis", "Acute viral laryngitis", "Acute spasmodic laryngitis", "Laryngomalacia"],
            answer: "Acute spasmodic laryngitis"
        },
        {
            question: "Which of the following is NOT typically seen in acute epiglottitis?",
            options: ["Muffled voice", "Severe barking cough", "Drooling", "High fever"],
            answer: "Severe barking cough"
        },
        {
            question: "Which of the following signs strongly suggests a diagnosis of acute epiglottitis over acute spasmodic laryngitis?",
            options: ["Hoarseness and croupy cough", "Inspiratory stridor only at night", "Preference for upright posture and dysphagia", "Rapid improvement with no treatment"],
            answer: "Preference for upright posture and dysphagia"
        },
        {
            question: "What is the most appropriate immediate management for a child suspected to have acute epiglottitis with respiratory distress?",
            options: ["Start corticosteroids at home", "Give ibuprofen and observe", "Perform emergency intubation or tracheostomy", "Give bronchodilator inhaler"],
            answer: "Perform emergency intubation or tracheostomy"
        },
        {
            question: "Chronic diarrhea is more than:",
            options: ["Three months", "Six months", "One week", "One month"],
            answer: "One month"
        },
        {
            question: "Which of the following is the route of transmission of hepatitis A?",
            options: ["Intrauterine", "Syringe", "Blood transfusion (Blood Products)", "Feco-oral"],
            answer: "Feco-oral"
        },
        {
            question: "Which of the following causes abdominal distension?",
            options: ["Hypokalemia", "Hypocalcemia", "Hyperkalemia", "Hypercalcemia"],
            answer: "Hypokalemia"
        },
        {
            question: "Treatment Plan B for dehydration is to give oral fluids:",
            options: ["100 ml/kg", "50 ml/kg", "75 ml/kg", "200 ml/kg"],
            answer: "75 ml/kg"
        },
        {
            question: "What is the most common cause of epiglottitis?",
            options: ["Influenza virus", "Haemophilus influenzae bacteria type B", "Rhinovirus", "Respiratory syncytial virus"],
            answer: "Haemophilus influenzae bacteria type B"
        },
        {
            question: "What is the worst degree of respiratory distress?",
            options: ["Tachypnea", "Retractions", "Grunting", "Cyanosis"],
            answer: "Cyanosis"
        },
        {
            question: "In infants with some dehydration, treatment is:",
            options: ["100 ml/kg IV fluids", "100 ml/kg oral fluids", "75 ml/kg oral fluids", "75 ml/kg IV fluids"],
            answer: "75 ml/kg oral fluids"
        },
        {
            question: "Hypertonic dehydration has:",
            options: ["Normal tongue", "Dry tongue", "Woody tongue", "Wet tongue"],
            answer: "Woody tongue"
        },
        {
            question: "Dysentery means:",
            options: ["Blood in stool", "Pus in stool", "Green stool", "Mucus in stool"],
            answer: "Blood in stool"
        },
        {
            question: "Persistent diarrhea means diarrhea lasting more than:",
            options: ["1 month", "7 days", "14 days", "21 days"],
            answer: "14 days"
        },
        {
            question: "What is the inheritance pattern of beta-thalassemia?",
            options: ["Autosomal dominant", "Sex-linked recessive", "Sex-linked dominant", "Autosomal recessive"],
            answer: "Autosomal recessive"
        },
        {
            question: "What is the best diagnostic clue for acute bronchiolitis?",
            options: ["Clinical", "Laboratory", "Bronchoscopy", "Radiological"],
            answer: "Clinical"
        },
        {
            question: "Which of the following is the most dangerous?",
            options: ["Laryngomalacia", "Acute viral laryngitis", "Acute epiglottitis", "Midnight croup"],
            answer: "Acute epiglottitis"
        },
        {
            question: "Which of the following is a complication of hepatitis A?",
            options: ["Hepatocellular carcinoma", "Liver cirrhosis", "Chronic hepatitis", "Acute fulminant hepatitis"],
            answer: "Acute fulminant hepatitis"
        },
        {
            question: "Which of the following is correct regarding hepatitis C?",
            options: ["No treatment", "There is no treatment or vaccine", "No vaccine", "There is treatment and vaccine"],
            answer: "No vaccine"
        }
        ],
        tf: [
        {
            question: "Acute diarrhea is defined as diarrhea lasting fewer than 14 days.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Persistent diarrhea lasts more than 14 days.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Chronic diarrhea is generally defined as lasting more than one month.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Gastroenteritis always refers strictly to non-infectious diarrhea.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Rotavirus is a major viral cause of acute gastroenteritis in children.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Dysentery is characterized by the presence of blood in the stool.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Tenesmus means a feeling of incomplete evacuation or urgency to pass stool.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Lactose intolerance after gut injury can contribute to ongoing diarrhea if lactose is not reduced or removed.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Sodium bicarbonate is an acidic compound.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Hypokalemia can cause muscle weakness leading to abdominal distension.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In hypertonic dehydration, the tongue tends to be dry rather than overly moist.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Administering alkaline bicarbonate rapidly without attention to calcium/electrolytes can be associated with neuromuscular excitability/tetany in susceptible patients.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "All six signs in the severe dehydration column must be present to diagnose severe dehydration.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "In Plan A (no signs of dehydration), the child should be given extra fluids as tolerated and continue feeding.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In Plan A (no signs of dehydration), food and fluids should be withheld until diarrhea completely stops.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "A standard ORS packet is dissolved in 200 mL of water.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Moderate (some) dehydration is generally managed with oral rehydration therapy (75 mL/kg over 4–6 hours) in a clinic or health facility.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Severe dehydration is treated at home with oral fluids alone.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Antibiotics are routinely required for every case of acute watery diarrhea.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Hypovolemic shock can occur when fluid loss from diarrhea and vomiting becomes severe.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Complications of diarrhea can affect other organs and systems outside the gastrointestinal tract, such as the kidneys, circulation, acid-base balance, and nervous system.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Giving 100% oxygen always corrects hypoxia regardless of whether the underlying cause is respiratory or cardiac/circulatory.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Hepatitis A is a common disease.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Hepatitis A matters to healthcare providers.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "All cases of hepatitis are caused by viruses.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Autoimmune means the immune system attacks the body's own tissues.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Hepatotropic viruses target the liver specifically.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Non-hepatotropic viruses only infect the liver and never involve other organs.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Hepatitis A is transmitted via the fecal-oral route.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Bloodborne transmission is faster than the oral/fecal-oral route.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In hepatitis A, transmission can occur before jaundice becomes clinically obvious.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Good general hygiene is more effective than merely trying to avoid an already visibly ill person.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In jaundice/hepatitis, bilirubin levels are typically elevated.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "IgG is the primary marker used to diagnose acute/current hepatitis.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Chronic hepatitis A is common.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "The incubation period of hepatitis A is typically about one month.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Hepatitis A has a specific curative antiviral drug that works in every case.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Hepatitis A has a vaccine.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Fecal-oral transmission plays a role in spreading hepatitis A.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Hepatitis B is a DNA virus.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The incubation period of hepatitis B is three to six months.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Hepatitis B vaccine is mandatory.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Hepatitis D can infect and replicate on its own without hepatitis B.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "A predominance of lymphocytes in the blood count suggests a viral or tuberculosis etiology rather than a bacterial one.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A predominance of neutrophils suggests a bacterial etiology.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Gastroenteritis (diarrheal illnesses) is more common in winter than in summer.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Rotavirus is the most common cause of viral diarrhea in infants and young children.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Respiratory syncytial virus (RSV) is the most common cause of acute bronchiolitis.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Acute bronchiolitis is diagnosed primarily by bronchoscopy rather than clinical examination.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "The mainstays of treatment for acute bronchiolitis are humidified oxygen and hydration.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Antibiotics are the primary treatment for uncomplicated viral gastroenteritis in winter.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Bronchial asthma typically occurs in older children and is associated with a family history of allergy/atopy and response to bronchodilators, unlike acute bronchiolitis.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Viral respiratory inflammation in acute bronchiolitis is primarily mediated by lymphocytes rather than neutrophils.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Acute bronchiolitis primarily affects the large bronchi rather than the terminal bronchioles.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Feeding difficulty is an important clinical sign in an infant with acute bronchiolitis because breathing and sucking compete, and rapid breathing increases aspiration risk.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Routine antibiotics are indicated for uncomplicated viral acute bronchiolitis.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Dry oxygen should be avoided when giving oxygen therapy because it dries secretions and worsens airway obstruction.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Rhetorical emphasis on why asthma is considered an inflammatory disease.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Rhetorical emphasis on why calcium is helpful in mismatched blood transfusion.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Rhetorical emphasis on why atropine is used in vasovagal attacks.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Anemia is common in Egypt.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Erythropoiesis means the production of red blood cells.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In English/Latin medical terminology, embryo and fetus mean the exact same stage with no distinction.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "The switch from fetal hemoglobin to adult hemoglobin occurs around 6 months of age.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Chronic hemolytic anemias like thalassemia typically present with symptoms after 6 months of age.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A mature red blood cell contains a nucleus.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "A single hemoglobin number applies as the cutoff for anemia for every person regardless of age or sex.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Newborns have relatively high hemoglobin levels at birth.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Folic acid is found in green vegetables such as spinach.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Vitamin B12 is found primarily in animal-derived foods such as meat and liver, making strict vegans/vegetarians prone to B12 deficiency if not supplemented.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Iron deficiency is the only possible cause of microcytic hypochromic anemia.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Folic acid and vitamin B12 deficiencies cause megaloblastic (macrocytic) anemia.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "When treating iron deficiency anemia with iron, hemoglobin level is always the very first parameter to improve before mental function or appetite.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Pica (craving/eating non-nutritive substances such as dirt, ice, or paint/clay) can be associated with iron deficiency anemia.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "G6PD deficiency (favism) is inherited in an X-linked recessive pattern.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In severe anemia requiring transfusion, packed red blood cells are generally preferred over whole blood to avoid volume overload.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In hemolytic anemia, the elevated bilirubin is predominantly direct (conjugated) bilirubin rather than indirect (unconjugated) bilirubin.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Reticulocytes are immature red blood cells whose count rises when the bone marrow increases red blood cell production (such as in hemolysis).",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A father passes an X chromosome to his son.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "G6PD deficiency is more common in boys than in girls.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Girls who have one affected X chromosome and one normal X chromosome are typically carriers rather than manifesting full disease.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A person who is genetically normal and clinically normal is described as healthy.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A carrier has no genetic abnormality at all.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Hemolytic anemia is accurately defined simply as any breakdown of cells anywhere in the body.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Normal red blood cells have a lifespan of approximately 90 to 120 days.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A newborn normally has a higher hemoglobin level than an older child of three to four years.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Normal red blood cells have a biconcave disc shape rather than a spherical shape.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Hereditary spherocytosis is classically autosomal dominant in the majority of cases.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Beta-thalassemia major and sickle cell disease follow an autosomal recessive inheritance pattern.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Patients with transfusion-dependent thalassemia routinely need extra iron supplementation because their bodies lack iron.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Iron chelation therapy helps remove excess iron to protect organs such as the heart, liver, and endocrine glands.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Individuals with thalassemia trait (carriers) typically have elevated HbA2 on hemoglobin electrophoresis and usually do not have severe anemia or marked splenomegaly.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In uncomplicated red blood cell hemolysis, elevated bilirubin is predominantly indirect (unconjugated) rather than direct.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "When both parents are carriers of an autosomal recessive condition, each pregnancy carries a 25% (1 in 4) chance of an affected child.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Diarrhea is the passage of more than three soft stools per day.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Chronic diarrhea is diarrhea lasting more than three weeks.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Gastroenteritis means diarrhea due to intestinal infection.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Diarrhea due to an extra-intestinal cause is called 'Parenteral' diarrhea.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Viral diarrhea is caused by a virus invading the intestinal villous crypts.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Clinical signs of dehydration appear when fluid loss is less than 5% of body weight.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "In hypertonic dehydration, serum sodium is above 150 mEq/L.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Normal serum potassium (K) is less than 3 mEq/L.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Hypokalemia causes abdominal distension.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Metabolic acidosis is treated by IV sodium bicarbonate.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The patient drinks eagerly in some dehydration.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The patient is lethargic and floppy in severe dehydration.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Oral rehydration salts (ORS) are diluted in at least 200 mL of water, according to the specific product instructions.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Some dehydration is primarily treated with intravenous fluids as the first-line therapy.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Severe dehydration is treated with intravenous fluids at a total volume of 75 mL/kg.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "In diarrhea treatment, you must stop feeding.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Dysentery (bloody diarrhea) may be an indication for antimicrobial therapy.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Gastroenteritis may lead to the spread of infection outside the gastrointestinal tract.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Intussusception is a surgical complication associated with gastroenteritis.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Rheumatic carditis is pancarditis.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Rheumatic arthritis is migratory.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Sydenham chorea in acute rheumatic fever follows staphylococcal infection.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Arthralgia is a major criterion for rheumatic fever.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Two major criteria, or one major criterion plus two minor criteria, may be used to diagnose acute rheumatic fever when there is evidence of preceding streptococcal infection.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Steroids such as prednisone are given to treat rheumatic carditis.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Benzathine penicillin G at a dose of 1.2 million units is typically given to children weighing less than 27 kg.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "In rheumatic carditis, cardiac size is decreased.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "An enlarged, tender liver (hepatomegaly) can be a sign of heart failure.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Orthopnea is a manifestation of systemic venous congestion in heart failure.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Streptococcal skin infections are considered a main cause of rheumatic fever.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Rheumatic fever is frequently reported in children under 2 years old.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "There is a low incidence of rheumatic fever in children under 5 years old.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Arthritis is considered one of the minor criteria in the Modified Jones Criteria for diagnosing rheumatic fever.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "In the initial attack of rheumatic fever, one major manifestation alone is sufficient for diagnosis.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "In recurrent attacks of rheumatic fever, three minor manifestations alone without evidence of streptococcal infection are sufficient for diagnosis.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "A child weighing more than 27 kg should receive 600,000 IU of Benzathine Penicillin G for primary prevention of rheumatic fever.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Patients with no signs of dehydration are treated in the hospital.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Blood in the stool is one of the warning signs in Plan A.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Severe dehydration is treated with 75 ml of IV fluid.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Gastroenteritis is diarrhea due to an infectious etiology.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Viral diarrhea is caused by a virus that invades the villus crypt.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Dysenteric diarrhea is an indication for antimicrobial treatment.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Rheumatic fever occurs following Staphylococcus infection.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Two major criteria and two minor criteria are required to diagnose rheumatic fever.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Hepatitis A is transmitted through the placenta from mother to fetus.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Hepatitis B is independent from other viruses.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Hepatitis B can be transmitted through shared syringes.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Hepatitis A can cause chronic hepatitis and liver cirrhosis.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Lobar pneumonia is localized to one or more lung segments or lobes.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Stridor is an expiratory sound.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Acute epiglottitis is caused by Haemophilus influenzae.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Laryngomalacia occurs in older children.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Diarrhea is passing watery stool more than 3 times per day.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Gastroenteritis is caused by intestinal infection.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Acute diarrhea with no dehydration should be treated in the hospital.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Patients drink eagerly in some dehydration.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Intussusception is a surgical complication of gastroenteritis.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Disseminated intravascular coagulopathy can be caused by severe dehydration.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Hepatitis B and C can be transmitted through shared syringes, the placenta, and sexual contact.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Acute bronchiolitis is mainly caused by respiratory syncytial virus.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Lobar pneumonia is localized in a segment or part of the lung.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Prednisone is given to treat carditis.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "1,200,000 IU of Benzathine Penicillin is given to children weighing less than 27 kg.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Rheumatic fever is caused by staphylococcus.",
            options: ["True", "False"],
            answer: "False"
        }
        ]
    },
    pediatricSurgery: {
        mcq: [
        {
            question: "What is an infant called up to one month or 28 days of age?",
            options: ["Neonate (or newborn)", "Infant", "Toddler", "Preschool child"],
            answer: "Neonate (or newborn)"
        },
        {
            question: "What is a child called up to one year of age?",
            options: ["Neonate", "Infant", "Toddler", "Adolescent"],
            answer: "Infant"
        },
        {
            question: "What intestinal condition can develop when the small bowel descends and gets trapped inside the hernial sac in a complicated hernia?",
            options: ["Intestinal obstruction", "Peptic ulcer perforation", "Ulcerative colitis", "Celiac disease"],
            answer: "Intestinal obstruction"
        },
        {
            question: "What is the name of the hernia repair operation in adults?",
            options: ["Hernioplasty", "Herniotomy", "Appendectomy", "Fundoplication"],
            answer: "Hernioplasty"
        },
        {
            question: "What is the treatment of pediatric hernia?",
            options: ["Herniotomy (performed once diagnosed, rather than waiting or placing a mesh)", "Conservative observation for several years before operating", "Routine mesh hernioplasty in all infants", "Antibiotic therapy alone"],
            answer: "Herniotomy (performed once diagnosed, rather than waiting or placing a mesh)"
        },
        {
            question: "What does intestinal obstruction mean?",
            options: ["Complete or partial blockage preventing the normal passage of intestinal contents", "Inflammation of the gallbladder wall without stones", "Excessive absorption of water in the stomach", "Normal peristaltic movement of the colon"],
            answer: "Complete or partial blockage preventing the normal passage of intestinal contents"
        },
        {
            question: "How does a child with intestinal obstruction present?",
            options: ["Bilious or persistent vomiting, abdominal distension, abdominal pain, and constipation", "Isolated painless jaundice with dark urine only", "High-grade fever with a maculopapular rash and joint pain", "Dysuria and flank pain without gastrointestinal symptoms"],
            answer: "Bilious or persistent vomiting, abdominal distension, abdominal pain, and constipation"
        },
        {
            question: "What does neonatal intestinal obstruction mean?",
            options: ["Intestinal obstruction occurring in the neonatal period (first 28 days of life), often congenital", "Intestinal obstruction occurring exclusively in adults over 60 years old", "Temporary post-operative ileus in elderly patients", "Gastroesophageal reflux in school-aged children"],
            answer: "Intestinal obstruction occurring in the neonatal period (first 28 days of life), often congenital"
        },
        {
            question: "What does the term \"esophagus\" mean?",
            options: ["Food pipe connecting pharynx to stomach (esophagus)", "Windpipe connecting larynx to bronchi", "Large bowel", "Spleen"],
            answer: "Food pipe connecting pharynx to stomach (esophagus)"
        },
        {
            question: "What is the first part of the small intestine following the stomach?",
            options: ["Duodenum", "Jejunum", "Ileum", "Sigmoid colon"],
            answer: "Duodenum"
        },
        {
            question: "What comes after the duodenum?",
            options: ["Jejunum", "Cecum", "Rectum", "Anal canal"],
            answer: "Jejunum"
        },
        {
            question: "What comes after the jejunum?",
            options: ["Ileum", "Pylorus", "Esophagus", "Transverse colon"],
            answer: "Ileum"
        },
        {
            question: "What comes after the ileum?",
            options: ["Cecum and ascending colon (large intestine)", "Stomach", "Duodenum", "Gallbladder"],
            answer: "Cecum and ascending colon (large intestine)"
        },
        {
            question: "What does intestinal obstruction mean in terms of bowel passage?",
            options: ["Interruption or blockage of the passage of intestinal contents along the gastrointestinal tract", "Acceleration of stool transit through the small bowel", "Hypersecretion of gastric acid into the esophagus", "Enlargement of mesenteric lymph nodes without luminal narrowing"],
            answer: "Interruption or blockage of the passage of intestinal contents along the gastrointestinal tract"
        },
        {
            question: "What are the causes of intestinal obstruction?",
            options: ["Congenital atresia or stenosis, annular pancreas, meconium ileus, malrotation/volvulus, intussusception, or Hirschsprung disease", "Iron deficiency anemia and vitamin D deficiency alone", "Acute otitis media and streptococcal pharyngitis", "Benign prostatic hyperplasia and nephrolithiasis"],
            answer: "Congenital atresia or stenosis, annular pancreas, meconium ileus, malrotation/volvulus, intussusception, or Hirschsprung disease"
        },
        {
            question: "What are the four cardinal signs of intestinal obstruction?",
            options: ["Vomiting, abdominal distension, abdominal pain, and constipation", "Fever, cough, hemoptysis, and chest pain", "Ascites, spider nevi, palmar erythema, and gynecomastia", "Polyuria, polydipsia, polyphagia, and weight loss"],
            answer: "Vomiting, abdominal distension, abdominal pain, and constipation"
        },
        {
            question: "What is the first resuscitation/supportive step for a child presenting with intestinal obstruction (such as duodenal obstruction)?",
            options: ["Insert a Ryle (nasogastric) tube, establish an intravenous (IV) line for fluids/electrolytes, and place a catheter (resuscitation)", "Immediately discharge the child home on oral antacids", "Start a high-fiber solid diet immediately", "Perform physical therapy before any stabilization"],
            answer: "Insert a Ryle (nasogastric) tube, establish an intravenous (IV) line for fluids/electrolytes, and place a catheter (resuscitation)"
        },
        {
            question: "Why is a Ryle (nasogastric) tube inserted in a child with frequent vomiting due to intestinal obstruction?",
            options: ["To decompress the stomach and reduce the risk of aspiration and pneumonia", "To measure blood pressure in the lower limbs", "To replace arterial blood gas sampling", "To treat urinary tract infection"],
            answer: "To decompress the stomach and reduce the risk of aspiration and pneumonia"
        },
        {
            question: "What are the causes of colonic obstruction?",
            options: ["Atresia/stenosis, Hirschsprung disease, intussusception (typically in older infants/toddlers), or volvulus", "Viral conjunctivitis and allergic rhinitis", "Osteoarthritis of the knee and gout", "Hypothyroidism and Addison disease"],
            answer: "Atresia/stenosis, Hirschsprung disease, intussusception (typically in older infants/toddlers), or volvulus"
        },
        {
            question: "What is Hirschsprung disease?",
            options: ["A congenital motility disorder characterized by absence of ganglion cells (aganglionosis) in the distal bowel wall leading to functional obstruction", "An autoimmune blistering skin disease of the palms and soles", "A parasitic infection of the liver caused by schistosomiasis", "A demyelinating disease of the central nervous system"],
            answer: "A congenital motility disorder characterized by absence of ganglion cells (aganglionosis) in the distal bowel wall leading to functional obstruction"
        },
        {
            question: "Which part of the bowel is affected by the absence of ganglion cells in Hirschsprung disease?",
            options: ["Starting from the anal canal/rectum (and extending proximally for a variable distance such as the sigmoid colon)", "Limited strictly to the gallbladder and cystic duct", "Limited strictly to the esophagus above the cricopharyngeus", "Limited strictly to the renal pelvis and ureters"],
            answer: "Starting from the anal canal/rectum (and extending proximally for a variable distance such as the sigmoid colon)"
        },
        {
            question: "What are enteric ganglion cells responsible for in the bowel?",
            options: ["Coordinated relaxation (and motility/peristalsis) allowing opening of the lumen and passage of contents", "Production of red blood cells in bone marrow", "Secretion of insulin by pancreatic beta cells", "Filtration of plasma in renal glomeruli"],
            answer: "Coordinated relaxation (and motility/peristalsis) allowing opening of the lumen and passage of contents"
        },
        {
            question: "What is the initial clinical step when evaluating a child with suspected Hirschsprung disease or intestinal obstruction?",
            options: ["Perform a thorough clinical examination (general status, hydration, vital signs, abdominal examination, and gentle per-rectal/digital examination)", "Skip physical examination and prescribe long-term corticosteroids empirically", "Perform an electrocardiogram only", "Advise fasting for two weeks without IV fluids"],
            answer: "Perform a thorough clinical examination (general status, hydration, vital signs, abdominal examination, and gentle per-rectal/digital examination)"
        },
        {
            question: "What radiological imaging is ordered to evaluate suspected intestinal obstruction or Hirschsprung disease?",
            options: ["Plain abdominal X-ray and contrast enema (such as barium enema, after proper preparation/indications)", "Chest CT angiography for pulmonary embolism only", "Brain MRI with gadolinium", "Dual-energy X-ray absorptiometry (DEXA) scan of the hip"],
            answer: "Plain abdominal X-ray and contrast enema (such as barium enema, after proper preparation/indications)"
        },
        {
            question: "What are the findings on a plain abdominal X-ray in intestinal obstruction?",
            options: ["Dilated bowel loops and multiple air-fluid levels", "Normal bowel gas pattern with a single rib fracture", "Calcified gallstones in the right upper quadrant only", "Pneumothorax in the left hemithorax"],
            answer: "Dilated bowel loops and multiple air-fluid levels"
        },
        {
            question: "How is a child with Hirschsprung disease managed?",
            options: ["Resuscitate and stabilize first (IV fluids, electrolytes, antibiotics if indicated, decompression/enemas); if unstable, sick, dehydrated, septic, or underweight (<8 kg), perform a temporary stoma (colostomy) first, or if stable and >8 kg with good general condition, perform definitive pull-through surgery (such as abdominoperineal pull-through) after bowel preparation", "Treat exclusively with oral antihistamines for one month", "Manage solely with bed rest without addressing obstruction or sepsis", "Perform appendectomy alone without examining the colon or rectum"],
            answer: "Resuscitate and stabilize first (IV fluids, electrolytes, antibiotics if indicated, decompression/enemas); if unstable, sick, dehydrated, septic, or underweight (<8 kg), perform a temporary stoma (colostomy) first, or if stable and >8 kg with good general condition, perform definitive pull-through surgery (such as abdominoperineal pull-through) after bowel preparation"
        },
        {
            question: "Does anyone have any question?",
            options: ["Ask about any unclear point regarding neonatal obstruction, Hirschsprung pathology, diagnostics, or management", "No questions remain and the session is concluded", "Request a unrelated cardiology lecture", "Ask to skip review of the next topic"],
            answer: "Ask about any unclear point regarding neonatal obstruction, Hirschsprung pathology, diagnostics, or management"
        },
        {
            question: "What are the possible openings in the vestibule in a rectovestibular fistula?",
            options: ["Three openings (urethra, vagina, and fistula)", "One opening only", "Four openings", "Zero openings"],
            answer: "Three openings (urethra, vagina, and fistula)"
        },
        {
            question: "What is the most common type of anorectal malformation in females?",
            options: ["Rectovestibular fistula", "Rectourethral fistula", "Rectobladder neck fistula", "Congenital cloaca"],
            answer: "Rectovestibular fistula"
        },
        {
            question: "Which chromosomal abnormality is associated with Down syndrome?",
            options: ["Trisomy 21", "Trisomy 13", "Monosomy X (Turner syndrome)", "Trisomy 18"],
            answer: "Trisomy 21"
        },
        {
            question: "What is the most common type of anorectal malformation in males?",
            options: ["Rectourethral fistula", "Rectovestibular fistula", "Congenital cloaca", "Rectal stenosis alone"],
            answer: "Rectourethral fistula"
        },
        {
            question: "How many copies of chromosome 21 are typically present in Trisomy 21 (Down syndrome)?",
            options: ["Three copies instead of two", "One copy instead of two", "Five copies instead of two", "Two normal copies with no extra chromosome"],
            answer: "Three copies instead of two"
        },
        {
            question: "Which investigation might be performed in a child with anorectal malformation?",
            options: ["Invertogram", "Chest CT for tuberculosis", "Brain MRI with contrast", "Bone mineral density scan"],
            answer: "Invertogram"
        },
        {
            question: "What does the term \"invert\" mean?",
            options: ["Inverted or upside down", "Dilated or widened", "Calcified or hardened", "Translucent or clear"],
            answer: "Inverted or upside down"
        },
        {
            question: "Why is a coin placed at the normal anal site during an invertogram?",
            options: ["To mark the normal anal position and measure the distance between the distal bowel gas in the rectum and the anal site to classify high vs. low anomaly", "To treat constipation mechanically", "To block X-ray radiation to the abdomen", "To measure patient body weight"],
            answer: "To mark the normal anal position and measure the distance between the distal bowel gas in the rectum and the anal site to classify high vs. low anomaly"
        },
        {
            question: "What is the distance cutoff used to differentiate low from high anorectal malformation on an invertogram?",
            options: ["1 to 2 cm (2 cm cutoff)", "10 to 12 cm", "20 to 25 cm", "0.1 to 0.2 mm"],
            answer: "1 to 2 cm (2 cm cutoff)"
        },
        {
            question: "What is the name of the single-stage definitive posterior sagittal operation for low anorectal malformation (1–2 cm)?",
            options: ["Posterior sagittal anorectoplasty (PSARP)", "Appendectomy", "Cholecystectomy", "Nephrectomy"],
            answer: "Posterior sagittal anorectoplasty (PSARP)"
        },
        {
            question: "What does PSARP stand for?",
            options: ["Posterior sagittal anorectoplasty", "Pediatric surgical abdominal resection procedure", "Peritoneal shunt and rectal pouch repair", "Proximal sigmoid anastomotic reconstruction procedure"],
            answer: "Posterior sagittal anorectoplasty"
        },
        {
            question: "What is the recommended procedure if the distance between the rectum and the skin is greater than 2 cm on an invertogram?",
            options: ["Perform a temporary colostomy (such as sigmoid colostomy) first", "Discharge the infant without intervention", "Give oral laxatives only and wait six months", "Perform a tonsillectomy"],
            answer: "Perform a temporary colostomy (such as sigmoid colostomy) first"
        },
        {
            question: "How is bowel control (continence) after PSARP for a low anomaly (1–2 cm)?",
            options: ["Good/excellent", "Completely absent in all cases", "Always worse than high anomalies", "Impossible to assess"],
            answer: "Good/excellent"
        },
        {
            question: "What does the term \"colostomy\" mean?",
            options: ["Bringing the colon out to the abdominal wall (stoma) to divert stool externally", "Removing the entire small intestine and stomach", "Narrowing the esophagus with a stent", "Inserting a pacemaker into the colon"],
            answer: "Bringing the colon out to the abdominal wall (stoma) to divert stool externally"
        },
        {
            question: "Why might a sigmoid colostomy be performed even in a child who has a low anomaly with good prognosis?",
            options: ["Because of associated anomalies (such as VACTERL anomalies) or poor general condition/unfitness for immediate definitive repair", "Because low anomalies never require any surgical correction", "To increase dehydration and electrolyte loss", "Because colostomy is always permanent in low anomalies"],
            answer: "Because of associated anomalies (such as VACTERL anomalies) or poor general condition/unfitness for immediate definitive repair"
        },
        {
            question: "What does the term \"trachea\" mean?",
            options: ["Windpipe (trachea)", "Food pipe (esophagus)", "Urinary bladder", "Liver"],
            answer: "Windpipe (trachea)"
        },
        {
            question: "Which investigation is used to evaluate associated cardiac anomalies in a child with anorectal malformation (VACTERL association)?",
            options: ["Echocardiography", "Electroencephalography (EEG)", "Audiometry", "Spirometry"],
            answer: "Echocardiography"
        },
        {
            question: "What is the prognosis for anal continence in congenital cloaca with a long common channel (>3 cm)?",
            options: ["Poor / high risk of fecal incontinence (often requiring permanent stoma after urinary and genital reconstruction)", "Guaranteed 100% continence without muscle development", "Self-resolving without any surgery", "Unrelated to pelvic floor muscles"],
            answer: "Poor / high risk of fecal incontinence (often requiring permanent stoma after urinary and genital reconstruction)"
        },
        {
            question: "What is the most common complication after PSARP (posterior sagittal anorectoplasty)?",
            options: ["Wound dehiscence", "Acute myocardial infarction", "Optic neuritis", "Patellar dislocation"],
            answer: "Wound dehiscence"
        },
        {
            question: "Is intussusception congenital (present at birth) or acquired later in childhood?",
            options: ["Acquired later in childhood (not congenital)", "Always congenital at birth", "Exclusively present in newborns under 24 hours old", "A hereditary single-gene disorder present at birth"],
            answer: "Acquired later in childhood (not congenital)"
        },
        {
            question: "What does the term \"propulsive movement\" mean?",
            options: ["Forward peristaltic contraction propelling intestinal contents distally", "Backward regurgitation of bile into the lungs", "Complete paralysis of smooth muscle", "Random vibration without transit"],
            answer: "Forward peristaltic contraction propelling intestinal contents distally"
        },
        {
            question: "What does the term \"weaning\" mean?",
            options: ["Gradually introducing solid/semi-solid complementary foods alongside milk feeding", "Stopping all fluids completely", "Applying a plaster cast to the leg", "Measuring blood sugar after fasting"],
            answer: "Gradually introducing solid/semi-solid complementary foods alongside milk feeding"
        },
        {
            question: "In which season are gastroenteritis and related conditions more common in children?",
            options: ["Summer", "Winter", "Equally in all seasons without seasonal variation", "Only during eclipses"],
            answer: "Summer"
        },
        {
            question: "What is the peak age for intussusception?",
            options: ["4 to 9 months of age", "15 to 20 years of age", "First 12 hours of life", "Over 70 years of age"],
            answer: "4 to 9 months of age"
        },
        {
            question: "What does gastroenteritis cause in terms of bowel motility?",
            options: ["Diarrhea and increased/hyperactive bowel motility", "Complete absence of bowel sounds forever", "Calcification of the stomach wall", "Shrinkage of the spleen"],
            answer: "Diarrhea and increased/hyperactive bowel motility"
        },
        {
            question: "In a child with intussusception, do the two telescoping bowel segments cause intestinal obstruction?",
            options: ["Yes, intestinal obstruction", "No, never causes obstruction", "Only causes urinary obstruction without bowel involvement", "Only affects the nasal passages"],
            answer: "Yes, intestinal obstruction"
        },
        {
            question: "What are the lymph nodes in the mesentery of the bowel called?",
            options: ["Mesenteric lymph nodes", "Cervical lymph nodes", "Axillary lymph nodes", "Popliteal lymph nodes"],
            answer: "Mesenteric lymph nodes"
        },
        {
            question: "What are the cardinal signs of intestinal obstruction?",
            options: ["Vomiting, abdominal distension, abdominal pain, and absolute constipation", "Rash, joint swelling, and hair loss", "Double vision, tinnitus, and tremor", "Hoarseness, nasal congestion, and sneezing"],
            answer: "Vomiting, abdominal distension, abdominal pain, and absolute constipation"
        },
        {
            question: "What is the first step in managing a child diagnosed with intussusception and intestinal obstruction?",
            options: ["Start initial resuscitation/supportive measures first (IV fluids, antibiotics, nasogastric/Ryle tube decompression)", "Go straight to surgery without fluids or decompression", "Send the child home with no treatment", "Give a large oral meal immediately"],
            answer: "Start initial resuscitation/supportive measures first (IV fluids, antibiotics, nasogastric/Ryle tube decompression)"
        },
        {
            question: "How is the risk level assessed in a child with intussusception after resuscitation?",
            options: ["It depends on clinical assessment (risk assessment: duration of symptoms, vital signs/shock/dehydration, abdominal exam for guarding/rigidity, labs like WBC/CRP, and red currant jelly stool)", "Every child is automatically non-risk regardless of peritonitis or shock", "Every child is automatically in septic shock", "Risk cannot be assessed"],
            answer: "It depends on clinical assessment (risk assessment: duration of symptoms, vital signs/shock/dehydration, abdominal exam for guarding/rigidity, labs like WBC/CRP, and red currant jelly stool)"
        },
        {
            question: "What is the appropriate management for an uncomplicated (non-high-risk) child with intussusception?",
            options: ["Perform non-operative reduction (pneumatic/air or hydrostatic reduction under guidance, after preparation/setting)", "Leave the child in the ward with no treatment", "Discharge home immediately without reduction or surgery", "Perform a craniotomy"],
            answer: "Perform non-operative reduction (pneumatic/air or hydrostatic reduction under guidance, after preparation/setting)"
        },
        {
            question: "What is the diagnostic ultrasound sign of intussusception resembling an archery target?",
            options: ["Target sign", "Butterfly sign", "Apple-core sign", "String sign"],
            answer: "Target sign"
        },
        {
            question: "What is the second diagnostic ultrasound sign of intussusception resembling a kidney?",
            options: ["Pseudokidney sign", "Mercedes-Benz sign", "Double-bubble sign", "Bat-wing sign"],
            answer: "Pseudokidney sign"
        },
        {
            question: "Why is a general examination of the newborn right after delivery (whether normal or cesarean) so important?",
            options: ["To check for any congenital anomalies, examine the anal opening and testes/scrotum, and record findings in the medical record", "To check blood pressure only", "To delay checking the baby until adulthood", "To avoid keeping a medical record"],
            answer: "To check for any congenital anomalies, examine the anal opening and testes/scrotum, and record findings in the medical record"
        },
        {
            question: "Where do the testes originally develop before descending along their normal path?",
            options: ["Near the kidneys / retroperitoneal / abdominal area (inferior to the kidneys) before descending through the inguinal canal into the scrotum", "Inside the lungs", "Inside the skull", "Inside the heart"],
            answer: "Near the kidneys / retroperitoneal / abdominal area (inferior to the kidneys) before descending through the inguinal canal into the scrotum"
        },
        {
            question: "Why is the scrotum located outside the body cavity with a lower temperature than core body temperature?",
            options: ["Because a slightly lower temperature than core body temperature is suitable for normal testicular function, hormone production (such as testosterone), and spermatogenesis", "Because high core body temperature improves sperm production", "Because the scrotum has no role in temperature regulation", "Because bone marrow is produced inside the scrotum"],
            answer: "Because a slightly lower temperature than core body temperature is suitable for normal testicular function, hormone production (such as testosterone), and spermatogenesis"
        },
        {
            question: "What is an ascending testis?",
            options: ["A testis that was present normally in the scrotum at birth and later moved/ascended upward (either congenitally or acquired, such as after inguinal hernia repair due to fibrosis/adhesions)", "A testis that never formed", "A testis located inside the stomach", "A condition that only affects the eyes"],
            answer: "A testis that was present normally in the scrotum at birth and later moved/ascended upward (either congenitally or acquired, such as after inguinal hernia repair due to fibrosis/adhesions)"
        },
        {
            question: "What is a retractile testis (false undescended testis)?",
            options: ["A testis that moves up and down due to cremasteric muscle contraction (such as with fear or cold), is palpable in the scrotum or can be brought down to the bottom of the scrotum, and does not usually need surgery", "A testis that is always absent from birth", "A malignant tumor of the liver", "A condition treated with antibiotics alone for a year"],
            answer: "A testis that moves up and down due to cremasteric muscle contraction (such as with fear or cold), is palpable in the scrotum or can be brought down to the bottom of the scrotum, and does not usually need surgery"
        },
        {
            question: "At what age is surgical intervention typically performed for a true undescended testis?",
            options: ["Around 6 months of age", "At 30 years of age", "Only after retirement", "In the first minute of life without evaluation"],
            answer: "Around 6 months of age"
        },
        {
            question: "What are the main risks if an undescended testis is left untreated inside the abdomen or high up?",
            options: ["Torsion (twisting/ischemia), atrophy (shrinking/death of testicular tissue), and malignant transformation over time (such as seminoma)", "Improved vision and hearing", "Growth of extra teeth", "Lowering of blood sugar"],
            answer: "Torsion (twisting/ischemia), atrophy (shrinking/death of testicular tissue), and malignant transformation over time (such as seminoma)"
        },
        {
            question: "What is the name of the surgical procedure that brings the testis down and fixes it in the scrotum?",
            options: ["Orchiopexy", "Appendectomy", "Tonsillectomy", "Splenectomy"],
            answer: "Orchiopexy"
        },
        {
            question: "What approach is used when a testis is impalpable or inside the abdomen to find it and determine whether it is present or atrophic?",
            options: ["Laparoscopic exploration", "Dental X-ray", "Electrocardiogram (ECG)", "Otoscopy"],
            answer: "Laparoscopic exploration"
        },
        {
            question: "What is the older operation that divides/ligates the testicular vessels and relies on collateral blood supply (such as along the vas deferens) to bring a high testis down?",
            options: ["Fowler-Stephens procedure", "Cataract extraction", "Knee replacement", "Thyroidectomy"],
            answer: "Fowler-Stephens procedure"
        },
        {
            question: "What is the difference between the vas deferens and the testicular vessels?",
            options: ["The vas deferens carries sperm (and bilateral division causes infertility), while the testicular vessels supply blood to the testis", "Both carry bile from the gallbladder", "Neither has any role in reproduction or blood supply", "The vas deferens pumps blood to the brain"],
            answer: "The vas deferens carries sperm (and bilateral division causes infertility), while the testicular vessels supply blood to the testis"
        },
        {
            question: "How is Type A described in the lecture?",
            options: ["Esophageal atresia without a fistula (upper and lower esophageal pouches separated, no connection to the trachea)", "Two fistulas only with a completely normal esophagus", "A condition limited to adults over age 50", "Complete absence of the heart"],
            answer: "Esophageal atresia without a fistula (upper and lower esophageal pouches separated, no connection to the trachea)"
        },
        {
            question: "How is Type B described in the lecture?",
            options: ["Esophageal atresia with a proximal tracheoesophageal fistula (connecting the upper pouch to the trachea)", "Normal swallowing with no upper pouch", "A fistula between the stomach and the knee", "Absence of the left kidney only"],
            answer: "Esophageal atresia with a proximal tracheoesophageal fistula (connecting the upper pouch to the trachea)"
        },
        {
            question: "How is Type H described in the lecture?",
            options: ["An H-shaped fistula (a single fistula connecting a continuous/non-atretic esophagus to the trachea)", "Complete absence of both lungs", "A tumor of the thyroid gland", "A tear of the Achilles tendon"],
            answer: "An H-shaped fistula (a single fistula connecting a continuous/non-atretic esophagus to the trachea)"
        },
        {
            question: "How is the Shahat two-stage technique described?",
            options: ["A two-stage procedure (about 3 months apart) that preserves the spermatic cord/vessels and vas deferens while gradually lengthening/bringing the testis down into the scrotum", "A single-stage procedure that removes both kidneys", "A non-surgical dietary plan", "A procedure performed on the ear"],
            answer: "A two-stage procedure (about 3 months apart) that preserves the spermatic cord/vessels and vas deferens while gradually lengthening/bringing the testis down into the scrotum"
        },
        {
            question: "At what age does congenital hypertrophic pyloric stenosis typically present in infants?",
            options: ["Around 4 to 6 weeks of age (about 1 to 1.5 months after birth)", "At 18 years of age", "At 65 years of age", "During adolescence only"],
            answer: "Around 4 to 6 weeks of age (about 1 to 1.5 months after birth)"
        },
        {
            question: "Is vomiting in pyloric stenosis typically non-bilious (yellowish/acidic stomach contents without bile) or bilious?",
            options: ["Non-bilious (above the ampulla of Vater / bile duct opening in the second part of the duodenum)", "Always green/bilious from birth", "Fecal vomiting only", "Coughing up blood only"],
            answer: "Non-bilious (above the ampulla of Vater / bile duct opening in the second part of the duodenum)"
        },
        {
            question: "What classic force/pattern of vomiting is described in pyloric stenosis?",
            options: ["Projectile vomiting", "Mild drooling only", "Vomiting only after exercising at age 10", "No vomiting at all"],
            answer: "Projectile vomiting"
        },
        {
            question: "What abdominal mass may be palpated in pyloric stenosis?",
            options: ["An \"olive-like\" mass in the right upper quadrant / epigastric region", "A mass in the ankle", "A mass inside the eye", "A mass on the scalp"],
            answer: "An \"olive-like\" mass in the right upper quadrant / epigastric region"
        },
        {
            question: "Which direction does visible gastric peristalsis move across the upper abdomen in pyloric stenosis?",
            options: ["From left to right", "From right to left only", "Vertically from the neck to the feet", "There is no movement at all"],
            answer: "From left to right"
        },
        {
            question: "Which ultrasound measurement indicates pyloric muscle hypertrophy (thickening) in pyloric stenosis?",
            options: ["Pyloric muscle thickness greater than 4 mm", "Muscle thickness less than 0.01 mm", "Thickness of 50 cm", "Heart rate greater than 200 bpm"],
            answer: "Pyloric muscle thickness greater than 4 mm"
        },
        {
            question: "Which ultrasound measurement indicates elongation of the pyloric channel in pyloric stenosis?",
            options: ["Pyloric channel length greater than 16 mm", "Channel length less than 0.1 mm", "Length of 100 cm", "Length of 1 micrometer"],
            answer: "Pyloric channel length greater than 16 mm"
        },
        {
            question: "What acid-base and electrolyte disturbance occurs with persistent vomiting of gastric acid (HCl) and fluid loss in pyloric stenosis?",
            options: ["Hypochloremic, hypokalemic metabolic alkalosis (with dehydration)", "Respiratory acidosis with hyperkalemia only", "Severe hyperchloremia only", "No electrolyte or acid-base change ever occurs"],
            answer: "Hypochloremic, hypokalemic metabolic alkalosis (with dehydration)"
        },
        {
            question: "What is the first management priority before taking a dehydrated infant with pyloric stenosis to the operating room?",
            options: ["Resuscitation and correction of dehydration, electrolytes, and acid-base imbalance (IV fluids, potassium once urine output is established, and nasogastric/Ryle tube decompression if needed)", "Immediate surgery without checking hydration or electrolytes", "Discharging the infant home with no fluids", "Giving solid food immediately before anesthesia"],
            answer: "Resuscitation and correction of dehydration, electrolytes, and acid-base imbalance (IV fluids, potassium once urine output is established, and nasogastric/Ryle tube decompression if needed)"
        },
        {
            question: "What is the standard surgical operation for pyloric stenosis?",
            options: ["Ramstedt pyloromyotomy (splitting the thickened pyloric muscle longitudinally down to the submucosa without opening the mucosa)", "Complete gastrectomy and liver transplant", "Appendectomy", "Cholecystectomy"],
            answer: "Ramstedt pyloromyotomy (splitting the thickened pyloric muscle longitudinally down to the submucosa without opening the mucosa)"
        },
        {
            question: "What is a hernia?",
            options: ["Protrusion of an organ or tissue through an abnormal opening or weak point in the wall of the cavity containing it", "Inflammation of the peritoneal lining without tissue displacement", "Complete absence of the abdominal wall muscles at birth", "Accumulation of fluid inside the pleural cavity"],
            answer: "Protrusion of an organ or tissue through an abnormal opening or weak point in the wall of the cavity containing it"
        },
        {
            question: "What is a hernia in general?",
            options: ["Protrusion/ herniation of an organ or tissue through an opening (orifice) or defect in the wall containing it", "Complete removal of the lungs", "Inflammation of the eyelids only", "A fracture of the femur"],
            answer: "Protrusion/ herniation of an organ or tissue through an opening (orifice) or defect in the wall containing it"
        },
        {
            question: "What does the diaphragm separate in the body?",
            options: ["The abdominal cavity from the thoracic (chest) cavity", "The left eye from the right eye", "The stomach from the esophagus only", "The kidneys from the bladder"],
            answer: "The abdominal cavity from the thoracic (chest) cavity"
        },
        {
            question: "How many normal openings (orifices) are typically present in the diaphragm?",
            options: ["Three normal orifices (for the inferior vena cava, aorta, and esophagus)", "Ten openings", "Zero openings", "Six openings"],
            answer: "Three normal orifices (for the inferior vena cava, aorta, and esophagus)"
        },
        {
            question: "What is the congenital diaphragmatic hernia located in the anterior part of the diaphragm?",
            options: ["Morgagni hernia", "Bochdalek hernia", "Inguinal hernia", "Umbilical hernia"],
            answer: "Morgagni hernia"
        },
        {
            question: "What is the congenital diaphragmatic hernia located in the posterior part of the diaphragm?",
            options: ["Bochdalek hernia", "Morgagni hernia", "Femoral hernia", "Incisional hernia"],
            answer: "Bochdalek hernia"
        },
        {
            question: "Why do infants with a large congenital diaphragmatic hernia often present with severe respiratory distress right after birth?",
            options: ["Because abdominal contents (such as stomach, liver, spleen, or intestines) herniate into the chest cavity, compressing the lung(s) and impairing lung development", "Because the infant has no diaphragm at all", "Because of high blood sugar only", "Because the baby cries too loudly"],
            answer: "Because abdominal contents (such as stomach, liver, spleen, or intestines) herniate into the chest cavity, compressing the lung(s) and impairing lung development"
        },
        {
            question: "What is pulmonary hypoplasia in the context of congenital diaphragmatic hernia?",
            options: ["Underdevelopment of the lung tissue due to compression/space limitation in utero", "Overgrowth of the nasal bones", "Excess hair growth on the chest", "Normal full-sized lungs in every patient"],
            answer: "Underdevelopment of the lung tissue due to compression/space limitation in utero"
        },
        {
            question: "What serious vascular complication can occur when herniated contents compress the lung and pulmonary blood vessels?",
            options: ["Pulmonary hypertension", "Hypotension only in the toes", "Cataracts", "Constipation alone"],
            answer: "Pulmonary hypertension"
        },
        {
            question: "Why is pulmonary hypertension considered so critical/fatal in congenital diaphragmatic hernia?",
            options: ["Because high pressure in the pulmonary circulation severely impairs oxygenation and circulation and can be fatal if uncontrolled", "Because it lowers heart rate to zero permanently", "Because it makes the baby taller immediately", "Because it only affects fingernails"],
            answer: "Because high pressure in the pulmonary circulation severely impairs oxygenation and circulation and can be fatal if uncontrolled"
        },
        {
            question: "On physical examination of a newborn with a large left-sided congenital diaphragmatic hernia, what may be noticed about the abdomen?",
            options: ["A scaphoid (sunken/flat) abdomen because abdominal contents have moved into the chest", "Massive abdominal swelling in all cases", "Green skin across the entire abdomen", "Complete absence of skin"],
            answer: "A scaphoid (sunken/flat) abdomen because abdominal contents have moved into the chest"
        },
        {
            question: "What may be heard on auscultation of the chest if bowel loops are present in the thoracic cavity?",
            options: ["Bowel sounds in the chest and shifted/unequal breath or heart sounds", "Only normal silence with no heart or lung sounds", "Clicking in the knee joint", "Gurgling in the ear canal only"],
            answer: "Bowel sounds in the chest and shifted/unequal breath or heart sounds"
        },
        {
            question: "Which imaging study helps confirm the diagnosis by showing abdominal contents/bowel loops or air-filled loops in the chest?",
            options: ["Chest and abdominal X-ray (chest X-ray / thoracoabdominal X-ray)", "Dental X-ray", "Hand X-ray for bone age", "Eye ultrasound"],
            answer: "Chest and abdominal X-ray (chest X-ray / thoracoabdominal X-ray)"
        },
        {
            question: "Why is bag-mask ventilation generally avoided or used with caution in favor of controlled airway management/ventilation strategies in suspected congenital diaphragmatic hernia?",
            options: ["Because forcing air/gas into the stomach and herniated bowel can distend the bowel in the chest and worsen lung compression", "Because air cures the diaphragmatic defect immediately", "Because masks are not available in hospitals", "Because it decreases stomach size"],
            answer: "Because forcing air/gas into the stomach and herniated bowel can distend the bowel in the chest and worsen lung compression"
        },
        {
            question: "Why is a nasogastric (Ryle) tube placed for decompression in congenital diaphragmatic hernia?",
            options: ["To decompress the stomach and reduce gas/fluid distension pressing on the lungs", "To feed solid food immediately", "To measure blood pressure", "To splint the arm"],
            answer: "To decompress the stomach and reduce gas/fluid distension pressing on the lungs"
        },
        {
            question: "Why is echocardiography performed before surgical repair in congenital diaphragmatic hernia?",
            options: ["To evaluate the degree of pulmonary hypertension and cardiac status/function", "To check vision acuity", "To measure kidney stones", "To test hearing thresholds"],
            answer: "To evaluate the degree of pulmonary hypertension and cardiac status/function"
        },
        {
            question: "Is congenital diaphragmatic hernia treated as a medical stabilization priority first before definitive surgical repair?",
            options: ["Yes; stabilizing oxygenation, ventilation, vital signs, and pulmonary hypertension first before operative repair", "No; never stabilize before surgery under any circumstances", "No; surgery is never needed in any case", "It is cured only by drinking water"],
            answer: "Yes; stabilizing oxygenation, ventilation, vital signs, and pulmonary hypertension first before operative repair"
        },
        {
            question: "What does surgical repair of a diaphragmatic hernia involve?",
            options: ["Returning (reducing) the herniated abdominal contents back into the abdominal cavity and closing/repairing the diaphragmatic defect", "Removing the entire diaphragm permanently", "Transplanting a new head", "Cutting the optic nerve"],
            answer: "Returning (reducing) the herniated abdominal contents back into the abdominal cavity and closing/repairing the diaphragmatic defect"
        },
        {
            question: "Why is a chest tube placed after thoracic/diaphragmatic repair?",
            options: ["To drain air/fluid and help re-expand the lung while monitoring the pleural space", "To give oral medications", "To tie the umbilical cord", "To measure height"],
            answer: "To drain air/fluid and help re-expand the lung while monitoring the pleural space"
        },
        {
            question: "What is esophageal atresia (EA)?",
            options: ["A congenital condition in which the esophagus is interrupted/closed (atretic) rather than forming a continuous tube to the stomach", "A temporary enlargement of the gallbladder after meals", "An acquired fracture of the collarbone in adolescents", "Inflammation of the outer ear canal only"],
            answer: "A congenital condition in which the esophagus is interrupted/closed (atretic) rather than forming a continuous tube to the stomach"
        },
        {
            question: "What is a tracheoesophageal fistula (TEF)?",
            options: ["An abnormal connection (fistula) between the trachea (windpipe) and the esophagus", "A normal valve at the base of the tongue", "A benign cyst on the wrist", "A fracture of the hip joint"],
            answer: "An abnormal connection (fistula) between the trachea (windpipe) and the esophagus"
        },
        {
            question: "In esophageal atresia / tracheoesophageal fistula classification (such as Type A, B, C, D, H), which type is described as the most common (around 85% of cases)?",
            options: ["Type C (esophageal atresia with a distal tracheoesophageal fistula)", "Type A alone in 100% of cases", "Type H in 95% of cases", "None of the types occur in newborns"],
            answer: "Type C (esophageal atresia with a distal tracheoesophageal fistula)"
        },
        {
            question: "What early clinical sign is classically seen in a newborn with esophageal atresia due to inability to swallow saliva?",
            options: ["Excessive drooling / salivation / foamy secretions (\"bubbly\" saliva) requiring frequent suctioning", "Immediate ability to eat solid meals at 1 hour of age", "Severe lower-leg swelling only", "Hearing loss at birth"],
            answer: "Excessive drooling / salivation / foamy secretions (\"bubbly\" saliva) requiring frequent suctioning"
        },
        {
            question: "What happens when a nasogastric / feeding tube (Ryle tube, e.g., size 10) is passed into the upper esophageal pouch in esophageal atresia?",
            options: ["It meets resistance/stops and may coil in the upper pouch, which can be seen on a chest X-ray", "It passes smoothly into the small intestine with no resistance in every case", "It immediately cures the fistula", "It measures blood glucose"],
            answer: "It meets resistance/stops and may coil in the upper pouch, which can be seen on a chest X-ray"
        },
        {
            question: "Why is aspiration pneumonia a major risk in infants with esophageal atresia / tracheoesophageal fistula?",
            options: ["Because saliva/secretions (and in some types, gastric/reflux contents) can enter the airway/trachea and reach the lungs", "Because newborns never breathe air", "Because suctioning is forbidden in hospitals", "Because the esophagus produces excess bile"],
            answer: "Because saliva/secretions (and in some types, gastric/reflux contents) can enter the airway/trachea and reach the lungs"
        },
        {
            question: "Why can abdominal distension with air/gas occur in Type C (distal fistula)?",
            options: ["Because air from the trachea/airway can pass through the distal fistula into the lower esophagus, stomach, and bowel", "Because the baby swallows large rocks", "Because gas is produced inside the skull", "Because the diaphragm is completely removed"],
            answer: "Because air from the trachea/airway can pass through the distal fistula into the lower esophagus, stomach, and bowel"
        },
        {
            question: "What does \"cardiac\" refer to in the VACTERL association?",
            options: ["Heart (congenital heart defects)", "Kidney (renal anomalies)", "Vertebrae (spinal anomalies)", "Limb (limb defects)"],
            answer: "Heart (congenital heart defects)"
        },
        {
            question: "What does the mnemonic / acronym \"VACTERL\" refer to in association with esophageal atresia / TEF?",
            options: ["Associated congenital anomalies involving Vertebral, Anal (anorectal), Cardiac, Tracheo-Esophageal, Renal, and Limb systems", "Types of antibiotics given for acne", "Stages of sleep in adults", "Layers of the skin only"],
            answer: "Associated congenital anomalies involving Vertebral, Anal (anorectal), Cardiac, Tracheo-Esophageal, Renal, and Limb systems"
        },
        {
            question: "Why is evaluating cardiac status / anomalies so important before deciding on definitive surgical repair in an infant with esophageal atresia / TEF?",
            options: ["Because severe or unstable congenital heart anomalies increase operative risk and influence whether staged repair vs. single-stage primary repair is safer", "Because heart rate is not measured before anesthesia", "Because cardiac anomalies only appear at age 40", "Because the heart has no role in oxygenation"],
            answer: "Because severe or unstable congenital heart anomalies increase operative risk and influence whether staged repair vs. single-stage primary repair is safer"
        },
        {
            question: "What does ligation of the fistula achieve during surgical repair?",
            options: ["It closes/divides the abnormal connection between the trachea and esophagus to prevent ongoing air leak and aspiration through the fistula", "It removes both lungs", "It lengthens the femur", "It stops urine production"],
            answer: "It closes/divides the abnormal connection between the trachea and esophagus to prevent ongoing air leak and aspiration through the fistula"
        },
        {
            question: "What is primary anastomosis in esophageal atresia repair?",
            options: ["Joining/reconnecting the upper and lower esophageal segments in a single operation when the infant is stable and the gap between segments is short enough", "Leaving the esophagus disconnected forever without any follow-up", "Removing the stomach and spleen", "Performing a skin graft on the forehead"],
            answer: "Joining/reconnecting the upper and lower esophageal segments in a single operation when the infant is stable and the gap between segments is short enough"
        },
        {
            question: "When a staged approach is used (such as ligating the fistula and placing a gastrostomy for feeding when the baby is unstable, has major cardiac anomalies, or has a long gap), what is a gastrostomy used for?",
            options: ["Providing enteral nutrition/feeding directly into the stomach until definitive esophageal continuity is established", "Draining cerebrospinal fluid from the spine", "Testing eyesight", "Measuring oxygen saturation"],
            answer: "Providing enteral nutrition/feeding directly into the stomach until definitive esophageal continuity is established"
        },
        {
            question: "Why is a chest tube placed after thoracotomy/thoracic repair and monitored postoperatively?",
            options: ["To drain air/fluid from the pleural space, help lung re-expansion, and monitor for complications such as air leak, pneumothorax, or bleeding/leakage", "To administer oral milk feeds", "To immobilize the ankle", "To check pupil size"],
            answer: "To drain air/fluid from the pleural space, help lung re-expansion, and monitor for complications such as air leak, pneumothorax, or bleeding/leakage"
        },
        {
            question: "Why is a follow-up X-ray (such as a chest X-ray) important after esophageal atresia / TEF surgery?",
            options: ["To check chest tube position/lung expansion/air or fluid collections and evaluate for any leak at the esophageal anastomosis before or during advancing feeds", "To check bone density in the foot", "To diagnose dental cavities", "To measure hair growth"],
            answer: "To check chest tube position/lung expansion/air or fluid collections and evaluate for any leak at the esophageal anastomosis before or during advancing feeds"
        },
        {
            question: "Polyhydramnios is frequently observed in all of the following conditions except:",
            options: ["Esophageal atresia.", "Duodenal atresia.", "Pyloric atresia.", "Hirschsprung's disease.", "Congenital diaphragmatic hernia."],
            answer: "Hirschsprung's disease."
        },
        {
            question: "Which of the following statements about Hirschsprung's disease is WRONG?",
            options: ["There are no ganglion cells seen in Auerbach's plexus.", "There is an increased incidence of Down syndrome.", "It is more common in girls.", "It may be associated with enterocolitis.", "It may involve the small intestine."],
            answer: "It is more common in girls."
        },
        {
            question: "Which of the following statements is WRONG about infants with gastroschisis?",
            options: ["It is associated with malrotation.", "There is a high incidence of associated anomalies.", "There is prolonged adynamic ileus following repair.", "It is complicated by intestinal atresia in 10% to 12% of cases."],
            answer: "There is a high incidence of associated anomalies."
        },
        {
            question: "In neonates with congenital diaphragmatic hernia, which of the following statements is true?",
            options: ["The defect is more common on the right side.", "Survival is significantly improved by administration of pulmonary vasodilators.", "An oxygen index of 20 is an indication for extracorporeal membrane oxygenation (ECMO).", "Oligohydramnios is a frequent occurrence.", "Mortality is the result of pulmonary hypoplasia."],
            answer: "Mortality is the result of pulmonary hypoplasia."
        },
        {
            question: "In neonates with necrotizing enterocolitis, which of the following findings is an indication of significant bowel ischemia?",
            options: ["Increased gastric residuals.", "Septic shock.", "Cardiac failure due to a patent ductus arteriosus.", "Elevated platelet count.", "Erythema of the abdominal wall."],
            answer: "Erythema of the abdominal wall."
        },
        {
            question: "In infants with duodenal atresia all the following statements are true except:",
            options: ["There is an increased incidence of Down syndrome.", "Duodenal atresia can be detected by prenatal ultrasound examination.", "It may occur in infants with situs inversus, malrotation, annular pancreas, and anterior portal vein.", "It is best treated by gastroenterostomy.", "There is a high incidence of associated cardiac defects."],
            answer: "It is best treated by gastroenterostomy."
        },
        {
            question: "A 2.8-kg. neonate with excessive salivation develops respiratory distress. Attempts to pass an orogastric catheter fail because the catheter coils in the back of the throat. A chest film is obtained and shows right upper lobe atelectasis and a gasless abdomen. The most likely diagnosis is:",
            options: ["Proximal esophageal atresia without a fistula.", "Proximal esophageal atresia with a distal tracheoesophageal (TE) fistula.", "\"H-type\" TE fistula.", "Esophageal atresia with both proximal and distal TE fistula.", "Congenital esophageal stricture."],
            answer: "Proximal esophageal atresia without a fistula.",
            repeatCount: 2,
            repeatedIn: ["Book: General Pediatric Surgery (Self Assessment)", "Midterm 26 & Final Review Questions"]
        },
        {
            question: "Neonates with NEC may demonstrate all of the following findings on abdominal films except:",
            options: ["Pneumatosis intestinalis.", "Portal vein air.", "Pneumoperitoneum.", "Colovesical fistula.", "Fixed and thickened bowel loops."],
            answer: "Colovesical fistula."
        },
        {
            question: "The most common type of congenital diaphragmatic hernia is caused by:",
            options: ["A defect in the central tendon.", "Eventration of the diaphragm in the fetus.", "A defect through the space of Larrey.", "An abnormally wide esophageal hiatus.", "A defect through the pleuroperitoneal fold."],
            answer: "A defect through the pleuroperitoneal fold."
        },
        {
            question: "Suppurative cervical lymphadenitis in a 3-year-old child is commonly related to which of the following organisms?",
            options: ["Staphylococcus aureus", "Atypical mycobacterial organisms", "Lymphoma with secondary pyogenic organisms", "Cat scratch"],
            answer: "Staphylococcus aureus"
        },
        {
            question: "Branchial cleft remnants most often present with which of the following clinical problems?",
            options: ["Infection", "Airway obstruction", "Hemorrhage", "Malignant degeneration", "Pain"],
            answer: "Infection"
        },
        {
            question: "Proximity to which of the following structures places it at risk during surgical excision of a second branchial cleft remnant?",
            options: ["Internal carotid artery", "External carotid artery", "Hypoglossal nerve", "All of the above", "None of the above"],
            answer: "All of the above"
        },
        {
            question: "Which of the following is most common after primary esophagostomy for esophageal atresia with a distal tracheoesophageal fistula?",
            options: ["Anastomotic leak", "Esophageal stricture", "Recurrent tracheoesophageal fistula", "Gastroesophageal reflux", "Tracheomalacia requiring aortopexy"],
            answer: "Gastroesophageal reflux"
        },
        {
            question: "The operative procedure of choice for managing the most common type of choledochal cyst is which of the following?",
            options: ["Cyst gastrostomy", "Cyst jejunostomy", "Excision with Roux-en-Y hepaticojejunostomy", "Transduodenal marsupialization", "Endoscopic sphincterotomy"],
            answer: "Excision with Roux-en-Y hepaticojejunostomy"
        },
        {
            question: "Which of the following is the most common liver tumor of childhood?",
            options: ["Hemangioma and hemangioendothelioma", "Hepatoblastoma", "Hepatocellular carcinoma", "Mesenchymal hamaratoma"],
            answer: "Hepatoblastoma"
        },
        {
            question: "The most common cause of acute pancreatitis in childhood is which of the following?",
            options: ["Pancreas divisum", "Cholelithiasis", "Trauma", "Valproic acid", "Annular pancreas"],
            answer: "Trauma"
        },
        {
            question: "Which of the following statements regarding gastroschisis are true?",
            options: ["Primary fascial closure can be achieved in only about 25% of these infants", "These infants have an incidence of approximately 40% to 50% of associated anomalies", "Overall survival is approximately 80% to 90%", "When the diagnosis is known prenatally, planned cesarean section is the safest method of delivery"],
            answer: "Overall survival is approximately 80% to 90%"
        },
        {
            question: "At what age is surgical orchiopexy recommended for a child with a unilateral undescended testis?",
            options: ["Promptly upon discovery, regardless of age", "1 year", "5 to 6 years", "Any time prior to puberty"],
            answer: "1 year"
        },
        {
            question: "The medical indications for circumcision include all the following except......",
            options: ["Infants with a history of urinary tract infection", "Hypospadias", "Phimosis", "Vesicoureteral reflux"],
            answer: "Hypospadias"
        },
        {
            question: "The most common form of esophageal atresia (EA) is:",
            options: ["Pure EA (no fistula)", "Pure TEF (no atresia)", "EA with distal tracheoesophageal fistula", "EA with proximal tracheoesophageal fistula"],
            answer: "EA with distal tracheoesophageal fistula"
        },
        {
            question: "A \"double bubble\" on an abdominal radiograph in an infant is characteristic of:",
            options: ["Duodenal atresia", "Jejunal atresia", "Meconium ileus", "Pyloric stenosis"],
            answer: "Duodenal atresia"
        },
        {
            question: "The defect in gastroschisis is:",
            options: ["To the left of the umbilicus", "To the right of the umbilicus", "Through the umbilicus", "Superior to the umbilicus"],
            answer: "To the right of the umbilicus"
        },
        {
            question: "The most common branchial cleft fistula originates from the:",
            options: ["First branchial cleft", "Second branchial cleft", "Third branchial cleft", "Fourth branchial cleft"],
            answer: "Second branchial cleft"
        },
        {
            question: "An infant is referred to your clinic for evaluation of a neck mass. On physical examination, the patient has a left lateral neck mass with his head rotated to the opposite side. Which of the following is the most likely diagnosis?",
            options: ["Thyroglossal duct cyst", "Torticollis", "Thymic cyst", "Lymphatic malformation"],
            answer: "Torticollis"
        },
        {
            question: "Umbilical hernia in a child - indication for surgery is/are:",
            options: ["Failure to disappear by 3 years", ">2 cm size", "Symptomatic", "All of the above"],
            answer: "All of the above"
        },
        {
            question: "Most common type of hernia in females is:",
            options: ["Direct inguinal hernia", "Indirect inguinal hernia", "Femoral hernia", "Umbilical hernia"],
            answer: "Indirect inguinal hernia"
        },
        {
            question: "For differentiating inguinal hernia and femoral hernia the landmark will be:",
            options: ["Pubic symphysis", "Femoral artery", "Inferior epigastric level", "Pubic tubercle"],
            answer: "Pubic tubercle"
        },
        {
            question: "The treatment of choice for inguinal hernia in infants is:",
            options: ["Herniotomy", "Herniorrhaphy", "Truss", "Hernioplasty"],
            answer: "Herniotomy"
        },
        {
            question: "True about congenital hypertrophic pyloric stenosis (CHPS) is:",
            options: ["Usually Presents at birth", "Produces non bilious vomiting", "Common in female children", "Causes hypochloremic metabolic acidosis"],
            answer: "Produces non bilious vomiting"
        },
        {
            question: "Most common site of thyroglossal cyst:",
            options: ["Suprahyoid", "Hyoid", "Subhyoid", "Intra-thyroid"],
            answer: "Suprahyoid"
        },
        {
            question: "Which of the following investigation is used to confirm anorchia?",
            options: ["PET", "MRI", "Laparoscopy", "USG"],
            answer: "Laparoscopy"
        },
        {
            question: "Stephen Fowler surgery is done for:",
            options: ["Ectopic testis", "Intra-abdominal Undescended testis", "Hypospadias", "Intra-inguinal Undescended testis"],
            answer: "Intra-abdominal Undescended testis"
        },
        {
            question: "Most common site of ectopic testis:",
            options: ["Superficial inguinal pouch", "Root of penis", "Femoral triangle", "Perineum"],
            answer: "Perineum"
        },
        {
            question: "A male newborn with history of maternal polyhydramnios. On trial of feeding, he suffered from chocking and cyanosis. The baby is drooling saliva all the time. What is the most probable diagnosis?",
            options: ["Congenital diaphragmatic hernia.", "Cleft palate.", "Exomphalos.", "Esophageal atresia.", "Anorectal malformation."],
            answer: "Esophageal atresia."
        },
        {
            question: "Hemangiomas are characterized by:",
            options: ["Their rapid growth in early infancy.", "Normal endothelial turnover on pathological examination.", "Usually present since birth.", "They never regress spontaneously.", "They are either slow flow or fast flow on Doppler examination."],
            answer: "Their rapid growth in early infancy."
        },
        {
            question: "Which of the following types of anorectal malformations will need three-staged operation for correction?",
            options: ["A male with rectoperineal fistula.", "A female with rectovestibular fistula.", "A male with rectoprostatic fistula.", "A female with rectoperineal fistula.", "A male with skin-bowel distance 1.5 cm."],
            answer: "A male with rectoprostatic fistula."
        },
        {
            question: "As regard to embryology of testis all are correct except:",
            options: ["Develops from the genital ridge.", "Is embryologically an intraperitoneal structure.", "Derives its blood supply directly from aorta.", "Torsion only occurs on top of anomalous testis."],
            answer: "Is embryologically an intraperitoneal structure."
        },
        {
            question: "The tunica vaginalis corresponds to:",
            options: ["Internal oblique.", "Transversalis fascia.", "Peritoneum.", "None of the above."],
            answer: "Peritoneum."
        },
        {
            question: "Empty scrotum may be due to:",
            options: ["Testicular agenesis.", "Fetal testicular torsion.", "Arrested testis.", "Retractile testis.", "All of the above"],
            answer: "All of the above"
        },
        {
            question: "Inversion of testis may be:",
            options: ["Anterior.", "Anterolateral.", "Lateral.", "A&C"],
            answer: "A&C"
        },
        {
            question: "All of the following are causes of unilateral testicular arrest except:",
            options: ["Testicular dysgenesis.", "Low maternal HCG.", "Malformed inguinal canal.", "Short testicular artery."],
            answer: "Low maternal HCG."
        },
        {
            question: "Testicular arrest is more:",
            options: ["On left side.", "On right side.", "Equal on both sides."],
            answer: "On right side."
        },
        {
            question: "Risk factors of testicular arrest include:",
            options: ["+ve family history.", "Down syndrome.", "Teratogenic drugs.", "Chronic maternal illness.", "All of the above."],
            answer: "All of the above."
        },
        {
            question: "Testicular arrest is associated with urinary anomalies in:",
            options: ["5% of cases.", "15% of cases.", "40% of cases.", "50% of cases."],
            answer: "15% of cases."
        },
        {
            question: "Most common site of arrest of testis is:",
            options: ["Abdominal cavity.", "Inguinal canal.", "Pelvis.", "Superficial inguinal pouch."],
            answer: "Inguinal canal."
        },
        {
            question: "The following are complications of arrested testis:",
            options: ["Torsion.", "Trauma.", "Tumor.", "All of the above."],
            answer: "All of the above."
        },
        {
            question: "The most diagnostic investigation in arrested testis is:",
            options: ["US.", "CT.", "Laparoscopy.", "Doppler."],
            answer: "Laparoscopy."
        },
        {
            question: "Testis not found by laparoscopy may be due to:",
            options: ["Testicular agenesis.", "Fetal testicular torsion.", "Maldescended testis.", "All of the above."],
            answer: "All of the above."
        },
        {
            question: "Best time for orchiopexy is:",
            options: ["At 1st day of life.", "6-15 months.", "At 5 years.", "At puberty."],
            answer: "6-15 months.",
            repeatCount: 2,
            repeatedIn: ["Book: Volume-I MCQ (Testis & Scrotum)", "Midterm 26 & Final Review Questions"]
        },
        {
            question: "Best time for orchiopexy?",
            options: ["once diagnosed", "year 1", "months 6", "years 10"],
            answer: "months 6",
            repeatCount: 2,
            repeatedIn: ["Book: Volume-I MCQ (Testis & Scrotum)", "Midterm 26 & Final Review Questions"]
        },
        {
            question: "Best treatment of retractile testis is:",
            options: ["Reassurance.", "Medical treatment.", "Orchiopexy.", "Orchidectomy."],
            answer: "Reassurance."
        },
        {
            question: "Concerning undescended testis, the following statements are true except that it:",
            options: ["Affects about 1% of all males", "Is commoner on the right than on the left side", "Is bilateral in about 20% of cases", "May be intra-abdominal or extra-abdominal", "Is rarely associated with inguinal hernia"],
            answer: "Is rarely associated with inguinal hernia"
        },
        {
            question: "The following statements about ectopic testis are true except that it:",
            options: ["Is probably due to rupture of the scrotal tail of the gubernaculum.", "May lie in the groin or pubic region.", "Does not develop normally.", "Has a normal long spermatic cord.", "Can be easily replaced in the scrotum."],
            answer: "Does not develop normally."
        },
        {
            question: "Best treatment for testicular torsion is:",
            options: ["Resuscitation.", "Early operation to untwist the testis.", "Orchiopexy for other testis.", "All of the above in sequence."],
            answer: "All of the above in sequence."
        },
        {
            question: "While lifting a heavy weight, an adolescent male felt sudden severe pain in the testis, groin and lower abdomen associated with vomiting, sweating and collapse. Examination revealed an acutely tender inguino-scrotal swelling with redness and edema of the overlying skin. He proved to have:",
            options: ["Strangulated inguinal hernia", "Traumatic orchitis", "Acute epididymo-orchitis", "Torsion of the testis", "Acute filarial funiculoepididymitis"],
            answer: "Torsion of the testis"
        },
        {
            question: "Regarding choriocarcinoma all are correct except:",
            options: ["It is a subtype of teratoma.", "Rarely gives lung metastasis.", "Secretes HCG in large amounts.", "All are true"],
            answer: "Rarely gives lung metastasis."
        },
        {
            question: "Regarding incidence of testicular neoplasm:",
            options: ["Most testicular neoplasms are malignant.", "Mostly occurs above 60years of age.", "Most common neoplasm is teratoma.", "All of the above."],
            answer: "Most testicular neoplasms are malignant."
        },
        {
            question: "The 1st LN station draining testis is:",
            options: ["Inguinal.", "Internal iliac.", "Paraaortic.", "Supraclavicular."],
            answer: "Paraaortic."
        },
        {
            question: "Most common presentation of testicular neoplasm is:",
            options: ["Severe dull aching pain.", "Accidentally discovered painless mass.", "Secondary hydrocele.", "Bone pain &/or haemoptysis."],
            answer: "Accidentally discovered painless mass."
        },
        {
            question: "Radiosensitive testicular neoplasm is:",
            options: ["Seminoma.", "Teratoma.", "None of the above.", "All of the above."],
            answer: "Seminoma."
        },
        {
            question: "Precocious puberty is a character of:",
            options: ["Sertoli cell tumor.", "Leydig cell tumor.", "Seminoma.", "Teratoma."],
            answer: "Leydig cell tumor."
        },
        {
            question: "The most malignant testicular tumor is:",
            options: ["Seminoma", "Embryonal carcinoma", "Choriocarcinoma", "Teratocarcinoma", "Teratoma"],
            answer: "Choriocarcinoma"
        },
        {
            question: "The management of testicular tumors includes the following except:",
            options: ["Testicular biopsy", "Radical orchidectomy", "Simple orchidectomy", "Radiotherapy", "Chemotherapy"],
            answer: "Testicular biopsy"
        },
        {
            question: "What is not true of interstitial cell tumors of testes:",
            options: ["Leydig cell tumor masculinizes.", "Sertoli cell tumor feminizes.", "Prepubertal tumors are from sertoli cell.", "Sertoli cell tumors are benign and orchidectomy is curative."],
            answer: "Prepubertal tumors are from sertoli cell."
        },
        {
            question: "Which of the following has earlier pulmonary metastases:",
            options: ["Seminoma.", "Teratoma.", "Choriocarcinoma.", "Embryonal cell carcinoma."],
            answer: "Choriocarcinoma."
        },
        {
            question: "Regarding testicular tumors, the untrue is:",
            options: ["Seminomas and teratomas are more common than non-germ cell tumors.", "Seminomas send pulmonary metastasis.", "They have an increased incidence in undescended testis.", "α-fetoprotein and β-HCG are tumor markers.", "The treatment of choice is radical orchidectomy."],
            answer: "Seminomas send pulmonary metastasis."
        },
        {
            question: "Complications of varicocele include the following except:",
            options: ["Sub fertility.", "Secondary hydrocele.", "Malignancy.", "Testicular atrophy."],
            answer: "Malignancy."
        },
        {
            question: "Indications of surgical correction of varicocele include the following except:",
            options: ["Severe persistent pain.", "Thrombophlebitis.", "Secondary varicocele.", "All cases should be treated surgically for fear of complications."],
            answer: "All cases should be treated surgically for fear of complications."
        },
        {
            question: "The main disadvantage of palomo operation is:",
            options: ["Testicular artery injury.", "High recurrence.", "Hernia formation.", "Injury to vas."],
            answer: "High recurrence."
        },
        {
            question: "The vaginal hydrocele is characterized by all of the following except:",
            options: ["Fluctuation is positive", "Eversion and excision of the tunica is the main line of treatment", "The swelling is usually found above the neck of the scrotum", "Aspiration is followed by recurrence"],
            answer: "The swelling is usually found above the neck of the scrotum"
        },
        {
            question: "Size fluctuation is a character of:",
            options: ["Infantile hydrocele.", "Congenital hydrocele.", "Both A and B.", "None of the above."],
            answer: "Congenital hydrocele."
        },
        {
            question: "Traction test is diagnostic of:",
            options: ["Primary hydrocele.", "Epididymal cyst.", "Infantile hydrocele.", "Encysted hydrocele of the cord."],
            answer: "Encysted hydrocele of the cord."
        },
        {
            question: "The following statements about spermatocele are correct except that it:",
            options: ["Is a retention cyst in the head of the epididymis", "Usually affects elderly males", "Occurs as a painless globular swelling fixed to the upper pole of the testis", "Is usually opaque on transillumination", "Requires surgical excision"],
            answer: "Is usually opaque on transillumination"
        },
        {
            question: "Which of the following is confirmatory of encysted hydrocele of cord:",
            options: ["No impulse on cough.", "Positive fluctuation and translucency.", "Positive traction test.", "You can get above the swelling."],
            answer: "Positive traction test."
        },
        {
            question: "The following are examples of strangulation except:",
            options: ["Mesenteric vascular occlusion.", "Volvulus.", "Intussusceptions.", "Meconium ileus."],
            answer: "Meconium ileus."
        },
        {
            question: "Common causes of secondary intussusception include the following except:",
            options: ["Small intestinal tumor.", "Cancer sigmoid.", "Meckel's diverticulum.", "Henoch shonlein purpra."],
            answer: "Cancer sigmoid."
        },
        {
            question: "The following is/are risk factors for volvulus of pelvic colon except:",
            options: ["Old age.", "Chronic constipation.", "Short sigmoid.", "Adhesions."],
            answer: "Short sigmoid."
        },
        {
            question: "Conservative treatment is indicated in early uncomplicated in the following cases except:",
            options: ["Adhesive I.O.", "Primary intussusception.", "Secondary intussusception.", "Volvulus."],
            answer: "Secondary intussusception."
        },
        {
            question: "As regard hydrostatic barium reduction of intussusception all are correct except:",
            options: ["Should be tried in all cases.", "Successful in about half of cases.", "Success is proved by filling of terminal ileum.", "May be complicated by perforation."],
            answer: "Should be tried in all cases."
        },
        {
            question: "As regards Volvulus neonatorum all are correct except:",
            options: ["Never to occur without anomalies.", "Usual presentation is screaming and non bile stained vomiting.", "Bleeding per rectum is common.", "Primary resection is usually incompatible with life."],
            answer: "Usual presentation is screaming and non bile stained vomiting."
        },
        {
            question: "The most common cause of death in low intestinal obstruction is:",
            options: ["Toxemia.", "Dehydration.", "Electrolyte imbalance.", "Generalized peritonitis."],
            answer: "Toxemia."
        },
        {
            question: "Colicky pain is absent in the following types of intestinal obstruction:",
            options: ["Strangulated hernia.", "Volvulus.", "Paralytic ileus.", "Intussusception."],
            answer: "Paralytic ileus."
        },
        {
            question: "The following types of intestinal obstruction may present without absolute constipation except:",
            options: ["Early cases of high I.O.", "Gall stone ileus.", "Mesenteric vascular occlusion.", "Paralytic ileus.", "Richter"],
            answer: "Paralytic ileus."
        },
        {
            question: "Signs of strangulated intestinal obstruction include:",
            options: ["Nasogastric suction does not relief pain.", "Rebound tenderness.", "Leucocytosis.", "All of the above."],
            answer: "All of the above."
        },
        {
            question: "The following are recognized causes of paralytic ileus. The most common:",
            options: ["Diabetic ketoacidosis.", "Drugs.", "Peritoneal irritation.", "Postoperative.", "Spinal injury."],
            answer: "Postoperative."
        },
        {
            question: "As regard meconium ileus:",
            options: ["Occur during 1st few days of neonatal life.", "Due to inspissated meconium.", "May be associated with cystic fibrosis.", "All of the above."],
            answer: "All of the above."
        },
        {
            question: "The most common injured artery in mesenteric vascular occlusion is:",
            options: ["Celiac artery.", "Gastroduodenal artery.", "Superior mesenteric artery.", "Inferior mesenteric artery."],
            answer: "Superior mesenteric artery."
        },
        {
            question: "In children and adolescents, the commonest cause of intestinal obstruction is:",
            options: ["Adhesions", "Intussusception", "Strangulated hernias", "Neoplasm", "Paralytic ileus"],
            answer: "Strangulated hernias"
        },
        {
            question: "Sigmoid volvulus has been associated with each of the following except:",
            options: ["Chronic constipation and laxative abuse.", "Chronic rectal prolapse.", "Chronic traumatic paralysis.", "Medical management of Parkinson's disease."],
            answer: "Chronic rectal prolapse."
        },
        {
            question: "Uncomplicated meconium ileus is best treated by:",
            options: ["Laparotomy and evacuation", "Transverse colostomy", "N-acetyl cysteine barium enema", "Wait and watch"],
            answer: "N-acetyl cysteine barium enema"
        },
        {
            question: "Example of third space sequestration is:",
            options: ["Burn", "Fracture hematoma", "Small bowel obstruction", "All of the above"],
            answer: "All of the above"
        },
        {
            question: "A 20-year-old man swallowed two open safety pins. X-rays show pins in the small intestine, the most appropriate management at this point is:",
            options: ["IV antibiotics", "250 ml magnesium citrate orally", "Immediate surgery", "Serial abdominal exam & x-rays if required"],
            answer: "Serial abdominal exam & x-rays if required"
        },
        {
            question: "In generalized peritonitis, the symptomatology does not include:",
            options: ["Fever and tachycardia.", "Severe colicky abdominal pain.", "Diffuse tenderness and rigidity.", "Silent abdomen on auscultation.", "Shifting dullness."],
            answer: "Severe colicky abdominal pain."
        },
        {
            question: "In acute intestinal obstruction, it is untrue that:",
            options: ["Abdomen should always be examined for laparotomy scars and external hernias.", "Signs of peritonitis indicate strangulation.", "The serum amylase is often raised.", "A rectal examination is essential.", "Plain X-ray examination is not helpful in the diagnosis."],
            answer: "Plain X-ray examination is not helpful in the diagnosis."
        },
        {
            question: "In intestinal strangulation, it is untrue that it:",
            options: ["Is difficult to differentiate from simple occlusion.", "May complicate closed-loop obstruction.", "Causes bleeding into the affected bowel.", "Frequently causes peritonitis.", "Requires urgent laparotomy."],
            answer: "Is difficult to differentiate from simple occlusion."
        },
        {
            question: "The commonest cause of pyloric obstruction in adults is:",
            options: ["Prepyloric gastric ulcer.", "Benign gastric tumor.", "Carcinoma of the stomach.", "Hypertrophic pyloric stenosis.", "Chronic duodenal ulcer."],
            answer: "Chronic duodenal ulcer."
        },
        {
            question: "Chronic pyloric obstruction produces all of the following except:",
            options: ["Alkalosis.", "Hypokalemia.", "Hypochloremia.", "Alkaline urine.", "Dehydration."],
            answer: "Alkaline urine."
        },
        {
            question: "A 40-year-old female presented with colicky abdominal pain, vomiting and constipation of 48 hours duration. She gave a history of previous laparotomy and examination revealed abdominal distension with loud bowel sounds. The most probable diagnosis is:",
            options: ["Adhesive intestinal obstruction.", "Gall-stone ileus.", "Internal hernia.", "Paralytic ileus.", "Mesenteric vascular occlusion."],
            answer: "Adhesive intestinal obstruction."
        },
        {
            question: "Concerning infantile intussusception the following statements are true except that it:",
            options: ["Usually occurs during the first year of life.", "Causes recurrent attacks of severe colicky abdominal pain.", "Is characterized by the passage of \"red-currant jelly\" stool.", "Can be diagnosed without radiological examination.", "Always requires urgent operation."],
            answer: "Always requires urgent operation."
        },
        {
            question: "About infantile hypertrophic pyloric stenosis (CHIPS)?",
            options: ["metabolic acidosis", "usually at birth", "hyperkalemia", "produces non bilious vomiting"],
            answer: "produces non bilious vomiting"
        },
        {
            question: "Best time for umbilical hernia repair in infants is?",
            options: ["complicated", "all of the above", "years 4", "large defect"],
            answer: "years 4"
        },
        {
            question: "Best treatment for retractile testis?",
            options: ["reassurance", "laparoscopic exploration", "orchiopexy", "orchioctomy"],
            answer: "reassurance"
        },
        {
            question: "Treatment of choice for inguinal hernia in pediatrics?",
            options: ["hernioplasty", "herniotomy", "herniorrhaphy", "shouldice repair"],
            answer: "herniotomy",
            repeatCount: 2,
            repeatedIn: ["Book: General Pediatric Surgery (Self Assessment)", "Midterm 26 & Final Review Questions"]
        },
        {
            question: "Most common anorectal malformation in females is:",
            options: ["Rectovaginal fistula", "Rectourethral fistula", "Rectovestibular fistula", "Cloaca"],
            answer: "Rectovestibular fistula"
        },
        {
            question: "A male neonate with imperforate anus and stool passing with urination. He is most probably having:",
            options: ["Rectoperineal fistula", "Rectovesical fistula", "Rectal stenosis", "Rectal atresia"],
            answer: "Rectovesical fistula"
        },
        {
            question: "Female child aged 7 months suffering from greenish vomiting and red currant jelly stool for 1 day duration. The baby looks tired with faint crying. Complete blood count showing leukocytosis 18000. Best management for this case:",
            options: ["Exploration", "Pneumatic reduction", "Hydrostatic reduction", "Barium enema"],
            answer: "Exploration"
        },
        {
            question: "A 3-day-old male patient with a rectovesical fistula. Best management for this case is:",
            options: ["PSARP", "Colostomy", "Rule tube", "Rectal pull-through"],
            answer: "Colostomy"
        },
        {
            question: "A 2.8-kg neonate with excessive salivation develops respiratory distress. Attempts to pass an orogastric catheter failed. A chest film is obtained and shows right upper lobe atelectasis and a gasless abdomen. Diagnosis?",
            options: ["Congenital esophageal stricture", "Esophageal atresia with proximal and distal fistula", "H-type tracheoesophageal fistula", "Esophageal atresia with distal tracheoesophageal fistula", "Esophageal atresia with proximal tracheoesophageal fistula"],
            answer: "Esophageal atresia with proximal tracheoesophageal fistula",
            repeatCount: 2,
            repeatedIn: ["Book: General Pediatric Surgery (Self Assessment)", "Midterm 26 & Final Review Questions"]
        },
        {
            question: "Most probable diagnosis of the shown X-ray case?",
            options: ["Esophageal atresia without fistula", "Esophageal atresia with distal fistula", "Esophageal atresia with proximal fistula", "Intussusception"],
            answer: "Esophageal atresia with distal fistula"
        },
        {
            question: "Most common location of ectopic testes is:",
            options: ["Inguinal canal", "Thigh", "Superficial inguinal pouch", "Perineal"],
            answer: "Superficial inguinal pouch"
        },
        {
            question: "On barium enema, the aganglionic segment in Hirschsprung disease appears:",
            options: ["Dilated and spastic", "Narrow and contracted", "Normal in caliber", "Thickened and ulcerated"],
            answer: "Narrow and contracted"
        },
        {
            question: "At what age does IHPS most commonly present?",
            options: ["First 24 hours of life", "1–2 weeks", "3–6 weeks", "3–6 months"],
            answer: "3–6 weeks"
        },
        {
            question: "What is the first step in management of a newborn with a high anorectal malformation and no anal opening?",
            options: ["Immediate surgical repair", "Creation of a diverting colostomy", "Oral laxatives", "Observation only"],
            answer: "Creation of a diverting colostomy"
        },
        {
            question: "Which electrolyte disturbance is most commonly associated with IHPS?",
            options: ["Hyperkalemia and metabolic acidosis", "Hypokalemia and metabolic alkalosis", "Hyponatremia and metabolic acidosis", "Hypernatremia and metabolic alkalosis"],
            answer: "Hypokalemia and metabolic alkalosis"
        },
        {
            question: "Which of the following best distinguishes a congenital hydrocele from an acquired infantile hydrocele?",
            options: ["Presence of fluid in the epididymis", "History of trauma", "Patency of the processus vaginalis", "Thickening of the scrotal wall", "Absence of transillumination"],
            answer: "Patency of the processus vaginalis"
        },
        {
            question: "A 2-month-old male presents with intermittent swelling in the right groin that increases with crying and disappears during sleep. What is the most likely diagnosis?",
            options: ["Congenital hydrocele", "Undescended testis", "Direct inguinal hernia", "Indirect inguinal hernia"],
            answer: "Indirect inguinal hernia"
        },
        {
            question: "What finding helps differentiate a communicating hydrocele from a congenital inguinal hernia?",
            options: ["Positive transillumination", "Compressibility", "Inguinal canal thickening", "Ability to auscultate bowel sounds in the scrotum", "Painless scrotal swelling"],
            answer: "Ability to auscultate bowel sounds in the scrotum"
        },
        {
            question: "Which of the following is the primary cause of mortality in congenital diaphragmatic hernia?",
            options: ["Compression of the heart", "Sepsis", "Pulmonary hypoplasia", "Hypovolemic shock"],
            answer: "Pulmonary hypoplasia"
        },
        {
            question: "The most common age group for intussusception is:",
            options: ["Newborn", "2 to 6 months", "6 to 18 months", "More than 5 years"],
            answer: "6 to 18 months"
        },
        {
            question: "Best initial diagnostic and therapeutic method for intussusception:",
            options: ["Abdominal CT", "Diagnostic laparoscopy", "Contrast enema", "Upper GI study"],
            answer: "Contrast enema"
        },
        {
            question: "Duodenal atresia is most commonly associated with which genetic disorder?",
            options: ["Turner syndrome", "Marfan syndrome", "Down syndrome", "Klinefelter syndrome"],
            answer: "Down syndrome"
        },
        {
            question: "The \"soap bubble\" appearance on an abdominal X-ray of a neonate is classically associated with:",
            options: ["Duodenal atresia", "Hirschsprung disease", "Meconium ileus", "Pyloric stenosis"],
            answer: "Meconium ileus"
        },
        {
            question: "Meconium ileus is most commonly associated with:",
            options: ["Duodenal atresia", "Hirschsprung disease", "Intussusception", "Cystic fibrosis"],
            answer: "Cystic fibrosis"
        }
        ],
        tf: [
        {
            question: "On plain abdominal X-ray in intestinal obstruction, multiple air-fluid levels are seen.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Clinical examination and imaging (such as contrast enema) alone are sufficient to definitively confirm Hirschsprung disease without taking a tissue biopsy.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "In a child with anorectal malformation, the anal area must be examined before waiting for imaging.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In congenital cloaca, there is a single common channel for the urinary, genital, and gastrointestinal tracts.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "During an invertogram, the child is placed prone with the pelvis elevated and a radio-opaque marker (such as a coin) at the expected anal site so the distance from distal gas to the anal marker can be measured.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "In VACTERL syndrome, every patient must have all anomalies simultaneously rather than one or more components.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "In a child with intussusception and signs of perforation, peritonitis (guarding/rigidity), shock/dehydration, or red currant jelly stool, non-operative air/hydrostatic reduction is safe and preferred over surgical exploration.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "A retractile testis is a true undescended testis that always requires urgent surgery at 6 months of age.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "An ascending testis may be noticed after a previously descended testis moves upward, including after inguinal surgery due to adhesions or fibrosis.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Cutting the vas deferens on both sides can lead to infertility because it blocks sperm transport.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Pyloric stenosis is typically present in a 20-year-old adult with bilious vomiting and diarrhea.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "An infant with pyloric stenosis and severe dehydration/electrolyte imbalance should be resuscitated and corrected before undergoing surgery.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In pyloromyotomy, the surgeon cuts the hypertrophied muscle while avoiding perforation of the gastric/duodenal mucosa.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Morgagni hernia is classically located anteriorly in the diaphragm, whereas Bochdalek hernia is located posteriorly.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Every infant with congenital diaphragmatic hernia has severe symptoms at birth; small defects can never be asymptomatic or present later.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Pulmonary hypoplasia and pulmonary hypertension are major contributors to morbidity and mortality in congenital diaphragmatic hernia.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "During resuscitation of a newborn with congenital diaphragmatic hernia, decompressing the stomach with a nasogastric tube helps prevent bowel distension from further compressing the lungs.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Surgical repair of congenital diaphragmatic hernia is performed only after stabilizing the baby's respiratory status, vital signs, and pulmonary hypertension.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A traumatic diaphragmatic injury after a severe accident is congenital rather than acquired.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Type C (esophageal atresia with a distal tracheoesophageal fistula) is the most common form, accounting for roughly 85% of cases.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In Type A esophageal atresia, there is a fistula connecting the lower esophagus to the trachea in every patient.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Frequent suctioning of oral/pharyngeal secretions helps reduce the risk of aspiration in a newborn awaiting esophageal atresia / TEF evaluation and repair.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "An anastomotic leak after esophageal repair is harmless and never requires monitoring or prompt attention.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Infants with esophageal atresia / tracheoesophageal fistula should be screened for associated congenital anomalies, including cardiac defects as part of VACTERL.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Single-stage primary anastomosis is always chosen regardless of whether the infant is unstable or has a wide gap between the esophageal ends.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Most common type of esophageal atresia is type 2",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Repair of esophageal atresia can be done using thoracoscopy",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Most common presentation of a baby with esophageal atresia is excessive salivation",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Baby with CDH should be put in mechanical ventilator strictly after birth",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Bochdaleck type of CDH means an anterior defect",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Most common presentation of CDH is cyanosis",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "VACTREL is associative syndrome including TEF and anorectal malformation",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Pulmonary hypertension is highly associated with CDH",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "CHIPS is characterized by projectile bilious vomiting",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "CHIPS is diagnosed with pyloric thickness less than 4mm",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Most common complication of baby with CHIPS is Dehydration and shock",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "CHIPS is surgically operated by Ramstedt pyloromyotomy",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "High ARMs is surgically managed by PSARP",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Rectovestibular fistula is considered most common type of ARM in males",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Hirschsprung disease means absence of ganglion cells in colonic submucosa",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In patient with Hirschsprung disease, Transition zone is found between two ganglionic zone",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "HD is responding well for medical ttt",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Operation done for HD is TEPT",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Delayed passage of meconium is highly suggestive for HD",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Idiopathic constipation is early presented rather than HD",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Non palpable UDT should be managed by laparoscopy",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Most suitable time for operation for UDT is one year",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Operation of choice for palpable UDT is orchiopexy",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Vas deferens should be cut during orchiopexy",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Orchiopexy means fixation of testis in subdartos pouch",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Rectal biopsy is golden role for diagnosis of HD",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Coiled ryle is confirmatory radiographic sign for TEF",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Repair of congenital inguinal hernia can be delayed for age of one year",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Repair of umbilical hernia should be done at birth",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Operation of choice for congenital inguinal hernia is mesh repair",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Pampiniform plexus is from the content of spermatic cord",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Post wall of inguinal canal is formed from fascia transversalis",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Operation of choice for cleft palate is millard's repair",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Operation of choice for ileal atresia is kimura operation",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Operation of choice for long segment HD is laparoscopic assisted TEPT",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Obstructed inguinal hernia is presented with non bilious vomiting",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Incisional hernia means hernia on top of previous scar",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Cleft lip repair should be done at age of one year",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "High ARM should be operated for pena colostomy at birth",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Cleft palate repair better be done at age of 10 months",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Congenital hydrocele should be operated at birth",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Circumcision can be done using plastibells",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Circumcision should be done in baby with hypospadias",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "One complication of non circumcision is recurrent balanitis",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Bleeding is the most serious complication after circumcision",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Incarcerated inguinal hernia is presented with acute abdomen",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Palatoplasty is done using vicryl sutures",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Buried penis is common complication after overcircumcision",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "One of serious complication of HD is intestinal obstruction",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Hypovolemic shock is associated with hypertension",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Hemorrhage is a common cause for septic shock",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Case with NIO should be managed with nasogastric tube",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In cases having laparotomy..oral feeding started two hours postoperatively?",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Duodenal web can cause partial intestinal obstruction?",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Rectal biopsy with ganglionic colon should go for colectomy",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Management of wilms tumor is radical nephrectomy",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Symptoms of pyloric stenosis started two days after birth",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "First radiological tool for diagnosis of CDH is xray",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Peeping testis can be managed either open approach or laparoscopic",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Baby with TEF should be suctioned very well",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Nursing care for abdominal exploration regarding ryle tubes and drains",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Hypospadias means presence of urethral opening above its normal site",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "TIP repair is common operation for hypospadias repair",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Urethrocutaneous fistula means track between urinary bladder and penile skin",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Circumcision can be done using gomco clamp",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Circumcision must be done without anesthesia",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Inguinal hernia in pediatrics cannot be done using laparoscopy",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Prolene is nonabsorbable sutures",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Appendectomy better be done using laparoscopy",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Wound care is important for guarding against wound infection",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Most common malignant tumour following neglected undescended testis is choriocarcinoma",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Hydrostatic reduction for intussusception may cause septic peritonitis",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The most accurate diagnostic tool for UDT is laparoscopy",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Most common type of anorectal malformation is rectourethral fistula",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Hydrocele should be operated once diagnosed",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Plain X-ray of a baby with duodenal atresia shows double bubble sign.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "In intussusception, the \"target sign\" is best seen on contrast enema.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "In congenital diaphragmatic hernia, the herniated abdominal contents compress the ipsilateral lung causing pulmonary hypoplasia.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Bilious vomiting is a common feature in infantile hypertrophic pyloric stenosis.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "The presence of a palpable \"olive\" mass in the right side of epigastrium is considered diagnostic of IHPS.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The first step in managing a newborn with congenital diaphragmatic hernia is immediate surgical repair.",
            options: ["True", "False"],
            answer: "False"
        }
        ]
    },
    evidenceBasedPractice: {
        mcq: [
        {
            question: "What is the main purpose of research?",
            options: ["To entertain readers", "To explore and explain phenomena", "To create fictional stories", "To ignore evidence"],
            answer: "To explore and explain phenomena",
            repeatCount: 2,
            repeatedIn: ["Midterm Practice", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Which of the following is a characteristic of research?",
            options: ["Subjective and biased", "Unorganized", "Based on evidence", "Non-replicable"],
            answer: "Based on evidence",
            repeatCount: 2,
            repeatedIn: ["Midterm Practice", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Which step comes first in the research process?",
            options: ["Data collection", "Identify the problem", "Report writing", "Data analysis"],
            answer: "Identify the problem",
            repeatCount: 2,
            repeatedIn: ["Midterm Practice", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Basic research mainly aims to:",
            options: ["Solve immediate practical problems", "Expand general knowledge", "Treat patients directly", "Summarize textbooks"],
            answer: "Expand general knowledge",
            repeatCount: 2,
            repeatedIn: ["Midterm Practice", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Quantitative research deals mainly with:",
            options: ["Drawings and images", "Personal experiences", "Open-ended observations", "Numerical data"],
            answer: "Numerical data",
            repeatCount: 2,
            repeatedIn: ["Midterm Practice", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Evidence-Based Nursing (EBN) is best defined as:",
            options: ["Nursing care based only on experience", "Nursing care based on personal beliefs", "Nursing care based on clinical expertise and current research evidence", "Nursing care based on patient opinion only"],
            answer: "Nursing care based on clinical expertise and current research evidence"
        },
        {
            question: "Applied research is used to:",
            options: ["Solve practical problems", "Entertain participants", "Write novels", "Predict imaginary events"],
            answer: "Solve practical problems",
            repeatCount: 2,
            repeatedIn: ["Midterm Practice", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Clinical question:",
            options: ["Textbooks", "The available researches", "Data bases", "Appraising"],
            answer: "The available researches",
            repeatCount: 8,
            repeatedIn: ["Midterm Practice", "Final Practice 2025", "Final Practice 2024", "Final Practice 2023", "Midterm Quiz Practice 2025", "Second Quiz Practice 2024", "Dr. Hala's Questions", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "How do nurses in hospitals keep up with the times and evidence-based practice?",
            options: ["They read updated literature", "They are creatures of habit-they don't change.", "They learn from their professional development specialist or education coordinator.", "They learn from other healthcare providers."],
            answer: "They read updated literature",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Dr. Hala's Questions"]
        },
        {
            question: "What is the best source to use when conducting a level 1 systematic meta-analysis of the literature?",
            options: ["An electronic database", "Doctoral dissertations", "The Cochrane Statistical Methods", "An electronic database and Doctoral dissertation"],
            answer: "The Cochrane Statistical Methods",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Dr. Hala's Questions"]
        },
        {
            question: "Nursing research is significant to the profession of nursing because it promotes what?",
            options: ["More specifically defined nursing practice responsibilities", "Decreased responsibility, within the practice of nursing", "Generation of a specialized body of nursing knowledge for use in nursing practice", "Decreased accountability, within the practice of nursing"],
            answer: "Generation of a specialized body of nursing knowledge for use in nursing practice",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Dr. Hala's Questions"]
        },
        {
            question: "In adult female taking hormonal contraceptive method, what is the probability of getting breast cancer? This question relates to which of the following categories:",
            options: ["Intervention", "Diagnosis", "Frequency", "Etiology"],
            answer: "Etiology",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Final Practice 2023"]
        },
        {
            question: "A researcher takes a sample of healthy individuals, and divided them into 2 groups (smokers group non-smokers group) and relate that to the following occurrence of lung cancer in the 2 groups. Researcher utilizes which of the following study design:",
            options: ["Case-series", "Ecological study", "Cohort study", "Cross-sectional study"],
            answer: "Cohort study",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Disadvantages of case control studies include all of the following EXCEPT:",
            options: ["Difficulty in selecting control groups", "Risk of bias is increased", "Can not prove causality", "Not suitable for rare conditions"],
            answer: "Not suitable for rare conditions",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "If you want to assess risk factors of having a child with Down syndrome, you should utilize which of the following research designs:",
            options: ["Cohort study", "Case Control study", "Qualitative studies", "RCT"],
            answer: "Case Control study"
        },
        {
            question: "One advantage of Meta analysis is Precision which means:",
            options: ["The relies on statistical formulas", "The ability to draw conclusions about how big an effect an intervention has", "The probability of detecting a true relationship between variables", "The easiness in selecting control group"],
            answer: "The probability of detecting a true relationship between variables",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Which of the following statement reflect the meaning of measurement error?",
            options: ["It occurs if outcomes are measured in different strategies for all subjects", "It can occur if outcome assessor knows which group the subject is in", "It reflects the way the subjects behave and report their symptoms", "It reflects the human tendency to push results in the direction that they are predicted to go"],
            answer: "It occurs if outcomes are measured in different strategies for all subjects",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Which of the following statement reflect the meaning of measurement bias?",
            options: ["It can occurs if outcome assessor knows which group the subject is in", "It reflects the human tendency to push results in the direction that they are predicted to go", "It occurs if outcomes are measured in different strategies for all subjects", "It can be avoided by single blinding approach"],
            answer: "It can occurs if outcome assessor knows which group the subject is in",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Are constant low-pressure beds more effective than high specification foam mattresses in reducing pressure ulcer? What is the missed element in this question?",
            options: ["Population", "Intervention", "Outcome", "Comparison"],
            answer: "Population",
            repeatCount: 4,
            repeatedIn: ["Final Practice 2025", "Final Practice 2023", "Midterm Quiz Practice 2024", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Are warm compresses being more effective than cold compresses in reducing pain resulting from episiotomy? What is the most appropriate research design to answer this clinical question?",
            options: ["Cross-sectional", "Cohort.", "Case-control", "RCT"],
            answer: "RCT",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "In adult female with human papilloma virus, what is the probability of getting cervical cancer? This question relates to which of the following categories:",
            options: ["Intervention", "Diagnosis", "Frequency", "Prognosis"],
            answer: "Prognosis",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "A nurse researcher want to examine the effect of heart disease during pregnancy on mode of delivery, the best design to be utilized for this is:",
            options: ["Cohort studies", "Case Control", "Qualitative studies", "RCT"],
            answer: "Cohort studies"
        },
        {
            question: "The Optimal study design that help nurses to answer a clinical question about effectiveness of an intervention is:",
            options: ["Randomized controlled trial", "Cohort studies", "Case-control studies", "Cross-sectional study"],
            answer: "Randomized controlled trial"
        },
        {
            question: "For pregnant women, is oral glucose tolerance test as accurate as glycoslated hemoglobin for diagnosing gestational diabetes? This question relates to which of the following categories:",
            options: ["Intervention", "Diagnosis.", "Frequency", "Prognosis"],
            answer: "Diagnosis.",
            repeatCount: 4,
            repeatedIn: ["Final Practice 2025", "Final Practice 2023", "Midterm Quiz Practice 2024", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "For pregnant women, is oral glucose tolerance test as accurate as glycosylated hemoglobin for diagnosing gestational diabetes? This question relates to which of the following categories:",
            options: ["Intervention", "Diagnosis", "Frequency.", "Prognosis"],
            answer: "Diagnosis",
            repeatCount: 4,
            repeatedIn: ["Final Practice 2025", "Final Practice 2023", "Midterm Quiz Practice 2024", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Among 50 patients with hepatitis C virus, 35 were detected using ELISA test and 15 were not. Given the previous data you can know which of the following:",
            options: ["True negative", "Sensitivity", "False positive", "Specificity"],
            answer: "Sensitivity"
        },
        {
            question: "One statistical measure used to exclude that the effect of the treatment could occurred by chance is:",
            options: ["Number needed to harm", "Number needed to treat", "P value", "Odd ratio"],
            answer: "P value",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "What is the incidence of postpartum hemorrhage among multiparous women? This question relates to which of the following categories:",
            options: ["Intervention", "Diagnosis", "Frequency", "Prognosis"],
            answer: "Frequency",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "If you want to study the effectiveness of back massage on labor pain for primiparous women and you need to have a \"massage\" and \"no massage\" groups equal with respect to extraneous characteristics. To do this you have to utilize which of the following:",
            options: ["Single blinding", "Intention to treat analysis.", "Random assignment", "Double blinding"],
            answer: "Random assignment",
            repeatCount: 4,
            repeatedIn: ["Final Practice 2025", "Final Practice 2023", "Midterm Quiz Practice 2024", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Intention to treat analysis means that:",
            options: ["Your attention should be given to treatment group", "Analyze only subjects who complete the treatment", "Subjects should be analyzed in the groups to which they were randomized", "Exclude subjects who has an adverse effect from treatment from analysis"],
            answer: "Subjects should be analyzed in the groups to which they were randomized",
            repeatCount: 4,
            repeatedIn: ["Final Practice 2025", "Final Practice 2023", "Midterm Quiz Practice 2024", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "To ensure that the study sample is homogenous, you should perform which of the following:",
            options: ["Select subjects randomly", "Ensure that the study groups are large enough", "Apply intention to treat principle", "Apply relevant inclusion/exclusion criteria"],
            answer: "Apply relevant inclusion/exclusion criteria",
            repeatCount: 3,
            repeatedIn: ["Final Practice 2025", "Midterm Quiz Practice 2024", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Which of the following is true about allocation concealment?",
            options: ["It prevents selection bias.", "It maintains comparable groups", "It ensures a representative sample", "Patient/physician is blinded to the treatment allocation"],
            answer: "It prevents selection bias.",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "When a diagnostic test is 80% sensitive this means that:",
            options: ["It detects 20% of patients with the disease", "It has 20% false positive results", "It has 20% false negative results", "It detects 80% of patients without the disease"],
            answer: "It has 20% false negative results"
        },
        {
            question: "One method to maintain a comparable treatment and control groups is:",
            options: ["Intention to treat analysis", "Random assignment", "Apply relevant inclusion/exclusion criteria.", "Random sample"],
            answer: "Random assignment",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Final Practice 2023"]
        },
        {
            question: "If the value of 0.05 is set as the threshold for statistical significance and the p-value of your test is 0.03, this means that:",
            options: ["The intervention under investigation is not effective", "The researcher can accept the null hypothesis", "The result of the study is statistically significant", "The probability of the result occurring by chance is more than 5%"],
            answer: "The result of the study is statistically significant",
            repeatCount: 3,
            repeatedIn: ["Final Practice 2025", "Final Practice 2023", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "If the value of 0.05 is set as the threshold for statistical significance and the p-value of your test is 0.14, this means that:",
            options: ["The researcher can reject the null hypothesis", "The researcher accept the null hypothesis", "The result is statistically significant", "The probability that the result occurred by chance is less than 5%"],
            answer: "The researcher accept the null hypothesis",
            repeatCount: 3,
            repeatedIn: ["Final Practice 2025", "Final Practice 2023", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Which of the following statements is true?",
            options: ["All systematic reviews are meta-analyses", "All meta-analyses are systematic reviews", "Systematic reviews and meta-analyses are the same", "None of the above"],
            answer: "All meta-analyses are systematic reviews",
            repeatCount: 6,
            repeatedIn: ["Final Practice 2025", "Final Practice 2024", "Final Practice 2023", "Dr. Hala's Questions", "Research Design Questions", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Which of the following statements is true about placebo effect?",
            options: ["The measurable or observable improvement in health attributable to actual treatment", "The effect that is attributable to the expectation that the treatment will have an effect", "The control group should not receive a placebo to eliminate the placebo effect", "It is more common to occur in a trial where a treatment is compared with placebo"],
            answer: "The effect that is attributable to the expectation that the treatment will have an effect",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Which of the following statement is NOT true about specificity of diagnostic test?",
            options: ["It avoids false positive result", "It is the ability of a test to exclude non-diseased person", "The implication of low specificity test is declaring that disease is present when it really is not", "The implications of a test that is not very specific is missing disease"],
            answer: "The implications of a test that is not very specific is missing disease"
        },
        {
            question: "In adult male with inguinal hernia, what is the increased risk of strangulation? This question relates to which of the following categories:",
            options: ["Prognosis"],
            answer: "Prognosis",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Nurses must verify that the information supporting their clinical care is.....",
            options: ["Detailed", "Simple", "Applicable", "Attractive"],
            answer: "Applicable",
            repeatCount: 3,
            repeatedIn: ["Final Practice 2025", "Second Quiz Practice 2024", "Dr. Hala's Questions"]
        },
        {
            question: "Anything from a word to several sentences taken word-for-word from the original source and enclosed in quotation marks is..",
            options: ["Paraphrase.", "Summary", "Quotation", "Summarizing"],
            answer: "Quotation",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Dr. Hala's Questions"]
        },
        {
            question: "Discrimination is when people are denied their rights because they belong to some unfavored group, and it is addressed with legal action or a change in social practices is....",
            options: ["Weak summary", "Strong summary.", "Paraphrase.", "Summary"],
            answer: "Strong summary.",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Dr. Hala's Questions"]
        },
        {
            question: "Learning is.....",
            options: ["Level 1 of evaluation.", "Level 2 of evaluation", "Level 3 of evaluation", "Level 4 of evaluation"],
            answer: "Level 2 of evaluation"
        },
        {
            question: "Cannot provide informed consent in the event of ......",
            options: ["Acute head trauma.", "Anemia.", "Diabetes mellitus.", "Headache"],
            answer: "Acute head trauma."
        },
        {
            question: "This enables critical care nurses concerned with similar care issues to better understand what has been successful and what has not is......",
            options: ["Evidence-based practice (Step 3)", "Evidence-based practice (Step 4)", "Evidence-based practice (Step 5)", "Evidence-based practice (Step 6)"],
            answer: "Evidence-based practice (Step 5)"
        },
        {
            question: "This enables critical care nurses concerned with similar care issues to better understand what has be successful and what has not is.....",
            options: ["Evidence-based practice (Step 3)", "Evidence-based practice (Step 4)", "Evidence-based practice (Step 5)", "Evidence-based practice (Step 6)"],
            answer: "Evidence-based practice (Step 5)"
        },
        {
            question: "This enables critical care nurses concerned with similar care issues to better understand what has been successful and what has not:",
            options: ["Evidence-based practice (Step 5)", "Evidence-based practice (Step 4)", "Evidence-based practice (Step 6)", "Evidence-based practice (Step 3)"],
            answer: "Evidence-based practice (Step 5)"
        },
        {
            question: "Rapid critical appraisal involves using two tools that help nurses determine if a research study is worthy of keeping in the body of evidence. This is:",
            options: ["Phase 1 of critical appraisal", "Phase 2 of critical appraisal", "Phase 3 of critical appraisal", "Phase 4 of critical appraisal"],
            answer: "Phase 1 of critical appraisal"
        },
        {
            question: "Critical appraisal helps nurses understand the literature so they can......",
            options: ["Design it.", "Collect it", "Analyze it", "Implement it"],
            answer: "Implement it",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Dr. Hala's Questions"]
        },
        {
            question: "Key Elements to Foster EBP ARE.....",
            options: ["Always question current practices as nursing professional.", "Integrate EBP as higher standard/mission/philosophy and include competencies for EBP", "EBP mentors for skills and knowledge availability to others to provide and help.", "All answers are true"],
            answer: "All answers are true"
        },
        {
            question: "Level VII of evidence is.....",
            options: ["Evidence from case-control or cohort studies", "Evidence from systematic reviews of descriptive or qualitative studies", "Evidence from a single descriptive or qualitative study", "Evidence from expert opinions"],
            answer: "Evidence from expert opinions"
        },
        {
            question: "What sources of evidence are located at the top of the evidence hierarchy?",
            options: ["Case control studies", "Randomized control trials", "Systematic reviews", "Case studies"],
            answer: "Systematic reviews"
        },
        {
            question: "A systematic approach to investigating a specific topic or problem in order to gain knowledge and find answers to questions is known as the...",
            options: ["Research design", "Research theory", "Research hypothesis", "Research process"],
            answer: "Research process"
        },
        {
            question: "Which of the following is NOT correct about the importance of the Research Process?",
            options: ["Lacks a Framework for Investigation", "Promotes Critical Thinking and Problem-Solving", "Contributes to Knowledge and Innovation", "Supports Informed Decision-Making"],
            answer: "Lacks a Framework for Investigation"
        },
        {
            question: "What is the first step in the research process?",
            options: ["Literature review", "Problem identification", "Hypothesis testing", "Data collection"],
            answer: "Problem identification"
        },
        {
            question: "Which of the following is true statement about \"Analyzing the collected data using appropriate statistical or qualitative techniques to draw meaningful conclusions\"?",
            options: ["Literature review", "Problem identification", "Hypothesis testing", "Data analysis"],
            answer: "Data analysis"
        },
        {
            question: "Gathering relevant data through various methods, such as surveys, interviews, experiments, or observations is known as the...",
            options: ["Hypothesis testing", "Data collection", "Literature review", "Problem identification"],
            answer: "Data collection"
        },
        {
            question: "Which of the following is NOT a benefit of good research?",
            options: ["Critical Thinking", "Problem-Solving", "Improved Memory", "Data Analysis."],
            answer: "Improved Memory"
        },
        {
            question: "What is the final step in the research process?",
            options: ["Data collection.", "Data analysis", "Conclusion and recommendation", "Literature review"],
            answer: "Conclusion and recommendation"
        },
        {
            question: "The methods should produce consistent results is known as the..",
            options: ["Reliability.", "Validity.", "Data analysis.", "Results"],
            answer: "Reliability."
        },
        {
            question: "The process of analyzing data requires which of the following skills?",
            options: ["Memorization.", "Critical Thinking.", "Artistic Ability.", "Physical Strength"],
            answer: "Critical Thinking."
        },
        {
            question: "Research helps develop solutions based on rather than assumptions or anecdotal information.",
            options: ["Luck.", "Intuition.", "Evidence.", "Personal Opinions"],
            answer: "Evidence."
        },
        {
            question: "Which of the following statements best describes the relationship between research and critical thinking?",
            options: ["Research is a type of critical thinking.", "Critical thinking is a skill used in research.", "Research and critical thinking are unrelated.", "Critical thinking is more important than research"],
            answer: "Critical thinking is a skill used in research."
        },
        {
            question: "Which of the following is an advantage of case-control study?",
            options: ["Multiple disease outcomes following a selected exposure can be mainly studied", "It is possible to determine the true incidence of the disease", "Not dependent on recall by subjects in the study", "It may be used to study etiology of a rare disease"],
            answer: "It may be used to study etiology of a rare disease",
            repeatCount: 3,
            repeatedIn: ["Final Practice 2025", "Final Practice 2023", "Dr. Lawahez's Questions"]
        },
        {
            question: "Which of the following is an advantage of quantitative research? EXCEPT",
            options: ["Larger sample sizes.", "Objective measurement", "Deductive reasoning", "Subjective interpretation"],
            answer: "Subjective interpretation"
        },
        {
            question: "Which research method primarily uses numerical data and statistical analysis?",
            options: ["Qualitative research.", "Quantitative research", "Mixed methods research", "Action research"],
            answer: "Quantitative research"
        },
        {
            question: "What is the primary goal of qualitative research?",
            options: ["To test hypotheses", "To generalize findings to a larger population", "To understand the meaning and experiences of individuals", "To predict future trends"],
            answer: "To understand the meaning and experiences of individuals"
        },
        {
            question: "Which of the following is a common data collection method in qualitative research?",
            options: ["Surveys", "Experiments", "Interviews.", "Standardized tests"],
            answer: "Interviews."
        },
        {
            question: "What is the concept of \"triangulation\" in research?",
            options: ["Using multiple methods or data sources in qualitative research to develop a comprehensive understanding of phenomena", "Using single methods to collect data on the same phenomenon", "Analyzing data from single angles to gain a deeper understanding", "Combining quantitative and qualitative research methods in a multiple study"],
            answer: "Using multiple methods or data sources in qualitative research to develop a comprehensive understanding of phenomena"
        },
        {
            question: "Which research method is more likely to use open-ended questions?",
            options: ["Qualitative Research", "Quantitative Research", "Both equally", "N/A"],
            answer: "Qualitative Research"
        },
        {
            question: "Which the following one means the ability to apply the above information to a clinical issue?",
            options: ["Clinical judgment.", "Internal evidence.", "Clinical reasoning.", "Available healthcare resources."],
            answer: "Clinical reasoning."
        },
        {
            question: "Which one of the following considered as a sources used for evidence-based practice?",
            options: ["Journals.", "Clinical judgment.", "Internal evidence.", "Clinical reasoning."],
            answer: "Internal evidence."
        },
        {
            question: "Which one of the following focus n the extent to which a study's design, conduct, and analysis have minimized selection, measurement, and confounding biases?",
            options: ["Qualityof the Scientific Evidence.", "Quantityof the Scientific Evidence.", "Consistencyof the Scientific Evidence.", "Applicabilityof the Scientific Evidence,"],
            answer: "Qualityof the Scientific Evidence."
        },
        {
            question: "......is the extent to which as study, design, conduct and analysis have minimized selection, measurement, and confounding biases.",
            options: ["Strength of the scientific", "Quantity", "Quality", "Consistently"],
            answer: "Quality"
        },
        {
            question: "Which one of the following is the consideration of critical appraisal?",
            options: ["Evidence-Based journals.", "Systematic reviews.", "Level of evidence.", "Evidence-Based Nursing"],
            answer: "Level of evidence."
        },
        {
            question: "Which of the following ensures that the outcomes of research evidence are shared with other:",
            options: ["Cultivate a spirit of inquiry.", "Evaluate the outcomes of the practice change based on evidence.", "Disseminate the outcomes of the evidence based practice change.", "Integrate the evidence with clinical expertise and patient preferences"],
            answer: "Disseminate the outcomes of the evidence based practice change."
        },
        {
            question: "Which of the following consistently questioning attitude toward practice?",
            options: ["Critical appraisal of evidence.", "Evaluate the outcomes of the practice change based on evidence.", "Search for the best evidence.", "Cultivate a spirit of inquiry"],
            answer: "Cultivate a spirit of inquiry"
        },
        {
            question: "Which of the following focused on consumers of health care services want to participate in theclinical decision-making process?",
            options: ["Disseminate the outcomes of the evidence-based practice change", "Integrate the evidence with clinical expertise and patient preferences,", "Cultivate a spirit of inquiry", "Evaluate the outcomes of the practice change based on evidence."],
            answer: "Integrate the evidence with clinical expertise and patient preferences,"
        },
        {
            question: "Which of the following is focused on assessing a patient's condition through subjective history taking, through physical examination and laboratory findings?",
            options: ["Clinical judgment", "Clinical reasoning", "Evaluation", "Internal evidence"],
            answer: "Clinical judgment"
        },
        {
            question: "RCTs refers to....",
            options: ["Randomized cohort trails", "Randomized cohort", "Randomized control studies", "Randomized control trails"],
            answer: "Randomized control trails"
        },
        {
            question: "Which of the following concerned with how the change affected patient outcomes?",
            options: ["Evaluate the outcomes of the practice change based on evidence.", "Integrate the evidence with patient preferences to make the best clinical decision.", "Disseminate the outcomes of the evidence based change.", "Critical appraisal of evidence."],
            answer: "Evaluate the outcomes of the practice change based on evidence."
        },
        {
            question: "PICOT questions refers to...",
            options: ["Problem, input, case, outcome, and target", "Patient, input, comparison, outcome, and time boundaries", "Patient, intervention, comparison, outcome, and time frames,", "Problem, input, case, outcome, and time boundaries."],
            answer: "Patient, intervention, comparison, outcome, and time frames,"
        },
        {
            question: "Which of the following considers kind of PICOT question ?",
            options: ["Meaning, diagnosis, intervention, prognosis, vention, prognosis, and etiology", "Assessment, diagnosis, intervention, prediction, and evaluation.", "Meaning, assessment, prediction,, etiology, and evaluation.", "Meaning, assessment, prognosis, etiology, and evaluation."],
            answer: "Meaning, diagnosis, intervention, prognosis, vention, prognosis, and etiology"
        },
        {
            question: "is a research service of the National library of Medicine.",
            options: ["Jonna Briggs Institute.", "CINAHL", "Cochrane library.", "PubMed."],
            answer: "PubMed."
        },
        {
            question: "One of the main barriers to answer the clinical questions is:",
            options: ["Lack of research values and concerns", "Lack of self-esteem", "Lack of computer skills", "Difficult transportation"],
            answer: "Lack of computer skills"
        },
        {
            question: "It is important to take the consideration about ....in critical appraisal.",
            options: ["The background knowledge of the research.", "The hierarchy or level of evidence", "The structure of the clinical research.", "The date of publication of the research."],
            answer: "The hierarchy or level of evidence"
        },
        {
            question: "Critical appraisal is defined as:",
            options: ["It is evaluating the cost of the research", "The process of carefully and systematically examining research to judge it's validity, reliability andrelevance to a particular context", "It is a problem statement to answer the clinical research questions.", "A collaboration between Liberian and clinicians to answer the clinical question."],
            answer: "The process of carefully and systematically examining research to judge it's validity, reliability andrelevance to a particular context"
        },
        {
            question: ".... includes scientific knowledge, practical knowledge, and clinical knowledge.",
            options: ["Subjective knowledge", "Contextual knowledge.", "Background knowledge.", "Knowledge of the family."],
            answer: "Background knowledge."
        },
        {
            question: "the important of clinical judgment focuses on:",
            options: ["To aid in clinical decision making.", "To grasp the situation at your hand..", "Taking feedback of the research.", "To form your idea about the research"],
            answer: "To aid in clinical decision making."
        },
        {
            question: "Reflection-in-action means:",
            options: ["Nurse's ability to read the patient's response to the nursing intervention.", "It is another activity to build clinical judgment by applying safe practice experience.", "What nurses gain from the experience contributes to their clinical knowledge for clinical judgment.", "Reviewing reactions, and interactions of an patient situation"],
            answer: "Nurse's ability to read the patient's response to the nursing intervention."
        },
        {
            question: "The introduction of the research should clarify.",
            options: ["The purpose of the study.", "The literature review of the study.", "The research question of the study.", "The feedback of the research."],
            answer: "The purpose of the study."
        },
        {
            question: "Creating a question and answer club is an important...... for solving the barriers of answering questions.",
            options: ["Ignorance about using technology.", "Carrying smartphone for rabid access to information.", "Negative attitudes to research questions.", "lack of support from your organization."],
            answer: "Negative attitudes to research questions."
        },
        {
            question: "PICOTT is defining as:",
            options: ["Patients, integration, comparison, outcome, timing, correction of action", "People, Interaction, Correlation, Output, Timeline, Treatment ts or clients.", "Population. Intervention. Comparison. Outcome. Time Type of Question"],
            answer: "Population. Intervention. Comparison. Outcome. Time Type of Question"
        },
        {
            question: "........... is considered one of the evidence-based practice integration.",
            options: ["Promoting supporting environment", "Disseminate evidence", "Defining mental framework"],
            answer: "Promoting supporting environment"
        },
        {
            question: "The main job of the project team of evidence-based practice.",
            options: ["Develop clinical tools", "Improving the quality of healthcare.", "Identifying the roles of persons for implementing the evidence in practice."],
            answer: "Identifying the roles of persons for implementing the evidence in practice."
        },
        {
            question: "The vision of evidence-based practice focused on:",
            options: ["Understanding the needs of clinical setting.", "Achievement of excellence in clinical practice.", "High priority of clinical issues"],
            answer: "Achievement of excellence in clinical practice."
        },
        {
            question: "The key stalk holders related to:",
            options: ["The barriers of applying the evidence-based practice.", "The patients or clients", "The organization which implementing the evidence-based practice."],
            answer: "The patients or clients"
        },
        {
            question: "Which of the following statements most accurately conveys the relationship between systematic reviews and clinical practice guidelines ?",
            options: ["Clinical practice guidelines normally integrate the results of systematic reviews into their recommendations", "Clinical practice guidelines are a more reliable and vaid source of guidelines than systematic reviews.", "Clinical practice guidelines and systematic reviews are largely synonymous.", "In the absence of a relevant and current systematic review, clinicians should base their practice on available clinical practice guidelines."],
            answer: "Clinical practice guidelines normally integrate the results of systematic reviews into their recommendations"
        },
        {
            question: "The final step of the process of implementing evidence-based practice is:",
            options: ["Defining and demonstrating the evidence-based practice.", "Evaluating the process of evidence-based practice.", "Implementing the evidence-based practice."],
            answer: "Evaluating the process of evidence-based practice."
        },
        {
            question: "A panel has been established and commissioned with creating a new clinical practice guideline for the assessment and device selection for vascular access. Which of the following activities should the panel prioritize before beginning their literature review?",
            options: ["Identifying evidence sources that will address clinicians' potential reluctance to implement the new guideline.", "Gaining input from the peer reviewers who will evaluate the finished guideline.", "Identifying the inclusion and exclusion criteria for evidence.", "Drafting preliminary practice guideline."],
            answer: "Identifying the inclusion and exclusion criteria for evidence."
        },
        {
            question: "A nurse is conducting a search for clinical practice guidelines that address the management of constipation in the elderly. Which of the following principles should the nurse integrate into the search?",
            options: ["The nurse should reject guideline that have included levels III and IV evidence.", "The nurse should appraise the applicability and relevance of guidelines before implementing them.", "A high-quality clinical practice guideline should have universal applicability."],
            answer: "The nurse should appraise the applicability and relevance of guidelines before implementing them."
        },
        {
            question: "A nurse has referred to a clinical practice guideline that addresses prenatal screening. The nurse would recognize that which of the following phenomena provides the best rational for consulting clinical practice guidelines when planning and providing care?",
            options: ["Clinical practice guidelines are a form of evidence that is superior to systematic reviews.", "Significant variations in care exist between different region and institutions.", "The complexity and volume of research means that clinicians do not have the specialized skills needed to implement research findings.", "Clinicians frequently lack access to databases and publications"],
            answer: "Significant variations in care exist between different region and institutions."
        },
        {
            question: "A nurse has consulted clinical practice guideline addressing the prevention of foot complications among patients with diabetes. Which of the following considerations should the nurse prioritize when appraising the guideline ?",
            options: ["The authors' affiliations and qualifications.", "The nature and reputation of the sponsoring body.", "Clinical applicability of the recommendations.", "Validity and reliability of the recommendations"],
            answer: "Validity and reliability of the recommendations"
        },
        {
            question: "A public health nurse has noted that U.S. Preventive Services Task Force (USPT F) recommends screening for chlamydial infection for all sexually active nonpre nonpregnant young women aged 24 and younger and for older nonpregnant women who are at increased risk. This recommendation is classified as a grade (A) recommendation. This primarily means that:",
            options: ["The recommendation is based solely on randomized controlled trails.", "There is good evidence that doing so improves patients' health outcomes", "The recommendation is based on the fact that implementing the recommendation will not harm patients.", "The evidence underlying the recommendation has been classified as\" authoritative\""],
            answer: "There is good evidence that doing so improves patients' health outcomes"
        },
        {
            question: "Timeline for success is an important element of evidence-based practice.",
            options: ["Promotion.", "Prevention.", "Integration."],
            answer: "Integration."
        },
        {
            question: "When appraising a clinical guideline around interventions for postpartum depression, which of the following is most likely to be of use to an obstetrical nurse ?",
            options: ["The USPSTF", "The AGREE instrument", "PubMed", "American Nurses Association online resources."],
            answer: "The AGREE instrument"
        },
        {
            question: ".... participants. combine with interactive dialogue to fully engage discussion.",
            options: ["Peer review.", "Reflection.", "Probing questions."],
            answer: "Probing questions."
        },
        {
            question: "One of the important items of the process of implementing evidence in practice is:",
            options: ["Planning for change", "Identifying stalk holders.", "Celebrating success."],
            answer: "Planning for change"
        },
        {
            question: ".... is considered as openness, coping skills, and competence in EBP that may play important role in success of EBP implementation.",
            options: ["The consumer.", "The intervention", "The clinician.", "The organization"],
            answer: "The clinician."
        },
        {
            question: ".... should include effectiveness, complexity and training or tools.",
            options: ["The evaluation.", "The planning.", "The intervention"],
            answer: "The intervention"
        },
        {
            question: "To provide patient care of the highest quality, nurses utilize an evidence-based practice approach because evidence-based practice is:",
            options: ["A guide for nurses in making clinical decisions.", "Based on the latest textbook information.", "Easily attained at the bedside.", "Always right for all situations"],
            answer: "A guide for nurses in making clinical decisions.",
            repeatCount: 3,
            repeatedIn: ["Final Practice 2023", "Midterm Quiz Practice 2024", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "In evidence-based practice, the nurse can make clinical decisions using her clinical expertise in all of the following except:",
            options: ["Identify patient's unique health state", "Identify risks and benefits of interventions", "Use their professional authority to argue patient", "Use of available resources to achieve desired patient outcomes"],
            answer: "Use their professional authority to argue patient"
        },
        {
            question: "During the first step of evidence-based practice (EBP), development of a clinical question:",
            options: ["Must follow the sequence of PICO", "Does not allow for identification of key words", "Must contain all of the PICO elements", "Does not have to follow the sequence of PICO"],
            answer: "Does not have to follow the sequence of PICO",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2023", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Evidence-based care started in nursing as a way to:",
            options: ["Promote technological advances in nursing", "Incorporate collaboration within all health care disciplines", "Integrate individual experience with clinical research", "Teach nursing students the art and science of nursing"],
            answer: "Integrate individual experience with clinical research"
        },
        {
            question: "The first step in evidence-based practice is to ask a clinical question. In doing so, the nurse needs to realize that the question:",
            options: ["Is more important than its format", "Will lead you to hundreds of articles that must be read", "May be easier if in PICO format", "May be more useful the more general it is"],
            answer: "May be easier if in PICO format",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2023", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "In adult female taking hormonal contraceptive method, what is the probability of getting cervical cancer? This question relates to which of the following categories:",
            options: ["Intervention", "Diagnosis.", "Frequency", "Prognosis"],
            answer: "Prognosis",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Final Practice 2023"]
        },
        {
            question: "For critically ill children, are constant low-pressure beds more effective than high specification foam mattresses? What is the missing element in this question?",
            options: ["Population.", "Intervention", "Outcome", "Comparison"],
            answer: "Outcome",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2023", "Midterm Quiz Practice 2024"]
        },
        {
            question: "If you want to study the effectiveness of back massage on labor pain for primiparous women and you need to have a \"massage\" and \"no massage\" groups equal with respect to extraneous characteristics, you have to utilize which of the following:",
            options: ["Single blinding", "Intention to treat analysis", "Random assignment", "Double blinding"],
            answer: "Random assignment",
            repeatCount: 4,
            repeatedIn: ["Final Practice 2025", "Final Practice 2023", "Midterm Quiz Practice 2024", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Here is a sample synthesis table:",
            options: ["Impact on design", "Impact on outcomes", "Impact on tools.", "Impact on data collection"],
            answer: "Impact on outcomes"
        },
        {
            question: "All of the following statements are true about placebo effect EXCEPT:",
            options: ["The measurable or observable improvement in health attributable to actual treatment", "The effect that is attributable to the expectation that the treatment will have an effect", "The control group should receive a placebo to eliminate the placebo effect", "It is more common to occur in a trial where a treatment is compared with placebo"],
            answer: "The measurable or observable improvement in health attributable to actual treatment"
        },
        {
            question: "Which of the following statements reflect the meaning of measurement error:",
            options: ["It can occur if outcome assessor knows which group the subject is in", "It occurs if outcomes are measured in different strategies for all subjects", "It reflects the way the subjects report their symptoms when they know which group they are in", "It reflects the human tendency to push results in the direction that they are predicted to go"],
            answer: "It occurs if outcomes are measured in different strategies for all subjects"
        },
        {
            question: "You critically read a clinical trial aiming to find an answer to the question \"Are the methods used in the study correct and are the results accurate?\" This question refers to:",
            options: ["External validity.", "Data collection", "Internal validity", "Reliability"],
            answer: "Internal validity"
        },
        {
            question: "Are the methods used in the study correct and are the results accurate? This question refers to:",
            options: ["External validity", "Data collection", "Internal validity", "Generalization"],
            answer: "Internal validity",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2023", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Critical appraisal of research article includes the following aspects EXCEPT:",
            options: ["Validity of study findings", "Study results", "Author affiliation", "Applicability of the results"],
            answer: "Author affiliation"
        },
        {
            question: "Among 60 women having newborns with Down syndrome, 45 were detected using 1st trimester scan and 15 were not. Given the previous data you can know which of the following:",
            options: ["True negative", "Sensitivity", "False positive", "Specificity"],
            answer: "Sensitivity"
        },
        {
            question: "When a test is 80% sensitive, this means that:",
            options: ["It detects 20% of patients with the disease", "It has 20% false positive results", "It has 20% false negative results", "It detects 80% of patients without the disease"],
            answer: "It has 20% false negative results"
        },
        {
            question: "In evaluation of diagnostic test, the term true negative means:",
            options: ["The test is positive and the disease really present", "The patient does not have the disease and the test is positive", "The patient does not have the disease and the test is negative", "The patient has the disease but the test is negative"],
            answer: "The patient does not have the disease and the test is negative"
        },
        {
            question: "Which of the following statements is NOT true about specificity of diagnostic test:",
            options: ["It avoids false positive result", "The implication of a test that is not very specific is missing disease", "It is the ability of a test to exclude non-diseased person", "The implication of low specificity test is declaring that disease is present when it really is not"],
            answer: "The implication of a test that is not very specific is missing disease"
        },
        {
            question: "The accuracy of the data directing a nurse's clinical treatment must be ensured:",
            options: ["Detailed.", "Simple", "Applicable", "Attractive"],
            answer: "Applicable"
        },
        {
            question: "Whether it's a single word or multiple phrases, everything that is directly quoted from the original source and is encased in quotation marks is referred to as:",
            options: ["Paraphrase", "Summary", "Quotation", "Summarizing"],
            answer: "Quotation"
        },
        {
            question: "People are denied their rights when they are a member of an underrepresented group. This is known as discrimination, and it can be stopped by taking legal action or changing societal norms:",
            options: ["Weak summary", "Strong summary", "Paraphrase.", "Summary"],
            answer: "Strong summary"
        },
        {
            question: "What is the level of evaluation of Learning?",
            options: ["Level 1 of evaluation.", "Level 2 of evaluation", "Level 3 of evaluation", "Level 4 of evaluation"],
            answer: "Level 2 of evaluation"
        },
        {
            question: "In what way do nurses who work in hospitals stay current on technology and evidence-based practice?",
            options: ["They read updated literature", "They are creatures of habit--they don't change.", "They learn from their professional development specialist or education coordinator.", "They learn from other healthcare providers."],
            answer: "They read updated literature"
        },
        {
            question: "How should a level I systematic meta-analysis of the literature be conducted? What is the best source to use?",
            options: ["An electronic database", "The Cochrane Statistical Methods", "Doctoral dissertations.", "An electronic database and Doctoral dissertation"],
            answer: "The Cochrane Statistical Methods"
        },
        {
            question: "The level of evidence with the lowest quality is:",
            options: ["Level I", "Level II", "Level III", "Level VII"],
            answer: "Level VII"
        },
        {
            question: "Organizing techniques that enhance integrating evidence-based practice into nursing practice:",
            options: ["Motivate the staff to conduct research", "Evidence researches must be published at proper enough time", "Rewarding staff for their efforts in evidence integration to improve staff satisfaction", "Poor communication between patients and staff"],
            answer: "Rewarding staff for their efforts in evidence integration to improve staff satisfaction",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2023", "Dr. Lawahez's Questions"]
        },
        {
            question: "What level of evidence is derived from randomized controlled trials that have completed systematic reviews or meta-analyses:",
            options: ["Level I of Evidence", "Level II of Evidence", "Level III of Evidence.", "Level IV of Evidence"],
            answer: "Level I of Evidence"
        },
        {
            question: "It is vital to integrate the evidence with other sources after evaluating it:",
            options: ["The provider's expertise.", "The patient's preferences", "The provider's expertise and patient's preferences", "No one from previous"],
            answer: "The provider's expertise and patient's preferences"
        },
        {
            question: "Outcomes evaluation:",
            options: ["It is important to evaluate the outcomes in a real-world clinical setting", "It is important to evaluate the outcomes in a virtual-world clinical setting", "It is important to evaluate the outcomes in a real-world setting", "No one from previous is right"],
            answer: "It is important to evaluate the outcomes in a real-world clinical setting"
        },
        {
            question: "The following basic patient protection rights have been established by the American Nurses Association (ANA):",
            options: ["Right to payment for participation", "Right to manipulate data", "Right to self-determination and informed consent", "Right to skip study procedures"],
            answer: "Right to self-determination and informed consent"
        },
        {
            question: "For the institutional review board is accountable:",
            options: ["Protecting subjects from risk and loss of personal rights and dignity", "Protecting subjects from only risk", "Protecting subjects from only loss of dignity", "No one from previous is right"],
            answer: "Protecting subjects from risk and loss of personal rights and dignity"
        },
        {
            question: "The following are examples of legal and ethical research issues, with the exception of:",
            options: ["Right to self-determination", "Right to privacy and dignity", "Right to anonymity and confidentiality", "Right to recognizability and confidentiality"],
            answer: "Right to recognizability and confidentiality"
        },
        {
            question: "What does nursing research promote that is important to the nursing profession:",
            options: ["More specifically defined nursing practice responsibilities", "Decreased responsibility, within the practice of nursing", "Generation of a specialized body of nursing knowledge for use in nursing practice", "Decreased accountability, within the practice of nursing"],
            answer: "Generation of a specialized body of nursing knowledge for use in nursing practice"
        },
        {
            question: "In reviewing literature for an evidence-based practice study, the nurse realizes that the most reliable level of evidence is the:",
            options: ["Systematic review and meta-analysis", "Randomized control trial", "Case control study", "Control trial without randomization"],
            answer: "Systematic review and meta-analysis",
            repeatCount: 4,
            repeatedIn: ["Final Practice 2023", "Midterm Quiz Practice 2024", "First Quiz Practice 2024", "Dr. Hala's Questions"]
        },
        {
            question: "In reviewing literature for an evidence-based practice study, the nurse realizes that the most reliable level of evidence is:",
            options: ["Systematic review and meta-analysis", "Randomized control trial", "Case control study.", "Control trial without randomization"],
            answer: "Systematic review and meta-analysis",
            repeatCount: 4,
            repeatedIn: ["Final Practice 2023", "Midterm Quiz Practice 2024", "First Quiz Practice 2024", "Dr. Hala's Questions"]
        },
        {
            question: "In qualitative research, a guideline principle in deciding sample size is:",
            options: ["Data saturation", "Effect size", "Number of variables", "Sub group analysis."],
            answer: "Data saturation"
        },
        {
            question: "What is the best design to study the incidence of a disease:",
            options: ["Case study.", "Case-series.", "Cohort study", "Case-report"],
            answer: "Cohort study",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2023", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "An investigator takes a sample of healthy individuals, divides them into 2 groups (smoking-non smoking), and relates that to the occurrence of lung cancer in the 2 groups. Circle type of study design:",
            options: ["Case-series.", "Ecological study.", "Cohort", "Cross-sectional study"],
            answer: "Cohort"
        },
        {
            question: "Which of the following is a case-control study?",
            options: ["Analysis of previous research in different places and under different conditions", "Study collecting information from individuals to get prevalence at one point in time", "Obtaining histories and other information from people with a particular disease or condition and from a group without the disease to determine relation between disease & past exposure", "Defining a group of disease-free people by their exposure status and then following up to see who develops a disease or condition"],
            answer: "Obtaining histories and other information from people with a particular disease or condition and from a group without the disease to determine relation between disease & past exposure",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2023", "Dr. Lawahez's Questions"]
        },
        {
            question: "Which of the following describes the purpose of qualitative research:",
            options: ["It describes and answers questions about participants and contexts", "It explores a phenomenon to better understand it", "It answers questions and illuminates issues that cannot be answered by quantitative methods", "All of the above"],
            answer: "All of the above"
        },
        {
            question: "RCTs are characterized by all the following EXCEPT:",
            options: ["Comparative studies.", "Examine cause-effect relation between variables", "A type of quantitative research.", "It is feasible for all research problems"],
            answer: "It is feasible for all research problems",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2023", "Midterm Quiz Practice 2024"]
        },
        {
            question: "Which statement best describes qualitative research:",
            options: ["Studies are conducted in natural settings", "Data are collected from a large number of subjects", "Data collected tend to be numeric"],
            answer: "Studies are conducted in natural settings"
        },
        {
            question: "In randomized controlled trial, between-subjects comparison means:",
            options: ["Within-subjects comparison", "Participants being compared are the same people", "Comparing subjects of one study to subjects in other study", "Comparison between two or more groups of different subjects"],
            answer: "Comparison between two or more groups of different subjects"
        },
        {
            question: "When data are combined from smaller studies into a larger sample size, which can then be statistically evaluated in a more strong fashion than the smaller samples, the following term is applied:",
            options: ["Prospective study.", "Case-control study.", "Cohort study", "Meta-analysis"],
            answer: "Meta-analysis",
            repeatCount: 3,
            repeatedIn: ["Final Practice 2023", "Dr. Hala's Questions", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "When data are combined from smaller studies into a larger sample size, which can then be statistically evaluated in a stronger fashion than the smaller samples, the following term is applied:",
            options: ["Prospective study", "Case-control study", "Cohort study", "Meta-analysis"],
            answer: "Meta-analysis",
            repeatCount: 3,
            repeatedIn: ["Final Practice 2023", "Dr. Hala's Questions", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "The nurse is preparing to conduct research that will allow numerical results. Which of the following methods will be used:",
            options: ["Qualitative.", "Quantitative", "Clinical trial"],
            answer: "Quantitative"
        },
        {
            question: "Which of these is not a term typically used by qualitative researchers:",
            options: ["Saturation", "Phenomenological", "Grounded Theory", "RCT"],
            answer: "RCT"
        },
        {
            question: "The Women's Health Study, in which researchers enrolled 41,837 women and collected history of exposure and lifestyle information to assess the relationship between these factors and occurrence of cancer, in healthy & unhealthy group is an example of which type(s) of study:",
            options: ["Experimental", "Case-control", "Clinical trial", "Grounded Theory"],
            answer: "Case-control"
        },
        {
            question: "All of the following are qualitative research instruments EXCEPT:",
            options: ["Participant observation", "In-depth interviews", "Focus groups.", "Data analysis"],
            answer: "Data analysis"
        },
        {
            question: "The description is framed as an answerable question is....",
            options: ["Evidence-based practice (Step 0)", "Evidence-based practice (Step 1)", "Evidence-based practice (Step 2)", "Evidence-based practice (Step 3)"],
            answer: "Evidence-based practice (Step 1)"
        },
        {
            question: "Unable to give informed consent in case of......",
            options: ["Acute head trauma", "Anemia", "Diabetes mellitus.", "Headache"],
            answer: "Acute head trauma"
        },
        {
            question: "The \"P\" in the PICOT format stands for:",
            options: ["Patient or Population", "Procedure", "Practice", "Process"],
            answer: "Patient or Population"
        },
        {
            question: "According to the American Nurses Association (ANA), one of the ethical rights of research participants is:",
            options: ["Right to payment.", "Right to self-determination", "Right to manipulate data.", "Right to skip informed consent"],
            answer: "Right to self-determination"
        },
        {
            question: "In the PICOT format, the letter \"P\" stands for:",
            options: ["Procedure", "Patient population", "Problem solving", "Practice"],
            answer: "Patient population"
        },
        {
            question: "Which level of evidence is considered the strongest?",
            options: ["Expert opinion.", "Case-control study", "Systematic review or meta-analysis of randomized control trials", "Qualitative study"],
            answer: "Systematic review or meta-analysis of randomized control trials"
        },
        {
            question: "Which question is asked when critically appraising evidence?",
            options: ["How much time will it take", "Are the results valid and applicable to my patients", "How many participants were there", "Who funded the research"],
            answer: "Are the results valid and applicable to my patients"
        },
        {
            question: "The purpose of critical appraisal in EBN is:",
            options: ["Summarize the literature only", "Assess the validity, reliability, and applicability of evidence", "Eliminate old research", "Rank journals by impact factor"],
            answer: "Assess the validity, reliability, and applicability of evidence"
        },
        {
            question: "One of the ethical rights in nursing research is:",
            options: ["Right to be forced to participate", "Right to privacy and confidentiality", "Right to receive payment.", "Right to ignore instructions"],
            answer: "Right to privacy and confidentiality"
        },
        {
            question: "Evidence-Based Nursing (EBN) means:",
            options: ["Making decisions based only on hospital policy", "Using clinical expertise combined with current research evidence", "Depending only on doctors' opinions", "Ignoring patient preferences"],
            answer: "Using clinical expertise combined with current research evidence",
            repeatCount: 5,
            repeatedIn: ["Midterm Practice", "Final Practice 2025", "Final Practice 2024", "Final Practice 2023", "Midterm Quiz Practice 2026"]
        },
        {
            question: "An EBNP nurse is confident that they are providing care that is supported by:",
            options: ["Facts rather than habits.", "Habits rather than facts", "Applicability"],
            answer: "Facts rather than habits."
        },
        {
            question: "Does evidence directly answer the question means:",
            options: ["Validity", "Relevance"],
            answer: "Relevance"
        },
        {
            question: "Means trustfulness of evidence:",
            options: ["Validity.", "Relevance", "Applicability"],
            answer: "Validity."
        },
        {
            question: "The nurse is interpreting and synthesizing evidence and drawing conclusions about the usefulness of the information for the current situation. It means the evidence:",
            options: ["Assessing", "Acquiring", "Applying", "Appraising"],
            answer: "Appraising"
        },
        {
            question: "The step which follows the step of developing the PICO question:",
            options: ["Asking", "Acquiring", "Applying.", "Appraising."],
            answer: "Acquiring"
        },
        {
            question: "In the context of evidence-based practice (EBP), what is the recommended starting point for identifying knowledge needs and accomplishing patient-centered care:",
            options: ["The clinical needs of the patients", "The preferences of the healthcare providers", "The availability of research studies.", "The financial constraints of the healthcare institution."],
            answer: "The clinical needs of the patients"
        },
        {
            question: "The nurse is interpreting and synthesizing evidence through:",
            options: ["Asking", "Acquiring", "Applying", "Appraising"],
            answer: "Appraising"
        },
        {
            question: "In which step the researcher can search for the literature for best evidence:",
            options: ["Asking", "Acquiring", "Applying", "Appraising"],
            answer: "Acquiring"
        },
        {
            question: "A good research question should have ... parts to be a well-built clinical situation:",
            options: ["Three", "Four", "Five"],
            answer: "Five"
        },
        {
            question: "To increase sensitivity of your search result you should do which of the following:",
            options: ["Use more specific headings", "Use Boolean AND", "Use Boolean OR.", "Limit the search by year of publication"],
            answer: "Use Boolean OR.",
            repeatCount: 2,
            repeatedIn: ["Midterm Quiz Practice 2024", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "For critically ill children, are constant low-pressure beds more effective than high specification foam mattresses? What is the missed element in this question?",
            options: ["Intervention", "Comparison.", "Population", "Outcome"],
            answer: "Outcome",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2023", "Midterm Quiz Practice 2024"]
        },
        {
            question: "While searching electronic data bases, if you typed 'cancer AND death' your search result will contain:",
            options: ["Articles with the word cancer but not the word death", "Articles with the word death but not the word cancer", "Articles with both the word death and the word cancer", "Articles with either the word death or the word cancer"],
            answer: "Articles with both the word death and the word cancer"
        },
        {
            question: "When searching for systematic review about specific intervention, what is the best source to begin your search?",
            options: ["Cochrane library", "Doctoral dissertations", "An electronic database", "Pubmed database"],
            answer: "Cochrane library"
        },
        {
            question: "The best statement which describes the meaning of research is:",
            options: ["Studies concerning nursing practice only", "Acquiring body of knowledge on a topic", "Finding out evidence from database", "Systematic inquiry designed to develop and extend nursing knowledge"],
            answer: "Systematic inquiry designed to develop and extend nursing knowledge"
        },
        {
            question: "The research design which concerns discovering the meaning of people's experience regarding a phenomenon and how those experiences are interpreted:",
            options: ["Phenomenology", "Case study", "Ethnographic studies.", "Grounded theory"],
            answer: "Phenomenology"
        },
        {
            question: "A registered nurse with graduate preparation in a specialized area of nursing practice and an expert clinician with additional responsibility for education and research is:",
            options: ["Clinical nurse researcher", "Producer nurse research", "Research utilizer.", "Clinical nurse specialist"],
            answer: "Clinical nurse specialist"
        },
        {
            question: "The research design which is used to identify any gaps in current research to suggest areas for further investigation:",
            options: ["Cohort study", "Randomized control trial", "Case control study.", "Systematic Reviews"],
            answer: "Systematic Reviews"
        },
        {
            question: "Evidence from systematic reviews or meta-analysis of randomized control trials:",
            options: ["Level 1 of Evidence", "Level 2 of Evidence", "Level 3 of Evidence", "Level 4 of Evidence"],
            answer: "Level 1 of Evidence"
        },
        {
            question: "The American Nurses Association (ANA) has set up ... basic rights for patient protection:",
            options: ["Four", "Five", "Six", "Seven"],
            answer: "Five"
        },
        {
            question: "Informed consent can only be obtained.....",
            options: ["Before the procedure and after potential risks have been explained to the participant", "Before the procedure have been explained to the participant", "After potential risks have been explained to the participant", "All of the above are true"],
            answer: "Before the procedure and after potential risks have been explained to the participant"
        },
        {
            question: "The institutional review board is responsible for.....",
            options: ["Protecting subjects from risk and loss of personal rights and dignity", "Protecting subjects from only risk", "Protecting subjects from only loss of dignity", "No one from previous is right"],
            answer: "Protecting subjects from risk and loss of personal rights and dignity"
        },
        {
            question: "It is important to be up to date on all the appropriate state laws and regulations regarding.....",
            options: ["Vulnerable populations", "Safe", "Strong", "No one from previous is right"],
            answer: "Vulnerable populations"
        },
        {
            question: "Legal and ethical issues of research include the following except:",
            options: ["Right to self-determination", "Right to privacy and dignity", "Right to anonymity and confidentiality", "Right to recognizability and confidentiality"],
            answer: "Right to recognizability and confidentiality"
        },
        {
            question: "The weakest quality level of evidence is:",
            options: ["Level I", "Level II.", "Level III", "Level VII"],
            answer: "Level VII"
        },
        {
            question: "Strategies related to organization to improve transforming evidence based practice into nursing practice:",
            options: ["Motivate the staff to conducting research", "Evidence researches must be published at proper enough time", "Rewarding staff for their effort in evidence integration to improve staff satisfaction", "Poor communication between patients and staff"],
            answer: "Rewarding staff for their effort in evidence integration to improve staff satisfaction"
        },
        {
            question: "Strategies related to personnel to improve transforming evidence based practice into nursing practice:",
            options: ["Reinforcement and support from their organizations to conduct and use findings of evidence researches.", "Motivate the staff to conducting research", "Evidence researches must be published at proper enough time", "Poor communication between patients and staff"],
            answer: "Motivate the staff to conducting research"
        },
        {
            question: "After appraising the evidence, it is necessary to integrate it with....",
            options: ["The provider's expertise", "The patient's preferences", "The provider's expertise and patient's preferences", "No one from previous"],
            answer: "The provider's expertise and patient's preferences"
        },
        {
            question: "Research design strategy encompasses all of the components below except:",
            options: ["Data collection design.", "Sampling design", "Instrument development", "Data analysis", "All of the above"],
            answer: "All of the above"
        },
        {
            question: "Barriers of EBP related to personnel:",
            options: ["Negative staff attitudes toward EBP", "Patients and families resistance according to their values and beliefs to change routine care and integrate EBP into their care", "Limited review about evidence research", "Lack of continuing educational programs"],
            answer: "Negative staff attitudes toward EBP"
        },
        {
            question: "Barriers of EBP related to organization:",
            options: ["Negative staff attitudes toward EBP", "Patients and families resistance according to their values and beliefs to change routine care and integrate EBP into their care", "Limited review about evidence research", "Lack of continuing educational programs"],
            answer: "Lack of continuing educational programs"
        },
        {
            question: "Which method involves using the exact words of the original author?",
            options: ["Paraphrasing.", "Summarizing", "Quotation", "Explanation"],
            answer: "Quotation",
            repeatCount: 2,
            repeatedIn: ["Instructor's Questions 2026", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Which method is best used when the exact wording is not important but the idea is?",
            options: ["Quotation", "Paraphrasing", "Summarizing."],
            answer: "Paraphrasing",
            repeatCount: 2,
            repeatedIn: ["Instructor's Questions 2026", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Which method gives a brief overview of the main idea of a text?",
            options: ["Quotation", "Paraphrasing", "Summarizing", "Referencing"],
            answer: "Summarizing",
            repeatCount: 2,
            repeatedIn: ["Instructor's Questions 2026", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "A long quotation is usually formatted as:",
            options: ["Italic text.", "Indented block", "Bold text.", "A footnote"],
            answer: "Indented block",
            repeatCount: 2,
            repeatedIn: ["Instructor's Questions 2026", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "A strong paraphrase should:",
            options: ["Use the same structure with synonyms", "Change a few words only", "Use different sentence structure and wording", "Avoid mentioning the original author"],
            answer: "Use different sentence structure and wording",
            repeatCount: 2,
            repeatedIn: ["Instructor's Questions 2026", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Which method is suitable when relying on the credibility of the original author?",
            options: ["Paraphrasing", "Quotation", "Summarizing.", "Rewriting"],
            answer: "Quotation",
            repeatCount: 2,
            repeatedIn: ["Instructor's Questions 2026", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "When summarizing, it is important to:",
            options: ["Copy the original wording", "Use as many details as possible", "Represent the main idea fairly", "Avoid citing the source"],
            answer: "Represent the main idea fairly",
            repeatCount: 2,
            repeatedIn: ["Instructor's Questions 2026", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Outcome evaluation mainly focuses on:",
            options: ["Assessing the effect of training on learners and the organization", "Evaluating trainers' teaching styles", "Measuring financial budgeting only", "Identifying employee satisfaction unrelated to training"],
            answer: "Assessing the effect of training on learners and the organization",
            repeatCount: 2,
            repeatedIn: ["Instructor's Questions 2026", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Which level in the Kirkpatrick/Phillips model measures learners' reactions to training?",
            options: ["Level 3: Behavior.", "Level 1: Reaction", "Level 4: Results", "Level 5: ROI"],
            answer: "Level 1: Reaction",
            repeatCount: 2,
            repeatedIn: ["Instructor's Questions 2026", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Learning level evaluation (Level 2) measures:",
            options: ["How learners applied new skills at work", "Whether training costs were recovered", "How much knowledge and skills learners gained", "The organizational impact of training"],
            answer: "How much knowledge and skills learners gained",
            repeatCount: 2,
            repeatedIn: ["Instructor's Questions 2026", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Which level determines whether learners applied new skills on the job?",
            options: ["Level 3: Behavior/Application", "Level 1: Reaction", "Level 2: Learning.", "Level 5: ROI"],
            answer: "Level 3: Behavior/Application",
            repeatCount: 2,
            repeatedIn: ["Instructor's Questions 2026", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Level 4: Results focuses on:",
            options: ["Learners' satisfaction only", "Improvement in organizational outcomes", "The cost of conducting training.", "The trainer's performance"],
            answer: "Improvement in organizational outcomes",
            repeatCount: 2,
            repeatedIn: ["Instructor's Questions 2026", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Return on Investment (ROI) in training refers to:",
            options: ["Whether learners enjoyed the training", "The comparison between training benefits and costs", "The level of knowledge acquired", "Changes in employee attitudes only"],
            answer: "The comparison between training benefits and costs",
            repeatCount: 2,
            repeatedIn: ["Instructor's Questions 2026", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "One of the important considerations in evaluation is:",
            options: ["Avoiding the use of indicators", "Ignoring available data and resources", "Selecting clear measures that match program objectives", "Evaluating all five levels every time"],
            answer: "Selecting clear measures that match program objectives",
            repeatCount: 2,
            repeatedIn: ["Instructor's Questions 2026", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "The primary purpose of evidence-based practice is to:",
            options: ["Develop new scientific knowledge.", "Validate existing theories.", "Translate existing evidence for use in clinical decision-making.", "Replace clinical expertise."],
            answer: "Translate existing evidence for use in clinical decision-making."
        },
        {
            question: "Using the Boolean operator \"OR\" in a search strategy primarily:",
            options: ["Increases the specificity of the results.", "Narrows the search to only articles containing all terms.", "Increases the sensitivity (recall) of the search.", "Excludes unwanted terms."],
            answer: "Increases the sensitivity (recall) of the search."
        },
        {
            question: "Which of the following publication types is considered the HIGHEST level of evidence according to the hierarchy in the document?",
            options: ["Randomized Controlled Trial.", "Cohort Study", "Meta-Analysis", "Case Report"],
            answer: "Meta-Analysis"
        },
        {
            question: "If limiting results to \"Evidence-Based Practice\" yields too few articles, what should you consider?",
            options: ["Broaden your search by removing all limiters.", "Select specific publication types like Systematic Reviews or RCTs.", "Change your PICO question entirely.", "Use only the \"NOT\" operator."],
            answer: "Broaden your search by removing all limiters."
        },
        {
            question: "A study that compares a group with a disease to a group without it to identify risk factors is a:",
            options: ["Case Report.", "Randomized Controlled Trial", "Cohort Study.", "Case Control Study"],
            answer: "Case Control Study"
        },
        {
            question: "The lowa Women's Health Study, in which researchers enrolled 41,837 women and collected exposure and lifestyle information to assess the relationship between these factors and occurrence of cancer, in healthy & unhealthy group is an example of which type(s) of study?",
            options: ["Experimental.", "Case-control", "Clinical trial.", "Grounded Theory"],
            answer: "Case-control"
        },
        {
            question: "The lowa Women's Health Study, in which researchers enrolled 41,837 women and collected exposure and lifestyle information to assess the relationship between these factors and occurrence of cancer, in healthy & unhealthy groups is an example of which type of study?",
            options: ["Experimental.", "Case-control", "Cohort study.", "Grounded Theory"],
            answer: "Cohort study."
        },
        {
            question: "A cohort study differs from a case-control study in that:",
            options: ["Subjects are enrolled or categorized on the basis of their exposure status at a cohort study", "Subjects are asked about their exposure status in a case-control study", "Cohort studies may require many years to conduct, unlike case-control studies", "Cohort studies are conducted to investigate chronic diseases, outcomes, and factors"],
            answer: "Subjects are enrolled or categorized on the basis of their exposure status at a cohort study"
        },
        {
            question: "Organizing techniques that enhance integrating evidence-based practice include:",
            options: ["Methods to summarize evidence", "Methods to appraise and synthesize evidence", "Revealing difficulties only", "Sending evidence without evaluation"],
            answer: "Methods to appraise and synthesize evidence",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2023", "Dr. Lawahez's Questions"]
        },
        {
            question: "What level of evidence is derived from randomized trials that have reviews or meta-analyses?",
            options: ["Level 1 of evidence.", "Level 2 of evidence", "Level 3 of evidence.", "Level 4 of evidence"],
            answer: "Level 1 of evidence."
        },
        {
            question: "It is vital in integrating the evidence within:",
            options: ["The provider's personal preference only", "The provider's expertise and patient preferences", "Patient preferences only", "Researcher's opinion only"],
            answer: "The provider's expertise and patient preferences"
        },
        {
            question: "Outcome evaluation is important because:",
            options: ["It is not necessary to evaluate outcomes", "It helps determine if the intervention achieved the desired effect", "It focuses only on previous studies", "It replaces the need for evidence-based practice"],
            answer: "It helps determine if the intervention achieved the desired effect"
        },
        {
            question: "Evaluate Outcomes:",
            options: ["It is important to evaluate the outcomes in a real-world clinical setting", "It is important to evaluate the outcomes in a virtual-world clinical setting", "It is important to evaluate the outcomes in a real-world setting", "No one from previous is right"],
            answer: "It is important to evaluate the outcomes in a real-world clinical setting"
        },
        {
            question: "What is considered the gold standard for clinical trials?",
            options: ["Cohort Study.", "Case Control Study", "Systematic Review.", "Randomized Controlled Trial (RCT)"],
            answer: "Randomized Controlled Trial (RCT)"
        },
        {
            question: "Which type of study is quantitative, comparative, and a controlled experiment?",
            options: ["Case Series.", "Randomized Controlled Trial (RCT)", "Cohort Study.", "Case Control Study"],
            answer: "Randomized Controlled Trial (RCT)"
        },
        {
            question: "Why are some questions unsuitable for RCTs?",
            options: ["Lack of funding.", "Lack of participants", "Ethical reasons", "Data is hard to collect"],
            answer: "Ethical reasons"
        },
        {
            question: "Systematic review is a form of:",
            options: ["Primary research.", "Secondary research", "Experimental research", "Observational research"],
            answer: "Secondary research"
        },
        {
            question: "Meta-analysis can answer:",
            options: ["What intervention was used?", "How many participants were in each study?", "Does this intervention have a beneficial effect and what is the size of that effect?", "Which study design is better?"],
            answer: "Does this intervention have a beneficial effect and what is the size of that effect?"
        },
        {
            question: "Which type of study is prospective and requires a long time until outcomes occur?",
            options: ["Case Control Study", "Case Series", "Cohort Study", "Systematic Review"],
            answer: "Cohort Study"
        },
        {
            question: "An essential ethical principle in research is:",
            options: ["Forcing participation", "Ignoring consent", "Confidentiality", "Sharing personal data"],
            answer: "Confidentiality"
        },
        {
            question: "Which term refers to judging how good the research methods are in a study?",
            options: ["Reliability", "Applicability", "Validity", "Evaluation"],
            answer: "Validity"
        },
        {
            question: "Sample synthesis table:",
            options: ["Impact on design", "Impact on outcomes", "Impact on tools", "Impact on data collection"],
            answer: "Impact on outcomes"
        },
        {
            question: "Which phase of critical appraisal focuses on quickly determining if a study is worth keeping?",
            options: ["Rapid critical appraisal", "Recommendation", "Synthesis", "Interpretation"],
            answer: "Rapid critical appraisal"
        },
        {
            question: "Which tool is mainly used in Phase 1 to assess the basics of all research studies?",
            options: ["Data Extraction Sheet", "General Appraisal Overview (GAO)", "Evaluation Table", "Synthesis Table"],
            answer: "General Appraisal Overview (GAO)"
        },
        {
            question: "Which phase involves comparing studies to find patterns of agreement or disagreement?",
            options: ["Recommendation", "Synthesis", "Evaluation", "Validity Check"],
            answer: "Synthesis"
        },
        {
            question: "Which table helps summarize shared conclusions across multiple studies?",
            options: ["Reliability Table", "Synthesis Table", "Sampling Table", "GAO Table"],
            answer: "Synthesis Table"
        },
        {
            question: "In the recommendation phase, when should nurses apply an intervention in practice?",
            options: ["When one study supports it", "When the intervention is new", "When most studies consistently show positive outcomes", "When outcomes are unclear"],
            answer: "When most studies consistently show positive outcomes"
        },
        {
            question: "Which criterion indicates that similar results will occur if a study is repeated by other clinicians?",
            options: ["Applicability", "Reliability", "Validity", "Evaluation"],
            answer: "Reliability"
        },
        {
            question: "What is the best source to use when conducting a level I systematic meta-analysis of the literature?",
            options: ["An electronic database", "Doctoral dissertations", "The Cochrane Statistical Methods", "An electronic database and Doctoral dissertation"],
            answer: "The Cochrane Statistical Methods"
        },
        {
            question: "Are constant low-pressure beds more effective than high specification foam mattresses in reducing pressure ulcer in immobilized patient? What is the most appropriate research design to answer this clinical question?",
            options: ["Cross-sectional", "Cohort", "Case-control", "RCT"],
            answer: "RCT",
            repeatCount: 4,
            repeatedIn: ["Final Practice 2025", "Final Practice 2023", "Midterm Quiz Practice 2024", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Are warm compresses being more effective than cold compresses in reducing pain resulting from episiotomy? What is the missed element in this clinical question?",
            options: ["Population", "Intervention", "Outcome", "Comparison"],
            answer: "Population",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "In patient with ovarian cancer, what is the probability of metastasis? This question relates to which of the following categories:",
            options: ["Intervention", "Diagnosis", "Frequency", "Prognosis"],
            answer: "Prognosis"
        },
        {
            question: "A nurse researcher wants to examine the effect of heart disease during pregnancy on mode of delivery, the best design to be utilized for this is:",
            options: ["Cohort studies", "Case Control", "Qualitative studies", "RCT"],
            answer: "Cohort studies"
        },
        {
            question: "All the following statements are true about placebo effect EXCEPT:",
            options: ["The measurable or observable improvement in health not attributable to actual treatment", "The effect that is attributable to the expectation that the treatment will have an effect", "The control group should receive a placebo treatment to eliminate placebo effect", "It is more common to occur in a trial where a treatment is compared with placebo"],
            answer: "The control group should receive a placebo treatment to eliminate placebo effect"
        },
        {
            question: "If the value of 0.05 is set as the threshold for statistical significance and the p-value of your test is 0.009, this means that:",
            options: ["The intervention under investigation is not effective", "The researcher can accept the null hypothesis", "The result of the study is statistically significant", "The probability of the result occurring by chance is more than 95%"],
            answer: "The result of the study is statistically significant",
            repeatCount: 3,
            repeatedIn: ["Final Practice 2025", "Final Practice 2023", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "The method to maintain a comparable treatment and control groups is:",
            options: ["Intention to treat analysis", "Random assignment", "Apply relevant inclusion/exclusion criteria", "Random sample"],
            answer: "Random assignment"
        },
        {
            question: "The following statements are true about measurement bias EXCEPT:",
            options: ["It occurs if outcome assessor knows which group the subject is in", "It occurs if outcomes are measured in different way for subjects", "It can be avoided by double blinding approach", "It reflects the human tendency to push results in the direction that they are predicted to go"],
            answer: "It occurs if outcomes are measured in different way for subjects"
        },
        {
            question: "In a randomized controlled trial, the following types of biases are reduced by randomization:",
            options: ["Ascertainment bias", "Selection bias", "Recall bias", "Publication bias"],
            answer: "Selection bias"
        },
        {
            question: "A researcher takes a sample of healthy individuals, and divided them into 2 groups (fatty diet group and non-fatty diet group) and relate that to the following occurrence of colon cancer in the 2 groups, the researcher utilizes which of the following study design:",
            options: ["Case-series", "Ecological study", "Cohort study", "Cross-sectional study"],
            answer: "Cohort study",
            repeatCount: 2,
            repeatedIn: ["Final Practice 2025", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "If a researcher wants to assess risk factors of turner syndrome, he should utilize which of the following research designs:",
            options: ["Case Control study", "Cohort study", "Qualitative studies", "RCT"],
            answer: "Case Control study"
        },
        {
            question: "An investigator takes a group of healthy individuals and another group with skin cancer and record their sun exposure as a risk factor of skin cancer. What is the suitable type of the study design:",
            options: ["Case-control study", "Ecological study", "Cohort study", "Cross-sectional study"],
            answer: "Case-control study"
        },
        {
            question: "All of the following are considered threats to Internal Validity EXCEPT:",
            options: ["Selection bias effects", "Maturation effects", "Biased outcome assessment", "Compliance with treatment protocol"],
            answer: "Compliance with treatment protocol"
        },
        {
            question: "All of the following are means of controlling extraneous variables EXCEPT:",
            options: ["Use of a homogeneous sample", "Use of consistent data collection procedures", "Maturation effect", "Manipulation of the independent variable"],
            answer: "Maturation effect"
        },
        {
            question: "While searching electronic data bases, if you typed 'diet AND weight' your search result will contain:",
            options: ["Articles with both the word diet and the word weight", "Articles with either the word diet or the word weight", "Articles with the word diet but not the word weight", "Articles with the word weight but not the word diet"],
            answer: "Articles with both the word diet and the word weight"
        },
        {
            question: "To increase specificity of your search result you should do which of the following:",
            options: ["Use Boolean OR", "Use a broader term in the thesaurus", "Use Boolean AND", "Use truncation and wildcards"],
            answer: "Use Boolean AND"
        },
        {
            question: "What is the best source to use when searching for the highest level of evidence?",
            options: ["Pubmed database", "Cochrane library", "Doctoral dissertations", "An electronic database"],
            answer: "Cochrane library"
        },
        {
            question: "Which among the following is the most important characteristic of a sample?",
            options: ["Appropriate number", "Location", "Representativeness", "Randomization"],
            answer: "Representativeness"
        },
        {
            question: "While searching electronic data bases for evidence, if you typed 'cancer OR death' your search result will contain:",
            options: ["Articles with both the word death and the word cancer", "Articles with either the word death or the word cancer", "Articles with the word death but not the word cancer", "Articles with the word cancer but not the word death"],
            answer: "Articles with either the word death or the word cancer"
        }
        ],
        tf: [
        {
            question: "Evidence-based nursing relies on combining clinical expertise with the best available research.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Midterm Practice", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "The PICOT format helps nurses ask clinical questions that save time and improve search relevance.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Midterm Practice", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Level VII evidence represents the strongest level of evidence in EBP.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Midterm Practice", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Systematic reviews and meta-analyses are considered the weakest types of evidence.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Midterm Practice", "Evidence-Based Practice Final Exam"]
        },
        {
            question: "Initiation of a special evidence based practice team promote a culture of EBP",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Internal evidence generated from outcomes management projects",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Voluminous amount of information in professional journals constraints the evidence basednursing practice.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Validity is the resuits that are close to the truth.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Evidence based practice result in better outcomes.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Systematic reviews include all methodologically sound studies with the same research question",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Reliability is the intervention work or not and clinicians expect similar results!",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A well formulated questions help in suggest a high-valid research strategies.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "finding a mentor is beneficial for research process",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Evaluation is the final step of dissemination plan of evidence-based practices",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "One of the greatest challenges facing implementation of EBP is lack of knowledge on use of evidence-based practices",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Evidence is the process of systematically examining research to judge its validity, reliability, and relevance to a particular context.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "PubMed is a search service of the National Library of Medicine",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "EBP keep practice current and not relevant",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Search for the best evidence means consistently questioning attitudes toward practice",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "How to convey the research outcomes is meaning evaluation of evidence-based practice.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Research question is one of the components of a dissemination plan",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Written presentation is an important method of disseminating evidence",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "One of the publishing research options is writing in unknown websites.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "A problem statement does not identify what problem is addressed in the study",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "When searching for research evidence, limiting to full text articles is standard practice and should be recommended as it is time and resource efficient",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Disseminating evidence in nursing is meaning analysis of the evidence-based practices",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "External evidence is typically generated through practice initiatives, such as quality improvement projects for improving clinical care in the setting",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Hierarchy of evidence is generally not applied in qualitative research. This is because qualitative research is free of bias and therefore does not impact the internal validity of the research",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Demonstrating an evidence-practice gap is the vision for evidence-based practice",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "One of the purposes of evidence based practice is to ensure the patient gets a cookbook approach to their management as means ensuring a safe and quality health care quality",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "A problem-solving strategy in the delivery of healthcare that combines the best available information from patient care and research with the doctor's expertise and the patient's preferences and values is Evidence-based practice (EBP)",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Contextual inquiries usually do not have a therapeutic end goal in mind; instead, they are conducted to gather specific information",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "The inquiries in the front seek generic information to support clinical judgments or actions",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Most usually categorized into one of four groups concerns clinical care: etiology, diagnosis, treatment, and perspective",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Questions of PICOT include information on the patient population, a topic of interest or a suggested course of action, a comparison group, an outcome, and a time range",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Learning EBP process can support nurses' ability to describe EBP just as other acronyms, mnemonics, and prompts are used to describe other practice:",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The assumption for intervention is that current practice will be compared with the evidence gathered and appraised, so intervention doesn't need to be stated in the PICO question:",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Alternatives should be available when applying the results of the study:",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "When the potential benefit of the treatment outweighs the potential harm for the patient, it means that the research study is not applicable:",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Intervention in PICO format aims to determine the current management strategies which we are practicing with the patient:",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Foreground questions ask for general knowledge to inform clinical decisions or actions.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Second Quiz Practice 2024", "Dr. Hala's Questions"]
        },
        {
            question: "Evidence-based practice (EBP) is a problem-solving approach to the delivery of health care that integrates the best evidence from studies and patient care data with clinician expertise and patient preferences and values.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Second Quiz Practice 2024", "Dr. Hala's Questions"]
        },
        {
            question: "Clinical questions typically fall into one of four main categories: Etiology, diagnosis, therapy and prognosis.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Second Quiz Practice 2024", "Dr. Hala's Questions"]
        },
        {
            question: "PICOT formatted questions address the patient population, issue of interest or intervention, comparison group, outcome, and time frame.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Second Quiz Practice 2024", "Dr. Hala's Questions"]
        },
        {
            question: "Background questions ask for specific knowledge and do not normally arise from the need to make a clinical decision....",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Second Quiz Practice 2024", "Dr. Hala's Questions"]
        },
        {
            question: "Identify \"triggers\", which can be either problem focused or knowledge focused. These can be the important questions that arise from current practices. With knowledge focus, nurses can question a current practice due to shared scientific knowledge.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Clinical application is how nurses figure out the importance of the question identified and the relevance by using the EBP process.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Forming a team is possible once agreeance occurs. The team is assembled to create, do, and evaluate the change. It is a multi-disciplinary functioning team with various skill sets and networks.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "PICOT formatted questions address the patient population (P), issue of interest or intervention (I), comparison group (C), and time frame (T).",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "The PICO format is used to develop a clinical research question before starting research.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Using the Boolean operator \"AND\" between search terms increases the specificity of your results.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The operator \"NOT\" is used to exclude a word from your search results.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "A Case Report provides evidence from multiple patients compared to a control group.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "A Systematic Review identifies and assesses current evidence on a topic using systematic, pre-defined methods.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Critical appraisal of evidence includes assessing validity, reliability, and applicability",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Evaluating outcome is an optional step in the evidence-based practice process",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Informed consent must be obtained before a procedure and after explaining potential risks.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "The wildcard is used to search for different word stems and word endings",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Truncation is used to identify alternative spellings of the same word",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "It is more accurate to use thesaurus index terms than free text vocabulary when searching for evidence",
            options: ["True", "False"],
            answer: "True"
        }
        ]
    },
    pediatricSpecialNeeds: {
        mcq: [
        {
            question: "One of the following causes of disability during birth",
            options: ["Effects of forceps delivery", "Effects of Malnutrition", "Effect of endocrine glands", "Effects of Accident"],
            answer: "Effects of forceps delivery",
            repeatCount: 4,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation", "Midterm Retake 26", "Midterm 26"]
        },
        {
            question: "Deficiency of iodine leads to deficiency of",
            options: ["Thyroxine hormone", "Aldesterone hormone", "Testosterone hormone", "Prolactin hormone"],
            answer: "Thyroxine hormone",
            repeatCount: 4,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation", "Midterm 26", "First Quiz"]
        },
        {
            question: "Deficiency of vitamin 'A' can cause........... In children",
            options: ["Hearing loss", "Altered Communication", "Visual loss", "Effect language"],
            answer: "Visual loss",
            repeatCount: 3,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation", "First Quiz"]
        },
        {
            question: "When children are not properly immunized, they become susceptible to infectious diseases like ......... which can cause hearing impairment",
            options: ["Mumps", "Polio", "Rubella", "Measles"],
            answer: "Mumps",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Midterm 26"]
        },
        {
            question: "Children with cognitive impairment include the following except",
            options: ["mental retardation", "Autism", "Down syndrome", "Cerebral palsy"],
            answer: "Cerebral palsy",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "Children with Sensory Alteration include the following except",
            options: ["Communication Impairment", "Attention deficit hyperactivity disorder", "Hearing impairment", "Visual impairment"],
            answer: "Attention deficit hyperactivity disorder",
            repeatCount: 3,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation", "Midterm 26"]
        },
        {
            question: "............ is a neurologic disability affecting body movement, muscle tone, and posture.",
            options: ["Autism", "Mental retardation", "Cerebral palsy", "Down syndrome"],
            answer: "Cerebral palsy",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "Type of cerebral palsy that involves a significant lack of balance and coordination caused by interruption of the messages from the brain is called:",
            options: ["Spastic CP", "Ataxic CP", "Dyskinetic CP", "Mixed CP"],
            answer: "Ataxic CP",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "The most common form of cerebral palsy accounting for over 80% of all CP cases is:",
            options: ["Spastic CP", "Ataxic CP", "Dyskinetic CP", "Mixed CP"],
            answer: "Spastic CP",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "........... is spastic CP which affects one particular side of the body (left or right) and not the other.",
            options: ["Diplegia", "Monoplegia", "Quadriplegia", "Hemiplegia"],
            answer: "Hemiplegia",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "Most of surgical procedures are design for children with....................",
            options: ["Dyskinetic CP", "Ataxic CP", "Spastic CP", "Mixed CP"],
            answer: "Spastic CP",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "Ataxic CP occurring due to damage in the brain.............",
            options: ["Motor cortex", "Cerebellum", "Ventricles", "Basal ganglia"],
            answer: "Cerebellum"
        },
        {
            question: "Children have trouble in paying attention, controlling impulsive behaviors, or be overly active is usually diagnosed with:",
            options: ["Mental retardation", "Attention deficit hyperactivity disorder", "Autism", "Down syndrome"],
            answer: "Attention deficit hyperactivity disorder",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "The main sign of inattentiveness in children with ADHD is:",
            options: ["Excessive physical movement", "Excessive talking", "Acting without thinking", "Appearing forgetful or losing things"],
            answer: "Appearing forgetful or losing things",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "The main sign of hyperactivity and impulsiveness in children with ADHD is:",
            options: ["Constantly changing activity or task.", "Having difficulty organizing tasks", "Excessive talking", "Having a short attention span"],
            answer: "Excessive talking",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "Intellectual functioning is measured by the intelligence quotient (IQ), it is found in Intellectual disability below than..................",
            options: ["100", "90", "80", "70"],
            answer: "70",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "In intellectual disability a significant impairments in the skills needed to live independently in these areas as:",
            options: ["Communication", "Self-care", "Home living", "All of the above"],
            answer: "All of the above"
        },
        {
            question: "........... Significantly sub average general intellectual functioning existing concurrently with deficit in adaptive behaviour",
            options: ["Intellectual disability", "Cerebral palsy", "Autism", "Down syndrome"],
            answer: "Intellectual disability"
        },
        {
            question: "According to the latest edition of the Diagnostic and Statistical Manual Disorders (DSM-IV), three criteria must be met for a diagnosis of intellectual disability, one of them:",
            options: ["Onset after 18 years", "Onset before 18 years", "Onset between 4-10 years", "Onset between 2-4 years"],
            answer: "Onset before 18 years",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "The clinical condition of children with intellectual disability characterized by:",
            options: ["Capable of learning reading and mathematics skills.", "Can learn self-care and practical skills.", "Speech delays and academic potential is limited.", "Delay in motor development, little or no communication skills."],
            answer: "Speech delays and academic potential is limited."
        },
        {
            question: "................... is a neurodevelopmental disorder characterized by impaired social interaction, verbal and non-verbal communication, and repetitive behavior which adversely affects a child's educational performance.",
            options: ["Mental retardation", "Cerebral palsy", "Autism", "Down syndrome"],
            answer: "Autism",
            repeatCount: 3,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation", "Midterm 26"]
        },
        {
            question: "The treatment model that is effective in autism is .............that is suitable to a student's developmental level of performance areas as:",
            options: ["Medical treatment", "Educational school program", "Surgical treatment", "None of the above"],
            answer: "Educational school program",
            repeatCount: 3,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation", "Midterm 26"]
        },
        {
            question: "Hearing loss due to problem in the inner ear or the hearing nerves.",
            options: ["Conductive hearing impairment", "Sensorineural hearing impairment", "Mixed hearing loss", "Congenital hearing loss"],
            answer: "Sensorineural hearing impairment",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "The causes of acquired deafness or hearing loss in children may include the following:",
            options: ["Low birth weight", "Birth asphyxia", "Severe jaundice during the neonatal period", "Chronic ear infections or otitis media"],
            answer: "Chronic ear infections or otitis media",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "Hearing loss due to problem in the outer or middle ear usually temporary and is often medically or surgically treatable.",
            options: ["Conductive hearing impairment", "Sensorineural hearing impairment", "Mixed hearing loss", "Congenital hearing loss"],
            answer: "Conductive hearing impairment",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: ".......... is achieved by restoring old skills or teaching the patient new skills to adjust to disabilities through adaptive equipment, orthotics, and modification of the patient's home environment.",
            options: ["Physical therapy", "Occupational therapy", "Psychological therapy", "Social therapy"],
            answer: "Occupational therapy"
        },
        {
            question: "............. includes actions to protect against disease and disability.",
            options: ["Primary prevention", "Secondary prevention", "Tertiary prevention", "Rehabilitation"],
            answer: "Primary prevention"
        },
        {
            question: "............. is a treatment or treatments designed to facilitate the process of recovery from injury, illness, or disease to as normal a condition as possible.",
            options: ["Humanized care", "Rehabilitation", "Developmental supportive care", "Family centered care"],
            answer: "Rehabilitation"
        },
        {
            question: "The child attends counseling sessions, therapies in the evenings, weekends in suitable and available time.",
            options: ["Inpatient rehabilitation", "Primary rehabilitation", "Outpatient rehabilitation", "Secondary rehabilitation"],
            answer: "Outpatient rehabilitation"
        },
        {
            question: "Communication is usually severely impaired in children .....",
            options: ["Autism", "cataract", "Cerebral palsy", "Attention deficit hyperactivity disorder"],
            answer: "Autism",
            repeatCount: 3,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation", "Midterm 26"]
        },
        {
            question: "When children are not properly immunized they becomes susceptible to infectious diseases like .......... which can cause hearing impairment",
            options: ["Mumps", "Polio", "Rubella", "Measles"],
            answer: "Mumps"
        },
        {
            question: "Intellectual functioning is measured by the intelligence quotient (IQ), it is found in mental retardation below than.....",
            options: ["100", "90", "80", "70"],
            answer: "70",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "In mental retardation a significant impairments in the skills needed to live independently in these areas as:",
            options: ["Communication", "Home living", "Self-care", "All of the above"],
            answer: "All of the above"
        },
        {
            question: "................. is a developmental disability that first appears in children under the age of 18, which the level of intellectual functioning is under 70",
            options: ["Mental retardation", "Cerebral palsy", "Autism", "Down syndrome"],
            answer: "Mental retardation"
        },
        {
            question: "According to the latest edition of the Diagnostic and Statistical Manual Disorders (DSM-IV), three criteria must be met for a diagnosis of mental retardation, one of them:",
            options: ["Onset after 18 years", "Onset before 18 years", "Onset between 4-10 years", "Onset between 2-4 years"],
            answer: "Onset before 18 years",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "The clinical condition of children with moderate mental retardation characterized by:",
            options: ["Capable of learning reading and mathematics skills.", "Can learn self-care and practical skills.", "Speech delays and academic potential is limited.", "Delay in motor development, little or no communication skills."],
            answer: "Can learn self-care and practical skills."
        },
        {
            question: "................. is a genetic condition in which a child is born with an extra full or partial copy of the chromosome 21",
            options: ["Mental retardation", "Cerebral palsy", "Autism", "Down syndrome"],
            answer: "Down syndrome"
        },
        {
            question: "A condition that characterized by present of extra chromosome 21 genes, which are attached to another chromosome (usually chromosome 14) This is called",
            options: ["Translocation", "Trisomy 21", "Mosaicism", "Cerebral palsy"],
            answer: "Translocation"
        },
        {
            question: "Is the rarest type of Down syndrome, some cells contains the usual 46 chromosomes, and some contain 47. The extra chromosome in these cases is chromosome 21 is called:",
            options: ["Translocation", "Trisomy 21", "Mosaicism", "Autism"],
            answer: "Mosaicism"
        },
        {
            question: "Which behavior is commonly observed in children with autism?",
            options: ["Repetitive hand flapping", "Excessive social interaction", "Advanced social communication", "Frequent smiling at strangers"],
            answer: "Repetitive hand flapping"
        },
        {
            question: "One of the following causes of disability after birth except",
            options: ["Effects of forceps delivery", "Effect of endocrine glands", "Effects of Malnutrition", "Effects of Accident"],
            answer: "Effects of forceps delivery",
            repeatCount: 4,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation", "Midterm Retake 26", "Midterm 26"]
        },
        {
            question: "Autism Spectrum Disorder (ASD) is primarily characterized by:",
            options: ["Intellectual disability only", "Impaired social communication and restricted, repetitive behaviors", "Hearing impairment", "Motor weakness"],
            answer: "Impaired social communication and restricted, repetitive behaviors"
        },
        {
            question: "At what age do signs of autism usually become apparent?",
            options: ["Before 3 years", "5–7 years", "8–10 years", "Adolescence"],
            answer: "Before 3 years"
        },
        {
            question: "Which of the following is an early sign of autism?",
            options: ["Poor eye contact", "Excessive talking", "Frequent crying only", "Increased appetite"],
            answer: "Poor eye contact"
        },
        {
            question: "Deficiency of calcium can cause........... in children",
            options: ["Hearing loss", "Altered Communication", "Visual loss", "Bone malformation"],
            answer: "Bone malformation"
        },
        {
            question: "Which of the following is NOT a typical feature of autism?",
            options: ["Repetitive movements", "Difficulty with social interaction", "Restricted interests", "Progressive loss of muscle strength"],
            answer: "Progressive loss of muscle strength"
        },
        {
            question: "Which of the following is a characteristic of autism?",
            options: ["Difficulty understanding social cues", "Complete loss of hearing", "Muscle paralysis", "Visual impairment"],
            answer: "Difficulty understanding social cues"
        },
        {
            question: "........... is the consequence of an impairment that may be physical, cognitive, mental, sensory, emotional, developmental, or some combination of these.",
            options: ["Disability", "Trauma", "Injury", "Difficulty"],
            answer: "Disability",
            repeatCount: 2,
            repeatedIn: ["Midterm Retake 26", "Midterm 26"]
        },
        {
            question: "It is important to acknowledge and treat children with special needs ........... each in a manner appropriate to their",
            options: ["Age", "Size", "Weight", "Width"],
            answer: "Age",
            repeatCount: 2,
            repeatedIn: ["Midterm Retake 26", "Midterm 26"]
        },
        {
            question: "Symptoms of autism can shows up during a child's first .......... years of life",
            options: ["3", "5", "4", "2"],
            answer: "3",
            repeatCount: 2,
            repeatedIn: ["Midterm 26", "First Quiz"]
        },
        {
            question: "One of the following Behavioral or Emotional disorder",
            options: ["Visual Impairment", "Hearing Impairment", "Attention deficit hyperactivity disorder", "Communication Impairment"],
            answer: "Attention deficit hyperactivity disorder"
        },
        {
            question: "One of the following treatment for ASD .",
            options: ["All of the above", "Special education", "Behavior modification", "Social skills therapies"],
            answer: "All of the above"
        },
        {
            question: "One of the following causes of Autism in a child",
            options: ["Structural or functional damage of central nervous system", "Genetic conditions", "Abnormal development of brain", "All of the above"],
            answer: "All of the above"
        },
        {
            question: "..... Communication is usually severely impqired in children",
            options: ["Cerebral palsy", "Attention deficit hyperactivity disorder", "Autism", "cataract"],
            answer: "Autism"
        },
        {
            question: "When children are not properly immunized, they become usceptible to infectious diseases like .......... which can cause hearing impairment",
            options: ["Mumps", "Polio", "Rubella", "Measles"],
            answer: "Mumps"
        }
        ],
        tf: [
        {
            question: "Ideally children should be with other children who have similar needs and not in adult wards unless necessary.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "It is important to acknowledge this and treat each in a manner appropriate to their age.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "Children with special needs haven't the right to refuse, and be protected from medical treatment the primary purpose of which is research, information or education.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "It is not important to maintain the confidentiality for children with special needs.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "Special education should be provided to child and parents at each developmental level that meet the individual needs of child.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "Children who are handicapped, disabled, or disadvantaged are generally described as being able to cope with the stresses of daily life.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "The main sign of inattentiveness in children with ADHD is being unable to sit still, especially in calm or quiet surroundings.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "Children with ADHD is best treated with a combination of behavior therapy and medication.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "Psychotherapeutic approaches as comprehensive behavioral therapy have been found to help improve functioning in children with autism.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "Children with autism inhibit a variety of repetitive and abnormal behaviors.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "Communication is usually severely impaired in children with autism.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 3,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation", "Midterm 26"]
        },
        {
            question: "Children with profound hearing loss can benefit from hearing aids or cochlear implants.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "The majority of children with low vision can be helped to function at a higher level with the use of low vision devices.",
            options: ["True", "False"],
            answer: "True",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "Children who are hard of hearing need to rely on sign language for communication.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "Deafness is defined as the state of being sightless.",
            options: ["True", "False"],
            answer: "False",
            repeatCount: 2,
            repeatedIn: ["Textbook Questions", "Previous Years Compilation"]
        },
        {
            question: "One of the basic principles of rehabilitation is to start with higher level activities.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "The purpose of rehabilitation is to restore some or all of the patient's physical, sensory, and mental capabilities that were lost due to injury, illness, or disease.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Most children with Down syndrome have mild or moderate intellectual disability.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Down syndrome usually associated with thyroid problems as hyperthyroidism.",
            options: ["True", "False"],
            answer: "False"
        }
        ]
    },
    stressAndCoping: {
        mcq: [
        {
            question: "Which of the following is a cognitive approach to managing stress?",
            options: ["Changing negative thought patterns to positive ones", "Maintaining a healthy diet", "Engaging in regular exercise", "Deep breathing exercises"],
            answer: "Changing negative thought patterns to positive ones"
        },
        {
            question: "Deep breathing exercises help reduce stress by:",
            options: ["Activating the body's relaxation response", "Increasing heart rate", "Decreasing oxygen levels in the body", "Suppressing emotions"],
            answer: "Activating the body's relaxation response"
        },
        {
            question: "Which of the following statements about coping is true?",
            options: ["Coping strategies can vary depending on the situation and individual preferences", "Coping is only necessary for severe stress", "Avoiding stress is the best way to cope", "Everyone uses the same coping strategies effectively"],
            answer: "Coping strategies can vary depending on the situation and individual preferences"
        },
        {
            question: "a common physical symptom of stress",
            options: ["Improved sleep quality", "Increased energy levels", "Decreased heart rate", "Muscle tension"],
            answer: "Muscle tension"
        },
        {
            question: "What is the role of social support in managing stress?",
            options: ["Sharing concerns and receiving emotional help", "Avoiding discussions about stress", "Ignoring advice from others", "Isolating oneself from others"],
            answer: "Sharing concerns and receiving emotional help"
        },
        {
            question: "Which of the following relaxation techniques involves tensing and releasing muscles systematically?",
            options: ["Deep breathing", "Guided imagery", "Progressive muscle relaxation", "Meditation"],
            answer: "Progressive muscle relaxation"
        },
        {
            question: "Avoiding caffeine and alcohol can help manage stress by:",
            options: ["Suppressing appetite", "Increasing blood pressure", "Enhancing relaxation and promoting better sleep", "Reducing the body's natural stress response"],
            answer: "Enhancing relaxation and promoting better sleep"
        },
        {
            question: "Which of the following is an example of adaptive coping?",
            options: ["Turning to unhealthy habits like smoking or drinking", "Overworking to avoid thinking about the problem", "Dairy writing to express emotions and gain clarity", "Ignoring the issue and hoping it goes away"],
            answer: "Dairy writing to express emotions and gain clarity",
            repeatCount: 4,
            repeatedIn: ["Previous Years Compilation", "Quiz 26", "Midterm 26", "Midterm 26 Make-up Exam"]
        },
        {
            question: "Which of the following is an example of time management to reduce stress?",
            options: ["Prioritizing tasks and creating a schedule", "Ignoring deadlines and commitments", "Taking on more tasks than you can handle", "Delaying tasks until the last minute"],
            answer: "Prioritizing tasks and creating a schedule"
        },
        {
            question: "stress management is:",
            options: ["Ignoring stress and focusing on work", "Learning techniques to cope with and reduce stress", "Avoiding all stressful situations", "Eliminating emotions altogether"],
            answer: "Learning techniques to cope with and reduce stress",
            repeatCount: 3,
            repeatedIn: ["Previous Years Compilation", "Midterm 26", "Midterm 26 Make-up Exam"]
        },
        {
            question: "Which of the following is an effective stress management technique?",
            options: ["Regular exercise", "substance abuse", "Overeating", "Avoiding responsibilities"],
            answer: "Regular exercise"
        },
        {
            question: "the primary goal of stress management techniques",
            options: ["To suppress emotional responses", "To eliminate all stress", "To reduce the impact of stressors on well-being", "To prevent exposure to stressors entirely"],
            answer: "To reduce the impact of stressors on well-being"
        },
        {
            question: "Which type of stressor is considered the most difficult to cope with?",
            options: ["Mild stressors", "Physical stressors", "Anticipated stressors", "Chronic stressors"],
            answer: "Chronic stressors"
        },
        {
            question: "What is a key characteristic of healthy coping mechanisms?",
            options: ["They involve avoidance of the stressor entirely", "They help an individual effectively manage stress and adapt positively", "They increase stress levels temporarily to build tolerance", "They provide immediate relief with no long-term benefits"],
            answer: "They help an individual effectively manage stress and adapt positively"
        },
        {
            question: "Chronic stress can contribute to all of the following EXCEPT",
            options: ["Heart disease", "Depression", "Improved immune response", "Digestive problems"],
            answer: "Improved immune response"
        },
        {
            question: "Events that produce physical and psychological demands on a person",
            options: ["stressor", "stress"],
            answer: "stressor"
        },
        {
            question: "imagine that you're offered a career promotion that will mean a large increase in pay, but you will have to move to a city that you hate.",
            options: ["A conflict with approach avoidance movements", "Avoidance- avoidance conflict"],
            answer: "A conflict with approach avoidance movements"
        },
        {
            question: "It involves choosing between two or more desirable goal",
            options: ["Double approach conflict", "Avoidance -avoidance conflict"],
            answer: "Double approach conflict"
        },
        {
            question: "the first stage of selye's stress adaptation theory is",
            options: ["exhaustion", "alarm reaction", "resistance stage"],
            answer: "alarm reaction"
        },
        {
            question: "evaluation of the extent to which a stressful event is called",
            options: ["alarm", "appraisal", "harm or threats", "challenge"],
            answer: "appraisal"
        },
        {
            question: "anticipation of loss that has not yet occurred during stress is:",
            options: ["challenge", "appraisal", "threats"],
            answer: "threats"
        },
        {
            question: "use of behavioral strategies to reduce stress and improve coping skills is",
            options: ["stress appraisal", "stress manegment", "stress coping", "stress reaction"],
            answer: "stress manegment",
            repeatCount: 3,
            repeatedIn: ["Previous Years Compilation", "Midterm 26", "Midterm 26 Make-up Exam"]
        },
        {
            question: "a diffuse, vague feelings of fear and apprehension is",
            options: ["stress", "anexiety", "fear", "conflict"],
            answer: "anexiety"
        },
        {
            question: "the person focuses only on immediate concern and sees, hears & grasps less in",
            options: ["mild anxiety", "moderate anxiety", "sever anxiety"],
            answer: "moderate anxiety"
        },
        {
            question: "crying, sleeping, eating, yawning and laughing are considered as",
            options: ["coping mechanism", "stress manegement", "defense mechanism"],
            answer: "coping mechanism"
        },
        {
            question: "Changing goals, way of operation, or scarifying aspects of personal needs are",
            options: ["-Compromise", "coping", "avoidance"],
            answer: "-Compromise"
        },
        {
            question: "The person remains emotionally uninvolved by withdrawing from a situation is form of",
            options: ["defense mechanisms", "coping mechanisms", "stress manegement"],
            answer: "defense mechanisms"
        },
        {
            question: "Use of strategies to reduce stress and improve coping skills is",
            options: ["Stress appraisal", "stress management", "stress reaction", "Stress coping"],
            answer: "stress management"
        },
        {
            question: "Cognitive strategies for stress management include",
            options: ["Taking vacations", "Thought stopping", "Meditation", "Stress awareness log"],
            answer: "Thought stopping"
        },
        {
            question: "It provides the energy needed to carryout the tasks involved is living",
            options: ["normal anxiety", "abnormal anxiety", "stress", "fear"],
            answer: "normal anxiety"
        },
        {
            question: "Events that produce physical and psychological demands on a person and brings about the stress reaction is a",
            options: ["anxiety", "burnout", "stressors", "stress"],
            answer: "stressors"
        },
        {
            question: "Mind - body based strategies for stress management include",
            options: ["Stress awareness log", "Taking vacations", "Meditation", "Thought stopping"],
            answer: "Meditation"
        },
        {
            question: "is reaction to specific danger, objective threats (external danger) which the person and other recognize it",
            options: ["stress", "fear"],
            answer: "fear"
        },
        {
            question: "Is associated with awe & terror, Complete loss of control, inability to communicate or function.",
            options: ["panic anxiety", "severe anxiety", "mild anxiety", "moderate anxiety"],
            answer: "panic anxiety"
        },
        {
            question: "A good way to prevent stress is...",
            options: ["Sleeping for long hours", "Drinking beverages high in caffeine", "Increase anxiety sources", "Getting enough sleep and a proper diet"],
            answer: "Getting enough sleep and a proper diet"
        },
        {
            question: "Death of spouse, divorce, job or academic failure are examples of",
            options: ["situational crisis", "maturational crisis", "Adventitious crises"],
            answer: "situational crisis"
        },
        {
            question: "Is a short - term strategic therapy with action - oriented interventions that focus on solving the immediate problem.",
            options: ["shock", "stress", "crisis intervention"],
            answer: "crisis intervention"
        },
        {
            question: "Anxiety is a:",
            options: ["reaction to specific danger, objective threats (external danger) which the person recognize it", "normal physiological and psychological response to situations", "feeling of apprehension, uneasiness, or dread resulting from a real or perceived threat whose actual source is unknown", "Events that produce physical and psychological demands on a person"],
            answer: "feeling of apprehension, uneasiness, or dread resulting from a real or perceived threat whose actual source is unknown",
            repeatCount: 3,
            repeatedIn: ["Previous Years Compilation", "Midterm 26", "Midterm 26 Make-up Exam"]
        },
        {
            question: "Panic anxiety: Is associated with:",
            options: ["Complete loss of control, inability to communicate or function.", "The person sees, hears & grasps more than before.", "Motivates learning & produces growth & creativity"],
            answer: "Complete loss of control, inability to communicate or function."
        },
        {
            question: "relaxation process that makes you consciously relax your body and focus your mind on one specific thought for an extended period of time is called.....",
            options: ["visualization", "meditation", "biofeedback"],
            answer: "meditation"
        },
        {
            question: "you're offered a career promotion that will mean a large increase in pay, but you will have to move to a city that you hate it is an example for....",
            options: ["approach - avoidance conflict", "avoidance avoidance conflict"],
            answer: "approach - avoidance conflict"
        },
        {
            question: "Negative effects of a higher levels of anxiety, including",
            options: ["low anxiety levels", "positive coping mechanisms", "job satisfaction", "negative coping mechanisms"],
            answer: "negative coping mechanisms"
        },
        {
            question: "Menopause, illness, aging, giving birth, accidents, lack of exercise, poor nutrition, and sleep disturbances considered as:",
            options: ["Physiologic stressors", "personal stressors", "environmental stressors", "Social Stressors"],
            answer: "Physiologic stressors"
        },
        {
            question: "effect of burnout include :",
            options: ["easily agitated, increased irritability, insensitivity", "high self esteem", "positive coping strategies"],
            answer: "easily agitated, increased irritability, insensitivity"
        },
        {
            question: "risk factors of burnout include",
            options: ["decrease exhaution", "improve self wellbeing", "decreases duties", "self-criticism, idealism, work and life imbalance"],
            answer: "self-criticism, idealism, work and life imbalance"
        },
        {
            question: "Demands to adjust as weather, noise, crowding considered as",
            options: ["Social Stressors", "Environmental stressors", "Personal stressors", "Physiologic stressors"],
            answer: "Environmental stressors"
        },
        {
            question: "................is a normal physiological and psychological response to situations that threaten",
            options: ["Anxiety", "stress", "exhaustion", "stressors"],
            answer: "stress"
        },
        {
            question: "A normal physiological and psychological response to situations that threaten or challenge the individual and require some kind of adjustment is called:",
            options: ["Stress", "Frustration", "Conflict", "Stressor"],
            answer: "Stress",
            repeatCount: 3,
            repeatedIn: ["Previous Years Compilation", "Quiz 26", "Midterm 26"]
        },
        {
            question: "Death of spouse, divorce, job or academic failure, considered as",
            options: ["Situational crisis", "Maturational crisis", "Disasters crisis", "stress management"],
            answer: "Situational crisis"
        },
        {
            question: "A nurse who is already overloaded learns to refuse additional responsibilities when she is close to her limits. Which strategy for avoiding unnecessary stress is she using?",
            options: ["Hydrotherapy", "Being assertive", "Controlling the environment", "Avoiding stressful people"],
            answer: "Being assertive",
            repeatCount: 2,
            repeatedIn: ["Quiz 26", "Midterm 26"]
        },
        {
            question: "A student who failed an exam tells the nurse, “At least I now know which topics I need to study.” Which cognitive strategy is the student using?",
            options: ["Thought stopping", "Reframing", "Visualization", "Meditation"],
            answer: "Reframing",
            repeatCount: 2,
            repeatedIn: ["Quiz 26", "Midterm 26"]
        },
        {
            question: "Concentrating on an unwanted thought for a short time, then suddenly stopping and emptying the mind, describes:",
            options: ["Reframing", "Progressive muscle relaxation", "Thought stopping", "Biofeedback training"],
            answer: "Thought stopping",
            repeatCount: 2,
            repeatedIn: ["Quiz 26", "Midterm 26"]
        },
        {
            question: "The main purpose of keeping a stress awareness log is to:",
            options: ["Record medications taken for stress", "Identify stressors so they can be omitted, avoided or accepted", "Replace negative thoughts with positive ones", "Measure blood pressure and heart rate"],
            answer: "Identify stressors so they can be omitted, avoided or accepted",
            repeatCount: 2,
            repeatedIn: ["Quiz 26", "Midterm 26"]
        },
        {
            question: "The nurse asks an anxious client to imagine a remembered peaceful beach, to “see” the cliffs and sand and “hear” the waves on the rocks. Which mind–body strategy is the nurse using?",
            options: ["Music therapy", "Biofeedback training", "Visualization", "Meditation"],
            answer: "Visualization",
            repeatCount: 2,
            repeatedIn: ["Quiz 26", "Midterm 26"]
        },
        {
            question: "The statement “People are disturbed not by things, but by the views they take of them” best illustrates which factor predisposing to stress?",
            options: ["Individual perception of the stressor", "Social support", "Duration of the stressor", "Nature of the stressor"],
            answer: "Individual perception of the stressor",
            repeatCount: 2,
            repeatedIn: ["Quiz 26", "Midterm 26"]
        },
        {
            question: "Which of the following is a behavioral effect of stress?",
            options: ["Cold hands", "Poor concentration", "Muscle tension", "Social withdrawal"],
            answer: "Social withdrawal",
            repeatCount: 2,
            repeatedIn: ["Quiz 26", "Midterm 26"]
        },
        {
            question: "Which of the following is an example of a positive stressor?",
            options: ["Academic failure", "Death of a loved one", "Starting a new job", "Divorce"],
            answer: "Starting a new job",
            repeatCount: 2,
            repeatedIn: ["Quiz 26", "Midterm 26"]
        },
        {
            question: "Which of the following is NOT measured during biofeedback training?",
            options: ["Skin temperature", "Brain waves", "Muscle tension", "Blood glucose"],
            answer: "Blood glucose",
            repeatCount: 2,
            repeatedIn: ["Quiz 26", "Midterm 26"]
        },
        {
            question: "The difference between stress and a stressor is that a stressor is:",
            options: ["The agent or stimulus that causes stress", "The physiological response to a threat", "A coping strategy used to reduce stress", "The feeling a person has when under pressure"],
            answer: "The agent or stimulus that causes stress"
        },
        {
            question: "A client is helped to see \"the glass as half full rather than half empty\" and to ask what she learned from a stressful situation. This cognitive strategy is:",
            options: ["Reframing", "Thought stopping", "Stress awareness log", "Visualization"],
            answer: "Reframing"
        },
        {
            question: "Which is a characteristic of positive stress?",
            options: ["It is perceived as outside one's coping abilities", "It is usually long-term", "It decreases performance", "It is perceived as within one's coping abilities"],
            answer: "It is perceived as within one's coping abilities"
        },
        {
            question: "A patient focuses on one specific detail, cannot think about anything else, all behavior is aimed at relieving anxiety, and much direction is needed to shift focus. The level of anxiety is:",
            options: ["Severe", "Moderate", "Mild", "Panic"],
            answer: "Severe"
        },
        {
            question: "To achieve the benefits of aerobic exercise for stress, it should be performed:",
            options: ["Only during a stressful episode", "Once a month for 2 hours", "At least 30 minutes, three times per week", "Daily for 5 minutes"],
            answer: "At least 30 minutes, three times per week"
        },
        {
            question: "A nurse is offered a promotion with a large pay increase but must move to a city she dislikes. This is an example of:",
            options: ["Frustration", "Avoidance-avoidance conflict", "Double approach conflict", "Approach-avoidance conflict"],
            answer: "Approach-avoidance conflict"
        },
        {
            question: "Which statement best differentiates stress from burnout?",
            options: ["Stress is characterized by over-engagement; burnout by disengagement", "Both are characterized by over-engagement", "Stress is characterized by disengagement; burnout by over-engagement", "Burnout is simply having one bad day at work"],
            answer: "Stress is characterized by over-engagement; burnout by disengagement"
        },
        {
            question: "The term \"burnout\" was first coined in 1974 by:",
            options: ["Hans Selye", "Sigmund Freud", "Harry Stack Sullivan", "Herbert Freudenberger"],
            answer: "Herbert Freudenberger"
        },
        {
            question: "Raising the temperature of a finger to relieve migraine headaches is an example of:",
            options: ["Therapeutic touch", "Hydrotherapy", "Thermal biofeedback", "EMG biofeedback"],
            answer: "Thermal biofeedback"
        },
        {
            question: "In progressive muscle relaxation, the standard pattern is to:",
            options: ["Relax only the muscles of the face and neck", "Begin with the feet and work up the body, tensing each group for a count of 10 then releasing", "Begin with the head and work down to the feet", "Tense all muscle groups at the same time"],
            answer: "Begin with the feet and work up the body, tensing each group for a count of 10 then releasing"
        },
        {
            question: "Rapid growth of adolescence, menopause, illness and sleep disturbances are examples of which source of stress?",
            options: ["Social", "Environmental", "Thoughts", "Physiological"],
            answer: "Physiological"
        },
        {
            question: "A student before an exam is alert, sees and hears more than usual, and studies productively. This reflects which level of anxiety?",
            options: ["Severe", "Moderate", "Mild", "Panic"],
            answer: "Mild"
        },
        {
            question: "Which of the following is a major cause of burnout among nurses?",
            options: ["Daily exposure to sick and dying patients with little time to grieve", "Strong support from the nurse manager", "Working short, flexible shifts", "Having clear role expectations"],
            answer: "Daily exposure to sick and dying patients with little time to grieve"
        },
        {
            question: "Individuals are disturbed not by things but by\" the views they take of them.\" This statement describes which factor predisposing a person to stress?",
            options: ["Individual perception", "Routine hassles", "Social support", "Nature of the stressor"],
            answer: "Individual perception"
        },
        {
            question: "The three main dimensions of burnout are:",
            options: ["Anxiety, depression and insomnia", "Fear, guilt and anger", "Over-engagement, urgency and hyperactivity", "Exhaustion, cynicism and reduced professional ability"],
            answer: "Exhaustion, cynicism and reduced professional ability"
        },
        {
            question: "Which statement correctly distinguishes fear from anxiety?",
            options: ["Fear attacks the central core of the personality more deeply than anxiety", "Fear is a response to internal danger; anxiety is a response to external danger", "Both are experienced only at the unconscious level", "Fear is a reaction to a specific objective danger at the conscious level; anxiety is a response to an internal danger at the unconscious level"],
            answer: "Fear is a reaction to a specific objective danger at the conscious level; anxiety is a response to an internal danger at the unconscious level"
        },
        {
            question: "Which statement about ego defense mechanisms is correct?",
            options: ["They are used only by psychiatric patients", "They always improve personal relationships, whatever the degree of use", "They operate mainly on the conscious level", "They are the first line of psychic defense and are successful with mild to moderate anxiety"],
            answer: "They are the first line of psychic defense and are successful with mild to moderate anxiety",
            repeatCount: 2,
            repeatedIn: ["Midterm 26", "Midterm 26 Make-up Exam"]
        },
        {
            question: "Anxiety is a feeling of apprehension, uneasiness or dread resulting from a real or perceived threat whose actual source is:",
            options: ["Always a physical illness", "A specific, clearly recognized external object", "Shared and recognized by others", "Unknown or unrecognized"],
            answer: "Unknown or unrecognized"
        },
        {
            question: "Stress management is best defined as:",
            options: ["Avoiding all responsibilities at work", "Removing all stressors from a person's life", "The use of behavioral strategies to reduce stress and improve coping skills", "Prescribing benzodiazepines for every stressed patient"],
            answer: "The use of behavioral strategies to reduce stress and improve coping skills"
        },
        {
            question: "A nurse working repeated 12-hour shifts feels drained, numb and indifferent to her patients. Which plan is most likely to help her recover from burnout?",
            options: ["A single one-week vacation, then returning to the same routine", "Accepting extra overtime to keep busy", "Denying that anything is wrong", "Regularly scheduled breaks, daily self-care (sleep, diet, exercise) and seeking peer support or supervision"],
            answer: "Regularly scheduled breaks, daily self-care (sleep, diet, exercise) and seeking peer support or supervision"
        },
        {
            question: "A family loses their home in a flood. What type of crisis is this?",
            options: ["Adventitious crisis", "Maturational crisis", "Developmental crisis", "Situational crisis"],
            answer: "Adventitious crisis"
        },
        {
            question: "A patient who was just told she has advanced cancer says: \"There must be a mistake in the lab results.\" The nurse recognizes this as:",
            options: ["Suppression", "Denial", "Intellectualization", "Compensation"],
            answer: "Denial"
        },
        {
            question: "A person with strong aggressive feelings becomes a successful boxer. Which defense mechanism, considered the most mature and healthy, is being used?",
            options: ["Displacement", "Projection", "Undoing", "Sublimation"],
            answer: "Sublimation"
        },
        {
            question: "A student who failed an exam says: \"The questions were unfair, and nobody could have passed anyway.\" This is an example of:",
            options: ["Reaction formation", "Rationalization", "Repression", "Identification"],
            answer: "Rationalization"
        },
        {
            question: "A student who feels stressed about an upcoming exam makes a study schedule and joins a study group. Which coping strategy is this?",
            options: ["Emotion-focused coping", "Avoidant coping", "Defense-oriented coping", "Problem-focused coping"],
            answer: "Problem-focused coping"
        },
        {
            question: "After being criticized by his manager, a nurse comes home and shouts at his children. Which defense mechanism is he using?",
            options: ["Projection", "Sublimation", "Displacement", "Regression"],
            answer: "Displacement"
        },
        {
            question: "During crisis intervention, what is the nurse's first priority?",
            options: ["Teaching long-term stress management techniques", "Assessing the client's safety, including suicide and violence risk", "Referring the client for long-term psychotherapy", "Exploring childhood experiences linked to the crisis"],
            answer: "Assessing the client's safety, including suicide and violence risk"
        },
        {
            question: "What is the usual duration of an acute crisis?",
            options: ["1–2 weeks", "3–6 months", "4–6 weeks", "24–48 hours"],
            answer: "4–6 weeks"
        },
        {
            question: "Which of the following is an example of emotion-focused coping?",
            options: ["Seeking information about a new diagnosis", "Asking a supervisor to clarify job duties", "Practicing relaxation techniques after receiving bad news", "Making a list of possible solutions to a problem"],
            answer: "Practicing relaxation techniques after receiving bad news"
        }
        ],
        tf: [
        {
            question: "Maladaptive coping strategies, such as substance abuse, can worsen stress over time.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Avoidant coping strategies often lead to long-term stress relief.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Avoiding stressful situations is the most effective way to cope with stress.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Talking to a therapist is an example of an avoidant coping strategy.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Stress is always harmful to an individual's health.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Stress is simply the body's response to changes that create taxing demands.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Positive stress Motivates, focuses energy in short-term",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "negative personal stressors can include marriage",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Commuting and travel schedules considered positive stress",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Anxiety; is objective experience",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "an important distinction between anxiety and fear is that fear attacks at deeper level than anxiety",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "normal anxiety prompts constructive behaviors, such as studying for examination, being on time for Job interview.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Abnormal anxiety can produce feelings of fear, unhappiness, guilt as cognitive effect",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Defense mechanisms mostly occur at an conscious level, and people are generally unaware they are using them",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Stress requirse some kind of adjustment.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Impaired attention, poor concentration, forgetfulness, errors in judgment, reduced creativity, diminished productivity, confusion, fear of losing control, nightmares. is a physical symptoms of anxiety",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Display acceptance and attempt to establish positive relationship are important for crisis intervention",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Burnout is a reaction to prolonged or chronic job stress",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Negative stress Can lead to mental and physical problems",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Receiving a promotion at work is a negative stress",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Burnout can be managed and you can learn strategies to prevent it from happening.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Anxiety is the most basic of emotions and is part of all emotions.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "During crisis, a person does not know what to do; usual methods of problem solving are ineffective or unavailable",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "deep breathing exercise is the use of imagery in relaxation is to imagine a scene, place or event that you remember as safe, peaceful, restful, beautiful and happy",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "divorce represent positive stressor?",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Anxiety is an Emotional conflict between Id and superego",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "lack of personal protective equipment (PPE)is a source of anxiety in nurses during the COVID-19 pandemic",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "anxiety among nurses is vital to sustain a well-engaged nursing workforce",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Abnormal anxiety motivates people to make and survive change",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "headaches and stomachaches or intestinal issues are examples of emotional exhaution.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Feeling overwhelmed can decrease burnout.",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Individuals with burnout don't feel negative about tasks",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "Identifying the signs of burnout early is important to prevent burnout and its consequences",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "All stress are negative situations",
            options: ["True", "False"],
            answer: "False"
        },
        {
            question: "If stress is managed well. A high-stress job doesn't always lead to burnout.",
            options: ["True", "False"],
            answer: "True"
        },
        {
            question: "Paying attention and taking control of your own health can be the first step to decrease burnout",
            options: ["True", "False"],
            answer: "True"
        }
        ]
    },
    sportsCulture: {
        mcq: [
        {
            question: "إن التربية تستمد أهدافها ومناهجها ونظامها وإدارتها من...؟",
            options: ["الرصيد الثقافي للمجتمع", "المدرسة", "الجامعة"],
            answer: "الرصيد الثقافي للمجتمع"
        },
        {
            question: "التربية وسيلة من وسائل ... للأجيال المتعاقبة تحقيقًا لتماسك المجتمع.",
            options: ["نقل الثقافة", "التسلية", "الترفيه"],
            answer: "نقل الثقافة"
        },
        {
            question: "التربية تختلف من مجتمع لآخر تبعًا لاختلاف ...........؟",
            options: ["ثقافته وأخلاقه", "درجات الحرارة", "هوايته"],
            answer: "ثقافته وأخلاقه"
        },
        {
            question: "تُعرف.......بشكل عام بما يمتلكه الفرد من تقدير سليم لمظاهر الحياة.",
            options: ["السياسة", "الفقر", "الثقافة"],
            answer: "الثقافة"
        },
        {
            question: "........هي طور متقدم من الألعاب",
            options: ["العدو", "الرياضة", "القفز"],
            answer: "الرياضة"
        },
        {
            question: "عَرَّفَ.......الرياضة بأنها التدريب البدني من أجل تحقيق أفضل نتيجة.",
            options: ["ابن خلدون", "كوسولا", "محمد علاوي"],
            answer: "كوسولا"
        },
        {
            question: "...........لها دور فعال ومؤثر في نشر وترسيخ مبادئ الروح الرياضيه بين اللاعبيين.",
            options: ["المبادئ", "ليس كل ما سبق", "السياسة", "الثقافة الرياضية"],
            answer: "الثقافة الرياضية",
            repeatCount: 2,
            repeatedIn: ["Chapter 1 - Concepts of Culture, Education and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: ".......... لها دور فعال ومؤثر في نشر وترسيخ مبادئ الروح الرياضية بين اللاعبين.",
            options: ["السياسة", "المبادئ", "الثقافة الرياضية", "كل ما سبق"],
            answer: "الثقافة الرياضية",
            repeatCount: 2,
            repeatedIn: ["Chapter 1 - Concepts of Culture, Education and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "........هي لغه تعني الفطنه والحذاقه والذكاء وسهوله الفهم.",
            options: ["الدراسة", "الرياضة", "ليس كل ما سبق", "الثقافة"],
            answer: "الثقافة",
            repeatCount: 2,
            repeatedIn: ["Chapter 1 - Concepts of Culture, Education and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "........ تشمل الأشياء التي لا يشارك فيها إلَّا عدد محدود من الأفراد مثل الموضات الجديد.",
            options: ["خصائص الثقافة", "البدائل والمتغيرات", "التطورات والمتغيرات الإبتكارات"],
            answer: "البدائل والمتغيرات"
        },
        {
            question: ".................. هي خاصة بالإنسان فهو الوحيد القادر على الإختراع والابتكار من أجل إشباع حاجاته",
            options: ["ثقافة مكتسبة", "ثقافة إنسانية", "ثقافة تربوية"],
            answer: "ثقافة إنسانية"
        },
        {
            question: ".......... هي ثقافة سلوك يتعلمها الأفراد وينقلونها من جيل لآخر",
            options: ["ثقافة إنسانية", "ثقافة متطورة", "ثقافة مكتسبة"],
            answer: "ثقافة مكتسبة"
        },
        {
            question: "ي حضاره االزنك ب أمريكا الجنوبية هناك دلائل تشير إلى ما يشبه",
            options: ["كرة اليد", "التنس", "كرة السلة"],
            answer: "كرة السلة"
        },
        {
            question: "اخذت الرياضه السمات الثقافيه المتمثله فى ادوات اللعب .............",
            options: ["الكرات", "الاحبال", "جميع ما سبق", "العصى"],
            answer: "جميع ما سبق",
            repeatCount: 2,
            repeatedIn: ["Chapter 1 - Concepts of Culture, Education and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "في بداية القرن التاسع عشر كانت لعبة........... خشنة وتتسم بالدموية",
            options: ["كرة القدم", "كرة السلة", "كرة الطاولة"],
            answer: "كرة القدم"
        },
        {
            question: "ظهرت الرياضة في مصر في عهد",
            options: ["المصريون القدماء", "الاحتلال الفرنسي", "محمد علي", "الاحتلال الانجليزي"],
            answer: "المصريون القدماء",
            repeatCount: 2,
            repeatedIn: ["Chapter 1 - Concepts of Culture, Education and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "تتميز الرياضة عن بقية ألوان النشاط البدني ب .........",
            options: ["تعافي أجهزة الجسم", "الاندماج البدني الخالص", "خفة وزن الجسم"],
            answer: "الاندماج البدني الخالص"
        },
        {
            question: "......... هي الجانب المتكامل من التربية يعمل علي تنمية الفرد وتكيفه جسديًا وعقليًا واجتماعيًا ووجدانيًا عن طريق الأنشطة البدنية.",
            options: ["التربية البدنية", "التربية الدينية", "التربية الإنسانية"],
            answer: "التربية البدنية"
        },
        {
            question: "معني الثقافة اصطلاحا هي طريقة الحياة السائدة في المجتمع بجوانبها ......",
            options: ["معنوية ", "مادية", "روحية", "كل ما سبق"],
            answer: "كل ما سبق",
            repeatCount: 2,
            repeatedIn: ["Chapter 1 - Concepts of Culture, Education and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "من أهمية الثقافة الرياضية .................",
            options: ["زيادة الوعي للنشاط البدني", "تأصيل المعرفة النظرية للرياضة", "الانتماء", "كل ما سبق"],
            answer: "كل ما سبق",
            repeatCount: 2,
            repeatedIn: ["Chapter 1 - Concepts of Culture, Education and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "....................هي مجموع كل المعلومات الرياضية التي لدي الفرد وتشمل معرفة قواعد وقوانين وخطط الألعاب التي تخص المجال الرياضي",
            options: ["المجال الإجتماعي", "المجال التربوي", "المجال المعرفي"],
            answer: "المجال المعرفي"
        },
        {
            question: "......... هو تنشئة الأفراد وتثقيفهم رياضيًا وتعليمهم السلوك المقبول اجتماعيًا ورياضيًا فضلًا من تلقينهم المعارف والعقائد الرياضية التي تشكل بيئتهم الثقافية والحضارية نحو الرياضة",
            options: ["المجال الصحي", "المجال التربوي", "المجال الإجتماعي"],
            answer: "المجال الإجتماعي"
        },
        {
            question: "الثقافة هي ذلك الكل المركب الذي يتضمن المعرفة والعقيدة والفن والقانون والأخلاق والعادات والتقاليد وغيرها من القدرات من وجهة نظر العالم ........",
            options: ["تايلور", "الرازي", "ابن سينا"],
            answer: "تايلور"
        },
        {
            question: "الذي وصف الثقافة بالعمران الذي هو من صنع الإنسان هو العالم ......",
            options: ["تايلور", "ابن خلدون", "ابن سينا"],
            answer: "ابن خلدون"
        },
        {
            question: "......... هي التعريف المبدئي لثقافة الأمة.",
            options: ["اللغة", "البلاد", "الدول المجاورة"],
            answer: "اللغة"
        },
        {
            question: "......... من العناصر التي يشترك فيها عامة المجتمع.",
            options: ["العادات والتقاليد", "المواهب", "التعليم عن بعد"],
            answer: "العادات والتقاليد"
        },
        {
            question: "أهمية الثقافة العامة تتمثل في تحقيق .......... بين الأفراد.",
            options: ["التكامل والوحدة", "التفرقة", "التعصب"],
            answer: "التكامل والوحدة"
        },
        {
            question: "الثقافة الرياضية في المفهوم الحديث تعدت المفهوم البدني للبحث لتشمل المفاهيم النفسية و... ......",
            options: ["الرياضية", "كل ما سبق", "الجمالية", "الترويحة"],
            answer: "كل ما سبق",
            repeatCount: 2,
            repeatedIn: ["Chapter 1 - Concepts of Culture, Education and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "يظهر التدخل الحكومي اكثر في شئون الرياضة في الدول",
            options: ["العالم الاول", "النامية", "دول عدم الانحياز", "المتقدمة"],
            answer: "النامية"
        },
        {
            question: "تقوم بعض الحكومات بمساعده الرياضة وتخصيص مبالغ لها ما عدا",
            options: ["مصر", "أمريكا", "المانيا", "النمسا"],
            answer: "أمريكا",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "تقوم بعض الحكومات بمساعدة الرياضة وتخصيص مبالغ لها ماعدا:",
            options: ["ألمانيا", "النمسا", "أمريكا"],
            answer: "أمريكا",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "لا تستطيع معظم اللجان الاولمبيه الوطنيه والمؤسسات الرياضيه التخلص من النفوذ الحكومي بسبب",
            options: ["الدعم المالي", "الاستبعاد", "القانون", "الحماية"],
            answer: "الدعم المالي",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "يظهر التدخل الحكومي أكثر في شؤون الرياضة في الدول:",
            options: ["النامية", "المتقدمة", "العالم الأول"],
            answer: "النامية",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "فى دولة ................ يقدم الدعم الرياضي (الاموال) عن طريق وزاره التعليم",
            options: ["اليابان", "فرنسا", "البرازيل", "نيجيريا"],
            answer: "اليابان",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "في ......... تقدم اعتمادات مالية عن طريق المجلس الأعلى للرياضة لمعظم الألعاب:",
            options: ["فرنسا", "نيجيريا", "النمسا"],
            answer: "نيجيريا"
        },
        {
            question: "فى مصر يقدم الدعم المالي للرياضة عن طريق وزارة............",
            options: ["الإعلام", "التعليم", "الشباب والرياضة", "التعاون الدولي"],
            answer: "الشباب والرياضة",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "في مصر يقدم الدعم المالي للرياضة عن طريق ...........:",
            options: ["وزارة الإعلام", "وزارة التعليم", "وزارة الشباب والرياضة"],
            answer: "وزارة الشباب والرياضة",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "أهم تنظيم رياضي فى العالم وهو اللجنة الأولمبية الدولية أنشأ في مؤتمر باريس فى ..........",
            options: ["1984", "2004", "1994", "1894"],
            answer: "1894",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "أهم تنظيم رياضي في العالم وهو اللجنة الأولمبية الدولية أنشئ في مؤتمر باريس في ..........:",
            options: ["٢٣/٦/١٨٩٤", "٢٣/٣/١٩٩٤", "٣٠/١٠/١٩٨٤"],
            answer: "٢٣/٦/١٨٩٤",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "العلاقات الرياضية الدولية تظهر في المستوى العالمى: مثل ...................كل اربع سنوات.",
            options: ["ألعاب البحر المتوسط", "الالعاب الاولمبية", "الالعاب القارية", "البطولات المحلية"],
            answer: "الالعاب الاولمبية",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "العلاقات الرياضية الدولية تظهر في المستوى الاقليمى: مثل اللقاءات غير المرتبطة بالنظام الاولمبي",
            options: ["دورة البحر المتوسط", "آسيا", "أفريقيا", "جميع ما سبق"],
            answer: "جميع ما سبق",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "في إنجلترا خلال الفترة ١٨٦٣ : ١٨٩٤ تأسس .........:",
            options: ["١٦ اتحادًا", "١٤ اتحادًا", "٢٠ اتحادًا رياضيًا"],
            answer: "١٦ اتحادًا"
        },
        {
            question: "المواضيع التي بدأت بها دراسة الألعاب الأولمبية ..........:",
            options: ["وضع شروط متعلقة باللاعبين", "تعيين لجنة دولية يعهد إليها هذا النظام المقترح", "١ و ٢ معًا"],
            answer: "١ و ٢ معًا"
        },
        {
            question: "عملية تشكيل التنظيمات الرياضية الدولية إنشاء تنظيمات ....... في بعض الدول الأوروبية:",
            options: ["فنية وطنية", "صحية وطنية", "رياضية وطنية"],
            answer: "رياضية وطنية"
        },
        {
            question: "تشكل الاتحاد الدولى للجمانستيك F.I.G عام ......",
            options: ["1988", "1881", "ليس كل ما سبق", "1899"],
            answer: "1881"
        },
        {
            question: "تشكل الاتحاد الدولى لكره القدم F.I.F.A عام ......",
            options: ["1904", "2002", "1989", "1914"],
            answer: "1904",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "تشكل الاتحاد الدولي لكرة القدم FIFA عام ......:",
            options: ["١٩٠٤", "١٨٨٩", "١٩١٤"],
            answer: "١٩٠٤",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "تشكل الاتحاد الدولي للجمباز FIG عام .......:",
            options: ["١٨٩٩", "١٩٨٨", "١٨٨١"],
            answer: "١٨٨١",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "تشكل الاتحاد الدولي للسباحة للهواه FINA عام",
            options: ["1908", "1999", "2020", "1988"],
            answer: "1908",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "هناك جوانب كثيرة ومتعددة تتناولها التنظيمات الرياضية الدولية مثل الجوانب العلمية والبدنية و ......:",
            options: ["الثقافة البدنية", "الصحية", "الفنية"],
            answer: "الثقافة البدنية"
        },
        {
            question: "في عام ..... أعلنت الوثيقة المعنوية مكانة الرياضة في التربية:",
            options: ["١٩٧٠", "١٩٤٤", "١٩٥٦"],
            answer: "١٩٥٦"
        },
        {
            question: "من الأبعاد المرتبطة بمفهوم المؤسسة الرياضية .......:",
            options: ["التكوين الاجتماعي", "النشاط والممارسة والأهداف", "النظام البنائي للمؤسسة الرياضية", "كل ما سبق"],
            answer: "كل ما سبق"
        },
        {
            question: "هي المنظور الواسع الذي يحدد أهداف هذه المؤسسة ونظريتها ووظائفها تجاه المجتمع ........:",
            options: ["فلسفة المؤسسة ونظريتها", "السلوك التنظيمي للمؤسسة", "تنظيمات دولية أهلية", "تنظيمات دولية محلية"],
            answer: "فلسفة المؤسسة ونظريتها"
        },
        {
            question: "المؤسسة الرياضية مهما اختلف تصنيفها تتكون من ....... يتفاعلون فيما بينهم لإتمام وظائف تلك المؤسسة:",
            options: ["تنظيمات دولية عالمية", "مجموعات وأفراد", "تنظيمات دولية أهلية", "تنظيمات دولية محلية"],
            answer: "مجموعات وأفراد"
        },
        {
            question: "المؤسسات الرياضية هي مؤسسات ينشئها ........ لخدمة القطاع الرياضي من كافة الجوانب:",
            options: ["اللاعبون", "الفرد", "المجتمع", "البيئة"],
            answer: "المجتمع"
        },
        {
            question: "مؤسسة ألزمت بفكرة التعليم المستمر واستخدام التربية البدنية والرياضية كعناصر لتربية الشباب:",
            options: ["الأمم المتحدة", "الفيفا", "منظمة الصحة العالمية", "اليونسكو"],
            answer: "اليونسكو"
        },
        {
            question: "في أي عام قامت بعض الحكومات بمساعدة الدول وتخصيص مبالغ لها ........:",
            options: ["١٩٧٢", "١٩٧٤", "١٩٨٠"],
            answer: "١٩٧٢"
        },
        {
            question: "في أي من الدول التالية تقدم اعتمادات مالية عن طريق المجلس الأعلى للرياضة لمعظم الألعاب؟",
            options: ["فرنسا", "اليابان", "نيجيريا", "النمسا"],
            answer: "نيجيريا"
        },
        {
            question: "في دورة لندن عام 1980 تجاهلت .......... رفع العلم الأمريكي والعلم السويدي أثناء افتتاح الدورة.",
            options: ["فرنسا", "أستراليا", "بريطانيا"],
            answer: "بريطانيا"
        },
        {
            question: "في اليابان والنمسا تقدم الأموال لدعم الرياضة عن طريق ......",
            options: ["المجلس الأعلى للرياضة", "وزارة التعليم", "وزارة الرياضة"],
            answer: "وزارة التعليم"
        },
        {
            question: "نظام يركز على الحرية الفردية المشروطة بفلسفة المجتمع ......",
            options: ["النظام الرأسمالي", "النظام الاشتراكي"],
            answer: "النظام الرأسمالي"
        },
        {
            question: "تأسس الاتحاد الدولي للسباحة للهواة عام ......",
            options: ["1920", "1930", "1908", "1919"],
            answer: "1908"
        },
        {
            question: "أهم وأكبر تنظيم رياضي في العالم ......",
            options: ["اللجنة الأولمبية الدولية", "الاتحاد الدولي لكرة القدم", "الاتحاد الدولي لكرة السلة", "الاتحاد الدولي للسباحة للهواة"],
            answer: "اللجنة الأولمبية الدولية"
        },
        {
            question: "هي وحدة إنسانية اجتماعية فنية ......",
            options: ["الشركة", "المنظمة", "الجماعة", "الفريق"],
            answer: "المنظمة"
        },
        {
            question: "أحد أعضاء اللجنة الثلاثية لمواجهة المشكلات التي تواجه الحركة الرياضية ......",
            options: ["لاعبين الفرق الرياضية", "ممثلين الفرق الرياضية", "ممثلين اللجنة الأولمبية الدولية", "رابطة مشجعي الرياضات المختلفة"],
            answer: "ممثلين اللجنة الأولمبية الدولية"
        },
        {
            question: "التنظيمات التي تشرف على الألعاب والأنشطة الرياضية بمختلف أنواعها من حيث الشؤون الدولية أو بعضها في نطاق إقليمي محدد هي ......",
            options: ["تنظيمات دولية عالمية", "تنظيمات دولية إقليمية", "تنظيمات دولية أهلية", "تنظيمات دولية محلية"],
            answer: "تنظيمات دولية عالمية"
        },
        {
            question: "ظهرت مرحلة التكامل وتوحيد الأندية المتناظرة في فترة ......",
            options: ["السبعينات", "الثمانينات", "الستينات", "التسعينات"],
            answer: "الستينات"
        },
        {
            question: "تشرف على شؤون الرياضة على مستوى إقليمي مثل المجلس الأولمبي الآسيوي والمجلس الأعلى للرياضة في أفريقيا ......",
            options: ["تنظيمات دولية عالمية", "تنظيمات دولية إقليمية", "تنظيمات دولية أهلية", "تنظيمات دولية محلية"],
            answer: "تنظيمات دولية إقليمية"
        },
        {
            question: "بدأ اهتمامها بقضايا التربية البدنية الرياضية 1952 وعملت على تطوير الرياضة من الناحية التربوية ..........",
            options: ["تنظيمات دولية عالمية", "تنظيمات دولية إقليمية", "تنظيمات دولية أهلية", "تنظيمات دولية محلية"],
            answer: "تنظيمات دولية إقليمية"
        },
        {
            question: "هي التي تقوم بجهود أهلية ولا تهدف إلى ربح مادي ..........",
            options: ["تنظيمات دولية عالمية", "تنظيمات دولية إقليمية", "تنظيمات دولية أهلية", "تنظيمات دولية محلية"],
            answer: "تنظيمات دولية عالمية"
        },
        {
            question: "أدخلت المدارس التنظيمات الدولية الإقليمية في برامج سمعية للمؤسسات التعليمية على المستويين الابتدائي والثانوي بعد التوثيق الثاني عام ..........",
            options: ["1960", "1959", "1958", "1957"],
            answer: "1959"
        },
        {
            question: "تتكون السلطة العالمية للحركة الأولمبية من ......",
            options: ["اللجنة الأولمبية الدولية", "اللجنة الأولمبية الأهلية الوطنية", "الاتحادات الرياضية الدولية للألعاب المختلفة", "كل ما سبق"],
            answer: "كل ما سبق"
        },
        {
            question: "من مظاهر تدخل السياسة في الرياضة .......",
            options: ["غرس الفلسفات السياسية في عقول الشباب", "استغلال الرياضيين كسفراء لبلادهم", "استخدام الرياضة كوسيلة من وسائل الدعاية للدولة", "كل ما سبق"],
            answer: "كل ما سبق"
        },
        {
            question: "من الخصائص الهامة للرياضة ........",
            options: ["تحارب التفرقة العنصرية", "تستخدم لدعم وتوطيد العلاقات السياسية والاقتصادية والاجتماعية بين الدول", "تستخدم كوسيلة لترويج النشاط السياحي", "كل ما سبق"],
            answer: "كل ما سبق"
        },
        {
            question: "تتكون من الاتحادات الدولية لمختلف الألعاب سواء أولمبية أو غيرها ........",
            options: ["اللجنة الأولمبية الدولية", "هيئة الاتحادات الأولمبية", "هيكل الرياضة الإقليمية"],
            answer: "هيئة الاتحادات الأولمبية"
        },
        {
            question: "لا تندرج ألعابها ضمن البرنامج الأولمبي مثل اتحاد الاسكواش ........",
            options: ["الاتحادات غير الأولمبية", "الاتحادات الأولمبية", "الاتحادات الأهلية"],
            answer: "الاتحادات غير الأولمبية"
        },
        {
            question: "أشار ........ إلى أن دارسي المؤسسات الرياضية يهتمون بتوصيف المؤسسات الرياضية بصفة كلية.",
            options: ["بيسانو", "تاليس", "تريفور", "نيوتن"],
            answer: "تريفور"
        },
        {
            question: "اللجنة التي تتبع اتحاد اللجان الأولمبية الأهلية والاتحادات الأولمبية ........",
            options: ["هيكل الرياضة المحلية", "اللجان الأولمبية الوطنية", "اللجنة الأولمبية"],
            answer: "اللجنة الأولمبية"
        },
        {
            question: "فيما يلي يندرج تحت منهج الرياضة الأولمبية ما عدا ........",
            options: ["هيئة الاتحادات الرياضية الأولمبية", "الاتحادات الأهلية", "اللجان الأولمبية الوطنية"],
            answer: "الاتحادات الأهلية"
        },
        {
            question: "التنافس بين التنظيمات أدى إلى ظهور ........",
            options: ["الجمعية العمومية", "الأهلية", "العمالية", "المحلية"],
            answer: "الجمعية العمومية"
        },
        {
            question: "من أنواع هيكل الرياضة المحلية ........",
            options: ["الأجهزة الرياضية الحكومية", "اللجنة الأولمبية الوطنية", "الاتحادات الرياضية غير الأولمبية", "جميع ما سبق"],
            answer: "جميع ما سبق"
        },
        {
            question: "من أسباب تعدد التنظيمات الرياضية ........",
            options: ["اختلاف الأهداف", "اختلاف الأنشطة", "اختلاف المصالح", "جميع ما سبق"],
            answer: "جميع ما سبق"
        },
        {
            question: "التنظيمات التي تتناول مختلف مظاهر الأنشطة الرياضية المتنوعة هي ........",
            options: ["التنظيمات الدولية العامة", "التنظيمات الدولية الخاصة", "التنظيمات المتخصصة", "التنظيمات غير المتخصصة"],
            answer: "التنظيمات الدولية العامة"
        },
        {
            question: "التنظيمات التي ينحصر دورها على نوع أو جانب واحد من جوانب النشاط كالاتحادات الرياضية ........",
            options: ["التنظيمات الدولية العامة", "التنظيمات الدولية الخاصة", "التنظيمات المتخصصة", "التنظيمات غير المتخصصة"],
            answer: "التنظيمات المتخصصة"
        },
        {
            question: "كم من الزمن يوميًا يحتاج الفرد لممارسة نشاط رياضي؟",
            options: ["ساعتين", "نصف ساعة", "ساعة ونصف", "ساعة"],
            answer: "نصف ساعة"
        },
        {
            question: "ما هي اللياقة البدنية؟",
            options: ["القدرة على القفز", "القدرة على الرمي", "القدرة على تحمل الجهد العضلي المبذول", "القدرة على اللعب"],
            answer: "القدرة على تحمل الجهد العضلي المبذول"
        },
        {
            question: "من أهم الفوائد الصحية الناتجة عن ممارسة رياضة المشي؟",
            options: ["اختيار التمارين المناسبة", "ممارسة الرياضة أكثر بمرور الزمن", "الانتظام في ممارسة التمارين الرياضية", "الإحساس بالنشاط والحيوية ورفع مستوى اللياقة البدنية"],
            answer: "الإحساس بالنشاط والحيوية ورفع مستوى اللياقة البدنية"
        },
        {
            question: "يترتب على الإكثار من الرياضة خاصة الصعبة إلى ........",
            options: ["الإصابة بالإحباط", "إصابة وإيذاء الجسم", "عدم الوصول إلى مستوى لياقة مرتفع", "جميع ما سبق"],
            answer: "جميع ما سبق"
        },
        {
            question: "من مبادئ التمارين الحديثة؟",
            options: ["آلام أقل وعقلانية أكثر", "آلام أكثر وعقلانية أقل", "آلام أكثر وعقلانية أكثر", "آلام أقل وعقلانية أقل"],
            answer: "آلام أقل وعقلانية أكثر"
        },
        {
            question: "يزيد احتمال التباطؤ والتوقف عن التمرين للذين يبدأون رياضتهم في ........",
            options: ["منتصف النهار", "المساء", "الأولى والثانية", "الصباح"],
            answer: "الأولى والثانية"
        },
        {
            question: "الصحة هي البناء السليم المتكامل للفرد من الناحية ........",
            options: ["النفسية", "البدنية", "العقلية", "جميع ما سبق"],
            answer: "جميع ما سبق"
        },
        {
            question: "جميع هذه الرياضات تعد من الرياضات الهوائية ما عدا؟",
            options: ["الهرولة", "ركوب الدراجات", "رفع الأثقال", "السباحة"],
            answer: "رفع الأثقال"
        },
        {
            question: "أثبتت الدراسات من جامعة Illinois أن المشي لمدة ........ دقيقة ثلاث مرات بالأسبوع يعزز القدرات العقلية ويقلل تأثيرات العمر.",
            options: ["20", "30", "40", "60"],
            answer: "40"
        },
        {
            question: "من أهم فوائد ممارسة الرياضة الهوائية؟",
            options: ["الوقاية من زيادة الوزن", "تقليل المخاطر الصحية", "تقوية عضلة القلب", "جميع ما سبق"],
            answer: "جميع ما سبق"
        },
        {
            question: "المشي لمدة ......... دقيقة, ثلاث مرات بالإسبوع يعزز القدرات العقلية ويقلل تاثيرات العمر",
            options: ["15", "30", "20", "40"],
            answer: "40"
        },
        {
            question: "انخفاض الضغط الجوي والأكسجين يؤدي إلى ........",
            options: ["زيادة كمية الأكسجين", "قلة كمية الأكسجين", "ثبات كمية الأكسجين", "زيادة ضغط الدم"],
            answer: "قلة كمية الأكسجين"
        },
        {
            question: "نقص الأكسجين يؤدي إلى ........",
            options: ["ضعف الأداء البدني", "سرعة التعب", "انخفاض القدرة على التحمل", "كل ما سبق"],
            answer: "كل ما سبق"
        },
        {
            question: "تقل أعراض نقص الأكسجين بالتأقلم من خلال ........",
            options: ["التنفس", "التدريب", "التكيف التدريجي", "جميع ما سبق"],
            answer: "جميع ما سبق"
        },
        {
            question: "وفقًا للكلية الأمريكية للطب الرياضي، ينبغي ممارسة النشاط البدني لمدة ........ أسبوعيًا.",
            options: ["100 : 150 دقيقة", "150 : 250 دقيقة", "250 : 300 دقيقة", "300 : 350 دقيقة"],
            answer: "150 : 250 دقيقة"
        },
        {
            question: "ممارسة المشي مع تقدم العمر تساعد في محاربة تأثيرات على الجسم كآلام المفاصل أو الخرف ........",
            options: ["كبر السن", "صغر السن", "السن المبكر", "كل ما سبق"],
            answer: "كبر السن"
        },
        {
            question: "ينبغي ممارسة الأنشطة التي تقوي العضلات لمدة 30 دقيقة، من ........ مرات أسبوعيًا.",
            options: ["مرة إلى مرتين", "3 إلى 5", "6 إلى 7", "مرة واحدة"],
            answer: "3 إلى 5"
        },
        {
            question: "من فوائد ممارسة الرياضة للجسم",
            options: ["زيادة لياقة الجسم", "فقدان الوزن", "تحسين المزاج", "جميع ماسبق"],
            answer: "جميع ماسبق",
            repeatCount: 2,
            repeatedIn: ["Chapter 3 - Health and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "من فوائد ممارسة الرياضة ........",
            options: ["تحسين الصحة", "تقوية العضلات", "تحسين الحالة النفسية", "كل ما سبق"],
            answer: "كل ما سبق",
            repeatCount: 2,
            repeatedIn: ["Chapter 3 - Health and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "من أهم منافع ممارسة الرياضة ........",
            options: ["تحسين اللياقة البدنية", "تقوية القلب", "تحسين الحالة النفسية", "جميع ما سبق"],
            answer: "جميع ما سبق"
        },
        {
            question: "أضرار الحميات الاقتصادية تتمثل في ........",
            options: ["الأولى والثانية", "الثانية والثالثة", "الأولى والثالثة", "جميع ما سبق"],
            answer: "الثانية والثالثة"
        },
        {
            question: "من توجيهات اللياقة البدنية ........",
            options: ["تجنب قيادة السيارة لمسافات قصيرة", "الابتعاد عن المشي", "عدم ممارسة التمارين", "تقليل الحركة اليومية"],
            answer: "تجنب قيادة السيارة لمسافات قصيرة"
        },
        {
            question: "يجب أن يحتوي الغذاء قبل التمارين على ........",
            options: ["طاقة حرارية كافية", "كمية كبيرة من الدهون فقط", "كمية قليلة جدًا من الطعام", "لا شيء مما سبق"],
            answer: "طاقة حرارية كافية"
        },
        {
            question: "يستمر نظام الطاقة الهوائي لمدة ........",
            options: ["أقل من 10 ثوانٍ", "من 10 إلى 30 ثانية", "من 30 ثانية إلى 3 دقائق", "أكثر من 3 دقائق"],
            answer: "أكثر من 3 دقائق"
        },
        {
            question: "كمية ATP في النظام الفوسفاتي محدودة جدًا وتكفي لمدة ........",
            options: ["3.6 ثوانٍ", "30 ثانية", "دقيقتين", "أكثر من 3 دقائق"],
            answer: "3.6 ثوانٍ"
        },
        {
            question: "الرياضة والتمارين تساعد على ........",
            options: ["تحسين الصحة", "زيادة النشاط", "تقوية الجسم", "جميع ما سبق"],
            answer: "جميع ما سبق"
        },
        {
            question: "......... هي الجانب المتكامل من التربية يعمل علي تنميه الفرد وتكيفه عن طريق الانشطة البدنيه",
            options: ["ليس كل ما سبق", "التربية الدينية", "التربية الانسانية", "التربية البدنية"],
            answer: "التربية البدنية",
            repeatCount: 2,
            repeatedIn: ["Chapter 1 - Concepts of Culture, Education and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "فى دولة ......... تقدم اعتمادات مالية عن طريق المجلس الاعلي للرياضة لمعظم الالعاب",
            options: ["فرنسا", "الصومال", "نيجيريا", "النمسا"],
            answer: "نيجيريا"
        },
        {
            question: "في انجلترا خلال الفترة 1863 : 1894 تأسس......... رياضيا",
            options: ["20 اتحادا", "14 اتحادا", "9 اتحادات", "16 اتحادا"],
            answer: "16 اتحادا"
        }
        ],
        tf: [
        {
            question: "عملية نقل الثقافة ضرورية لاستمرار النظام الاجتماعي.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "المجتمع في نموه وتطوره يحتاج قدرًا كافيًا من الاتساق والانسجام.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "للتربية دور هام في إحداث التوازن بين عناصر البيئة الاجتماعية.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "عملية نقل الثقافة عملية ضرورية لاستمرار النظام الاجتماعي",
            options: ["صح", "خطأ"],
            answer: "صح",
            repeatCount: 2,
            repeatedIn: ["Chapter 1 - Concepts of Culture, Education and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "الرياضة أحد أشكال الرقي للمظاهر الحركية.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "إن التربية تقوم بدور هام في أحداث التوازن بين عناصر البيئة الاجتماعية",
            options: ["صح", "خطأ"],
            answer: "صح",
            repeatCount: 2,
            repeatedIn: ["Chapter 1 - Concepts of Culture, Education and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "اللغة لا تدل على ثقافة الأمة بشيء.",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        },
        {
            question: "للثقافة من وجهة نظر لينتون تشمل جميع نواحي التراث الاجتماعي البشري.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "تُعرف الرياضه بأنها احد اشكال الرقي للمظاهر الحركيه للانسان",
            options: ["صح", "خطأ"],
            answer: "صح",
            repeatCount: 2,
            repeatedIn: ["Chapter 1 - Concepts of Culture, Education and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "الرياضة من وجهة نظر ماتڤيڤ نشاط ذو شكل خاص جوهره المنافسة.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "التربية جزء لا يتجزأ من ثقافة المجتمع",
            options: ["صح", "خطأ"],
            answer: "صح",
            repeatCount: 2,
            repeatedIn: ["Chapter 1 - Concepts of Culture, Education and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "وصف ابن خلدون الثقافة بأنها العمران الذي هو من صنع الإنسان.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "المجال الصحي هو قدرة الفرد على الاهتمام بسلامة جسمه والعناية به وإشباع حاجته العضوية.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "من خصائص الثقافة أنها ثقافة إنسانية وثقافة مكتسبة.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "تعددت واختلفت الآراء في تعريف الثقافة عند العلماء.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "الثقافة المتكاملة لا يوجود قدر من التكامل والانسجام بين عناصرها",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        },
        {
            question: "للثقافه الرياضيه اثر واضح علي الجانب البدني والذهني.",
            options: ["صح", "خطأ"],
            answer: "صح",
            repeatCount: 2,
            repeatedIn: ["Chapter 1 - Concepts of Culture, Education and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "الثقافة الاجتماعية متطورة ومتغيرة ونامية باستمرار.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "المجال المعرفي يعمل على إعداد الفرد وتقويم سلوكه جسديًا ونفسيًا وأخلاقيًا واجتماعيًا وفنيًا.",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        },
        {
            question: "تمتاز الثقافة المتكاملة بوجود قدر من التكامل والانسجام بين عناصرها.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "معني الثقافة في اللغة أنها تعني الفتنة والذكاء وسرعة الفهم والتعلم والتمكن من الشئ وادراكة والتقويم والاصلاح",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "معنى الثقافة في اللغة الفطنة والحذاقة والذكاء وسرعة الفهم والتعلم والتمكن من الشيء وإدراكه والتقويم والإصلاح.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "تمتاز الثقافة الاجتماعية بأنها متطورة ومتغيرة ونامية بإستمرار",
            options: ["صح", "خطأ"],
            answer: "صح",
            repeatCount: 2,
            repeatedIn: ["Chapter 1 - Concepts of Culture, Education and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "أصل الكثير من الرياضات المعاصرة ذائعة الصيت كانت ألعابًا فجّة في الماضي السحيق.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "أصدرت محاكم إنجلترا قرارًا بوقف لعبة كرة اليد في السابق.",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        },
        {
            question: "الرياضة مجهود جسدي عادي أو مهارة تمارس بموجب قواعد متفق عليها.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "المصريون القدماء كانوا يمارسون كرة القدم وكرة السلة.",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        },
        {
            question: "تتخذ الفرق تمائم لها كحيوانات مثل الدب والنمر.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "المظاهر الاجتماعية تتمثل في العلاقات بين أفراد المجتمع.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "تسمي فرق كرة القدم الأمريكية والبيسبول بأسماء الحيوانات كما فسر رالف لينتون.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "من أسباب أهمية التربية الصحيحة نقل المعلومات الثقافية للناشئ منذ الصغر.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "تستخدم الرياضة لدعم وتوطيد العلاقات السياسية والاقتصادية والاجتماعية بين الدول.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "تستخدم الرياضة كوسيلة لترويج النشاط السياحي.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "النظام الأولمبي يتلخص في اللجنة الأولمبية، وهي هيئة أولمبية أهلية تحكم الألعاب ولها مهام.",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        },
        {
            question: "السياسة تشمل أنظمة الحكم المختلفة مثل الديكتاتوري والديمقراطي والاشتراكي والإسلامي.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "من أهداف الألعاب الأولمبية لفت أنظار العالم لأهمية الرياضة المنظمة في خلق مواطنين وشباب أفضل.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "من أهداف الألعاب الأولمبية نشر مبدأ الرياضة للسرور والمتعة وليس للكسب المادي.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "اختيرت أثينا لتنظيم الدورات الأولمبية الأولى كمركز ورمز تاريخي يصل الحاضر بالماضي.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "تم تحديد سنة 1896 لإقامة أول دورة أولمبية حديثة.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "الدورات الاولمبية تقام كل أربع سنوات",
            options: ["صح", "خطأ"],
            answer: "صح",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "نظمت فرنسا أول دورة أولمبية شتوية في باريس سنة 1924.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "تتدخل الحكومات في المساعدة في تدعيم الرياضة ونشرها بنسب متفاوتة.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "من أهداف الألعاب الأولمبية خلق الوئام والتعاون الدولي عن طريق الرياضة.",
            options: ["صح", "خطأ"],
            answer: "صح",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "الرياضة والسياسة مرتبطتان ولكل منهما تأثير على الآخر.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "من أهداف الألعاب الأولمبية تأكيد مبدأ اللعب الشريف والروح الرياضية.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "تنظيم الدورات الأولمبية يحتاج تكاليف قليلة.",
            options: ["صح", "خطأ"],
            answer: "خطأ",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "تنظيم الدورات الأولمبية يحتاج تكاليف باهظة.",
            options: ["صح", "خطأ"],
            answer: "صح",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "الرياضة تحارب التفرقة العنصرية.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "في دورة ملبورن بأستراليا عام 1956 رفضت مصر الاشتراك بسبب العدوان الثلاثي.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "ممارسة الرياضة تزيد فرص التورط في الأفكار السلبية.",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        },
        {
            question: "الرياضة تحد من الإصابة بأمراض مزمنة.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "الرياضة تحافظ على المهارات العقلية الأساسية مع تقدم العمر.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "ممارسة التمارين تساعد على الصبر وقوة التحمل.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "التمارين اليومية تقلل خطر أمراض القلب وارتفاع الضغط وأمراض أخرى.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "التمارين اليومية تقلل خطورة أمراض القلب والضغط وأمراض أخرى.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "التمارين تساعد على الصبر وقوة التحمل.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "الرياضة والتمارين تجدد الشباب وتعطي سنًا بيولوجيًا أصغر.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "الرياضة تجعل عضلات الجسم دائمًا في حالة ارتخاء وضعف.",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        },
        {
            question: "يجب التخلي عن الرياضة فور الشعور بأي إحباط من عدم القدرة على الاحتمال.",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        },
        {
            question: "من أهمية الرياضة والتمارين أنها تجدد الشباب وتعطي سنًا بيولوجيًا أصغر من السن الزمني.",
            options: ["صح", "خطأ"],
            answer: "صح",
            repeatCount: 2,
            repeatedIn: ["Chapter 3 - Health and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "التمارين الهوائية تساهم في خفض الوزن كثيرًا.",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        },
        {
            question: "كلما مارست المزيد من التمارين المتعددة زادت رغبتك في الرياضة.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "يمكن البدء برياضة المشي في أي عمر.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "رفع الأثقال من التمارين الهوائية.",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        },
        {
            question: "الرياضة تقوي جهاز الدورة الدموية بما يحتويه من القلب والشرايين.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "المرتفعات المتوسطة والعالية تؤثر على الكفاءة البدنية.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "المشي السريع من الرياضات الهوائية.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "الوقت الأنسب لممارسة الرياضة يعتمد على طبيعة الفرد وظروفه.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "ممكن البدء برياضة المشي في أي عمر.",
            options: ["صح", "خطأ"],
            answer: "صح",
            repeatCount: 2,
            repeatedIn: ["Chapter 3 - Health and Sport", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "قوة الإرادة تعوض العجز الأكسجيني واجتياز الظروف بسلام وأمان.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "اتباع الحمية المضادة للتقدم في السن يشعر الإنسان بالإرهاق والضعف الشديد.",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        },
        {
            question: "الرياضة تحرق الوحدات الحرارية بسرعة أكبر وتحول الطعام إلى طاقة.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "نقص الأكسجين في الدم يؤدي إلى التوازن والتوافق العضلي العصبي.",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        },
        {
            question: "للتغلب على التبول أثناء اللعب ينبغي تناول مواد بروتينية كثيرة في الوجبة التي تسبق المباراة.",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        },
        {
            question: "البروتينات تعطي طاقة أكبر للجسم أكثر من الكربوهيدرات والألياف.",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        },
        {
            question: "الرياضة ترفع عمل الجهازين العضلي والعصبي وتزيد التوافق بينهما.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "شرب السوائل بكثرة من أساسيات التغذية بعد التمرين.",
            options: ["صح", "خطأ"],
            answer: "صح"
        },
        {
            question: "من الصفات البدنية التي تندرج تحت نظام الطاقة الهوائي تحمل السرعة.",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        },
        {
            question: "أن تنظيم الدورات الاولمبية يحتاج إلى تكاليف قليلة",
            options: ["صح", "خطأ"],
            answer: "خطأ",
            repeatCount: 2,
            repeatedIn: ["Chapter 2 - Sports Organizations, Institutions and Policy", "Midterm Exam & Quiz Questions"]
        },
        {
            question: "الحكومات لا تتدخل في المساعدة في تدعيم الرياضة ونشرها.",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        },
        {
            question: "الرياضة لا تساعد في دعم وتوطيد العلاقات السياسية والاقتصادية والاجتماعية بين الدول.",
            options: ["صح", "خطأ"],
            answer: "خطأ"
        }
        ]
    }
};

const questionSections = {
    pediatricNursing: [
        { key: "mid-term-2025-second-term", name: "Mid-Term 2025 (Second term)", mcq: [0, 43], tf: [0, 1] },
        { key: "quizzes-2025-second-term", name: "Quizzes 2025 (Second term)", mcq: [43, 64], tf: [1, 1] },
        { key: "mid-term-2025-first-term", name: "Mid-Term 2025 (First term)", mcq: [64, 77], tf: [1, 1] },
        { key: "mid-term-2024-summer", name: "Mid-Term 2024 (Summer)", mcq: [77, 92], tf: [1, 1] },
        { key: "mid-term-2024-second-term-absentees", name: "Mid-Term 2024 (Second term) - absentees", mcq: [92, 106], tf: [1, 1] },
        { key: "important-questions-in-lecture-2024-second-term", name: "Important questions in lecture 2024 (Second term)", mcq: [106, 140], tf: [1, 1] },
        { key: "quiz-1-2024-second-term", name: "Quiz 1 2024 (Second term)", mcq: [140, 149], tf: [1, 1] },
        { key: "quiz-2-2024-second-term", name: "Quiz 2 2024 (Second term)", mcq: [149, 157], tf: [1, 2] },
        { key: "mid-term-2024-second-term", name: "Mid-term 2024 (Second term)", mcq: [157, 180], tf: [2, 2] },
        { key: "mid-term-2023-second-term", name: "Mid-term 2023 (Second term)", mcq: [180, 194], tf: [2, 3] },
        { key: "mid-term-2023-first-term", name: "Mid-term 2023 (First term)", mcq: [194, 202], tf: [3, 3] },
        { key: "mid-term-2022-first-term", name: "Mid-term 2022 (First term)", mcq: [202, 211], tf: [3, 3] },
        { key: "mid-term-2022-second-term", name: "Mid-term 2022 (Second term)", mcq: [211, 219], tf: [3, 4] },
        { key: "quizzes-2023", name: "Quizzes 2023", mcq: [219, 232], tf: [4, 4] },
        { key: "quizzes-2022", name: "Quizzes 2022", mcq: [232, 250], tf: [4, 4] },
        { key: "final-2024-first-term", name: "Final 2024 (First term)", mcq: [250, 275], tf: [4, 4] },
        { key: "final-2024-summer", name: "Final 2024 (Summer)", mcq: [275, 318], tf: [4, 18] },
        { key: "final-2025-first-term", name: "Final 2025 (First term)", mcq: [318, 368], tf: [18, 25] },
        { key: "final-2025-second-term", name: "Final 2025 (Second term)", mcq: [368, 415], tf: [25, 46] },
        { key: "mid-term-2026-first-term", name: "Mid-Term 2026 (First term)", mcq: [415, 447], tf: [46, 46] },
        { key: "growth-and-development", name: "Growth and Development", mcq: [447, 515], tf: [46, 63] },
        { key: "high-risk-neonate", name: "High Risk Neonate", mcq: [515, 710], tf: [63, 136] },
        { key: "normal-newborn", name: "Normal Newborn", mcq: [710, 794], tf: [136, 176] },
        { key: "autoimmune-disorders", name: "Autoimmune Disorders", mcq: [794, 825], tf: [176, 183] },
        { key: "blood-disorder", name: "Blood Disorder", mcq: [825, 868], tf: [183, 185] },
        { key: "communicable-disease", name: "Communicable Disease", mcq: [868, 888], tf: [185, 200] },
        { key: "midterm-summer-pediatric-2025", name: "Midterm Summer Pediatric 2025", mcq: [888, 894], tf: [200, 200] },
        { key: "midterm-exam-pediatric-2025-2026", name: "Midterm Exam Pediatric 2025-2026", mcq: [894, 899], tf: [200, 200] },
        { key: "midterm-exam-of-pediatric-2023", name: "Midterm Exam of Pediatric 2023", mcq: [899, 914], tf: [200, 200] },
        { key: "questions-from-previous-exams", name: "Questions from Previous Exams", mcq: [914, 926], tf: [200, 213] },
        { key: "final-summer-pediatric-2025", name: "Final Summer Pediatric 2025", mcq: [926, 935], tf: [213, 215] },
        { key: "neonatal-examination-paper", name: "Neonatal examination paper", mcq: [935, 960], tf: [215, 225] },
        { key: "respiratory-distress-syndrome", name: "Respiratory Distress Syndrome", mcq: [960, 981], tf: [225, 225] }
    ],
    pediatricMedicine: [
        { key: "lecture-1-diarrhea-gastroenteritis-and-dysentery", name: "Lecture 1 - Diarrhea, Gastroenteritis and Dysentery", mcq: [0, 26], tf: [0, 12] },
        { key: "lecture-2-dehydration-and-fluid-therapy", name: "Lecture 2 - Dehydration and Fluid Therapy", mcq: [26, 50], tf: [12, 22] },
        { key: "lecture-3-viral-hepatitis", name: "Lecture 3 - Viral Hepatitis", mcq: [50, 72], tf: [22, 43] },
        { key: "lecture-4-acute-bronchiolitis-and-bronchial-asthma", name: "Lecture 4 - Acute Bronchiolitis and Bronchial Asthma", mcq: [72, 95], tf: [43, 52] },
        { key: "lecture-5-gastroenteritis-pathogens-and-bronchiolitis-overvi", name: "Lecture 5 - Gastroenteritis Pathogens and Bronchiolitis Overview", mcq: [95, 103], tf: [52, 57] },
        { key: "lecture-6-allergy-pneumonia-and-emergency-drug-use", name: "Lecture 6 - Allergy, Pneumonia and Emergency Drug Use", mcq: [103, 112], tf: [57, 60] },
        { key: "lecture-7-anemia-and-iron-deficiency", name: "Lecture 7 - Anemia and Iron Deficiency", mcq: [112, 142], tf: [60, 79] },
        { key: "lecture-8-hemoglobinopathies-cardiac-disease-and-rheumatic-f", name: "Lecture 8 - Hemoglobinopathies, Cardiac Disease and Rheumatic Fever", mcq: [142, 179], tf: [79, 123] },
        { key: "previous-years-paper-1", name: "Previous Years Paper 1", mcq: [179, 311], tf: [123, 133] },
        { key: "previous-years-paper-2", name: "Previous Years Paper 2", mcq: [311, 315], tf: [133, 146] },
        { key: "previous-years-paper-3", name: "Previous Years Paper 3", mcq: [315, 315], tf: [146, 158] },
        { key: "previous-years-paper-4", name: "Previous Years Paper 4", mcq: [315, 317], tf: [158, 158] },
        { key: "previous-years-paper-5", name: "Previous Years Paper 5", mcq: [317, 326], tf: [158, 158] }
    ],
    pediatricSurgery: [
        { key: "lecture-recording-1", name: "Lecture Recording 1", mcq: [0, 5], tf: [0, 0] },
        { key: "lecture-recording-2", name: "Lecture Recording 2", mcq: [5, 27], tf: [0, 2] },
        { key: "lecture-recording-3", name: "Lecture Recording 3", mcq: [27, 60], tf: [2, 7] },
        { key: "lecture-recording-4", name: "Lecture Recording 4", mcq: [60, 85], tf: [7, 13] },
        { key: "lecture-recording-5", name: "Lecture Recording 5", mcq: [85, 104], tf: [13, 19] },
        { key: "lecture-recording-6", name: "Lecture Recording 6", mcq: [104, 119], tf: [19, 25] },
        { key: "book-general-pediatric-surgery-self-assessment", name: "Book: General Pediatric Surgery (Self Assessment)", mcq: [119, 155], tf: [25, 25] },
        { key: "book-volume-i-mcq-testis-scrotum", name: "Book: Volume-I MCQ (Testis & Scrotum)", mcq: [155, 193], tf: [25, 25] },
        { key: "book-intestinal-obstruction-pediatric-surgery", name: "Book: Intestinal Obstruction & Pediatric Surgery", mcq: [193, 218], tf: [25, 95] },
        { key: "midterm-26-final-review-questions", name: "Midterm 26 & Final Review Questions", mcq: [218, 242], tf: [95, 106] }
    ],
    evidenceBasedPractice: [
        { key: "midterm-practice", name: "Midterm Practice", mcq: [0, 8], tf: [0, 4] },
        { key: "final-practice-2025", name: "Final Practice 2025", mcq: [8, 72], tf: [4, 4] },
        { key: "final-practice-2024", name: "Final Practice 2024", mcq: [72, 111], tf: [4, 30] },
        { key: "final-practice-2023", name: "Final Practice 2023", mcq: [111, 161], tf: [30, 35] },
        { key: "midterm-quiz-practice-2026", name: "Midterm Quiz Practice 2026", mcq: [161, 170], tf: [35, 35] },
        { key: "midterm-quiz-practice-2025", name: "Midterm Quiz Practice 2025", mcq: [170, 179], tf: [35, 40] },
        { key: "midterm-quiz-practice-2024", name: "Midterm Quiz Practice 2024", mcq: [179, 183], tf: [40, 40] },
        { key: "first-quiz-practice-2024", name: "First Quiz Practice 2024", mcq: [183, 187], tf: [40, 40] },
        { key: "second-quiz-practice-2024", name: "Second Quiz Practice 2024", mcq: [187, 187], tf: [40, 45] },
        { key: "dr-halas-questions", name: "Dr. Hala's Questions", mcq: [187, 200], tf: [45, 49] },
        { key: "instructors-questions-2026", name: "Instructor's Questions 2026", mcq: [200, 214], tf: [49, 49] },
        { key: "dr-lawahezs-questions", name: "Dr. Lawahez's Questions", mcq: [214, 227], tf: [49, 54] },
        { key: "research-design-questions", name: "Research Design Questions", mcq: [227, 233], tf: [54, 54] },
        { key: "evidence-based-practice-final-exam", name: "Evidence-Based Practice Final Exam", mcq: [233, 262], tf: [54, 60] }
    ],
    pediatricSpecialNeeds: [
        { key: "textbook-questions", name: "Textbook Questions", mcq: [0, 30], tf: [0, 17] },
        { key: "previous-years-compilation", name: "Previous Years Compilation", mcq: [30, 39], tf: [17, 19] },
        { key: "midterm-retake-26", name: "Midterm Retake 26", mcq: [39, 49], tf: [19, 19] },
        { key: "midterm-26", name: "Midterm 26", mcq: [49, 53], tf: [19, 19] },
        { key: "first-quiz", name: "First Quiz", mcq: [53, 55], tf: [19, 19] }
    ],
    stressAndCoping: [
        { key: "previous-years-compilation", name: "Previous Years Compilation", mcq: [0, 49], tf: [0, 36] },
        { key: "quiz-26", name: "Quiz 26", mcq: [49, 58], tf: [36, 36] },
        { key: "midterm-26", name: "Midterm 26", mcq: [58, 78], tf: [36, 36] },
        { key: "midterm-26-make-up-exam", name: "Midterm 26 Make-up Exam", mcq: [78, 87], tf: [36, 36] }
    ],
    sportsCulture: [
        { key: "chapter-1-concepts-of-culture-education-and-sport", name: "Chapter 1 - Concepts of Culture, Education and Sport", mcq: [0, 29], tf: [0, 31] },
        { key: "chapter-2-sports-organizations-institutions-and-policy", name: "Chapter 2 - Sports Organizations, Institutions and Policy", mcq: [29, 84], tf: [31, 49] },
        { key: "chapter-3-health-and-sport", name: "Chapter 3 - Health and Sport", mcq: [84, 110], tf: [49, 78] },
        { key: "midterm-exam-quiz-questions", name: "Midterm Exam & Quiz Questions", mcq: [110, 113], tf: [78, 81] }
    ]
};
