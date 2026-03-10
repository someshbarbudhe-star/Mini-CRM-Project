let leads = []

function addLead(){

let name = document.getElementById("name").value
let email = document.getElementById("email").value
let status = document.getElementById("status").value

let lead = {
name:name,
email:email,
status:status
}

leads.push(lead)

displayLeads()

}

function displayLeads(){

let list = document.getElementById("leadList")

list.innerHTML=""

leads.forEach(function(lead){

let li = document.createElement("li")

li.innerText = lead.name + " | " + lead.email + " | " + lead.status

list.appendChild(li)

})

}