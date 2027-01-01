const cardBtn = document.querySelector("#count");
const previousFigure = document.querySelector("#previous-figure");
const currentFigure = document.querySelector("#current-figure");
const rate = document.querySelector("#rate");
const pMessage = document.querySelector("#message");

cardBtn.addEventListener("click", ()=>{
    const previous = Number(previousFigure.value);
    const current = Number(currentFigure.value);
    const rateSum = Number(rate.value);
    console.log(previous, current, rateSum);

    const difference = current - previous;
    const totalSum = Math.round(difference * rateSum * 100) / 100;
    console.log(difference, totalSum);

    pMessage.textContent = `Витрачено ${difference} м³, вартість ${totalSum} pln`;
});





