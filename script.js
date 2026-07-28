const url = "http://localhost:3000/students";

function addStudent() {

    const student = {
        name: document.getElementById("name").value,
        department: document.getElementById("department").value,
        roll_no: document.getElementById("roll").value,
        year: document.getElementById("year").value,
        email: document.getElementById("email").value,
        dob: document.getElementById("dob").value
    };

    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    })
    .then(res => res.text())
    .then(data => {
        alert(data);

        document.getElementById("name").value = "";
        document.getElementById("department").value = "";
        document.getElementById("roll").value = "";
        document.getElementById("year").value = "";
        document.getElementById("email").value = "";
        document.getElementById("dob").value = "";

        loadStudents();
    });
}

function loadStudents() {

    fetch(url)
    .then(res => res.json())
    .then(data => displayStudents(data));
}

function displayStudents(data) {

    let rows = "";

    data.forEach(student => {

        rows += `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.department}</td>
            <td>${student.roll_no}</td>
            <td>${student.year}</td>
            <td>${student.email}</td>
            <td>${student.dob ? student.dob.substring(0,10) : ""}</td>
            <td>
                <button onclick="deleteStudent(${student.id})">Delete</button>
            </td>
        </tr>
        `;
    });

    document.getElementById("students").innerHTML = rows;
}

function searchStudents() {

    const search = document.getElementById("search").value.toLowerCase();

    fetch(url)
    .then(res => res.json())
    .then(data => {

        const filtered = data.filter(student =>

            student.name.toLowerCase().includes(search) ||
            student.department.toLowerCase().includes(search) ||
            student.roll_no.toLowerCase().includes(search) ||
            student.email.toLowerCase().includes(search)

        );

        displayStudents(filtered);

    });
}

function deleteStudent(id) {

    if (confirm("Delete this student?")) {

        fetch(url + "/" + id, {
            method: "DELETE"
        })
        .then(res => res.text())
        .then(data => {
            alert(data);
            loadStudents();
        });
    }
}

loadStudents();