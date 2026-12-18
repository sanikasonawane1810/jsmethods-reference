const cardsContainer = document.getElementById("cardsContainer");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const outputText = document.getElementById("outputText");
const statusMessage = document.getElementById("statusMessage");

let allMethods = [];

// Small runnable functions for each method
const exampleFunctions = {
  "map()": () => [1, 2, 3, 4].map((n) => n * 2),
  "filter()": () => [10, 25, 30, 15].filter((n) => n > 20),
  "reduce()": () => [1, 2, 3, 4].reduce((sum, n) => sum + n, 0),
  "find()": () => [5, 12, 8, 130].find((n) => n > 10),
  "push()": () => {
    const nums = [10, 20];
    return nums.push(30);
  },
  "slice()": () => ["a", "b", "c", "d"].slice(1, 3),
  "join()": () => ["HTML", "CSS", "JS"].join(" - "),
  "toUpperCase()": () => "javascript".toUpperCase(),
  "toLowerCase()": () => "WEB DEV".toLowerCase(),
  "trim()": () => "   hello world   ".trim(),
  "split()": () => "red,green,blue".split(","),
  "replace()": () => "Hello Java".replace("Java", "JS"),
  "indexOf()": () => "Frontend".indexOf("end"),
  "substring()": () => "Developer".substring(0, 4)
};

// Fetch JSON data on page load
async function loadMethods() {
  statusMessage.textContent = "Loading methods...";
  try {
    const response = await fetch("jsmethods.json");
    if (!response.ok) {
      throw new Error("Failed to fetch JSON");
    }
    allMethods = await response.json();
    displayCards(allMethods);
  } catch (error) {
    statusMessage.textContent = "Unable to load methods data. Please open using Live Server.";
  }
}

// Render method cards to the DOM
function displayCards(methods) {
  cardsContainer.innerHTML = "";

  if (methods.length === 0) {
    statusMessage.textContent = "No records found";
    return;
  }

  statusMessage.textContent = "";

  const cards = methods.map((item) => {
    const card = document.createElement("article");
    card.className = "method-card";

    const header = document.createElement("div");
    header.className = "card-header";

    const title = document.createElement("h3");
    title.textContent = item.method;

    const badge = document.createElement("span");
    badge.className = `badge ${item.type}`;
    badge.textContent = item.type;

    header.append(title, badge);

    const syntaxLabel = document.createElement("p");
    syntaxLabel.className = "field-label";
    syntaxLabel.textContent = "Syntax";

    const syntaxCode = document.createElement("code");
    syntaxCode.className = "code-block";
    syntaxCode.textContent = item.syntax;

    const hint = document.createElement("p");
    hint.className = "card-hint";
    hint.textContent = "Click to view example • Double-click to run";

    const details = document.createElement("div");
    details.className = "card-details";

    if (item.example) {
      const exampleLabel = document.createElement("p");
      exampleLabel.className = "field-label";
      exampleLabel.textContent = "Example";

      const exampleCode = document.createElement("code");
      exampleCode.className = "code-block";
      exampleCode.textContent = item.example;

      const resultLabel = document.createElement("p");
      resultLabel.className = "field-label";
      resultLabel.textContent = "Expected Result";

      const resultCode = document.createElement("code");
      resultCode.className = "code-block";
      resultCode.textContent = item.result || "No result specified";

      details.append(exampleLabel, exampleCode, resultLabel, resultCode);
    } else {
      const noExample = document.createElement("p");
      noExample.className = "field-label";
      noExample.textContent = "No example available for this method.";
      details.append(noExample);
    }

    card.append(header, syntaxLabel, syntaxCode, hint, details);

    // Single click shows example and expected result
    card.addEventListener("click", () => {
      document.querySelectorAll(".method-card.active").forEach((el) => {
        if (el !== card) el.classList.remove("active");
      });
      card.classList.add("active");
    });

    // Double click runs the stored example function and updates output box
    card.addEventListener("dblclick", () => {
      const fn = exampleFunctions[item.method];
      if (!fn) {
        outputText.textContent = `${item.method} -> No runnable example available.`;
        return;
      }
      const value = fn();
      const formatted = typeof value === "string" ? `"${value}"` : JSON.stringify(value);
      outputText.textContent = `${item.method} => ${formatted}`;
    });

    return card;
  });

  cards.forEach((card) => cardsContainer.appendChild(card));
}

// Apply search filter and sort option
function updateView() {
  const query = searchInput.value.trim().toLowerCase();
  const sortBy = sortSelect.value;

  let filtered = allMethods.filter((item) => {
    return (
      item.method.toLowerCase().includes(query) ||
      item.type.toLowerCase().includes(query)
    );
  });

  if (sortBy === "name") {
    filtered = [...filtered].sort((a, b) => a.method.localeCompare(b.method));
  } else if (sortBy === "type") {
    filtered = [...filtered].sort((a, b) => {
      const typeCompare = a.type.localeCompare(b.type);
      return typeCompare !== 0 ? typeCompare : a.method.localeCompare(b.method);
    });
  }

  displayCards(filtered);
}

searchInput.addEventListener("input", updateView);
sortSelect.addEventListener("change", updateView);

loadMethods();
