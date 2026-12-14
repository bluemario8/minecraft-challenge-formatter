// Constants
const challengeCardListElem = document.getElementById("challenge-card-list");
const commandParametersElem = document.getElementById("command-parameters");

const outputPanelListElem = document.getElementsByClassName("output-panel-list")[0];

const commandResultElem = document.getElementById("command-result");
const commandParametersChangedElem = document.getElementById("command-parameters-changed");
const fetchCommandBtnElem = document.getElementById("fetch-command-btn");
const scoreboardVisualizerTabElem = document.getElementById("scoreboard-visualizer-tab");
const commandVisualizerElem = document.getElementById("command-visualizer");

const changeEvent = new Event('change');

const minecraftColors = [
    "white", "black", "dark_blue", "dark_green", "dark_aqua", "dark_red", "dark_purple", 
    "gold", "gray", "dark_gray", "blue", "green", "aqua", "red", "light_purple", "yellow"];

window.onload = function () {
    // Add all the Minecraft colors on page load
    populateColors();

    document.getElementById("copy-btn").addEventListener("click", function (event) {
        copyToClipboard(commandResultElem.value);
    });

    challengeCardListElem.addEventListener("change", function (event) {
        if (scoreboardVisualizerTabElem.classList.contains("active")) {
            updateScoreboardVisualizer();
        }
        // unhide "Parameters Changed" hint
        if (commandResultElem.value !== "") {
            commandParametersChangedElem.hidden = false;
        }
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
                    tabs[j].classList.add("active");
                }
                else {
                    currentPanel.hidden = true;
                    tabs[j].classList.remove("active");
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
    challengeCardListElem.children[0].getElementsByClassName("delete-btn")[0]
        .classList.remove("disabled-btn");
    
    const original = challengeCardListElem.children[ challengeCardListElem.children.length-1 ];
    const originalColorIndex = original.getElementsByClassName("color-input")[0].selectedIndex;
    
    const card = original.cloneNode(true);
    card.getElementsByClassName("challenge-input")[0].value = "";
    card.getElementsByClassName("color-input")[0].selectedIndex = originalColorIndex;
    
    challengeCardListElem.appendChild(card);
    // trigger onchange event to update scoreboard visualizer
    challengeCardListElem.dispatchEvent(changeEvent);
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
    
    challengeCardListElem.insertBefore(nextCard, firstCard);
    // trigger onchange event to update scoreboard visualizer
    challengeCardListElem.dispatchEvent(changeEvent);
}

function deleteChallenge(buttonElem) {
    // if there is only 1 element, do not delete it
    if (challengeCardListElem.children.length <= 1) {
        return;
    }
    
    const thisCard = buttonElem.parentElement.parentElement.parentElement.parentElement;
    
    thisCard.remove();
    
    if (challengeCardListElem.children.length === 1) {
        challengeCardListElem.children[0].getElementsByClassName("delete-btn")[0]
            .classList.add("disabled-btn");
    }
    // trigger onchange event to update scoreboard visualizer
    challengeCardListElem.dispatchEvent(changeEvent);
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
            fetchCommandBtnElem.disabled = true;
            
            commandParametersChangedElem.hidden = true;
        },
        success: function (response) {
            commandResultElem.value = response; 
        },
        complete: function () {
            // Something after data is sent (like hiding loading icon)   
            fetchCommandBtnElem.disabled = false;
        },
        error: function (jqXHR, textStatus, errorThrown) {
            if (errorThrown === "timeout")
                commandResultElem.value = "Error: Timed out";
            else
                commandResultElem.value = "An Error Occurred. Please try again later";
            
            console.log("Error: " + errorThrown);
            console.log("HTTP Status: " + jqXHR.status + "; Error Text: " + jqXHR.responseText); // Display error message 
        } 
    });
}

function updateScoreboardVisualizer() {
    let scoreboardHtml = "<p>Challenge</p>";
    
    for (const challengeCard of challengeCardListElem.children) {
        let p = document.createElement("p");
        p.textContent = challengeCard.getElementsByClassName("challenge-input")[0].value;
        let color = challengeCard.getElementsByClassName("color-input")[0].value.replace("_", "-");
        p.style.setProperty(`color`, `var(--minecraft-${color}`);
        scoreboardHtml += p.outerHTML;
    }
    
    commandVisualizerElem.innerHTML = scoreboardHtml;
}