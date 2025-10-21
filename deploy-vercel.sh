#!/bin/bash

# AlgoCodeFort Vercel Deployment Script
# This script helps you deploy both frontend and backend to Vercel

set -e

echo "🚀 AlgoCodeFort Vercel Deployment"
echo "=================================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo -e "${RED}❌ Vercel CLI not found${NC}"
    echo "Install it with: npm install -g vercel"
    exit 1
fi

echo -e "${GREEN}✅ Vercel CLI found${NC}"
echo ""

# Ask which part to deploy
echo "What do you want to deploy?"
echo "1) Backend only"
echo "2) Frontend only"
echo "3) Both (backend first, then frontend)"
read -p "Enter your choice (1-3): " choice

case $choice in
    1)
        echo -e "${BLUE}📦 Deploying Backend...${NC}"
        cd backend
        
        echo ""
        echo "⚙️  Make sure you have set these environment variables in Vercel:"
        echo "   - ANTHROPIC_API_KEY"
        echo "   - CORS_ORIGIN (your frontend URL)"
        echo "   - NODE_ENV=production"
        echo ""
        read -p "Press Enter to continue..."
        
        vercel --prod
        
        echo -e "${GREEN}✅ Backend deployed!${NC}"
        ;;
        
    2)
        echo -e "${BLUE}🎨 Deploying Frontend...${NC}"
        cd frontend
        
        echo ""
        echo "⚙️  Make sure you have set these environment variables in Vercel:"
        echo "   - VITE_API_URL (your backend URL)"
        echo ""
        read -p "Press Enter to continue..."
        
        vercel --prod
        
        echo -e "${GREEN}✅ Frontend deployed!${NC}"
        ;;
        
    3)
        echo -e "${BLUE}📦 Deploying Backend first...${NC}"
        cd backend
        
        echo ""
        echo "⚙️  Backend Environment Variables:"
        echo "   - ANTHROPIC_API_KEY"
        echo "   - CORS_ORIGIN (leave blank for now, will update after frontend)"
        echo "   - NODE_ENV=production"
        echo ""
        read -p "Press Enter to continue..."
        
        vercel --prod
        BACKEND_URL=$(vercel --prod 2>&1 | grep -o 'https://[^ ]*' | head -1)
        
        echo -e "${GREEN}✅ Backend deployed at: $BACKEND_URL${NC}"
        echo ""
        
        cd ../frontend
        
        echo -e "${BLUE}🎨 Deploying Frontend...${NC}"
        echo ""
        echo "⚙️  Frontend Environment Variables:"
        echo "   - VITE_API_URL=$BACKEND_URL"
        echo ""
        read -p "Press Enter to continue..."
        
        vercel --prod
        FRONTEND_URL=$(vercel --prod 2>&1 | grep -o 'https://[^ ]*' | head -1)
        
        echo -e "${GREEN}✅ Frontend deployed at: $FRONTEND_URL${NC}"
        echo ""
        
        echo -e "${BLUE}🔄 Don't forget to update backend CORS_ORIGIN:${NC}"
        echo "   1. Go to Vercel Dashboard"
        echo "   2. Backend Project > Settings > Environment Variables"
        echo "   3. Update CORS_ORIGIN to: $FRONTEND_URL"
        echo "   4. Redeploy backend"
        echo ""
        ;;
        
    *)
        echo -e "${RED}❌ Invalid choice${NC}"
        exit 1
        ;;
esac

echo ""
echo -e "${GREEN}🎉 Deployment complete!${NC}"
echo ""
echo "📝 Next steps:"
echo "   1. Test your backend: curl YOUR_BACKEND_URL/api/health"
echo "   2. Open your frontend in browser"
echo "   3. Connect Pera Wallet and test"
echo ""
echo "📚 See VERCEL_DEPLOYMENT.md for detailed instructions"
