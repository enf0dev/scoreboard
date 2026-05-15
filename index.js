let home = 0
let guest = 0

function updateScore(id, value){
    const el = document.getElementById(id)
    el.innerText = value;
}

function addHome(points) {
    home += points;
    updateScore("homeScore", home);
}

function addGuest(points) {
    guest += points;
    updateScore("guestScore", guest);
}

function resetScore(){
    home = 0;
    guest = 0;
    document.getElementById("homeScore").innerText = home;
    document.getElementById("guestScore").innerText  = guest;
    
}

