// Quiz data
const quizQuestions = [
  {
    question: "Qual é a principal característica dos grifinórios?",
    options: ["Inteligência", "Coragem", "Ambição", "Lealdade"],
    correct: 1,
  },
  {
    question: "Quem foi o fundador da Grifinória?",
    options: ["Salazar Slytherin", "Rowena Ravenclaw", "Godric Gryffindor", "Helga Hufflepuff"],
    correct: 2,
  },
  {
    question: "Qual animal representa a Grifinória?",
    options: ["Águia", "Texugo", "Serpente", "Leão"],
    correct: 3,
  },
  {
    question: "Onde fica a sala comunal da Grifinória?",
    options: ["Nas masmorras", "Na Torre da Grifinória", "No térreo", "Na Torre de Astronomia"],
    correct: 1,
  },
  {
    question: "Quais são as cores da Grifinória?",
    options: ["Verde e prata", "Azul e bronze", "Amarelo e preto", "Vermelho e dourado"],
    correct: 3,
  },
]

// Quiz state
let currentQuestion = 0
let score = 0
let selectedAnswer = null

// DOM elements
const quizModal = document.getElementById("quiz-modal")
const quizBtn = document.getElementById("quiz-btn")
const cancelBtn = document.getElementById("cancel-btn")
const nextBtn = document.getElementById("next-btn")
const retryBtn = document.getElementById("retry-btn")
const closeBtn = document.getElementById("close-btn")

const questionCounter = document.getElementById("question-counter")
const scoreDisplay = document.getElementById("score-display")
const progressFill = document.getElementById("progress-fill")
const questionText = document.getElementById("question-text")
const optionsContainer = document.getElementById("options-container")
const quizProgress = document.getElementById("quiz-progress")
const questionContainer = document.getElementById("question-container")
const quizActions = document.getElementById("quiz-actions")
const resultContainer = document.getElementById("result-container")
const resultIcon = document.getElementById("result-icon")
const resultTitle = document.getElementById("result-title")
const resultText = document.getElementById("result-text")

// Event listeners
quizBtn.addEventListener("click", startQuiz)
cancelBtn.addEventListener("click", closeQuiz)
nextBtn.addEventListener("click", nextQuestion)
retryBtn.addEventListener("click", resetQuiz)
closeBtn.addEventListener("click", closeQuiz)

// Close modal when clicking outside
quizModal.addEventListener("click", (e) => {
  if (e.target === quizModal) {
    closeQuiz()
  }
})

function startQuiz() {
  quizModal.classList.remove("hidden")
  resetQuizState()
  showQuestion()
}

function closeQuiz() {
  quizModal.classList.add("hidden")
}

function resetQuizState() {
  currentQuestion = 0
  score = 0
  selectedAnswer = null

  // Show quiz elements, hide result
  quizProgress.style.display = "block"
  questionContainer.style.display = "block"
  quizActions.style.display = "flex"
  resultContainer.classList.add("hidden")

  updateProgress()
}

function showQuestion() {
  const question = quizQuestions[currentQuestion]

  questionText.textContent = question.question
  optionsContainer.innerHTML = ""

  question.options.forEach((option, index) => {
    const button = document.createElement("button")
    button.className = "option-btn"
    button.textContent = option
    button.addEventListener("click", () => selectAnswer(index, button))
    optionsContainer.appendChild(button)
  })

  selectedAnswer = null
  nextBtn.disabled = true
  updateProgress()
}

function selectAnswer(answerIndex, buttonElement) {
  // Remove previous selection
  document.querySelectorAll(".option-btn").forEach((btn) => {
    btn.classList.remove("selected")
  })

  // Add selection to clicked button
  buttonElement.classList.add("selected")
  selectedAnswer = answerIndex
  nextBtn.disabled = false
}

function nextQuestion() {
  if (selectedAnswer === quizQuestions[currentQuestion].correct) {
    score++
  }

  currentQuestion++

  if (currentQuestion < quizQuestions.length) {
    showQuestion()
  } else {
    showResult()
  }
}

function updateProgress() {
  questionCounter.textContent = `Pergunta ${currentQuestion + 1} de ${quizQuestions.length}`
  scoreDisplay.textContent = `Pontuação: ${score}`

  const progressPercent = ((currentQuestion + 1) / quizQuestions.length) * 100
  progressFill.style.width = `${progressPercent}%`

  // Update next button text
  if (currentQuestion + 1 === quizQuestions.length) {
    nextBtn.textContent = "Finalizar"
  } else {
    nextBtn.textContent = "Próxima"
  }
}

function showResult() {
  // Hide quiz elements
  quizProgress.style.display = "none"
  questionContainer.style.display = "none"
  quizActions.style.display = "none"

  // Show result
  resultContainer.classList.remove("hidden")

  // Set result content based on score
  if (score >= 4) {
    resultIcon.textContent = "🏆"
    resultTitle.textContent = "Parabéns, verdadeiro grifinório!"
  } else if (score >= 3) {
    resultIcon.textContent = "⭐"
    resultTitle.textContent = "Muito bem, você conhece nossa casa!"
  } else {
    resultIcon.textContent = "📚"
    resultTitle.textContent = "Precisa estudar mais sobre a Grifinória!"
  }

  resultText.textContent = `Você acertou ${score} de ${quizQuestions.length} perguntas`
}

function resetQuiz() {
  resetQuizState()
  showQuestion()
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Add some interactive effects
document.addEventListener("DOMContentLoaded", () => {
  // Animate cards on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe all cards
  document.querySelectorAll(".card, .hero-card, .curiosity-card").forEach((card) => {
    card.style.opacity = "0"
    card.style.transform = "translateY(20px)"
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(card)
  })
})
