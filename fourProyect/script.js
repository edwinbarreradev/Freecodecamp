let price = 19.5;
let cid = [
  ["PENNY", 1.01],
  ["NICKEL", 2.05],
  ["DIME", 3.1],
  ["QUARTER", 4.25],
  ["ONE", 90],
  ["FIVE", 55],
  ["TEN", 20],
  ["TWENTY", 60],
  ["ONE HUNDRED", 100],
];
const CURRENCY_UNITS = [
  ["ONE HUNDRED", 10000],
  ["TWENTY", 2000],
  ["TEN", 1000],
  ["FIVE", 500],
  ["ONE", 100],
  ["QUARTER", 25],
  ["DIME", 10],
  ["NICKEL", 5],
  ["PENNY", 1],
];

function checkCashRegister(price, cash, cid) {
    let changeDueInCents = Math.round((cash - price) * 100);

    if (changeDueInCents < 0) {
        return {
            status: "ERROR DE PAGO",
            change: [
                ["Mensaje", 'Customer does not have enough money to purchase the item'],
                ["Falta", (changeDueInCents / -100).toFixed(2)],
            ],
        };
    }

    let totalCIDInCents = cid.reduce((total, element) => {
        return total + Math.round(element[1] * 100);
    }, 0);

    let changeToReturn = [];
    
    if (totalCIDInCents < changeDueInCents) {
        return {
            status: "INSUFFICIENT_FUNDS",
            change: [],
        };
    }
    

    let currentCID = [...cid];
    let reversedCID = currentCID.reverse(); 

    for (let i = 0; i < CURRENCY_UNITS.length; i++) {
        const unitName = CURRENCY_UNITS[i][0];
        const unitValueInCents = CURRENCY_UNITS[i][1];

        let amountAvailableInCents = Math.round(reversedCID[i][1] * 100);
        let amountTaken = 0; 

        while (changeDueInCents >= unitValueInCents && amountAvailableInCents > 0) {
            changeDueInCents -= unitValueInCents;
            amountAvailableInCents -= unitValueInCents;
            amountTaken += unitValueInCents;
        }
        if (amountTaken > 0) {
            changeToReturn.push([unitName, amountTaken / 100]);
        }
    }

    if (changeDueInCents > 0) {
        return {
            status: "INSUFFICIENT_FUNDS",
            change: [],
        };
    } else if (totalCIDInCents === Math.round((cash - price) * 100)) {
        return {
            status: "CLOSED",
            change: cid, 
        };
    } else {
        return {
            status: "OPEN",
            change: changeToReturn,
        };
    }
}



function handleTransaction() {
    const priceInput = document.getElementById('price-input');
    const cashInput = document.getElementById('cash');
    const statusDisplay = document.getElementById('status-display');
    const changeDisplay = document.getElementById('change-due');

    const currentPrice = parseFloat(priceInput.value);
    const currentCash = parseFloat(cashInput.value);

    if (isNaN(currentPrice) || isNaN(currentCash) || currentPrice <= 0 || currentCash < 0) {
        statusDisplay.textContent = "Error: Introduce valores válidos.";
        changeDisplay.innerHTML = '';
        return;
    }

    const result = checkCashRegister(currentPrice, currentCash, cid);

    statusDisplay.textContent = `Estado: ${result.status}`;
    
    let htmlContent = '';

    if (result.change.length > 0) {
        htmlContent += '<h4>Detalle del Cambio/CID:</h4><ul>';
        
        result.change.forEach(([unit, amount]) => {
            const formattedAmount = typeof amount === 'number' ? `$${amount.toFixed(2)}` : amount;
            htmlContent += `<li>${unit}: ${formattedAmount}</li>`;
        });
        
        htmlContent += '</ul>';
    } else {
        htmlContent = '<p>"No change due - customer paid with exact cash</p>';
    }

    changeDisplay.innerHTML = htmlContent;
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('price-input').value = price;
});