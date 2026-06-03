<div align="center">

<img src="./TEXT2COMIC_AI.png" alt="text2comic.ai" width="120"/>

<h1>TEXT2COMIC.AI</h1>

Transform boring text into dynamic comic-style visuals.

</div>

---

## 🚀 Project Overview

**TEXT2COMIC.AI** is an AI-powered web application that converts ordinary text into visually engaging **comic strips**.

It uses:

- **GPT-based models** for dialogue generation
- **Stable Diffusion** for comic art
- **Python backend (Flask)** for processing
- **Next.js** frontend for the UI

The app produces a sequence of comic panels and bundles them into a downloadable PDF.

---

## 🧠 How It Works

### 1. **Text-to-Dialogue Conversion**

The input text is processed using a GPT model to create engaging character dialogues.

### 2. **Speaker & Dialogue Extraction**

Backend identifies characters, speech segments, and prepares prompts for image generation.

### 3. **Comic Image Generation**

Stable Diffusion generates comic-style artwork based on dialogue + speaker context.

### 4. **Speech Overlay**

OpenCV + Pillow add clean speech text above each panel.

### 5. **PDF Compilation**

All panels are merged to create a downloadable comic PDF.

---

## 🛠️ Tech Stack

### **Frontend**

- Next.js
- Tailwind CSS

### **Backend**

- Python
- Flask

### **AI Models**

- GPT (text → dialogue)
- Stable Diffusion (image generation)

### **Utilities**

- OpenCV
- Pillow
- ConvertAPI (PDF generation)

---

## 📦 Installation & Setup

### 1. Clone Repo

```bash
git clone https://github.com/<your-username>/TEXT2COMIC.AI.git
cd TEXT2COMIC.AI
```

---

## 🖥️ Install Frontend (Next.js)

```bash
cd client
npm install
npm run dev
```

Ensure the client API URL points to backend:

```js
fetch("http://localhost:5000/", requestOptions);
```

---

## 🐍 Install Backend (Flask)

```bash
cd server
```

### 1. Rename env file:

```
.env.example → .env
```

### 2. Add keys:

```
OPEN_AI_API=<your-openai-key>
STABLE_DIFFUSION_API=<your-stable-diffusion-key>
CONVERT_API=<your-convert-api-key>
```

### 3. Create & activate virtual environment

(Windows example)

```bash
python -m venv venv
venv\Scripts\activate
```

### 4. Install backend dependencies

```bash
pip install -r requirements.txt
```

### 5. Run Flask server

```bash
flask --app main run
```

---

## 📘 Folder Structure (Clean)

```
TEXT2COMIC.AI/
 ├── client/      # Next.js Frontend
 ├── server/      # Flask Backend
 ├── README.md
 └── assets/
```

---

## 👥 Team Members

(Modify as needed)

- Aanand Rimal — Developer
- Contributors — AI + UI/UX

---

## ⭐ Support

If you like this project, give it a star ⭐ on GitHub!
