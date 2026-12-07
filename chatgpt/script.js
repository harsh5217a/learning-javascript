
let vehicles = {

    car: `
    <svg viewBox="0 0 300 160">
        <path d="M35 105 L50 65 Q55 55 75 55
        L115 25 L195 25 L235 65 L265 75
        L275 105 L275 125 L25 125 L25 105 Z"
        fill="currentColor" stroke="black" stroke-width="4"/>

        <path d="M85 58 L120 32 L185 32 L215 58 Z"
        fill="lightblue" stroke="black" stroke-width="3"/>

        <circle cx="75" cy="125" r="20" fill="#333"/>
        <circle cx="225" cy="125" r="20" fill="#333"/>
        <circle cx="75" cy="125" r="8" fill="white"/>
        <circle cx="225" cy="125" r="8" fill="white"/>
    </svg>`,

    bus: `
    <svg viewBox="0 0 300 160">
        <rect x="25" y="25" width="250" height="105"
        rx="15" fill="currentColor" stroke="black" stroke-width="4"/>

        <rect x="40" y="40" width="45" height="35" fill="lightblue"/>
        <rect x="95" y="40" width="45" height="35" fill="lightblue"/>
        <rect x="150" y="40" width="45" height="35" fill="lightblue"/>
        <rect x="205" y="40" width="45" height="35" fill="lightblue"/>

        <circle cx="75" cy="130" r="18" fill="#333"/>
        <circle cx="225" cy="130" r="18" fill="#333"/>
    </svg>`,

    bike: `
    <svg viewBox="0 0 300 160">
        <circle cx="65" cy="110" r="35" fill="none" stroke="#333" stroke-width="7"/>
        <circle cx="235" cy="110" r="35" fill="none" stroke="#333" stroke-width="7"/>

        <path d="M65 110 L120 65 L170 110 L65 110
        L100 45 L145 45 L170 110 L235 110"
        fill="none" stroke="currentColor" stroke-width="9"
        stroke-linejoin="round"/>

        <path d="M105 45 L145 45 L170 65"
        stroke="#333" stroke-width="7" fill="none"/>

        <path d="M115 55 L170 55 L195 80"
        stroke="currentColor" stroke-width="14" fill="none"/>
    </svg>`,

    train: `
    <svg viewBox="0 0 300 160">
        <rect x="30" y="25" width="240" height="100"
        rx="15" fill="currentColor" stroke="black" stroke-width="4"/>

        <rect x="50" y="40" width="55" height="40" fill="lightblue"/>
        <rect x="120" y="40" width="55" height="40" fill="lightblue"/>
        <rect x="190" y="40" width="55" height="40" fill="lightblue"/>

        <circle cx="80" cy="130" r="15" fill="#333"/>
        <circle cx="220" cy="130" r="15" fill="#333"/>
    </svg>`,

    plane: `
    <svg viewBox="0 0 300 160">
        <path d="M145 10 L170 10 L185 70 L270 95
        L270 115 L185 105 L175 145 L145 145
        L135 105 L30 115 L30 95 L135 70 Z"
        fill="currentColor" stroke="black" stroke-width="4"/>
    </svg>`

};


// Select Vehicle
function selectVehicle(vehicle) {

    document.getElementById("vehicleImage").innerHTML =
        vehicles[vehicle];

    document.getElementById("vehicleName").innerHTML =
        vehicle.toUpperCase();

    speak(vehicle);

}


// Change Vehicle Colour
function changeColor(color, name) {

    document.getElementById("vehicleImage").style.color = color;

    document.getElementById("colorName").innerHTML =
        name.toUpperCase();

    speak(name);

}


// Sound Function
function speak(word) {

    let speech = new SpeechSynthesisUtterance(word);

    speech.lang = "en-US";
    speech.rate = 0.8;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);

}
