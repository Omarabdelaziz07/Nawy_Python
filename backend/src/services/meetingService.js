const Meeting = require('../models/Meeting');
const whatsappService = require('./whatsappService');
const moment = require('moment');

class MeetingService {
  static async scheduleMeeting(clientId, clientPhone, clientName, meetingType, scheduledDate, notes = '') {
    // Create meeting in database
    const meeting = Meeting.create(clientId, meetingType, scheduledDate, notes);
    
    // Format date for display
    const formattedDate = moment(scheduledDate).format('dddd, MMMM Do YYYY, h:mm A');
    
    // Send confirmation to client
    const clientMessage = `✅ *Meeting Confirmed!*\n\n` +
      `Type: ${meetingType}\n` +
      `Date: ${formattedDate}\n\n` +
      `We look forward to meeting you! If you need to reschedule, please let us know.\n\n` +
      `تم تأكيد الموعد! نتطلع للقائك. إذا كنت بحاجة لإعادة الجدولة، يرجى إخبارنا.`;
    
    await whatsappService.sendMessage(clientPhone, clientMessage);
    
    // Send notification to admin
    const adminMessage = `📅 *New Meeting Scheduled*\n\n` +
      `Client: ${clientName || 'Unknown'}\n` +
      `Phone: ${clientPhone}\n` +
      `Type: ${meetingType}\n` +
      `Date: ${formattedDate}\n` +
      `Notes: ${notes || 'None'}`;
    
    await whatsappService.sendAdminNotification(adminMessage);
    
    return meeting;
  }

  static async cancelMeeting(meetingId, clientPhone, reason = '') {
    const meeting = Meeting.findById(meetingId);
    if (!meeting) {
      throw new Error('Meeting not found');
    }

    Meeting.updateStatus(meetingId, 'cancelled');
    
    const message = `❌ *Meeting Cancelled*\n\n` +
      `Your meeting scheduled for ${moment(meeting.scheduled_date).format('MMMM Do, h:mm A')} has been cancelled.\n` +
      `${reason ? `Reason: ${reason}\n` : ''}` +
      `Please contact us to reschedule.\n\n` +
      `تم إلغاء موعدك. يرجى التواصل معنا لإعادة الجدولة.`;
    
    await whatsappService.sendMessage(clientPhone, message);
    
    return meeting;
  }

  static getUpcomingMeetings() {
    return Meeting.getUpcoming();
  }

  static async sendMeetingReminder(meetingId) {
    const meeting = Meeting.findById(meetingId);
    if (!meeting) {
      return;
    }

    const client = require('../models/Client').findById(meeting.client_id);
    if (!client) {
      return;
    }

    const formattedDate = moment(meeting.scheduled_date).format('dddd, MMMM Do YYYY, h:mm A');
    
    const message = `⏰ *Meeting Reminder*\n\n` +
      `This is a reminder about your upcoming meeting:\n\n` +
      `Type: ${meeting.meeting_type}\n` +
      `Date: ${formattedDate}\n\n` +
      `We look forward to seeing you!\n\n` +
      `تذكير بموعدك القادم. نتطلع لرؤيتك!`;
    
    await whatsappService.sendMessage(client.phone_number, message);
  }
}

module.exports = MeetingService;
