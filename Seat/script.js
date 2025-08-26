// Theater Seat Booking System
class TheaterBooking {
    constructor() {
        this.selectedSeats = new Set();
        this.moviePrice = 150; // Default movie price
        this.occupiedSeats = this.generateRandomOccupiedSeats();
        this.init();
    }

    // Initialize the application
    init() {
        this.generateSeatingLayout();
        this.attachEventListeners();
        this.updateBookingSummary();
    }

    // Generate random occupied seats for demo
    generateRandomOccupiedSeats() {
        const occupied = new Set();
        const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M'];
        
        // Add some random occupied seats
        for (let i = 0; i < 30; i++) {
            const randomRow = rows[Math.floor(Math.random() * rows.length)];
            const randomSeat = Math.floor(Math.random() * 19) + 1;
            occupied.add(`${randomRow}${randomSeat}`);
        }
        
        return occupied;
    }

    // Generate the complete seating layout
    generateSeatingLayout() {
        const seatingArea = document.getElementById('seating-area');
        const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M'];
        
        seatingArea.innerHTML = '';
        
        rows.forEach(rowLetter => {
            const rowElement = this.createRow(rowLetter);
            seatingArea.appendChild(rowElement);
        });
    }

    // Create a single row with 19 seats
    createRow(rowLetter) {
        const row = document.createElement('div');
        row.className = 'seat-row';
        
        // Row label
        const label = document.createElement('div');
        label.className = 'row-label';
        label.textContent = rowLetter;
        row.appendChild(label);
        
        // Seats container
        const seatsContainer = document.createElement('div');
        seatsContainer.className = 'seats-container';
        
        // Create 19 seats
        for (let seatNum = 1; seatNum <= 19; seatNum++) {
            const seat = this.createSeat(rowLetter, seatNum);
            seatsContainer.appendChild(seat);
        }
        
        row.appendChild(seatsContainer);
        return row;
    }

    // Create individual seat element
    createSeat(row, number) {
        const seat = document.createElement('div');
        const seatId = `${row}${number}`;
        
        seat.className = 'seat';
        seat.dataset.seatId = seatId;
        seat.textContent = number;
        
        // Set seat state
        if (this.occupiedSeats.has(seatId)) {
            seat.classList.add('occupied');
        } else {
            seat.classList.add('available');
        }
        
        return seat;
    }

    // Handle seat click events
    handleSeatClick(event) {
        const seat = event.target;
        
        if (!seat.classList.contains('seat') || seat.classList.contains('occupied')) {
            return;
        }
        
        const seatId = seat.dataset.seatId;
        
        if (seat.classList.contains('selected')) {
            // Deselect seat
            seat.classList.remove('selected');
            seat.classList.add('available');
            this.selectedSeats.delete(seatId);
        } else {
            // Select seat
            seat.classList.remove('available');
            seat.classList.add('selected');
            this.selectedSeats.add(seatId);
        }
        
        this.updateBookingSummary();
    }

    // Update movie price when selection changes
    handleMovieChange(event) {
        this.moviePrice = parseInt(event.target.value);
        this.updateBookingSummary();
    }

    // Update booking summary display
    updateBookingSummary() {
        const selectedCount = this.selectedSeats.size;
        const totalPrice = selectedCount * this.moviePrice;
        
        document.getElementById('selected-count').textContent = selectedCount;
        document.getElementById('total-price').textContent = totalPrice;
        
        const bookBtn = document.getElementById('book-btn');
        bookBtn.disabled = selectedCount === 0;
    }

    // Handle booking confirmation
    bookSeats() {
        if (this.selectedSeats.size === 0) return;
        
        const selectedSeatsList = Array.from(this.selectedSeats).sort().join(', ');
        const totalPrice = this.selectedSeats.size * this.moviePrice;
        
        const message = `Booking Confirmed!\n\nSeats: ${selectedSeatsList}\nTotal Amount: ₹${totalPrice}\n\nThank you for booking with us!`;
        
        alert(message);
        
        // Mark selected seats as occupied
        this.selectedSeats.forEach(seatId => {
            this.occupiedSeats.add(seatId);
            const seatElement = document.querySelector(`[data-seat-id="${seatId}"]`);
            if (seatElement) {
                seatElement.classList.remove('selected');
                seatElement.classList.add('occupied');
            }
        });
        
        // Clear selection
        this.selectedSeats.clear();
        this.updateBookingSummary();
    }

    // Attach event listeners
    attachEventListeners() {
        // Seat selection using event delegation
        document.getElementById('seating-area').addEventListener('click', (e) => {
            this.handleSeatClick(e);
        });
        
        // Movie selection
        document.getElementById('movie-select').addEventListener('change', (e) => {
            this.handleMovieChange(e);
        });
    }
}

// Back button functionality
function goBack() {
    if (confirm('Are you sure you want to leave? Your seat selection will be lost.')) {
        window.history.back();
    }
}

// Book seats functionality (global function for onclick)
function bookSeats() {
    if (window.theaterBooking) {
        window.theaterBooking.bookSeats();
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.theaterBooking = new TheaterBooking();
}); 