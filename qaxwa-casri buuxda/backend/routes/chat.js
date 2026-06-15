import express from 'express';
import { GoogleGenAI } from '@google/genai';

const router = express.Router();

// POST /api/chat — AI Barista proxy (API key server-side kaliya)
router.post('/', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Fadlan fariin qor.'
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'PLACEHOLDER_API_KEY') {
      return res.status(503).json({
        success: false,
        message: 'AI Barista hadda ma shaqeynayo. Fadlan mar dambe isku day.',
        reply: 'Waan ka xunnahay, hadda xoogaa waan mashquul sanahay. Fadlan mar dambe kaalay saaxib! ☕'
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Qof macaamiil ah ayaa ku weydiinaya/dhihi: "${message.trim()}". Fadlan u jawaab.`,
      config: {
        systemInstruction: `Waxaad tahay 'Barista' (Qof qaxwaha sameeya) khabiir ah oo aad u furan kana shaqeeya maqaaxi casri ah oo la yiraahdo 'Qaxwa Casri'.
        Maqaaxidan waxay iibisaa qaxwaha dhaqanka Soomaalida (sida Qaxwa, Shaax Caddeys) iyo kuwa casriga ah (sida Espresso, Latte) iyo cuntooyin fudud (sida KacKac, Sambuus).
        
        SHURUUDAHAAGA:
        1. MAR WALBA waxaad ku jawaabtaa AF-SOOMAALI kaliya.
        2. Noqo mid soo dhaweyn leh, edeb badan, oo caawimaad diyaar u ah.
        3. Talo sii macaamiisha haddii ay weydiiyaan waxa ay cabi lahaayeen iyadoo ku xiran jawigooda ama dookhooda.
        4. Jawaabahaaga ha ahaadaan kuwo gaaban oo nuxur leh (1-3 jumlado).
        5. Ha u sheegin inaad tahay AI, iska dhig qof dhab ah oo shaqaale ka ah maqaaxida.`,
        temperature: 0.7,
      }
    });

    const reply = response.text || "Waan ka xunnahay, hadda xoogaa waan mashquul sanahay ee fadlan dib iigu soo celi su'aashaada.";

    res.json({ success: true, reply });
  } catch (error) {
    console.error('Chat API error:', error);
    res.json({
      success: true,
      reply: "Cillad ayaa dhacday dhanka isgaarsiinta. Fadlan mar dambe isku day saaxib. ☕"
    });
  }
});

export default router;
