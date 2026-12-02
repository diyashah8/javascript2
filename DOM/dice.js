const RollTheDice = () => { roll() }
//     alert("Dice has been roled")}
const dice = document.getElementById("dice")


const roll = () => {
    let rand1to6 = Math.trunc(Math.random() * 6) + 1
    console.log(rand1to6)
    dice.innerHTML = `<img src="images/${rand1to6}.png" width="150" height="150">`
}