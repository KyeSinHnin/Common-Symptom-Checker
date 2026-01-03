// script.js - Updated version
const diseases = {
    // Respiratory (12) =============================================================================================
    "Common Cold": {
        symptoms: { runny_nose:3, sneezing:2, sore_throat:2, cough:1, fatigue:1 },
        advice: "Rest, drink fluids, and use OTC cold medicine.",
    },
    "Influenza (Flu)": {
        symptoms: { fever:3, body_aches:3, fatigue:2, cough:2, headache:2, chills:1 },
        advice: "Rest, stay hydrated, consider antivirals if early."
    },
    "COVID-19": {
        symptoms: { fever:3, cough:3, shortness_breath:3, fatigue:2, loss_appetite:1, body_aches:1 },
        advice: "Isolate and get tested. Seek help if breathing worsens.",
        isEmergency:true
    },
    "Bronchitis": {
        symptoms: { cough:3, mucus:3, fatigue:2, shortness_breath:1, chest_discomfort:1 },
        advice: "Use humidifier, stay hydrated, avoid irritants."
    },
    "Pneumonia": {
        symptoms: { fever:3, cough:3, shortness_breath:3, chest_pain:2, fatigue:2 },
        advice: "Seek medical care. Rest and stay hydrated.",
         isEmergency:true
    },
    "Sinusitis": {
        symptoms: { facial_pain:3, nasal_congestion:3, headache:2, cough:1, fever:1 },
        advice: "Use saline spray, steam inhalation, pain relievers."
    },
    "Tuberculosis": {
        symptoms: { cough:3, fever:2, night_sweats:2, weight_loss:2, fatigue:1 },
        advice: "Urgent medical care needed. Complete antibiotic course."
    },
    "Asthma": {
        symptoms: { shortness_breath:3, wheezing:3, chest_tightness:2, cough:1 },
        advice: "Use inhaler as prescribed. Avoid triggers."
    },
    "Allergic Rhinitis": {
        symptoms: { sneezing:3, runny_nose:3, itchy_eyes:2, nasal_congestion:1 },
        advice: "Antihistamines, nasal sprays, allergen avoidance."
    },
    "Strep Throat": {
        symptoms: { sore_throat:3, fever:2, swollen_tonsils:2, headache:1 },
        advice: "Antibiotics needed. Rest and warm fluids."
    },
    "Whooping Cough": {
        symptoms: { cough:3, vomiting:2, fatigue:1, fever:1 },
        advice: "Medical care needed. Stay hydrated."
    },
    "Croup": {
        symptoms: { cough:3, stridor:3, hoarseness:2, fever:1 },
        advice: "Humidified air. Seek care if breathing worsens."

    // Gastrointestinal (10) =============================================================================================
    },
    "Gastroenteritis": {
        symptoms: { nausea:3, vomiting:3, diarrhea:3, abdominal_pain:2, fever:1 },
        advice: "Hydrate with electrolytes. BRAT diet."
    },
    "Food Poisoning": {
        symptoms: { nausea:3, vomiting:3, diarrhea:2, abdominal_pain:2, fever:1 },
        advice: "Stay hydrated. Seek care if severe."
    },
    "GERD": {
        symptoms: { heartburn:3, regurgitation:2, chest_pain:1, nausea:1 },
        advice: "Avoid triggers. Antacids may help."
    },
    "Peptic Ulcer": {
        symptoms: { abdominal_pain:3, bloating:2, nausea:1, vomiting:1 },
        advice: "Avoid NSAIDs. Medical treatment needed."
    },
    "Irritable Bowel": {
        symptoms: { abdominal_pain:3, bloating:2, diarrhea:2, constipation:2 },
        advice: "Fiber diet. Stress management."
    },
    "Appendicitis": {
        symptoms: { abdominal_pain:3, nausea:2, fever:1, loss_appetite:1 },
        advice: "EMERGENCY - seek immediate care."
    },
    "Gallstones": {
        symptoms: { abdominal_pain:3, nausea:2, vomiting:1, fever:1 },
        advice: "Low-fat diet. Medical evaluation."
    },
    "Celiac Disease": {
        symptoms: { diarrhea:3, bloating:2, fatigue:1, weight_loss:1 },
        advice: "Strict gluten-free diet."
    },
    "Lactose Intolerance": {
        symptoms: { bloating:2, diarrhea:2, abdominal_pain:1, gas:1 },
        advice: "Avoid dairy. Lactase supplements."
    },
    "Diverticulitis": {
        symptoms: { abdominal_pain:3, fever:2, nausea:1, constipation:1 },
        advice: "Clear liquids. Medical care needed."

    // Neurological (8) =============================================================================================
    },
    "Migraine": {
        symptoms: { headache:3, nausea:2, light_sensitivity:2, aura:1 },
        advice: "Dark room. Pain meds at first sign."
    },
    "Tension Headache": {
        symptoms: { headache:2, neck_pain:1, light_sensitivity:1 },
        advice: "OTC pain relievers. Stress reduction."
    },
    "Cluster Headache": {
        symptoms: { headache:3, eye_redness:2, nasal_congestion:1 },
        advice: "Oxygen therapy. Medical management."
    },
    "Vertigo": {
        symptoms: { dizziness:3, nausea:2, vomiting:1, imbalance:1 },
        advice: "Epley maneuver. Avoid sudden movements."
    },
    "Concussion": {
        symptoms: { headache:3, dizziness:2, confusion:2, nausea:1 },
        advice: "Rest. Seek emergency care if worsening.",
         isEmergency:true
    },
    "Meningitis": {
        symptoms: { headache:3, fever:3, neck_stiffness:3, nausea:1 },
        advice: "EMERGENCY - seek immediate care.",
         isEmergency:true
    },
    "Stroke": {
        symptoms: { face_droop:3, arm_weakness:3, speech_difficulty:3 },
        advice: "EMERGENCY - call ambulance immediately.",
         isEmergency:true
    },
    "Epilepsy": {
        symptoms: { seizures:3, confusion:2, loss_consciousness:1 },
        advice: "Medical management. Safety precautions."

    // Infectious (10) =============================================================================================
    },
    "Mononucleosis": {
        symptoms: { fever:3, fatigue:2, sore_throat:2, swollen_nodes:1 },
        advice: "Rest. Avoid contact sports."
    },
    "Hepatitis A": {
        symptoms: { fatigue:3, jaundice:2, nausea:1, fever:1 },
        advice: "Rest. Avoid alcohol. Medical care."
    },
    "HIV/AIDS": {
        symptoms: { fever:2, fatigue:2, weight_loss:2, night_sweats:1 },
        advice: "Immediate medical evaluation."
    },
    "Malaria": {
        symptoms: { fever:3, chills:2, headache:2, nausea:1 },
        advice: "Urgent treatment. Prevent mosquito bites.",
         isEmergency:true
    },
    "Lyme Disease": {
        symptoms: { rash:3, fever:2, fatigue:1, joint_pain:1 },
        advice: "Antibiotics needed. Tick prevention."
    },
    "Dengue Fever": {
        symptoms: { fever:3, headache:2, eye_pain:2, rash:1 },
        advice: "Hydrate. Avoid NSAIDs. Medical care."
    },
    "Chickenpox": {
        symptoms: { rash:3, fever:2, itching:1, fatigue:1 },
        advice: "Calamine lotion. Avoid scratching."
    },
    "Measles": {
        symptoms: { rash:3, fever:3, cough:1, conjunctivitis:1 },
        advice: "Isolate. Seek medical care."
    },
    "UTI": {
        symptoms: { urinary_frequency:3, burning:3, pelvic_pain:1, fever:1 },
        advice: "Hydrate. Antibiotics needed."
    },
    "Yeast Infection": {
        symptoms: { itching:3, discharge:2, redness:1, burning:1 },
        advice: "Antifungal treatment. Cotton underwear."

    // Musculoskeletal (5) =============================================================================================
    },
    "Osteoarthritis": {
        symptoms: { joint_pain:3, stiffness:2, swelling:1 },
        advice: "Weight management. Low-impact exercise."
    },
    "Rheumatoid Arthritis": {
        symptoms: { joint_pain:3, morning_stiffness:3, fatigue:1 },
        advice: "Medical management. Joint protection."
    },
    "Gout": {
        symptoms: { joint_pain:3, swelling:2, redness:1 },
        advice: "Hydrate. Avoid purines. Medication."
    },
    "Fibromyalgia": {
        symptoms: { widespread_pain:3, fatigue:2, sleep_disturbance:1 },
        advice: "Gentle exercise. Stress reduction."
    },
    "Carpal Tunnel": {
        symptoms: { hand_numbness:3, hand_pain:2, weakness:1 },
        advice: "Wrist splints. Ergonomic adjustments."

    // Other Categories (15) =============================================================================================
    },
    "Anemia": {
        symptoms: { fatigue:3, weakness:2, pallor:1, shortness_breath:1 },
        advice: "Iron-rich foods. Medical evaluation."
    },
    "Diabetes": {
        symptoms: { thirst:3, frequent_urination:3, fatigue:2, blurred_vision:1 },
        advice: "Medical evaluation. Blood sugar monitoring."
    },
    "Hypothyroidism": {
        symptoms: { fatigue:3, weight_gain:2, cold_sensitivity:1, dry_skin:1 },
        advice: "Thyroid hormone replacement."
    },
    "Hypertension": {
        symptoms: { headache:1, dizziness:1, nosebleeds:1 },
        advice: "Regular monitoring. Low-salt diet."
    },
    "Pink Eye": {
        symptoms: { eye_redness:3, itching:2, discharge:1, tearing:1 },
        advice: "Warm compresses. Avoid rubbing."
    },
    "Shingles": {
        symptoms: { rash:3, pain:3, itching:1, fever:1 },
        advice: "Antivirals. Cool compresses."
    },
    "Psoriasis": {
        symptoms: { skin_lesions:3, itching:2, joint_pain:1 },
        advice: "Moisturize. Medical treatments."
    },
    "Eczema": {
        symptoms: { itching:3, rash:2, dry_skin:1 },
        advice: "Fragrance-free moisturizers."
    },
    "Heat Stroke": {
        symptoms: { fever:3, confusion:3, nausea:2, headache:1 },
        advice: "EMERGENCY - cool down immediately.",
         isEmergency:true
    },
    "Dehydration": {
        symptoms: { thirst:3, dry_mouth:2, fatigue:1, dizziness:1 },
        advice: "Oral rehydration. Seek care if severe."
    },
    "Kidney Stones": {
        symptoms: { flank_pain:3, nausea:2, urinary_frequency:1 },
        advice: "Hydrate. Pain management. Medical care."
    },
    "Endometriosis": {
        symptoms: { pelvic_pain:3, painful_periods:2, infertility:1 },
        advice: "Pain management. Hormonal treatments."
    },
    "PCOS": {
        symptoms: { irregular_periods:3, weight_gain:2, acne:1 },
        advice: "Weight management. Hormonal therapy."
    },
    "Prostatitis": {
        symptoms: { pelvic_pain:3, urinary_frequency:2, fever:1 },
        advice: "Antibiotics. Warm baths."
    },
    "Hemorrhoids": {
        symptoms: { rectal_bleeding:3, itching:2, pain:1 },
        advice: "Fiber. Sitz baths. OTC creams."
    }
};

// DOM elements
const startBtn = document.getElementById('start-btn');
const symptomSurvey = document.getElementById('symptom-survey');
const welcomeScreen = document.getElementById('welcome-screen');
const resultsScreen = document.getElementById('results-screen');
const resultsContainer = document.getElementById('results-container');
const restartBtn = document.getElementById('restart-btn');
const progressBar = document.getElementById('progress-bar');
const submitBtn = document.getElementById('submit-btn');
const steps = document.querySelectorAll('.survey-step');
const nextBtns = document.querySelectorAll('.next-btn');
const prevBtns = document.querySelectorAll('.prev-btn');
const container = document.getElementById('container');

let currentStep = 0;

// Initialize the app
function init() {
    // Event Listeners
    startBtn.addEventListener('click', startSurvey);
    restartBtn.addEventListener('click', restartSurvey);
    submitBtn.addEventListener('click', handleSubmit);

    nextBtns.forEach(btn => {
        btn.addEventListener('click', nextStep);
    });

    prevBtns.forEach(btn => {
        btn.addEventListener('click', prevStep);
    });
}

// Start the survey
function startSurvey() {
    container.style.backgroundColor = "white";
    container.style.padding = "30px";
    welcomeScreen.classList.remove('active');
    symptomSurvey.classList.add('active');
    steps[0].classList.add('active');
    updateProgressBar();
}

// Restart the survey
function restartSurvey() {
    container.style.backgroundColor = "transparent";
    container.style.padding = "0";
    
    // Reset form
    document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    document.querySelectorAll('select').forEach(select => {
        select.selectedIndex = 0;
    });
    
    // Reset UI
    resultsScreen.classList.remove('active');
    welcomeScreen.classList.add('active');
    currentStep = 0;
    
    // Reset steps
    steps.forEach(step => step.classList.remove('active'));
    steps[0].classList.add('active');
    updateProgressBar();
}

// Navigation functions
function nextStep() {
    steps[currentStep].classList.remove('active');
    currentStep++;
    steps[currentStep].classList.add('active');
    updateProgressBar();
}

function prevStep() {
    steps[currentStep].classList.remove('active');
    currentStep--;
    steps[currentStep].classList.add('active');
    updateProgressBar();
}

function updateProgressBar() {
    const progress = ((currentStep + 1) / steps.length) * 100;
    progressBar.style.width = `${progress}%`;
}

// Handle form submission
function handleSubmit() {
    // Collect selected symptoms
    const selectedSymptoms = {};
    document.querySelectorAll('input[type="checkbox"]:checked').forEach(checkbox => {
        const symptom = checkbox.getAttribute('data-condition');
        const weight = parseInt(checkbox.getAttribute('data-weight'));
        selectedSymptoms[symptom] = weight;
    });
    
    // Validate at least one symptom is selected
    if (Object.keys(selectedSymptoms).length === 0) {
        alert("Please select at least one symptom");
        return;
    }
    
    // Collect additional info
    const duration = document.getElementById('symptom-duration').value;
    const traveled = document.getElementById('travel-history').value;
    const medicalHistory = document.getElementById('medical-history').value;
    
    // Calculate matches
    const results = calculateMatches(selectedSymptoms, duration, traveled, medicalHistory);
    
    // Display results
    displayResults(results);
    
    // Show results screen
    symptomSurvey.classList.remove('active');
    resultsScreen.classList.add('active');
}

// Calculate matches
function calculateMatches(selectedSymptoms, duration, traveled, medicalHistory) {
    const results = [];
    
    for (const [disease, data] of Object.entries(diseases)) {
        let score = 0;
        let maxPossibleScore = 0;
        
        // Calculate score based on symptom matches
        for (const [symptom, weight] of Object.entries(data.symptoms)) {
            maxPossibleScore += weight;
            if (selectedSymptoms[symptom]) {
                score += weight;
            }
        }
        
        // Adjust score based on additional factors
        if (disease === "COVID-19" && (traveled === "1" || traveled === "2")) {
            score += 2; // Bonus points for travel history
        }
        
        if (disease === "Influenza (Flu)" && duration === "2") {
            score += 1; // Flu is more likely after 1-3 days
        }
        
        // Special conditions for certain diseases
        if ((disease === "Diabetes" || disease === "Heart Disease") && medicalHistory !== "0") {
            score += 1;
        }
        
        // Calculate match percentage (cap at 95% to allow for uncertainty)
        const matchPercentage = Math.min(95, Math.round((score / maxPossibleScore) * 100));
        
        if (matchPercentage > 30) { // Only show conditions with >30% match
            results.push({
                name: disease,
                percentage: matchPercentage,
                advice: data.advice,
                isEmergency: data.isEmergency || false
            });
        }
    }
    
    // Sort by highest match first
    return results.sort((a, b) => b.percentage - a.percentage);
}

// Display results
function displayResults(results) {
    resultsContainer.innerHTML = '';
    const emergencyAlert = document.getElementById('emergency-alert');
    emergencyAlert.style.display = 'none';
    
    if (results.length === 0) {
        resultsContainer.innerHTML = '<p>No clear matches found based on your symptoms. Consider consulting a healthcare provider if symptoms persist.</p>';
        return;
    }
    
    
    
    // Show top 4 results
    const topResults = results.slice(0, 4);
    
    topResults.forEach(result => {
        // Check for emergency conditions
        const emergencies = topResults.filter(result => result.isEmergency);
        console.log(result);
        if (emergencies.length > 0) {
            console.log("here");
            emergencyAlert.innerHTML = `
                <p>⚠️ EMERGENCY WARNING: ${emergencies[0].name} detected. 
                ${emergencies[0].advice}</p>
            `;
            emergencyAlert.style.display = 'block';
        }
        const card = document.createElement('div');
        card.className = 'condition-card';
        if (result.isEmergency) {
            card.style.borderLeft = '6px solid #dc3545';
        }
        
        card.innerHTML = `
            <div class="condition-name">${result.name}</div>
            <div class="condition-probability">Match: ${result.percentage}%</div>
            <div class="condition-advice">${result.advice}</div>
        `;
        
        resultsContainer.appendChild(card);
    });
    
    // Add disclaimer
    const disclaimer = document.createElement('p');
    disclaimer.className = 'disclaimer';
    disclaimer.innerHTML = 'Note: This tool is for informational purposes only and is not a substitute for professional medical advice.';
    resultsContainer.appendChild(disclaimer);
}

// Initialize the application
document.addEventListener('DOMContentLoaded', init);