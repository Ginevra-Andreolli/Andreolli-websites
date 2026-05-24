let questions = [

    {
        text: "Quale è l'industria dell'intrattenimento più grande del mondo?",
        options: [
            "Il cinema",
            "La musica",
            "I videogiochi",
            "Il teatro"
        ],
        correct: 2
    },
    {
        text: "Tra i giocatori di videogiochi, quante sono le donne?",
        options: [
            "Il 42%",
            "Il 20%",
            "Il 32%",
            "Il 37%"
        ],
        correct: 0
    },

    {
        text: "Che cosa sono gli eSport?",
        options: [
            "Competizioni organizzate di videogiochi a livello professionistico",
            "Giochi da tavolo digitali",
            "Sport di squadra",
            "Console di nuova generazione"
        ],
        correct: 0
    },

    {
        text: "Cosa vuol dire Gaming Disorder?",
        options: [
            "Una malattia incurabile",
            "Un problema legato alla perdita di controllo sul gioco",
            "Una console difettosa",
            "Una modalità multiplayer"
        ],
        correct: 1
    },
    
    {
        text: "Cos'è la FOMO?",
        options: [
            "Fobia di Odorare Molto Orridamente",
            "Fear Of Missing Out",
            "Fobia Ornitologica Molto Ovvia",
            "Fear Of Many Opinions"
        ],
        correct: 1
    },

    {
        text: "Che cosa sono le loot box?",
        options: [
            "Strumenti per creare un videogioco",
            "Contenuti a pagamento con ricompense casuali",
            "Scatole per i videogiochi",
            "Livelli bonus gratuiti"
        ],
        correct: 1
    },

    {
        text: "Che cosa significa GAP?",
        options: [
            "Gioco Automatico Programmato",
            "Gioco d'Azzardo Patologico",
            "Grande Area Pubblica",
            "Gestione Accesso Privato"
        ],
        correct: 1
    },

    {
        text: "In Italia è consentito vendere giochi d'azzardo ai minori di 18 anni?",
        options: [
            "Sì, sempre",
            "Sì, solo online",
            "No, è vietato",
            "Solo con il permesso dei genitori"
        ],
        correct: 2
    },

    {
        text: "Che cosa indica l'RTP nel gioco d'azzardo?",
        options: [
            "La percentuale di denaro che statisticamente torna ai giocatori",
            "Il numero di giocatori online",
            "Il tempo massimo di gioco",
            "La tassa pagata dal vincitore"
        ],
        correct: 0
    },

    {
        text: "Che cosa ha introdotto il Decreto Dignità del 2018?",
        options: [
            "Il divieto totale di pubblicità per il gioco d'azzardo",
            "L'obbligo di giocare online",
            "La legalizzazione delle loot box",
            "Il divieto di videogiochi violenti"
        ],
        correct: 0
    }

];

let currentQuestion = 0;
let score = 0;

function startQuiz() {
    document.getElementById("start-screen").style.display = "none";
    document.getElementById("question-screen").style.display = "block";
    document.getElementById("result-screen").style.display = "none";

    currentQuestion = 0;
    score = 0;

    loadQuestion();
}

function loadQuestion() {
    let question = questions[currentQuestion];

    document.getElementById("question-number").innerHTML = "Domanda " + (currentQuestion + 1) + " di " + questions.length;
    document.getElementById("question-text").innerHTML = question.text;

    let answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    for(let i = 0; i < question.options.length; i++) {
        answersDiv.innerHTML +=
            '<div class="answer">' +
            '<input type="radio" name="answer" onclick="checkAnswer(' + i + ')">' +
            question.options[i] +
            '</div>';
    }

    document.getElementById("feedback").innerHTML = "";
    document.getElementById("next-button").disabled = true;
}

function checkAnswer(selectedAnswer) {
    let question = questions[currentQuestion];

    let radioButtons = document.getElementsByName("answer");

    for(let i = 0; i < radioButtons.length; i++) {
        radioButtons[i].disabled = true;
    }

    if(selectedAnswer == question.correct) {
        score++;
        document.getElementById("feedback").innerHTML = "Risposta corretta! Il tuo punteggio è " + score +  "su 10";
    }
    else {
        document.getElementById("feedback").innerHTML = "Risposta sbagliata. Quella corretta era: " + question.options[question.correct] +"."+  "  Il tuo punteggio è " + score +  "  su 10";
    }


    document.getElementById("next-button").disabled = false;

}

function nextQuestion() {
    currentQuestion++;

    if(currentQuestion < questions.length) {
        loadQuestion();
    }
    else {
        showResult();
    }
}

function showResult() {
    document.getElementById("question-screen").style.display = "none";
    document.getElementById("result-screen").style.display = "block";

    document.getElementById("result-text").innerHTML =
        "Hai risposto correttamente a " + score + " domande su " + questions.length + ".";
}

function restartQuiz() {
    document.getElementById("result-screen").style.display = "none";
    document.getElementById("start-screen").style.display = "block";
}