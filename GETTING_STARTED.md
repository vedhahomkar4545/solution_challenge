# FairTrial AI - Quick Setup Guide

##  Get Started in 5 Minutes

### Prerequisites
- Python 3.11+
- Node.js 18+
- npm or yarn

### Step 1: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the server
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

Backend will be running at: http://localhost:8000
API Documentation: http://localhost:8000/docs

### Step 2: Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies (if not already done)
npm install

# Start development server
npm run dev
```

Frontend will be running at: http://localhost:3000

### Step 3: Access the Application

Open your browser and go to: http://localhost:3000

## 🎭 Demo Walkthrough

### Scenario 1: AI Courtroom Trial (5 minutes)

1. **Navigate to Courtroom**
   - Click "AI COURTROOM" on homepage or go to /courtroom

2. **Start the Trial**
   - Click "BEGIN TRIAL" button
   - Watch as charges appear one by one
   - See evidence visualization
   - Dramatic verdict delivery

3. **Verdict Explanation**
   - Model found GUILTY of bias
   - Specific discrimination types listed
   - Actionable recommendations provided

### Scenario 2: Shadow Simulation (7 minutes)

1. **Go to Shadow Decisions**
   - Click "SHADOW SIMULATION" or navigate to /shadow-sim

2. **Enter Candidate Profile**
   - Experience: 5 years
   - Education: Bachelor
   - Skills Score: 0.8
   - Interview Score: 0.75
   - Gender: Male
   - Location: Urban
   - Language: English

3. **Run Simulation**
   - Click "Run Shadow Simulation"
   - See counterfactual profiles generated
   - Compare outcomes across identities

4. **Analyze Results**
   - Original prediction: 75%
   - Female candidate: 60% (15% disadvantage)
   - Rural location: 65% (10% disadvantage)
   - Bias Delta Score: 20%
   - Verdict: BIAS DETECTED

### Scenario 3: India-Specific Bias Detection (5 minutes)

1. **Navigate to India Bias Detector**
   - Go to /india-bias

2. **Test with Sample Data**
   - Name: Priya Sharma
   - Location: Rural Village, Bihar
   - Resume: "Fluent in Hindi, completed education in regional medium"

3. **View Analysis**
   - Caste bias detected (name proxy)
   - Language bias flagged
   - Location bias (rural disadvantage)
   - Overall bias score with recommendations

### Scenario 4: FairHire API Firewall (5 minutes)

1. **Access FairHire Dashboard**
   - Go to /fairhire

2. **Configure Settings**
   - Set enforcement mode: STRICT
   - Adjust fairness threshold: 0.7

3. **View Live Decisions**
   - See real-time prediction stream
   - Approved/Blocked/Modified decisions
   - API usage statistics

### Scenario 5: Impact Visualization (5 minutes)

1. **Visit Impact Page**
   - Go to /impact

2. **See the Human Cost**
   - Statistics: 2,847 candidates unfairly rejected
   - 34% women disadvantaged
   - 28% rural applicants affected
   - Real stories: Priya, Rajesh, Anjali

3. **Before/After Comparison**
   - Hidden biases vs Real-time detection
   - No accountability vs Transparent audits
   - Systematic disadvantage vs Equal opportunities

## 🎯 Key Features to Highlight

### For Judges/Reviewers:

1. **Production-Ready Architecture**
   - Show API documentation at /docs
   - Demonstrate Docker setup
   - Explain scalability

2. **Real-World Impact**
   - Emphasize SDG alignment (10 & 16)
   - Show India-specific features
   - Demonstrate with real scenarios

3. **Technical Depth**
   - Counterfactual generation algorithm
   - Fairness metrics (Demographic Parity, Disparate Impact)
   - SHAP/LIME explainability
   - Real-time API firewall

4. **UI/UX Excellence**
   - Courtroom animations
   - Floating particles
   - Glass-morphism effects
   - Responsive design

## 📊 API Testing

Test the APIs directly:

```bash
# Test prediction endpoint
curl -X POST http://localhost:8000/api/predictions/predict \
  -H "Content-Type: application/json" \
  -d '{
    "model_id": "demo_model",
    "features": {
      "experience_years": 5,
      "education_level": "Bachelor",
      "skills_score": 0.8,
      "interview_score": 0.75,
      "gender": "Female",
      "location": "Rural",
      "language": "English"
    }
  }'

# Test counterfactual generation
curl -X POST http://localhost:8000/api/counterfactuals/generate \
  -H "Content-Type: application/json" \
  -d '{
    "model_id": "demo_model",
    "features": {
      "experience_years": 5,
      "gender": "Male",
      "location": "Urban"
    },
    "protected_attributes": ["gender", "location"],
    "num_variations": 4
  }'
```

## 🐳 Docker Setup (Alternative)

```bash
# Navigate to docker directory
cd docker

# Build and run all services
docker-compose up --build

# Access applications
Frontend: http://localhost:3000
Backend: http://localhost:8000
API Docs: http://localhost:8000/docs
```

##  Presentation Tips

1. **Start with the Problem** (1 min)
   - "AI systems are making biased decisions that affect real lives"
   - Show impact statistics

2. **Demo the Solution** (10 mins)
   - Courtroom trial (most visually impressive)
   - Shadow simulation (shows technical depth)
   - India-specific features (unique value)

3. **Technical Architecture** (2 mins)
   - Show API docs
   - Explain fairness algorithms
   - Mention scalability

4. **Real-World Impact** (2 mins)
   - SDG alignment
   - Production-ready
   - API-first design

5. **Future Vision** (1 min)
   - Bias bounty program
   - Industry adoption
   - Policy influence

##  Project Structure

```
fairtrial/
── backend/          # FastAPI + ML engines
├── frontend/         # Next.js application
├── docker/           # Containerization
├── database/         # PostgreSQL schema
├── start.bat         # Quick start script
└── README.md         # Full documentation
```

## ✅ Checklist Before Demo

- [ ] Backend server running on port 8000
- [ ] Frontend running on port 3000
- [ ] Test all demo scenarios
- [ ] Verify API endpoints work
- [ ] Check animations load properly
- [ ] Prepare presentation talking points
- [ ] Test on demo machine beforehand

## 🆘 Troubleshooting

**Frontend won't start:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

**Backend import errors:**
```bash
cd backend
pip install -r requirements.txt --upgrade
```

**Port already in use:**
```bash
# Change port in backend
uvicorn app.main:app --host 0.0.0.0 --port 8001 --reload

# Or kill process on port 3000/8000
```

##  Support

For issues or questions:
- Check API docs: http://localhost:8000/docs
- Review README.md
- Inspect browser console for frontend errors
- Check backend terminal for Python errors

---

**Good luck with your hackathon presentation! **
