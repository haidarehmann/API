const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("#getRateBtn");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const swapBtn = document.querySelector(".fa-arrow-right-arrow-left");

// Your Exchangerate API key
const API_KEY = "8da4da60cbe57dec9ced89c8";

// Populate dropdowns dynamically
dropdowns.forEach(select => {
    for (let code in countryList) {
        let option = document.createElement("option");
        option.value = code;
        option.innerText = code;

        if (select.name === "from" && code === "USD") option.selected = true;
        if (select.name === "to" && code === "PKR") option.selected = true;

        select.appendChild(option);
    }

    select.addEventListener("change", (e) => updateFlag(e.target));
});


function updateFlag(element) {
    let code = element.value;
    let countryCode = countryList[code];
    let img = element.parentElement.querySelector("img");
    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

if (swapBtn) {
    swapBtn.addEventListener("click", () => {
        const temp = fromCurr.value;
        fromCurr.value = toCurr.value;
        toCurr.value = temp;

        updateFlag(fromCurr);
        updateFlag(toCurr);
        updateExchangeRate();
    });
}

async function updateExchangeRate() {
    let amt = document.querySelector(".amount input").value;
    if (amt === "" || amt < 1) amt = 1;

    try {
        const URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/pair/${fromCurr.value}/${toCurr.value}`;
        const res = await fetch(URL);
        const data = await res.json();

        if (data.result !== "success") throw new Error("API Error");

        const rate = data.conversion_rate;
        const finalAmount = (amt * rate).toFixed(2);

        msg.innerText = `${amt} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
    } catch (err) {
        msg.innerText = "Error fetching exchange rate!";
        console.error(err);
    }
}


btn.addEventListener("click", () => updateExchangeRate());

window.addEventListener("load", () => updateExchangeRate());

