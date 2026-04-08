# 🎨 Cartoonify

A simple and elegant full-stack web application that allows you to instantly turn any image into a cartoon-style artwork. Built using Python, Flask, and OpenCV.

## ✨ Features
- **In-Memory Processing:** Processes images directly from RAM to avoid cluttered file storage.
- **Smart OpenCV Pipeline:** Uses advanced blurring and adaptive thresholding to create authentic cartoon effects.
- **Premium UI/UX:** A modern, minimal, aesthetic frontend interface with drag-and-drop support.
- **Lightning Fast:** Fully local and asynchronous with no page reloads required.

## 🚀 Getting Started

### Prerequisites

Make sure you have Python 3.8+ installed on your system.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Soutikkk/Cartoonify.git
   cd Cartoonify
   ```

2. **Install the required dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the Flask server:**
   ```bash
   python app.py
   ```

4. **Access the Web App:**
   Open your browser and navigate to `http://127.0.0.1:5000`

## 🛠️ Technology Stack
- **Backend:** Python, Flask
- **Image Processing:** OpenCV (`cv2`), NumPy
- **Frontend:** HTML5, CSS3 (Vanilla Vanilla), JavaScript

## 📷 How It Works
The image processing pipeline relies on standard Computer Vision techniques:
1. Converts the image to **Grayscale**.
2. Applies a **Median Blur** to reduce inherent noise.
3. Detects heavy lines using **Adaptive Edge Detection**.
4. Applies a **Bilateral Filter** to smooth out the colors while heavily preserving boundaries.
5. Combines the cleaned edges with the smooth color base via a **Bitwise operation**.

## 📄 License
This project is open-source and free to be used and modified.
