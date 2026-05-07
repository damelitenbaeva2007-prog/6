console.log("Name: Your Full Name")
console.log("Group: Your Group")

alert("Hello, JavaScript World!")

let studentName = "Alex"
let age = 18
let isStudent = true

console.log(studentName)
console.log(age)
console.log(isStudent)

let num1 = 20
let num2 = 5

console.log(num1 + num2)
console.log(num1 - num2)
console.log(num1 * num2)
console.log(num1 / num2)

let firstName = "John"
let lastName = "Doe"

console.log(firstName + " " + lastName)

const changeTextBtn = document.getElementById("changeTextBtn")
const textParagraph = document.getElementById("textParagraph")

changeTextBtn.addEventListener("click", function () {
    textParagraph.textContent = "The text has been successfully changed."
})

const colorBtn = document.getElementById("colorBtn")
const fontBtn = document.getElementById("fontBtn")
const styleBox = document.getElementById("styleBox")

let colors = ["#2563eb", "#7c3aed", "#059669", "#dc2626"]
let currentColor = 0

colorBtn.addEventListener("click", function () {
    styleBox.style.background = colors[currentColor]
    currentColor++

    if (currentColor >= colors.length) {
        currentColor = 0
    }
})

let fontSize = 18

fontBtn.addEventListener("click", function () {
    fontSize += 2
    styleBox.style.fontSize = fontSize + "px"
})

const addItemBtn = document.getElementById("addItemBtn")
const removeItemBtn = document.getElementById("removeItemBtn")
const itemList = document.getElementById("itemList")

let itemCount = 2

addItemBtn.addEventListener("click", function () {
    itemCount++

    const li = document.createElement("li")
    li.textContent = "Item " + itemCount

    itemList.appendChild(li)
})

removeItemBtn.addEventListener("click", function () {
    if (itemList.children.length > 0) {
        itemList.removeChild(itemList.lastElementChild)
        itemCount--
    }
})