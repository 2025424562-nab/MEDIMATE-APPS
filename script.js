
function addMedicine() {
    let medicineName = prompt("Enter medicine name:");

    if (medicineName === null || medicineName.trim() === "") {
        return;
    }

    let medicineTime = prompt("Enter medication time (e.g. 8:00 AM):");

    if (medicineTime === null || medicineTime.trim() === "") {
        return;
    }

    let medicineList = document.getElementById("medicineList");

    let medicineItem = document.createElement("div");
    medicineItem.className = "medicine-item";

    medicineItem.innerHTML = `
        <h3>💊 ${escapeHTML(medicineName)}</h3>
        <p>⏰ ${escapeHTML(medicineTime)}</p>
        <button onclick="this.parentElement.remove()">
            Remove
        </button>
    `;

    medicineList.appendChild(medicineItem);
}

function escapeHTML(text) {
    return text.replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}
