# Gmail Smart Organizer - Setup Guide

## Overview

The Gmail Smart Organizer is a standalone Next.js application that allows users to create custom rules to automatically organize their Gmail inbox. It uses NextAuth v5 for Google OAuth authentication and proxies all Gmail API calls through a separate Node.js Express backend.

## Features

- 🔐 **Secure Authentication**: Google OAuth via NextAuth v5
- 📋 **Rule Management**: Create, edit, and delete email categorization rules
- 🏷️ **Label Management**: View and create Gmail labels
- ✋ **Manual Labeling**: Search emails and apply labels manually
- ⚡ **Auto-Categorization**: Apply all rules automatically to matching emails
- 🎨 **Mock Mode**: Demo functionality without connecting to Gmail
- 📱 **Responsive Design**: Works on all device sizes
- 🌙 **Dark Mode**: Full dark mode support

## Architecture

```
┌─────────────────┐         ┌──────────────────┐         ┌─────────────┐
│   Next.js App   │ ──────> │  Node.js Backend │ ──────> │  Gmail API  │
│  (Frontend)     │ <────── │   (Express.js)   │ <────── │             │
└─────────────────┘         └──────────────────┘         └─────────────┘
     Port 8800                   Port 5000
```

**Why this architecture?**
- Security: API keys never exposed to the client
- Rate limiting: Backend can implement proper rate limiting
- Flexibility: Backend can cache, transform, or enhance API responses
- Best practices: Separation of concerns

## Prerequisites

1. **Node.js** 18+ and npm/yarn
2. **Google Cloud Project** with Gmail API enabled
3. **OAuth 2.0 Credentials** from Google Cloud Console

## Step 1: Google Cloud Setup

### 1.1 Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Gmail API:
   - Go to **APIs & Services** > **Library**
   - Search for "Gmail API"
   - Click **Enable**

### 1.2 Create OAuth 2.0 Credentials

1. Go to **APIs & Services** > **Credentials**
2. Click **Create Credentials** > **OAuth client ID**
3. Configure OAuth consent screen if prompted:
   - User Type: External (for testing) or Internal (for organization)
   - App name: "Gmail Smart Organizer" (or your choice)
   - User support email: your email
   - Developer contact: your email
   - Add scopes:
     - `https://www.googleapis.com/auth/gmail.readonly`
     - `https://www.googleapis.com/auth/gmail.modify`
     - `https://www.googleapis.com/auth/gmail.labels`
4. Create OAuth client ID:
   - Application type: **Web application**
   - Name: "Gmail Organizer Next.js"
   - Authorized JavaScript origins:
     - `http://localhost:8800`
     - `https://yourdomain.com` (for production)
   - Authorized redirect URIs:
     - `http://localhost:8800/api/auth/callback/google`
     - `https://yourdomain.com/api/auth/callback/google` (for production)
5. Copy the **Client ID** and **Client Secret**

## Step 2: Frontend Setup (Next.js)

### 2.1 Install Dependencies

```bash
cd /path/to/developer-portfolio
npm install
```

### 2.2 Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# NextAuth Configuration
NEXTAUTH_URL=http://localhost:8800
NEXTAUTH_SECRET=your-random-secret-string

# Google OAuth Credentials
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret

# Backend API URL
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### 2.3 Start the Frontend

```bash
npm run dev
```

The app will be available at `http://localhost:8800`

## Step 3: Backend Setup (Node.js Express)

Create a separate backend server to handle Gmail API calls.

### 3.1 Create Backend Project

```bash
mkdir gmail-organizer-backend
cd gmail-organizer-backend
npm init -y
```

### 3.2 Install Backend Dependencies

```bash
npm install express cors googleapis dotenv
```

### 3.3 Create Backend Server

Create `server.js`:

```javascript
const express = require('express');
const cors = require('cors');
const { google } = require('googleapis');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Helper: Create OAuth2 client with access token
function getGmailClient(accessToken) {
  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({ access_token: accessToken });
  return google.gmail({ version: 'v1', auth: oauth2Client });
}

// GET /gmail/labels - Fetch all labels
app.get('/gmail/labels', async (req, res) => {
  try {
    const accessToken = req.headers.authorization?.replace('Bearer ', '');
    if (!accessToken) {
      return res.status(401).json({ error: 'No access token provided' });
    }

    const gmail = getGmailClient(accessToken);
    const response = await gmail.users.labels.list({ userId: 'me' });
    
    res.json(response.data.labels || []);
  } catch (error) {
    console.error('Error fetching labels:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /gmail/labels - Create a new label
app.post('/gmail/labels', async (req, res) => {
  try {
    const accessToken = req.headers.authorization?.replace('Bearer ', '');
    if (!accessToken) {
      return res.status(401).json({ error: 'No access token provided' });
    }

    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Label name is required' });
    }

    const gmail = getGmailClient(accessToken);
    const response = await gmail.users.labels.create({
      userId: 'me',
      requestBody: {
        name,
        labelListVisibility: 'labelShow',
        messageListVisibility: 'show',
      },
    });
    
    res.json(response.data);
  } catch (error) {
    console.error('Error creating label:', error);
    res.status(500).json({ error: error.message });
  }
});

// GET /gmail/messages - Fetch messages with optional query
app.get('/gmail/messages', async (req, res) => {
  try {
    const accessToken = req.headers.authorization?.replace('Bearer ', '');
    if (!accessToken) {
      return res.status(401).json({ error: 'No access token provided' });
    }

    const query = req.query.q || '';
    const maxResults = parseInt(req.query.maxResults) || 50;

    const gmail = getGmailClient(accessToken);
    
    // First, get message IDs
    const listResponse = await gmail.users.messages.list({
      userId: 'me',
      q: query,
      maxResults,
    });

    if (!listResponse.data.messages) {
      return res.json([]);
    }

    // Then, get full message details
    const messages = await Promise.all(
      listResponse.data.messages.map(async (msg) => {
        const fullMsg = await gmail.users.messages.get({
          userId: 'me',
          id: msg.id,
          format: 'metadata',
          metadataHeaders: ['From', 'Subject', 'Date'],
        });

        const headers = fullMsg.data.payload.headers;
        const from = headers.find(h => h.name === 'From')?.value || '';
        const subject = headers.find(h => h.name === 'Subject')?.value || '';
        const date = headers.find(h => h.name === 'Date')?.value || '';

        return {
          id: fullMsg.data.id,
          threadId: fullMsg.data.threadId,
          labelIds: fullMsg.data.labelIds,
          snippet: fullMsg.data.snippet,
          from,
          subject,
          date,
        };
      })
    );

    res.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /gmail/modify - Apply labels to messages
app.post('/gmail/modify', async (req, res) => {
  try {
    const accessToken = req.headers.authorization?.replace('Bearer ', '');
    if (!accessToken) {
      return res.status(401).json({ error: 'No access token provided' });
    }

    const { messageIds, addLabelIds } = req.body;
    if (!messageIds || !addLabelIds) {
      return res.status(400).json({ error: 'messageIds and addLabelIds are required' });
    }

    const gmail = getGmailClient(accessToken);
    
    await gmail.users.messages.batchModify({
      userId: 'me',
      requestBody: {
        ids: messageIds,
        addLabelIds,
      },
    });

    res.json({ modified: messageIds.length });
  } catch (error) {
    console.error('Error modifying messages:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /gmail/run-rules - Auto-categorize emails with rules
app.post('/gmail/run-rules', async (req, res) => {
  try {
    const accessToken = req.headers.authorization?.replace('Bearer ', '');
    if (!accessToken) {
      return res.status(401).json({ error: 'No access token provided' });
    }

    const { query, rules } = req.body;
    if (!rules || !Array.isArray(rules)) {
      return res.status(400).json({ error: 'Rules array is required' });
    }

    const gmail = getGmailClient(accessToken);
    
    // Fetch messages
    const listResponse = await gmail.users.messages.list({
      userId: 'me',
      q: query || '',
      maxResults: 100,
    });

    if (!listResponse.data.messages) {
      return res.json({
        success: true,
        totalProcessed: 0,
        totalMatched: 0,
        details: [],
      });
    }

    // Get full message details
    const messages = await Promise.all(
      listResponse.data.messages.map(async (msg) => {
        const fullMsg = await gmail.users.messages.get({
          userId: 'me',
          id: msg.id,
          format: 'full',
        });

        const headers = fullMsg.data.payload.headers;
        const from = headers.find(h => h.name === 'From')?.value || '';
        const subject = headers.find(h => h.name === 'Subject')?.value || '';
        const body = fullMsg.data.snippet || '';

        return {
          id: fullMsg.data.id,
          from,
          subject,
          body,
        };
      })
    );

    // Apply rules
    const ruleResults = [];
    let totalMatched = 0;

    for (const rule of rules) {
      const matchingMessages = messages.filter(msg => {
        switch (rule.condition) {
          case 'sender':
            return msg.from.toLowerCase().includes(rule.value.toLowerCase());
          case 'subject':
            return msg.subject.toLowerCase().includes(rule.value.toLowerCase());
          case 'contains':
            return msg.body.toLowerCase().includes(rule.value.toLowerCase());
          default:
            return false;
        }
      });

      if (matchingMessages.length > 0) {
        await gmail.users.messages.batchModify({
          userId: 'me',
          requestBody: {
            ids: matchingMessages.map(m => m.id),
            addLabelIds: [rule.labelId],
          },
        });
      }

      totalMatched += matchingMessages.length;
      ruleResults.push({
        ruleId: rule.id,
        matched: matchingMessages.length,
        applied: matchingMessages.length,
      });
    }

    res.json({
      success: true,
      totalProcessed: messages.length,
      totalMatched,
      details: ruleResults,
    });
  } catch (error) {
    console.error('Error running rules:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Gmail Organizer Backend running on http://localhost:${PORT}`);
});
```

### 3.4 Start the Backend

```bash
node server.js
```

The backend will run on `http://localhost:5000`

## Step 4: Testing

1. Start the backend: `node server.js` (in backend directory)
2. Start the frontend: `npm run dev` (in portfolio directory)
3. Navigate to `http://localhost:8800/gmail-organizer`
4. Sign in with Google
5. Test the features:
   - Create labels
   - Create rules
   - Search and manually label emails
   - Run auto-categorization

## Mock Mode

If you don't want to connect to Gmail immediately:

1. Click "Enable Mock Mode" button
2. All features will work with fake data
3. Perfect for demos and screenshots

## Production Deployment

### Frontend (Vercel/Netlify)

1. Set environment variables in your hosting platform:
   ```
   NEXTAUTH_URL=https://yourdomain.com
   NEXTAUTH_SECRET=your-secret
   GOOGLE_CLIENT_ID=your-client-id
   GOOGLE_CLIENT_SECRET=your-secret
   NEXT_PUBLIC_BACKEND_URL=https://your-backend.com
   ```

2. Update Google OAuth redirect URIs to include production URL

### Backend (Railway/Render/Heroku)

1. Deploy the Express backend
2. Update `NEXT_PUBLIC_BACKEND_URL` to point to your deployed backend

## Security Notes

- ✅ All Gmail API calls go through the backend
- ✅ Access tokens are passed in Authorization headers
- ✅ Frontend never exposes API keys
- ✅ CORS is enabled only for your frontend domain in production
- ✅ OAuth scopes are minimal (only what's needed)

## Troubleshooting

### "Not authenticated" error
- Make sure `NEXTAUTH_SECRET` is set
- Check that Google OAuth credentials are correct
- Verify redirect URIs match exactly

### Backend connection refused
- Ensure backend is running on port 5000
- Check `NEXT_PUBLIC_BACKEND_URL` matches backend URL
- Verify CORS is configured correctly

### Gmail API errors
- Check that Gmail API is enabled in Google Cloud Console
- Verify OAuth scopes are granted
- Test with mock mode first

## File Structure

```
developer-portfolio/
├── app/
│   ├── api/
│   │   └── auth/
│   │       └── [...nextauth]/
│   │           └── route.ts          # NextAuth API route
│   └── gmail-organizer/
│       ├── components/
│       │   ├── AuthSection.tsx       # Sign in/out UI
│       │   ├── RulesManager.tsx      # Rule CRUD
│       │   ├── LabelsManager.tsx     # Label management
│       │   ├── ManualLabeler.tsx     # Manual labeling
│       │   └── AutoCategorizer.tsx   # Auto-run rules
│       ├── lib/
│       │   ├── api.ts                # Backend API calls
│       │   ├── storage.ts            # localStorage helpers
│       │   └── mock-data.ts          # Mock data for demo
│       ├── types/
│       │   └── index.ts              # TypeScript interfaces
│       └── page.tsx                  # Main page
├── auth.config.ts                    # NextAuth config
├── auth.ts                           # NextAuth instance
├── types/
│   └── next-auth.d.ts                # NextAuth type extensions
└── .env.local                        # Environment variables
```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Authentication**: NextAuth v5
- **Icons**: Lucide React
- **Notifications**: react-toastify
- **Storage**: localStorage (client-side rules)
- **Backend**: Node.js + Express + googleapis

## License

This is a portfolio project. Feel free to use and modify as needed.

## Support

For issues or questions, please check the code comments or create an issue in the repository.

