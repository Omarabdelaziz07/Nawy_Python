const twilio = require('twilio');

class WhatsAppService {
  constructor() {
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    
    // Only initialize Twilio if credentials are properly configured
    if (accountSid && authToken && accountSid.startsWith('AC')) {
      this.client = twilio(accountSid, authToken);
      this.enabled = true;
    } else {
      console.warn('⚠️  Twilio credentials not configured. WhatsApp features will be disabled.');
      this.client = null;
      this.enabled = false;
    }
    this.fromNumber = process.env.TWILIO_WHATSAPP_NUMBER;
  }

  async sendMessage(toNumber, message) {
    if (!this.enabled) {
      console.log(`[DEMO MODE] Would send WhatsApp message to ${toNumber}: ${message.substring(0, 50)}...`);
      return { sid: 'demo-message-id', status: 'demo' };
    }
    
    try {
      // Ensure number is in WhatsApp format
      const formattedNumber = toNumber.startsWith('whatsapp:') 
        ? toNumber 
        : `whatsapp:${toNumber}`;

      const result = await this.client.messages.create({
        body: message,
        from: this.fromNumber,
        to: formattedNumber
      });

      console.log(`Message sent to ${formattedNumber}: ${result.sid}`);
      return result;
    } catch (error) {
      console.error('Error sending WhatsApp message:', error);
      throw error;
    }
  }

  async sendAdminNotification(message) {
    const adminNumber = process.env.ADMIN_WHATSAPP_NUMBER;
    if (!adminNumber) {
      console.warn('Admin WhatsApp number not configured');
      return;
    }

    if (!this.enabled) {
      console.log(`[DEMO MODE] Would send admin notification: ${message.substring(0, 50)}...`);
      return;
    }

    try {
      await this.sendMessage(adminNumber, `🔔 *Town Capital Alert*\n\n${message}`);
    } catch (error) {
      console.error('Error sending admin notification:', error);
    }
  }

  parseIncomingMessage(body) {
    return {
      from: body.From,
      to: body.To,
      message: body.Body,
      profileName: body.ProfileName || 'Unknown',
      timestamp: new Date()
    };
  }

  formatPhoneNumber(whatsappNumber) {
    // Remove 'whatsapp:' prefix if present
    return whatsappNumber.replace('whatsapp:', '');
  }
}

module.exports = new WhatsAppService();
