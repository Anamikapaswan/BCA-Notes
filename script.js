console.log("BCA Smart Notes website started")
function openUnit(unitNumber) {

    const content = document.getElementById("unit-content");

    const heading = document.getElementById("unit-heading");

    const description = document.getElementById("unit-description");

    content.hidden = false;


    if (unitNumber === 1) {
    window.location.href = "unit1.html";
}
    else if (unitNumber === 2) {
        heading.textContent = "Unit 2 - Mathematical Logic";
        description.textContent = "Study Statements, Connectives, Normal Forms and Predicate Calculus.";
    }

    else if (unitNumber === 3) {
        heading.textContent = "Unit 3 - Basic Concept of Graph";
        description.textContent = "Study Graphs, Paths, Circuits and Graph Properties.";
    }

    else if (unitNumber === 4) {
        heading.textContent = "Unit 4 - Eulerian & Hamiltonian Graph";
        description.textContent = "Study Eulerian and Hamiltonian Graphs.";
    }

    else if (unitNumber === 5) {
        heading.textContent = "Unit 5 - Trees & Spanning Tree";
        description.textContent = "Study Trees, Kruskal's and Prim's Algorithm.";
    }

}

function showTopics(type) {

    const sets = document.getElementById("sets-content");
    const groups = document.getElementById("groups-content");

    if (!sets || !groups) {
        alert("Section nahi mila! HTML IDs check karo.");
        return;
    }

    sets.style.display = "none";
    groups.style.display = "none";

    if (type === "sets") {
        sets.style.display = "block";
    }

    if (type === "groups") {
        groups.style.display = "block";
    }
}
function searchQuestions() {

    let input = document.getElementById("searchInput").value.toLowerCase();

    let questions = document.querySelectorAll(".question-card");

    questions.forEach(function(question) {

        let text = question.innerText.toLowerCase();

        if (text.includes(input)) {
            question.style.display = "block";
        } else {
            question.style.display = "none";
        }

    });

}
function showAllQuestions() {

    let questions = document.querySelectorAll(".question-card");

    questions.forEach(function(question) {
        question.open = true;
    });

}

function hideAllQuestions() {

    let questions = document.querySelectorAll(".question-card");

    questions.forEach(function(question) {
        question.open = false;
    });

}
function showLogicTopics() {
    document.getElementById("logic-content").style.display = "block";
}
function openUnit(unitNumber) {
    window.location.href = "unit" + unitNumber + ".html";
}