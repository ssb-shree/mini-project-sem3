# 🍰 Cake Shop Management System

A lightweight web application for managing cake orders, designed for local bakeries. Add new orders, track them, and let staff update cake preparation status — all from a single dashboard.

## Features

- Add Orders: Input customer and cake details including flavor, size, layers, shape, and special instructions.  
- Order Management: Orders displayed in cards with status badges (pending, in-progress, completed).  
- Update Status: Click an order to open a modal and update its preparation status.  
- Persistent Storage: Orders are saved in localStorage.  
- Responsive Layout: Works on desktops and tablets with a clean UI using DaisyUI + Tailwind CSS.  

## Technologies Used

- React (JSX)  
- React Router DOM  
- DaisyUI + Tailwind CSS  
- LocalStorage for order persistence  

## Installation

1. Clone the repository:  
```bash
git clone https://github.com/ssb-shree/mini-project-sem3.git
cd mini-project-sem3
```

2. Install dependencies:  
```bash
npm install
```

3. Start the development server:  
```bash
npm start
```

4. Open in your browser:  
http://localhost:5173

## How to Use

1. Open the app in the browser.  
2. Navigate to the login page and enter credentials (mock users from users.json).  
3. Access the Dashboard:  
   - Add new cake orders.  
   - Click on an order to view details in a modal.