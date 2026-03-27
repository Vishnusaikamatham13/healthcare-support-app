document.getElementById("form").addEventListener("submit", function(e) {
  e.preventDefault();

  let message = document.querySelector("textarea").value.toLowerCase();
  let response = "";
  let responseElement = document.getElementById("response");

  if (message.includes("emergency")) {
    response = "🚑 Emergency detected! Our medical team will contact you immediately.";
    responseElement.style.color = "red";
  } 
  else if (message.includes("help")) {
    response = "🤝 Our support team will reach out to assist you soon.";
    responseElement.style.color = "green";
  } 
  else if (message.includes("volunteer")) {
    response = "🙏 Thank you for volunteering! We will connect with you shortly.";
    responseElement.style.color = "green";
  } 
  else if (message.trim() === "") {
    response = "⚠️ Please enter your issue before submitting.";
    responseElement.style.color = "orange";
  } 
  else {
    response = "✅ Your request has been received. We will get back to you soon.";
    responseElement.style.color = "green";
  }

  responseElement.innerText = response;

  // 🔥 Form reset (ikkada add ayyindi)
  document.getElementById("form").reset();
});