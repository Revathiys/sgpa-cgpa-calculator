const $ = id => document.getElementById(id);

function addInputs(countId, boxId, label, ...ids) {
  const n = +$(countId).value, box = $(boxId);
  box.innerHTML = "";
  if (!n || n <= 0) return alert("Enter a valid number!");
  for (let i = 1; i <= n; i++) {
    if (ids.length === 2)
      box.innerHTML += `<input type="number" step="0.01" placeholder="Credits ${label} ${i}" id="${ids[0] + i}">
                        <input type="number" step="0.01" placeholder="Grade ${label} ${i}" id="${ids[1] + i}">`;
    else
      box.innerHTML += `<input type="number" step="0.01" placeholder="SGPA of ${label} ${i}" id="${ids[0] + i}">`;
  }
}

function grade(v) {
  return v >= 9 ? "O (Outstanding)" :
         v >= 8 ? "A+ (Excellent)" :
         v >= 7 ? "A (Very Good)" :
         v >= 6 ? "B+ (Good)" :
         v >= 5 ? "B (Average)" :
         "C (Pass)";
}

function calcSGPA() {
  const n = +$("subs").value;
  let pts = 0, cr = 0;
  for (let i = 1; i <= n; i++) {
    const c = +$("c" + i).value, g = +$("g" + i).value;
    if (!c || !g) return alert("Fill all credits and grades!");
    pts += c * g; cr += c;
  }
  const sgpa = (pts / cr).toFixed(2);
  $("sgpaRes").innerText = `SGPA = ${sgpa} (${grade(sgpa)})`;
  $("sgpaRes").classList.add("show");
}

function calcCGPA() {
  const n = +$("sems").value;
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    const s = +$("s" + i).value;
    if (!s) return alert("Enter SGPA for all!");
    sum += s;
  }
  const cgpa = (sum / n).toFixed(2), g = grade(cgpa), p = (cgpa * 9.5).toFixed(2);
  $("cgpaRes").innerText = `CGPA = ${cgpa} (${g})`;
  $("cgpaRes").classList.add("show");
  $("percentArea").value = `Your Percentage = ${p}% (CGPA × 9.5)\nGrade: ${g}`;
}

function resetAll() {
  ["subs","sems","subjectInputs","semInputs","sgpaRes","cgpaRes","percentArea"].forEach(id => {
    const el = $(id);
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") el.value = "";
    else el.innerHTML = id.includes("Inputs") ? "" : "Your " + id.replace("Res", "").toUpperCase() + " will appear here";
  });
  document.querySelectorAll(".result").forEach(e => e.classList.remove("show"));
}
