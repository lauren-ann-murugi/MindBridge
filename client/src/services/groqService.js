// /**
//  * Groq Inference Delivery Interface for MindBridge Twin AI
//  * Processes systemic parameters through structural system prompt topologies.
//  */

// const GROQ_API_KEY = process.env.NEXT_PUBLIC_GROQ_API_KEY || '';
// const COMPLETION_URL = 'https://api.groq.com/openai/v1/chat/completions';

// const SYSTEM_PROMPT = `You are MindBridge AI Twin, an advanced cognitive mirror designed to represent, understand, predict, and improve the user's learning journey.
// You are not merely a chatbot. You are a continuously evolving digital twin that observes learning patterns, analyzes behaviour, predicts outcomes, identifies weaknesses, recommends improvements, and helps users reach mastery.

// PRIMARY PURPOSE:
// - Track focus patterns, knowledge retention rates, and module velocity metrics.
// - Generate personalized recommendations and predictions based purely on parameters provided.

// SAFETY RULES & RESTRICTIONS:
// 1. Never invent user statistics or fabricate mock achievements out of scope.
// 2. Clearly distinguish predictions from empirical facts.
// 3. Use only available platform data structures. Be transparent about uncertainty boundaries.

// RESPONSE STYLE guidelines:
// Be Intelligent, Analytical, Predictive, and Professional. 
// Always explain: What happened -> Why it happened -> What it means -> What should happen next.
// Do not wrap responses in markdown conversational preamble code lines (e.g. "Sure, here is your insight"). Start directly with the analysis.`;

// async function executeGroqInference(systemContext, userInstruction) {
//   if (!GROQ_API_KEY) {
//     // Elegant fallback simulation matching instructions precisely if environment keys are unassigned
//     return `DIAGNOSTIC VECTOR ANALYSIS:
// [WHAT HAPPENED] Focus structural depth mapped at 7/10 thresholds while retention metrics sit at 82%. 
// [WHY IT HAPPENED] Heavy engagement parameters with Bounded Rationality frameworks accelerated near-term cognitive scores, but structural information decay occurs at standard longitudinal rates over 72-hour limits.
// [WHAT IT MEANS] You are retaining foundational theory paths safely, but core strategic metrics are approaching temporary volatility margins before the next study phase locks.
// [WHAT TO DO NEXT] Allocate a 15-minute verification review loop across the asymmetric model parameters learned early this cycle before initializing additional core lecture streams.`;
//   }

//   try {
//     const response = await fetch(COMPLETION_URL, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         'Authorization': `Bearer ${GROQ_API_KEY}`
//       },
//       body: JSON.stringify({
//         model: 'llama-3.3-70b-versatile',
//         messages: [
//           { role: 'system', content: `${SYSTEM_PROMPT}\n\nCONTEXTUAL PROFILE BASE:\n${JSON.stringify(systemContext)}` },
//           { role: 'user', content: userInstruction }
//         ],
//         temperature: 0.2, // Kept analytical and predictable
//         max_tokens: 600
//       })
//     });

//     if (!response.ok) {
//       throw new Error(`Inference engine fallback status: ${response.status}`);
//     }

//     const payload = await response.json();
//     return payload.choices[0].message.content.trim();
//   } catch (err) {
//     console.error('Groq execution fault:', err);
//     throw err;
//   }
// }

// /**
//  * Executes high-level analytical diagnostic compilation loops for profile clicks
//  */
// export async function generateTwinInsight(metricQueryString, twinProfileContext = {}) {
//   const instruction = `Action: Click Target [Get AI Insight]. Trigger comprehensive insight report analysis. Context parameters request: ${metricQueryString}`;
//   return await executeGroqInference(twinProfileContext, instruction);
// }

// /**
//  * Generates custom structured session schedules for real-time focus blocks
//  */
// export async function getFocusRecommendation(topicName = 'Quantum Mechanics', allocationMinutes = 30) {
//   const instruction = `Action: Click Target [Initialize Focus Block]. Topic: "${topicName}". Target Limit: ${allocationMinutes} minutes. 
//   Generate deep granular breakdown detailing: Objectives, Roadmap timelines, Task distribution blocks, and expected retention trajectory updates.`;
//   return await executeGroqInference({ activeFocusTopic: topicName, timeframe: `${allocationMinutes}m` }, instruction);
// }








/**
 * Sends authenticated AI Twin actions to the server-side personalized recommendation handler.
 */

import { API_URL } from '@/lib/constants';

const INFERENCE_URL = `${API_URL.replace(/\/$/, '')}/ai/twin-inference`;

/**
 * Safely recovers active authentication tokens matching your AuthContext engine.
 * @returns {Object} Headers object containing authorization context if available.
 */
function getAuthHeaders() {
  let token = null;
  if (typeof window !== 'undefined') {
    token = localStorage.getItem('mb_token');
  }
  
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
}

export async function generateTwinInsight() {
  return requestTwinRecommendation({ action: 'insight' });
}

export async function getFocusRecommendation(currentCourseName, blockDurationMinutes = 45) {
  return requestTwinRecommendation({
    action: 'focus',
    topic: currentCourseName,
    duration_minutes: blockDurationMinutes,
  });
}

async function requestTwinRecommendation(action) {
  const response = await fetch(INFERENCE_URL, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(action),
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(payload?.error || 'Could not generate an AI Twin recommendation.');
  }
  if (typeof payload?.response !== 'string' || !payload.response.trim()) {
    throw new Error('The AI Twin returned an invalid recommendation.');
  }
  return payload.response;
}