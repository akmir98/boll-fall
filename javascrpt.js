let allscore=[];
let isplay=false;
let fallspeed=5;
let boll2;
let bollspeed=0.5;
let ispuese=false;
let interval;
let gameRaning=false;
let score=0;
let subtrectlive=3;
const messagebtn=document.querySelector(".okbtn")
const message=document.querySelector(".message")
const parentcontenner=document.querySelector(".perent_contenner")
const btn1=document.querySelector(".btn1")
const allbtn=document.querySelectorAll(".cour")
const inside_div=document.querySelector(".message_click")
///////////////////////////////////////////////////////
const movebasket=document.querySelector(".basket-img")
const gamearea=document.querySelector(".game_area")
const secondboll=document.querySelector(".hi_div")

//////////////////////////////////////////////////////
                    // new section is button
 const btn3=document.querySelector(".btn2") 
 const bt2=document.querySelector(".btn3")
 const btn4=document.querySelector(".btn4")
 const bt5=document.querySelector(".btn5")
 const gameover=document.querySelector(".Gameover");
 let scorebord = document.querySelector(".score-display");
  const textstatus=document.querySelector(".status-text");
  const popupsection=document.querySelector(".Scoreboard-section");
  const iconx=document.querySelector(".fa-xmark")  
  const resumebtnpop=document.querySelector(".Resume-inn")
  const instrction=document.querySelector(".btn6")
  const instrctionpop=document.querySelector(".instrctution-perent")
const instrctionbtn=document.querySelector("#instruction")

  /////////////////////////////////////////////////////
            //  Audio
    let ballcatch= new Audio("ballcatch.wav");
   let background=new Audio("background.mp3");
   let gameoversound=new Audio("gameover.wav");
   let btnsound= new Audio("buttonclick.wav");
  ///////////////////////////////////////////////////////
  gamearea.style.display="none"
let totalDistance = 0;
movebasket.style.left="0px"
   
document.addEventListener("keydown",event=>{
  event.preventDefault();
  if (popupsection.style.display==="flex") {
        if (event.key==="ArrowRight"||event.key==="ArrowLeft") {
            let currenvalue=Number(music.value);
            const min=Number(music.min)
            const max=Number(music.max)
       if (event.key==="ArrowRight") {
       currenvalue = Math.min(currenvalue +1,max)
       }
        if (event.key==="ArrowLeft") {
        currenvalue = Math.max(currenvalue -1,min)

       }
    
       
    music.value=currenvalue
    background.volume=currenvalue/100
     console.log("🎵 New Volume:", currenvalue);
       }
return;
}      
 let gamewidth=secondboll.clientWidth;
    let basketwidth=movebasket.offsetWidth;
    let besketleft=parseInt(movebasket.style.left)||0  
  if (event.key.startsWith("Arrow")) {
if (event.key === "ArrowLeft") {
    besketleft =Math.max(0,besketleft-20);
    totalDistance -=20;
    

} else if(event.key === "ArrowRight") {
    besketleft =Math.min(gamewidth-basketwidth,besketleft +20);
    totalDistance +=20;
}
    
    if (besketleft < 0) {
        besketleft=0
    }
    if (besketleft>gamewidth-basketwidth) {
        besketleft =gamewidth-basketwidth
    }
    movebasket.style.left=besketleft+"px"
 
    
  } 
})
function show6btn() {
    allbtn.forEach((element) => {
       element.style.display="block"
       btn1.style.display="none"
       inside_div.style.display="none"

    });
}

btn1.addEventListener("click",()=>{
    show6btn();
    ballfool();
   btnsound.play()

}) 

messagebtn.addEventListener("click",()=>{
        background.play()
   if (message.style.display==="") {
        message.style.display="none"
        parentcontenner.style.display=""
        gamearea.style.display="block"
     } else {
        parentcontenner.style.display=""
        message.style.display="none"
    }
}
)

function ballfool(){
    if (gameRaning) return;
secondboll.style.display="block";
let newimge=document.createElement("img");
newimge.src="ChatGPT Image Oct 8, 2025, 11_53_16 PM.png";
newimge.id="img_boll"
// newimge.classList.add("boll")
newimge.style.position="absolute"
newimge.style.left=
Math.random()*(secondboll.clientWidth -47)+"px"
newimge.style.top="0px"
secondboll.appendChild(newimge);
console.log('new image',newimge);

boll2=newimge


requestAnimationFrame(()=>{

gameRaning=true;

moveingboll()
})

}
function moveingboll() {
    let top = 0;


    // Stop any old falling interval
    clearInterval(interval);

    // Make sure the new ball starts from top
    boll2.style.top = "0px";

    // Start falling
    interval = setInterval(() => {
        if (!gameRaning) return;

        // top += 5;
         top+=fallspeed
        boll2.style.top = top + "px";

        let bollrect = boll2.getBoundingClientRect();
        let besketrect = movebasket.getBoundingClientRect();

        // ✅ Catch the ball
        if (
            bollrect.bottom >= besketrect.top &&
            bollrect.left <= besketrect.right &&
            bollrect.right >= besketrect.left
        ) {
            score++;
            ballcatch.play()
            console.log("🎯 Basket caught the ball!");
            if (scorebord) scorebord.textContent =` Your score : ${score}`;
            console.log("noremall speeds",top);
            
            clearInterval(interval);
            interval=null
            boll2.remove();
            gameRaning = false;

             setTimeout(ballfool, 500);
             
            if (score %5==0&&score!==0) {
                // fallspeed+=1;
                fallspeed+=bollspeed;
                fallspeed=Math.min(fallspeed,15)
                console.log("new speed",fallspeed);
                
                        
                
            }
            return;
        }

        // ✅ Ball missed
        if (top > secondboll.clientHeight - boll2.offsetHeight) {
            subtrectlive--;
            textstatus.textContent=`💔 Your live : ${subtrectlive}`;

            clearInterval(interval);
            boll2.remove();
            interval=null
            gameRaning = false;

            if (subtrectlive > 0) {
                setTimeout(ballfool, 500);
            } else {
                gameRaning=false;
                gameover.style.display="block";
                movebasket.style.display="none"
                gameoversound.play()

            }
    }        
        
    }, 50);
   
}
   bt2.addEventListener("click",()=>{
          score = 0;
          subtrectlive = 4;
          scorebord.textContent= `Your score : ${score}`;
          textstatus.textContent=`💔 Your live: ${subtrectlive}`;
           gameRaning=false;
           boll2.remove()
          setTimeout(ballfool,500)
        gameover.style.display="none";
        movebasket.style.display="block"
        btnsound.play()
            
        })
        function gamepuse() {
            ballfool();
            ispuese=true;
            gameRaning=false;
            boll2.remove()
        }
        
        function gamereume() {
            if (!interval) {
                interval=interval(ballfool(),20)
                ispuese=false;
                gameRaning=true
            }
        }
        btn3.addEventListener("click",()=>{
            gamepuse();
            btnsound.play()
        })
        btn3.addEventListener("click",()=>{
            gamereume();
            btnsound.play()
        })
        btn4.addEventListener("click",()=>{
            
          secondboll.classList.toggle("themcolor")
          btnsound.play()

        })
bt5.addEventListener('click',()=>{
if (popupsection.style.display==="none") {
    popupsection.style.display="flex"
    gameRaning=false;
    secondboll.style.display="none"
   gamearea.style.display="none"  
   parentcontenner.style.display="none"
let speedlevel=Math.floor(fallspeed/2)
   document.querySelector(".score1").innerHTML=`🧮Your score : ${score}`
   
   document.querySelector(".score3").innerHTML=`⚡ speed : ${speedlevel}`
   document.querySelector(".score4").innerHTML=`💔 live : ${subtrectlive}`
   if (subtrectlive==0) {
    allscore.push(score)
 let highscore=Math.max(...allscore);
 let savedhight=parseInt(localStorage.getItem("highscore",highscore))||0
 if (highscore>savedhight) {
    localStorage.setItem("highscore",highscore)
 document.querySelector(".score2").innerHTML=`🚀 High score : ${Math.max(highscore,savedhight)}`
  console.log("high score",allscore); 
}
 
   }


   
   
   btnsound.play()
}

})
iconx.addEventListener("click",()=>{
    popupsection.style.display="none"
    secondboll.style.display="block"
    gamearea.style.display="block"
    parentcontenner.style.display=""
  boll2.remove()
    ballfool()  
    btnsound.play()
  
})
resumebtnpop.addEventListener("click",()=>{
    popupsection.style.display="none"
    secondboll.style.display="block"
    gamearea.style.display="block"
    parentcontenner.style.display=""
    gameover.style.display="none"
    gamereume()    
     score = 0;
          subtrectlive = 4;
          scorebord.textContent= `Your score : ${score}`;
          textstatus.textContent=`💔 Your live: ${subtrectlive}`;
boll2.remove()
          ballfool()

    btnsound.play()
})
 instrction.addEventListener("click",()=>{
 if (instrctionpop.style.display=="none") {
       instrctionpop.style.display=""
    secondboll.style.display="none"
    gamearea.style.display="none"
    parentcontenner.style.display="none"
    gameRaning=false
    console.log("hi");
    btnsound.play()
    
 }

})
 instrctionbtn.addEventListener("click",()=>{
    if (instrctionpop.style.display=="") {
        gamearea.style.display="block"
        instrctionpop.style.display="none"
        secondboll.style.display="block"   
        inside_div.style.display="block"   
        inside_div.textContent="Click! to reset button"
        parentcontenner.style.display=""   
       
    }
    
     bt2.addEventListener("click",()=>{
        inside_div.style.display="none"
        gameRaning=false
       boll2.remove()
        ballfool()
        gamereume()
        

     })
    btnsound.play()


})
const music=document.querySelector("#music")
const chickbox=document.querySelector("#checkbox");
const icony=document.querySelector(".fa-volume-high")
function playsound() {
    if (chickbox.checked) {
        background.pause()
        icony.classList.add("fa-volume-xmark")
        
    }else{
         icony.classList.add(".fa-volume-high")
         icony.classList.remove("fa-volume-xmark")
        background.play()
        background.loop=true
        ispuese=false
    }
    

    
}
chickbox.addEventListener("change",playsound)