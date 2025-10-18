const quesNum = document.querySelector(".question-num");
const quesText = document.querySelector(".question-text");
const opContainer = document.querySelector(".option-container");
const ansIndiContainer = document.querySelector(".ans-indicator");
const homeBox = document.querySelector(".home-box");
const quizBox = document.querySelector(".quiz-box");
const resultBox = document.querySelector(".result-box");

let quesCounter = 0;
let currentQues ;
let availableQues = [];
let availableOps = [];
let correctAns = 0;
let attempt = 0;

// push the ques into availableQues Array
function setAvailableQues(){
        const totalQues = quiz.length;
        for(let i=0; i<totalQues;i++){
            availableQues.push(quiz[i])
        }
}

//set question and ques and option
function getNewQues(){
    //test ques num
    quesNum.innerHTML = "Question " +(quesCounter + 1)+ " of " +quiz.length;
    //set ques text & get readbox ques
    const quesIndex = availableQues[Math.floor(Math.random() * availableQues.length)]
    currentQues = quesIndex;
    quesText.innerHTML = currentQues.q;
    //get the pos of quesIndex from availableQues Arrray
    const index1 = availableQues.indexOf(quesIndex);
    //remove the 'quesIndex'from the availableQues aray, so question does not repeat 
    availableQues.splice(index1,1);

    //get the length of the options
    const opLen = currentQues.options.length;
    // push options into availableOps Array
    for(let i=0; i<opLen; i++){
        availableOps.push(i);
    }
    opContainer.innerHTML = "";
    let animationDelay = 0.15;
    //create options in html
    for(let i=0; i<opLen; i++){
        //random option
        const opIndex = availableOps[Math.floor(Math.random() * availableOps.length)];
        //get the ops of 'opIndex' from the availableOps
        const index2 = availableOps.indexOf(opIndex);
        //remove the option 'opIndex' from the availableOps, so that the option does not repeat
        availableOps.splice(index2,1);

        const option = document.createElement("div");
        option.innerHTML = currentQues.options[opIndex];
        option.id = opIndex;
        option.style.animationDelay = animationDelay + 's';
        animationDelay = animationDelay + 0.15;
        option.className = "option";
        opContainer.appendChild(option);
        option.setAttribute("onclick","getResult(this)");
    }
    quesCounter++;
}
//get result of current attempt question
function getResult(opElement){
    const id = parseInt(opElement.id);
    //get the ans by comparing the id of clicked option
    if(id === currentQues.ans){
        //set the green color to the correct option
        opElement.classList.add("correct");
        //add indicator to correct mark
        updateAnsIndicator("correct");
        correctAns++;
        console.log("correct"+correctAns);
    }
    else{
        //set the red color to the wrong option
        opElement.classList.add("wrong");
         //add indicator to correct mark
         updateAnsIndicator("wrong");

        //if the ans is incorrect then show the correct ans
        const opLen = opContainer.children.length;
        for(let i=0; i<opLen; i++){
            if(parseInt(opContainer.children[i].id) === currentQues.ans){
                opContainer.children[i].classList.add("correct");
            }
        }
    }
    attempt++;
    unclicakableOps();
}
//make all the options unclickable once the user select a option(RESTRICT THE USER TO CHANGE THE OPTION)
function unclicakableOps(){
    const opLen = opContainer.children.length;
    for(let i=0; i<opLen; i++){
        opContainer.children[i].classList.add("already-answered");
    }
}
function ansIndicator(){
    ansIndiContainer.innerHTML = ''
    const totalQues = quiz.length;
    for(let i=0; i<totalQues; i++){
        const indicator = document.createElement("div");
        ansIndiContainer.appendChild(indicator)

    }
}
function updateAnsIndicator(markType){
    ansIndiContainer.children[quesCounter-1].classList.add(markType);
}
function next(){
    if(quesCounter === quiz.length){
        console.log("Quiz Over");
        quizOver();
    }
    else{
        getNewQues();
    }
}
function quizOver(){
    // hide quiz quizBox
    quizBox.classList.add("hide");
    //show resBox
    resultBox.classList.remove("hide");
    quizResult();
}
function quizResult(){
    resultBox.querySelector(".total-question").innerHTML = quiz.length; 
    resultBox.querySelector(".total-attempt").innerHTML = attempt
    resultBox.querySelector(".total-correct").innerHTML = correctAns
    resultBox.querySelector(".total-wrong").innerHTML = attempt - correctAns;
    resultBox.querySelector(".total-score").innerHTML = correctAns +" / "+quiz.length;
}
function resetQuiz(){
    quesCounter = 0;
    correctAns = 0;
    attempt = 0;

}
function tryAgain(){
    //hide the result
    resultBox.classList.add("hide");
    //show the quizBox
    quizBox.classList.remove("hide");
    resetQuiz();
    startQuiz();
}
function goToHome(){
    //hide resultBox
    resultBox.classList.add("hide");
    //show homeBox
    homeBox.classList.remove("hide");
    resetQuiz();
}

// ### STARTING POINT ###

function startQuiz(){
    //hide home box
    homeBox.classList.add("hide");
    //show the quiz box
    quizBox.classList.remove("hide");
    //1st we will set all ques in availableQues Array
    setAvailableQues();
    //2nd we will call getNewQues(); function
    getNewQues();
    //create indicator of ans
    ansIndicator();
}