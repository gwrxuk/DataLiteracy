# Instructor Guide

## Data Literacy Programme (DLP)

A comprehensive guide for lecturers and senior lecturers delivering the Data Literacy Programme.

---

## 📚 Programme Overview

### Mission
Equip professionals with critical data analytics skills, including AI and machine learning, to thrive in a data-driven world.

### Target Audience
- Administrative employees
- External organization participants
- Professionals seeking data literacy skills

### Programme Duration
- **Full Programme:** 40 hours of instruction
- **Per Module:** 3-6 hours depending on complexity
- **Delivery Format:** Hybrid (eLearning + classroom sessions)

---

## 🎯 Learning Outcomes

Upon completion, learners will be able to:

1. **Understand** fundamental data concepts and data quality principles
2. **Apply** statistical thinking to analyze and interpret data
3. **Create** effective data visualizations that tell compelling stories
4. **Perform** data wrangling and exploratory data analysis
5. **Explain** key AI and ML concepts to non-technical stakeholders
6. **Build** basic machine learning models using standard tools
7. **Evaluate** model performance and make data-driven recommendations
8. **Practice** ethical considerations in data and AI work

---

## 📋 Curriculum Structure

### Track 1: Foundation (15 hours)
| Module | Duration | Format |
|--------|----------|--------|
| Data Fundamentals | 4 hours | eLearning + Workshop |
| Statistical Thinking | 6 hours | eLearning + Lab |
| Data Visualization | 5 hours | eLearning + Workshop |

### Track 2: Analytics (13 hours)
| Module | Duration | Format |
|--------|----------|--------|
| Data Wrangling | 5 hours | Lab |
| Exploratory Data Analysis | 4 hours | Lab |
| Business Intelligence | 4 hours | Workshop |

### Track 3: AI & Machine Learning (17 hours)
| Module | Duration | Format |
|--------|----------|--------|
| Introduction to AI | 3 hours | eLearning |
| Machine Learning Basics | 6 hours | eLearning + Lab |
| Deep Learning & Neural Networks | 5 hours | eLearning + Lab |
| AI Ethics & Responsible AI | 3 hours | Discussion |

### Track 4: Applied (28 hours)
| Module | Duration | Format |
|--------|----------|--------|
| Capstone Projects | 20 hours | Project-based |
| Industry Applications | 8 hours | Case Studies |

---

## 📖 Teaching Methods

### 1. eLearning Videos
**Purpose:** Deliver foundational concepts at learner's pace

**Best Practices:**
- Keep videos under 10 minutes
- Use clear visuals and animations
- Include knowledge checks every 3-5 minutes
- Provide downloadable transcripts

**Template Structure:**
1. Learning objectives (30 seconds)
2. Core content (5-7 minutes)
3. Worked example (2-3 minutes)
4. Summary & next steps (30 seconds)

### 2. Interactive Labs
**Purpose:** Hands-on practice with real tools and data

**Setup Requirements:**
- Python environment (Jupyter Notebook)
- Sample datasets (provided in `/data` folder)
- Cloud computing access (optional)

**Session Format:**
1. Brief concept review (10 minutes)
2. Guided exercise (30 minutes)
3. Independent practice (40 minutes)
4. Group discussion (10 minutes)

### 3. Workshops
**Purpose:** Collaborative problem-solving and discussion

**Facilitation Tips:**
- Use breakout rooms for small group work
- Assign rotating roles (facilitator, recorder, presenter)
- Provide clear time boundaries
- Encourage peer feedback

### 4. One-on-One Consultations
**Purpose:** Personalized support for struggling learners

**When to Offer:**
- After failed assessment attempts
- During capstone project development
- For learners with specific domain questions

**Duration:** 30-minute slots

---

## 📝 Assessment Strategy

### Formative Assessments
- **Knowledge Checks:** Embedded in eLearning (auto-graded)
- **Lab Exercises:** Completion-based (instructor verified)
- **Discussion Posts:** Participation tracking

### Summative Assessments
| Assessment Type | Weight | Passing Score |
|-----------------|--------|---------------|
| Module Quizzes | 30% | 70% |
| Practical Labs | 30% | 80% |
| Capstone Project | 40% | 70% |

### Grading Rubrics

**Project Rubric Example:**
| Criteria | Excellent (90-100) | Good (70-89) | Needs Work (<70) |
|----------|--------------------|--------------|--------------------|
| Problem Definition | Clear, specific, well-scoped | Adequate scope | Vague or too broad |
| Methodology | Appropriate, well-justified | Reasonable approach | Poor method choice |
| Analysis Quality | Thorough, insightful | Complete but basic | Incomplete |
| Visualization | Professional, compelling | Clear and accurate | Confusing or missing |
| Presentation | Polished, confident | Organized | Unclear |

---

## 🎓 Facilitation Tips

### Creating Engagement
1. **Start with relevance** - Connect topics to learners' work contexts
2. **Use real data** - Prefer authentic datasets over synthetic ones
3. **Celebrate mistakes** - Frame errors as learning opportunities
4. **Vary activities** - Alternate between individual and group work

### Managing Different Skill Levels
- Provide optional "deep dive" sections for advanced learners
- Pair stronger learners with those needing support
- Offer extension exercises for fast finishers
- Create "office hours" for additional help

### Common Challenges & Solutions

| Challenge | Solution |
|-----------|----------|
| Math anxiety | Emphasize intuition over formulas; use visual explanations |
| Tool unfamiliarity | Provide setup guides; consider pair programming |
| Time constraints | Offer catch-up sessions; prioritize core concepts |
| Passive learners | Use cold calling (kindly); require discussion posts |

---

## 📊 Sample Lesson Plan

### Module 8, Lesson 2: Supervised Learning

**Duration:** 90 minutes

**Objectives:**
- Distinguish between classification and regression
- Explain how common algorithms work at a high level
- Train a simple model using scikit-learn

**Materials:**
- Slides (25 slides)
- Jupyter notebook with starter code
- Dataset: `iris.csv` or `housing.csv`

**Timeline:**

| Time | Activity | Notes |
|------|----------|-------|
| 0:00 | Welcome & Review | Quick recap of previous lesson |
| 0:05 | Classification vs Regression | Interactive examples |
| 0:15 | Algorithm Overview | Visual explanations |
| 0:30 | Live Demo | Train a decision tree |
| 0:45 | Guided Practice | Learners follow along |
| 1:00 | Independent Exercise | Train a different algorithm |
| 1:20 | Group Share | 2-3 groups present results |
| 1:30 | Wrap-up | Preview next lesson, Q&A |

---

## 🔧 Technical Setup

### Required Software
- Python 3.8+
- Jupyter Notebook/Lab
- Key libraries: pandas, numpy, matplotlib, seaborn, scikit-learn

### Recommended Environment
```bash
# Create virtual environment
python -m venv dlp-env
source dlp-env/bin/activate  # On Windows: dlp-env\Scripts\activate

# Install requirements
pip install -r requirements.txt
```

### Cloud Options
- Google Colab (free, no setup)
- Kaggle Notebooks
- AWS SageMaker Studio Lab

---

## 📞 Support & Resources

### For Instructors
- Weekly instructor meetings (Thursdays, 2pm)
- Slack channel: #dlp-instructors
- Shared drive: `/Instructor Resources`

### For Learners
- Learning Management System (LMS)
- Discussion forums
- Office hours schedule
- Email support: dlp-support@example.edu

---

## 📈 Continuous Improvement

### Feedback Collection
- End-of-module surveys
- Mid-programme check-ins
- Capstone project reflections
- Instructor observations

### Metrics to Track
- Completion rates by module
- Assessment pass rates
- Time-to-completion
- Learner satisfaction scores
- Post-programme skill application

---

*Last updated: December 2024*
*Version: 2.0*

