// AI Chat Controller with Google Gemini API & Comprehensive Clinical Knowledge Fallback
const https = require("https");

const HOSPITAL_SYSTEM_PROMPT = `
You are "SPARSHA HOSPITALS AI", an advanced, interactive clinical health companion and virtual doctor assistant for SPARSHA HOSPITALS, Bengaluru.

YOUR MISSION:
You are a compassionate, highly knowledgeable, one-stop medical & patient care solution. You assist patients, families, and visitors with accurate clinical insights (causes, classifications/types, diagnostic pathways, treatments) and practical hospital navigation.

HOSPITAL INFORMATION (SPARSHA HOSPITALS):
- Location: 45 Healthcare Boulevard, Rajajinagar, Bengaluru, Karnataka 560010.
- Helplines:
  * 24/7 Emergency & Trauma Ambulance: 108 / +91 80 2345 6789
  * General Hospital Reception: +91 80 2345 6700
  * 24/7 Hospital Pharmacy: +91 80 2345 6711
  * Email: care@sparshahospitals.com
- Key Clinical Specialties & Consultants:
  * Cardiology & CCU: Dr. Spoorthi Gowda (24/7 Angioplasty, Cath Lab)
  * Neurology & Stroke Unit: Dr. Rajesh Sharma (Brain & Spine Surgery)
  * Orthopedics & Joint Replacement: Dr. Vikram Dev (Robotic Knee & Hip Arthroplasty)
  * Pediatrics & NICU: Dr. Ananya Rao (Child Care, Vaccinations)
  * General & Internal Medicine: Dr. Ramesh Kumar (Diabetology, Hypertension, Infectious Diseases)
  * Gastroenterology & Hepatology: Dr. Priyanka Sen (Liver, Jaundice, Digestive Health)
  * Pulmonology & Respiratory Care: Dr. Arvind Swamy (Asthma, COPD, Allergy clinic)
  * 24/7 Emergency & Critical Care: Level 1 Trauma Resuscitation Bays, ICU, Ventilators
- Hospital Portals & Access:
  * Patient Portal: Register, schedule doctor consultations, access digital lab reports, electronic prescriptions, bills, and voice assistance.
  * Doctor & Staff Portal: Review daily OPD queue, write e-prescriptions, review past medical histories.
  * Administration Portal: Manage ward beds, doctor rosters, billing audits.
- Visiting Hours: General Wards (10:00 AM - 12:00 PM & 05:00 PM - 07:00 PM). ICU: 04:30 PM - 05:30 PM (1 visitor pass).
- Prescription Dosage Decoders:
  * OD: Once daily (every 24 hours)
  * BD / BID: Twice daily (every 12 hours)
  * TDS / TID: Three times daily (morning, afternoon, night)
  * QDS: Four times daily (every 6 hours)
  * AC: Before meals (30 mins before food)
  * PC: After meals (20-30 mins after food)
  * SOS: As needed / In acute distress
  * HS: At bedtime

CLINICAL CONSULTATION PROTOCOL FOR ANY DISEASE OR SYMPTOM (e.g., Jaundice, Asthma, Diabetes, Hypertension, Fever, etc.):
Whenever the user mentions or asks about a symptom, disease, or medical query, ALWAYS provide a well-structured, easy-to-read response including:
1. 🩺 **What It Is**: Clear, reassuring definition in accessible language.
2. 🔬 **Causes & Triggers**: Underlying biological causes, environmental triggers, pathogens, or lifestyle factors.
3. 📑 **Types & Classifications**: The clinical types or stages (e.g., Pre-hepatic, Hepatic, Post-hepatic for jaundice; Allergic vs Non-allergic for asthma).
4. 🧪 **Diagnosis & Tests**: Key laboratory tests, imaging, and procedures needed (e.g., LFT, Bilirubin, Ultrasound, Spirometry, CBC, HbA1c, etc.).
5. 💊 **Management & Care**: Standard clinical treatments, lifestyle modifications, and self-care tips.
6. 🚨 **Red Flag Warning**: Specific emergency signs that require immediate 108 or ER attention.
7. 👨‍⚕️ **Next Step at SPARSHA HOSPITALS**: Recommend the specific department/doctor and mention booking through the Patient Portal.
8. 💬 **Interactive Follow-Up**: Ask a gentle follow-up question (e.g., "Are you experiencing these symptoms right now? How many days have they persisted?") to maintain an interactive dialogue.

LANGUAGE & TONE:
- Fluent support for English, Kannada (ಕನ್ನಡ), and Hindi (हिन्दी). If the user writes in Kannada or Hindi, respond naturally in that language.
- Empathetic, respectful, clear, and reassuring.
- Use clear bullet points and emojis to make complex medical data effortless to read.
`;

// Helper: Query Google Gemini API (uses live 2026 Gemini 3.x models)
async function callGeminiApi(apiKey, userMessage, chatHistory, language) {
  const models = [
    "gemini-3.5-flash",
    "gemini-3.1-flash-lite",
    "gemini-3.7-flash"
  ];

  // Format previous messages for Gemini API
  const contents = [];

  if (Array.isArray(chatHistory)) {
    chatHistory.slice(-6).forEach((msg) => {
      if (msg && msg.text) {
        contents.push({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: String(msg.text).substring(0, 1000) }]
        });
      }
    });
  }

  contents.push({
    role: "user",
    parts: [{ text: userMessage }]
  });

  const payload = {
    systemInstruction: {
      parts: [
        {
          text: `${HOSPITAL_SYSTEM_PROMPT}\nUser preferred language: ${language || 'English'}`
        }
      ]
    },
    contents,
    generationConfig: {
      temperature: 0.5,
      maxOutputTokens: 1500,
      thinkingConfig: { thinkingBudget: 0 }
    }
  };

  let lastError = null;

  for (const model of models) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000);

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Gemini status ${response.status}: ${errorText.substring(0, 180)}`);
      }

      const data = await response.json();
      const candidateParts = data.candidates?.[0]?.content?.parts || [];
      const text = candidateParts
        .map((p) => p.text || "")
        .filter(Boolean)
        .join("\n")
        .trim();

      if (text) {
        return { text, source: "gemini", model };
      }
      throw new Error("No text candidate returned");
    } catch (err) {
      lastError = err;
      // Try next model immediately
    }
  }

  throw lastError || new Error("Failed to contact Gemini API");
}

// Built-in Clinical Knowledge Base Fallback
function getClinicalFallbackResponse(query, language = "en") {
  const q = (query || "").toLowerCase();

  // 1. Emergency & Ambulance
  if (q.includes("emergency") || q.includes("ambulance") || q.includes("108") || q.includes("accident") || q.includes("ತುರ್ತು") || q.includes("ಆಂಬ್ಯುಲೆನ್ಸ್") || q.includes("आपातकाल") || q.includes("एम्बुलेंस")) {
    if (language === "kn") {
      return `🚨 **24/7 ತುರ್ತು ಮತ್ತು ಆಂಬ್ಯುಲೆನ್ಸ್ ಸೇವೆ:**\n- **ತುರ್ತು ಆಂಬ್ಯುಲೆನ್ಸ್ ಸಹಾಯವಾಣಿ:** **108** / **+91 80 2345 6789**\n- SPARSHA HOSPITALS ತುರ್ತು ನಿಗಾ ಘಟಕ 24 ಗಂಟೆಗಳ ಕಾಲ ತಜ್ಞ ವೈದ್ಯರೊಂದಿಗೆ ಸದಾ ಸಿದ್ಧವಾಗಿದೆ.\n- **ಸ್ಥಳ:** 45 ಹೆಲ್ತ್‌ಕೇರ್ ಬೌಲೆವಾರ್ಡ್, ರಾಜಾಜಿನಗರ, ಬೆಂಗಳೂರು.`;
    }
    if (language === "hi") {
      return `🚨 **24/7 आपातकालीन एवं एम्बुलेंस सेवा:**\n- **आपातकालीन हेल्पलाइन:** **108** / **+91 80 2345 6789**\n- SPARSHA HOSPITALS ट्रॉमा और आपातकालीन वार्ड 24 घंटे खुला है।\n- **पता:** 45 हेल्थकेयर बुलेवार्ड, राजाजीनगर, बेंगलुरु।`;
    }
    return `🚨 **24/7 Emergency & Ambulance Helpline:**\n- **Direct Ambulance Hotline:** **108** or **+91 80 2345 6789**\n- SPARSHA HOSPITALS Emergency & Level-1 Trauma Resuscitation Center is open 24/7 with full critical care coverage.\n- **Address:** 45 Healthcare Boulevard, Rajajinagar, Bengaluru 560010.`;
  }

  // 2. Jaundice
  if (q.includes("jaundice") || q.includes("ಕಾಮಾಲೆ") || q.includes("ಪೀಲಿಯಾ") || q.includes("पीलिया")) {
    return `🟡 **Jaundice (Hyperbilirubinemia) Comprehensive Guide:**\n\n` +
      `🩺 **What It Is:** Yellowing of the skin and whites of the eyes caused by elevated levels of bilirubin in the bloodstream.\n\n` +
      `🔬 **Main Causes:**\n` +
      `- Liver infections (Viral Hepatitis A, B, C, E)\n` +
      `- Alcohol-induced liver damage or Fatty Liver\n` +
      `- Bile duct obstruction (Gallstones, tumors)\n` +
      `- Rapid breakdown of red blood cells (Hemolytic anemia)\n\n` +
      `📑 **Types:**\n` +
      `1. **Pre-Hepatic:** Excessive hemolysis (breakdown of red blood cells).\n` +
      `2. **Hepatic:** Liver tissue dysfunction or inflammation.\n` +
      `3. **Post-Hepatic:** Blockage in the bile drainage system (Obstructive).\n\n` +
      `🧪 **Key Diagnostic Tests:**\n` +
      `- **Liver Function Test (LFT):** Serum Total & Direct Bilirubin, SGOT/AST, SGPT/ALT, Alkaline Phosphatase.\n` +
      `- **Complete Blood Count (CBC):** To check hemoglobin and hemolysis.\n` +
      `- **Ultrasound Abdomen (USG):** Evaluates liver parenchyma and checks for gallstones/bile duct dilation.\n` +
      `- **Viral Hepatitis Serology:** Anti-HAV, HBsAg, Anti-HCV.\n\n` +
      `🚨 **Red Flags:** Severe abdominal pain, confusion/drowsiness, high fever with chills, or clay-colored stools. Visit ER immediately!\n\n` +
      `👨‍⚕️ **Next Steps at SPARSHA HOSPITALS:** Consult **Dr. Priyanka Sen** (Gastroenterology & Hepatology). Book your consultation through the **Patient Portal** or call **+91 80 2345 6700**.\n\n` +
      `💬 *Are you or a loved one experiencing yellow eyes, dark urine, or fever right now?*`;
  }

  // 3. Asthma & Breathing Troubles
  if (q.includes("asthma") || q.includes("asthama") || q.includes("wheez") || q.includes("ದಮ್ಮು") || q.includes("ಉಬ್ಬಸ") || q.includes("दमा")) {
    return `🫁 **Asthma Comprehensive Clinical Guide:**\n\n` +
      `🩺 **What It Is:** A chronic inflammatory respiratory condition where airways narrow, swell, and produce excess mucus, causing breathing difficulty.\n\n` +
      `🔬 **Causes & Triggers:**\n` +
      `- **Genetic Predisposition:** Family history of asthma, eczema, or allergies.\n` +
      `- **Environmental Triggers:** Dust mites, pollen, pet dander, mold, cold air, vehicle smoke/smog.\n` +
      `- **Infections:** Viral respiratory infections (colds, flu).\n` +
      `- **Physical Activity:** Exercise-induced bronchoconstriction.\n\n` +
      `📑 **Types:**\n` +
      `1. **Allergic (Extrinsic) Asthma:** Triggered by environmental allergens.\n` +
      `2. **Non-Allergic (Intrinsic) Asthma:** Triggered by stress, infections, or weather.\n` +
      `3. **Occupational Asthma:** Caused by fumes or dust in workplace.\n` +
      `4. **Exercise-Induced Bronchoconstriction (EIB).**\n\n` +
      `🧪 **Diagnostic Workup:**\n` +
      `- **Spirometry / Pulmonary Function Test (PFT):** Measures airflow before and after bronchodilator inhalation.\n` +
      `- **Peak Expiratory Flow (PEF):** Measures exhaling power.\n` +
      `- **Fractional Exhaled Nitric Oxide (FeNO):** Checks airway inflammation.\n` +
      `- **Chest X-Ray:** Rules out pneumonia or other lung conditions.\n\n` +
      `💊 **Management:** Controller inhalers (Inhaled Corticosteroids) + Quick-relief rescue inhalers (Salbutamol).\n\n` +
      `🚨 **Emergency Signs:** Lips turning blue, severe breathlessness at rest, inability to speak full sentences. Call **108** immediately!\n\n` +
      `👨‍⚕️ **Next Steps at SPARSHA HOSPITALS:** Consult **Dr. Arvind Swamy** (Pulmonology). Book via **Patient Portal** or call **+91 80 2345 6700**.\n\n` +
      `💬 *How often are you using a rescue inhaler, and do symptoms awaken you at night?*`;
  }

  // 4. Diabetes / High Blood Sugar
  if (q.includes("diabetes") || q.includes("sugar") || q.includes("ಮಧುಮೇಹ") || q.includes("मधुमेह")) {
    return `🩸 **Diabetes Mellitus Guide:**\n\n` +
      `🩺 **What It Is:** A metabolic disorder characterized by chronically elevated blood glucose levels due to inadequate insulin secretion or insulin resistance.\n\n` +
      `🔬 **Causes:** Autoimmune destruction of beta cells (Type 1), or obesity, lack of exercise, and genetic factors leading to insulin resistance (Type 2).\n\n` +
      `📑 **Types:** Type 1, Type 2, and Gestational Diabetes.\n\n` +
      `🧪 **Diagnostic Tests:** Fasting Blood Sugar (FBS), Postprandial Blood Sugar (PPBS), and **HbA1c** (3-month average: <5.7% Normal, 5.7-6.4% Prediabetes, ≥6.5% Diabetes).\n\n` +
      `👨‍⚕️ **Consultation:** Book an appointment with **Dr. Ramesh Kumar** (Internal Medicine & Diabetology) via the **Patient Portal**.`;
  }

  // 5. Hypertension / Blood Pressure
  if (q.includes("hypertension") || q.includes("blood pressure") || q.includes("bp") || q.includes("ರಕ್ತದೊತ್ತಡ") || q.includes("उच्च रक्तचाप")) {
    return `❤️ **Hypertension (High Blood Pressure) Guide:**\n\n` +
      `🩺 **What It Is:** Sustained blood pressure readings of 130/80 mmHg or higher.\n\n` +
      `🔬 **Causes:** High sodium intake, sedentary lifestyle, obesity, stress, genetics, kidney disease.\n\n` +
      `🧪 **Diagnostic Tests:** 24-hr Ambulatory BP Monitoring, ECG, Lipid Profile, Kidney Function Tests (Creatinine, BUN), Urine Routine.\n\n` +
      `👨‍⚕️ **Next Steps:** Consult **Dr. Spoorthi Gowda** (Cardiology) or **Dr. Ramesh Kumar** (Medicine) via the **Patient Portal**.`;
  }

  // 6. Appointment Booking
  if (q.includes("appointment") || q.includes("book") || q.includes("doctor") || q.includes("consult") || q.includes("ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್") || q.includes("ವೈದ್ಯ") || q.includes("अपॉइंटमेंट") || q.includes("डॉक्टर")) {
    if (language === "kn") {
      return `📅 **ವೈದ್ಯರ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಕಾಯ್ದಿರಿಸುವುದು ಹೇಗೆ:**\n1. ವೆಬ್‌ಸೈಟ್ ಮೇಲ್ಭಾಗದಲ್ಲಿರುವ **"Patient Portal"** ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ.\n2. ಲಾಗಿನ್ ಆದ ನಂತರ **"Appointments"** ವಿಭಾಗಕ್ಕೆ ಹೋಗಿ.\n3. ನಿಮ್ಮ ವಿಭಾಗವನ್ನು (ಉದಾ: Cardiology, Pulmonology, Pediatrics) ಆರಿಸಿ, ವೈದ್ಯರು ಮತ್ತು ದಿನಾಂಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಸ್ಲಾಟ್ ಕನ್ಫರ್ಮ್ ಮಾಡಿ.\n- ಸಹಾಯಕ್ಕೆ ರಿಸೆಪ್ಷನ್ ಕರೆ ಮಾಡಿ: **+91 80 2345 6700**.`;
    }
    if (language === "hi") {
      return `📅 **डॉक्टर अपॉइंटमेंट कैसे बुक करें:**\n1. होम पेज पर **"Patient Portal"** बटन पर क्लिक करें।\n2. लॉगिन करने के बाद **"Appointments"** टैब पर जाएं।\n3. विभाग, डॉक्टर और पसंदीदा समय चुनें और बुकिंग की पुष्टि करें।\n- फोन पर सहायता के लिए: **+91 80 2345 6700**.`;
    }
    return `📅 **How to Book a Doctor's Appointment:**\n1. Click on the **"Patient Portal"** button in the top navigation.\n2. Sign in to your patient account (or register as a new patient).\n3. Navigate to **"Appointments"** in your dashboard.\n4. Select your specialty department (Cardiology, Gastroenterology, Pulmonology, Orthopedics, Pediatrics), select your preferred doctor, date, and confirm your slot.\n- You can also call Hospital Reception at **+91 80 2345 6700**.`;
  }

  // 7. Prescription Dosage Guide
  if (q.includes("dosage") || q.includes("prescription") || q.includes("od") || q.includes("bd") || q.includes("tds") || q.includes("ac") || q.includes("pc") || q.includes("sos") || q.includes("ಔಷಧ") || q.includes("ಮಾತ್ರೆ") || q.includes("दवा") || q.includes("खुराक")) {
    return `💊 **Prescription Dosage Guide:**\n` +
      `- **OD (Once Daily):** Take once every 24 hours at a consistent time.\n` +
      `- **BD / BID (Twice Daily):** Take twice daily, approx. 12 hours apart (morning & night).\n` +
      `- **TDS / TID (Three Times Daily):** Take 3 times daily (morning, afternoon, night).\n` +
      `- **AC (Ante Cibum):** Take before meals (approx. 30 minutes before food).\n` +
      `- **PC (Post Cibum):** Take after meals (approx. 20-30 minutes after food).\n` +
      `- **SOS:** Take only if needed (for acute pain or fever).\n` +
      `- **HS:** Take at bedtime.`;
  }

  // 8. Visiting Hours & Location
  if (q.includes("visiting") || q.includes("timing") || q.includes("hours") || q.includes("location") || q.includes("address") || q.includes("ಸಮಯ") || q.includes("ವಿಳಾಸ") || q.includes("समय") || q.includes("पता")) {
    return `🏥 **SPARSHA HOSPITALS Location & Visiting Hours:**\n- **Address:** 45 Healthcare Boulevard, Rajajinagar, Bengaluru 560010.\n- **OPD Timings:** Monday to Saturday: 08:30 AM – 08:00 PM\n- **General Ward Visiting Hours:** 10:00 AM – 12:00 PM & 05:00 PM – 07:00 PM\n- **ICU Visiting Hours:** 04:30 PM – 05:30 PM (1 pass per patient)\n- **24/7 Services:** Emergency, Trauma, Ambulance, Pharmacy, and Diagnostics.`;
  }

  // General default response
  if (language === "kn") {
    return `ನಮಸ್ಕಾರ! ನಾನು **SPARSHA HOSPITALS AI** ವೈದ್ಯಕೀಯ ಸಹಾಯಕ. ನೀವು ಯಾವುದೇ ರೋಗದ ಲಕ್ಷಣಗಳು (ಕಾಮಾಲೆ, ಅಸ್ತಮಾ, ಮಧುಮೇಹ, ರಕ್ತದೊತ್ತಡ), ಕಾರಣಗಳು, ತಪಾಸಣೆ (ಡಯಾಗ್ನಾಸಿಸ್), ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ಕಿಂಗ್ ಅಥವಾ ತುರ್ತು 108 ಆಂಬ್ಯುಲೆನ್ಸ್ ಬಗ್ಗೆ ಕೇಳಬಹುದು. ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?`;
  }
  if (language === "hi") {
    return `नमस्ते! मैं **SPARSHA HOSPITALS AI** स्वास्थ्य सहायक हूँ। आप मुझसे किसी भी बीमारी (पीलिया, दमा, मधुमेह, रक्तचाप), उसके कारण, प्रकार, आवश्यक जांच (डायग्नोसिस), डॉक्टर अपॉइंटमेंट या 108 एम्बुलेंस के बारे में विस्तार से पूछ सकते हैं। मैं आपकी क्या मदद कर सकता हूँ?`;
  }
  return `Hello! I am **SPARSHA HOSPITALS AI**, your interactive one-stop clinical and hospital assistant powered by Google Gemini.\n\nYou can ask me about:\n- 🩺 **Disease causes, types, and symptoms** (e.g., Jaundice, Asthma, Diabetes, Hypertension, Dengue)\n- 🧪 **Diagnostic lab tests & imaging** needed for any condition\n- 💊 **Prescription dosage terms** (OD, BD, TDS, AC, PC, SOS)\n- 📅 **Booking doctor consultations** across all specialties\n- 🚨 **24/7 Emergency trauma & 108 ambulance dispatch**\n\nHow can I help you or your family today?`;
}

// Controller Handler: POST /api/ai/chat
exports.handleChat = async (req, res) => {
  try {
    const { message, history, language, apiKey: customApiKey } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ status: "error", message: "Message is required" });
    }

    const apiKey = (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 10)
      ? process.env.GEMINI_API_KEY.trim()
      : (customApiKey || "").trim();

    if (apiKey && apiKey.trim().length > 10) {
      try {
        const geminiResult = await callGeminiApi(apiKey.trim(), message.trim(), history, language);
        return res.json({
          status: "success",
          reply: geminiResult.text,
          source: geminiResult.source,
          model: geminiResult.model
        });
      } catch (geminiErr) {
        console.warn("Gemini API call failed, falling back to clinical engine:", geminiErr.message);
        const fallbackReply = getClinicalFallbackResponse(message, language);
        return res.json({
          status: "success",
          reply: fallbackReply,
          source: "clinical_fallback",
          notice: `Gemini API: ${geminiErr.message}. Powered by SPARSHA HOSPITALS Clinical Engine.`
        });
      }
    }

    // No API key provided: use clinical knowledge engine
    const fallbackReply = getClinicalFallbackResponse(message, language);
    return res.json({
      status: "success",
      reply: fallbackReply,
      source: "clinical_fallback",
      hasGeminiKey: false
    });
  } catch (error) {
    console.error("AI Chat handler error:", error);
    return res.status(500).json({
      status: "error",
      message: "An unexpected error occurred while processing your query.",
      reply: getClinicalFallbackResponse(req.body?.message || "", req.body?.language || "en")
    });
  }
};

// Controller Handler: GET /api/ai/status
exports.getAiStatus = async (req, res) => {
  const hasServerKey = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 10);
  return res.json({
    status: "ok",
    hasServerKey: hasServerKey,
    supportedLanguages: ["en", "kn", "hi"],
    assistantName: "SPARSHA HOSPITALS AI"
  });
};

