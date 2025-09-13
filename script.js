let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");

const gencompchoice = () => {
    const options = ["rock","paper","scissors"]
    const ranIdx = Math.floor(Math.random()*3);
    return options[ranIdx];
};

const showwinner = (userwin,userchoice,compchoice) => {
    if(userwin) {
        userscore++;
         userscorepara.innerText = userscore;
        msg.innerText = `you win! Your ${userchoice} beats ${compchoice}`;
    //    
    } else {
        compscore++;
        compscorepara.innerText = compscore;
        msg.innerText = `you lost  ${compchoice} beats Your ${userchoice}`;
        //  
        }
};  

const playgame = (userchoice) => {
    console.log("user choice = ",userchoice);
    // computer choice
    const compchoice = gencompchoice();
    console.log("comp choice =",compchoice);
    if (userchoice == compchoice){
        // Draw Game
        msg.innerText = "It is a Draw";
    } else {
        let userwin = true;
        if(userchoice == "rock"){
            // scissors,paper
            userwin = compchoice == "paper" ? false : true;
        } else if(userchoice == "paper"){
            // rock,scissors
            userwin = compchoice == "scissors" ? false : true;
        } else {
            userwin == compchoice == "rock" ? false : true;
        } 
        showwinner(userwin,userchoice,compchoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
       playgame(userchoice);
    });
});