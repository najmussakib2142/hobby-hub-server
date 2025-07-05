# 🖥️ HobbyHub Server

This is the **backend server** for the HobbyHub project — a hobby group management platform that lets users create, manage, and explore hobby groups. The server handles API routes, data storage, and communication with a MongoDB database.

---

## 🌐 Live Server URL

*vercel*: `https://hobby-hub-server-psi-bay.vercel.app/groups`  


---

## 📌 Key Features

- 📦 **RESTful API Endpoints** for creating, reading, updating, and deleting hobby groups.
- 📄 **Create New Group** via `POST /groups`
- 📑 **Retrieve All Groups** via `GET /groups`
- 📝 **Retrieve Single Group by ID** via `GET /groups/:id`
- 👤 **Retrieve Groups by User Email** via `GET /myGroups?email=`
- ✏️ **Update Group by ID** via `PUT /groups/:id`
- 🗑️ **Delete Group by ID** via `DELETE /myGroups/:id`
- 🔒 **CORS Enabled** for client-server cross-origin requests.
- 📦 **Environment Variables** managed using `.env` for sensitive data like MongoDB credentials.

---

## 📚 Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB (using official MongoDB Node driver)**
- **dotenv**
- **CORS**

---
