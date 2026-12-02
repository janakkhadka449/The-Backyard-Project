
// Save reservation information in browser storage

function saveReservation(reservation) {

    let reservations = JSON.parse(
        localStorage.getItem("backyardReservations")
    ) || [];

    reservations.push(reservation);

    localStorage.setItem(
        "backyardReservations",
        JSON.stringify(reservations)
    );

}


// Retrieve saved reservations

function getReservations() {

    return JSON.parse(
        localStorage.getItem("backyardReservations")
    ) || [];

}
