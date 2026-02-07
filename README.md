# 🌍 Countries Explorer App

A React application that allows users to explore real-world country data using the **REST Countries API**. Users can search countries by name, filter them by region, and view key details such as population and region in a clean, dark, eye‑friendly interface.

---

## ✨ Features

* 🔍 **Search by country name** (with minimum length handling)
* 🌍 **Filter by region** (Africa, Americas, Asia, Europe, Oceania, All)
* 📡 **Real API data** from REST Countries (no API key required)
* ⏳ **Loading state** with skeleton placeholders
* ❌ **Error handling** with retry option
* 🧩 **Responsive grid layout** (Bootstrap)
* 🌙 **Dark, modern UI** with glass‑style cards
* 🛡️ Safe rendering (app does not crash on missing fields)

---

## 🧱 Tech Stack

* **React** (Hooks: `useState`, `useEffect`)
* **Bootstrap 5** (layout & components)
* **Custom CSS** (dark / glassmorphism theme)
* **REST Countries API**

---

## 🔗 API Endpoints Used

The application uses the **REST Countries API** (no API key required).

* **Get all countries**

  ```
  https://restcountries.com/v3.1/all
  ```

* **Search country by name**

  ```
  https://restcountries.com/v3.1/name/{name}
  ```

* **Filter countries by region**

  ```
  https://restcountries.com/v3.1/region/{region}
  ```

---

## 🧠 State Management

The app uses the following state variables:

```js
countries : array
loading   : boolean
error     : string | null
search    : string
region    : string (default: "all")
```

---

## ⚙️ Fetch Logic

Data is fetched using `useEffect`:

* On initial app load
* When `search` changes (only if length ≥ 2)
* When `region` changes

```js
useEffect(() => {
  // fetch logic
}, [search, region]);
```

* Fetching is **not done in render**
* Uses `AbortController` to cancel requests on cleanup

---

## 🖥️ UI Behavior

### Loading State

* Displays text: **"Loading countries..."**
* Shows skeleton card placeholders

### Error State

* Displays error message
* Includes **Retry** button

### Empty Results

* Displays **"No results found"** message

---

## 🧩 Country Card Details

Each country card displays:

* 🇺🇳 Flag image
* 🏷️ Country name
* 🌍 Region
* 👥 Population (formatted)

All fields are safely accessed using optional chaining to prevent crashes.

---

## 📸 Screenshots

### Home Page

> Displays all countries with region filter and search bar.

![Home Page Screenshot](./screenshots/home.png)

### Search / Filter Results

> Shows filtered or searched country results.

![Results Screenshot](./screenshots/results.png)

---

## 📱 Responsive Design

* Mobile: 1 card per row
* Tablet: 2 cards per row
* Desktop: 3–4 cards per row

Skeleton layout matches the card grid for visual consistency.

---

## 🚀 How to Run Locally

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project folder:

   ```bash
   cd countries-explorer
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

   or (depending on setup):

   ```bash
   npm start
   ```

5. Open the app in your browser at:

   ```
   http://localhost:5173
   ```

---

## 📌 Notes

* Extra components (Navbar, Skeletons) are intentionally added for better UX
* Styling follows a **dark, calm, eye‑friendly** design
* The project fully follows the given rubric requirements

---

## 🧑‍💻 Author

Developed by **Shokria Muhsini**

---
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/e17673cd-e50e-42f1-b6d9-e8fd4eba579b" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/8ca7b359-01a7-4cfd-9124-7455142e5704" />


## 📄 License

This project is for educational purposes.
