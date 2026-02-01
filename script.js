const input=document.getElementById("textinput");
const button=document.getElementById("savebtn");
const output=document.getElementById("output");

output.innerHTML=localStorage.getItem("text");

button.addEventListener("click",function(){
    localStorage.setItem("text",input.value);
    output.innerHTML=input.value;
})