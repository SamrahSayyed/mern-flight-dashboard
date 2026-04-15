# ✈️ Flight Management System (MERN Stack)

A full-stack web application designed to manage flight bookings with real-time CRUD (Create, Read, Update, Delete) operations. Built using the MERN stack and styled with a modern, glassmorphic UI.

## 🚀 Features

-   **Seamless Booking:** A validated form to capture passenger details.
-   **Dynamic Dashboard:** View all records in a responsive, modern table.
-   **Real-Time Search:** Instantly find passengers using their unique phone number.
-   **Full CRUD Logic:**
    -   **Insert:** Register new passengers with unique phone number validation.
    -   **Update:** Edit travel details without changing the unique identifier.
    -   **Delete:** Remove records with a confirmation prompt.
-   **Modern UI:** Built with React + Vite, featuring a sleek aesthetic with CSS variables and gradients.

## 🛠️ Tech Stack

-   **Frontend:** React.js (Vite), CSS3 (Custom Variables/Gradients)
-   **Backend:** Node.js, Express.js
-   **Database:** MongoDB (via Mongoose)
-   **Tools:** Fetch API, CORS, Body-Parser, Postman

## 📁 Project Structure

```text
Flight-Management-System/
├── backend/
│   ├── PassengerModel.js    # Mongoose Schema
│   ├── server.js            # Express logic & API routes
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/      # BookingForm & FlightDashboard
    │   ├── App.jsx          # Main Logic
    │   └── index.css        # Global Styles (Glassmorphism)
    └── package.json
