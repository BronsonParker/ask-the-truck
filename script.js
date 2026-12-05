const proxyUrl = "https://proxy-key-rm1e.onrender.com/chat";

const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const statusText = document.getElementById("status");
const answer = document.getElementById("answer");

async function askTruck () {
    if(questionBox.value.trim() === "") {
        statusText.textContent = "Please ask a question first!";
        return;
    }

    answer.textContent = "";
    statusTest.textContent = "Thinking...";

    try {
           const response = await fetch(proxyUrl, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({message: questionBox.value})
    });

    const data = await response.json();
    console.log(data);

    if(!response.okay) {
        statusText.textContent = data.error;
    }

    statusText.textContent = "";

    answer.textContent = data.reply;

    } catch (error) {
        statusText.textContent = "Can't reach proxy server. Please try again in a minute."
    }

}

askButton.addEventListener("click", askTruck);