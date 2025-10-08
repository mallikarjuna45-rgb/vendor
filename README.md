# Mini Vendor Catalog Manager

A simple, real-time product catalog management app supporting CRUD operations, pagination, and image cloud storage. Built with React, FastAPI, MongoDb.

---

## 🚀 Live Demo

- **Frontend:** [https://minivendor.vercel.app/](https://minivendor.vercel.app/)
- **Backend:** [https://vendor-1-wfvd.onrender.com/](https://vendor-1-wfvd.onrender.com/)
- **Swagger Docs:** [https://vendor-1-wfvd.onrender.com/docs](https://vendor-1-wfvd.onrender.com/docs)

---

## 🛠️ Tech Stack

- **Frontend:** React.js (Vite)
- **Backend:** FastAPI (Python)
- **Database:** MongoDB (Cloud Atlas)
- **Image Storage:** Cloudinary
- **Deployment:** Vercel (frontend), Render (backend) with CI/CD

---

## ✨ Core Features

### Frontend (React.js)
- **User-friendly UI:** Clean, simple interface.
- **Product List View:** Shows all products with name, description, and price.
- **Add Product Form:** Form with "Product Name", "Description", and "Price".
- **Delete Product:** Each product has a "Delete" button.
- **Real-time Updates:** Product list auto-updates on add/delete (no refresh needed).

### Backend (FastAPI)
- **REST Endpoints:**
  - `GET /api/products` — Fetch all products (with pagination)
  - `POST /api/products` — Add a new product (name, description, price)
  - `DELETE /api/products/:id` — Delete product by ID
- **Database:** MongoDB for storing products.
- **Real-time:** Uses Socket.IO for live sync across clients.
- **Pagination:** Implemented for efficient API performance.
- **Image Uploads:** Cloudinary integration for product images.

---

## 🌐 Deployment

- **Frontend:** Deployed on [Vercel](https://vercel.com/).
- **Backend:** Deployed on [Render](https://render.com/), CI/CD enabled.

---

## ⚡ Getting Started Locally

### Frontend

1. **Clone the repo:**
    ```bash
    git clone <https://github.com/mallikarjuna45-rgb/vendor>
    cd <frontend-folder>
    ```

2. **Install dependencies:**
    ```bash
    npm install
    ```

3. **Configure environment:**
    - Create a `.env` file with:
      ```
      VITE_BACKEND_URL=http://localhost:8000
      ```

4. **Run locally:**
    ```bash
    npm run dev
    ```
    - Local: `http://localhost:5173`

---

### Backend

1. **Clone the repo:**
    ```bash
    git clone (https://github.com/mallikarjuna45-rgb/vendor)
    cd <backend-folder>
    ```

2. **Install dependencies:**
    ```bash
    pip install fastapi uvicorn pymongo python-dotenv cloudinary python-multipart
    ```

3. **Configure environment:**
    - Create a `.env` file with:
      ```
      MONGO_URI=mongodb+srv://smallikarjun713_db_user:lIOKUAVgJX47lx3X@kabaddi.iaqsvzl.mongodb.net/kabaddi?retryWrites=true&w=majority&appName=kabaddi
      CLOUDINARY_CLOUD_NAME=dcpyqd11z
      CLOUDINARY_API_KEY=118132367488128
      CLOUDINARY_API_SECRET=xSS3X0XuPct5CYjziKYx8yXenIw
      ```

4. **Run server:**
    ```bash
    uvicorn main:app --reload
    ```
    - Local: `http://localhost:8000`

---

## 🧑‍💻 API Endpoints

- `GET /api/products` — Fetch all products with pagination.
- `POST /api/products` — Add a product (`name`, `description`, `price`).
- `DELETE /api/products/:id` — Delete by ID.

See [Swagger API docs](https://vendor-1-wfvd.onrender.com/docs) for details.

---

## 📦 Dependencies

- **Backend:**
  - fastapi
  - uvicorn
  - pymongo
  - python-dotenv
  - cloudinary
  - python-multipart

- **Frontend:**
  - react
  - vite
  - axios
  - toast

---
##Run Locally

Clone the repository:

```bash
git clone https://github.com/mallikarjuna45-rgb/vendor.git
cd vendor
```

### Start the Backend (FastAPI with Uvicorn)

```bash
cd Vendor-backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### Start the Frontend (React)

Open a new terminal, then:

```bash
cd vendor-frontend
npm install
npm run dev
```
## 🖼️ Image Upload (Cloudinary)

- Images uploaded via frontend are stored in Cloudinary.
- Configure credentials in backend `.env`.

---

## 📝 Notes

- Pagination is implemented for efficient product listing.
- CI/CD ensures automatic deployment on Vercel and Render.

---

## 🏁 Quick Commands

- **Frontend Dev Server:** `npm run dev` (http://localhost:5173)
- **Backend Dev Server:** `uvicorn main:app --reload` (http://localhost:8000)

---

## 🌍 Useful Links

- **Live app:** [https://minivendor.vercel.app/](https://minivendor.vercel.app/)
- **Backend API:** [https://vendor-1-wfvd.onrender.com/](https://vendor-1-wfvd.onrender.com/)
- **Swagger Docs:** [https://vendor-1-wfvd.onrender.com/docs](https://vendor-1-wfvd.onrender.com/docs)

---


**Enjoy managing your mini vendor catalog!**


