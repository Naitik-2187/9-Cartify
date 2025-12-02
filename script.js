// let products = [
//     {
//         name: "Townhall - 1",
//         price: "0"
//     },
//     {
//         name: "Townhall - 2",
//         price: "1000"
//     },
//     {
//         name: "Townhall - 3",
//         price: "4000"
//     },
//     {
//         name: "Townhall - 4",
//         price: "25000"
//     },
//     {
//         name: "Townhall - 5",
//         price: "150000"
//     },
//     {
//         name: "Townhall - 6",
//         price: "500000"
//     },
//     {
//         name: "Townhall - 7",
//         price: "1000000"
//     },
//     {
//         name: "Townhall - 8",
//         price: "2000000"
//     },
//     {
//         name: "Townhall - 9",
//         price: "2500000"
//     },
//     {
//         name: "Townhall - 10",
//         price: "3500000"
//     },
//     {
//         name: "Townhall - 11",
//         price: "4000000"
//     },
//     {
//         name: "Townhall - 12",
//         price: "6000000"
//     },
//     {
//         name: "Townhall - 13",
//         price: "9000000"
//     },
//     {
//         name: "Townhall - 14",
//         price: "12000000"
//     },
//     {
//         name: "Townhall - 15",
//         price: "13000000"
//     },
//     {
//         name: "Townhall - 16",
//         price: "15000000"
//     },
//     {
//         name: "Townhall - 17",
//         price: "16000000"
//     }
// ];
let products = JSON.parse(localStorage.getItem("CartifyProductsArrKey")) || [];

function renderhtml() {
    let htmlgenerate = '';
    for (let i = 0; i < products.length; i++) {
        let prolist = products[i];
        let name = prolist.name;
        let price = prolist.price;
        let innerhtml = `
            <div>
                <div class="product-info">
                    <div>${name}</div>
                    <span>$ ${price}</span>
                </div>
                <button class="remove-btn" onclick="removeproduct(${i})">Remove Product</button>
            </div>
        `;
        htmlgenerate += innerhtml;
    }
    document.querySelector(".product-add").innerHTML = htmlgenerate;
    localStorage.setItem("CartifyProductsArrKey", JSON.stringify(products));
}
renderhtml();

function addproduct() {
    let nameval = document.querySelector(".inp-name");
    let priceval = document.querySelector(".inp-price");

    if (nameval.value == "" || priceval.value == "") {
        alert("Please Enter Any Valid Input");
    } else {
        let name = nameval.value;
        let price = Number(priceval.value);

        products.push({ name, price });
        renderhtml();

        nameval.value = "";
        priceval.value = "";
    }
    console.log(products);
    renderhtml();
}

function removeproduct(index) {
    products.splice(index, 1);
    localStorage.setItem("CartifyProductsArrKey", JSON.stringify(products));
    renderhtml();
}

function keypress(e) {
    if (e.key == "Enter") {
        addproduct();
    }
}