// Constants
const challengeCardList = document.getElementById("challenge-card-list");

const commandParametersElem = document.getElementById("command-parameters");
const commandResultElem = document.getElementById("command-result");
const fetchCommandButtonElem = document.getElementById("fetch-command-btn");
const outputPanelListElem = document.getElementsByClassName("output-panel-list")[0];

const minecraftColors = [
    "white", "black", "dark_blue", "dark_green", "dark_aqua", "dark_red", "dark_purple", 
    "gold", "gray", "dark_gray", "blue", "green", "aqua", "red", "light_purple", "yellow"];

window.onload = function () {
    // Add all the Minecraft colors on page load
    populateColors();
    
    challengeCardList.addEventListener("change", function (event) {
        console.log("card list changed");
    })

    document.getElementById("copy-btn").addEventListener("click", function (event) {
        copyToClipboard(commandResultElem.value);
    });
    
    // Output box tabs 
    let tabs = document.getElementsByClassName("output-header")[0].children;
    for (let i = 0; i < tabs.length; i++) {
        tabs[i].addEventListener("click", function (event) {
            for (let j = 0; j < tabs.length; j++) {
                let currentPanel = outputPanelListElem.children[j];

                // hide all panels but the one that corresponds with the tab
                if (j === i) {
                    currentPanel.hidden = false;
                    tabs[j].classList.add("tab-selected");
                }
                else {
                    currentPanel.hidden = true;
                    tabs[j].classList.remove("tab-selected");
                }
            }
        });
    }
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
    // remove disabled-btn from the delete button
    challengeCardList.children[0].getElementsByClassName("delete-btn")[0]
        .classList.remove("disabled-btn");
    
    const original = challengeCardList.children[ challengeCardList.children.length-1 ];
    const originalColorIndex = original.getElementsByClassName("color-input")[0].selectedIndex;
    
    const card = original.cloneNode(true);
    card.getElementsByClassName("challenge-input")[0].value = "";
    card.getElementsByClassName("color-input")[0].selectedIndex = originalColorIndex;
    
    challengeCardList.appendChild(card);

}

function moveChallenge(buttonElem, direction) {
    const thisCard = buttonElem.parentElement.parentElement.parentElement.parentElement;
    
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

function deleteChallenge(buttonElem) {
    // if there is only 1 element, do not delete it
    if (challengeCardList.children.length <= 1) {
        return;
    }
    
    const thisCard = buttonElem.parentElement.parentElement.parentElement.parentElement;
    
    thisCard.remove();
    
    if (challengeCardList.children.length == 1) {
        challengeCardList.children[0].getElementsByClassName("delete-btn")[0]
            .classList.add("disabled-btn");
    }
}

function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text);
    }
    else {
        let textArea = document.createElement("textarea");
        textArea.value = text;
        
        textArea.style.top = "0";
        textArea.style.left = "0";
        textArea.style.position = "fixed";

        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            document.execCommand('copy');
        } catch (error) {
            console.log("Copy error: " + error);
        }
        
        document.body.removeChild(textArea);
    }
    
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
            commandResultElem.value = "Loading . . .";
            // hide button while loading
            fetchCommandButtonElem.disabled = true;
        },
        success: function (response) {
            commandResultElem.value = response; 
        },
        complete: function () {
            // Something after data is sent (like hiding loading icon)   
            fetchCommandButtonElem.disabled = false;
        },
        error: function (jqXHR, textStatus, errorThrown) {
            if (errorThrown == "timeout")
                commandResultElem.value = "Error: Timed out";
            else
                commandResultElem.value = "An Error Occurred. Please try again later";
            
            console.log("Error: " + errorThrown);
            console.log("HTTP Status: " + jqXHR.status + "; Error Text: " + jqXHR.responseText); // Display error message 
        } 
    });
}