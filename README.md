# 📦 Inventory Search Application (Part A)

## 📖 Overview

This project implements a **search-focused inventory system** where users can filter and search products based on multiple criteria.
It simulates a real-world scenario where buyers search surplus inventory across suppliers.

---

## 🚀 Features

### 🔍 Search Functionality

* Search products by **name (partial match)**
* Case-insensitive search

### 🎯 Filters

* Filter by **category**
* Filter by **price range (min & max)**
* Combine multiple filters together

### 📊 Results Display

* Displays filtered products in a clean list format
* Shows **total results count**
* Handles **no results found** scenario

---

## ⚙️ Tech Stack

### Backend

* Node.js
* Express.js

### Frontend

* React.js (Vite)
* JavaScript (ES6)

---

## 🧠 Search Logic Explanation

The search functionality is implemented using a reusable filtering function:

* Data is stored in an **in-memory array**
* Filters are applied step-by-step using JavaScript `.filter()` method

### Steps:

1. **Search Query (`q`)**

   * Matches product name using:

   ```js
   name.toLowerCase().includes(q.toLowerCase())
   ```

2. **Category Filter**

   * Exact match (case-insensitive)

3. **Price Range Filter**

   * Ensures:

   ```
   minPrice ≤ product.price ≤ maxPrice
   ```

4. **Multiple Filters**

   * All conditions are combined using logical AND

---

## ⚠️ Edge Cases Handled

* ✅ Empty search query → returns all products
* ✅ Invalid price range → error handled
* ✅ No matching results → "No results found" displayed
* ✅ Case-insensitive filtering

---

## 📁 Project Structure

```
inventory-search-pro/

backend/
  controllers/
  routes/
  utils/
  data/
  app.js
  server.js

frontend/
  components/
  services/
  hooks/
  App.jsx
  main.jsx
```

---

## 🔌 API Endpoints

### GET `/api/search`

#### Query Parameters:

* `q` → product name (optional)
* `category` → category filter (optional)
* `minPrice` → minimum price (optional)
* `maxPrice` → maximum price (optional)

#### Example:

```
/api/search?q=shirt&category=Clothing&minPrice=200&maxPrice=1000
```

---

## ▶️ How to Run the Project

### 1. Backend

```bash
cd backend
npm install
node server.js
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 📈 Performance Improvement (For Large Datasets)

If the dataset grows significantly, the following optimizations can be applied:

* Use **database indexing** for faster queries
* Implement **pagination** to limit results
* Add **caching (e.g., Redis)** to reduce repeated processing
* Move filtering logic to the **database layer**

---

## 💡 Design Decisions

* Used **modular architecture (MVC pattern)** for scalability
* Created **reusable filter logic** in utility functions
* Used **custom React hooks** for better state management
* Separated API calls into a service layer

---

## ✅ Conclusion

This project demonstrates:

* Clean API design
* Efficient filtering logic
* Modular frontend architecture
* Handling of real-world edge cases

---

✨ This implementation is scalable, maintainable, and follows industry best practices.
