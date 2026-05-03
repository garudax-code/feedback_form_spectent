# 📝 Feedback Form System - MERN Stack

A full-stack feedback collection application built with the MERN stack (MongoDB, Express.js, React.js, Node.js). Users can submit feedback with ratings, view existing feedback, and see statistics about all submissions.

## ✨ Features

- ✅ **Submit Feedback** - Users can submit name, email, feedback, and optional rating
- ✅ **Form Validation** - Both client-side and server-side validation
- ✅ **View Feedbacks** - Display all submitted feedbacks in a responsive grid layout
- ✅ **Statistics Dashboard** - Shows total feedback count and average rating
- ✅ **Rating System** - 5-star rating system for feedback quality
- ✅ **Real-time Updates** - New feedback appears immediately in the list
- ✅ **Loading States** - Visual feedback during form submission
- ✅ **Toast Notifications** - Success/error messages for user actions
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile devices
- ✅ **Security Features** - Rate limiting, Helmet.js security headers, CORS configuration

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **Express Validator** - Input validation
- **Helmet.js** - Security headers
- **Express Rate Limit** - Rate limiting
- **CORS** - Cross-origin resource sharing

### Frontend
- **React.js** - UI library
- **Axios** - HTTP client
- **React Hot Toast** - Toast notifications
- **React Icons** - Icon library
- **React Loader Spinner** - Loading animations

### Development Tools
- **Nodemon** - Auto-restart during development
- **Git** - Version control

## 📁 Project Structure
feedback-mern-app/
├── backend/
│ ├── config/
│ │ └── db.js # Database configuration
│ ├── controllers/
│ │ └── feedbackController.js # Business logic
│ ├── middleware/
│ │ └── validation.js # Input validation
│ ├── models/
│ │ └── Feedback.js # Database schema
│ ├── routes/
│ │ └── feedback.js # API routes
│ ├── .env # Environment variables
│ ├── .gitignore
│ ├── package.json
│ └── server.js # Entry point
└── frontend/
├── public/
│ └── index.html
├── src/
│ ├── components/
│ │ ├── FeedbackForm.jsx
│ │ ├── FeedbackList.jsx
│ │ └── Navbar.jsx
│ ├── styles/
│ │ ├── FeedbackForm.css
│ │ ├── FeedbackList.css
│ │ └── Navbar.css
│ ├── App.js
│ ├── App.css
│ ├── index.js
│ └── index.css
├── .gitignore
└── package.json

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **MongoDB** (local installation or MongoDB Atlas account)

### Installation

#### 1. Clone the repository

```bash
git clone https://github.com/garudax-code/feedback_form_spectent.git
cd feedback_form_spectent

UI Features
Feedback Form
Real-time validation

Character counters for feedback

Star rating selector

Loading state on submission

Success/error toast notifications

Feedback List
Responsive grid layout

Individual feedback cards

Star rating display

Status badges

Timestamps with relative formatting

Smooth hover animations

Statistics Dashboard
Total feedback count

Average rating calculation

Real-time updates

🔒 Security Features
Rate Limiting - 100 requests per 15 minutes per IP

Helmet.js - Secure HTTP headers

CORS - Restricted cross-origin requests

Input Validation - Server-side validation for all inputs

XSS Protection - Input sanitization

NoSQL Injection Prevention - Using Mongoose schema validation

## 📁 Project Structure
