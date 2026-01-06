// Variables iniciales requeridas
let price = 19.5;
let cid = [
  ["PENNY", 1.01], ["NICKEL", 2.05], ["DIME", 3.1], 
  ["QUARTER", 4.25], ["ONE", 90], ["FIVE", 55], 
  ["TEN", 20], ["TWENTY", 60], ["ONE HUNDRED", 100]
];

// Elementos del DOM
const priceInput = document.getElementById("price-input");
const priceDisplay = document.getElementById("price-display");
const cashInput = document.getElementById("cash");
const purchaseBtn = document.getElementById("purchase-btn");
const changeDueDisplay = document.getElementById("change-due");
const cidListDisplay = document.getElementById("cid-list");

// Valores de unidades monetarias en centavos
const unitValues = {
  "ONE HUNDRED": 10000,
  "TWENTY": 2000,
  "TEN": 1000,
  "FIVE": 500,
  "ONE": 100,
  "QUARTER": 25,
  "DIME": 10,
  "NICKEL": 5,
  "PENNY": 1
};

// Función para mostrar el contenido actual de la caja
const renderCid = () => {
  cidListDisplay.innerHTML = cid
    .map(curr => `<span>${curr[0]}: $${curr[1].toFixed(2)}</span>`)
    .join("");
};

// Actualizar precio dinámicamente
priceInput.addEventListener("input", (e) => {
  price = parseFloat(e.target.value) || 0;
  priceDisplay.innerText = `$${price.toFixed(2)}`;
});

const handlePurchase = () => {
  const cash = parseFloat(cashInput.value);
  
  if (isNaN(cash)) return;

  if (cash < price) {
    alert("Customer does not have enough money to purchase the item");
    return;
  }

  if (cash === price) {
    changeDueDisplay.innerText = "No change due - customer paid with exact cash";
    return;
  }

  // Lógica principal de cambio
  let changeDue = Math.round((cash - price) * 100);
  let totalCid = Math.round(cid.reduce((acc, curr) => acc + curr[1], 0) * 100);

  if (totalCid < changeDue) {
    changeDueDisplay.innerText = "Status: INSUFFICIENT_FUNDS";
    return;
  }

  let resultChange = [];
  let tempCid = [...cid].reverse();
  let remainingChange = changeDue;

  for (let [name, amount] of tempCid) {
    let unitValue = unitValues[name];
    let availableAmount = Math.round(amount * 100);
    let amountToReturn = 0;

    while (remainingChange >= unitValue && availableAmount > 0) {
      remainingChange -= unitValue;
      availableAmount -= unitValue;
      amountToReturn += unitValue;
    }

    if (amountToReturn > 0) {
      resultChange.push([name, amountToReturn / 100]);
    }
  }

  // Verificar si pudimos dar el cambio exacto
  if (remainingChange > 0) {
    changeDueDisplay.innerText = "Status: INSUFFICIENT_FUNDS";
    return;
  }

  // Formatear salida
  let status = totalCid === changeDue ? "CLOSED" : "OPEN";
  let formatChange = resultChange
    .map(unit => `${unit[0]}: $${unit[1]}`)
    .join(" ");

  changeDueDisplay.innerText = `Status: ${status} ${formatChange}`;
  
  // Opcional: Actualizar el array cid real (simular venta)
  // updateCid(resultChange);
};

purchaseBtn.addEventListener("click", handlePurchase);

// Inicializar vista
renderCid();