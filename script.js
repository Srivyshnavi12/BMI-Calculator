const btnEl = document.getElementById("btn");
const weightConditionEl = document.getElementById("weight-condition");
const bmiResultEl = document.getElementById("bmi-result");

function calculateBMI(){
    const height = document.getElementById("height").value / 100;
    const weight = document.getElementById("weight").value;
    const bmivalue = weight / (height * height);
    bmiResultEl.value = bmivalue;
    if(bmivalue < 18.5){
        weightConditionEl.innerText = "Under Weight";
    } else if(bmivalue >= 18.5 && bmivalue <= 24.9){
        weightConditionEl.innerText = "Normal Weight";
    } else if(bmivalue >= 25 && bmivalue <= 29.9){
        weightConditionEl.innerText = "Over Weight";
    } else{
        weightConditionEl.innerText = "Obesity";
    }
}

btnEl.addEventListener("click",calculateBMI);