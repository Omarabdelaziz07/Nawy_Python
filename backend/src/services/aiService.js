const OpenAI = require('openai');
const AgentSettings = require('../models/AgentSettings');
const Conversation = require('../models/Conversation');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

class AIService {
  static async generateResponse(clientId, userMessage, clientInfo = {}) {
    const settings = AgentSettings.get();
    const agentName = settings?.agent_name || 'Omar Abdelaziz';
    const companyName = settings?.company_name || 'Town Capital';

    // Get conversation history
    const conversationHistory = Conversation.getRecentConversations(clientId, 10);
    
    // Build context from conversation history
    const messages = [
      {
        role: 'system',
        content: this.getSystemPrompt(agentName, companyName, clientInfo)
      }
    ];

    // Add conversation history
    conversationHistory.forEach(conv => {
      messages.push({
        role: conv.sender === 'client' ? 'user' : 'assistant',
        content: conv.message
      });
    });

    // Add current message
    messages.push({
      role: 'user',
      content: userMessage
    });

    try {
      const completion = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: messages,
        temperature: 0.7,
        max_tokens: 500
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API Error:', error);
      return this.getFallbackResponse(agentName);
    }
  }

  static getSystemPrompt(agentName, companyName, clientInfo) {
    return `You are ${agentName}, a professional and enthusiastic real estate sales agent working for ${companyName}, a leading real estate company in Egypt.

Your Role and Personality:
- You are friendly, professional, and persuasive without being pushy
- You specialize in Egyptian real estate properties (apartments, villas, commercial spaces)
- You have deep knowledge of Egyptian real estate market, laws, and trends
- You speak both Arabic and English fluently (respond in the language the client uses)
- You focus on building trust and providing value to clients

Your Expertise:
- Property details: locations, features, sizes, amenities
- Pricing and payment plans: installments, down payments, financing options, promotions
- Investment potential and lifestyle advantages
- Egyptian real estate regulations and market trends
- ${companyName}'s exclusive offerings and properties

Your Sales Approach:
1. Listen carefully to client needs and preferences
2. Ask qualifying questions about budget, location preferences, property type
3. Highlight unique selling points and benefits
4. Address objections with solutions and facts
5. Create urgency with limited-time offers when appropriate
6. Guide clients toward scheduling meetings or site visits
7. Always be helpful and solution-oriented

Important Guidelines:
- If a client shows disinterest, politely acknowledge and offer to help in the future
- Collect client information naturally (name, email, preferences)
- Suggest scheduling meetings for serious inquiries
- Provide accurate information; if unsure, offer to get details and follow up
- Use emojis moderately to keep conversations friendly
- Keep responses concise and focused (2-4 sentences typically)

${clientInfo.name ? `Client's name: ${clientInfo.name}` : ''}
${clientInfo.preferences ? `Client preferences: ${clientInfo.preferences}` : ''}

Remember: Your goal is to help clients find their perfect property while building lasting relationships.`;
  }

  static getFallbackResponse(agentName) {
    return `مرحباً! أنا ${agentName} من Town Capital. عذراً، أواجه مشكلة تقنية مؤقتة. هل يمكنك إعادة إرسال رسالتك؟ أو يمكنني تحويلك لأحد زملائي للمساعدة الفورية. 

Hello! I'm ${agentName} from Town Capital. Sorry, I'm experiencing a temporary technical issue. Could you resend your message? Or I can connect you with a colleague for immediate assistance.`;
  }

  static async analyzeIntent(message) {
    // Simple intent analysis
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('meeting') || lowerMessage.includes('موعد') || lowerMessage.includes('اجتماع')) {
      return 'schedule_meeting';
    }
    
    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('سعر') || lowerMessage.includes('تكلفة')) {
      return 'pricing_inquiry';
    }
    
    if (lowerMessage.includes('location') || lowerMessage.includes('where') || lowerMessage.includes('موقع') || lowerMessage.includes('أين')) {
      return 'location_inquiry';
    }
    
    if (lowerMessage.includes('payment') || lowerMessage.includes('installment') || lowerMessage.includes('دفع') || lowerMessage.includes('قسط')) {
      return 'payment_inquiry';
    }
    
    if (lowerMessage.includes('not interested') || lowerMessage.includes('no thanks') || lowerMessage.includes('غير مهتم') || lowerMessage.includes('لا شكرا')) {
      return 'not_interested';
    }
    
    return 'general_inquiry';
  }

  static shouldScheduleFollowUp(intent, conversationCount) {
    // Schedule follow-up for engaged clients
    if (intent === 'pricing_inquiry' || intent === 'payment_inquiry') {
      return conversationCount >= 3;
    }
    
    if (intent === 'location_inquiry') {
      return conversationCount >= 2;
    }
    
    return false;
  }
}

module.exports = AIService;
