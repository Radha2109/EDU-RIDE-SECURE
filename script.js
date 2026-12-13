
function trackBus() {
    document.getElementById("location").innerHTML =
        "Bus is currently near the college route. GPS tracking demo is active!";
}

function updateSeats() {
    let occupied = Math.floor(Math.random() * 20) + 20;
    let total = 40;
    let vacant = total - occupied;

    document.getElementById("occupied").innerHTML = occupied;
    document.getElementById("vacant").innerHTML = vacant;
    document.getElementById("available").innerHTML = vacant;
}
