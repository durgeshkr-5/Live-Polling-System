# 📊 Live Polling System  

A real-time interactive polling application built with **React (Vite)**, **Node.js**, **Express**, **Socket.IO**, and **MongoDB**.  
It allows **teachers** to create polls and view results live, while **students** can submit answers within a limited time and view results after submission.  

---

## 🚀 Features  

### 👨‍🏫 Teacher  
- Create and start a new poll  
- View live polling results instantly  
- Ask a new question only if:  
  - No question has been asked yet, OR  
  - All students have answered the previous one  

### 👩‍🎓 Student  
- Enter name (unique per browser tab/session)  
- View active poll when teacher starts it  
- Submit answers within **60 seconds** (auto closes when time is up)  
- See poll results only after submitting  

---

## 🛠️ Tech Stack  

- **Frontend**: React (Vite), Tailwind CSS, Lucide React Icons  
- **Backend**: Node.js, Express  
- **Real-time Communication**: Socket.IO  
- **Database**: MongoDB (Mongoose)  

---

## 📂 Project Structure  

```
live-polling-system/
├── backend/
│   ├── models/         # Mongoose schemas
│   ├── routes/         # Express routes (optional)
│   ├── pollSocket.js   # Socket.IO logic
│   ├── server.js       # Backend entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── pages/      # Pages (TeacherDashboard, StudentDashboard, PollResult)
│   │   ├── socket.js   # Centralized socket instance
│   │   └── App.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── ...
│
├── .env                # Environment variables
├── package.json
└── README.md
```

---

## ⚙️ Setup & Installation  

### 1. Clone the Repository  
```bash
git clone https://github.com/your-username/live-polling-system.git
cd live-polling-system
```

### 2. Backend Setup  
```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:
```env
PORT=8000
MONGO_URI=mongodb://localhost:27017/livepoll
```

Run backend:
```bash
npm start
```

### 3. Frontend Setup  
```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/`:
```env
VITE_BACKEND_URL=http://localhost:8000
```

Run frontend:
```bash
npm run dev
```

---

## 📡 Socket Events  

### Teacher  
- `createPoll` → Create a new poll  
- `pollResults` → Receive live results  

### Student  
- `pollStarted` → Receive active poll question  
- `vote` → Submit answer  
- `pollEnded` → Notify when poll is closed  

---

## 🖼️ Screens (UI Flow)  

1. **Student Waiting Screen** – "Wait for the teacher to ask a question"  
2. **Poll Question** – Question with multiple-choice options + Timer (60s)  
3. **Submit Answer** – Vote button (disabled until option selected)  
4. **Poll Result** – Graphical result view  

---

## 📌 Future Improvements  

- Authentication for teachers & students  
- Support for multiple classrooms  
- Export poll results as CSV  
- Charts & visualizations for results  

---

## 👨‍💻 Contributors  

- **Durgesh Kumar** – Full Stack Development  
