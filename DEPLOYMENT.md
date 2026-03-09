# Deployment Instructions for Global Travel Data Visualization

## Prerequisites

1. A MySQL database (e.g., PlanetScale, AWS RDS, or any MySQL-compatible database)
2. Google Gemini API key
3. Vercel account

## Database Setup

1. Create a MySQL database with your preferred provider

2. Run the SQL schema to create required tables:
   ```sql
   -- Execute the contents of scripts/create-tables.sql
   ```

   This creates three tables:
   - `users` - User authentication data
   - `login_history` - Login tracking with IP and device info
   - `chat_history` - AI chat conversation storage

## Environment Variables

Create a `.env.local` file (or set in Vercel dashboard) with:

```env
# Google Gemini AI
GEMINI_API_KEY=your_gemini_api_key_here

# MySQL Database Configuration
DB_HOST=your_database_host
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
DB_PORT=3306
```

## Getting API Keys

### Google Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API key"
4. Copy the key and set it as `GEMINI_API_KEY`

## Deploying to Vercel

### Option 1: Deploy via v0
1. Click the "Publish" button in v0
2. Connect to your Vercel account
3. Add environment variables in project settings

### Option 2: Deploy via CLI
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts
4. Add environment variables: `vercel env add`

### Option 3: Deploy via GitHub
1. Push code to a GitHub repository
2. Import the repo in Vercel dashboard
3. Configure environment variables
4. Deploy

## API Endpoints

### POST /api/signup
Create a new user account.
```json
{
  "username": "string",
  "email": "string",
  "password": "string"
}
```

### POST /api/login
Authenticate user and record login history.
```json
{
  "email": "string",
  "password": "string"
}
```

### POST /api/chat
Send a message to the AI chatbot.
```json
{
  "message": "string",
  "user_id": "number"
}
```

### GET /api/chat?user_id=<id>
Retrieve chat history for a user.

## Security Notes

- Passwords are hashed using bcrypt with 12 salt rounds
- Login attempts are logged with IP address and device info
- All API routes include proper error handling
- Input validation is performed on all endpoints

## Troubleshooting

1. **Database connection errors**: Verify DB_HOST, DB_USER, DB_PASSWORD, and DB_NAME are correct
2. **Gemini API errors**: Ensure GEMINI_API_KEY is valid and has quota remaining
3. **Build errors**: Run `pnpm install` to ensure all dependencies are installed
