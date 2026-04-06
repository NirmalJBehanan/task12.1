
const fname = document.getElementById("fname");
const lname = document.getElementById("lname");
const email = document.getElementById("email");
const address = document.getElementById("address");
const pincode = document.getElementById("pincode");
const state = document.getElementById("state");
const country = document.getElementById("country");

const btn = document.getElementById("btn");
const tbody = document.querySelector("tbody");

btn.addEventListener("click", function(e) {

    e.preventDefault();

   
    let gender = "";
    const selected = document.querySelector('input[name="gender"]:checked');
    if (selected) {
        gender = selected.value;
    }




const data = [
    fname.value,
    lname.value,
    email.value,
    address.value,
    pincode.value,
    gender,
    state.value,
    country.value
];


const tr=document.createElement('tr');

data.forEach(function(value){
    const td =document.createElement("td");
    td.innerText=value;
    tr.appendChild(td);

});

tbody.appendChild(tr);
document.querySelector("form").reset();

});
