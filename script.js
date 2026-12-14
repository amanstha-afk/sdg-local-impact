
// Select the HTML element where records will appear
const recordsContainer = document.querySelector("#records-container");

// Load records from data.json
const loadRecords = async () => {
    try {
        const response = await fetch("data.json");

        // Check whether the request was successful
        if (!response.ok) {
            throw new Error("Could not load records");
        }

        // Convert the JSON response into JavaScript data
        const data = await response.json();

        // Display the records
        displayRecords(data.records);

    } catch (error) {
        recordsContainer.innerHTML = `
            <p>Sorry! We could not load the waste collection records.
            Please try again later.</p>
        `;

        console.error("Error:", error);
    }
};

// Create and display record cards
const displayRecords = (records) => {
    recordsContainer.innerHTML = "";

    if (records.length === 0) {
        recordsContainer.innerHTML = "<p>No records found.</p>";
        return;
    }

    records.forEach((record) => {
        const card = document.createElement("article");

        card.className = "record-card";

        card.innerHTML = `
            <h3>${record.name}</h3>
            <p><strong>Area:</strong> ${record.area}</p>
            <p><strong>Ward:</strong> ${record.ward}</p>
            <p><strong>Service type:</strong> ${record.type}</p>
            <p><strong>Frequency:</strong> ${record.frequency ?? "Not available"}</p>
            <p><strong>Fee:</strong> ${record.fee ?? "Not available"}</p>
            <p><strong>Status:</strong> ${record.status}</p>
        `;

        recordsContainer.appendChild(card);
    });
};

// Start loading records
loadRecords();
