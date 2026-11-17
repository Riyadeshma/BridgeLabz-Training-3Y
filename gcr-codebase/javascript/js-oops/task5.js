// Q5. Ride-Sharing Application

class User {
  constructor(name, rating) {
    this.name = name;
    this.rating = rating;
  }
}

class Driver extends User {
  constructor(name, rating, vehicleDetails) {
    super(name, rating);
    this.vehicleDetails = vehicleDetails;
  }
}

class Trip {
  constructor(fromLocation, toLocation, distance) {
    this.fromLocation = fromLocation;
    this.toLocation = toLocation;
    this.distance = distance;
  }

  calculateFare() {
    if (this.distance === undefined || this.distance === null) {
      throw new Error("Distance is required to calculate fare");
    }
    if (this.distance < 0) {
      throw new Error("Distance cannot be negative");
    }
    const baseFare = 50;
    const perKm = 12;
    return baseFare + this.distance * perKm;
  }
}

const driver = new Driver("Suresh", 4.8, { model: "Swift Dzire", number: "UP80 AB 1234" });
console.log(`Driver: ${driver.name} (${driver.rating}) - ${driver.vehicleDetails.model}`);

const trips = [
  new Trip("Mathura", "Agra", 55),
  new Trip("Agra", "Delhi", -10), // negative distance
  new Trip("Delhi", "Noida"),     // distance missing
];

trips.forEach((t) => {
  try {
    console.log(`${t.fromLocation} -> ${t.toLocation}: Fare = Rs.${t.calculateFare()}`);
  } catch (err) {
    console.log(`${t.fromLocation} -> ${t.toLocation}: Error - ${err.message}`);
  }
});
