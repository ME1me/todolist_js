//Maincontainer
const app = document.createElement("div");//this will create a div elementin memory(not visible)
app.style.maxWidth = "400px"; //limits the width of the div element to 400px
app.style.margin = "200px auto"; //sets the margin of the div element to 50px on the top and bottom, and auto on the left and right
app.style.fontFamily = "Arial"; //sets the font family of the div element to Arial
app.style.padding = "20px";
app.style.backgroundColor = "lightblue";
app.style.borderRadius = "10px";
app.style.boxShadow = "0px 0px 10px rgba(0, 0, 0, 0.3)";


//heading
const heading = document.createElement("h2");//this will create a h2 element
heading.innerText = "Todo List";//this will set the text of the h2 element

app.appendChild(heading);//this will add the h2 element to the div element

//input
const input = document.createElement("input");//this will create an input element
input.type = "text"; //this will set the type of the input element to text
input.placeholder = "Enter a task"; //this will set the placeholder text of the input element
input.style.width = "70%"; //this will set the width of the input element to 100%
input.style.padding = "10px"; //this will set the padding of the input element to 10px
input.style.marginRight = "10px"; //this will set the margin-bottom of the input element to 10px
app.appendChild(input);//this will add the input element to the div element


//buttonadd
const button = document.createElement("button");//this will create a button element
button.innerText = "Add Task"; //this will set the text of the button element
button.style.padding = "10px 20px"; //this will set the padding of the button element to 10px 20px
button.style.backgroundColor = "purple"; //this will set the background color of the button element to lightgreen
button.style.marginTop = "10px";
button.style.border = "none"; //this will remove the border of the button element
button.style.borderRadius = "5px"; //this will set the border radius of the button element to 5px
button.style.cursor = "pointer"; //this will set the cursor of the button element to pointer
button.onclick = addTask;//this will call the addTask function when the button is clicked
app.appendChild(button);//this will add the button element to the div element




//task list
const taskList = document.createElement("ul");//this will create a ul element
taskList.style.listStyle = "none"; //this will remove the default list style of the ul element
taskList.style.padding = "0"; //this will remove the padding of the ul element
taskList.style.margin = "0"; //this will remove the margin of the ul element
taskList.style.marginTop = "10px";

app.appendChild(taskList);//this will add the ul element to the div element

//task function
function addTask() {
    const task = input.value;//this will get the value of the input element
    if (task.trim() !== "") { //this will check if the task is not empty
        const li = document.createElement("li");//this will create a li element
        li.innerText = task;//this will set the text of the li element to the task
        taskList.appendChild(li);//this will add the li element to the ul element
        input.value = "";//this will clear the value of the input element
        li.style.display = "flex"; //this will set the display property of the li element to flex
        li.style.justifyContent = "space-between"; //this will set the justify-content property of the li element to space-between
        li.style.padding = "10px"; //this will set the padding of the li element to 10px
        li.style.backgroundColor = "lightgray"; //this will set the background color of the li element to lightgray
        li.style.borderRadius = "5px"; //this will set the border radius of the li element to 5px
        li.style.marginBottom = "10px"; //this will set the margin-bottom of the li element to 10px
        li.style.cursor = "pointer"; //this will set the cursor of the li element to pointer

        const deleteButton = document.createElement("button"); //this will create a button element
        deleteButton.innerText = "Delete"; //this will set the text of the button element to Delete
        deleteButton.style.padding = "5px 10px"; //this will set the padding of the button element to 5px 10px
        deleteButton.style.backgroundColor = "red"; //this will set the background color of the button element to red
        deleteButton.style.border = "none"; //this will remove the border of the button element
        deleteButton.style.borderRadius = "5px"; //this will set the border radius of the button element to 5px
        deleteButton.style.cursor = "pointer"; //this will set the cursor of the button element to pointer
        deleteButton.onclick = function () { //this will call the deleteTask function when the button is clicked
            taskList.removeChild(li); //this will remove the li element from the ul element
        }
        li.appendChild(deleteButton); //this will add the button element to the li element

        const doneBtn = document.createElement("button"); //this will create a button element
        doneBtn.innerText = "Done"; //this will set the text of the button element to Done
        doneBtn.style.padding = "5px 10px"; //this will set the padding of the button element to 5px 10px
        doneBtn.style.backgroundColor = "green"; //this will set the background color of the button element to green
        doneBtn.style.border = "none"; //this will remove the border of the button element
        doneBtn.style.borderRadius = "5px"; //this will set the border radius of the button element to 5px
        doneBtn.style.cursor = "pointer"; //this will set the cursor of the button element to pointer
        doneBtn.onclick = function () { //this will call the doneTask function when the button is clicked
            li.style.backgroundColor = "green"; //this will set the text-decoration property of the li element to line-through
        }
        li.appendChild(doneBtn); //this will add the button element to the li element

        //add date toevery li
        const date = document.createElement("span"); //this will create a span element
        date.innerText = new Date().toLocaleDateString(); //this will set the text of the span element to the current date
        li.appendChild(date); //this will add the span element to the li element




    }
    else {
        alert("Please enter a task"); //this will display an alert message
    }
}


document.body.appendChild(app);
