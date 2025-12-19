import React, { useEffect, useState } from "react";
import "./TopThree.css";

export default function TopThree() {
  const [drivers, setDrivers] = useState([]);

  // Map driver full names to image paths
  const driverImages = {
    "Max Verstappen": "/images/verstappen.jpg",
    "Oscar Piastri": "/images/piastri.jpg",
    "Lando Norris": "/images/norris.jpg",
  };

  useEffect(() => {
    console.log("Fetching drivers...");
    fetch("http://localhost:8080/api/drivers")
      .then((res) => res.json())
      .then((data) => {
        console.log("Received data:", data);
        const sorted = data.sort((a, b) => b.points - a.points);
        setDrivers(sorted.slice(0, 3));
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <div className="top-three-container">
      {drivers.map((driver, index) => {
        const fullName = `${driver.firstName} ${driver.lastName}`;
        const imageSrc = driverImages[fullName];

        return (
          <div key={index} className={`card card-${index + 1}`}>
            {imageSrc && (
              <img src={imageSrc} alt={fullName} className="driver-img" />
            )}

            <h2>{index + 1} Place</h2>
            <h3>{fullName}</h3>

            <p>
              <strong>Team:</strong> {driver.team}
            </p>
            <p>
              <strong>Points:</strong> {driver.points}
            </p>
            <p>
              <strong>Wins:</strong> {driver.wins}
            </p>
            <p>
              <strong>Podiums:</strong> {driver.podiums}
            </p>
          </div>
        );
      })}
    </div>
  );
}
