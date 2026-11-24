// Constants
const challengeCardList = document.getElementById("challenge-card-list");

const commandParametersElem = document.getElementById("command-parameters");
const commandResultElem = document.getElementById("command-result");
const fetchCommandButtonElem = document.getElementById("fetch-command-btn");

const minecraftColors = [
    "white", "black", "dark_blue", "dark_green", "dark_aqua", "dark_red", "dark_purple", 
    "gold", "gray", "dark_gray", "blue", "green", "aqua", "red", "light_purple", "yellow"];

window.onload = function () {
    // Add all the Minecraft colors on page load
    populateColors();
}

function populateColors() {
    for (let color of minecraftColors) {
        let opt = document.createElement("option");
        opt.value = color;
        opt.innerHTML = color;
        
        for (let colorInput of document.getElementsByClassName("color-input")) {
            colorInput.append(opt);
        }
    }
}

function addChallenge() {
    const original = challengeCardList.children[ challengeCardList.children.length-1 ];
    const originalColorIndex = original.getElementsByClassName("color-input")[0].selectedIndex;
    
    const card = original.cloneNode(true);
    card.getElementsByClassName("color-input")[0].selectedIndex = originalColorIndex;
    
    challengeCardList.appendChild(card);
}

function moveChallenge(buttonElem, direction) {
    console.log(buttonElem);
    const thisCard = buttonElem.parentElement.parentElement;
    
    if ((direction === 1 && thisCard.nextElementSibling === null) ||
        (direction === -1 && thisCard.previousElementSibling === null) ||
        (direction !== 1 && direction !== -1)) {
        return; 
    }
    
    // put the cards in order to make swapping them easier
    let firstCard = null;
    let nextCard = null;
    
    if (direction === 1) {
        firstCard = thisCard;
        nextCard = thisCard.nextElementSibling;
    }
    else {
        firstCard = thisCard.previousElementSibling;
        nextCard = thisCard;
    }
    
    challengeCardList.insertBefore(nextCard, firstCard);
}

function fetchCommand(parameterElem) {
    let postData = [];
    
    const challengeInputs = parameterElem.getElementsByClassName("challenge-input");
    const colorInputs = parameterElem.getElementsByClassName("color-input");
    const challengeCount = challengeInputs.length;
    
    // populate "postData"
    for (let i = 0; i < challengeCount; i++) {
        postData.push( {challenge: challengeInputs[i].value, color: colorInputs[i].value} );
    }
    
    $.ajax({
        type: "POST",
        url: "Home/GenerateCommand",
        data: JSON.stringify(postData),
        contentType: "application/json; charset=UTF-8",
        dataType: "text",
        timeout: 5000,
        beforeSend: function () {
            // Loading...   
            commandResultElem.innerHTML = "Loading . . .";
            // hide button while loading
            fetchCommandButtonElem.disabled = true;
        },
        success: function (response) {
            commandResultElem.innerHTML = response; 
        },
        complete: function () {
            // Something after data is sent (like hiding loading icon)   
            fetchCommandButtonElem.disabled = false;
        },
        error: function (jqXHR, textStatus, errorThrown) {
            if (errorThrown == "timeout")
                commandResultElem.innerHTML = "Error: Timed out";
            else
                commandResultElem.innerHTML = "An Error Occurred. Please try again later";
            
            console.log("Error: " + errorThrown);
            console.log("HTTP Status: " + jqXHR.status + "; Error Text: " + jqXHR.responseText); // Display error message 
        } 
    });
}