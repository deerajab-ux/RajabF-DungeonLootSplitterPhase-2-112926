const loot = []

const partyMembers = document.getElementById("partymembers");

const lootName = document.getElementById("LootName");

const lootNumber = document.getElementById("lootValue");

const addLootButton = document.getElementById("addlootButton");

const validationMessage = document.getElementById("validationMessage");

const list = document.getElementById("list");

const total = document.getElementById("TotalLoot");

const splitButton = document.getElementById("splitButton");

const noLootMessage = document.getElementById("noLootMessage");

const listTotalRow = document.getElementById("listTotalRow");

const splitResults = document.getElementById("splitResuts");

const splitTotal = document.getElementById("splitTotal");

const lootPerMember = document.getElementById("lootPerMember");

const splitMessage = document.getElementById("splitMessage");

const lootQuantity = document.getElementById("lootQuantity");

const lootROws = document.getElementById("lootRows");



function updateUI()
{
    
    let partyValid = false; 
    let totalValue = 0;
    let perMember = 0;
    let lootRows = document.getElementById("lootRows");


    for (let i = 0; i < loot.length; i++)
    {
        totalValue += loot[i].value * loot[i].quantity;
    }

    lootRows.innerHTML = "";

    for (let i = 0; i < loot.length; i++) {


    let row = document.createElement("div");
    row.className = "loot-row";

    let nameCell = document.createElement("div");
    nameCell.className = "loot-cell";
    nameCell.innerText = loot[i].name;

    let valueCell = document.createElement("div");
    valueCell.className = "loot-cell";
    valueCell.innerText = loot[i].value.toFixed(2);

    let quantityCell = document.createElement("div");
    quantityCell.className = "loot-cell";
    quantityCell.innerText = loot[i].quantity;

    let actionCell = document.createElement("div");
    actionCell.className = "loot-cell loot-actions";

    let removeBtn = document.createElement("button");
    removeBtn.innerText = "Remove";
    removeBtn.addEventListener("click", function () {
        removeLoot(i);
    });

    actionCell.appendChild(removeBtn);

    row.appendChild(nameCell);
    row.appendChild(valueCell);
    row.appendChild(quantityCell);
    row.appendChild(actionCell);

    lootRows.appendChild(row);
    

    }

    const members = Number(partyMembers.value)



    if (Number.isinteger(members) && members >= 1)
    {
        partyValid = true;
    }

    if (partyValid && loot.length > 0)
    {
        perMember = totalValue / memmbers;
    }

    if (partyValid && loot.length > 0)
    {
        splitButton.disabled = false 
    }
    else 
    {
        splitButton.disabled = true
    }
    if (loot.length === 0 )
    {
        noLootMessage.classList.remove("hidden");
        listTotalRow.classList.add("hidden");
    }
    else 
    {
        noLootMessage.classList.add("hidden");
        listTotalRow.classList.remove("hidden");
    }
    lootList.innerText = totalValue.toFixed(2);
    splitTotal.innerText = totalValue.toFixed(2);
    lootPerMember.innerText = perMember.toFixed(2);



}

function addLoot()
{
    const itemName = lootName.value;
    const itemValue = Number(lootNumber.value);

    if (itemName === "" )
    {
        validationMessage.innerHTML = "you need to enter an item name";
    }
    else if (lootNumber.value === "" || isNaN(itemValue))
    {
        validationMessage.innerHTML = "you need to enter a valid number";
    }
    else if (itemValue < 0)
    {
        validationMessage.innerHTML = "must be a postive number";
    }
    else 
    { 
    loot.push({name: itemName, value: itemValue});
    validationMessage.innerHTML = "";
    lootName.value = "";
    lootNumber.value = "";
    renderLoot();
    }
}

    

function splitloot()
{
    const itemName = lootName.value;
    

    if (partyMembers.value === "" )
    {
        validationMessage.innerHTML = "you need to enter an item name";
    }
    else if (lootNumber.value === "" || isNaN(itemValue))
    {
        validationMessage.innerHTML = "you need to enter a valid number";
    }
    else if (itemValue < 0)
    {
        validationMessage.innerHTML = "must be a postive number";
    }
    else 
    { 
    loot.push({name: itemName, value: itemValue});
    validationMessage.innerHTML = "";
    lootName.value = "";
    lootNumber.value = "";
    renderLoot();
    }
};
splitButton.addEventListener("click", updateUI);