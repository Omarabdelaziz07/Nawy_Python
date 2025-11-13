# Town Capital AI Chatbot 🏡🤖

An AI-powered WhatsApp chatbot for real estate sales, specifically designed for Town Capital company in Egypt. The chatbot handles client interactions, schedules meetings, manages follow-ups, and provides a comprehensive admin dashboard.

## Features ✨

### Core Functionality
- **WhatsApp Integration**: Seamless integration with WhatsApp via Twilio API
- **AI-Powered Conversations**: Intelligent responses using OpenAI GPT-4
- **Bilingual Support**: Handles both Arabic and English conversations
- **Sales-Oriented**: Persuasive, professional persona focused on real estate sales
- **Automated Follow-ups**: Smart follow-up scheduling based on client engagement
- **Meeting Scheduling**: Easy meeting booking with calendar integration
- **Admin Notifications**: Real-time WhatsApp notifications for new leads and meetings

### Admin Dashboard
- **Client Management**: View and manage all client interactions
- **Conversation History**: Complete chat logs with all clients
- **Meeting Scheduler**: Schedule and track meetings
- **Agent Customization**: Customize agent name and company details
- **Analytics**: Dashboard with key metrics and statistics
- **Manual Messaging**: Send manual messages to clients when needed

## Technology Stack 🛠️

### Backend
- **Node.js** with Express.js
- **SQLite** database (easily upgradable to PostgreSQL)
- **OpenAI GPT-4** for AI responses
- **Twilio** for WhatsApp integration
- **Node-cron** for automated follow-ups

### Frontend
- **React** with Vite
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API calls
- **Recharts** for data visualization
- **Moment.js** for date handling

## Installation 📦

### Prerequisites
- Node.js 18+ installed
- Twilio account with WhatsApp Business API access
- OpenAI API key

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from the example:
```bash
cp .env.example .env
```

4. Configure your `.env` file with your credentials:
```env
# Server Configuration
PORT=3001
NODE_ENV=development

# Twilio WhatsApp Configuration
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
ADMIN_WHATSAPP_NUMBER=whatsapp:+201234567890

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key

# Agent Configuration
AGENT_NAME=Omar Abdelaziz
COMPANY_NAME=Town Capital
```

5. Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## WhatsApp Integration Setup 📱

### Twilio Configuration

1. **Create a Twilio Account**
   - Go to [twilio.com](https://www.twilio.com)
   - Sign up for a free account
   - Verify your phone number

2. **Enable WhatsApp Sandbox**
   - Navigate to Messaging > Try it out > Send a WhatsApp message
   - Follow the instructions to join your sandbox
   - Note your sandbox number (e.g., `whatsapp:+14155238886`)

3. **Configure Webhook**
   - In the WhatsApp sandbox settings, set the webhook URL:
   ```
   http://your-server-url:3001/webhook/whatsapp
   ```
   - For local development, use ngrok:
   ```bash
   ngrok http 3001
   ```
   - Use the ngrok URL as your webhook

4. **Get API Credentials**
   - Go to Account > API keys & tokens
   - Copy your Account SID and Auth Token
   - Add them to your `.env` file

### Production Deployment

For production use:
1. Apply for WhatsApp Business API access through Twilio
2. Get your business verified
3. Deploy your backend to a production server (AWS, Heroku, DigitalOcean, etc.)
4. Update webhook URL to your production domain
5. Configure proper SSL/TLS certificates

## Usage Guide 📖

### For Administrators

1. **Access Dashboard**
   - Open `http://localhost:3000` in your browser
   - Navigate through different sections using the sidebar

2. **Customize Agent**
   - Go to Settings
   - Update agent name and company name
   - Changes apply immediately to new conversations

3. **View Clients**
   - Go to Clients section
   - Click on any client to view conversation history
   - Send manual messages when needed

4. **Schedule Meetings**
   - Go to Meetings section
   - Click "Schedule Meeting"
   - Select client, type, date/time
   - Client receives automatic confirmation via WhatsApp

5. **Monitor Conversations**
   - Go to Conversations section
   - Filter by sender (client/agent)
   - Review all interactions

### For Clients

Clients interact with the chatbot via WhatsApp:

1. **Start Conversation**
   - Send a message to your Twilio WhatsApp number
   - The AI agent responds automatically

2. **Ask Questions**
   - Inquire about properties, prices, locations
   - Ask about payment plans and financing
   - Request property viewings

3. **Schedule Meetings**
   - Express interest in viewing properties
   - Agent will offer to schedule a meeting
   - Confirm date and time

4. **Receive Follow-ups**
   - Automatic follow-up messages after 24 hours
   - Reminders about scheduled meetings
   - Updates on new properties

## API Endpoints 🔌

### Dashboard API (`/api`)

- `GET /api/settings` - Get agent settings
- `PUT /api/settings` - Update agent settings
- `GET /api/clients` - Get all clients
- `GET /api/clients/:id` - Get client details
- `PUT /api/clients/:id` - Update client
- `DELETE /api/clients/:id` - Delete client
- `GET /api/conversations` - Get all conversations
- `GET /api/conversations/client/:clientId` - Get client conversations
- `GET /api/meetings` - Get all meetings
- `GET /api/meetings/upcoming` - Get upcoming meetings
- `POST /api/meetings` - Create meeting
- `PUT /api/meetings/:id/status` - Update meeting status
- `DELETE /api/meetings/:id` - Delete meeting
- `GET /api/followups` - Get all follow-ups
- `GET /api/followups/pending` - Get pending follow-ups
- `POST /api/messages/send` - Send manual message
- `GET /api/stats` - Get dashboard statistics

### Webhook (`/webhook`)

- `POST /webhook/whatsapp` - WhatsApp message webhook
- `GET /webhook/whatsapp` - Webhook verification

## Database Schema 💾

### Tables

1. **clients**
   - id, phone_number, name, email, preferences, created_at, updated_at

2. **conversations**
   - id, client_id, message, sender, timestamp

3. **meetings**
   - id, client_id, meeting_type, scheduled_date, status, notes, created_at

4. **follow_ups**
   - id, client_id, scheduled_date, message, status, created_at

5. **agent_settings**
   - id, agent_name, company_name, updated_at

## AI Chatbot Behavior 🤖

The AI agent is configured with:

- **Professional Persona**: Friendly, enthusiastic, and persuasive
- **Real Estate Expertise**: Knowledge of Egyptian market and properties
- **Sales Focus**: Guides clients toward property purchases
- **Bilingual**: Responds in Arabic or English based on client's language
- **Context-Aware**: Remembers conversation history
- **Intent Recognition**: Identifies client needs and interests
- **Automated Actions**: Schedules follow-ups and meetings automatically

## Automated Features ⚡

### Follow-up System
- Runs every 30 minutes via cron job
- Sends pending follow-ups automatically
- Schedules new follow-ups based on engagement
- Tracks follow-up status (pending/sent/failed)

### Admin Notifications
- New client interactions
- Meeting schedules
- Client disinterest alerts
- Sent directly to admin's WhatsApp

### Meeting Reminders
- Automatic reminders before meetings
- Confirmation messages to clients
- Status tracking (scheduled/completed/cancelled)

## Security & Privacy 🔒

- Client data stored securely in SQLite database
- Environment variables for sensitive credentials
- No hardcoded API keys or tokens
- CORS enabled for frontend-backend communication
- Input validation on all endpoints
- Compliant with data protection standards

## Troubleshooting 🔧

### Common Issues

1. **WhatsApp messages not received**
   - Check Twilio credentials in `.env`
   - Verify webhook URL is accessible
   - Check Twilio console for error logs

2. **AI not responding**
   - Verify OpenAI API key is valid
   - Check API usage limits
   - Review backend console for errors

3. **Database errors**
   - Ensure SQLite is installed
   - Check file permissions for database.sqlite
   - Delete database file to reset (will lose data)

4. **Frontend not connecting to backend**
   - Verify backend is running on port 3001
   - Check CORS configuration
   - Review browser console for errors

## Development 👨‍💻

### Running in Development Mode

Backend with auto-reload:
```bash
cd backend
npm run dev
```

Frontend with hot reload:
```bash
cd frontend
npm run dev
```

### Building for Production

Frontend build:
```bash
cd frontend
npm run build
```

The build output will be in `frontend/dist/`

## Future Enhancements 🚀

Potential improvements:
- [ ] Google Calendar integration for meetings
- [ ] Property database integration
- [ ] Image/video sharing via WhatsApp
- [ ] Multi-agent support
- [ ] Advanced analytics and reporting
- [ ] CRM integration
- [ ] Email notifications
- [ ] Voice message support
- [ ] Property recommendation engine
- [ ] Payment gateway integration

## Support 💬

For issues or questions:
- Check the troubleshooting section
- Review Twilio and OpenAI documentation
- Contact Town Capital technical support

## License 📄

MIT License - Feel free to modify and use for your real estate business.

## Credits 👏

Built with:
- OpenAI GPT-4
- Twilio WhatsApp API
- React & Tailwind CSS
- Node.js & Express

---

**Town Capital** - Transforming Real Estate Sales with AI 🏡✨
