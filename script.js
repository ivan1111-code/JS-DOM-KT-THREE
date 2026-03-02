let book = document.querySelector('.button_book')
let DVD = document.querySelector('.button_DVD')

// books
let button_russia_1 = document.createElement('button')
button_russia_1.innerHTML += 'Отечественные'
button_russia_1.setAttribute('onclick', 'alert("Отечественные книги отсутствуют!")')
button_russia_1.style.cssText += `
margin-left: 20px; 
background-color: rgb(255, 70, 70); 
color: white;
`

let button_foreign_1 = document.createElement('button')
button_foreign_1.innerHTML += 'Зарубежные'
button_foreign_1.setAttribute('onclick', 'add_foreign()')
button_foreign_1.style.cssText += `margin-left: 20px; background-color: rgb(255, 70, 70); color: white;`

// books
let detective = document.createElement('button')
detective.innerHTML += 'Детектив'
detective.style.cssText += `margin-left: 40px; background-color: aliceblue;" color: black;`

let fantasy = document.createElement('button')
fantasy.innerHTML += 'Фантастика'
fantasy.style.cssText += `margin-left: 40px; background-color: aliceblue;"`

let history = document.createElement('button')
history.innerHTML += 'Исторические'
history.style.cssText += `margin-left: 40px; background-color: aliceblue;"`

// DVD
let button_russia_2 = document.createElement('button')
button_russia_2.innerHTML += 'Отечественные'
button_russia_2.setAttribute('onclick', 'add_russia()')
button_russia_2.style.cssText += `margin-left: 20px; background-color: rgb(255, 70, 70); color: white;`

let button_foreign_2 = document.createElement('button')
button_foreign_2.innerHTML += 'Зарубежные'
button_foreign_2.setAttribute('onclick', 'alert("Зарубежные DVD отсутствуют!")')
button_foreign_2.style.cssText += `margin-left: 20px; background-color: rgb(255, 70, 70); color: white;`

// DVD
let detective_DVD = document.createElement('button')
detective_DVD.innerHTML += 'Детектив'
detective_DVD.style.cssText += `margin-left: 40px; background-color: aliceblue;"`

let fantasy_DVD = document.createElement('button')
fantasy_DVD.innerHTML += 'Фантастика'
fantasy_DVD.style.cssText += `margin-left: 40px; background-color: aliceblue;"`

let history_DVD = document.createElement('button')
history_DVD.innerHTML += 'Исторические'
history_DVD.style.cssText += `margin-left: 40px; background-color: aliceblue;"`








let a = 0;
function add_book() {
    if (a === 0) {
        document.body.insertBefore(button_russia_1, DVD)
        document.body.insertBefore(button_foreign_1, DVD)
        a = 1
    } else {
        button_russia_1.remove()
        button_foreign_1.remove()
        detective.remove()
        fantasy.remove()
        history.remove()
        b = 0
        a = 0
    }
}

let b = 0;
function add_foreign() {
    if (b === 0) {
        document.body.insertBefore(detective, DVD)
        document.body.insertBefore(fantasy, DVD)
        document.body.insertBefore(history, DVD)
        b = 1
    } else {
        detective.remove()
        fantasy.remove()
        history.remove()
        b = 0
    }
}

let c = 0;
function add_DVD() {
    if (c === 0) {
        document.body.appendChild(button_russia_2)
        document.body.appendChild(button_foreign_2)
        c = 1
    } else {
        button_russia_2.remove();
        button_foreign_2.remove();
        detective_DVD.remove();
        fantasy_DVD.remove();
        history_DVD.remove();
        c = 0
        d = 0;
    }
} 

let d = 0;
function add_russia() {
    if (d === 0) {
        document.body.insertBefore(detective_DVD, button_foreign_2)
        document.body.insertBefore(fantasy_DVD, button_foreign_2)
        document.body.insertBefore(history_DVD, button_foreign_2)
        d = 1
    } else {
        detective_DVD.remove()
        fantasy_DVD.remove()
        history_DVD.remove()
        d = 0
    }
} 