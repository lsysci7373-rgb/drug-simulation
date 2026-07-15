let current = 0;
let wrong = 0;

const bg = document.getElementById("background");
const title = document.getElementById("sceneTitle");
const story = document.getElementById("story");

const c1 = document.getElementById("choice1");
const c2 = document.getElementById("choice2");

const fade = document.getElementById("fade");

const health = document.getElementById("healthIcon");

const textbox = document.getElementById("textbox");



function updateHealth(){

    if(wrong==0){

        health.innerHTML="😊";

        bg.className="";

    }

    else if(wrong<=2){

        health.innerHTML="🙂";

        bg.className="dark1";

    }

    else if(wrong<=4){

        health.innerHTML="😐";

        bg.className="dark2";

    }

    else if(wrong<=6){

        health.innerHTML="😵";

        bg.className="dark3";

    }

    else if(wrong<=8){

        health.innerHTML="🤢";

        bg.className="dark4";

    }

    else{

        health.innerHTML="🚑";

        bg.className="dark5";

    }

}



function showScene(){

    let s=scenarios[current];

    bg.src="images/"+s.image;

    title.innerHTML=s.title;

    story.innerHTML=s.text;

    c1.innerHTML=s.choices[0];



    if(s.choices.length==1){

        c2.style.display="none";

    }

    else{

        c2.style.display="inline-block";

        c2.innerHTML=s.choices[1];

    }

}



function nextScene(){

    current++;

    if(current>=scenarios.length){

        showResult();

        return;

    }

    fade.style.opacity=1;

    setTimeout(function(){

        showScene();

        fade.style.opacity=0;

    },500);

}



c1.onclick=function(){

    answer(0);

}

c2.onclick=function(){

    answer(1);

}



function answer(select){

    let s=scenarios[current];



    if(current==0){

        nextScene();

        return;

    }



    if(select!=s.correct){

        wrong++;

    }



    updateHealth();



    nextScene();

}function showResult(){

    bg.src="images/result.jpg";

    title.innerHTML="시뮬레이션 결과";

    c2.style.display="none";

    let grade="";
    let comment="";

    if(wrong<=2){

        grade="🟢 올바른 복약 습관";

        comment="약을 올바르게 복용했습니다.\n앞으로도 올바른 복약 습관을 유지하세요.";

    }

    else if(wrong<=5){

        grade="🟡 주의가 필요한 복약 습관";

        comment="잘못된 선택이 몇 가지 있었습니다.\n복약 지침을 다시 확인해 보세요.";

    }

    else if(wrong<=8){

        grade="🟠 약물 오남용 위험";

        comment="반복된 잘못된 선택으로 부작용 위험이 높아졌습니다.";

    }

    else{

        grade="🔴 심각한 약물 오남용 위험";

        comment="응급실 치료가 필요한 상황이 발생했습니다.";

    }

    story.innerHTML=

    "틀린 선택 : "+wrong+"개<br><br>"+

    grade+

    "<br><br>"+

    comment+

    "<br><br><b>해설을 확인해 보세요.</b>";



    c1.innerHTML="해설 보기";



    c1.onclick=function(){

        showExplanation();

    };

}



function showExplanation(){

    bg.src="images/explain.jpg";

    title.innerHTML="오답 해설";



    let html="";



    for(let i=1;i<scenarios.length-1;i++){

        html+="<br><b>"+i+"번</b><br>";

        html+=scenarios[i].text+"<br>";

        html+="✔ "+scenarios[i].explanation+"<br>";

    }



    story.innerHTML=html;



    c1.innerHTML="다시하기";



    c1.onclick=function(){

        location.reload();

    };

}/* -----------------------------
   타이핑 효과
----------------------------- */

let typingSpeed = 28;

function typeText(text){

    story.innerHTML="";

    let i=0;

    let timer=setInterval(function(){

        story.innerHTML+=text[i];

        i++;

        if(i>=text.length){

            clearInterval(timer);

        }

    },typingSpeed);

}


/* -----------------------------
   장면 전환
----------------------------- */

function changeScene(){

    fade.style.opacity=1;

    setTimeout(function(){

        showScene();

        fade.style.opacity=0;

    },500);

}


/* -----------------------------
   게임 시작
----------------------------- */

window.onload=function(){

    current=0;

    wrong=0;

    updateHealth();

    showScene();

}


/* -----------------------------
   잘못 선택 시 화면 흔들림
----------------------------- */

function shake(){

    document.body.animate([

        {transform:"translateX(-5px)"},

        {transform:"translateX(5px)"},

        {transform:"translateX(-5px)"},

        {transform:"translateX(5px)"},

        {transform:"translateX(0px)"}

    ],{

        duration:300

    });

}


/* -----------------------------
   answer 수정
----------------------------- */

function answer(select){

    let s=scenarios[current];

    if(current==0){

        nextScene();

        return;

    }

    if(select!=s.correct){

        wrong++;

        shake();

    }

    updateHealth();

    nextScene();

}


/* -----------------------------
   엔딩 이미지 선택
----------------------------- */

function endingImage(){

    if(wrong<=2){

        bg.src="images/goodEnding.jpg";

    }

    else if(wrong<=5){

        bg.src="images/normalEnding.jpg";

    }

    else if(wrong<=8){

        bg.src="images/hospitalEnding.jpg";

    }

    else{

        bg.src="images/badEnding.jpg";

    }

}