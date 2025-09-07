let boxes = document.querySelectorAll(".boxes");
let result = document.querySelector(".result");
let main = document.querySelector(".main");
let turn = 0;
let sign = [];

let func = [];
// let gameover = false;
for(let i = 0;i<boxes.length;i++){
     func[i] = ()=>{
        if(turn==0){
            boxes[i].innerHTML = "<img src = 'opic.png'>";
            sign[i] = 0;
         
            turn++;
            result.innerText = "Cross Turn!!";
            boxes[i].removeEventListener("click",func[i]);
        }
        else{
            boxes[i].innerHTML = "<img src = 'xpic.png'>";
            sign[i] = 1;
            turn--;
            result.innerText = "Circle Turn!!";
            boxes[i].removeEventListener("click",func[i]);
        }
        if((sign[0]==0 && sign[1]==0 &&sign[2]==0) || (sign[0]==0 && sign[3]==0 && sign[6]==0) || (sign[0]==0 && sign[4]==0 && sign[8]==0) || (sign[3]==0 && sign[4]==0 && sign[5]==0) || (sign[6]==0 && sign[7]==0 && sign[8]==0) || (sign[1]==0 && sign[4]==0 && sign[7]==0) || (sign[2]==0 && sign[5]==0 && sign[8]==0) || (sign[2]==0 && sign[4]==0 && sign[6]==0)){
            result.innerText = "Circle Won!!";
            result.style.fontSize = "100px";
            result.style.height = "200px";
            main.style.width = "250px";
            main.style.height = "250px";
            // boxes.remove();
            // gameover = true;
            for(let j = 0;j<boxes.length;j++) {
                boxes[j].style.width = "calc(250px/3)";
                boxes[j].style.height = "calc(250px/3)";
                boxes[j].removeEventListener("click",func[j]);
            }
            
            return;
        }
        else if((sign[0]==1 && sign[1]==1 &&sign[2]==1) || (sign[0]==1 && sign[3]==1 && sign[6]==1) || (sign[0]==1 && sign[4]==1 && sign[8]==1) || (sign[3]==1 && sign[4]==1 && sign[5]==1) || (sign[6]==1 && sign[7]==1 && sign[8]==1) || (sign[1]==1 && sign[4]==1 && sign[7]==1) || (sign[2]==1 && sign[5]==1 && sign[8]==1) || (sign[2]==1 && sign[4]==1 && sign[6]==1)){
            result.innerText = "Cross Won!!";
            result.style.fontSize = "100px";
            result.style.height = "200px";
            main.style.width = "250px";
            main.style.height = "250px";
            // boxes.remove();
            // gameover = true;
            for(let j = 0;j<boxes.length;j++) {
                boxes[j].style.width = "calc(250px/3)";
                boxes[j].style.height = "calc(250px/3)";
                boxes[j].removeEventListener("click",func[j]);
            }
            return;
        }
        else if(sign[0] != undefined && sign[1] != undefined && sign[2] != undefined && sign[3] != undefined && sign[4] != undefined && sign[5] != undefined && sign[6] != undefined && sign[7] != undefined && sign[8] != undefined){
            result.innerText = "Game Drawn!!";
            result.style.fontSize = "100px";
            result.style.height = "200px";
            main.style.width = "250px";
            main.style.height = "250px";
            // boxes.remove();
            // gameover = true;
            for(let j = 0;j<boxes.length;j++) {
                boxes[j].style.width = "calc(250px/3)";
                boxes[j].style.height = "calc(250px/3)";
                boxes[j].removeEventListener("click",func[j]);
            }
            return;
        }
    }
    boxes[i].addEventListener("click",func[i]);
// if(gameover == true){

//     break;
// }
}




