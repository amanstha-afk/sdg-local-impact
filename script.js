// Find the HTML elements
const recordsContainer = document.querySelector("#records-container");
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const sortSelect = document.querySelector("#sort");
const summary = document.querySelector("#summary");

// Load saved favourites from browser storage
let favoriteIds = JSON.parse(localStorage.getItem("favoriteRecords")) || [];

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

    const savedRecords =
      JSON.parse(localStorage.getItem("communityRecords")) || [];
    allRecords = [...data.records, ...savedRecords];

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
            <button
                class="favorite-button"
                data-id="${record.id}"
                aria-pressed="${favoriteIds.includes(record.id)}"
            >
                ${
                  favoriteIds.includes(record.id)
                    ? "★ Remove Favourite"
                    : "☆ Add Favourite"
                }
            </button>
        </article>
    `,
    )
    .join("");
};

// Listen for changes in the controls
searchInput.addEventListener("input", applyFilters);
categorySelect.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);

// Find the report form and message area
const reportForm = document.querySelector("#reportForm");
const formMessage = document.querySelector("#formMessage");

// Handle form submission
reportForm.addEventListener("submit", (event) => {
  // Stop the page from refreshing
  event.preventDefault();

  // Read the form values
  const name = document.querySelector("#reportName").value.trim();
  const area = document.querySelector("#reportArea").value.trim();
  const ward = Number(document.querySelector("#reportWard").value);
  const type = document.querySelector("#reportType").value;
  const frequency = Number(document.querySelector("#reportFrequency").value);
  const feeInput = document.querySelector("#reportFee").value;

  const fee = feeInput === "" ? null : Number(feeInput);

  // Validate the information
  if (!name || !area || !type) {
    formMessage.textContent = "Please complete all required fields.";
    return;
  }

  if (!Number.isInteger(ward) || ward < 1) {
    formMessage.textContent = "Please enter a valid ward number.";
    return;
  }

  if (!Number.isFinite(frequency) || frequency < 0) {
    formMessage.textContent = "Please enter a valid collection frequency.";
    return;
  }

  if (fee !== null && (!Number.isFinite(fee) || fee < 0)) {
    formMessage.textContent = "Please enter a valid fee.";
    return;
  }

  // Create the new record
  const newRecord = {
    id: Date.now(),
    name,
    area,
    ward,
    type,
    frequency,
    fee,
    status: "Community submission - unverified",
    source: "Website report form",
  };

  // Read existing community submissions
  const savedRecords =
    JSON.parse(localStorage.getItem("communityRecords")) || [];

  // Add the new record
  savedRecords.push(newRecord);

  // Save records in browser storage
  localStorage.setItem("communityRecords", JSON.stringify(savedRecords));

  // Add the record to the current website
  allRecords.push(newRecord);

  // Refresh the displayed records
  applyFilters();

  // Show success message
  formMessage.textContent =
    "Thank you! Your report has been saved as an unverified submission.";

  // Clear the form
  reportForm.reset();
});

// Handle favourite button clicks
recordsContainer.addEventListener("click", (event) => {
  const button = event.target.closest(".favorite-button");

  // Stop if another part of the card was clicked
  if (!button) return;

  const recordId = Number(button.dataset.id);

  if (favoriteIds.includes(recordId)) {
    // Remove from favourites
    favoriteIds = favoriteIds.filter((id) => id !== recordId);
  } else {
    // Add to favourites
    favoriteIds.push(recordId);
  }

  // Save favourites in browser storage
  localStorage.setItem("favoriteRecords", JSON.stringify(favoriteIds));

  // Refresh the cards
  applyFilters();
});
// Start the application
loadRecords();
