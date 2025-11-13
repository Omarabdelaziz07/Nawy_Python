# Quick Setup Guide 🚀

This guide will help you get the Town Capital AI Chatbot up and running in minutes.

## Step 1: Install Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## Step 2: Configure Environment Variables

1. Copy the example environment file:
```bash
cd backend
cp .env.example .env
```

2. Edit `.env` and add your credentials:

```env
# Get these from Twilio (twilio.com)
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886

# Your WhatsApp number (where you'll receive notifications)
ADMIN_WHATSAPP_NUMBER=whatsapp:+201234567890

# Get this from OpenAI (platform.openai.com)
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Customize your agent
AGENT_NAME=Omar Abdelaziz
COMPANY_NAME=Town Capital
```

## Step 3: Get Twilio Credentials

1. Go to [twilio.com](https://www.twilio.com) and sign up
2. Navigate to **Console Dashboard**
3. Copy your **Account SID** and **Auth Token**
4. Go to **Messaging** > **Try it out** > **Send a WhatsApp message**
5. Follow instructions to activate WhatsApp sandbox
6. Copy your WhatsApp sandbox number

## Step 4: Get OpenAI API Key

1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign up or log in
3. Navigate to **API Keys**
4. Click **Create new secret key**
5. Copy the key (you won't see it again!)
6. Add billing information if needed

## Step 5: Set Up Webhook (for local development)

1. Install ngrok:
```bash
# macOS
brew install ngrok

# Linux
wget https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-linux-amd64.tgz
tar xvzf ngrok-v3-stable-linux-amd64.tgz
sudo mv ngrok /usr/local/bin
```

2. Start ngrok:
```bash
ngrok http 3001
```

3. Copy the HTTPS URL (e.g., `https://abc123.ngrok.io`)

4. Configure in Twilio:
   - Go to Twilio Console
   - Navigate to **Messaging** > **Settings** > **WhatsApp sandbox settings**
   - Set webhook URL: `https://abc123.ngrok.io/webhook/whatsapp`
   - Save

## Step 6: Start the Application

### Terminal 1 - Backend
```bash
cd backend
npm start
```

You should see:
```
🚀 Server is running on port 3001
📱 WhatsApp webhook: http://localhost:3001/webhook/whatsapp
📊 Dashboard API: http://localhost:3001/api
Follow-up cron job started
```

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

You should see:
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### Terminal 3 - Ngrok (for WhatsApp)
```bash
ngrok http 3001
```

## Step 7: Test the Chatbot

1. **Test WhatsApp Integration**:
   - Send a message to your Twilio WhatsApp sandbox number
   - You should receive an AI-powered response
   - Check the backend console for logs

2. **Test Admin Dashboard**:
   - Open `http://localhost:3000` in your browser
   - Navigate through different sections
   - You should see the client who just messaged

3. **Test Admin Notifications**:
   - When a new client messages, you should receive a WhatsApp notification
   - Check your admin WhatsApp number

## Step 8: Customize Your Agent

1. Open the dashboard at `http://localhost:3000`
2. Go to **Settings**
3. Update:
   - Agent Name (e.g., "Omar Abdelaziz")
   - Company Name (e.g., "Town Capital")
4. Click **Save Settings**

## Verification Checklist ✅

- [ ] Backend running on port 3001
- [ ] Frontend running on port 3000
- [ ] Ngrok tunnel active
- [ ] Twilio webhook configured
- [ ] OpenAI API key working
- [ ] WhatsApp messages being received
- [ ] AI responses being sent
- [ ] Admin notifications working
- [ ] Dashboard accessible
- [ ] Database created (backend/database.sqlite)

## Common Issues & Solutions

### Issue: "OpenAI API Error"
**Solution**: Check your API key and billing status at platform.openai.com

### Issue: "Twilio authentication failed"
**Solution**: Verify Account SID and Auth Token in .env file

### Issue: "WhatsApp messages not received"
**Solution**: 
- Ensure ngrok is running
- Verify webhook URL in Twilio console
- Check that URL ends with `/webhook/whatsapp`

### Issue: "Database not found"
**Solution**: The database is created automatically on first run. Check file permissions.

### Issue: "Frontend can't connect to backend"
**Solution**: Ensure backend is running on port 3001 and CORS is enabled

## Next Steps

1. **Test Conversations**: Have a full conversation with the chatbot
2. **Schedule a Meeting**: Test the meeting scheduling feature
3. **Check Follow-ups**: Wait for automated follow-up messages
4. **Explore Dashboard**: Review all features in the admin panel
5. **Customize Responses**: Modify the AI prompt in `backend/src/services/aiService.js`

## Production Deployment

For production use:

1. **Deploy Backend**:
   - Use a cloud provider (AWS, Heroku, DigitalOcean)
   - Set up proper domain with SSL
   - Update Twilio webhook to production URL
   - Use PostgreSQL instead of SQLite

2. **Deploy Frontend**:
   - Build: `npm run build`
   - Deploy to Vercel, Netlify, or your server
   - Update API URL in frontend

3. **WhatsApp Business API**:
   - Apply for official WhatsApp Business API
   - Get your business verified
   - Use production phone number

## Support

If you encounter issues:
1. Check the main README.md for detailed documentation
2. Review backend console logs
3. Check Twilio console for webhook errors
4. Verify OpenAI API usage and limits

---

**You're all set! 🎉** Start chatting with your AI real estate agent!
