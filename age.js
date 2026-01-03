const mytext = document.getElementById("mytext");
const mySubmit = document.getElementById("mySubmit");
const resultElement = document.getElementById("resultElement");
const resultElement2 = document.getElementById("resultElement2");
const chk = document.getElementById("chk");

let age;
let license;

mySubmit.onclick = function(){

    license = chk.checked; 
    age = mytext.value;
    age = Number(age);

    if(age >=100){
        resultElement.textContent = `You are too old to enter this website`;
        if (license) {
            resultElement2.textContent = `u are too old for driving `;
        } else {
            resultElement2.textContent = `u should have driving license`
        }    
    }
    else if(age == 0){
        resultElement.textContent = `You cant enter this site your were just born`;
        if (license) {
            resultElement2.textContent = `your joking right?`;
        } else {
            resultElement2.textContent = `Good boy/good girl`;
        }
    }
    else if(age >= 18){
        resultElement.textContent = `You can Enter this site`;
        if (license) {
            resultElement2.textContent = `u can drive`;
        } else {
            resultElement2.textContent = `u should have driving license`
        }
    }
    else if(age < 0){
        resultElement.textContent = `Born first`;
        if (license) {
            resultElement2.textContent = `GET OUT`;
        } else {
            resultElement2.textContent = `GET OUT`;
        }
    }
    else{
        resultElement.textContent = `U cant enter this site`;
    }
}


