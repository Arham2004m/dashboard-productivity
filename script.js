function openFeatures() {
  let allElems = document.querySelectorAll(".elem");
  let fullElemsPage = document.querySelectorAll(".fullElems");
  let fullElemsPageBackBtn = document.querySelectorAll(".back");

  allElems.forEach((elem) => {
    //For each .elem element,it: Adds a click event listener.
    elem.addEventListener("click", () => {
      //code adds 5 click listeners — one to each element
      fullElemsPage[elem.id].style.display = "block";
    });
  });

  fullElemsPageBackBtn.forEach((back) => {
    //For each .back element,it: Adds a click event listener.
    back.addEventListener("click", () => {
      //code adds 5 click listeners — one to each element
      fullElemsPage[back.id].style.display = "none";
    });
  });
}

openFeatures();

function todoList() {
  var currentTask = [];
  if (localStorage.getItem("currentTask")) {
    currentTask = JSON.parse(localStorage.getItem("currentTask"));
  } else {
    console.log("Task list is empty");
  }

  function renderTask() {
    let allTask = document.querySelector(".allTask");
    let sum = "";

    currentTask.forEach((elem, idx) => {
      sum += `<div class="task">
                    <h5>${elem.task}
                        <span class=${elem.imp}>Imp</span>
                    </h5>
                    <button id=${idx}>Mark as Completed</button>
                </div>`;
    });

    allTask.innerHTML = sum;
    localStorage.setItem("currentTask", JSON.stringify(currentTask));
    //deleting tasks
    document.querySelectorAll(".task button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentTask.splice(btn.id, 1);
        renderTask();
      });
    });
  }

  renderTask();

  let form = document.querySelector(".addTask form");
  let taskInput = document.querySelector(".addTask form #task-input");
  let taskDetailsInput = document.querySelector(".addTask form textarea");
  let taskDetailsCheckbox = document.querySelector(".addTask form #check");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    currentTask.push({
      task: taskInput.value,
      details: taskDetailsInput.value,
      imp: taskDetailsCheckbox.checked,
    });
    renderTask();
    taskInput.value = "";
    taskDetailsInput.value = "";
    taskDetailsCheckbox.checked = false;
  });
}

todoList();

function dailyPlanner() {
  var dayPlanner = document.querySelector(".day-planner");

  var dayPlanData = JSON.parse(localStorage.getItem("dayPlanData")) || {}; //this || is OR condition

  //Iterable shallow copy of array creation method used for iteration & _ used in place of elem as positional argument
  var hours = Array.from(
    { length: 18 },
    (_, idx) => `${6 + idx}:00 - ${7 + idx}:00`,
  );

  var wholeDaySum = "";
  hours.forEach(function (elem, idx) {
    savedData = dayPlanData[idx] || "";

    wholeDaySum =
      wholeDaySum +
      `<div class="day-planner-time">
                    <p>${elem}</p>
                    <input id="${idx}" type="text" placeholder="..." value=${savedData}>
                </div>`;
  });

  dayPlanner.innerHTML = wholeDaySum;

  var dayPlannerInput = document.querySelectorAll(".day-planner input");
  dayPlannerInput.forEach(function (elem) {
    elem.addEventListener("input", function () {
      console.log("hello");
      dayPlanData[elem.id] = elem.value;
      localStorage.setItem("dayPlanData", JSON.stringify(dayPlanData));
    });
  });
}

dailyPlanner();

function motivationalQuote() {
  var motivationQuoteContent = document.querySelector(".motivation-2 h1");
  var motivationAuthor = document.querySelector(".motivation-3 h2");

  async function fetchQuote() {
    let response = await fetch(
      "https://random-quotes-freeapi.vercel.app/api/random",
    );
    let data = await response.json();

    motivationQuoteContent.innerHTML = data.quote;
    motivationAuthor.innerHTML = `- ${data.author}`;
  }

  fetchQuote();
}

motivationalQuote();

function pomodoroTimer() {
  var timer = document.querySelector(".pomo-timer h1");
  var startBtn = document.querySelector(".pomo-timer .start-timer");
  var pauseBtn = document.querySelector(".pomo-timer .pause-timer");
  var resetBtn = document.querySelector(".pomo-timer .reset-timer");
  var session = document.querySelector(".pomodoro-fullpage .session");
  var isWorkSession = true;
  let totalSeconds = 25 * 60;
  let timerInterval = null;

  function upDateTimer() {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;

    timer.innerHTML = `${String(minutes).padStart("2", "0")}:${String(seconds).padStart("2", "0")}`;
  }

  function startTimer() {
    clearInterval(timerInterval);
    if (isWorkSession) {
      timerInterval = setInterval(function () {
        if (totalSeconds > 0) {
          totalSeconds--;
          upDateTimer();
        } else {
          isWorkSession = false;
          clearInterval(timerInterval);
          timer.innerHTML = "05:00";
          session.innerHTML = "Take a Break";
          session.style.backgroundColor = "var(--blue)";
          totalSeconds = 5 * 60;
        }
      }, 1000);
    } else {
      timerInterval = setInterval(function () {
        if (totalSeconds > 0) {
          totalSeconds--;
          upDateTimer();
        } else {
          isWorkSession = false;
          clearInterval(timerInterval);
          timer.innerHTML = "25:00";
          session.innerHTML = "Work Session";
          session.style.backgroundColor = "var(--green)";
          totalSeconds = 25 * 60;
        }
      }, 1000);
    }
  }

  function pauseTimer() {
    clearInterval(timerInterval);
  }

  function resetTimer() {
    totalSeconds = 25 * 60;
    clearInterval(timerInterval);
    upDateTimer();
  }

  startBtn.addEventListener("click", startTimer);
  pauseBtn.addEventListener("click", pauseTimer);
  resetBtn.addEventListener("click", resetTimer);
}

pomodoroTimer();

function dailyGoals() {
  const form = document.querySelector(".add-goal");
  const input = document.querySelector(".add-goal input");
  const allGoals = document.querySelector(".all-goals");

  let goals = JSON.parse(localStorage.getItem("dailyGoals")) || [];

  function renderGoals() {
    let sum = "";
    goals.forEach((goal, idx) => {
      sum += `<div class="goal">
                    <h3>${goal}</h3>
                    <button data-id="${idx}">Done</button>
                </div>`;
    });
    allGoals.innerHTML = sum;
    localStorage.setItem("dailyGoals", JSON.stringify(goals));

    document.querySelectorAll(".goal button").forEach((btn) => {
      btn.addEventListener("click", () => {
        goals.splice(btn.dataset.id, 1);
        renderGoals();
      });
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    goals.push(input.value);
    input.value = "";
    renderGoals();
  });

  renderGoals();
}

dailyGoals();

function weatherFunctionality() {
  var apiKey = "927d5f52e083406fac881048252412";
  var city = "Moradabad";

  var header1Time = document.querySelector(".header-1 h1");
  var header1Date = document.querySelector(".header-1 h2");
  var header2Temp = document.querySelector(".header-2 h2");
  var header2Condition = document.querySelector(".header-2 h4");
  var precipitation = document.querySelector(".header-2 .precipitation");
  var humidity = document.querySelector(".header-2 .humidity");
  var wind = document.querySelector(".header-2 .wind");

  var data = null;

  async function weatherAPICall() {
    let response = await fetch(
      `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`,
    );
    let data = await response.json();
    header2Temp.innerHTML = `${data.current.temp_c}°C`;
    header2Condition.innerHTML = `${data.current.condition.text}`;
    precipitation.innerHTML = `Heat Index : ${data.current.heatindex_c}%`;
    wind.innerHTML = `Wind: ${data.current.wind_kph} km/h`;
    humidity.innerHTML = `Humidity: ${data.current.humidity}%`;
  }

  weatherAPICall();

  function timeDate() {
    const totalDaysOfWeek = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    var date = new Date();
    var dayOfWeek = totalDaysOfWeek[date.getDay()];
    var hours = date.getHours();
    var minutes = date.getMinutes();
    var seconds = date.getSeconds();
    var tarik = date.getDate();
    var month = monthNames[date.getMonth()];
    var year = date.getFullYear();
    header1Date.innerHTML = `${tarik} ${month}, ${year}`;
    if (hours > 12) {
      header1Time.innerHTML = `${dayOfWeek}, ${String(hours - 12).padStart("2", "0")}:${String(minutes).padStart("2", "0")}:${String(seconds).padStart("2", "0")} PM`;
    } else {
      header1Time.innerHTML = `${dayOfWeek}, ${String(hours).padStart("2", "0")}:${String(minutes).padStart("2", "0")}:${String(seconds).padStart("2", "0")} AM`;
    }
  }

  setInterval(() => {
    timeDate();
  }, 1000);
}

weatherFunctionality();

function changeTheme() {
  var theme = document.querySelector(".theme");
  var rootElement = document.documentElement;

  var flag = 0;
  theme.addEventListener("click", function () {
    if (flag == 0) {
      rootElement.style.setProperty("--pri", "#F8F4E1");
      rootElement.style.setProperty("--sec", "#222831");
      rootElement.style.setProperty("--ter1", "#948979");
      rootElement.style.setProperty("--ter2", "#393E46");
      flag = 1;
    } else if (flag == 1) {
      rootElement.style.setProperty("--pri", "#F1EFEC");
      rootElement.style.setProperty("--sec", "#030303");
      rootElement.style.setProperty("--ter1", "#D4C9BE");
      rootElement.style.setProperty("--ter2", "#123458");
      flag = 2;
    } else if (flag == 2) {
      rootElement.style.setProperty("--pri", "#F8F4E1");
      rootElement.style.setProperty("--sec", "#381c0a");
      rootElement.style.setProperty("--ter1", "#FEBA17");
      rootElement.style.setProperty("--ter2", "#74512D");
      flag = 0;
    }
  });
}

changeTheme();
