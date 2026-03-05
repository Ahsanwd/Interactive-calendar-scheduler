const calendar = document.getElementById("calendar")
const monthYear = document.getElementById("monthYear")

const modal = document.getElementById("modal")
const eventText = document.getElementById("eventText")
const eventColor = document.getElementById("eventColor")

let selectedDate = null
let currentDate = new Date()

function renderCalendar(){

calendar.innerHTML=""

const year = currentDate.getFullYear()
const month = currentDate.getMonth()

monthYear.textContent =
currentDate.toLocaleString("default",{month:"long",year:"numeric"})

const firstDay = new Date(year,month,1).getDay()
const daysInMonth = new Date(year,month+1,0).getDate()

for(let i=0;i<firstDay;i++){
calendar.appendChild(document.createElement("div"))
}

for(let day=1; day<=daysInMonth; day++){

const dateKey = `${year}-${month+1}-${day}`

const cell=document.createElement("div")

cell.className=
"border min-h-[100px] p-2 cursor-pointer hover:bg-gray-100"

cell.innerHTML=`<div class="font-bold">${day}</div>`

const events =
JSON.parse(localStorage.getItem(dateKey)) || []

events.forEach(ev=>{

const e=document.createElement("div")

e.className=`text-xs mt-1 p-1 rounded ${ev.color}`

e.textContent=ev.text

cell.appendChild(e)

})

cell.onclick=()=>{
selectedDate=dateKey
openModal(dateKey)
}

calendar.appendChild(cell)

}

}

function openModal(dateKey){

modal.classList.remove("hidden")

const events =
JSON.parse(localStorage.getItem(dateKey)) || []

if(events.length){

eventText.value = events[0].text
eventColor.value = events[0].color

}else{

eventText.value=""
}

}

document.getElementById("closeModal").onclick=()=>{
modal.classList.add("hidden")
}

document.getElementById("saveEvent").onclick=()=>{

const text = eventText.value

if(!text) return

const color = eventColor.value

const event = {text,color}

localStorage.setItem(selectedDate,
JSON.stringify([event]))

modal.classList.add("hidden")

renderCalendar()

}

document.getElementById("deleteEvent").onclick=()=>{

localStorage.removeItem(selectedDate)

modal.classList.add("hidden")

renderCalendar()

}

document.getElementById("prev").onclick=()=>{

currentDate.setMonth(currentDate.getMonth()-1)

renderCalendar()

}

document.getElementById("next").onclick=()=>{

currentDate.setMonth(currentDate.getMonth()+1)

renderCalendar()

}

renderCalendar()