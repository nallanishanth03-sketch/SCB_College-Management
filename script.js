const STORAGE_KEY = 'collegeStudents';
const fields = 'Student Name', 'Roll Number', 'Course', 'Year';
const sampleRecords = [['Aarav Kumar', 'CSE001', 'Computer Science', '2'], ['Meera Reddy', 'ECE014', 'Electronics', '1']];
let records = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") || sampleRecords;
const tbody = document.getElementById("records");
const form = document.getElementById("recordForm");
const search = document.getElementById("search");
function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(records)); }
function render() {
  const q = search.value.toLowerCase();
  tbody.innerHTML = "";
  records.forEach((record, index) => {
    if (!record.some(value => String(value).toLowerCase().includes(q))) return;
    const tr = document.createElement("tr");
    record.forEach(value => { const td = document.createElement("td"); td.textContent = value; tr.appendChild(td); });
    const action = document.createElement("td");
    const remove = document.createElement("button"); remove.textContent = "Delete"; remove.className = "delete";
    remove.addEventListener("click", () => { records.splice(index, 1); save(); render(); });
    action.appendChild(remove); tr.appendChild(action); tbody.appendChild(tr);
  });
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const values = fields.map((_, i) => document.getElementById(`field${i}`).value.trim());
  if (values.some(value => !value)) return;
  records.unshift(values); save(); form.reset(); render();
});
search.addEventListener("input", render);
render();
