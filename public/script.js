const API="/users";

const users=document.getElementById("users");

async function loadUsers(){

const res=await fetch(API);

const data=await res.json();

users.innerHTML="";

data.forEach(user=>{

users.innerHTML+=`

<div class="card">

<div>

<h3>${user.name}</h3>

<p>${user.email}</p>

</div>

<div>

<button
class="edit"
onclick="editUser(${user.id})">
Edit
</button>

<button
class="delete"
onclick="deleteUser(${user.id})">
Delete
</button>

</div>

</div>

`;

});

}

document.getElementById("form").addEventListener("submit",async(e)=>{

e.preventDefault();

const name=document.getElementById("name").value;

const email=document.getElementById("email").value;

await fetch(API,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name,
email
})

});

e.target.reset();

loadUsers();

});

async function deleteUser(id){

await fetch(API+"/"+id,{
method:"DELETE"
});

loadUsers();

}

async function editUser(id){

const name=prompt("Enter Name");

const email=prompt("Enter Email");

if(!name||!email) return;

await fetch(API+"/"+id,{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name,
email
})

});

loadUsers();

}

loadUsers();