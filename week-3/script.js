let students = [
    { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 }
    { id:3, name: "Goat Gokul", subject:"Full Stack Technologies", mark: 200}
  ];
  
  function getGrade(mark) {
    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";
    return "Needs practice";
  }
  
  function refresh() {
    let q = document.getElementById("search").value.trim().toLowerCase();
  
    let list = students.filter(s =>
      s.name.toLowerCase().includes(q) || s.subject.toLowerCase().includes(q)
    );
  
    let tbody = document.getElementById("tbody");
    tbody.innerHTML = "";
  
    list.forEach(s => {
      tbody.innerHTML += `<tr>
        <td>${s.id}</td>
        <td>${s.name}</td>
        <td>${s.subject}</td>
        <td>${s.mark}</td>
        <td>${getGrade(s.mark)}</td>
        <td><button onclick="deleteStudent(${s.id})">Delete</button></td>
      </tr>`;
    });
  
    document.getElementById("count").innerText = list.length;
  
    let sum = list.reduce((total, s) => total + s.mark, 0);
    document.getElementById("avg").innerText = list.length ? (sum / list.length).toFixed(1) : 0;
  
    let marks = list.map(s => s.mark);
    document.getElementById("high").innerText = marks.length ? Math.max(...marks) : 0;
  }
  
  function addStudent() {
    let name = document.getElementById("name").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let mark = Number(document.getElementById("mark").value);
  
    if (!name || !subject || isNaN(mark) || mark < 0 || mark > 100) {
      document.getElementById("msg").innerText = "Enter valid name, subject and mark (0-100)";
      return;
    }
  
    let id = students.length ? students[students.length - 1].id + 1 : 1;
    students.push({ id, name, subject, mark });
  
    document.getElementById("name").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("mark").value = "";
    document.getElementById("msg").innerText = "";
    refresh();
  }
  
  function deleteStudent(id) {
    students = students.filter(s => s.id !== id);
    refresh();
  }
  
  function exportJSON() {
    let jsonText = JSON.stringify(students, null, 2);
    let blob = new Blob([jsonText], { type: "application/json" });
    let a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "students.json";
    a.click();
  }
  
  async function importJSON() {
    let file = document.getElementById("fileInput").files[0];
    if (!file) return;
  
    try {
      let text = await file.text();
      let records = JSON.parse(text);
  
      if (!Array.isArray(records) || !records.every(r => r.name && r.subject && typeof r.mark === "number")) {
        document.getElementById("msg").innerText = "Invalid JSON file!";
        return;
      }
  
      students = records;
      document.getElementById("msg").innerText = "";
      refresh();
    } catch (e) {
      document.getElementById("msg").innerText = "Error reading JSON file!";
    }
  }
  
  function resetData() {
    students = [
      { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
      { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
        { id:3, name: "Goat Gokul", subject:"Full Stack Technologies", mark: 200}
    ];
    document.getElementById("search").value = "";
    document.getElementById("msg").innerText = "";
    refresh();
  }
  
  refresh();
  
