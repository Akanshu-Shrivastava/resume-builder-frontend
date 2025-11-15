# 🧾 Resume System Backend (Trial Task)

## 📖 Overview

This project is a backend module for a **Resume Building & Career Ecosystem**.  
It allows users to:

- Register and log in securely
- Create, update, and fetch resume data
- Automatically generate a professional summary from resume details

---

## 🏗️ Tech Stack

| Component      | Technology              |
| -------------- | ----------------------- |
| Runtime        | Node.js                 |
| Framework      | Express.js              |
| Database       | MongoDB Atlas           |
| Authentication | JWT                     |
| Language       | JavaScript (ES Modules) |

---

## ⚙️ Installation

1.  Clone this repo:

    ```bash
    git clone https://github.com/Akanshu-Shrivastava/resume-system-backend.git
    cd resume-system-backend

    ```

2.  Install Dependencies
    npm install

3.  Create .env file:
    PORT=5000
    MONGO_URI=mongo_connection_string
    JWT_SECRET=myverysecretkey

4. Run the Server
   npm run dev


| Method | Endpoint           | Description       |
| ------ | ------------------ | ----------------- |
| POST   | /api/auth/register | Register new user |
| POST   | /api/auth/login    | Login & get JWT   |


| Method | Endpoint            | Description                   |
| ------ | ------------------- | ----------------------------- |
| POST   | /api/resume         | Create or update resume       |
| GET    | /api/resume         | Get resume for logged-in user |
| DELETE | /api/resume         | Delete resume                 |
| GET    | /api/resume/summary | Auto-generate summary         |

📦 Example Resume Object

{
  "personalInfo": {
    "fullName": "Akanshu Shrivastava",
    "email": "akanshu@example.com",
    "phone": "9876543210"
  },
  "education": [
    { "degree": "B.Tech CSE", "institution": "GIET", "year": "2025", "grade": "8.9 CGPA" }
  ],
  "experience": [
    { "company": "SRV IT Solutions", "position": "Backend Intern", "duration": "3 months", "description": "Worked on Node.js APIs" }
  ],
  "projects": [
    { "title": "Excel Analytics Platform", "description": "Data visualization tool", "techStack": ["React", "Node", "MongoDB"] }
  ],
  "skills": ["Node.js", "MongoDB", "Express.js", "React"],
  "achievements": ["TCS NQT Qualified"]
}



Professional Summary for Akanshu Shrivastava:

🎓 Education: Graduated in B.Tech CSE from GIET (2025) with a grade of 8.9 CGPA.

💼 Experience: Worked at SRV IT Solutions as Backend Intern for 3 months, focusing on Node.js APIs.

🚀 Project: Excel Analytics Platform — Data visualization tool using React, Node, MongoDB.

🧩 Key Skills: Node.js, MongoDB, Express.js, React.

🏅 Achievements: TCS NQT Qualified.

This summary is auto-generated to highlight the candidate's technical strengths and professional experience.

Submission Note

Approach:

Designed modular architecture (MVC)

Implemented JWT-based authentication

Added auto summary generator using resume data

Ensured clean API structure and MongoDB integration

Tools Used: Node.js, Express.js, MongoDB, JWT, Postman

Contribution to System:
This backend module forms the core of the Resume Ecosystem, handling user data, authentication, and dynamic resume generation for real-time professional profiles.

### 🧠 Auto Summary API
**Endpoint:** POST /api/resume/generate-summary  
**Description:** Generates a professional resume summary automatically from user’s personal info, education, experience, and skills.

