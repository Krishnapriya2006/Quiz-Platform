const QUESTION_TIME = 20; 
const quizData = {
  javascript: {
    name: "JavaScript",
    description: "Variables, functions, DOM, browser basics",
    difficulties: {
      easy: {
        label: "Easy",
        description: "Syntax & basic concepts",
        questions: [
          {
            question:
              "Which keyword is used to declare a variable that can be reassigned?",
            options: ["const", "let", "fixed", "static"],
            answerIndex: 1,
          },
          {
            question: "Which of these is NOT a JavaScript data type?",
            options: ["Number", "Boolean", "Character", "Undefined"],
            answerIndex: 2,
          },
          {
            question: "What will console.log(typeof null) output?",
            options: ["null", "undefined", "object", "number"],
            answerIndex: 2,
          },
        ],
      },
      medium: {
        label: "Medium",
        description: "Functions, arrays, scopes",
        questions: [
          {
            question: "How do you write an arrow function that returns x * 2?",
            options: [
              "x => { x * 2 }",
              "x => x * 2",
              "x -> x * 2",
              "function => x * 2",
            ],
            answerIndex: 1,
          },
          {
            question: "Which method adds an element to the end of an array?",
            options: ["push()", "pop()", "shift()", "unshift()"],
            answerIndex: 0,
          },
          {
            question:
              "In JavaScript, 'this' inside a method usually refers to:",
            options: [
              "The global object",
              "The current object",
              "The parent object",
              "null",
            ],
            answerIndex: 1,
          },
        ],
      },
      hard: {
        label: "Hard",
        description: "Closures, async, advanced behavior",
        questions: [
          {
            question: "What does JSON stand for?",
            options: [
              "Java Source Object Notation",
              "JavaScript Object Notation",
              "Java Serialized Object Notation",
              "Joined Simple Object Notation",
            ],
            answerIndex: 1,
          },
          {
            question: "Which statement is true about closures?",
            options: [
              "They are only used with classes",
              "They let a function access variables from its outer scope",
              "They only work in strict mode",
              "They require async functions",
            ],
            answerIndex: 1,
          },
          {
            question: "Which method is used to handle a resolved Promise?",
            options: [".catch()", ".then()", ".finally()", ".done()"],
            answerIndex: 1,
          },
        ],
      },
    },
  },
  java: {
    name: "Java",
    description: "OOP, classes, methods, JVM basics",
    difficulties: {
      easy: {
        label: "Easy",
        description: "Syntax & basics",
        questions: [
          {
            question:
              "Which of these is the correct file extension for a compiled Java class?",
            options: [".java", ".class", ".jar", ".byte"],
            answerIndex: 1,
          },
          {
            question: "Which method is the entry point for a Java program?",
            options: [
              "public static void start(String[] args)",
              "public static void run(String[] args)",
              "public static void main(String[] args)",
              "public void main(String[] args)",
            ],
            answerIndex: 2,
          },
          {
            question: "Which of these is NOT a primitive data type in Java?",
            options: ["int", "String", "boolean", "double"],
            answerIndex: 1,
          },
        ],
      },
      medium: {
        label: "Medium",
        description: "Inheritance, interfaces, exceptions",
        questions: [
          {
            question: "Which keyword is used to inherit a class in Java?",
            options: ["this", "super", "extends", "implements"],
            answerIndex: 2,
          },
          {
            question:
              "Which keyword is used to prevent a class from being subclassed?",
            options: ["static", "final", "private", "sealed"],
            answerIndex: 1,
          },
          {
            question: "Which of the following is a checked exception?",
            options: [
              "NullPointerException",
              "ArrayIndexOutOfBoundsException",
              "IOException",
              "ArithmeticException",
            ],
            answerIndex: 2,
          },
        ],
      },
      hard: {
        label: "Hard",
        description: "Threads, collections, advanced OOP",
        questions: [
          {
            question: "Which interface does the ArrayList class implement?",
            options: ["Map", "Set", "List", "Queue"],
            answerIndex: 2,
          },
          {
            question: "Which method is used to start a new thread in Java?",
            options: ["run()", "start()", "execute()", "begin()"],
            answerIndex: 1,
          },
          {
            question: "Which collection does not allow duplicate keys?",
            options: ["ArrayList", "HashMap", "Vector", "LinkedList"],
            answerIndex: 1,
          },
        ],
      },
    },
  },
  c: {
    name: "C Language",
    description: "Pointers, arrays, functions, basic memory",
    difficulties: {
      easy: {
        label: "Easy",
        description: "Syntax & basic IO",
        questions: [
          {
            question: "Which header file is required for printf() and scanf()?",
            options: ["<stdlib.h>", "<string.h>", "<stdio.h>", "<math.h>"],
            answerIndex: 2,
          },
          {
            question: "What is the correct format specifier for an integer in C?",
            options: ["%c", "%f", "%s", "%d"],
            answerIndex: 3,
          },
          {
            question: "Which symbol is used to write a single-line comment in C?",
            options: ["//", "/*", "#", "--"],
            answerIndex: 0,
          },
        ],
      },
      medium: {
        label: "Medium",
        description: "Pointers & arrays",
        questions: [
          {
            question: "What is the base type of an array int a[10] in C?",
            options: ["int*", "int", "void*", "char"],
            answerIndex: 1,
          },
          {
            question: "Which operator is used to get the address of a variable?",
            options: ["*", "&", "->", "%"],
            answerIndex: 1,
          },
          {
            question: "Which function is used to dynamically allocate memory?",
            options: ["malloc()", "alloc()", "new()", "create()"],
            answerIndex: 0,
          },
        ],
      },
      hard: {
        label: "Hard",
        description: "Dynamic memory, pointer tricks",
        questions: [
          {
            question: "What happens if you free() the same pointer twice?",
            options: [
              "Always safe",
              "Causes undefined behavior",
              "Just ignores it",
              "Compiles but won't run",
            ],
            answerIndex: 1,
          },
          {
            question: "Which header file is required for malloc() and free()?",
            options: ["<stdio.h>", "<stdlib.h>", "<string.h>", "<memory.h>"],
            answerIndex: 1,
          },
          {
            question: "What is a dangling pointer?",
            options: [
              "A null pointer",
              "A pointer pointing to freed memory",
              "A pointer not initialized to 0",
              "A pointer to a constant",
            ],
            answerIndex: 1,
          },
        ],
      },
    },
  },
  cpp: {
    name: "C++",
    description: "OOP, classes, STL, memory",
    difficulties: {
      easy: {
        label: "Easy",
        description: "Syntax & basics",
        questions: [
          {
            question: "Which of these is a valid C++ comment?",
            options: ["/* comment */", "// comment", "Both A and B", "# comment"],
            answerIndex: 2,
          },
          {
            question:
              "Which header is used for standard input and output stream in C++?",
            options: ["<cstdio>", "<iostream>", "<stdio.h>", "<istream>"],
            answerIndex: 1,
          },
          {
            question: "Which keyword is used to create an object from a class?",
            options: ["object", "create", "new", "class"],
            answerIndex: 2,
          },
        ],
      },
      medium: {
        label: "Medium",
        description: "OOP concepts",
        questions: [
          {
            question:
              "Which concept allows the same function name with different parameters?",
            options: [
              "Encapsulation",
              "Inheritance",
              "Polymorphism",
              "Abstraction",
            ],
            answerIndex: 2,
          },
          {
            question:
              "Which operator is used to allocate memory dynamically in C++?",
            options: ["malloc", "alloc", "new", "create"],
            answerIndex: 2,
          },
          {
            question: "Which keyword is used to inherit a class in C++?",
            options: ["implements", "extends", "inherits", ":"],
            answerIndex: 3,
          },
        ],
      },
      hard: {
        label: "Hard",
        description: "STL & advanced",
        questions: [
          {
            question:
              "Which STL container stores key-value pairs with unique keys?",
            options: ["vector", "set", "map", "list"],
            answerIndex: 2,
          },
          {
            question: "Which C++ cast is the safest for downcasting?",
            options: [
              "static_cast",
              "dynamic_cast",
              "reinterpret_cast",
              "const_cast",
            ],
            answerIndex: 1,
          },
          {
            question: "What is RAII mainly used for?",
            options: [
              "Manual memory management",
              "Resource management via constructors/destructors",
              "Polymorphism",
              "Templates",
            ],
            answerIndex: 1,
          },
        ],
      },
    },
  },
  python: {
    name: "Python",
    description: "Syntax, indentation, dynamic typing",
    difficulties: {
      easy: {
        label: "Easy",
        description: "Syntax & basics",
        questions: [
          {
            question: "Which keyword is used to define a function in Python?",
            options: ["function", "func", "def", "lambda"],
            answerIndex: 2,
          },
          {
            question: "How are code blocks defined in Python?",
            options: [
              "Curly braces {}",
              "Parentheses ()",
              "Indentation",
              "Square brackets []",
            ],
            answerIndex: 2,
          },
          {
            question: "What is the output of type(3.0)?",
            options: ["int", "float", "double", "number"],
            answerIndex: 1,
          },
        ],
      },
      medium: {
        label: "Medium",
        description: "Lists, tuples, functions",
        questions: [
          {
            question: "Which of the following creates a tuple?",
            options: [
              "[1, 2, 3]",
              "{1, 2, 3}",
              "(1, 2, 3)",
              "tuple[1, 2, 3]",
            ],
            answerIndex: 2,
          },
          {
            question: "Which keyword is used for exception handling?",
            options: ["catch", "except", "handle", "error"],
            answerIndex: 1,
          },
          {
            question: "What is the output of len({1, 1, 2, 3})?",
            options: ["4", "3", "2", "1"],
            answerIndex: 1,
          },
        ],
      },
      hard: {
        label: "Hard",
        description: "Decorators, generators, advanced",
        questions: [
          {
            question: "What does the yield keyword do in Python?",
            options: [
              "Ends a function",
              "Returns a value and continues later",
              "Creates a thread",
              "Defines a lambda",
            ],
            answerIndex: 1,
          },
          {
            question: "Which of these is used to create a decorator?",
            options: ["@", "#", "$", "&"],
            answerIndex: 0,
          },
          {
            question: "What is list comprehension mainly used for?",
            options: [
              "Defining functions",
              "Inline loop to create lists",
              "Creating modules",
              "Handling errors",
            ],
            answerIndex: 1,
          },
        ],
      },
    },
  },
  sql: {
    name: "SQL",
    description: "Queries, filtering, joins",
    difficulties: {
      easy: {
        label: "Easy",
        description: "SELECT, WHERE, basic queries",
        questions: [
          {
            question: "Which keyword is used to retrieve data from a table?",
            options: ["GET", "FETCH", "SELECT", "SHOW"],
            answerIndex: 2,
          },
          {
            question: "Which clause is used to filter rows?",
            options: ["WHERE", "ORDER BY", "GROUP BY", "LIMIT"],
            answerIndex: 0,
          },
          {
            question: "Which symbol is used for wildcard in LIKE?",
            options: ["%", "#", "*", "&"],
            answerIndex: 0,
          },
        ],
      },
      medium: {
        label: "Medium",
        description: "GROUP BY, aggregate functions",
        questions: [
          {
            question: "Which of these is an aggregate function?",
            options: ["COUNT()", "TRIM()", "SUBSTR()", "CONCAT()"],
            answerIndex: 0,
          },
          {
            question:
              "Which clause groups rows that have the same values?",
            options: ["WHERE", "GROUP BY", "ORDER BY", "HAVING"],
            answerIndex: 1,
          },
          {
            question:
              "Which clause filters groups created by GROUP BY?",
            options: ["WHERE", "LIMIT", "HAVING", "DISTINCT"],
            answerIndex: 2,
          },
        ],
      },
      hard: {
        label: "Hard",
        description: "Joins & subqueries",
        questions: [
          {
            question:
              "Which join returns rows with matching values in both tables?",
            options: [
              "LEFT JOIN",
              "RIGHT JOIN",
              "INNER JOIN",
              "FULL OUTER JOIN",
            ],
            answerIndex: 2,
          },
          {
            question: "What does PRIMARY KEY ensure?",
            options: [
              "Only unique values",
              "Only non-null values",
              "Both unique and non-null",
              "Only foreign key values",
            ],
            answerIndex: 2,
          },
          {
            question: "A subquery inside WHERE most commonly returns:",
            options: ["A table", "A column name", "A value or set of values", "An index"],
            answerIndex: 2,
          },
        ],
      },
    },
  },
  html: {
    name: "HTML",
    description: "Structure, tags, attributes",
    difficulties: {
      easy: {
        label: "Easy",
        description: "Basic tags",
        questions: [
          {
            question: "What does HTML stand for?",
            options: [
              "Hyperlink and Text Markup Language",
              "Hyper Text Markup Language",
              "High Text Markup Language",
              "Hyper Text Making Language",
            ],
            answerIndex: 1,
          },
          {
            question: "Which tag is used for the largest heading?",
            options: ["<h6>", "<heading>", "<h1>", "<head>"],
            answerIndex: 2,
          },
          {
            question: "Which tag is used to create a link?",
            options: ["<a>", "<link>", "<href>", "<url>"],
            answerIndex: 0,
          },
        ],
      },
      medium: {
        label: "Medium",
        description: "Forms & media",
        questions: [
          {
            question: "Which attribute is used to open a link in a new tab?",
            options: [
              'target="_self"',
              'target="_blank"',
              'newtab="true"',
              'open="tab"',
            ],
            answerIndex: 1,
          },
          {
            question: "Which tag is used to display an image?",
            options: ["<img>", "<image>", "<pic>", "<src>"],
            answerIndex: 0,
          },
          {
            question:
              "Which attribute is mandatory in the <img> tag for accessibility?",
            options: ["src", "alt", "title", "id"],
            answerIndex: 1,
          },
        ],
      },
      hard: {
        label: "Hard",
        description: "Semantic HTML & structure",
        questions: [
          {
            question:
              "Which tag represents self-contained content like a blog post?",
            options: ["<section>", "<div>", "<article>", "<span>"],
            answerIndex: 2,
          },
          {
            question: "Which tag represents navigation links?",
            options: ["<nav>", "<menu>", "<aside>", "<header>"],
            answerIndex: 0,
          },
          {
            question: "Which doctype is used for HTML5?",
            options: [
              "<!DOCTYPE html5>",
              "<!DOCTYPE HTML PUBLIC>",
              "<!DOCTYPE html>",
              "<!DOCTYPE xhtml>",
            ],
            answerIndex: 2,
          },
        ],
      },
    },
  },
  css: {
    name: "CSS",
    description: "Styling, layout, selectors",
    difficulties: {
      easy: {
        label: "Easy",
        description: "Selectors & colors",
        questions: [
          {
            question: "What does CSS stand for?",
            options: [
              "Cascading Style Sheets",
              "Creative Style System",
              "Colorful Style Sheets",
              "Computer Style Sheets",
            ],
            answerIndex: 0,
          },
          {
            question: "Which property is used to change text color?",
            options: ["background-color", "font-color", "color", "text-style"],
            answerIndex: 2,
          },
          {
            question: "How do you select an element with id='box'?",
            options: [".box", "#box", "box", "*box"],
            answerIndex: 1,
          },
        ],
      },
      medium: {
        label: "Medium",
        description: "Box model & layout",
        questions: [
          {
            question:
              "Which property controls the inner space inside a box?",
            options: ["margin", "padding", "border", "gap"],
            answerIndex: 1,
          },
          {
            question: "Which display value is used for a flex container?",
            options: ["block", "inline-block", "flex", "grid"],
            answerIndex: 2,
          },
          {
            question: "Which property is used to make text bold?",
            options: [
              "font-weight",
              "font-style",
              "text-decoration",
              "font-size",
            ],
            answerIndex: 0,
          },
        ],
      },
      hard: {
        label: "Hard",
        description: "Flexbox & grid",
        questions: [
          {
            question:
              "Which property controls the main axis alignment in flexbox?",
            options: [
              "align-items",
              "justify-content",
              "align-content",
              "flex-direction",
            ],
            answerIndex: 1,
          },
          {
            question:
              "Which value of position takes the element out of normal flow?",
            options: ["static", "relative", "absolute", "inherit"],
            answerIndex: 2,
          },
          {
            question: "Which unit is relative to the root font-size?",
            options: ["em", "px", "rem", "%"],
            answerIndex: 2,
          },
        ],
      },
    },
  },
  dsa: {
    name: "DSA (Data Structures & Algorithms)",
    description: "Arrays, stacks, recursion, time complexity",
    difficulties: {
      easy: {
        label: "Easy",
        description: "Basic data structures",
        questions: [
          {
            question: "Which data structure works on FIFO principle?",
            options: ["Stack", "Queue", "Tree", "Graph"],
            answerIndex: 1,
          },
          {
            question: "Which data structure uses LIFO?",
            options: ["Stack", "Queue", "Array", "Linked List"],
            answerIndex: 0,
          },
          {
            question: "Which of these is a linear data structure?",
            options: ["Tree", "Graph", "Linked List", "Heap"],
            answerIndex: 2,
          },
        ],
      },
      medium: {
        label: "Medium",
        description: "Searching & sorting",
        questions: [
          {
            question: "What is the time complexity of binary search?",
            options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
            answerIndex: 2,
          },
          {
            question: "Which sorting algorithm is NOT comparison-based?",
            options: ["Quick sort", "Merge sort", "Heap sort", "Counting sort"],
            answerIndex: 3,
          },
          {
            question: "Which traversal uses a queue in a tree?",
            options: ["Preorder", "Inorder", "Postorder", "Level-order"],
            answerIndex: 3,
          },
        ],
      },
      hard: {
        label: "Hard",
        description: "Complex algorithms",
        questions: [
          {
            question:
              "Which algorithm is used to find the shortest path in a graph with non-negative weights?",
            options: ["DFS", "BFS", "Dijkstra", "Kruskal"],
            answerIndex: 2,
          },
          {
            question:
              "Which data structure is ideal for implementing recursion internally?",
            options: ["Queue", "Stack", "Heap", "Graph"],
            answerIndex: 1,
          },
          {
            question:
              "What is the time complexity of searching in a balanced binary search tree?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
            answerIndex: 1,
          },
        ],
      },
    },
  },
  oops: {
    name: "OOPS Concepts",
    description: "Encapsulation, inheritance, polymorphism, abstraction",
    difficulties: {
      easy: {
        label: "Easy",
        description: "Basic principles",
        questions: [
          {
            question: "Which OOP principle binds data and methods together?",
            options: [
              "Inheritance",
              "Encapsulation",
              "Polymorphism",
              "Abstraction",
            ],
            answerIndex: 1,
          },
          {
            question:
              "Which OOP concept allows one class to acquire properties of another?",
            options: [
              "Encapsulation",
              "Polymorphism",
              "Inheritance",
              "Abstraction",
            ],
            answerIndex: 2,
          },
          {
            question:
              "Which concept hides internal details and shows only essential features?",
            options: [
              "Inheritance",
              "Abstraction",
              "Polymorphism",
              "Overloading",
            ],
            answerIndex: 1,
          },
        ],
      },
      medium: {
        label: "Medium",
        description: "Overloading & overriding",
        questions: [
          {
            question: "Method overloading is:",
            options: [
              "Same method name, same parameters",
              "Same method name, different parameters",
              "Different method name, same parameters",
              "None of these",
            ],
            answerIndex: 1,
          },
          {
            question: "Method overriding occurs when:",
            options: [
              "Child class changes implementation of parent method",
              "Two methods have same name in same class",
              "We hide data members",
              "We use multiple inheritance",
            ],
            answerIndex: 0,
          },
          {
            question: "Which type of polymorphism is method overloading?",
            options: [
              "Runtime polymorphism",
              "Compile-time polymorphism",
              "Dynamic binding",
              "None",
            ],
            answerIndex: 1,
          },
        ],
      },
      hard: {
        label: "Hard",
        description: "Design & advanced OOP",
        questions: [
          {
            question:
              "Which design principle suggests programming to an interface, not implementation?",
            options: [
              "Open/Closed principle",
              "Liskov substitution",
              "Dependency inversion",
              "Single responsibility",
            ],
            answerIndex: 2,
          },
          {
            question: "Which is true about abstract classes?",
            options: [
              "They cannot have any concrete methods",
              "They cannot be extended",
              "They cannot be instantiated directly",
              "They must contain only static methods",
            ],
            answerIndex: 2,
          },
          {
            question: "Which pattern ensures a class has only one instance?",
            options: ["Factory", "Singleton", "Observer", "Strategy"],
            answerIndex: 1,
          },
        ],
      },
    },
  },
};
let currentLanguageKey = null;
let currentDifficultyKey = null;
let currentQuestionIndex = 0;
let currentScore = 0;
let hasAnswered = false;
let timerId = null;
let timeLeft = QUESTION_TIME;

const homeScreen = document.getElementById("home-screen");
const languageScreen = document.getElementById("language-screen");
const difficultyScreen = document.getElementById("difficulty-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");

const languageGrid = document.getElementById("language-grid");
const difficultyLanguageName = document.getElementById(
  "difficulty-language-name"
);
const difficultyGrid = document.getElementById("difficulty-grid");
const backLanguageBtn = document.getElementById("back-language-btn");

const quizLanguageName = document.getElementById("quiz-language-name");
const questionCounter = document.getElementById("question-counter");
const difficultyLabel = document.getElementById("difficulty-label");
const scoreDisplay = document.getElementById("score-display");
const progressBar = document.getElementById("progress-bar");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const hintText = document.getElementById("hint-text");
const timerDisplay = document.getElementById("timer");

const nextBtn = document.getElementById("next-btn");
const quitBtn = document.getElementById("quit-btn");
const playAgainBtn = document.getElementById("play-again-btn");
const changeLanguageBtn = document.getElementById("change-language-btn");
const backHomeBtn = document.getElementById("back-home-btn");

const resultTitle = document.getElementById("result-title");
const resultScore = document.getElementById("result-score");
const resultMessage = document.getElementById("result-message");
const badgeAccuracy = document.getElementById("badge-accuracy");
const badgeLanguage = document.getElementById("badge-language");
const badgeAttempts = document.getElementById("badge-attempts");
const badgeBest = document.getElementById("badge-best");

function loadStats() {
  try {
    const raw = localStorage.getItem("codequiz_stats");
    if (!raw) return {};
    return JSON.parse(raw);
  } catch (e) {
    return {};
  }
}

function saveStats(stats) {
  try {
    localStorage.setItem("codequiz_stats", JSON.stringify(stats));
  } catch (e) {
    // ignore
  }
}

function updateStats(score, total) {
  const stats = loadStats();
  const accuracy = Math.round((score / total) * 100);

  if (!stats[currentLanguageKey]) {
    stats[currentLanguageKey] = {};
  }
  if (!stats[currentLanguageKey][currentDifficultyKey]) {
    stats[currentLanguageKey][currentDifficultyKey] = {
      attempts: 0,
      bestScore: 0,
      bestAccuracy: 0,
    };
  }

  const diffStats = stats[currentLanguageKey][currentDifficultyKey];
  diffStats.attempts += 1;

  if (score > diffStats.bestScore) {
    diffStats.bestScore = score;
  }
  if (accuracy > diffStats.bestAccuracy) {
    diffStats.bestAccuracy = accuracy;
  }

  saveStats(stats);

  return {
    attempts: diffStats.attempts,
    bestScore: diffStats.bestScore,
    bestAccuracy: diffStats.bestAccuracy,
    accuracy,
  };
}


function showScreen(screenId) {
  [homeScreen, languageScreen, difficultyScreen, quizScreen, resultScreen].forEach(
    (s) => s.classList.remove("active")
  );
  document.getElementById(screenId).classList.add("active");
}


function resetTimerDisplay() {
  timerDisplay.classList.remove("timer-low");
  timerDisplay.textContent = `⏱ ${QUESTION_TIME}s`;
}

function startTimer() {
  if (timerId) {
    clearInterval(timerId);
  }
  timeLeft = QUESTION_TIME;
  updateTimerUI();

  timerId = setInterval(() => {
    timeLeft--;
    updateTimerUI();

    if (timeLeft <= 0) {
      clearInterval(timerId);
      timerId = null;
      handleTimeUp();
    }
  }, 1000);
}

function updateTimerUI() {
  timerDisplay.textContent = `⏱ ${timeLeft}s`;
  if (timeLeft <= 5) {
    timerDisplay.classList.add("timer-low");
  } else {
    timerDisplay.classList.remove("timer-low");
  }
}

function stopTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

function handleTimeUp() {
  if (hasAnswered) return;
  hasAnswered = true;

  const lang = quizData[currentLanguageKey];
  const diff = lang.difficulties[currentDifficultyKey];
  const questionObj = diff.questions[currentQuestionIndex];
  const correctIndex = questionObj.answerIndex;

  const optionDivs = optionsContainer.querySelectorAll(".option");
  optionDivs.forEach((optDiv) => {
    const idx = Number(optDiv.dataset.index);
    if (idx === correctIndex) {
      optDiv.classList.add("correct");
    }
  });

  hintText.textContent =
    "⏰ Time's up! The correct option is highlighted in green.";
  nextBtn.disabled = false;
}


function createLanguageCards() {
  languageGrid.innerHTML = "";
  const stats = loadStats();

  Object.keys(quizData).forEach((key) => {
    const lang = quizData[key];

    
    let totalQuestions = 0;
    Object.values(lang.difficulties).forEach((d) => {
      totalQuestions += d.questions.length;
    });

   
    let totalAttempts = 0;
    if (stats[key]) {
      Object.values(stats[key]).forEach((d) => {
        totalAttempts += d.attempts || 0;
      });
    }

    const card = document.createElement("div");
    card.className = "lang-card";
    card.dataset.language = key;

    card.innerHTML = `
      <div class="lang-name">${lang.name}</div>
      <div style="font-size:11px; color:#9ca3af; margin-bottom:4px;">
        ${lang.description}
      </div>
      <div class="lang-meta">
        <span>${totalQuestions} questions</span>
        <span class="chip">
          ${
            totalAttempts > 0
              ? `Attempts: ${totalAttempts}`
              : "New"
          }
        </span>
      </div>
    `;

    card.addEventListener("click", () => {
      selectLanguage(key);
    });

    languageGrid.appendChild(card);
  });
}

function selectLanguage(languageKey) {
  currentLanguageKey = languageKey;
  const lang = quizData[languageKey];
  difficultyLanguageName.textContent = lang.name;
  createDifficultyCards(languageKey);
  showScreen("difficulty-screen");
}

function createDifficultyCards(languageKey) {
  difficultyGrid.innerHTML = "";
  const lang = quizData[languageKey];
  const stats = loadStats();

  Object.keys(lang.difficulties).forEach((diffKey) => {
    const diff = lang.difficulties[diffKey];
    const diffStats =
      stats[languageKey] && stats[languageKey][diffKey]
        ? stats[languageKey][diffKey]
        : { attempts: 0, bestScore: 0, bestAccuracy: 0 };

    const totalQuestions = diff.questions.length;

    const card = document.createElement("div");
    card.className = "lang-card";
    card.dataset.difficulty = diffKey;

    const attemptsText =
      diffStats.attempts > 0
        ? `Attempts: ${diffStats.attempts}, Best: ${diffStats.bestScore}/${totalQuestions}`
        : "No attempts yet";

    card.innerHTML = `
      <div class="lang-name">${diff.label}</div>
      <div style="font-size:11px; color:#9ca3af; margin-bottom:4px;">
        ${diff.description}
      </div>
      <div class="lang-meta">
        <span>${totalQuestions} questions</span>
        <span class="chip">${attemptsText}</span>
      </div>
    `;

    card.addEventListener("click", () => {
      startQuiz(languageKey, diffKey);
    });

    difficultyGrid.appendChild(card);
  });
}
function startQuiz(languageKey, difficultyKey) {
  currentLanguageKey = languageKey;
  currentDifficultyKey = difficultyKey;
  currentQuestionIndex = 0;
  currentScore = 0;
  hasAnswered = false;

  const lang = quizData[languageKey];
  const diff = lang.difficulties[difficultyKey];

  quizLanguageName.textContent = lang.name;
  difficultyLabel.textContent = `Difficulty: ${diff.label}`;
  scoreDisplay.textContent = currentScore;
  hintText.textContent =
    "Read the question slowly. Eliminate wrong options first.";
  resetTimerDisplay();

  showScreen("quiz-screen");
  renderQuestion();
}

function renderQuestion() {
  stopTimer();
  const lang = quizData[currentLanguageKey];
  const diff = lang.difficulties[currentDifficultyKey];
  const questionObj = diff.questions[currentQuestionIndex];
  const total = diff.questions.length;

  questionText.textContent = questionObj.question;
  questionCounter.textContent = `Question ${
    currentQuestionIndex + 1
  } / ${total}`;
  progressBar.style.width = (currentQuestionIndex / total) * 100 + "%";

  optionsContainer.innerHTML = "";
  const labels = ["A", "B", "C", "D"];

  questionObj.options.forEach((opt, idx) => {
    const optionDiv = document.createElement("div");
    optionDiv.className = "option";
    optionDiv.dataset.index = idx;

    optionDiv.innerHTML = `
      <div class="option-label">${labels[idx]}</div>
      <div class="option-text">${opt}</div>
    `;

    optionDiv.addEventListener("click", () => handleOptionClick(idx));

    optionsContainer.appendChild(optionDiv);
  });

  hasAnswered = false;
  nextBtn.disabled = true;
  nextBtn.textContent =
    currentQuestionIndex === total - 1 ? "Finish Quiz ✓" : "Next Question →";

  
  startTimer();
}

function handleOptionClick(selectedIndex) {
  if (hasAnswered) return; 
  hasAnswered = true;
  stopTimer();

  const lang = quizData[currentLanguageKey];
  const diff = lang.difficulties[currentDifficultyKey];
  const questionObj = diff.questions[currentQuestionIndex];
  const correctIndex = questionObj.answerIndex;

  const optionDivs = optionsContainer.querySelectorAll(".option");
  optionDivs.forEach((optDiv) => {
    const idx = Number(optDiv.dataset.index);
    if (idx === selectedIndex) {
      optDiv.classList.add("selected");
    }
    if (idx === correctIndex) {
      optDiv.classList.add("correct");
    }
    if (idx === selectedIndex && idx !== correctIndex) {
      optDiv.classList.add("wrong");
    }
  });

  if (selectedIndex === correctIndex) {
    currentScore++;
    scoreDisplay.textContent = currentScore;
    hintText.textContent = "Nice! ✅ Correct answer.";
  } else {
    hintText.textContent = "Oops! ❌ Check this concept again later.";
  }

  nextBtn.disabled = false;
}

function goToNextQuestion() {
  const lang = quizData[currentLanguageKey];
  const diff = lang.difficulties[currentDifficultyKey];
  const total = diff.questions.length;

  if (currentQuestionIndex < total - 1) {
    currentQuestionIndex++;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  stopTimer();
  const lang = quizData[currentLanguageKey];
  const diff = lang.difficulties[currentDifficultyKey];
  const total = diff.questions.length;
  const score = currentScore;

  const { attempts, bestScore, bestAccuracy, accuracy } = updateStats(
    score,
    total
  );

  resultScore.textContent = `${score} / ${total}`;
  badgeAccuracy.textContent = `Accuracy: ${accuracy}%`;
  badgeLanguage.textContent = `Topic: ${lang.name} • ${diff.label}`;
  badgeAttempts.textContent = `Attempts: ${attempts}`;
  badgeBest.textContent = `Best: ${bestScore} / ${total} (${bestAccuracy}%)`;

  if (accuracy === 100) {
    resultTitle.textContent = "Perfect! 🔥";
    resultMessage.textContent =
      "Incredible! You nailed every question. Try a harder level or another topic.";
  } else if (accuracy >= 60) {
    resultTitle.textContent = "Great job! 🎉";
    resultMessage.textContent =
      "You have a good grip. Revise mistakes and retake for 100%.";
  } else {
    resultTitle.textContent = "Good try! 💪";
    resultMessage.textContent =
      "Focus on understanding each wrong answer and try this quiz again.";
  }

  progressBar.style.width = "100%";
  showScreen("result-screen");
}

function retrySameQuiz() {
  currentQuestionIndex = 0;
  currentScore = 0;
  scoreDisplay.textContent = currentScore;
  hasAnswered = false;
  resetTimerDisplay();
  showScreen("quiz-screen");
  renderQuestion();
}

function backToLanguages() {
  stopTimer();
  progressBar.style.width = "0%";
  currentLanguageKey = null;
  currentDifficultyKey = null;
  resetTimerDisplay();
  showScreen("language-screen");
}


nextBtn.addEventListener("click", goToNextQuestion);
quitBtn.addEventListener("click", backToLanguages);
playAgainBtn.addEventListener("click", retrySameQuiz);
changeLanguageBtn.addEventListener("click", backToLanguages);
backLanguageBtn.addEventListener("click", backToLanguages);


if (backHomeBtn) {
  backHomeBtn.addEventListener("click", () => {
    stopTimer();                 
    progressBar.style.width = "0%";
    currentLanguageKey = null;
    currentDifficultyKey = null;
    showScreen("home-screen");   
  });
}

startBtn.addEventListener("click", () => {
  showScreen("language-screen");
});
createLanguageCards();