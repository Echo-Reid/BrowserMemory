const FavoriteCreature = document.getElementById('creature');
const FavoriteCreaturePowerLevel = document.getElementById('powerLevel');
const addButton = document.getElementById('save');
const removeButton = document.getElementById('clear');
const loadButton = document.getElementById('load');



addButton.addEventListener('click', function() //When to button to add loot is clicked
{
    let fullCreature = { name: FavoriteCreature.value, powerlevel: FavoriteCreaturePowerLevel.value};
    localStorage.setItem("creature", JSON.stringify(fullCreature));
});

loadButton.addEventListener('click', function() //When to button to add loot is clicked
{
    rebuiltObject = JSON.parse(localStorage.getItem("creature"));
    FavoriteCreature.value = rebuiltObject.name;
    FavoriteCreaturePowerLevel.value = rebuiltObject.powerlevel;
});

removeButton.addEventListener('click', function() //When to button to add loot is clicked
{
    localStorage.removeItem("creature")
});

document.addEventListener("DOMContentLoaded", loadFromStorage)

function loadFromStorage()
{
    rebuiltObject = JSON.parse(localStorage.getItem("creature"));
    FavoriteCreature.value = rebuiltObject.name;
    FavoriteCreaturePowerLevel.value = rebuiltObject.powerlevel;
}