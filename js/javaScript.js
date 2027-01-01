const cardBtn = document.querySelector("#count");
const previousFigure = document.querySelector("#previous-figure");
const currentFigure = document.querySelector("#current-figure");
const rate = document.querySelector("#rate");
const pMessage = document.querySelector("#message");
const dateMonth = document.querySelector("#visit"); 
const arrayOfValues = [];

cardBtn.addEventListener("click", ()=>{
    const previous = Number(previousFigure.value);
    const current = Number(currentFigure.value);
    const rateSum = Number(rate.value);
    const date = dateMonth.value;
    console.log(previous, current, rateSum);

    if(previousFigure.value === "" || currentFigure.value === "" || rate.value === "" || dateMonth.value === ""){
    pMessage.textContent = "Заповни всі поля";
    return;
}
    if(current < previous){
    pMessage.textContent = "Поточний показник не може бути меншим за попередній показник";
    return;
}
    const difference = Math.round((current - previous) * 1000) / 1000;
    const totalSum = Math.round(difference * rateSum * 100) / 100;
    console.log(difference, totalSum);

    pMessage.textContent = `Витрачено ${difference} м³, вартість ${totalSum} pln`;

    
    arrayOfValues.push({previous: previous, current: current, rate: rateSum, difference: difference, totalSum: totalSum, date: date});
        console.log(arrayOfValues);
        
});





