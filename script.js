// Find the HTML elements
const recordsContainer = document.querySelector("#records-container");
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const sortSelect = document.querySelector("#sort");
const summary = document.querySelector("#summary");

// Store all records loaded from JSON
let allRecords = [];

// Load records from data.json
const loadRecords = async () => {
  try {
    const response = await fetch("data.json");

    if (!response.ok) {
      throw new Error("Could not load records");
    }

    const data = await response.json();

    allRecords = data.records;

    // Display all records initially
    applyFilters();
  } catch (error) {
    recordsContainer.textContent = "Sorry! We could not load the records.";

    summary.textContent = "Information unavailable.";

    console.error("Loading error:", error);
  }
};

// Search, filter and sort records
const applyFilters = () => {
  // Get the user's search text
  const searchText = searchInput.value.toLowerCase();

  // Get selected category
  const selectedCategory = categorySelect.value;

  // Filter records by area and category
  let filteredRecords = allRecords.filter((record) => {
    const matchesArea = record.area.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" || record.type === selectedCategory;

    return matchesArea && matchesCategory;
  });

  // Sort records by frequency
  filteredRecords.sort((a, b) => {
    // Keep records with unknown frequency at the end
    if (a.frequency === null) return 1;
    if (b.frequency === null) return -1;

    if (sortSelect.value === "ascending") {
      return a.frequency - b.frequency;
    }

    return b.frequency - a.frequency;
  });

  // Update the summary using reduce()
  const totalKnownCollections = filteredRecords.reduce(
    (total, record) => total + (record.frequency ?? 0),
    0,
  );

  summary.textContent =
    `Showing ${filteredRecords.length} record(s). ` +
    `Total known collections per week: ${totalKnownCollections}.`;

  // Display the filtered records
  displayRecords(filteredRecords);
};

// Display records as cards
const displayRecords = (records) => {
  if (records.length === 0) {
    recordsContainer.innerHTML = "<p>No matching collection records found.</p>";
    return;
  }

  recordsContainer.innerHTML = records
    .map(
      (record) => `
        <article class="record-card">
            <h3>${record.name}</h3>
            <p><strong>Area:</strong> ${record.area}</p>
            <p><strong>Ward:</strong> ${record.ward}</p>
            <p><strong>Service type:</strong> ${record.type}</p>
            <p><strong>Frequency:</strong>
                ${record.frequency ?? "Not available"}
            </p>
            <p><strong>Fee:</strong>
                ${record.fee ?? "Not available"}
            </p>
            <p><strong>Status:</strong> ${record.status}</p>
        </article>
    `,
    )
    .join("");
};

// Listen for changes in the controls
searchInput.addEventListener("input", applyFilters);
categorySelect.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);

// Start the application
loadRecords();
