inventoryData = [
  {
    image: "https://www.digitaltrends.com/uploads/2024/07/surface-laptop-7-06-e1746774119939.jpg",
    name: "Laptop",
    category: "Electronics",
    quantity: 10,
    price: 1200,
    mafDate: "2025-12-31",
  },
  {
    image: "https://blogassets.airtel.in/wp-content/uploads/2024/10/new-smartphone-presentation.jpg",
    name: "Smartphone",
    category: "Electronics",
    quantity: 25,
    price: 800,
    mafDate: "2025-12-31",
  },
  {
    image: "https://www.headphonezone.in/cdn/shop/files/Headphone-Zone-Meze-Strada-Desktop-Homepage-Banner.jpg?v=1771936610&width=2160",
    name: "Headphones",
    category: "Accessories",
    quantity: 50,
    price: 150,
    mafDate: "2025-12-31",
  },
  {
    image: "https://www.digitaltrends.com/uploads/2024/07/surface-laptop-7-06-e1746774119939.jpg",
    name: "Laptop",
    category: "Electronics",
    quantity: 10,
    price: 1200,
    mafDate: "2025-12-31",
  },
  {
    image: "https://blogassets.airtel.in/wp-content/uploads/2024/10/new-smartphone-presentation.jpg",
    name: "Smartphone",
    category: "Electronics",
    quantity: 25,
    price: 800,
    mafDate: "2025-12-31",
  },
  {
    image: "https://www.headphonezone.in/cdn/shop/files/Headphone-Zone-Meze-Strada-Desktop-Homepage-Banner.jpg?v=1771936610&width=2160",
    name: "Headphones",
    category: "Accessories",
    quantity: 50,
    price: 150,
    mafDate: "2025-12-31",
  },
];

var allData = document.querySelector(".view-data");
var form = document.querySelector("form");

function displayInventory() {
  var sum = "";

  inventoryData.forEach(function (item, idx) {
    sum += `<div class="card">
    <div class="actions">
                    <i class="ri-pencil-line edit" id="${idx}"></i>
                    <i class="ri-delete-bin-line delete" id="${idx}"></i>
                </div>
                <img src="${item.image}" alt="Product Image">
                <div class="details">
                    <h3>${item.name}</h3>
                    <div class="abc">
                        <p>Category: <span>${item.category}</span></p>
                        <p>Price: <span>$${item.price}</span></p>
                    </div>
                    <div class="abc">
                        <p>Quantity: <span>${item.quantity}</span></p>
                        <p>YOM: <span>${item.mafDate}</span></p>
                    </div>
                </div>
            </div>`;

    });
    
    allData.innerHTML = sum;
}
displayInventory();


form.addEventListener("submit",function(e){
    e.preventDefault();
    console.log(form.childNodes);

    if(form.childNodes[1].value == "" || form.childNodes[3].value == "" || form.childNodes[5].value == "" || form.childNodes[7].value == "" || form.childNodes[9].value == "" || form.childNodes[11].value == ""){
        alert("Please fill all the fields");
        return;
    }

    var newItem = {
        image: form.childNodes[3].value,
        name: form.childNodes[5].value,
        category: form.childNodes[7].value,
        price: form.childNodes[9].value,
        quantity: form.childNodes[11].value,
        mafDate: form.childNodes[13].value
    };

    inventoryData.push(newItem);
    displayInventory();
    form.reset();
})

allData.addEventListener("click", function(e){
    if(e.target.classList.contains("delete")){
        var idx = e.target.id;
        inventoryData.splice(idx,1);
        displayInventory();
    }
})

allData.addEventListener("click", function(e){
    if(e.target.classList.contains("edit")){
        var idx = e.target.id;
        var item = inventoryData[idx];

        form.childNodes[3].value = item.image;
        form.childNodes[5].value = item.name;
        form.childNodes[7].value = item.category;
        form.childNodes[9].value = item.price;
        form.childNodes[11].value = item.quantity;
        form.childNodes[13].value = item.mafDate;
        inventoryData.splice(idx,1);
        displayInventory();
    }
})