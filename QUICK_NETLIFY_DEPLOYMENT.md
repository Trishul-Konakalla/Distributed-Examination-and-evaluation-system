# Quick Netlify + Railway Deployment (30 Minutes)

## 🚀 FASTEST WAY TO DEPLOY

---

## Step 1: Prepare Frontend (5 minutes)

### 1.1 Build Frontend
```bash
cd frontend
npm install
npm run build
```

### 1.2 Create GitHub Repository
```bash
cd frontend
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/eduassess-frontend.git
git branch -M main
git push -u origin main
```

**Checklist**:
- [ ] Build successful (no errors)
- [ ] Repository created on GitHub
- [ ] Code pushed to main branch

---

## Step 2: Deploy Frontend to Netlify (5 minutes)

### 2.1 Create Netlify Account
1. Go to https://netlify.com
2. Click **Sign up**
3. Choose **GitHub**
4. Authorize Netlify

**Checklist**:
- [ ] Netlify account created
- [ ] GitHub authorized

### 2.2 Deploy Frontend
1. Go to https://app.netlify.com
2. Click **Add new site** → **Import an existing project**
3. Choose **GitHub**
4. Select `eduassess-frontend` repository
5. Configure:
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
6. Click **Deploy site**

**Checklist**:
- [ ] Repository selected
- [ ] Build settings configured
- [ ] Deployment started
- [ ] Site URL generated (e.g., https://your-site.netlify.app)

### 2.3 Add Environment Variables
1. Go to **Site settings** → **Build & deploy** → **Environment**
2. Click **Add environment variable**
3. Add:
   ```
   REACT_APP_API_URL=https://your-backend-url.railway.app/api
   ```
4. Trigger redeploy

**Checklist**:
- [ ] Environment variable added
- [ ] Site redeployed
- [ ] Frontend loads at https://your-site.netlify.app

---

## Step 3: Prepare Backend (5 minutes)

### 3.1 Create GitHub Repository
```bash
cd backend/auth-service
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/eduassess-backend.git
git branch -M main
git push -u origin main
```

**Checklist**:
- [ ] Repository created on GitHub
- [ ] Code pushed to main branch

### 3.2 Create Procfile
Create `backend/Procfile`:
```
web: java -Dserver.port=$PORT $JAVA_OPTS -jar target/auth-service-0.0.1-SNAPSHOT.jar
```

### 3.3 Create system.properties
Create `backend/system.properties`:
```
java.runtime.version=21
```

**Checklist**:
- [ ] Procfile created
- [ ] system.properties created
- [ ] Files committed and pushed

---

## Step 4: Deploy Backend to Railway (10 minutes)

### 4.1 Create Railway Account
1. Go to https://railway.app
2. Click **Start Project**
3. Sign up with GitHub
4. Authorize Railway

**Checklist**:
- [ ] Railway account created
- [ ] GitHub authorized

### 4.2 Create New Project
1. Go to https://railway.app/dashboard
2. Click **New Project**
3. Select **Deploy from GitHub repo**
4. Choose `eduassess-backend` repository
5. Click **Deploy**

**Checklist**:
- [ ] Repository selected
- [ ] Deployment started
- [ ] Waiting for build to complete

### 4.3 Add Environment Variables
1. Go to **Variables** tab
2. Add:
   ```
   SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/auth_db
   SPRING_DATASOURCE_USERNAME=eduassess
   SPRING_DATASOURCE_PASSWORD=SecurePassword@123
   JWT_SECRET=your-secret-key-min-32-chars
   ADMIN_APPROVAL_CODE=ADMIN_SECRET_2024
   ```
3. Click **Save**

**Checklist**:
- [ ] All environment variables added
- [ ] Variables saved
- [ ] Service redeployed

### 4.4 Get Backend URL
1. Go to **Settings** tab
2. Copy the **Public URL** (e.g., https://your-backend.railway.app)
3. Note this URL

**Checklist**:
- [ ] Backend URL copied
- [ ] Backend responding at /api/health

---

## Step 5: Setup Database (5 minutes)

### 5.1 Create PlanetScale Account
1. Go to https://planetscale.com
2. Click **Sign up**
3. Verify email

**Checklist**:
- [ ] PlanetScale account created

### 5.2 Create Database
1. Click **Create a database**
2. Name: `eduassess`
3. Region: Choose closest to you
4. Click **Create database**

**Checklist**:
- [ ] Database created
- [ ] Region selected

### 5.3 Get Connection String
1. Click **Connect**
2. Choose **MySQL**
3. Copy connection string
4. Update backend environment variable:
   ```
   SPRING_DATASOURCE_URL=<paste-connection-string>
   ```

**Checklist**:
- [ ] Connection string copied
- [ ] Backend environment variable updated
- [ ] Backend redeployed

---

## Step 6: Update Frontend API URL (2 minutes)

### 6.1 Update Environment Variable
1. Go to Netlify **Site settings** → **Build & deploy** → **Environment**
2. Update `REACT_APP_API_URL`:
   ```
   REACT_APP_API_URL=https://your-backend.railway.app/api
   ```
3. Trigger redeploy

**Checklist**:
- [ ] API URL updated
- [ ] Frontend redeployed
- [ ] Frontend loads without errors

---

## Step 7: Verify Deployment (3 minutes)

### 7.1 Test Frontend
1. Open https://your-site.netlify.app
2. Check that page loads
3. Open browser console (F12)
4. Check for errors

**Checklist**:
- [ ] Frontend loads
- [ ] No console errors
- [ ] UI responsive

### 7.2 Test Backend API
```bash
curl https://your-backend.railway.app/api/auth/health
```

**Expected**: 200 OK

**Checklist**:
- [ ] API responds
- [ ] Status 200

### 7.3 Test Registration
1. Go to https://your-site.netlify.app
2. Click Register
3. Fill in form:
   - Username: testuser
   - Password: Password@123
   - Confirm: Password@123
   - Role: STUDENT
4. Click Register

**Expected**: Success message

**Checklist**:
- [ ] Registration works
- [ ] User created in database
- [ ] Success message shown

### 7.4 Test Login
1. Click Login
2. Enter credentials:
   - Username: testuser
   - Password: Password@123
3. Click Login

**Expected**: JWT token received, dashboard shown

**Checklist**:
- [ ] Login works
- [ ] JWT token generated
- [ ] Dashboard loads

---

## 🎉 DEPLOYMENT COMPLETE!

### Your URLs:
- **Frontend**: https://your-site.netlify.app
- **Backend**: https://your-backend.railway.app/api
- **Database**: PlanetScale MySQL

### What's Working:
- ✅ User Registration
- ✅ User Login
- ✅ JWT Authentication
- ✅ Database Persistence
- ✅ API Endpoints

---

## 📋 Final Checklist

### Frontend (Netlify)
- [ ] GitHub repository created
- [ ] Netlify account created
- [ ] Site deployed
- [ ] Environment variables added
- [ ] Frontend loads at https://your-site.netlify.app
- [ ] No console errors

### Backend (Railway)
- [ ] GitHub repository created
- [ ] Railway account created
- [ ] Project deployed
- [ ] Environment variables added
- [ ] API responds at /api/health
- [ ] Logs show no errors

### Database (PlanetScale)
- [ ] PlanetScale account created
- [ ] Database created
- [ ] Connection string obtained
- [ ] Backend connected to database
- [ ] Tables created

### Integration
- [ ] Frontend API URL updated
- [ ] CORS configured
- [ ] Registration works
- [ ] Login works
- [ ] Dashboard loads

---

## 🚀 LIVE & READY!

Your EduAssess Global platform is now live on the internet!

**Share your URL**: https://your-site.netlify.app

---

## 💰 Cost

- **Netlify**: $0/month (Free tier)
- **Railway**: $0-5/month (Free tier)
- **PlanetScale**: $0-29/month (Free tier)
- **Total**: $0/month (Free!)

---

## 📞 Support

### If Something Goes Wrong

1. **Frontend not loading**
   - Check Netlify build logs
   - Check browser console (F12)
   - Verify environment variables

2. **Backend API not responding**
   - Check Railway logs
   - Verify environment variables
   - Check database connection

3. **Database connection error**
   - Verify connection string
   - Check credentials
   - Verify database exists

### Resources
- Netlify Docs: https://docs.netlify.com
- Railway Docs: https://docs.railway.app
- PlanetScale Docs: https://planetscale.com/docs

---

## ✨ Next Steps

1. **Share your site**: https://your-site.netlify.app
2. **Add custom domain** (optional)
3. **Setup monitoring** (optional)
4. **Add more features** (optional)

---

**Congratulations! Your platform is live! 🎉**

