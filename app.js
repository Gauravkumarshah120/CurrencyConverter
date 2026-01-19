

const dropdown = document.querySelectorAll(".dropdown select ");

const btn = document.querySelector("form button");

const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");

const msg = document.querySelector(".msg");



for(let select of dropdown){
    for( currcode in countrylist ){
        let newoption = document.createElement("option");
        newoption.innerText = currcode;
        newoption.value =currcode;

        if(select.name === "from" && currcode === "USD"){
            newoption.selected = "selected";
        }else if(select.name === "to" && currcode === "INR"){
            newoption.selected = "selected";
        }
        select.append(newoption);
    }
    select.addEventListener("change",(evt)=>{
        updatelflag(evt.target)
    });
    
}
const updateExchangeRate =  async () => {
   let amount = document.querySelector(".amount input");
    let amtval = amount .value;
    if( amtval === "" || amtval<1){
        amtval =1;
        amount.value = "1";
    }

    const URL =`https://api.frankfurter.app/latest?from=${fromCurr.value}&to=${toCurr.value}`;
    let responce =await fetch (URL);
    const data =  await responce.json();
    const rate = data.rates[toCurr.value];
    let finalAmount = amtval*rate;

    msg.innerText = `${amtval} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`

}


const updatelflag=(element)=>{
    let currcode = element.value;
    let countrycode = countrylist[currcode];
    let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newsrc;
}

btn.addEventListener("click",(evt) =>{
    evt.preventDefault();
    updateExchangeRate();
});

window.addEventListener("load", () => {
    updateExchangeRate();
});


