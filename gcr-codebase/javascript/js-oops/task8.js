// Q8. Movie Ticket Booking System (inheritance + prototype chain)

class MovieTicket {
  constructor(movieName, seatNo, price) {
    this.movieName = movieName;
    this.seatNo = seatNo;
    this.price = price;
  }
}

class OnlineTicket extends MovieTicket {
  constructor(movieName, seatNo, price, convenienceFee) {
    super(movieName, seatNo, price);
    this.convenienceFee = convenienceFee;
  }

  getTotalAmount() {
    return this.price + this.convenienceFee;
  }
}

// Added on the prototype after the classes are defined
MovieTicket.prototype.printTicket = function () {
  console.log(`Movie: ${this.movieName} | Seat: ${this.seatNo} | Price: Rs.${this.price}`);
};

const ticket = new OnlineTicket("Interstellar", "B12", 300, 40);

// Called on an OnlineTicket object, found through the prototype chain
ticket.printTicket();
console.log("Total amount:", ticket.getTotalAmount());

// Proof that the prototype chain is working
console.log("printTicket is own property of ticket?", ticket.hasOwnProperty("printTicket"));            // false
console.log("printTicket is on MovieTicket.prototype?", MovieTicket.prototype.hasOwnProperty("printTicket")); // true
console.log("OnlineTicket.prototype -> MovieTicket.prototype?",
  Object.getPrototypeOf(OnlineTicket.prototype) === MovieTicket.prototype);                                // true
