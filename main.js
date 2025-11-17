// Polkadot API placeholder (for future real chain integration)
const { ApiPromise, WsProvider } = polkadotApi;

let api;

async function connect() {
    const provider = new WsProvider("wss://westend-rpc.polkadot.io");
    api = await ApiPromise.create({ provider });
    console.log("Connected to Polkadot Westend (simulated storage for now)");
}

connect();

// Save encrypted note (multi-note support)
async function saveNote() {
    const note = document.getElementById("noteInput").value;
    const key = document.getElementById("aesKey").value;
    const id = document.getElementById("noteId").value;

    if (!note || !key || !id) {
        alert("Please fill in all fields!");
        return;
    }

    // AES encrypt note
    const encrypted = CryptoJS.AES.encrypt(note, key).toString();

    // Store encrypted note in localStorage as simulation of on-chain storage
    let notes = JSON.parse(localStorage.getItem("notes") || "{}");
    notes[id] = encrypted;
    localStorage.setItem("notes", JSON.stringify(notes));

    alert("Note encrypted and saved locally! (Simulating on-chain storage)");
}

// Read and decrypt note
function readNote() {
    const id = document.getElementById("readId").value;
    const key = document.getElementById("readKey").value;

    let notes = JSON.parse(localStorage.getItem("notes") || "{}");
    const encrypted = notes[id];

    if (!encrypted) {
        document.getElementById("result").innerText = "No note found with this ID.";
        return;
    }

    try {
        const decrypted = CryptoJS.AES.decrypt(encrypted, key).toString(CryptoJS.enc.Utf8);
        document.getElementById("result").innerText = decrypted || "Wrong AES key!";
    } catch (e) {
        document.getElementById("result").innerText = "Decryption error!";
    }
}
