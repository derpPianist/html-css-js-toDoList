let listOfTasks = [];

const storageKey = "listOfTasks"; // since local storage works in a key-value so declare key here

const listItemContainer = document.getElementById("list-item-container"); // container where our todos will be rendered
const addTodoInputs = document.getElementById("task-inputs"); // input for our todos
const addTodoButton = document.getElementById("task-input-button"); //button to add todos
const saveTodos = document.getElementById("save-button") // save to local storage

addTodoButton.addEventListener("click", () => addTodos())
saveTodos.addEventListener("click", ()=> storeItemsInBrowser())


//render items from list or newly added ones
function renderItems() {
  listItemContainer.innerHTML = null; //used so that the older elements are not re rendered if item is deleted

  for (let i = 0; i < listOfTasks.length; i++) {

    {
        /*
        The list container to be rendered
        
        <div> 
            <div id="list-item" class="list-item">
                <div>
                    <input type="checkbox" />
                    <span class="task-name">Task 1</span> // we will add a <strike></strike> if a list item is checked 
                </div>
                <button class="delete-button">Delete</button>
            </div>
        <div>  
        */
    }

    let listItem = document.createElement("div");
    let taskAndCheckBoxContainer = document.createElement("div");
    let spanText = document.createElement("span");
    let checkToDo = document.createElement("input");
    let deleteButton = document.createElement("button");

    listItem.setAttribute("class", "list-item");
    spanText.setAttribute("class", "task-name");
    checkToDo.setAttribute("type", "checkbox");
    deleteButton.setAttribute("class", "delete-button");

    spanText.textContent = listOfTasks[i];
    deleteButton.textContent = "DELETE";

    deleteButton.onclick = () => deleteItems(i);
    checkToDo.onclick = () => {
        const strikethrough = document.createElement("strike") //add a strike tag for strikethrough on check
        spanText.innerHTML = null
        spanText.appendChild(strikethrough)
        strikethrough.textContent = listOfTasks[i]
    }

    taskAndCheckBoxContainer.appendChild(checkToDo);
    taskAndCheckBoxContainer.appendChild(spanText);

    listItem.appendChild(taskAndCheckBoxContainer);
    listItem.appendChild(deleteButton);

    listItemContainer.appendChild(listItem);
  }
}

function addTodos(){
    if(addTodoInputs.value){
        listOfTasks.push(addTodoInputs.value)
        renderItems()
        addTodoInputs.value = ''
    }else{
        window.alert("Please add a value")
    }
}


function deleteItems(idx) {
  listOfTasks.splice(idx, 1);
  renderItems();
}

function storeItemsInBrowser(){
    const stringListOfTasks = JSON.stringify(listOfTasks)
    localStorage.setItem(storageKey, stringListOfTasks) //need to do this or it wont get stored
    window.alert("Todos successfully saved")
}


function loadStoredItems(){
    const stringListOfTasksistOfTasks = localStorage.getItem(storageKey) //fetch items from local storage 
    if(stringListOfTasksistOfTasks){
        listOfTasks = JSON.parse(stringListOfTasksistOfTasks) 
    }
    renderItems()
}

document.addEventListener("DOMContentLoaded") // to load stored todo lists