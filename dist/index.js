const add = document.getElementById("add");
const task = document.getElementById("task");
const list = document.getElementById("list");
list.addEventListener("click", (e) => {
    var _a;
    const target = e.target;
    if (target.classList.contains("check")) {
        target.classList.toggle("checked");
    }
    if (target.classList.contains("delete")) {
        (_a = target.closest(".todo-item")) === null || _a === void 0 ? void 0 : _a.remove();
        let data = list.innerHTML;
        localStorage.setItem('todo-data', `${data}`);
    }
    const taskText = document.getElementById('task-text');
    if (target.classList.contains("checked"))
        taskText.style.textDecoration = "line-through";
    else if (!target.classList.contains("checked"))
        taskText.style.textDecoration = "none";
});
list.innerHTML = localStorage.getItem("todo-data");
add.addEventListener("click", () => {
    const value = task.value.trim();
    if (value === "") {
        window.alert("Empty Task!");
        return;
    }
    const item = document.createElement("div");
    item.className = "todo-item";
    item.innerHTML = `
    <div class="task-wrapper">
        <span class="material-symbols-outlined check" id="check">check</span>
        <span class="task-text" id="task-text"></span> 
    </div>
    <button class="delete">X</button>`;
    item.querySelector(".task-text").textContent = value;
    list.appendChild(item);
    task.value = "";
    let data = list.innerHTML;
    localStorage.setItem('todo-data', `${data}`);
});
export {};
