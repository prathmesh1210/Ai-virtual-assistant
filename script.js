let btn=document.querySelector("#btn")
let content=document.querySelector("#content")
let voice =document.querySelector("#voice")

function speak(text){
    let text_speak= new SpeechSynthesisUtterance(text);
    text_speak.rate=1
    text_speak.pitch=1
    text_speak.volume=1
    text_speak.lang="en-GB"

    window.speechSynthesis.speak(text_speak)

}

function WishMe(){
    let day=new Date();
    let hours=day.getHours()

    if(hours>=0 &&  hours<12){
        speak("Good Morning sir !")
    }else if(hours<=12 && hours>4){
        speak("Good afternoon sir !")

    }else{
        speak("good Evening sir !")
    }
    
}

// window.addEventListener("load", ()=>{
//     WishMe()
// })

let SpeechRecognition= window.SpeechRecognition || window.webkitSpeechRecognition

let recognition= new SpeechRecognition()
recognition.onresult=(event)=>{
    
    let transcript = event.results[0][0].transcript
    content.innerText=transcript;

    console.log(event)
    takecmd(transcript.toLowerCase())
    
}

btn.addEventListener("click",()=>{
    recognition.start();
    btn.style.display="none"
    voice.style.display="block"
})

function takecmd(message){
 
     btn.style.display="flex"
    voice.style.display="none"



    if(message.includes("hello") || message.includes("hey")){
        speak("Hello babes ,what can i help you ?")


    }else if(message.includes("who are you")){
        speak("I am virtual assistance created by my babes ,Prathmesh")

    }else if(message.includes("open youtube")){
        speak("Opening Youtube")
        window.open("https://www.youtube.com/" ,"_blank")

    }
    else if(message.includes("open google")){
        speak("Opening Google")
        window.open("https://www.google.com/" ,"_blank")

    }
    else if(message.includes("open instagram")){
        speak("Opening instagram")
        window.open("https://www.instagram.com/" ,"_blank")


    }else if(message.includes("open calculator")){
        speak("Opening calculator")
        window.open("calculator://")
    }else if(message.includes("Open whatsapp")){
        speak("opening whatsapp")
        window.open("whatsapp://")
    }
    else {
        let finalText ="this is what i find on internet regarding" + message.replace("shifra" ,"") || message.replace("shipra" ,"")
        speak(finalText);
         window.open(`https://www.google.com/search?q=${message.replace("shipra" ,"")}` ,"_blank")
}
}
