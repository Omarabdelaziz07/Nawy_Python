const express = require('express');
const router = express.Router();
const Client = require('../models/Client');
const Conversation = require('../models/Conversation');
const AIService = require('../services/aiService');
const whatsappService = require('../services/whatsappService');
const followUpService = require('../services/followUpService');

router.post('/whatsapp', async (req, res) => {
  try {
    const incomingMessage = whatsappService.parseIncomingMessage(req.body);
    const phoneNumber = whatsappService.formatPhoneNumber(incomingMessage.from);
    
    console.log(`Received message from ${phoneNumber}: ${incomingMessage.message}`);

    // Find or create client
    let client = Client.findOrCreate(phoneNumber);
    
    // Update client name if available and not set
    if (incomingMessage.profileName && !client.name) {
      client = Client.update(client.id, { name: incomingMessage.profileName });
    }

    // Save incoming message
    Conversation.create(client.id, incomingMessage.message, 'client');

    // Analyze intent
    const intent = await AIService.analyzeIntent(incomingMessage.message);
    
    // Generate AI response
    const aiResponse = await AIService.generateResponse(
      client.id,
      incomingMessage.message,
      {
        name: client.name,
        preferences: client.preferences
      }
    );

    // Save AI response
    Conversation.create(client.id, aiResponse, 'agent');

    // Send response via WhatsApp
    await whatsappService.sendMessage(phoneNumber, aiResponse);

    // Get conversation count
    const conversationCount = Conversation.findByClientId(client.id).length;

    // Check if this is a new client (first interaction)
    if (conversationCount <= 2) {
      const adminMessage = `🆕 *New Client Interaction*\n\n` +
        `Name: ${client.name || 'Unknown'}\n` +
        `Phone: ${phoneNumber}\n` +
        `First Message: ${incomingMessage.message.substring(0, 100)}${incomingMessage.message.length > 100 ? '...' : ''}\n` +
        `Intent: ${intent}`;
      
      await whatsappService.sendAdminNotification(adminMessage);
    }

    // Schedule follow-up if appropriate
    if (AIService.shouldScheduleFollowUp(intent, conversationCount)) {
      followUpService.scheduleFollowUp(client.id, phoneNumber, 24);
      console.log(`Follow-up scheduled for ${phoneNumber}`);
    }

    // Handle not interested
    if (intent === 'not_interested') {
      const adminMessage = `⚠️ *Client Not Interested*\n\n` +
        `Name: ${client.name || 'Unknown'}\n` +
        `Phone: ${phoneNumber}\n` +
        `Last Message: ${incomingMessage.message}`;
      
      await whatsappService.sendAdminNotification(adminMessage);
    }

    res.status(200).send('OK');
  } catch (error) {
    console.error('Error processing WhatsApp message:', error);
    res.status(500).send('Error processing message');
  }
});

// Webhook verification for Twilio
router.get('/whatsapp', (req, res) => {
  res.status(200).send('WhatsApp webhook is active');
});

module.exports = router;
