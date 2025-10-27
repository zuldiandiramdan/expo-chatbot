# 🤖 Chatbot App

A mobile **AI Chatbot** built using **React**, **Expo**, and **Hugging Face** — currently powered by **DeepSeek** as the language model.

---

## 🧠 Overview

This project is a cross-platform chatbot application designed for simplicity, portability, and flexibility.  
It connects to **Hugging Face Inference API** to send and receive messages from various LLMs — currently configured to use **DeepSeek**.

---

## 🚀 Tech Stack

| Technology | Purpose |
|-------------|----------|
| **React + Expo** | Frontend framework for building cross-platform mobile apps (iOS & Android). |
| **Hugging Face API** | Provides access to language models via API calls. |
| **DeepSeek Model** | The current default model for generating chatbot responses. |

---

## 📱 Features

- 🧩 Modular structure for handling chat messages and models  
- 💬 Real-time conversation flow  
- ⚡ Minimal, responsive UI with **React Native Paper**  
- 🔄 Easily switch or extend models through Hugging Face  
- 📦 Expo for fast development and preview  

---
## ⚙️ Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/chatbot-app.git
   cd chatbot-app
2. **Install dependencies**

   ```bash
   npm install
3. **Set up environment variables**
Create a .env.local file in the root directory:
   ```bash
   HUGGINGFACE_API_KEY=your_huggingface_api_key
4. **Run the app**
   ```bash
   npx expo start