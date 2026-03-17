# 📝 To-Do List Web App

A simple and interactive To-Do List application built using **HTML, CSS, and JavaScript**.
This project allows users to easily manage daily tasks by adding, completing, and deleting them.

---

## 🚀 Features

* ➕ Add new tasks
* ✅ Mark tasks as completed
* ❌ Delete tasks
* 🎨 Clean and modern UI
* ⚡ Fast and responsive

---

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript (DOM Manipulation)

---

## 📂 Project Structure

📁 To-Do-List
│── index.html
│── style.css
│── app.js
│── icon.png
│── checked.png
│── unchecked.png

---

## 📸 UI Overview

* Input field to add tasks
* Button to submit tasks
* Task list with:

  * Click to mark complete
  * Cross (×) button to delete

---

## ⚙️ How It Works

### 1. Add Task

* User types in the input field
* Clicks **"Add"** button
* A new `<li>` element is created and added to the list

### 2. Mark as Completed

* Clicking on a task toggles the `cheked` class
* CSS applies:

  * Line-through text
  * Checked icon

### 3. Delete Task

* Clicking the ❌ (span element)
* Removes the parent `<li>` from the list

---

## 💡 Key JavaScript Concepts Used

* addEventListener()
* createElement()
* appendChild()
* classList.toggle()
* event delegation
* parentElement.remove()

---

## ⚠️ Note

There is a small typo in class name:

"cheked"

👉 Recommended fix:
"checked"

Also update in CSS accordingly.

---

## ▶️ How to Run

1. Download or clone the project
2. Open `index.html` in your browser
3. Start adding your tasks

---

## 🔮 Future Improvements

* 💾 Save tasks in Local Storage
* 📱 Improve mobile responsiveness
* 🎨 Add dark mode
* ✏️ Edit tasks feature
* 🔔 Add reminders

---

## 🙌 Author

**Ramim**
Aspiring Web Developer 🚀

---

## ⭐ Support

If you like this project, give it a ⭐ and share it!
