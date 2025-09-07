let boxes = document.querySelectorAll(".boxes");
let result = document.querySelector(".result");

let turn = 0;
let sign = [];

let func = [];
// let gameover = false;
for(let i = 0;i<boxes.length;i++){
     func[i] = ()=>{
        if(turn==0){
            boxes[i].innerHTML = "<img src = 'o pic.jpg'>";
            sign[i] = 0;
            if(sign[0]==0 && sign[1]==0 &&sign[2]==0){
                result.innerText = "Circle Won!!";
                // gameover = true;
                for (let j = 0;j<boxes.length;j++) {
                    boxes[j].removeEventListener("click",func[j]);
                }
                return;
            }
            turn++;
            result.innerText = "Cross Turn!!";
            boxes[i].removeEventListener("click",func[i]);
        }
        else{
            boxes[i].innerHTML = "<img src = 'x pic.jpg'>";
            sign[i] = 1;
            turn--;
            result.innerText = "Circle Turn!!";
            boxes[i].removeEventListener("click",func[i]);
        }
    }
    boxes[i].addEventListener("click",func[i]);
// if(gameover == true){

//     break;
// }
}