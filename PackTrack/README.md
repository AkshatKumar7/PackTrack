# 🎒 Trekbag – Full Stack Web App

**Trekbag** is a simple and efficient web application that helps users keep track of items they have packed for trips. Built with a modern tech stack, it supports authentication, state management, persistent storage, and real-time UI updates with an intuitive interface.

---

## 🚀 Features

- 📦 **Item Tracking:** Add, view, and manage travel items  
- ✅ **Mark Items:** Mark individual items as packed or unpacked  
- 🔄 **Bulk Actions:** Mark all as packed / unpacked in one click  
- 🔍 **Sorting:** Sort items based on packed/unpacked status  
- ➕ **Add New Items:** Quickly add items to your travel list  
- 🔐 **Authentication:** Clerk-powered login/signup  
- 🌐 **Real-time Updates:** Optimistic UI update for smooth user experience  
- 💾 **Database:** All data is saved in PostgreSQL using Prisma ORM  

---

## 🛠️ Tech Stack

- **Frontend:** JavaScript  
- **Backend:** Node.js, Express.js  
- **Database:** PostgreSQL  
- **ORM:** Prisma  
- **Authentication:** Clerk  
- **State Management:** Zustand  
- **UI Strategy:** Optimistic UI updates for instant feedback  

---

## 📦 Setup Instructions

### 🔁 Clone the Repository

1. Clone this repository to your local machine

        git clone https://github.com/your-username/trekbag.git
        cd trekbag

---

### 🛠️ Backend Setup

2. Install backend dependencies

        cd backend
        npm install

3. Add a `.env` file with the required environment variables  
   (e.g., DATABASE_URL, CLERK_SECRET_KEY)

4. Run database migrations and generate Prisma client

        npx prisma migrate dev
        npx prisma generate

5. Start the backend server

         npm run dev

---

### 💻 Frontend Setup

6. Go to frontend folder and install dependencies

        cd ../frontend
        npm install

7. Create a `.env` file and add Clerk frontend keys and API URL

8. Start the frontend app

        npm run dev

---
