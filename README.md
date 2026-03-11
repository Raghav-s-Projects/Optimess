# OptiMess – Smart Mess Food Waste Management System

OptiMess is a smart food waste management platform designed for university mess halls.
The system helps identify surplus food in real-time and redistributes it efficiently to reduce wastage and support communities in need.

The platform enables mess administrators to monitor food preparation, detect surplus quantities, and notify nearby NGOs or distribution channels instantly.

---

## Problem Statement

Large institutional mess halls often prepare food based on rough estimates, which leads to significant food wastage daily.

This surplus food usually goes to waste even though it could feed many people.
OptiMess provides a digital solution to track surplus food and redirect it effectively.

---

## Solution

OptiMess allows mess administrators to:

• Monitor daily food preparation
• Identify surplus food quantities
• Report available surplus food
• Notify responsible authorities for redistribution
• Maintain records of food usage and waste

This ensures that excess food is properly managed instead of being discarded.

---

## Features

* Mess Admin Login System
* Real-Time Surplus Food Reporting
* Dashboard for Food Tracking
* Notification System for Surplus Food
* Firebase-based Backend Data Management
* User-friendly interface for mess administrators

---

## Tech Stack

Frontend

* React.js
* HTML5
* CSS3
* JavaScript

Backend & Services

* Node.js
* Firebase Authentication
* Firebase Firestore Database
* Twilio API (for notifications)

---

## System Architecture

User (Mess Admin)
↓
React Frontend Interface
↓
Firebase Authentication
↓
Food Surplus Reporting Module
↓
Database Storage (Firestore)
↓
Notification System (Twilio)

---

## Project Structure

```
optimess
│
├── public
│   ├── index.html
│   ├── manifest.json
│
├── src
│   ├── components
│   │   ├── Dashboard.js
│   │   ├── Login.js
│   │   ├── Menu.js
│   │   ├── Surplus.js
│   │   └── Confirmation.js
│   │
│   ├── firebase.js
│   ├── App.js
│   └── index.js
│
├── package.json
└── README.md
```

---

## Installation & Setup

Clone the repository

```
git clone https://github.com/Raghav-s-Projects/Optimess.git
```

Navigate into the project folder

```
cd Optimess
```

Install dependencies

```
npm install
```

Start the development server

```
npm start
```

The application will run on:

```
http://localhost:3000
```

---

## Future Improvements

* AI-based food demand prediction
* Integration with local NGOs and shelters
* Mobile application for faster reporting
* Analytics dashboard for food usage trends
* Automated alerts for recurring surplus

---

## Impact

OptiMess aims to:

* Reduce institutional food wastage
* Improve food distribution efficiency
* Support sustainability initiatives in campuses
* Encourage responsible food management

---

## Author

Raghav Sharma
B.Tech Computer Science & Engineering
SRM Institute of Science and Technology

GitHub:
https://github.com/Raghav-s-Projects
