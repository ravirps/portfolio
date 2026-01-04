# Gmail Smart Organizer

A powerful, production-ready Gmail automation tool built with Next.js 15, TypeScript, and NextAuth v5.

## 🚀 Features

### 1. **Rules Manager**
Create custom rules to automatically categorize your emails:
- **From (Sender)**: Match emails from specific senders
- **Subject Contains**: Match emails with specific keywords in subject
- **Body Contains**: Match emails with specific keywords in body content

### 2. **Labels Manager**
Manage your Gmail labels:
- View all existing labels (system and custom)
- Create new labels on the fly
- Refresh labels list

### 3. **Manual Labeling**
Search and manually apply labels:
- Search emails with Gmail query syntax
- Bulk select emails
- Apply labels to selected emails
- Preview email details

### 4. **Auto-Categorize**
Run all your rules automatically:
- Apply rules to matching emails in bulk
- Real-time progress tracking
- Detailed results report
- Error handling

### 5. **Mock Mode**
Demo the application without connecting to Gmail:
- Toggle mock mode on/off
- Uses realistic mock data
- Perfect for portfolio demonstrations

## 🏗️ Architecture

```
┌─────────────────────────────────────┐
│         Next.js Frontend            │
│  (App Router + TypeScript + React)  │
│                                     │
│  ┌─────────────────────────────┐  │
│  │   NextAuth v5 (OAuth 2.0)   │  │
│  │   Google Sign-In with       │  │
│  │   Full Gmail Scopes         │  │
│  └─────────────────────────────┘  │
└──────────────┬──────────────────────┘
               │ HTTP Requests
               │ Authorization: Bearer <token>
               ▼
┌─────────────────────────────────────┐
│      Node.js Express Backend        │
│    (Gmail API Proxy Server)         │
│                                     │
│  ┌─────────────────────────────┐  │
│  │    Gmail API Client         │  │
│  │    - Labels CRUD            │  │
│  │    - Messages Fetch         │  │
│  │    - Batch Modify           │  │
│  │    - Rules Engine           │  │
│  └─────────────────────────────┘  │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│         Google Gmail API            │
│  (Official Google APIs)             │
└─────────────────────────────────────┘
```

### Why This Architecture?

1. **Security**: Access tokens and API keys never exposed to client
2. **Rate Limiting**: Backend can implement proper rate limiting
3. **Caching**: Backend can cache responses for better performance
4. **Transformation**: Backend can transform/enhance API responses
5. **Best Practices**: Clean separation of concerns

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **UI Library**: shadcn/ui (Radix UI primitives)
- **Authentication**: NextAuth v5 (auth.js)
- **Icons**: Lucide React
- **Notifications**: react-toastify
- **Storage**: localStorage (client-side)

### Backend (Required Separately)
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Google APIs**: googleapis npm package
- **CORS**: cors middleware

## 📋 Prerequisites

1. Node.js 18+ installed
2. Google Cloud Project with Gmail API enabled
3. OAuth 2.0 credentials from Google Cloud Console

## ⚙️ Quick Start

### 1. Frontend Setup

```bash
# Install dependencies (if not already done)
npm install

# Copy environment template
cp env.local.example .env.local

# Edit .env.local with your credentials
# NEXTAUTH_URL=http://localhost:8800
# NEXTAUTH_SECRET=<generate with: openssl rand -base64 32>
# GOOGLE_CLIENT_ID=<from Google Cloud Console>
# GOOGLE_CLIENT_SECRET=<from Google Cloud Console>
# NEXT_PUBLIC_BACKEND_URL=http://localhost:5000

# Start the development server
npm run dev
```

### 2. Backend Setup

See `GMAIL_ORGANIZER_SETUP.md` for complete backend setup instructions.

Quick backend server (create in separate directory):

```javascript
// server.js
const express = require('express');
const cors = require('cors');
const { google } = require('googleapis');

const app = express();
app.use(cors());
app.use(express.json());

// ... implement endpoints (see GMAIL_ORGANIZER_SETUP.md)

app.listen(5000, () => console.log('Backend on :5000'));
```

## 🔑 Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create/select project
3. Enable Gmail API
4. Create OAuth 2.0 Client ID:
   - Type: Web application
   - Authorized origins: `http://localhost:8800`
   - Redirect URIs: `http://localhost:8800/api/auth/callback/google`
5. Add required scopes in OAuth consent screen:
   - `https://www.googleapis.com/auth/gmail.readonly`
   - `https://www.googleapis.com/auth/gmail.modify`
   - `https://www.googleapis.com/auth/gmail.labels`

## 🎮 Usage

### Creating Rules

1. Navigate to **Rules Manager** tab
2. Click **Add Rule**
3. Select condition type (From/Subject/Contains)
4. Enter match value (e.g., `newsletter@example.com`)
5. Select label to apply
6. Click **Create Rule**

### Manual Labeling

1. Navigate to **Manual Labeling** tab
2. Enter search query (e.g., `from:example.com is:unread`)
3. Click **Search**
4. Select emails using checkboxes
5. Choose label from dropdown
6. Click **Apply to X Selected**

### Auto-Categorize

1. Navigate to **Auto-Categorize** tab
2. Enter search query (default: `in:inbox`)
3. Review active rules
4. Click **Run Auto-Categorization**
5. View progress and results

### Mock Mode

1. Click **Enable Mock Mode** (only shown when not signed in)
2. All features work with fake data
3. Perfect for demos without connecting Gmail

## 📁 File Structure

```
app/gmail-organizer/
├── components/
│   ├── AuthSection.tsx          # Google sign in/out UI
│   ├── RulesManager.tsx         # Create/edit/delete rules
│   ├── LabelsManager.tsx        # View/create labels
│   ├── ManualLabeler.tsx        # Search & manual labeling
│   └── AutoCategorizer.tsx      # Auto-run all rules
├── lib/
│   ├── api.ts                   # Backend API client
│   ├── storage.ts               # localStorage helpers
│   └── mock-data.ts             # Mock data for demo
├── types/
│   └── index.ts                 # TypeScript interfaces
└── page.tsx                     # Main page component

auth.config.ts                   # NextAuth configuration
auth.ts                          # NextAuth instance
middleware.ts                    # NextAuth middleware

types/
└── next-auth.d.ts              # NextAuth type extensions

components/ui/                   # shadcn/ui components
├── tabs.tsx
├── skeleton.tsx
├── progress.tsx
├── checkbox.tsx
├── table.tsx
└── ... (other UI components)
```

## 🔒 Security

- ✅ OAuth 2.0 for secure authentication
- ✅ Access tokens passed in Authorization headers
- ✅ All Gmail API calls proxied through backend
- ✅ No API keys exposed to client
- ✅ CORS configured for your domain only
- ✅ Minimal scopes (only what's needed)

## 🐛 Troubleshooting

### Not Authenticated
- Verify `NEXTAUTH_SECRET` is set
- Check Google OAuth credentials
- Confirm redirect URIs match exactly

### Backend Connection Failed
- Ensure backend is running on port 5000
- Check `NEXT_PUBLIC_BACKEND_URL` is correct
- Verify CORS is enabled

### Gmail API Errors
- Enable Gmail API in Google Cloud Console
- Verify OAuth scopes are granted
- Try mock mode first to test UI

## 📊 API Endpoints (Backend)

All endpoints require `Authorization: Bearer <access_token>` header.

### GET `/gmail/labels`
Returns list of all Gmail labels.

### POST `/gmail/labels`
Create a new label.
```json
{ "name": "My Label" }
```

### GET `/gmail/messages?q=<query>&maxResults=<n>`
Fetch messages matching query.

### POST `/gmail/modify`
Apply labels to messages.
```json
{
  "messageIds": ["msg1", "msg2"],
  "addLabelIds": ["Label_1"]
}
```

### POST `/gmail/run-rules`
Run auto-categorization rules.
```json
{
  "query": "in:inbox",
  "rules": [
    {
      "id": "rule1",
      "condition": "sender",
      "value": "example@test.com",
      "labelId": "Label_1"
    }
  ]
}
```

## 🚀 Production Deployment

### Frontend (Vercel/Netlify)
1. Set environment variables in platform
2. Update `NEXTAUTH_URL` to production URL
3. Update Google OAuth redirect URIs

### Backend (Railway/Render)
1. Deploy Express server
2. Update `NEXT_PUBLIC_BACKEND_URL` in frontend
3. Configure CORS for production domain

## 📝 License

This is a portfolio project. Feel free to use as reference.

## 🤝 Contributing

This is a personal portfolio project, but suggestions are welcome!

## 📧 Contact

For questions or issues, please check the main setup guide (`GMAIL_ORGANIZER_SETUP.md`).

