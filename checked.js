const mycheckbox = document.getElementById("mycheckbox");
const visaBtn = document.getElementById("visaBtn");
const MastercardBtn = document.getElementById("MastercardBtn");
const PaypalBtn = document.getElementById("PaypalBtn");
const mySumbit = document.getElementById("mySumbit");
const subResult = document.getElementById("subResult");
const PaymentResult = document.getElementById("PaymentResult");

mySumbit.onclick = function(){

    if (mycheckbox.checked) {
        subResult.textContent = `You are subscribed`; 
    } 
    else {
        subResult.textContent = `You are not subscribed`;
    }

    if(visaBtn.checked){
        PaymentResult.textContent = `You are paying with Visa`;
    }
    else if(MastercardBtn.checked){
        PaymentResult.textContent = `You are paying with MasterCard`;
    }
    else if(PaypalBtn.checked){
        PaymentResult.textContent = `You are paying with Paypal`;
    }
    else{
        PaymentResult.textContent = `You are Not Paying`;
    }
}