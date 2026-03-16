let boxes = document.querySelectorAll(".box");
let resetbtn =document.querySelector(".restart-button");
let turn=true;
let winner=document.querySelector(".result");
let winchance=[
    [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]
];
let found=false;
let count=0;
const disablebtn=()=>{
    for(let btn of boxes){
        btn.disabled=true;
    }
}
const enabelbtn=()=>{
    for(let btn of boxes){
        btn.disabled=false;
        btn.innerHTML="";
        turn=true;
        count =0;
        winner.innerHTML="";
    }
}
boxes.forEach((box) => {
    if(found) return;
    box.addEventListener("click" ,()=>{
        count++;
        if(box.innerHTML!="") return;
        if(turn){
            box.innerHTML="X";
            turn=false;
        }

     else{
        box.innerHTML="O";
        turn=true;
     }
     findwinner();
    })
}
)
const findwinner = ()=>{
    for(let chance of winchance){
        console.log(chance);
         if(boxes[chance[0]].innerText!="" && boxes[chance[1]].innerText!="" && boxes[chance[2]].innerText!="" ){
        if(boxes[chance[0]].innerText==boxes[chance[1]].innerText && boxes[chance[2]].innerText==boxes[chance[1]].innerText ){
            console.log("got it");
            winner.innerHTML=`Congratuation!! winner is ${boxes[chance[0]].innerText}`;
            disablebtn();
            return;
        }
    }
    }
      if(count==9){
            winner.innerHTML="Draw!!";
        }
}
resetbtn.addEventListener("click",enabelbtn);