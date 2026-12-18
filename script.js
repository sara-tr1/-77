// تصفية معرض الأعمال
const filters = document.querySelectorAll(".filter");
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(b => {
    b.classList.toggle("active", b === button);
    b.setAttribute("aria-pressed", b === button);
  });
  document.querySelectorAll(".project-gallery .work").forEach(work => {
    work.hidden = button.dataset.type !== "all" &&
      work.dataset.type !== button.dataset.type;
  });
}));
// اختبار تعليمي
const quiz = document.getElementById("quizForm");
if (quiz) quiz.addEventListener("submit", e => {
  e.preventDefault();
  let score = 0;
  if (document.getElementById("q1").value === "baghdad") score++;
  if (document.getElementById("q2").value === "2004") score++;
  document.getElementById("quizResult").textContent =
    "نتيجتك: " + score + " / 2 — " + (score === 2 ? "ممتاز!" : "حاول مرة أخرى.");
});
// نموذج محلي لا يرسل بيانات
const form = document.getElementById("contactForm");
if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("contactResult").textContent =
    "تم التحقق من النموذج بنجاح. لم ترسل البيانات.";
  form.reset();
});
