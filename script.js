// ============================================
// FUNCIONALIDADE 1: MODO CLARO/ESCURO
// ============================================

function initDarkMode() {
    const toggleBtn = document.getElementById('darkModeToggle');
    const htmlElement = document.documentElement;
    
    // Verificar preferência salva
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode === 'true') {
        htmlElement.setAttribute('data-theme', 'dark');
        if (toggleBtn) toggleBtn.textContent = '☀️ Claro';
    }
    
    // Adicionar event listener ao botão
    if (toggleBtn) {
        toggleBtn.addEventListener('click', toggleDarkMode);
    }
}

function toggleDarkMode() {
    const htmlElement = document.documentElement;
    const toggleBtn = document.getElementById('darkModeToggle');
    const isDark = htmlElement.getAttribute('data-theme') === 'dark';
    
    if (isDark) {
        htmlElement.removeAttribute('data-theme');
        toggleBtn.textContent = '🌙 Escuro';
        localStorage.setItem('darkMode', 'false');
    } else {
        htmlElement.setAttribute('data-theme', 'dark');
        toggleBtn.textContent = '☀️ Claro';
        localStorage.setItem('darkMode', 'true');
    }
}

// ============================================
// FUNCIONALIDADE 2: QUIZ INTERATIVO
// ============================================

const quizData = [
    {
        question: "Qual é o primeiro livro da Bíblia?",
        options: ["Êxodo", "Gênesis", "Levítico", "Números"],
        correct: 1
    },
    {
        question: "Quantos apóstolos Jesus tinha?",
        options: ["10", "11", "12", "13"],
        correct: 2
    },
    {
        question: "Em qual cidade Jesus nasceu?",
        options: ["Nazaré", "Jerusalém", "Belém", "Jericó"],
        correct: 2
    },
    {
        question: "Qual é o maior mandamento segundo Jesus?",
        options: ["Guardar o sábado", "Amar a Deus e ao próximo", "Não roubar", "Honrar pai e mãe"],
        correct: 1
    },
    {
        question: "Quantos livros tem o Novo Testamento?",
        options: ["27", "39", "66", "73"],
        correct: 0
    },
    {
        question: "Quantos anos antes de Cristo Isaías profetizou sobre a morte do Messias?",
        options: ["300 anos", "500 anos", "700 anos", "900 anos"],
        correct: 2
    },
    {
        question: "Qual historiador pago confirmou a existência de Jesus Cristo?",
        options: ["Clemente de Roma", "Flávio Josefo", "Paulo de Tarso", "Lucas"],
        correct: 1
    },
    {
        question: "Quem foi a primeira testemunha da ressurreição de Jesus?",
        options: ["Pedro", "João", "Maria Madalena", "Tiago"],
        correct: 2
    },
    {
        question: "O que aconteceu com Pedro e João no Sinédrio?",
        options: ["Foram presos", "Foram açoitados", "Foram liberados", "Foram crucificados"],
        correct: 1
    },
    {
        question: "Qual era o testemunho de um testemunho feminino na sociedade judaica antiga?",
        options: ["Tinha valor total", "Tinha valor legal", "Não tinha valor legal", "Era considerado superior"],
        correct: 2
    },
    {
        question: "Qual apóstolo foi apedrejado até a morte em Jerusalém?",
        options: ["Tiago", "Estêvão", "Bartolomeu", "Mateus"],
        correct: 1
    },
    {
        question: "Em qual apóstolo Santo Tomás de Aquino focou a 'Primeira Via' das Cinco Vias?",
        options: ["Sacrifício", "Ressurreição", "Movimento e causa primeira", "Transformação"],
        correct: 2
    },
    {
        question: "De acordo com a Terceira Via de Tomás de Aquino, por que Deus necessariamente existe?",
        options: ["Porque tudo se move", "Porque há uma causa primeira", "Porque deve existir um Ser Necessário", "Porque o universo é infinito"],
        correct: 2
    },
    {
        question: "Qual apóstolo foi eventualmente crucificado de cabeça para baixo em Roma?",
        options: ["Tiago", "João", "Pedro", "André"],
        correct: 2
    },
    {
        question: "Por que a escolha de mulheres como primeiro testemunha da ressurreição prova a autenticidade do Evangelho?",
        options: ["Porque mulheres não mentem", "Porque seu testemunho não era juridicamente válido na época", "Porque eram mais confiáveis", "Porque eram as únicas presentes"],
        correct: 1
    },
    {
        question: "Qual imperador romano confirmou a morte de cristãos por sua fé?",
        options: ["Nero", "Tácito", "Plínio, o Jovem", "Trajano"],
        correct: 3
    },
    {
        question: "O que as Escrituras dizem sobre a redenção através do sacrifício de Jesus? (1 Pedro 2:24)",
        options: ["Jesus foi vítima", "Jesus levou nossos pecados na cruz", "Jesus sofreu", "Jesus morreu"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let quizStarted = false;

function initQuiz() {
    const startBtn = document.getElementById('startQuizBtn');
    if (startBtn) {
        startBtn.addEventListener('click', startQuiz);
    }
}

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    quizStarted = true;
    displayQuestion();
    document.getElementById('quizStart').style.display = 'none';
    document.getElementById('quizContainer').style.display = 'block';
}

function displayQuestion() {
    const quiz = quizData[currentQuestion];
    const container = document.getElementById('quizQuestion');
    
    let html = `
        <div class="question-progress">
            Pergunta ${currentQuestion + 1} de ${quizData.length}
        </div>
        <h3>${quiz.question}</h3>
        <div class="options">
    `;
    
    quiz.options.forEach((option, index) => {
        html += `
            <button class="option-btn" onclick="selectAnswer(${index})">
                ${option}
            </button>
        `;
    });
    
    html += '</div>';
    container.innerHTML = html;
}

function selectAnswer(index) {
    const correct = quizData[currentQuestion].correct;
    
    if (index === correct) {
        score++;
        showFeedback(true);
    } else {
        showFeedback(false);
    }
    
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            displayQuestion();
        } else {
            showResults();
        }
    }, 1000);
}

function showFeedback(isCorrect) {
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.disabled = true);
    
    const correct = quizData[currentQuestion].correct;
    buttons[correct].style.backgroundColor = '#27ae60';
    buttons[correct].style.color = 'white';
    
    if (!isCorrect) {
        buttons.forEach((btn, index) => {
            if (index === correct) {
                btn.textContent += ' ✓';
            }
        });
    }
}

function showResults() {
    const percentage = Math.round((score / quizData.length) * 100);
    let message = '';
    
    if (percentage === 100) {
        message = '🎉 Perfeito! Você acertou todas!';
    } else if (percentage >= 80) {
        message = '👏 Excelente desempenho!';
    } else if (percentage >= 60) {
        message = '✓ Bom trabalho! Continue estudando.';
    } else {
        message = '📚 Continue aprendendo!';
    }
    
    document.getElementById('quizContainer').innerHTML = `
        <div class="quiz-results">
            <h2>Resultado Final</h2>
            <div class="score-display">${score}/${quizData.length}</div>
            <div class="percentage">${percentage}%</div>
            <p>${message}</p>
            <button class="restart-btn" onclick="restartQuiz()">Refazer Quiz</button>
        </div>
    `;
}

function restartQuiz() {
    document.getElementById('quizContainer').innerHTML = `
        <div id="quizStart">
            <h2>Quiz Interativo</h2>
            <p>Teste seus conhecimentos sobre temas cristãos!</p>
            <button id="startQuizBtn" class="btn-primary">Começar Quiz</button>
        </div>
        <div id="quizContainer" style="display: none;">
            <div id="quizQuestion"></div>
        </div>
    `;
    quizStarted = false;
    initQuiz();
}

// ============================================
// INICIALIZAR TUDO AO CARREGAR A PÁGINA
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initDarkMode();
    initQuiz();
    initContactForm();
});

// ============================================
// FUNCIONALIDADE 3: FORMULÁRIO DE CONTATO
// ============================================

function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Impede o recarregamento da página
            
            // Exibe a mensagem de sucesso
            successMessage.style.display = 'block';
            
            // Limpa o formulário
            contactForm.reset();
            
            // Oculta a mensagem após 5 segundos
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);
        });
    }
}
