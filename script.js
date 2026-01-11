const apiUrl = "https://official-joke-api.appspot.com/random_joke";

// Selectăm elementele
const setupElement = document.getElementById("setup");
const punchlineElement = document.getElementById("punchline");
const idElement = document.getElementById("joke-id");
const typeElement = document.getElementById("joke-type");
const btnElement = document.getElementById("get-joke-btn");

async function fetchJoke() {
    // 1. Log start (Bonus Clean Code)
    console.log("--- Început cerere Fetch ---");
    
    try {
        setupElement.textContent = "Se încarcă...";
        punchlineElement.textContent = "";

        // 2. Fetch
        const response = await fetch(apiUrl);
        console.log("Status răspuns:", response.status);

        if (!response.ok) {
            throw new Error(`Eroare HTTP! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log("Datele primite:", data); // Log datele pentru debug

        // 3. Actualizează DOM
        setupElement.textContent = data.setup;
        punchlineElement.textContent = data.punchline;
        idElement.textContent = data.id;
        typeElement.textContent = data.type;

        console.log("DOM actualizat cu succes.");

    } catch (error) {
        // Gestionarea erorilor
        console.error("Cererea Fetch a eșuat:", error);
        setupElement.textContent = "Oops! A apărut o eroare.";
        alert("Eroare la preluarea glumei. Verifica consola.");
    }
}

// Event Listener
btnElement.addEventListener("click", fetchJoke);

// Apel inițial
fetchJoke();
