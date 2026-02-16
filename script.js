// ---------------- Task 1 ----------------
function showWelcome() {
    alert("Welcome to Smart City Transport Portal - Mumbai");
    console.log("Mumbai Transport Portal Loaded Successfully");
}

// ---------------- Task 2 ----------------
function showDateTime() {
    var currentDate = new Date();
    document.getElementById("datetime").innerHTML = currentDate;
}

// ---------------- Task 3 ----------------
function showRoutes() {
    document.getElementById("routes").innerHTML =
        "<ul>" +
        "<li>Route 101 - CST to Dadar</li>" +
        "<li>Route 102 - Andheri to Bandra</li>" +
        "<li>Route 103 - Borivali to Thane</li>" +
        "<li>Route 104 - Kurla to Powai</li>" +
        "<li>Route 105 - Colaba to Navi Mumbai</li>" +
        "</ul>";
}

// ---------------- Task 4 ----------------
function calculateFare() {
    var stops = document.getElementById("stops").value;
    var fare = stops * 5;   // assuming ₹5 per stop
    document.getElementById("fareResult").innerHTML =
        "Total Fare: ₹" + fare;
}

// ---------------- Task 5 ----------------
function checkAvailability() {
    var now = new Date();
    var hour = now.getHours();

    if (hour >= 5 && hour <= 23) {
        document.getElementById("availability").innerHTML =
            "Mumbai Bus Service is Available";
    } else {
        document.getElementById("availability").innerHTML =
            "Mumbai Bus Service is Not Available (Operating Hours: 5 AM - 11 PM)";
    }
}

// ---------------- Task 6 ----------------
var stopsArray = [
    "CST",
    "Dadar",
    "Andheri",
    "Bandra",
    "Borivali",
    "Thane",
    "Kurla",
    "Powai",
    "Colaba",
    "Navi Mumbai"
];

var list = "";
for (var i = 0; i < stopsArray.length; i++) {
    list += "<li>" + stopsArray[i] + "</li>";
}
document.getElementById("stopList").innerHTML = list;

// ---------------- Task 7 ----------------
function searchStop() {
    var input = document.getElementById("searchStop").value;
    var found = false;

    for (var i = 0; i < stopsArray.length; i++) {
        if (stopsArray[i].toLowerCase() === input.toLowerCase()) {
            found = true;
            break;
        }
    }

    if (found) {
        document.getElementById("searchResult").innerHTML =
            input + " Stop Found in Mumbai Bus Network";
    } else {
        document.getElementById("searchResult").innerHTML =
            "Stop Not Found in Mumbai Bus Network";
    }
}

// ---------------- Task 8 ----------------
function showRoute() {
    var route = document.getElementById("routeNumber").value;

    if (route == "101") {
        document.getElementById("routeResult").innerHTML =
            "Route 101: CST → Dadar → Bandra";
    }
    else if (route == "102") {
        document.getElementById("routeResult").innerHTML =
            "Route 102: Andheri → Santacruz → Bandra";
    }
    else if (route == "103") {
        document.getElementById("routeResult").innerHTML =
            "Route 103: Borivali → Malad → Goregaon → Andheri";
    }
    else if (route == "104") {
        document.getElementById("routeResult").innerHTML =
            "Route 104: Kurla → Ghatkopar → Powai";
    }
    else if (route == "105") {
        document.getElementById("routeResult").innerHTML =
            "Route 105: Colaba → Marine Drive → CST → Navi Mumbai";
    }
    else {
        document.getElementById("routeResult").innerHTML =
            "Route not found in Mumbai Network";
    }
}

// ---------------- Task 9 ----------------
function showDelay() {
    document.getElementById("delayMessage").innerHTML =
        "Due to Mumbai traffic, the bus is delayed by 15 minutes.";
}

// ---------------- Task 10 ----------------
var schedule = [
    { route: "101 (CST-Dadar)", departure: "6:00 AM", arrival: "6:45 AM" },
    { route: "102 (Andheri-Bandra)", departure: "8:30 AM", arrival: "9:15 AM" },
    { route: "103 (Borivali-Andheri)", departure: "12:00 PM", arrival: "1:00 PM" },
    { route: "104 (Kurla-Powai)", departure: "3:00 PM", arrival: "3:40 PM" },
    { route: "105 (Colaba-Navi Mumbai)", departure: "6:30 PM", arrival: "7:45 PM" }
];

var table = document.getElementById("scheduleTable");

for (var i = 0; i < schedule.length; i++) {
    var row = table.insertRow();
    row.insertCell(0).innerHTML = schedule[i].route;
    row.insertCell(1).innerHTML = schedule[i].departure;
    row.insertCell(2).innerHTML = schedule[i].arrival;
}