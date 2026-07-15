<div align="center">

# 👩‍🎓 Users Directory

A React application that displays a directory of user profiles using reusable functional components and dynamic data rendering.

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

---

## 🔗 Live Demo

[![Live Demo](https://img.shields.io/badge/Live_Demo-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://user-directory-two-iota.vercel.app/)

---

## 📌 Project Overview

This project demonstrates:
- Creating **functional components**
- Passing and using **props**
- Rendering lists of data with **`data.map()`**
- Working with **local images** (imported assets)
- Basic **event handling** (`onClick`)
- Styling components with **CSS**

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

## 📚 Resources

[![React Docs](https://img.shields.io/badge/React_Docs-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite Docs](https://img.shields.io/badge/Vite_Docs-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![MDN JavaScript](https://img.shields.io/badge/MDN_JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![MDN CSS](https://img.shields.io/badge/MDN_CSS-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Vercel Docs](https://img.shields.io/badge/Vercel_Docs-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/docs)

---

## 👤 Author

Asma Shahzadi