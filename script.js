const bgColor=document.getElementById("bgColor")
const textColor=document.getElementById("textColor")

const bgHex=document.getElementById("bgHex")
const textHex=document.getElementById("textHex")

const bgPreview=document.getElementById("bgPreview")
const textPreview=document.getElementById("textPreview")

const resetBtn=document.getElementById("resetBtn")

const defaultBG="#f8f9fa"
const defaultText="#333333"

function updateColors(){

let bg=bgColor.value
let text=textColor.value

document.body.style.backgroundColor=bg
document.body.style.color=text

bgHex.textContent=bg.toUpperCase()
textHex.textContent=text.toUpperCase()

bgPreview.style.backgroundColor=bg
textPreview.style.backgroundColor=text

resetBtn.style.backgroundColor=text
resetBtn.style.color=bg

}

bgColor.addEventListener("input",updateColors)

textColor.addEventListener("input",updateColors)

resetBtn.addEventListener("click",()=>{

bgColor.value=defaultBG
textColor.value=defaultText

updateColors()

})

updateColors()