var items = {
    item1: {
        name: "Item 1",
        image: "images/test1.jpg",
        price: 10.0,
    },
    item2: {
        name: "Item 2",
        image: "images/test2.jpg",
        price: 20.0,
    },
    item3: {
        name: "Item 3",
        image: "images/test3.jpg",
        price: 30.0,
    },
    item4: {
        name: "Item 4",
        image: "images/test4.jpg",
        price: 40.0,
    },
    item5: {
        name: "Item 5",
        image: "images/test5.jpg",
        price: 50.0,
    },
};

var availableItems = [];
var searchItems = [];
var addedItems = [];

for (var key in items) {
    availableItems.push(key);
}

function refresh()
{
    refreshList();
    refreshAddedList();
}

function search(e)
{
    var key = e.target.value;
    console.log(key)
    var searchItems = availableItems.filter(x => (items[x].name).toLowerCase().includes(key.toLowerCase())  );
    console.log(searchItems);
    displayItems(searchItems);
}

var input = document.getElementById("search-input");
input.addEventListener("input",search) 

function addItem(key) {
    addedItems.push(key);
    availableItems = availableItems.filter(x => x != key);
    console.log("added:" + addedItems);
    console.log("available:" + availableItems);
    refresh();
}



function removeItem(key)
{
    availableItems.push(key)
    addedItems = addedItems.filter(x => x != key);
    refresh();
}


function refreshAddedList()
{
    var addedItemList = document.getElementById("added-item-list");
    var price = 0;
    addedItemList.innerHTML = '';
    for (var i = 0; i < addedItems.length; i++)
    {
        var key = addedItems[i]
        var itemVal = items[key];
        var item = document.createElement("div");
        item.className = "added-item";
        item.innerHTML = `
        <div>    
        -${itemVal.name}
        </div>
        <div>    
        ${itemVal.price}
        </div>
        <button class="remove-button" onClick=removeItem("${key}")>-</button>
        `
        addedItemList.appendChild(item);
        price += itemVal.price;
    }
    document.getElementById("total-price").innerText = price;
}


function displayItems(itemArray)
{
    var itemList = document.getElementById("item-list");
    itemList.innerHTML = "";

    for (var i = 0; i < itemArray.length; i++) {
        const key = itemArray[i];
        var item = items[key];
        var itemElement = document.createElement("div");
        itemElement.className = "item";
        itemElement.innerHTML = `
    <img src="${item.image}" alt="${item.name}" class="item-image">
    <div class="item-info">
        <div>${item.name}</div>
        <div>$${item.price}</div>
    </div>
    <button class="item-button" onClick=addItem("${key}")>+</button>
    `;

        itemList.appendChild(itemElement);
    }
}

function refreshList() {
    document.getElementById("total-item-count").innerHTML = availableItems.length ;
    document.getElementById("added-item-count").innerHTML =  addedItems.length;
    
    displayItems(availableItems);

}
refreshList();
refreshAddedList();
