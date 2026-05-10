const questionBank = {
  java: {
    low: [
      {
        question: "What is Java?",
        options: ["Programming language", "Operating system", "Browser", "Database"],
        answer: 0
      },
      {
        question: "Which company originally developed Java?",
        options: ["Sun Microsystems", "Google", "Microsoft", "Apple"],
        answer: 0
      },
      {
        question: "Which keyword is used to create a class in Java?",
        options: ["class", "create", "def", "struct"],
        answer: 0
      },
      {
        question: "Which method is the starting point of a Java program?",
        options: ["start()", "main()", "run()", "init()"],
        answer: 1
      },
      {
        question: "Which file extension is used for Java source files?",
        options: [".java", ".js", ".class", ".py"],
        answer: 0
      },
      {
        question: "Which keyword is used to print text in Java with System.out?",
        options: ["println", "display", "echo", "write"],
        answer: 0
      },
      {
        question: "Which data type stores true or false values in Java?",
        options: ["boolean", "int", "char", "float"],
        answer: 0
      }
    ],
    medium: [
      {
        question: "Which keyword is used to inherit a class in Java?",
        options: ["extends", "inherits", "implements", "super"],
        answer: 0
      },
      {
        question: "Which keyword is used to create an object in Java?",
        options: ["new", "make", "object", "this"],
        answer: 0
      },
      {
        question: "Which access modifier allows access only inside the same class?",
        options: ["private", "public", "protected", "default"],
        answer: 0
      },
      {
        question: "Which loop runs at least once in Java?",
        options: ["for", "while", "do-while", "foreach"],
        answer: 2
      },
      {
        question: "Which Java type stores a single character?",
        options: ["char", "String", "boolean", "byte"],
        answer: 0
      },
      {
        question: "Which keyword is used to handle exceptions in Java?",
        options: ["try", "test", "catching", "error"],
        answer: 0
      },
      {
        question: "Which Java collection stores key-value pairs?",
        options: ["ArrayList", "HashMap", "Stack", "Queue"],
        answer: 1
      }
    ],
    high: [
      {
        question: "Which keyword prevents method overriding in Java?",
        options: ["final", "static", "private", "void"],
        answer: 0
      },
      {
        question: "Which concept means many forms in OOP?",
        options: ["Polymorphism", "Encapsulation", "Abstraction", "Inheritance"],
        answer: 0
      },
      {
        question: "Which block always runs after try-catch in Java?",
        options: ["finally", "final", "after", "default"],
        answer: 0
      },
      {
        question: "Which keyword is used when a class follows an interface?",
        options: ["implements", "extends", "interface", "uses"],
        answer: 0
      },
      {
        question: "Which memory area stores objects created with new?",
        options: ["Heap", "Stack", "Register", "Cache"],
        answer: 0
      },
      {
        question: "Which Java feature hides data using private fields and methods?",
        options: ["Encapsulation", "Inheritance", "Compilation", "Overloading"],
        answer: 0
      }
    ]
  },
  python: {
    low: [
      {
        question: "What is Python?",
        options: ["Programming language", "Database", "Browser", "Markup language"],
        answer: 0
      },
      {
        question: "Which symbol is used for comments in Python?",
        options: ["#", "//", "<!-- -->", "**"],
        answer: 0
      },
      {
        question: "Which function prints output in Python?",
        options: ["print()", "echo()", "show()", "write()"],
        answer: 0
      },
      {
        question: "Which file extension is common for Python files?",
        options: [".py", ".java", ".html", ".css"],
        answer: 0
      },
      {
        question: "Which value means true in Python?",
        options: ["True", "true", "YES", "1true"],
        answer: 0
      },
      {
        question: "Which data type stores text in Python?",
        options: ["str", "int", "bool", "float"],
        answer: 0
      },
      {
        question: "Which operator is used for addition in Python?",
        options: ["+", "-", "*", "/"],
        answer: 0
      }
    ],
    medium: [
      {
        question: "Which keyword defines a function in Python?",
        options: ["def", "function", "func", "define"],
        answer: 0
      },
      {
        question: "Which collection is written using square brackets?",
        options: ["List", "Tuple", "Set", "Dictionary"],
        answer: 0
      },
      {
        question: "Which collection stores key-value pairs in Python?",
        options: ["dict", "list", "tuple", "set"],
        answer: 0
      },
      {
        question: "Which keyword is used for a loop over a sequence?",
        options: ["for", "repeat", "each", "loop"],
        answer: 0
      },
      {
        question: "Which keyword is used for conditions in Python?",
        options: ["if", "when", "check", "case"],
        answer: 0
      },
      {
        question: "Which function gives the length of a list?",
        options: ["len()", "length()", "size()", "countAll()"],
        answer: 0
      },
      {
        question: "Which method adds an item to the end of a list?",
        options: ["append()", "addLast()", "push()", "insertEnd()"],
        answer: 0
      }
    ],
    high: [
      {
        question: "Which keyword creates a class in Python?",
        options: ["class", "object", "new", "struct"],
        answer: 0
      },
      {
        question: "What is self used for inside Python class methods?",
        options: ["Current object", "Parent class", "New variable", "Loop control"],
        answer: 0
      },
      {
        question: "Which block catches exceptions in Python?",
        options: ["except", "catch", "error", "handle"],
        answer: 0
      },
      {
        question: "Which keyword imports a module in Python?",
        options: ["import", "include", "using", "require"],
        answer: 0
      },
      {
        question: "Which expression creates an anonymous function?",
        options: ["lambda", "def", "anon", "func"],
        answer: 0
      },
      {
        question: "Which Python collection does not allow duplicate values?",
        options: ["set", "list", "tuple", "str"],
        answer: 0
      }
    ]
  },
  html: {
    low: [
      {
        question: "HTML stands for?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language", "Home Text Markup Language"],
        answer: 0
      },
      {
        question: "Which tag is used for the largest heading?",
        options: ["<h1>", "<h6>", "<head>", "<title>"],
        answer: 0
      },
      {
        question: "Which tag is used to create a paragraph?",
        options: ["<p>", "<para>", "<text>", "<line>"],
        answer: 0
      },
      {
        question: "Which tag is used to create a link?",
        options: ["<a>", "<link>", "<href>", "<url>"],
        answer: 0
      },
      {
        question: "Which tag is used to show an image?",
        options: ["<img>", "<image>", "<pic>", "<src>"],
        answer: 0
      },
      {
        question: "Which HTML element contains page metadata?",
        options: ["<head>", "<body>", "<main>", "<footer>"],
        answer: 0
      },
      {
        question: "Which section contains visible page content?",
        options: ["<body>", "<head>", "<title>", "<meta>"],
        answer: 0
      }
    ],
    medium: [
      {
        question: "Which attribute gives the URL for a link?",
        options: ["href", "src", "alt", "class"],
        answer: 0
      },
      {
        question: "Which attribute gives image alternate text?",
        options: ["alt", "href", "title", "name"],
        answer: 0
      },
      {
        question: "Which tag creates an ordered list?",
        options: ["<ol>", "<ul>", "<li>", "<list>"],
        answer: 0
      },
      {
        question: "Which tag creates a table row?",
        options: ["<tr>", "<td>", "<th>", "<table>"],
        answer: 0
      },
      {
        question: "Which input type is used for passwords?",
        options: ["password", "text", "hidden", "secure"],
        answer: 0
      },
      {
        question: "Which tag is used for a form?",
        options: ["<form>", "<input>", "<fieldset>", "<button>"],
        answer: 0
      },
      {
        question: "Which tag creates a clickable button?",
        options: ["<button>", "<click>", "<btn>", "<submit>"],
        answer: 0
      }
    ],
    high: [
      {
        question: "Which HTML tag is semantic for main page content?",
        options: ["<main>", "<div>", "<span>", "<center>"],
        answer: 0
      },
      {
        question: "Which tag is used to connect an external CSS file?",
        options: ["<link>", "<style>", "<script>", "<css>"],
        answer: 0
      },
      {
        question: "Which attribute uniquely identifies one element?",
        options: ["id", "class", "name", "style"],
        answer: 0
      },
      {
        question: "Which tag embeds JavaScript in HTML?",
        options: ["<script>", "<js>", "<code>", "<logic>"],
        answer: 0
      },
      {
        question: "Which tag is used for navigation links?",
        options: ["<nav>", "<menu>", "<section>", "<aside>"],
        answer: 0
      },
      {
        question: "Which doctype is used for HTML5?",
        options: ["<!DOCTYPE html>", "<!HTML5>", "<doctype html5>", "<html doctype>"],
        answer: 0
      }
    ]
  }
};

const subjectNames = {
  java: "Java",
  python: "Python",
  html: "HTML"
};

let questions = [];
let index = 0;
let score = 0;
let time = 30;
let timer;
let playerName = "";
let selectedSubject = "";

function showDashboard() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const loginError = document.getElementById("login-error");

  if (username === "" || password === "") {
    loginError.innerText = "Please enter name and password.";
    return;
  }

  playerName = username;
  loginError.innerText = "";
  document.getElementById("dashboard-title").innerText =
    "Quiz Master";
  document.getElementById("login-page").classList.add("hidden");
  document.getElementById("app-page").classList.remove("hidden");
  showDashboardContent();
}

function chooseSubject(subject) {
  clearInterval(timer);
  selectedSubject = subject;
  document.getElementById("level-title").innerText =
    subjectNames[selectedSubject] + " Quiz Level";
  document.getElementById("dashboard-content").classList.add("hidden");
  document.getElementById("quiz-page").classList.add("hidden");
  document.getElementById("quiz-actions").classList.add("hidden");
  document.getElementById("difficulty-page").classList.remove("hidden");
}

function startQuiz(level) {
  questions = questionBank[selectedSubject][level];
  index = 0;
  score = 0;
  time = 30;

  enableOptions();
  document.getElementById("timer").innerText = time;
  document.getElementById("result").innerText = "";
  document.getElementById("quiz-actions").classList.add("hidden");
  document.getElementById("difficulty-page").classList.add("hidden");
  document.getElementById("dashboard-content").classList.add("hidden");
  document.getElementById("quiz-page").classList.remove("hidden");
  document.getElementById("welcome-text").innerText =
    subjectNames[selectedSubject] + " - " + level.toUpperCase() + " level";

  loadQuestion();
  startTimer();
}

function loadQuestion() {
  document.getElementById("result").innerText = "";
  document.getElementById("question").innerText =
    (index + 1) + ". " + questions[index].question;

  for (let i = 0; i < 4; i++) {
    document.getElementById("opt" + i).innerText =
      questions[index].options[i];
  }
}

function checkAnswer(i) {
  if (i === questions[index].answer) {
    score++;
  }

  index++;

  if (index < questions.length) {
    loadQuestion();
  } else {
    clearInterval(timer);
    disableOptions();
    document.getElementById("result").innerText =
      "Your Score: " + score + "/" + questions.length;
    showQuizActions();
  }
}

function startTimer() {
  clearInterval(timer);
  document.getElementById("timer").innerText = time;

  timer = setInterval(() => {
    time--;
    document.getElementById("timer").innerText = time;

    if (time === 0) {
      clearInterval(timer);
      disableOptions();
      document.getElementById("result").innerText =
        "Time Up! Final Score: " + score + "/" + questions.length;
      showQuizActions();
    }
  }, 1000);
}

function disableOptions() {
  for (let i = 0; i < 4; i++) {
    document.getElementById("opt" + i).disabled = true;
  }
}

function enableOptions() {
  for (let i = 0; i < 4; i++) {
    document.getElementById("opt" + i).disabled = false;
  }
}

function showQuizActions() {
  document.getElementById("quiz-actions").classList.remove("hidden");
}

function goToLevels() {
  clearInterval(timer);
  document.getElementById("quiz-page").classList.add("hidden");
  document.getElementById("dashboard-content").classList.add("hidden");
  document.getElementById("difficulty-page").classList.remove("hidden");
  document.getElementById("quiz-actions").classList.add("hidden");
}

function showDashboardContent() {
  clearInterval(timer);
  document.getElementById("quiz-page").classList.add("hidden");
  document.getElementById("difficulty-page").classList.add("hidden");
  document.getElementById("dashboard-content").classList.remove("hidden");
  document.getElementById("quiz-actions").classList.add("hidden");
}

function goToDashboard() {
  showDashboardContent();
}

function exitQuiz() {
  clearInterval(timer);
  index = 0;
  score = 0;
  time = 30;
  questions = [];
  playerName = "";
  selectedSubject = "";

  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  document.getElementById("timer").innerText = "30";
  document.getElementById("question").innerText = "";
  document.getElementById("result").innerText = "";
  document.getElementById("quiz-actions").classList.add("hidden");
  document.getElementById("quiz-page").classList.add("hidden");
  document.getElementById("difficulty-page").classList.add("hidden");
  document.getElementById("dashboard-content").classList.remove("hidden");
  document.getElementById("app-page").classList.add("hidden");
  document.getElementById("login-page").classList.remove("hidden");
}
