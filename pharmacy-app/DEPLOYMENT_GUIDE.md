# Deployment Guide - Pharmacy App

## Step 1: Set Up MongoDB Atlas (Database)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a new project
4. Create a cluster (M0 Free tier)
5. Wait for cluster to deploy (~10 minutes)
6. Click "Connect" → "Drivers" → Copy connection string
7. Save this connection string, you'll need it later (format: `mongodb+srv://username:password@cluster.mongodb.net/pharmacy?retryWrites=true&w=majority`)

## Step 2: Prepare Your Code for Production

✅ Already done - I've updated your backend files

## Step 3: Deploy Backend to Heroku

### Install Heroku CLI
1. Download from: https://devcenter.heroku.com/articles/heroku-cli
2. Install and login: `heroku login`

### Deploy
```bash
# From your pharmacy-app/backend directory
cd backend

# Create Heroku app
heroku create your-pharmacy-api

# Set environment variables
heroku config:set MONGODB_URI="your_mongodb_connection_string"
heroku config:set JWT_SECRET="your_secret_key_here"

# Deploy
git push heroku main
# OR if using different branch: git push heroku your-branch:main

# View logs
heroku logs --tail
```

Your backend will be available at: `https://your-pharmacy-api.herokuapp.com`

## Step 4: Update Frontend API URL

Update `frontend/src/` files to use your Heroku backend URL instead of localhost:5000

## Step 5: Deploy Frontend to Heroku

```bash
# From your pharmacy-app/frontend directory
cd frontend

# Build the app
npm run build

# Create Heroku app for frontend
heroku create your-pharmacy-app

# Deploy
git push heroku main
```

## Environment Variables Needed

### Backend (.env file)
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/pharmacy?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=production
```

### Frontend (.env file)
```
VITE_API_URL=https://your-pharmacy-api.herokuapp.com
```

## Alternative: Deploy Both on One Heroku App

You can serve frontend from the same Heroku app:
1. Frontend builds to `backend/public`
2. Backend serves static files
3. Single deployment

Would you like me to set this up instead?

## Troubleshooting

- **MongoDB connection error**: Check connection string format
- **CORS errors**: Update frontend URL in backend CORS settings
- **Port issues**: Heroku assigns PORT via environment variable (already configured)
- **Logs**: Use `heroku logs --tail` to debug
