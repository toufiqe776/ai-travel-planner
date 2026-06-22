import { Router } from 'express';
import Trip from '../models/Trip.js';
import { GoogleGenerativeAI } from '@google/generative-ai';

const router = Router();

// ─── TEMPORARY HARDCODED KEY FOR TESTING ───
const ai = new GoogleGenerativeAI("AQ.Ab8RN6KhRjeQg2TopiAaxQRMAmapGfmNfBSrS9OwGh-LxkSvXQ");

// ─── POST: GENERATE ITINERARY (NO AUTH FOR TESTING) ───
router.post('/', async (req, res) => {
  const { destination, durationDays, budgetType, interests } = req.body;

  // Validation: Agar req.body khali aa rahi hai toh error return karein
  if (!destination || !durationDays) {
    return res.status(400).json({ error: 'Bad Request', details: 'Destination and durationDays are required.' });
  }

  const systemPrompt = `You are a travel expert API. Output ONLY a valid JSON object matching this schema exactly. Do not include markdown formatting, backticks, or text outside the JSON object.
  Schema:
  {
    "itinerary": [{ "day": 1, "activities": ["String"] }],
    "budgetEstimation": { "flights": 0, "accommodation": 0, "food": 0, "activities": 0, "total": 0 },
    "packingList": ["String"]
  }`;

  const userPrompt = `Plan a trip to ${destination} for ${durationDays} days. Budget tier: ${budgetType}. Interests: ${interests?.length ? interests.join(', ') : 'General Sightseeing'}.`;

  try {
    // Gemini 1.5 Flash Model ko target karein
    const model = ai.getGenerativeModel({ 
      model: 'gemini-1.5-flash',
      // Force Gemini to only output valid JSON strings
      generationConfig: { responseMimeType: "application/json" }
    });

    const response = await model.generateContent([systemPrompt, userPrompt]);
    const rawText = response.response.text();
    
    console.log("🤖 Raw Gemini Output Received:\n", rawText); // Node console me output track karne k liye

    // Comprehensive cleanup logic (Markdown wrappers & hidden whitespaces removal)
    const cleanJson = rawText.replace(/```json|```/gi, '').trim();
    const aiData = JSON.parse(cleanJson);

    // Mongoose Model me data map karein (Testing ke liye static userId)
    const newTrip = new Trip({
      userId: "65af8f9c1234567890abcdef", 
      destination,
      durationDays,
      budgetType,
      interests,
      ...aiData // Spreads itinerary, budgetEstimation, and packingList automatically
    });

    const savedTrip = await newTrip.save();
    console.log("💾 Trip Successfully Saved to MongoDB:", savedTrip._id);
    res.status(201).json(savedTrip);

  } catch (err) {
    console.error("❌ Backend Error Processing Request:", err.message);
    res.status(400).json({ 
      error: 'AI generation or parsing failed', 
      details: err.message 
    });
  }
});

// ─── GET: FETCH DETAILS (NO AUTH FOR TESTING) ───
router.get('/:id', async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) return res.status(404).json({ message: 'Trip itinerary record not found' });
    res.json(trip);
  } catch (err) {
    console.error("❌ Error Fetching Single Trip:", err.message);
    res.status(500).json({ error: err.message });
  }
});

export default router;