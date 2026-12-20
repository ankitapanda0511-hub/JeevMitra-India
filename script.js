function generateSOS() {
  const animal = document.getElementById("animal-type").value;
  const landmark = document.getElementById("landmark").value || "Not specified";
  const outputBox = document.getElementById("sos-output");
  const sosText = document.getElementById("sos-text");

  sosText.innerText = "Fetching your live GPS coordinates... Please allow location access.";
  outputBox.style.display = "block";

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const mapsLink = "https://openstreetmap.org" + lat + "&mlon=" + lng + "#map=17/" + lat + "/" + lng;
        sosText.innerText = `🚨 EMERGENCY ANIMAL SOS 🚨\nCondition: ${animal}\nLandmark: ${landmark}\nLive GPS Pin: ${mapsLink}\n\nPlease help or forward to nearest active rescuer/vet!`;
      },
      () => {
        sosText.innerText = `🚨 EMERGENCY ANIMAL SOS 🚨\nCondition: ${animal}\nLandmark: ${landmark}\n(GPS permission denied—please share your live pin manually on WhatsApp)`;
      }
    );
  }
}

function copySOS() {
  navigator.clipboard.writeText(document.getElementById("sos-text").innerText);
  alert("SOS Alert with GPS link copied! Paste it straight into WhatsApp rescue groups.");
}

function filterNGOs() {
  const query = document.getElementById("ngo-search").value.toLowerCase();
  const items = document.getElementsByClassName("ngo-item");
  for (let i = 0; i < items.length; i++) {
    items[i].style.display = items[i].innerText.toLowerCase().includes(query) ? "block" : "none";
  }
}
