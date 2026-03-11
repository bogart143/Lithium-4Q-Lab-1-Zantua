const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {
    let customer = PARAMS.get("customer");
    document.getElementById("greetings").innerText = `Hello, ${customer}!`;

    let item_1 = PARAMS.get("item_1");
    let item_2 = PARAMS.get("item_2");

    let cost = (item_1 * 180) + (item_2 * 10);
    document.getElementById("cost").innerText = `The total cost of your purchase is P${cost}.`;

    let payment = PARAMS.get("payment");
    document.getElementById("payment").innerText = `The amount of money that you have for the payment is P${payment}.`;     

    let change = payment - cost;
    if (payment >= cost) {
        result = `Your change is P${change}. Thank you for your purchase!`;
    } else if (payment < cost){
        result = `You don't have enough money for the payment. Your money is lacking P${Math.abs(change)}.`;
    }

    document.getElementById("result").innerText = result;
}