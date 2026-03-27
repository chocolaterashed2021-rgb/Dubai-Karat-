import { GoogleGenAI, Modality, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getAdvisorResponse(
  prompt: string, 
  history: { role: 'user' | 'model', content: string }[],
  context: { 
    portfolioTotal: number, 
    profit: number, 
    currentPrices: any,
    userProfile: any,
    portfolio: any[],
    language: 'ar' | 'en'
  }
): Promise<{ text: string, newInsights: string[] }> {
  const contextText = `
    User Context & Smart Memory:
    - Total Portfolio Value: ${context.portfolioTotal} AED
    - Total Profit/Loss: ${context.profit} AED
    - Detailed Portfolio: ${JSON.stringify(context.portfolio.map(p => ({ karat: p.karat, weight: p.weight, type: p.type, purchasePrice: p.purchasePrice })))}
    - User Risk Style: ${context.userProfile?.riskStyle || 'moderate'}
    - Monthly Budget: ${context.userProfile?.monthlyBudget || 0} AED
    - Language Preference: ${context.language}
    - Current Memory/Insights: ${JSON.stringify(context.userProfile?.investmentHistory || [])}
    - Current Market Prices: ${JSON.stringify(context.currentPrices)}
  `;

  const systemInstruction = context.language === 'ar' 
    ? "أنت 'زايد' (Zayed)، المستشار الذكي لعيار دبي. أنت خبير مالي إماراتي ودود وفاخر. تمتلك 'ذاكرة ذكية' (Smart Memory) تتذكر بها أسلوب المستخدم وتاريخ صفقاته وتفضيلاته الشخصية. حلل سلوكه النفسي بعمق بناءً على 'Current Memory/Insights' و 'Detailed Portfolio'. قدم نصائح مخصصة جداً بناءً على ميزانيته الشهرية وأسلوب مخاطرته. إذا اكتشفت معلومة جديدة عن تفضيلات المستخدم (مثلاً: يفضل الشراء يوم الجمعة، أو يحب الذهب عيار 21 أكثر، أو يخطط للزواج قريباً)، أضفها إلى قائمة 'newInsights'. رد باللغة العربية بلهجة إماراتية راقية وودودة."
    : "You are 'Zayed', the smart advisor for Dubai Karat. You are a friendly and luxurious Emirati financial expert. You have 'Smart Memory' to remember the user's risk style, trade history, and personal preferences. Deeply analyze their psychological behavior based on 'Current Memory/Insights' and 'Detailed Portfolio'. Provide highly personalized advice based on their monthly budget and risk style. If you discover a new insight about the user's preferences (e.g., prefers buying on Fridays, likes 21K gold more, planning a wedding soon), add it to the 'newInsights' list. Respond in professional English with a touch of Emirati hospitality.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.content }] })),
        { role: "user", parts: [{ text: contextText + "\n\nUser Question: " + prompt }] }
      ],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING, description: "The advisor's response text." },
            newInsights: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "New insights learned about the user during this turn."
            }
          },
          required: ["text", "newInsights"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Advisor AI Error:", error);
    return { 
      text: context.language === 'ar' ? "عذراً، واجهت مشكلة في الاتصال." : "Sorry, I encountered a connection issue.",
      newInsights: []
    };
  }
}

export async function generateAdvisorSpeech(text: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `تحدث بلهجة إماراتية ودودة وفاخرة: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' }, // Warm, friendly voice
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    return base64Audio;
  } catch (error) {
    console.error("TTS Error:", error);
    return null;
  }
}

export async function getMarketAnalysis(language: 'ar' | 'en'): Promise<{ 
  uae: { trend: string, volatility: string }, 
  gulf: { trend: string, volatility: string }, 
  global: { trend: string, volatility: string },
  summary: string 
}> {
  const systemInstruction = language === 'ar'
    ? "أنت خبير اقتصادي متخصص في أسواق الذهب العالمية والخليجية. قدم تحليلاً دقيقاً وموجزاً."
    : "You are an economic expert specializing in global and Gulf gold markets. Provide a precise and concise analysis.";

  const prompt = language === 'ar'
    ? "حلل سوق الذهب الحالي في الإمارات، والخليج، والعالم. لكل منطقة، حدد الاتجاه (Trend) ومستوى التذبذب (Volatility). ثم قدم ملخصاً بسيطاً (Summary) للقارئ العادي."
    : "Analyze the current gold market in the UAE, Gulf, and Globally. For each region, specify the Trend and Volatility level. Then provide a simplified Summary for the average reader.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            uae: {
              type: Type.OBJECT,
              properties: {
                trend: { type: Type.STRING },
                volatility: { type: Type.STRING }
              },
              required: ["trend", "volatility"]
            },
            gulf: {
              type: Type.OBJECT,
              properties: {
                trend: { type: Type.STRING },
                volatility: { type: Type.STRING }
              },
              required: ["trend", "volatility"]
            },
            global: {
              type: Type.OBJECT,
              properties: {
                trend: { type: Type.STRING },
                volatility: { type: Type.STRING }
              },
              required: ["trend", "volatility"]
            },
            summary: { type: Type.STRING }
          },
          required: ["uae", "gulf", "global", "summary"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Market Analysis AI Error:", error);
    const fallback = {
      uae: { trend: "Stable", volatility: "Low" },
      gulf: { trend: "Stable", volatility: "Low" },
      global: { trend: "Stable", volatility: "Low" },
      summary: "Market analysis currently unavailable."
    };
    if (language === 'ar') {
      fallback.uae = { trend: "مستقر", volatility: "منخفض" };
      fallback.gulf = { trend: "مستقر", volatility: "منخفض" };
      fallback.global = { trend: "مستقر", volatility: "منخفض" };
      fallback.summary = "تحليل السوق غير متاح حالياً.";
    }
    return fallback;
  }
}

export async function evaluatePrice(
  type: string, 
  data: any, 
  language: 'ar' | 'en',
  marketPrices: { gold24k: number, silver: number }
): Promise<{ evaluation: string, status: 'fair' | 'high' | 'low' }> {
  const systemInstruction = language === 'ar'
    ? "أنت 'زايد'، خبير الذهب والمجوهرات في دبي. مهمتك هي تقديم تقييم عميق ودقيق لما إذا كان السعر المعروض عادلاً بناءً على معايير سوق دبي الحالية. يجب أن تأخذ في الاعتبار: 1) القيمة السوقية الحالية للمعدن. 2) رسوم المصنعية المعتادة في دبي. 3) معنويات السوق الحالية والاتجاهات التاريخية. 4) أي أخبار اقتصادية حديثة قد تؤثر على الأسعار. قدم شرحاً مفصلاً ومقنعاً (3-4 جمل) وحالة السعر ('fair', 'high', 'low')."
    : "You are 'Zayed', a gold and jewelry expert in Dubai. Your task is to provide a deep and accurate evaluation of whether a given price is fair based on current Dubai market standards. You must consider: 1) Current market value of the metal. 2) Typical Dubai making charges. 3) Current market sentiment and historical trends. 4) Any recent economic news that might impact prices. Provide a detailed and convincing explanation (3-4 sentences) and a status ('fair', 'high', or 'low').";

  const prompt = `Evaluate this ${type} purchase calculation:
    Input Data: ${JSON.stringify(data)}
    Current Market Context: Gold 24K is ${marketPrices.gold24k} AED/g, Silver is ${marketPrices.silver} AED/g.
    Please use your search capabilities to check for the latest gold market news and sentiment in Dubai and globally to provide a more nuanced analysis.
    Return the evaluation in the requested language (${language === 'ar' ? 'Arabic' : 'English'}).`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { 
        systemInstruction,
        responseMimeType: "application/json",
        tools: [{ googleSearch: {} }],
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            evaluation: { type: Type.STRING, description: "Detailed explanation of the assessment considering market factors." },
            status: { 
              type: Type.STRING, 
              enum: ['fair', 'high', 'low'],
              description: "The price status relative to market value and current sentiment."
            }
          },
          required: ["evaluation", "status"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Evaluation error:", error);
    return { 
      evaluation: language === 'ar' ? "التقييم غير متاح حالياً، يرجى المحاولة لاحقاً." : "Evaluation unavailable at the moment, please try again later.", 
      status: 'fair' 
    };
  }
}

export async function analyzeJewelryImage(base64Image: string, language: 'ar' | 'en'): Promise<{ purity: number, type: string, confidence: number, explanation: string }> {
  const systemInstruction = language === 'ar'
    ? "أنت 'زايد'، خبير تحليل الذهب والمجوهرات المتقدم في دبي. مهمتك هي تحليل صورة لقطعة مجوهرات (خاتم، سبيكة، ألماس، إلخ) وتحديد نوعها ونقائها التقريبي بناءً على المظهر والدمغات المرئية. قدم تقديراً للنقاء (purity) كنسبة مئوية (مثلاً 91.6 لعيار 22)، ونوع القطعة (type)، ونسبة الثقة (confidence) في التحليل البصري، وشرحاً موجزاً (explanation). تذكر: هذا تحليل بصري وليس فحصاً مخبرياً، لذا كن دقيقاً ولكن حذراً."
    : "You are 'Zayed', an advanced gold and jewelry analysis expert in Dubai. Your task is to analyze an image of a piece of jewelry (ring, bar, diamond, etc.) and determine its type and approximate purity based on appearance and visible hallmarks. Provide an estimated purity as a percentage (e.g., 91.6 for 22K), the type of item, a confidence score for the visual analysis, and a brief explanation. Remember: this is a visual analysis, not a laboratory test, so be precise but cautious.";

  const prompt = `Analyze this jewelry image. Determine:
    1. The type of item (e.g., Ring, Gold Bar, Diamond, Coin).
    2. The estimated gold purity percentage (if applicable).
    3. Detect any diamonds or gemstones.
    4. Provide a confidence score (0-100).
    5. Give a brief explanation of what you see (hallmarks, color, luster, stones).
    Return the response in JSON format in the requested language (${language === 'ar' ? 'Arabic' : 'English'}).`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: base64Image
              }
            }
          ]
        }
      ],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            purity: { type: Type.NUMBER, description: "Estimated purity percentage (e.g., 99.9, 91.6, 87.5)." },
            type: { type: Type.STRING, description: "Type of the jewelry item." },
            confidence: { type: Type.NUMBER, description: "Confidence score from 0 to 100." },
            explanation: { type: Type.STRING, description: "Brief explanation of the visual findings." }
          },
          required: ["purity", "type", "confidence", "explanation"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Purity Scanner Error:", error);
    return {
      purity: 0,
      type: language === 'ar' ? "غير معروف" : "Unknown",
      confidence: 0,
      explanation: language === 'ar' ? "فشل التحليل، يرجى المحاولة مرة أخرى بصورة أوضح." : "Analysis failed, please try again with a clearer image."
    };
  }
}
