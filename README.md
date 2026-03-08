# Ecclesia-CheckIn ⛪

A professional, time-locked attendance system built with **Google Apps Script (GAS)** and **HTML5**. Designed specifically for Sunday School management to eliminate manual data entry and ensure data integrity.

## 🚀 Key Features
- **Temporal Access Control:** Check-ins are strictly locked to a Sunday 08:30 – 09:00 window to prevent remote "fake" attendance.
- **Hybrid Persistence:** Leverages `localStorage` to pre-fill member details (Name, Phone, Email, Address), reducing repeat check-in time to <3 seconds.
- **Dynamic Routing:** Uses URL parameters to automatically categorize attendance into specific groups (Foundation, Achievers, Winners, Dynamic) within a single deployment.
- **Mobile-First Design:** A lightweight, responsive UI optimized for quick scanning and submission on mobile browsers.

## 🛠️ Technical Stack
- **Language:** JavaScript (ES6+), HTML5, CSS3
- **Environment:** Google Apps Script (V8 Engine)
- **Database:** Google Sheets API
- **Architecture:** Client-Server model using `google.script.run` for asynchronous data injection.

## 📂 Project Structure
- `src/Code.js`: Server-side logic, time-validation, and Spreadsheet integration.
- `src/Index.html`: Front-end UI with local state management and form validation.

## 🛡️ Security Note
This repository contains the source code. In production, sensitive IDs (Sheet IDs and Deployment IDs) are managed via script properties to ensure data privacy.