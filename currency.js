// currency.js

const BASE_URL =
  "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn       = document.querySelector("form button");
const fromCurr  = document.querySelector('select[name="from"]');
const toCurr    = document.querySelector('select[name="to"]');
const msg       = document.querySelector(".msg");
const swapIcon  = document.querySelector(".swap");

// Load currency codes
for (let select of dropdowns) {
  for (let code in countryList) {
    let optionTag = document.createElement("option");
    optionTag.value = code;
    optionTag.innerText = code;

    if (select.name === "from" && code === "USD") optionTag.selected = true;
    if (select.name === "to"   && code === "INR") optionTag.selected = true;

    select.append(optionTag);
  }
  select.addEventListener("change", (e) => updateFlag(e.target));
}

// Set flag
function updateFlag(element) {
  const currCode = element.value;
  const img = element.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${countryList[currCode]}/flat/64.png`;
}

// fetch live rate
async function updateExchangeRate() {
  let amtVal = document.querySelector(".amount input").value;
  if (amtVal === "" || amtVal <= 0) {
    amtVal = 1;
    document.querySelector(".amount input").value = "1";
  }

  const apiURL = `${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;

  const response = await fetch(apiURL);
  if (!response.ok) {
    msg.innerText = "This currency pair is not available in the API.";
    return;
  }

  const data = await response.json();
  const rate = data[toCurr.value.toLowerCase()];
  const finalAmount = (amtVal * rate).toFixed(2);
  msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
}
