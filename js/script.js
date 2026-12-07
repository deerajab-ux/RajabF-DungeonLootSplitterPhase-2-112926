//array and getelement from html 
const loot = [];

const partyMembers = document.getElementById("partymembers");

const lootName = document.getElementById("LootName");

const lootNumber = document.getElementById("lootValue");

const addLootButton = document.getElementById("addlootButton");

const validationMessage = document.getElementById("validationMessage");

const splitButton = document.getElementById("splitButton");

const noLootMessage = document.getElementById("noLootMessage");

const listTotalRow = document.getElementById("listTotalRow");

const splitResults = document.getElementById("splitResults");

const splitTotal = document.getElementById("splitTotal");

const lootPerMember = document.getElementById("lootPerMember");

const splitMessage = document.getElementById("splitMessage");

const lootQuantity = document.getElementById("lootQuantity");

const lootRows = document.getElementById("lootRows");

const totalLoot = document.getElementById("totalLoot");


// updateUI now takes the job of render, calculating, and splitting the loot or lists.
// it also aks if the user has permission to split or hide sections that not yet availabel to the user
function updateUI()
{
    const members = Number(partyMembers.value);
    let partyValid = false; 
    let totalValue = 0;
    let perMember = 0;

    lootRows.innerHTML = "";

    for (let i = 0; i < loot.length; i++)
    {
        totalValue += loot[i].value * loot[i].quantity;
    }

    for (let i = 0; i < loot.length; i++) {


    const row = document.createElement("div");
    row.className = "loot-row";

    const nameCell = document.createElement("div");
    nameCell.className = "loot-cell";
    nameCell.innerText = loot[i].name;

    const valueCell = document.createElement("div");
    valueCell.className = "loot-cell";
    valueCell.innerText = loot[i].value.toFixed(2);

    const quantityCell = document.createElement("div");
    quantityCell.className = "loot-cell";
    quantityCell.innerText = loot[i].quantity;

    const actionCell = document.createElement("div");
    actionCell.className = "loot-cell loot-actions";

    const removeBtn = document.createElement("button");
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

    if (Number.isInteger(members) && members >= 1)
    {
        partyValid = true;
    }

    if (partyValid && loot.length > 0)
    {
        perMember = totalValue / members;
    }

    if (partyValid && loot.length > 0)
    {
        splitButton.disabled = false;
    }
    else 
    {
        splitButton.disabled = true;
    }

    if (loot.length === 0)
    {
        noLootMessage.classList.remove("hidden");
        listTotalRow.classList.add("hidden");
    }
    else 
    {
        noLootMessage.classList.add("hidden");
        listTotalRow.classList.remove("hidden");
    }
    if (partyValid && loot.length > 0)
    {
        splitResults.classList.remove("hidden");
    }
    else 
    {
        splitResults.classList.add("hidden");
    }
    totalLoot.innerText = totalValue.toFixed(2);
    splitTotal.innerText = totalValue.toFixed(2);
    lootPerMember.innerText = perMember.toFixed(2);



}
//removeloot() allows the user to choose an added loot to remove 
function removeLoot(index)
{
    loot.splice(index,1);
    updateUI();
}
//addloot() still hosts the same as phase 1, asking if the user can be allowed to enter soemthing as a loot 
function addLoot()
{
    const itemName = lootName.value;
    const itemValue = Number(lootNumber.value);
    const itemQuantity = Number(lootQuantity.value);

    if (itemName === "" )
    {
        validationMessage.innerHTML = "you need to enter an item name";
    }
    else if (lootNumber.value === "" || !Number.isFinite(itemValue))
    {
        validationMessage.innerHTML = "you need to enter a valid number";
    }
    else if (itemValue < 0)
    {
        validationMessage.innerHTML = "must be a positive number";
    }
    else if (lootQuantity.value === "" || !Number.isInteger(itemQuantity) || itemQuantity < 1)
    {
        validationMessage.innerHTML = "Quantity must be a valid positive number";
    }
    else 
    { 
    loot.push({name: itemName, value: itemValue, quantity: itemQuantity});
    validationMessage.innerHTML = "";
    lootName.value = "";
    lootNumber.value = "";
    lootQuantity.value = "";
    updateUI();
    }
}

//updates the page if the event happens, in this case if the loot is added split or another party memebr is added
splitButton.addEventListener("click", updateUI);
addLootButton.addEventListener("click", addLoot);
partyMembers.addEventListener("input", updateUI);

updateUI();