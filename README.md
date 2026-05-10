Cognitive Fatigue Detection Using Wearable Biometrics

## Overview

A real-time wearable biometric analytics platform designed to estimate cognitive fatigue, physical fatigue, stress accumulation, and burnout trends using wearable health data streams.

The system integrates an Android biometric bridge application, a Flask-based analytics backend, and a React.js live dashboard to provide continuous fatigue monitoring and recovery insights.

This project was designed as a lightweight health-tech analytics MVP focused on wearable biometric trend analysis rather than medical diagnosis.

---

# Features

* Real-time biometric monitoring
* Cognitive fatigue estimation
* Physical fatigue analysis
* Burnout risk classification
* Live wearable analytics dashboard
* Stress trend visualization
* Heart rate trend analysis
* Recovery recommendation engine
* Mobile-app style UI
* Real-time backend communication
* Health Connect compatible architecture

---

# System Architecture


Wearable Device
        ↓
Android Biometric Bridge
        ↓
Flask Analytics Backend
        ↓
React Live Dashboard


---

# Technologies Used

## Frontend

* React.js
* Recharts
* Vite

## Backend

* Flask
* Flask-CORS
* Python

## Mobile

* Android Studio
* Kotlin

---

# Dashboard Metrics

The platform continuously processes biometric streams to estimate:

* Heart Rate
* Stress Levels
* Oxygen Saturation (SpO2)
* Mental Fatigue
* Physical Fatigue
* Burnout Risk

---

# Fatigue Estimation Logic

The analytics engine estimates fatigue trends using:

* Heart rate variability patterns
* Stress accumulation trends
* Oxygen saturation levels
* Sustained biometric load analysis

The platform is designed for behavioral fatigue trend estimation and wellness analytics purposes.

---

# Use Cases

## Healthy State Monitoring

Tracks stable biometric patterns and recovery stability.

## Cognitive Overload Detection

Identifies elevated stress accumulation and mental fatigue trends commonly associated with prolonged desk work and cognitive strain.

## Physical Fatigue Monitoring

Detects elevated physical exertion patterns and recovery degradation.

---

# Real-Time Analytics

The platform supports continuous biometric streaming and real-time dashboard updates through a wearable-compatible architecture.

Dashboard updates include:

* Live charts
* Trend analysis
* Burnout classification

---

# Future Improvements

* Direct wearable API integration
* Health Connect production integration
* Advanced machine learning models
* Historical fatigue prediction
* Sleep quality analysis
* Cloud deployment
* Notification and alert system

---

# Setup Instructions

## Backend

```bash
cd backend
pip install flask flask-cors
python app.py
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

## Android App

Open the Android project in Android Studio and configure the local backend IPv4 address before running the application.

---

# Disclaimer

This project is intended for educational, research, and wearable analytics demonstration purposes only.

It is not intended for medical diagnosis or clinical use.
