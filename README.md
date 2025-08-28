# COSMOS Mail Bridge

A lightweight Node.js service that allows COSMOS-GLOBE GPT to send emails via Gmail OAuth2.

## 🚀 Deployment (Render)
1. Create a new **Web Service** on Render.
2. Upload this repo.
3. Set **Environment Variables**:
   - X_API_KEY
   - GMAIL_CLIENT_ID
   - GMAIL_CLIENT_SECRET
   - GMAIL_REDIRECT_URI = https://developers.google.com/oauthplayground
   - GMAIL_REFRESH_TOKEN
   - SENDER_EMAIL
   - PORT = 8787
4. Deploy → Render will give you a URL like `https://cosmos-mail-bridge.onrender.com`.
5. Update `gpt-email-action-openapi.yml` with this URL.

## 🔗 Endpoints
- GET /health
- POST /send

## ✅ Security
- Protects API with X-API-Key
- Uses Gmail OAuth2