let commandParametersElem = document.getElementById("command-parameters");
let commandResultElem = document.getElementById("command-result");
function fetchCommand(parameterElem) {
    let postData = [];
    
    let challengeInputs = parameterElem.getElementsByClassName("challenge-input");
    let colorInputs = parameterElem.getElementsByClassName("color-input");
    let challengeCount = challengeInputs.length;
    
    // populate "postData"
    for (let i = 0; i < challengeCount; i++) {
        postData.push( {challenge: challengeInputs[i].value, color: colorInputs[i].value} );
    }
    
    console.log(postData);
    
    $.ajax({
        type: "POST",
        url: "Home/GenerateCommand",
        data: JSON.stringify(postData),
        contentType: "application/json; charset=UTF-8",
        dataType: "text",
        success: function (response) {
            commandResultElem.innerHTML = response; 
        },
        error: function (jqXHR, textStatus, errorThrown) { 
            console.log("Error: " + errorThrown);
            console.log("HTTP Status: " + jqXHR.status + "; Error Text: " + jqXHR.responseText); // Display error message 
        } 
    });
}