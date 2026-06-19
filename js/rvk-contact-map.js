(function () {
  "use strict";

  function initMap() {
    var mapEl = document.getElementById("rvk-office-map");
    if (!mapEl || typeof L === "undefined") {
      return;
    }

    var offices = [
      { name: "Chennai — Registered Office", coords: [13.0827, 80.2707], link: "https://maps.app.goo.gl/aAKgKjsAaHcchbJy8" },
      { name: "Bengaluru — Second Office (FF-A, Sanjay Nagar)", coords: [13.0319, 77.5768], link: "https://maps.app.goo.gl/Zac2eAxMn4QXW2xX8" },
      { name: "Hyderabad", coords: [17.3850, 78.4867], link: "https://maps.app.goo.gl/1njwu2pvvJaA1afB9" },
      { name: "Bengaluru (Sanjay Nagar) — FF-B And SF-B", coords: [13.0330, 77.5750], link: "https://maps.app.goo.gl/Zac2eAxMn4QXW2xX8" },
      { name: "Devanahalli", coords: [13.2483, 77.7127], link: "https://maps.app.goo.gl/CvNsTBrMrFrWCM1A9" },
      { name: "Mumbai (Sion East)", coords: [19.0371, 72.8634], link: "https://maps.app.goo.gl/2c8eJ6Q1EPvZQUKX9" },
      { name: "Basavanagudi", coords: [12.9417, 77.5755], link: "https://maps.app.goo.gl/C7ACuFCxRVcXPAQW6" },
      { name: "Bangalore (K Narayanpura)", coords: [13.0601, 77.6441], link: "https://maps.app.goo.gl/oBgqmGCYwN1xqrfEA" },
      { name: "Vijayawada (Gollapudi)", coords: [16.5517, 80.5751], link: "https://maps.app.goo.gl/GC2jzmq1hpLx7pZk9" },
      { name: "Nashik", coords: [19.9975, 73.7898], link: "https://maps.app.goo.gl/C2ygp69FPr3mf2vf9" }
    ];

    var map = L.map("rvk-office-map", {
      scrollWheelZoom: false
    }).setView([16.5, 78.5], 6);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: "&copy; <a href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\" rel=\"noopener noreferrer\">OpenStreetMap</a> contributors"
    }).addTo(map);

    var markerIcon = L.divIcon({
      className: "rvk-map-marker-wrap",
      html: '<span class="rvk-map-marker" aria-hidden="true"></span>',
      iconSize: [26, 26],
      iconAnchor: [13, 26],
      popupAnchor: [0, -28]
    });

    var bounds = [];

    offices.forEach(function (office) {
      var marker = L.marker(office.coords, { icon: markerIcon }).addTo(map);
      bounds.push(office.coords);

      marker.bindPopup(
        '<div class="rvk-map-popup">' +
          "<h6>" + office.name + "</h6>" +
          '<a href="' + office.link + '" target="_blank" rel="noopener noreferrer">' +
            "Open in Google Maps <i class=\"fa fa-long-arrow-right\"></i>" +
          "</a>" +
        "</div>"
      );
    });

    if (bounds.length) {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 7 });
    }

    map.on("click", function () {
      map.scrollWheelZoom.enable();
    });

    map.on("mouseout", function () {
      map.scrollWheelZoom.disable();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMap);
  } else {
    initMap();
  }
})();
