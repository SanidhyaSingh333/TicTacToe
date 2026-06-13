const inner = document.querySelectorAll(".inner");
const status = new Array(9);
let count=0;
let crossTurn = true;
 const winner = {
      1: "Cross",
      0: "Circle",
    };
inner.forEach((val, index) => {
  val.addEventListener("click", () => {
    count++;
    if (crossTurn) {
      val.style.backgroundImage = `url('cross.png')`;
      val.style.backgroundSize = "cover";
      crossTurn = !crossTurn;
      document.getElementById("winner").innerHTML =
        `Game is On!<br><u>Circle's Turn!</u>`;
        document.getElementById("winner").style.color = "Green";
      status[index] = 1;
    } else {
      val.style.backgroundImage = `url('circle.png')`;
      val.style.backgroundSize = "cover";
      crossTurn = !crossTurn;
      document.getElementById("winner").innerHTML =
        `Game is On!<br><u>Cross's Turn!</u>`;
        document.getElementById("winner").style.color = "Red";
      status[index] = 0;
    }
let hasWon = false;
    //horizontal winnings
   

    if (
      status[0] === status[1] &&
      status[2] === status[1] &&
      status[0] !== undefined
    ) {
      document.getElementById("winner").innerHTML =
        `${winner[status[0]]} Wins!`;
      document.getElementById("winner").style.color = "purple";
      hasWon = true;
    } else if (
      status[3] === status[4] &&
      status[4] === status[5] &&
      status[3] !== undefined
    ) {
      document.getElementById("winner").innerHTML =
        `${winner[status[3]]} Wins!`;
      document.getElementById("winner").style.color = "purple";
      hasWon = true;
    } else if (
      status[6] === status[7] &&
      status[7] === status[8] &&
      status[6] !== undefined
    ) {
      document.getElementById("winner").innerHTML =
        `${winner[status[6]]} Wins!`;
      document.getElementById("winner").style.color = "purple";
      hasWon = true;
    } else if (
      status[0] === status[3] &&
      status[3] === status[6] &&
      status[0] !== undefined
    ) {
      document.getElementById("winner").innerHTML =
        `${winner[status[0]]} Wins!`;
      document.getElementById("winner").style.color = "purple";
      hasWon = true;
    } else if (
      status[1] === status[4] &&
      status[4] === status[7] &&
      status[1] !== undefined
    ) {
      document.getElementById("winner").innerHTML =
        `${winner[status[1]]} Wins!`;
      document.getElementById("winner").style.color = "purple";
      hasWon = true;
    } else if (
      status[2] === status[5] &&
      status[5] === status[8] &&
      status[2] !== undefined
    ) {
      document.getElementById("winner").innerHTML =
        `${winner[status[2]]} Wins!`;
      document.getElementById("winner").style.color = "purple";
      hasWon = true;
    } else if (
      status[0] === status[4] &&
      status[4] === status[8] &&
      status[0] !== undefined
    ) {
      document.getElementById("winner").innerHTML =
        `${winner[status[0]]} Wins!`;
      document.getElementById("winner").style.color = "purple";
      hasWon = true;
    } else if (
      status[2] === status[4] &&
      status[4] === status[6] &&
      status[2] !== undefined
    ) {
      document.getElementById("winner").innerHTML =
        `${winner[status[2]]} Wins!`;
      document.getElementById("winner").style.color = "purple";
      hasWon = true;
    }
    if(count===9 && !hasWon){document.getElementById("winner").innerHTML =
        `It's a Draw!`;
      document.getElementById("winner").style.color = "Blue";}
    
  });
});

