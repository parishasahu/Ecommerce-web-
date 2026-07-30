const Product = require('../models/Product');
const {
  BedrockRuntimeClient,
  InvokeModelCommand
} = require('@aws-sdk/client-bedrock-runtime');

// ── Create AWS Bedrock client ──
const bedrockClient = new BedrockRuntimeClient({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId:     process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
  }
});

// ─────────────────────────────────────────
// HELPER — call Claude via AWS Bedrock
// ─────────────────────────────────────────
const callClaude = async (prompt) => {
  const payload = {
    anthropic_version: 'bedrock-2023-05-31',
    max_tokens:        500,
    messages: [{
      role:    'user',
      content: prompt
    }]
  };

  const command = new InvokeModelCommand({
    modelId:     process.env.AWS_MODEL_ID,
    contentType: 'application/json',
    accept:      'application/json',
    body:        JSON.stringify(payload)
  });

  const response = await bedrockClient.send(command);

  // Decode the response
  const responseBody = JSON.parse(
    new TextDecoder().decode(response.body)
  );

  const rawText = responseBody.content[0].text.trim();

  // Strip markdown if present
  const cleaned = rawText
    .replace(/```json/g, '')
    .replace(/```/g, '')
    .trim();

  return JSON.parse(cleaned);
};


// ─────────────────────────────────────────
// AI SUGGEST — POST /api/ai/suggest
// ─────────────────────────────────────────
exports.getAISuggestions = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ message: 'Please provide a message' });
    }

    let intent;
    try {
      intent = await callClaude(`
You are a shopping assistant for AURA, a luxury ecommerce store selling Men, Women and Kids fashion and beauty products.

The user said: "${message}"

Extract what they are looking for and return ONLY a valid JSON object — no explanation, no markdown, just JSON:
{
  "tags": ["tag1", "tag2"],
  "gender": "men or women or kids or null",
  "subcategory": "dresses or shirts or skincare etc or null",
  "summary": "A warm friendly one-line reply as a luxury stylist"
}
      `);
    } catch (err) {
      console.error('Claude parsing error:', err.message);
      intent = {
        tags:        [],
        gender:      null,
        subcategory: null,
        summary:     'Here are some beautiful pieces I think you will love!'
      };
    }

    // Build MongoDB query
    let query = { isActive: true };

    if (intent.gender && intent.gender !== 'null') {
      query.gender = intent.gender;
    }
    if (intent.subcategory && intent.subcategory !== 'null') {
      query.subcategory = { $regex: intent.subcategory, $options: 'i' };
    }
    if (intent.tags?.length > 0) {
      query.tags = { $in: intent.tags.map(t => new RegExp(t, 'i')) };
    }

    let products = await Product.find(query)
      .limit(6)
      .populate('category', 'name slug');

    // Fallback — return any products if none match
    if (products.length === 0) {
      products = await Product.find({ isActive: true })
        .limit(6)
        .populate('category', 'name slug');
    }

    res.json({ reply: intent.summary, products });

  } catch (error) {
    console.error('AI Suggest Error:', error.message);
    res.status(500).json({ message: error.message });
  }
};


// ─────────────────────────────────────────
// STYLE PROFILE — POST /api/ai/style-profile
// ─────────────────────────────────────────
exports.getStyleRecommendations = async (req, res) => {
  try {
    const { profile } = req.body;

    if (!profile) {
      return res.status(400).json({ message: 'Please provide a style profile' });
    }

    const profileSummary = `
      Gender preference: ${profile.gender || 'any'}
      Style: ${profile.style || 'any'}
      Preferred colors: ${Array.isArray(profile.colors) ? profile.colors.join(', ') : profile.colors || 'any'}
      Budget: ${profile.budget || 'any'}
      Fit preference: ${profile.fit || 'any'}
      Occasions: ${Array.isArray(profile.occasion) ? profile.occasion.join(', ') : profile.occasion || 'any'}
    `;

    let intent;
    try {
      intent = await callClaude(`
You are a luxury fashion stylist for AURA, a high-end ecommerce store.

A client completed a style questionnaire:
${profileSummary}

Return ONLY a valid JSON object — no explanation, no markdown, just JSON:
{
  "tags": ["tag1", "tag2", "tag3"],
  "gender": "men or women or kids or null",
  "subcategory": "most relevant subcategory or null",
  "summary": "A warm personal 1-2 sentence message as a luxury stylist addressing their specific style"
}
      `);
    } catch (err) {
      console.error('Style profile parsing error:', err.message);
      intent = {
        tags:        [],
        gender:      profile.gender?.toLowerCase() || null,
        subcategory: null,
        summary:     `Based on your ${profile.style || 'unique'} style, I have curated some exceptional pieces for you.`
      };
    }

    // Build query
    let query = { isActive: true };

    if (intent.gender && intent.gender !== 'null') {
      query.gender = intent.gender;
    }
    if (intent.subcategory && intent.subcategory !== 'null') {
      query.subcategory = { $regex: intent.subcategory, $options: 'i' };
    }
    if (intent.tags?.length > 0) {
      query.tags = { $in: intent.tags.map(t => new RegExp(t, 'i')) };
    }

    // Budget filter
    if (profile.budget) {
      if (profile.budget === 'Under ₹5,000')       query.price = { $lte: 5000 };
      if (profile.budget === '₹5,000 – ₹10,000')   query.price = { $gte: 5000,  $lte: 10000 };
      if (profile.budget === '₹10,000 – ₹25,000')  query.price = { $gte: 10000, $lte: 25000 };
      if (profile.budget === '₹25,000+')            query.price = { $gte: 25000 };
    }

    let products = await Product.find(query)
      .limit(6)
      .populate('category', 'name slug');

    if (products.length === 0) {
      products = await Product.find({ isActive: true })
        .limit(6)
        .populate('category', 'name slug');
    }

    res.json({ reply: intent.summary, products });

  } catch (error) {
    console.error('Style Profile Error:', error.message);
    res.status(500).json({ message: error.message });
  }
};