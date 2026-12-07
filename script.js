// ============================================
// ELEMENTS GRAB KARNA
// ============================================
let outputBox = document.getElementById('outputResult');

// ============================================
// TOASTIFY HELPER
// ============================================
function showToast(message, type = 'info') {
    const colors = {
        success: 'linear-gradient(to right, #00b09b, #96c93d)',
        error: 'linear-gradient(to right, #ff5f6d, #ffc371)',
        info: 'linear-gradient(to right, #2c3e50, #3498db)',
        warning: 'linear-gradient(to right, #f7971e, #ffd200)'
    };
    
    Toastify({
        text: message,
        duration: 3000,
        close: true,
        gravity: "top",
        position: "right",
        style: {
            background: colors[type] || colors.info,
            borderRadius: '8px',
            padding: '12px 20px',
            fontSize: '14px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
        }
    }).showToast();
}

// ============================================
// 1. IF ELSE EXAMPLE (WITH ALERT)
// ============================================
function ifElseExample() {
    let day = new Date().getDay();
    let dayName = "";
    
    if (day === 0) {
        dayName = "Sunday";
    } else if (day === 1) {
        dayName = "Monday";
    } else if (day === 2) {
        dayName = "Tuesday";
    } else if (day === 3) {
        dayName = "Wednesday";
    } else if (day === 4) {
        dayName = "Thursday";
    } else if (day === 5) {
        dayName = "Friday";
    } else if (day === 6) {
        dayName = "Saturday";
    }
    
    // ✅ Alert show karega
    alert("Today is " + dayName);
    
    // ✅ Output box mein bhi show karega
    outputBox.innerHTML = `<strong>If-Else Result:</strong><br>Today is ${dayName}`;
    
    // ✅ Toastify notification
    showToast(" Today is " + dayName, "success");
}

// ============================================
// 2. SWITCH EXAMPLE (WITH ALERT)
// ============================================
function switchExample() {
    let day = new Date().getDay();
    let dayName = "";
    
    switch (day) {
        case 0: dayName = "Sunday"; break;
        case 1: dayName = "Monday"; break;
        case 2: dayName = "Tuesday"; break;
        case 3: dayName = "Wednesday"; break;
        case 4: dayName = "Thursday"; break;
        case 5: dayName = "Friday"; break;
        case 6: dayName = "Saturday"; break;
        default: dayName = "Unknown";
    }
    
    // ✅ Alert show karega
    alert("Today is " + dayName);
    
    // ✅ Output box mein bhi show karega
    outputBox.innerHTML = `<strong>Switch Result:</strong><br>Today is ${dayName}`;
    
    // ✅ Toastify notification
    showToast(" Today is " + dayName, "success");
}

// ============================================
// 3. KEEP ASKING THE NAME (do-while loop)
// ============================================
function keepAskingName() {
    let name = "";
    let attempts = 0;
    let namesList = [];
    
    do {
        name = prompt("Enter your name (or type 'exit' to stop):");
        
        if (name === null) {
            showToast("Operation cancelled!", "info");
            break;
        }
        
        name = name.trim();
        
        if (name.toLowerCase() === 'exit') {
            showToast(" Exited!", "info");
            break;
        }
        
        if (name !== "") {
            namesList.push(name);
            attempts++;
            showToast("✅ Hello, " + name + "!", "success");
        } else {
            showToast("⚠️ Please enter a valid name!", "error");
        }
        
    } while (name.toLowerCase() !== 'exit');
    
    if (namesList.length > 0) {
        let html = `<strong> Names Entered (${namesList.length}):</strong><br>`;
        for (let i = 0; i < namesList.length; i++) {
            html += (i + 1) + ") " + namesList[i] + "<br>";
        }
        outputBox.innerHTML = html;
        
        // ✅ Alert bhi show karega
        alert("Names Entered: " + namesList.length);
        showToast("✅ " + namesList.length + " names entered!", "success");
    } else {
        outputBox.innerHTML = `<strong>❌ No names entered.</strong>`;
        alert("No names entered!");
    }
}

// ============================================
// CLEAR OUTPUT
// ============================================
function clearOutput() {
    outputBox.innerHTML = "";
    showToast("Output cleared!", "info");
}

// ============================================
// SEARCH CONTENT
// ============================================
function searchContent() {
    let searchTerm = document.getElementById('searchInput').value.trim();
    if (!searchTerm) {
        showToast("⚠️ Please enter a search term!", "warning");
        return;
    }
    showToast("🔍 Searching for: " + searchTerm, "info");
}

// ============================================
// INITIALIZATION
// ============================================
window.onload = function() {
    outputBox.innerHTML = '<strong>Welcome! Click any button to get started. </strong>';
    showToast(" Chapter 39-42 Loaded!", "info");
};

console.log("✅ Chapter 39-42 JavaScript loaded successfully!");