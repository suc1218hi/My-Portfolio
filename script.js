const $ = (selector) => document.querySelector(selector);

const themeButton = $("#themeToggle");
const themeStorageKey = "salbina-portfolio-theme";

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeButton.setAttribute("aria-pressed", String(isDark));
  themeButton.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
}

try {
  setTheme(localStorage.getItem(themeStorageKey));
} catch {
  setTheme("light");
}

themeButton.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  try {
    localStorage.setItem(themeStorageKey, nextTheme);
  } catch {
    // The current page can still switch themes if storage is unavailable.
  }
});

$("#eduGrid").innerHTML = EDUCATION.map(entry => `
  <li class="education-row">
    <div class="education-badge" aria-hidden="true">
      <span class="education-logo-fallback">${entry.logo}</span>
      ${entry.logoImage ? `<img class="education-logo" data-src="${entry.logoImage}" alt="">` : ""}
    </div>
    <div class="education-info">
      <p class="row-label">${entry.tag} <span>· ${entry.meta}</span></p>
      <h3>${entry.title}</h3>
      <p class="education-description">${entry.text}</p>
      <details class="education-details">
        <summary>More details</summary>
        <p>${entry.back}</p>
        ${entry.image ? `<img class="education-image" src="${entry.image}" alt="">` : ""}
      </details>
    </div>
    ${entry.link && entry.link !== "#" ? `<a class="education-visit" href="${entry.link}" target="_blank" rel="noopener noreferrer">${entry.linkText} ↗</a>` : ""}
  </li>
`).join("");

document.querySelectorAll(".education-logo").forEach(image => {
  image.addEventListener("load", () => image.classList.add("is-loaded"), { once: true });
  image.src = image.dataset.src;
});

$("#snapGrid").innerHTML = SNAPSHOT.map(entry => `
  <div class="snapshot-row">
    <dt>${entry.label}</dt>
    <dd><strong>${entry.value}</strong><span>${entry.text}</span></dd>
  </div>
`).join("");

$("#learnGrid").innerHTML = LEARNING.map((area, index) => `
  <article class="study">
    <div>
      <p class="row-label"><span aria-hidden="true">${area.icon}</span> ${area.n} / ${area.kick}</p>
      <h3>${area.title}</h3>
      <p>${area.text}</p>
    </div>
    <button type="button" class="subject-open" data-area="${index}" aria-label="Explore subjects in ${area.title}">Explore subjects ↗</button>
  </article>
`).join("");

const subjectDialog = $("#subjectDialog");
document.querySelectorAll(".subject-open").forEach(button => {
  button.addEventListener("click", () => {
    const area = LEARNING[Number(button.dataset.area)];
    $("#subjectLabel").textContent = `${area.n} / ${area.kick}`;
    $("#subjectTitle").textContent = area.title;
    $("#subjectSummary").textContent = area.text;
    $("#subjectTopics").innerHTML = area.chips.map(topic => `<li>${topic}</li>`).join("");
    const courseCards = area.codes.map(([code, title]) => {
      const card = document.createElement("li");
      if (code) {
        const label = document.createElement("span");
        label.className = "course-code";
        label.textContent = code;
        card.append(label);
      }
      const name = document.createElement("strong");
      name.textContent = title;
      card.append(name);
      return card;
    });
    $("#subjectCourses").replaceChildren(...courseCards);
    subjectDialog.scrollTop = 0;
    subjectDialog.showModal();
  });
});

const renderSemester = (term, index) => {
  const totalCredits = term.list.reduce((total, [, , credit]) => total + credit, 0);
  return `
    <details class="term">
      <summary>
        <span class="term-number">${String(index + 1).padStart(2, "0")}</span>
        <span class="term-name"><strong>${term.sem}</strong><small>${term.level}</small></span>
        <span class="term-total">${term.list.length} courses · ${totalCredits} credits</span>
      </summary>
      <table aria-label="${term.sem} courses">
        <thead><tr><th scope="col">Code</th><th scope="col">Course title</th><th scope="col">Credits</th></tr></thead>
        <tbody>${term.list.map(([code, title, credit]) => `<tr><td>${code}</td><td>${title}</td><td>${credit}</td></tr>`).join("")}</tbody>
      </table>
    </details>`;
};

const priorTerms = COURSEWORK.slice(0, 5);
const priorCourseCount = priorTerms.reduce((total, term) => total + term.list.length, 0);
$("#courseList").innerHTML = `
  <div class="semester-group">
    <h3>Before the sixth semester</h3>
    <p class="course-count">${priorCourseCount} curriculum courses across the first five semesters</p>
    ${priorTerms.map(renderSemester).join("")}
  </div>
  <div class="semester-group">
    <h3>Sixth semester and beyond</h3>
    <p class="course-count">Curriculum listings for semesters six to eight</p>
    ${COURSEWORK.slice(5).map((term, index) => renderSemester(term, index + 5)).join("")}
  </div>`;

const overlay = $("#overlay"), acard = $("#acard"), flip = $("#flip");
const openCard = () => { overlay.inert = false; overlay.classList.add("open"); $("#closeCard").focus(); document.body.style.overflow = "hidden"; };
const closeCard = () => { overlay.classList.remove("open"); overlay.inert = true; document.body.style.overflow = ""; flip.classList.remove("flipped"); $("#openCard").focus(); };
$("#openCard").onclick = openCard;
$("#closeCard").onclick = closeCard;
$("#flipBtn").onclick = () => flip.classList.toggle("flipped");
acard.ondblclick = () => flip.classList.toggle("flipped");
$("#stage").addEventListener("pointermove", e => {
  const r = acard.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  acard.style.setProperty("--ry", (x * 18).toFixed(1) + "deg");
  acard.style.setProperty("--rx", (-y * 18).toFixed(1) + "deg");
});
$("#stage").addEventListener("pointerleave", () => { acard.style.setProperty("--rx", "0deg"); acard.style.setProperty("--ry", "0deg"); });
document.addEventListener("keydown", e => { if (e.key === "Escape") { if (!overlay.inert) closeCard(); } });

