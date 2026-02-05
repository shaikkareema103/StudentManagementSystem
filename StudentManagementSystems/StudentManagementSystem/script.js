let students = JSON.parse(localStorage.getItem("students")) || [];

displayStudents();
updateCount();

function addStudent() {
    let id = document.getElementById("id").value;
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;

    if (!id || !name || !age || !course) {
        alert("Please fill all fields");
        return;
    }

    if (students.some(s => s.id == id)) {
        alert("Student ID already exists");
        return;
    }

    students.push({ id, name, age, course });
    save();
    clearInputs();
}

function displayStudents(filtered = students) {
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    filtered.forEach((s, index) => {
        table.innerHTML += `
            <tr>
                <td>${s.id}</td>
                <td>${s.name}</td>
                <td>${s.age}</td>
                <td>${s.course}</td>
                <td>
                    <button onclick="editStudent(${index})">Edit</button>
                    <button class="danger" onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deleteStudent(index) {
    if (confirm("Are you sure?")) {
        students.splice(index, 1);
        save();
    }
}

function editStudent(index) {
    let s = students[index];
    document.getElementById("id").value = s.id;
    document.getElementById("name").value = s.name;
    document.getElementById("age").value = s.age;
    document.getElementById("course").value = s.course;

    deleteStudent(index);
}

function liveSearch(value) {
    let filtered = students.filter(s =>
        s.name.toLowerCase().includes(value.toLowerCase())
    );
    displayStudents(filtered);
}

function updateCount() {
    document.getElementById("count").innerText = students.length;
}

function save() {
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
    updateCount();
}

function clearInputs() {
    ["id","name","age","course"].forEach(id =>
        document.getElementById(id).value = ""
    );
}
