const express = require('express');
const router = express.Router();
const Client = require('../models/Client');
const Conversation = require('../models/Conversation');
const Meeting = require('../models/Meeting');
const FollowUp = require('../models/FollowUp');
const AgentSettings = require('../models/AgentSettings');
const meetingService = require('../services/meetingService');
const whatsappService = require('../services/whatsappService');

// Get agent settings
router.get('/settings', (req, res) => {
  try {
    const settings = AgentSettings.get();
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update agent settings
router.put('/settings', (req, res) => {
  try {
    const { agent_name, company_name } = req.body;
    const settings = AgentSettings.update(agent_name, company_name);
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all clients
router.get('/clients', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const offset = parseInt(req.query.offset) || 0;
    const clients = Client.getAll(limit, offset);
    res.json(clients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single client
router.get('/clients/:id', (req, res) => {
  try {
    const client = Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }
    
    const conversations = Conversation.findByClientId(client.id);
    const meetings = Meeting.findByClientId(client.id);
    const followUps = FollowUp.findByClientId(client.id);
    
    res.json({
      ...client,
      conversations,
      meetings,
      followUps
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update client
router.put('/clients/:id', (req, res) => {
  try {
    const client = Client.update(req.params.id, req.body);
    res.json(client);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete client
router.delete('/clients/:id', (req, res) => {
  try {
    Client.delete(req.params.id);
    res.json({ message: 'Client deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all conversations
router.get('/conversations', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const offset = parseInt(req.query.offset) || 0;
    const conversations = Conversation.getAll(limit, offset);
    res.json(conversations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get conversations for a client
router.get('/conversations/client/:clientId', (req, res) => {
  try {
    const conversations = Conversation.findByClientId(req.params.clientId);
    res.json(conversations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all meetings
router.get('/meetings', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const offset = parseInt(req.query.offset) || 0;
    const meetings = Meeting.getAll(limit, offset);
    res.json(meetings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get upcoming meetings
router.get('/meetings/upcoming', (req, res) => {
  try {
    const meetings = meetingService.getUpcomingMeetings();
    res.json(meetings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create meeting
router.post('/meetings', async (req, res) => {
  try {
    const { client_id, meeting_type, scheduled_date, notes } = req.body;
    
    const client = Client.findById(client_id);
    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }
    
    const meeting = await meetingService.scheduleMeeting(
      client_id,
      client.phone_number,
      client.name,
      meeting_type,
      scheduled_date,
      notes
    );
    
    res.json(meeting);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update meeting status
router.put('/meetings/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    const meeting = Meeting.updateStatus(req.params.id, status);
    res.json(meeting);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete meeting
router.delete('/meetings/:id', (req, res) => {
  try {
    Meeting.delete(req.params.id);
    res.json({ message: 'Meeting deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all follow-ups
router.get('/followups', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const offset = parseInt(req.query.offset) || 0;
    const followUps = FollowUp.getAll(limit, offset);
    res.json(followUps);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get pending follow-ups
router.get('/followups/pending', (req, res) => {
  try {
    const followUps = FollowUp.getPending();
    res.json(followUps);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Send manual message to client
router.post('/messages/send', async (req, res) => {
  try {
    const { client_id, message } = req.body;
    
    const client = Client.findById(client_id);
    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }
    
    await whatsappService.sendMessage(client.phone_number, message);
    Conversation.create(client_id, message, 'agent');
    
    res.json({ message: 'Message sent successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get dashboard statistics
router.get('/stats', (req, res) => {
  try {
    const db = require('../config/database');
    
    const totalClients = db.prepare('SELECT COUNT(*) as count FROM clients').get().count;
    const totalConversations = db.prepare('SELECT COUNT(*) as count FROM conversations').get().count;
    const upcomingMeetings = db.prepare(`
      SELECT COUNT(*) as count FROM meetings 
      WHERE scheduled_date >= datetime('now') AND status = 'scheduled'
    `).get().count;
    const pendingFollowUps = db.prepare(`
      SELECT COUNT(*) as count FROM follow_ups 
      WHERE status = 'pending'
    `).get().count;
    
    const recentClients = db.prepare(`
      SELECT COUNT(*) as count FROM clients 
      WHERE created_at >= datetime('now', '-7 days')
    `).get().count;
    
    res.json({
      totalClients,
      totalConversations,
      upcomingMeetings,
      pendingFollowUps,
      recentClients
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
