# JSMethods – JavaScript Methods Reference

A responsive web application for browsing, searching, sorting, and running **JavaScript Array and String methods**, built using only **HTML5, CSS3, and ES6+ JavaScript** (Case Study No. 78).

**Submitted By:** Sanika Sonawane  
**Roll No.:** 150096726161  

---

## Features
- **Async Data Loading:** Fetches 14 method records (7 `array`, 7 `string`) from `jsmethods.json` using `fetch()` and `async/await` with error handling.
- **Live Search:** Filters cards in real time by method name or type using `.filter()` (`"No records found"` shown when nothing matches).
- **Sorting:** Sort cards by **Method Name (A–Z)** or **Type (Array / String)** using `.sort()`.
- **Interactive Cards:**
  - **Single-click** a card to view its **Example** and **Expected Result**.
  - **Double-click** a card to execute the stored function and display its live return value in the **Output Box**.
- **Responsive Design:** Built with CSS Flexbox and media queries (`768px` for tablet, `480px` for mobile).

---

## Project Structure
```text
├── index.html
├── style.css
├── script.js
├── jsmethods.json
└── deliverables/
    ├── Case_Study_78_Report.docx
    ├── Case_Study_78_Presentation.pptx
    └── screenshots/
        ├── 01_desktop_home.png
        ├── 02_desktop_click_dblclick.png
        ├── 03_desktop_search_sort.png
        ├── 04_desktop_no_records.png
        └── 05_mobile_view.png
```

---

## How to Run Locally
Because `fetch()` requires an HTTP server to read `jsmethods.json`:

1. **VS Code Live Server:** Open the folder in VS Code, right-click `index.html`, and select **Open with Live Server**.
2. **Python Server:**
   ```bash
   python3 -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.
