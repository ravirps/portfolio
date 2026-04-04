/**
 * Gmail Organizer Backend - Example Server
 * 
 * This is a standalone Express server that handles Gmail API operations.
 * Run this in a separate directory/repository.
 * 
 * Setup:
 * 1. mkdir gmail-organizer-backend && cd gmail-organizer-backend
 * 2. npm init -y
 * 3. npm install express cors googleapis dotenv
 * 4. Copy this file as server.js
 * 5. node server.js
 * 
 * The backend will run on http://localhost:5000
 */

const express = require('express');
const cors = require('cors');
const { google } = require('googleapis');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:8800',
  credentials: true,
}));
app.use(express.json());

// Helper: Create Gmail client with access token
function getGmailClient(accessToken) {
  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({ access_token: accessToken });
  return google.gmail({ version: 'v1', auth: oauth2Client });
}

// Helper: Extract access token from Authorization header
function getAccessToken(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.replace('Bearer ', '');
}

// GET /gmail/labels - Fetch all Gmail labels
app.get('/gmail/labels', async (req, res) => {
  try {
    const accessToken = getAccessToken(req);
    if (!accessToken) {
      return res.status(401).json({ error: 'No access token provided' });
    }

    const gmail = getGmailClient(accessToken);
    const response = await gmail.users.labels.list({ userId: 'me' });
    
    const labels = response.data.labels || [];
    res.json(labels);
  } catch (error) {
    console.error('Error fetching labels:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// POST /gmail/labels - Create a new Gmail label
app.post('/gmail/labels', async (req, res) => {
  try {
    const accessToken = getAccessToken(req);
    if (!accessToken) {
      return res.status(401).json({ error: 'No access token provided' });
    }

    const { name } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Label name is required' });
    }

    const gmail = getGmailClient(accessToken);
    const response = await gmail.users.labels.create({
      userId: 'me',
      requestBody: {
        name: name.trim(),
        labelListVisibility: 'labelShow',
        messageListVisibility: 'show',
      },
    });
    
    res.json(response.data);
  } catch (error) {
    console.error('Error creating label:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// GET /gmail/messages - Fetch Gmail messages with optional query
app.get('/gmail/messages', async (req, res) => {
  try {
    const accessToken = getAccessToken(req);
    if (!accessToken) {
      return res.status(401).json({ error: 'No access token provided' });
    }

    const query = (req.query.q && String(req.query.q).trim()) || 'in:inbox';
    const maxResults = Math.min(parseInt(req.query.maxResults) || 50, 100);

    const gmail = getGmailClient(accessToken);
    
    // Gmail returns messages in reverse chronological order (newest first)
    const listResponse = await gmail.users.messages.list({
      userId: 'me',
      q: query,
      maxResults,
    });

    if (!listResponse.data.messages || listResponse.data.messages.length === 0) {
      return res.json([]);
    }

    // Then, get full message details (in parallel for performance)
    const messages = await Promise.all(
      listResponse.data.messages.map(async (msg) => {
        try {
          const fullMsg = await gmail.users.messages.get({
            userId: 'me',
            id: msg.id,
            format: 'metadata',
            metadataHeaders: ['From', 'Subject', 'Date'],
          });

          const headers = fullMsg.data.payload.headers || [];
          const from = headers.find(h => h.name === 'From')?.value || '';
          const subject = headers.find(h => h.name === 'Subject')?.value || '';
          const date = headers.find(h => h.name === 'Date')?.value || '';

          return {
            id: fullMsg.data.id,
            threadId: fullMsg.data.threadId,
            labelIds: fullMsg.data.labelIds || [],
            snippet: fullMsg.data.snippet || '',
            from,
            subject,
            date,
          };
        } catch (err) {
          console.error(`Error fetching message ${msg.id}:`, err.message);
          return null;
        }
      })
    );

    // Filter out any failed fetches
    const validMessages = messages.filter(m => m !== null);
    res.json(validMessages);
  } catch (error) {
    console.error('Error fetching messages:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// POST /gmail/modify - Apply labels to messages (batch modify)
app.post('/gmail/modify', async (req, res) => {
  try {
    const accessToken = getAccessToken(req);
    if (!accessToken) {
      return res.status(401).json({ error: 'No access token provided' });
    }

    const { messageIds, addLabelIds } = req.body;
    
    if (!messageIds || !Array.isArray(messageIds) || messageIds.length === 0) {
      return res.status(400).json({ error: 'messageIds array is required' });
    }
    
    if (!addLabelIds || !Array.isArray(addLabelIds) || addLabelIds.length === 0) {
      return res.status(400).json({ error: 'addLabelIds array is required' });
    }

    const gmail = getGmailClient(accessToken);
    
    await gmail.users.messages.batchModify({
      userId: 'me',
      requestBody: {
        ids: messageIds,
        addLabelIds,
      },
    });

    res.json({ 
      success: true,
      modified: messageIds.length,
      message: `Applied labels to ${messageIds.length} message(s)`,
    });
  } catch (error) {
    console.error('Error modifying messages:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// POST /gmail/run-rules - Auto-categorize emails with custom rules
app.post('/gmail/run-rules', async (req, res) => {
  try {
    const accessToken = getAccessToken(req);
    if (!accessToken) {
      return res.status(401).json({ error: 'No access token provided' });
    }

    const { query, rules, maxResults: maxFromBody } = req.body;
    
    if (!rules || !Array.isArray(rules) || rules.length === 0) {
      return res.status(400).json({ error: 'rules array is required' });
    }

    const gmail = getGmailClient(accessToken);
    const q = (query && String(query).trim()) || 'in:inbox';
    const maxList = Math.min(Math.max(parseInt(maxFromBody, 10) || 100, 1), 500);

    // Newest first; inbox by default (read + unread unless the query adds is:unread)
    const listResponse = await gmail.users.messages.list({
      userId: 'me',
      q,
      maxResults: maxList,
    });

    if (!listResponse.data.messages || listResponse.data.messages.length === 0) {
      return res.json({
        success: true,
        totalProcessed: 0,
        totalMatched: 0,
        details: [],
      });
    }

    // Get full message details (including body snippet)
    const messages = await Promise.all(
      listResponse.data.messages.map(async (msg) => {
        try {
          const fullMsg = await gmail.users.messages.get({
            userId: 'me',
            id: msg.id,
            format: 'full',
          });

          const headers = fullMsg.data.payload.headers || [];
          const from = headers.find(h => h.name === 'From')?.value || '';
          const subject = headers.find(h => h.name === 'Subject')?.value || '';
          const body = fullMsg.data.snippet || '';

          return {
            id: fullMsg.data.id,
            from,
            subject,
            body,
          };
        } catch (err) {
          console.error(`Error fetching message ${msg.id}:`, err.message);
          return null;
        }
      })
    );

    const validMessages = messages.filter(m => m !== null);

    // Apply rules
    const ruleResults = [];
    let totalMatched = 0;
    const errors = [];

    for (const rule of rules) {
      try {
        // Find messages matching this rule
        const matchingMessages = validMessages.filter(msg => {
          const searchValue = rule.value.toLowerCase();
          
          switch (rule.condition) {
            case 'sender':
              return msg.from.toLowerCase().includes(searchValue);
            case 'subject':
              return msg.subject.toLowerCase().includes(searchValue);
            case 'contains':
              return msg.body.toLowerCase().includes(searchValue);
            default:
              return false;
          }
        });

        // Apply label to matching messages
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
          ruleId: rule.id || rule.labelId, // Use id if provided, fallback to labelId
          matched: matchingMessages.length,
          applied: matchingMessages.length,
        });
      } catch (err) {
        console.error(`Error applying rule ${rule.id || rule.labelId}:`, err.message);
        errors.push(`Rule "${rule.value}": ${err.message}`);
      }
    }

    res.json({
      success: true,
      totalProcessed: validMessages.length,
      totalMatched,
      details: ruleResults,
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (error) {
    console.error('Error running rules:', error.message);
    res.status(500).json({ 
      success: false,
      error: error.message,
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Gmail Organizer Backend is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Gmail Organizer Backend running on http://localhost:${PORT}`);
  console.log(`📧 Ready to handle Gmail API requests`);
});

module.exports = app;

