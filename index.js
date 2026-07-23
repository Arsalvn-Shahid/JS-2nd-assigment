let luckyNum = Math.floor(Math.random() *20)+1
console.log(luckyNum)
for(let attempt = 1; attempt <=5; attempt++){
    let guess = +prompt("Guess the Number")
    if(guess === luckyNum){
        alert("You Won!")
    document.write("Attmepts: " + attempt)
    break   
    }
    
    else{
        alert("Try again")
    }
    if(attempt === 5){
        alert("Better Luck Next Time")
        document.write("The number was " + luckyNum)
    }
}
