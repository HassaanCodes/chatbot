

function getPrompt() {
    return document.getElementById("chat").value;
}

async function fetchData() {
    let prompt = getPrompt();
    let url = `http://127.0.0.1:5000?prompt=${prompt} Answer this briefly`;

    try {
        document.getElementById('chat').style.display = 'none';
        document.getElementById('label').innerHTML = 'Fetching Model Response';
        console.log("Sending Request");
        let response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`Response Status: ${response.status}`);
        }

        let data = await response.json();
        document.getElementById('label').innerHTML = 'Here is the model output';
        document.getElementById('chat').style.display = 'block';
        console.log(data.text)
        document.getElementById('chat').value = data.text;

    } catch (error) {
        console.log(error.message);
    }
}

