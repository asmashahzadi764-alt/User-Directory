# 👩‍🎓 Users Directory — React Component 

A simple React application that displays a directory of user profiles using **reusable functional components** and the `.map()` method to render dynamic data.

---

## 📌 Project Overview

This project was built as a React practice assignment to demonstrate:
- Creating **functional components**
- Passing and using **props**
- Rendering lists of data with **`data.map()`**
- Working with **local images** (imported assets)
- Basic **event handling** (`onClick`)
- Styling components with **CSS**

---

## 🚀 Tech Stack

- **React** (Vite)
- **JavaScript (JSX)**
- **CSS**

---

## 📂 Project Structure

```
react-components/
├── src/
│   ├── assets/          # User profile images
│   ├── main.jsx         # Main component logic (data, Cards component, render)
│   ├── index.css         # Styling
├── index.html
├── package.json
```

---

## ✨ Features

- **Users Directory** heading with subtitle, centered at the top
- A responsive **grid of profile cards**
- Each card displays:
  - Profile picture
  - Name
  - Email
  - Phone number
  - University
- **"View Profile"** button on each card
- Clean, card-based UI with hover effects

---

## 🧠 How It Works

1. A `data` array holds placeholder user information (name, email, phone, university, image).
2. The `Cards` component is a **reusable function component** that receives user details as `props` and displays them.
3. `data.map()` loops through the array and renders a `Cards` component for every user.
4. All logic lives inside a single `main.jsx` file, rendered directly using `createRoot().render()`.

---

## ▶️ Getting Started

Clone or download the project, then run:

```bash
npm install
npm run dev
```

Open the local server link shown in the terminal (usually `http://localhost:5173`) to view the project in your browser.

---

## 👤 Author

**Asma Shahzadi**
