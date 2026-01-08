function sendMessage() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  fetch("http://localhost:3000/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, email, message })
  })
  .then(response => response.json())
  .then(data => {
    document.getElementById("response").innerText = data.message;
  })
  .catch(error => {
    console.error("Error:", error);
  });
}

document.getElementById("sendBtn").addEventListener("click", sendMessage);
