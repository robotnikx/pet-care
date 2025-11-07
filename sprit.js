// --- Pet State Variables ---
let pet = {
    name: "Buddy",
    hunger: 100,
    cleanliness: 100,
    energy: 100,
    isSleeping: false
};

// --- DOM Elements ---
const petImage = document.getElementById('petImage');
const petNameEl = document.getElementById('petName');
const hungerValue = document.getElementById('hungerValue');
const cleanValue = document.getElementById('cleanValue');
const energyValue = document.getElementById('energyValue');
const hungerBar = document.getElementById('hungerBar');
const cleanBar = document.getElementById('cleanBar');
const energyBar = document.getElementById('energyBar');

// Action Buttons
const feedBtn = document.getElementById('feedBtn');
const cleanBtn = document.getElementById('cleanBtn');
const sleepBtn = document.getElementById('sleepBtn');

// Setup Elements
const nameInput = document.getElementById('nameInput');
const photoUpload = document.getElementById('photoUpload');
const saveBtn = document.getElementById('saveBtn');

// --- Core Game Loop Functions ---

/**
 * Updates the display (name, bars, values) based on the pet object's state.
 */
function updateDisplay() {
    // Update Pet Name
    petNameEl.textContent = pet.name;

    // Update Status Values
    hungerValue.textContent = `${pet.hunger}%`;
    cleanValue.textContent = `${pet.cleanliness}%`;
    energyValue.textContent = `${pet.energy}%`;

    // Update Status Bars (Width and Color)
    hungerBar.style.width = `${pet.hunger}%`;
    cleanBar.style.width = `${pet.cleanliness}%`;
    energyBar.style.width = `${pet.energy}%`;
    
    // Add visual feedback for low stats
    hungerBar.style.backgroundColor = pet.hunger < 30 ? '#d32f2f' : '#f44336';
    // You can add more visual changes for danger zones!

    // Update Pet Image State (Sleeping/Awake)
    if (pet.isSleeping) {
        petImage.classList.add('sleeping');
        petImage.classList.remove('awake');
        // Disable buttons when sleeping
        feedBtn.disabled = cleanBtn.disabled = true;
    } else {
        petImage.classList.add('awake');
        petImage.classList.remove('sleeping');
        // Enable buttons when awake
        feedBtn.disabled = cleanBtn.disabled = false;
    }
}

/**
 * Simulates the pet's status degrading over time.
 */
function decayStatus() {
    if (!pet.isSleeping) {
        // Stats decay faster when awake
        pet.hunger = Math.max(0, pet.hunger - 5);
        pet.cleanliness = Math.max(0, pet.cleanliness - 3);
        pet.energy = Math.max(0, pet.energy - 2);
    } else {
        // Only Energy regenerates while sleeping
        pet.energy = Math.min(100, pet.energy + 10);
        
        // Hunger still decays slowly when sleeping
        pet.hunger = Math.max(0, pet.hunger - 1);
    }

    // Check for "Game Over" (Optional - you can add a pop-up here)
    if (pet.hunger === 0 || pet.energy === 0) {
        console.log(`${pet.name} is not happy!`);
        // In a real game, you'd show a "Game Over" screen.
    }
    
    updateDisplay();
}

// --- Action Functions (What the buttons do) ---

feedBtn.addEventListener('click', () => {
    // Increase hunger, maxing out at 100
    pet.hunger = Math.min(100, pet.hunger + 15);
    // Feeding makes them a little tired/dirty
    pet.energy = Math.max(0, pet.energy - 5);
    pet.cleanliness = Math.max(0, pet.cleanliness - 2);
    updateDisplay();
});

cleanBtn.addEventListener('click', () => {
    // Increase cleanliness, maxing out at 100
    pet.cleanliness = Math.min(100, pet.cleanliness + 20);
    // Cleaning is a lot of work!
    pet.energy = Math.max(0, pet.energy - 10);
    updateDisplay();
});

sleepBtn.addEventListener('click', () => {
    // Toggle sleep state
    pet.isSleeping = !pet.isSleeping;
    sleepBtn.textContent = pet.isSleeping ? 'Wake Up! ☀️' : 'Put to Bed 😴';
    updateDisplay();
});

// --- Setup Functions ---

saveBtn.addEventListener('click', () => {
    const newName = nameInput.value.trim();
    if (newName) {
        pet.name = newName;
    }
    
    // Process image upload
    const file = photoUpload.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            petImage.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
    
    // Hide setup panel after saving (optional)
    document.querySelector('.setup-panel').style.display = 'none';

    updateDisplay();
});

// --- Initialization ---

// 1. Initial display setup
updateDisplay();

// 2. Start the game loop: decay status every 3 seconds (3000 milliseconds)
// This is the heart of the "Tamagotchi" mechanic!
setInterval(decayStatus, 3000); 

// You can save the pet's data to localStorage so it persists even if the
// user closes the page!