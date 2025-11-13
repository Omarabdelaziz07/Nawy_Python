const cron = require('node-cron');
const FollowUp = require('../models/FollowUp');
const whatsappService = require('./whatsappService');
const moment = require('moment');

class FollowUpService {
  static scheduleFollowUp(clientId, clientPhone, delayHours = 24) {
    const scheduledDate = moment().add(delayHours, 'hours').toISOString();
    
    const messages = [
      `مرحباً! 👋 أردت المتابعة معك بخصوص العقارات التي ناقشناها. هل لديك أي أسئلة إضافية؟\n\nHello! Just following up on the properties we discussed. Do you have any additional questions?`,
      `مرحباً! 🏡 هل ما زلت مهتماً بالعقارات في المواقع التي تحدثنا عنها؟ لدينا عروض جديدة قد تناسبك!\n\nHi! Are you still interested in properties in the locations we discussed? We have new offers that might suit you!`,
      `مرحباً! ✨ أحببت أن أخبرك أن لدينا عرض خاص لفترة محدودة. هل تريد معرفة المزيد؟\n\nHello! I wanted to let you know we have a special limited-time offer. Would you like to know more?`
    ];

    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    return FollowUp.create(clientId, scheduledDate, randomMessage);
  }

  static startCronJob() {
    // Run every 30 minutes to check for pending follow-ups
    cron.schedule('*/30 * * * *', async () => {
      console.log('Checking for pending follow-ups...');
      
      const pendingFollowUps = FollowUp.getPending();
      
      for (const followUp of pendingFollowUps) {
        try {
          await whatsappService.sendMessage(followUp.phone_number, followUp.message);
          FollowUp.updateStatus(followUp.id, 'sent');
          console.log(`Follow-up sent to ${followUp.phone_number}`);
        } catch (error) {
          console.error(`Failed to send follow-up to ${followUp.phone_number}:`, error);
          FollowUp.updateStatus(followUp.id, 'failed');
        }
      }
    });

    console.log('Follow-up cron job started');
  }

  static createImmediateFollowUp(clientId, clientPhone, message) {
    const scheduledDate = moment().add(5, 'minutes').toISOString();
    return FollowUp.create(clientId, scheduledDate, message);
  }
}

module.exports = FollowUpService;
