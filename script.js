
let selectedMovie = "";
let selectedSeats = [];

const seatArea = document.getElementById("seats");

for (let i = 1; i <= 20; i++) {
    let seat = document.createElement("div");

    seat.className = "seat";
    seat.innerText = i;

    seat.onclick = function () {

        if (seat.classList.contains("selected")) {

            seat.classList.remove("selected");

            selectedSeats = selectedSeats.filter(
                s => s !== i
            );

        } else {

            seat.classList.add("selected");
            selectedSeats.push(i);
        }

        updateTotal();
    };

    seatArea.appendChild(seat);
}

function chooseMovie(name) {

    selectedMovie = name;

    document.getElementById("movieName").innerText =
        "Selected Movie: " + name;
}

function updateTotal() {

    let total = selectedSeats.length * 150;

    document.getElementById("total").innerText =
        "Total: ₹" + total;
}

function bookTickets() {

    if (selectedMovie === "") {
        alert("Please select a movie!");
        return;
    }

    if (selectedSeats.length === 0) {
        alert("Please select your seats!");
        return;
    }

    let showTime = document.getElementById("time").value;

    let total = selectedSeats.length * 150;

    alert(
        "Booking Successful!\n" +
        "Movie: " + selectedMovie +
        "\nSeats: " + selectedSeats.join(", ") +
        "\nTime: " + showTime +
        "\nTotal Amount: ₹" + total
    );

    selectedSeats = [];
    selectedMovie = "";

    document.querySelectorAll(".seat").forEach(seat => {
        seat.classList.remove("selected");
    });

    document.getElementById("movieName").innerText =
        "Select a movie first";

    updateTotal();
}
