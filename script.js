let questions = [
    {
        question: "Quelle est la capitale de la France ?",
        answers: ["Paris","Londres","Rome","Madrid"],
        correct: 0
    },
    {
        question: "Combien font 5 + 3 ?",
        answers: ["6","7","8","9"],
        correct: 2
    },
    {
        question: "Quel langage fonctionne dans le navigateur ?",
        answers: ["Python","Java","C++","JavaScript"],
        correct: 3
    },
    {
        question: "Quelle couleur mélange rouge + bleu ?",
        answers: ["Vert","Violet","Orange","Noir"],
        correct: 1
    },
    {
        question: "HTML sert à ?",
        answers: ["Styliser","Programmer","Structurer une page","Base de données"],
        correct: 2
    }
];

let index = 0;
let score = 0;

let questionDiv = document.getElementById("question");
let answersDiv = document.getElementById("answers");
let messageDiv = document.getElementById("message");
let scoreSpan = document.getElementById("score");

function showQuestion(){

    messageDiv.innerHTML = "";

    let q = questions[index];
    questionDiv.innerHTML = q.question;

    answersDiv.innerHTML = "";

    q.answers.forEach((answer,i)=>{
        let btn = document.createElement("button");
        btn.innerHTML = answer;

        btn.onclick = function(){
            if(i === q.correct){
                messageDiv.innerHTML = "Bonne réponse ✅";
                score++;
                scoreSpan.innerHTML = score;
            }else{
                messageDiv.innerHTML = "Mauvaise réponse ❌";
            }

            setTimeout(()=>{
                index++;
                if(index < questions.length){
                    showQuestion();
                }else{
                    endGame();
                }
            },1000);
        };

        answersDiv.appendChild(btn);
    });
}

function endGame(){

    questionDiv.innerHTML = "Quiz terminé 🎉";
    answersDiv.innerHTML = "";

    let msg = "";

    if(score === 5){
        msg = "Excellent 🔥";
    }else if(score >=3){
        msg = "Moyen 🙂";
    }else{
        msg = "À améliorer 😅";
    }

    messageDiv.innerHTML = "Score final : " + score + "/5<br>" + msg;
}

showQuestion();