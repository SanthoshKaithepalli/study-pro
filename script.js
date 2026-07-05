// ---------- Dark Mode ----------

const btn = document.getElementById("darkBtn");

if(btn){
btn.onclick=function(){

document.body.classList.toggle("dark");

}
}

// ---------- Notes ----------

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function displayNotes(){

const notesDiv=document.getElementById("notes");

if(!notesDiv) return;

notesDiv.innerHTML="";

notes.forEach((item,index)=>{

notesDiv.innerHTML += `

<div class="note">

<h2>${item.title}</h2>

<p>${item.text}</p>

<button class="delete" onclick="deleteNote(${index})">
Delete
</button>

</div>

`;

});

}

function addNote(){

const title=document.getElementById("title").value;

const text=document.getElementById("note").value;

if(title=="" || text==""){

alert("Please fill all fields");

return;

}

notes.push({

title:title,

text:text

});

localStorage.setItem("notes",JSON.stringify(notes));

document.getElementById("title").value="";

document.getElementById("note").value="";

displayNotes();

}

function deleteNote(index){

notes.splice(index,1);

localStorage.setItem("notes",JSON.stringify(notes));

displayNotes();

}

displayNotes();