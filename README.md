# React FastAPI Pipeline Builder

A modern, full-stack application for visually constructing and validating data processing pipelines. Built with **React Flow**, **Tailwind CSS**, and **FastAPI**.

![Project Screenshot](https://via.placeholder.com/800x400?text=Pipeline+Builder+UI) 
*(Add your screenshot here)*

## 🚀 Features

-   **Visual Editor**: Drag-and-drop interface to connect Inputs, LLMs, Text processors, and Outputs.
-   **Dynamic Nodes**: 
    -   **Text Node**: Auto-resizing textarea with **variable detection**. Typing `{{prompt}}` automatically creates a connectable input handle.
    -   **Color Coding**: Instant visual distinction between node types (Indigo for Inputs, Purple for LLMs, etc.).
-   **Real-time Validation**: 
    -   Submitting the pipeline sends the graph to a **FastAPI** backend.
    -   Validates structure (Directed Acyclic Graph check) to prevent infinite loops.
    -   Calculates node and edge metrics.
-   **Modern UI**: Glass-morphism toolbar, dot-pattern background, and responsive design using **Tailwind CSS**.

## 🛠️ Tech Stack

-   **Frontend**: React, React Flow, Tailwind CSS
-   **Backend**: Python, FastAPI, NetworkX (logic implemented manually), Pydantic
-   **State Management**: Zustand

## 📦 Installation & Running

### 1. Backend Setup
The backend handles the graph validation logic.

```bash
cd backend
# Create a virtual environment (optional but recommended)
python -m venv venv
# Activate: source venv/bin/activate (Mac/Linux) or .\venv\Scripts\activate (Windows)

# Install dependencies
pip install fastapi uvicorn requests python-multipart

# Start the server
python -m uvicorn main:app --reload
```
*The API will start at `http://127.0.0.1:8000`*

### 2. Frontend Setup
The frontend provides the interactive canvas.

```bash
cd frontend
# Install dependencies
npm install

# Start the development server
npm start
```
*The app will open at `http://localhost:3000`*

## 💡 How to Use
1.  **Drag Nodes**: Pull "Input", "LLM", or "Text" nodes from the top-left toolbar.
2.  **Connect**: Drag a line from a valid source handle (right) to a target handle (left).
3.  **Variables**: In a Text node, type `{{variableName}}` to dynamically create a new input connection.
4.  **Verify**: Click the floating **Submit Pipeline** button. An alert will confirm if your pipeline is valid (DAG) and show the node/edge count.
