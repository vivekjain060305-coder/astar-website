const questions = document.querySelectorAll(".faq-question");

questions.forEach((question) => {
  question.addEventListener("click", () => {
    const answer = question.nextElementSibling;

    document.querySelectorAll(".faq-answer").forEach((item) => {
      if (item !== answer) {
        item.style.display = "none";
      }
    });

    if (answer.style.display === "block") {
      answer.style.display = "none";
    } else {
      answer.style.display = "block";
    }
  });
});