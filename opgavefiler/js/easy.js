let myAnsverInput = document.getElementById("answerOne");
let myAnsverButton = document.getElementById("answerButtonOne");

let myAnsverFeedbackElement = document.getElementById("answerFeedback");

// opgave 1 og 2

myAnsverButton.addEventListener("click", (event) => {
  event.preventDefault();
  console.warn("opgave 1 og 2");
  let userAnswer = document.getElementById("InputOne").value;
  /* din kode her.*/
  switch (userAnswer) {
    case "1":
      //code block
      console.log("case 1");
      break;
    case "2":
      //code block
      console.log("case 2");
      break;
    case "3":
      //code block
      console.log("case 3");
      break;
    case "4":
      //code block
      console.log("case 4");
    case "5":
      //code block
      console.log("case 5");
      break;
    default:
      console.log("Du har valgt et tal:  + userAnswer + som ikke er mellem 1 og 5");
      view("Du har valgt et tal:  + userAnswer + som ikke er mellem 1 og 5");
    //code block
  }
  // view funktion
  function view(text) {
    const feedbackElement = document.getElementById("myAnsverFeedbackElement");
    if (feedbackElement) {
      feedbackElement.innerText = text;
    }
  }
});

/* skriv evt en view funktion der viser om svaret er korrekt i myAnsverFeedbackElement, brug evt. innerHTML*/

// opgave 3 og 4
myAnsverInput = document.getElementById("answerTwo");
myAnsverButton = document.getElementById("answerButtonTwo");

myAnsverFeedbackElement = document.getElementById("answerFeedbackTwo");

myAnsverButton.addEventListener("click", (event) => {
  event.preventDefault();
  console.warn("opgave 3 og 4");
  /* din kode her.*/
});

/* din view function her */

// opgave 5
myAnsverInput = document.getElementById("InputFive");
myAnsverButton = document.getElementById("answerButtonFive");

myAnsverFeedbackElement = document.getElementById("answerFeedbackFive");

myAnsverButton.addEventListener("click", (event) => {
  event.preventDefault();

  console.warn("opgave 5");

  workDays(myAnsverInput.value);
});

/* din kode her.*/

/* din view function her */
