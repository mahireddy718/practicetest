const container = document.getElementById("container");
const ul = document.createElement("ul");
container.appendChild(ul);
const li1 = document.createElement("li");
li1.textContent = "Rahhul-85";
li1.style.backgroundColor = "lightcoral";
li1.style.padding = "8px";
li1.style.margin = "5px";

const li2 = document.createElement("li");
li2.textContent = "Ananya - 92";
li2.style.backgroundColor = "lightgreen";
li2.style.padding = "8px";
li2.style.margin = "5px";

const li3 = document.createElement("li");
li3.textContent = "Karan - 78";
li3.style.backgroundColor = "lightblue";
li3.style.padding = "8px";
li3.style.margin = "5px";

ul.appendChild(li1);
ul.appendChild(li2);
ul.appendChild(li3);
