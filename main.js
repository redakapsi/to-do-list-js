const input =document.getElementById("inputbox");

const ul_task = document.querySelector(".ull");
function savedata()
{
    localStorage.setItem("tasks",ul_task.innerHTML);
}    
function showdata()
{
    ul_task.innerHTML=localStorage.getItem("tasks")|| "";
}
function gettask()
{
    if(input.value==='')
    {
        alert("Enter something to do?")
    }
    else{
        let li =document.createElement("li");
        li.innerHTML = input.value;
        ul_task.appendChild(li);
        input.value='';
        let span = document.createElement("span");
        span.innerHTML = "\u00d7"
        li.appendChild(span);
        savedata();
    }
}
ul_task.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
      savedata();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        savedata();
    }
}, false);
showdata();