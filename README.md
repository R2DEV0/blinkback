# ⚡ BlinkBack - SMS Reminder App

A modern reminder app that lets you set and manage reminders via text message or a web dashboard. Built with Next.js, Supabase, and Twilio.

![BlinkBack](https://via.placeholder.com/800x400/1a1a2e/8b5cf6?text=BlinkBack+SMS+Reminders)

## Features

- 📱 **Text-to-Remind**: Create reminders by texting natural language like "Buy milk tomorrow 9am"
- 🖥️ **Web Dashboard**: Beautiful dashboard to view, create, edit, and delete reminders
- ⏰ **Hourly Delivery**: Reminders are sent on the hour for consistent timing
- 🔄 **SMS Commands**: Full feature parity between SMS and dashboard
- 🌍 **Timezone Support**: Set your timezone for accurate reminder times
- 🆓 **No Account Needed**: Just use your phone number - no passwords!

## SMS Commands

| Command | Example | Description |
|---------|---------|-------------|
| `[text] [time]` | `Buy milk tomorrow 9am` | Create a reminder |
| `LIST` | `LIST` | View all pending reminders |
| `DELETE [#]` | `DELETE 1` | Delete reminder by number |
| `EDIT [#] [text]` | `EDIT 1 Buy eggs Friday` | Edit a reminder |
| `SET timezone [zone]` | `SET timezone America/Chicago` | Change timezone |
| `HELP` | `HELP` | Show available commands |

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **SMS**: Twilio
- **Hosting**: Netlify
- **Cron**: Netlify Scheduled Functions

## Setup

### 1. Clone and Install

```bash
git clone <your-repo>
cd blinkback
npm install
```

### 2. Set Up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the contents of `database/schema.sql`
3. Copy your project URL and keys from Settings > API

### 3. Set Up Twilio

1. Create an account at [twilio.com](https://twilio.com)
2. Buy a phone number (~$1/month)
3. Copy your Account SID, Auth Token, and Phone Number
4. Set the webhook URL in Twilio Console:
   - Go to Phone Numbers > Manage > Active Numbers
   - Click your number
   - Under Messaging, set "When a message comes in" to:
     `https://your-app.netlify.app/api/webhooks/twilio` (POST)

### 4. Environment Variables

Copy `env.example` to `.env.local` and fill in your values:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_KEY=your-service-role-key

# Twilio
TWILIO_ACCOUNT_SID=your-account-sid
TWILIO_AUTH_TOKEN=your-auth-token
TWILIO_PHONE_NUMBER=+1234567890

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deployment to Netlify

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo>
git push -u origin main
```

### 2. Deploy to Netlify

1. Go to [netlify.com](https://netlify.com) and sign in
2. Click "Add new site" > "Import an existing project"
3. Connect your GitHub repo
4. Build settings should auto-detect:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Add environment variables in Site Settings > Environment Variables
6. Deploy!

### 3. Update Twilio Webhook

Update your Twilio webhook URL to your Netlify URL:
`https://your-app.netlify.app/api/webhooks/twilio`

## Project Structure

```
blinkback/
├── app/
│   ├── api/
│   │   ├── reminders/          # CRUD for reminders
│   │   ├── users/              # User management
│   │   └── webhooks/twilio/    # SMS webhook handler
│   ├── dashboard/              # Dashboard pages
│   ├── help/                   # Help page
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Landing page
├── components/                 # React components
├── lib/                        # Utility functions
├── netlify/functions/          # Scheduled functions
├── database/                   # SQL schema
└── ...config files
```

## Cost Estimate

| Service | Cost |
|---------|------|
| Supabase | Free (up to 500MB, 50K MAU) |
| Twilio Phone Number | ~$1/month |
| Twilio SMS (US) | ~$0.0079/message |
| Netlify | Free (100 scheduled function runs/day) |

**Total: ~$1-5/month** for personal use

## Development

```bash
# Run dev server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```

## License

MIT

---

Built with ⚡ by BlinkBack

