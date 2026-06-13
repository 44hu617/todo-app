let input = document.querySelector("input");
let addbtn = document.getElementById("task-add");
let todolist = document.getElementById("todo-list");

addbtn.addEventListener("click", function () {

    let task = input.value.trim();

    if (task === "") {
        alert("Enter Your Task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span>${task}</span>
        <div>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    todolist.appendChild(li);

    input.value = "";

    let deletebtn = li.querySelector(".delete-btn");

    deletebtn.addEventListener("click", function () {
        li.remove();
    });

    let editbtn = li.querySelector(".edit-btn");

    editbtn.addEventListener("click", function () {

        let newtask = prompt(
            "Enter Your New Task",
            li.querySelector("span").innerText
        );

        if (newtask !== null && newtask.trim() !== "") {
            li.querySelector("span").innerText = newtask;
        }
    });

});
