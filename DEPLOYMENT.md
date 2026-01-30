# Deployment Guide - Circular Economy Marketplace

This guide covers deploying the Circular Economy Marketplace to production using Vercel, MongoDB Atlas, and other cloud services.

## 🚀 Quick Deployment Checklist

- [ ] MongoDB Atlas cluster setup
- [ ] Environment variables configured
- [ ] Vercel deployment
- [ ] Cloudinary setup (optional)
- [ ] Twilio SMS setup (optional)
- [ ] Domain configuration
- [ ] SSL certificate
- [ ] Performance testing

## 📋 Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **MongoDB Atlas**: Create account at [mongodb.com/atlas](https://mongodb.com/atlas)
3. **GitHub Repository**: Code pushed to GitHub
4. **Cloudinary Account**: For image uploads (optional)
5. **Twilio Account**: For SMS notifications (optional)

## 🗄️ Database Setup (MongoDB Atlas)

### 1. Create MongoDB Atlas Cluster

```bash
# 1. Go to MongoDB Atlas (https://mongodb.com/atlas)
# 2. Create new project: "circular-economy-marketplace"
# 3. Build a cluster (choose M0 Sandbox for free tier)
# 4. Choose cloud provider and region (preferably Mumbai/Singapore for India)
# 5. Create cluster name: "circular-economy-cluster"
```

### 2. Configure Database Access

```bash
# 1. Go to Database Access
# 2. Add new database user
# 3. Username: circulareconomy
# 4. Password: Generate secure password
# 5. Database User Privileges: Read and write to any database
```

### 3. Configure Network Access

```bash
# 1. Go to Network Access
# 2. Add IP Address
# 3. Allow access from anywhere: 0.0.0.0/0 (for Vercel)
# 4. Or add specific Vercel IP ranges for better security
```

### 4. Get Connection String

```bash
# 1. Go to Clusters
# 2. Click "Connect"
# 3. Choose "Connect your application"
# 4. Copy connection string
# Example: mongodb+srv://circulareconomy:<password>@circular-economy-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

### 5. Create Database and Collections

```javascript
// Connect to MongoDB and create collections
use circular-economy

// Create collections with validation
db.createCollection("users")
db.createCollection("materials")
db.createCollection("transactions")
db.createCollection("notifications")

// Create indexes for better performance
db.users.createIndex({ "email": 1 }, { unique: true })
db.users.createIndex({ "role": 1 })
db.users.createIndex({ "location.lat": 1, "location.lng": 1 })

db.materials.createIndex({ "type": 1 })
db.materials.createIndex({ "status": 1 })
db.materials.createIndex({ "generatorId": 1 })
db.materials.createIndex({ "location.lat": 1, "location.lng": 1 })
db.materials.createIndex({ "createdAt": -1 })

db.transactions.createIndex({ "buyerId": 1 })
db.transactions.createIndex({ "sellerId": 1 })
db.transactions.createIndex({ "status": 1 })

db.notifications.createIndex({ "userId": 1 })
db.notifications.createIndex({ "read": 1 })
```

## ☁️ Cloudinary Setup (Optional)

### 1. Create Cloudinary Account

```bash
# 1. Go to https://cloudinary.com
# 2. Sign up for free account
# 3. Go to Dashboard
# 4. Note down: Cloud Name, API Key, API Secret
```

### 2. Configure Upload Settings

```javascript
// In Cloudinary dashboard:
// 1. Go to Settings > Upload
// 2. Enable unsigned uploads (for client-side uploads)
// 3. Create upload preset: "circular-economy-materials"
// 4. Set folder: "materials"
// 5. Set transformations: Auto quality, Auto format
```

## 📱 Twilio Setup (Optional)

### 1. Create Twilio Account

```bash
# 1. Go to https://twilio.com
# 2. Sign up and verify phone number
# 3. Go to Console Dashboard
# 4. Note down: Account SID, Auth Token
# 5. Get a Twilio phone number
```

### 2. Configure SMS Settings

```javascript
// In Twilio Console:
// 1. Go to Phone Numbers > Manage > Active numbers
// 2. Configure webhook URLs for incoming messages
// 3. Set up messaging service (optional)
// 4. Configure sender ID for India (optional)
```

## 🚀 Vercel Deployment

### 1. Connect Repository

```bash
# Option 1: Vercel CLI
npm i -g vercel
vercel login
vercel --prod

# Option 2: Vercel Dashboard
# 1. Go to vercel.com/dashboard
# 2. Click "New Project"
# 3. Import from GitHub
# 4. Select repository: circular-economy-marketplace
```

### 2. Configure Build Settings

```javascript
// Vercel will auto-detect Next.js settings:
// Build Command: npm run build
// Output Directory: .next
// Install Command: npm install
// Development Command: npm run dev
```

### 3. Environment Variables

```bash
# In Vercel Dashboard > Settings > Environment Variables
# Add all variables from .env.example:

MONGODB_URI=mongodb+srv://circulareconomy:PASSWORD@circular-economy-cluster.xxxxx.mongodb.net/circular-economy?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-minimum-32-characters-long
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=+1234567890
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

### 4. Deploy

```bash
# Automatic deployment on git push
git add .
git commit -m "Deploy to production"
git push origin main

# Manual deployment
vercel --prod
```

## 🌐 Custom Domain Setup

### 1. Add Domain in Vercel

```bash
# 1. Go to Vercel Dashboard > Project > Settings > Domains
# 2. Add custom domain: circularmarket.in
# 3. Configure DNS records as shown
```

### 2. DNS Configuration

```bash
# Add these DNS records in your domain provider:
# Type: CNAME, Name: www, Value: cname.vercel-dns.com
# Type: A, Name: @, Value: 76.76.19.61 (Vercel IP)
# Type: A, Name: @, Value: 76.76.19.62 (Vercel IP)
```

## 📊 Performance Optimization

### 1. Database Optimization

```javascript
// Add these indexes for better performance
db.materials.createIndex({ 
  "title": "text", 
  "description": "text" 
}, { 
  name: "search_index" 
})

db.materials.createIndex({ 
  "location.lat": 1, 
  "location.lng": 1 
}, { 
  name: "geo_index" 
})
```

### 2. Vercel Configuration

```javascript
// vercel.json
{
  "functions": {
    "src/app/api/**/*.ts": {
      "maxDuration": 30
    }
  },
  "headers": [
    {
      "source": "/api/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "s-maxage=60, stale-while-revalidate"
        }
      ]
    }
  ]
}
```

### 3. Image Optimization

```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['res.cloudinary.com'],
    formats: ['image/webp', 'image/avif'],
  },
  experimental: {
    serverActions: true,
  },
  // Enable compression
  compress: true,
  // Enable SWC minification
  swcMinify: true,
}

module.exports = nextConfig
```

## 🔒 Security Configuration

### 1. Environment Security

```bash
# Never commit these to git:
.env.local
.env.production

# Use Vercel's environment variables
# Enable "Encrypted" for sensitive values
```

### 2. CORS Configuration

```javascript
// src/middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Add security headers
  const response = NextResponse.next()
  
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('Referrer-Policy', 'origin-when-cross-origin')
  
  return response
}
```

### 3. Rate Limiting

```javascript
// Implement rate limiting for API routes
// Use Vercel's Edge Config or external service like Upstash
```

## 📈 Monitoring & Analytics

### 1. Vercel Analytics

```bash
# Enable in Vercel Dashboard > Analytics
# Provides page views, performance metrics
```

### 2. Error Monitoring

```javascript
// Add Sentry or similar service
npm install @sentry/nextjs

// sentry.client.config.js
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
});
```

### 3. Database Monitoring

```bash
# MongoDB Atlas provides built-in monitoring
# Set up alerts for:
# - High connection count
# - Slow queries
# - Storage usage
```

## 🧪 Testing in Production

### 1. Smoke Tests

```bash
# Test critical paths:
curl https://your-domain.com/api/health
curl -X POST https://your-domain.com/api/auth/login
```

### 2. Load Testing

```javascript
// Use tools like:
// - Artillery.io
// - k6
// - Apache Bench

// Example artillery test
artillery quick --count 10 --num 5 https://your-domain.com
```

### 3. Database Performance

```javascript
// Monitor slow queries in MongoDB Atlas
// Check index usage
db.materials.find().explain("executionStats")
```

## 🔄 Backup & Recovery

### 1. Database Backup

```bash
# MongoDB Atlas automatic backups
# Configure backup schedule in Atlas dashboard
# Test restore procedures regularly
```

### 2. Code Backup

```bash
# Git repository serves as code backup
# Consider multiple remotes for redundancy
git remote add backup https://github.com/backup/repo.git
```

## 📱 Mobile App Considerations

### 1. PWA Configuration

```javascript
// next.config.js - Enable PWA
const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
})

module.exports = withPWA({
  // ... other config
})
```

### 2. App Store Deployment

```bash
# For native mobile apps:
# 1. Use React Native or Flutter
# 2. Share API endpoints
# 3. Implement deep linking
# 4. Configure push notifications
```

## 🚨 Troubleshooting

### Common Issues

1. **Build Failures**
   ```bash
   # Check build logs in Vercel dashboard
   # Verify all dependencies are in package.json
   # Check TypeScript errors
   ```

2. **Database Connection Issues**
   ```bash
   # Verify MongoDB URI format
   # Check network access whitelist
   # Verify database user permissions
   ```

3. **Environment Variables**
   ```bash
   # Ensure all required variables are set
   # Check variable names match exactly
   # Verify sensitive values are encrypted
   ```

4. **Performance Issues**
   ```bash
   # Check database indexes
   # Monitor API response times
   # Optimize images and assets
   ```

## 📞 Support & Maintenance

### 1. Monitoring Setup

```bash
# Set up alerts for:
# - Application errors
# - Database performance
# - API response times
# - User authentication issues
```

### 2. Regular Maintenance

```bash
# Weekly tasks:
# - Review error logs
# - Check database performance
# - Update dependencies
# - Backup verification

# Monthly tasks:
# - Security updates
# - Performance optimization
# - User feedback review
# - Feature usage analysis
```

### 3. Scaling Considerations

```bash
# When to scale:
# - Database connections > 80%
# - API response time > 2s
# - Storage usage > 80%
# - User complaints about performance

# Scaling options:
# - Upgrade MongoDB Atlas tier
# - Implement caching (Redis)
# - Use CDN for static assets
# - Database sharding for large datasets
```

---

## 🎉 Deployment Complete!

Your Circular Economy Marketplace is now live! 

**Next Steps:**
1. Test all functionality in production
2. Set up monitoring and alerts
3. Create user documentation
4. Plan marketing and user acquisition
5. Gather feedback and iterate

**Production URLs:**
- Main App: https://your-domain.com
- API Health: https://your-domain.com/api/health
- Admin Dashboard: https://your-domain.com/dashboard

**Support:**
- Documentation: README.md
- Issues: GitHub Issues
- Email: support@your-domain.com

---

*Built with ❤️ for a sustainable India* 🇮🇳