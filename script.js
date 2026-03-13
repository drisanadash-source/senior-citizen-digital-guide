const guides = {

upi: `
<h2>How to Make Digital Payments</h2>
<ol>
<li>Open your payment app (Google Pay, PhonePe, Paytm, etc.).</li>
<li>Select <b>Send Money</b> or <b>Pay</b>.</li>
<li>Enter the receiver’s UPI ID or scan their QR code.</li>
<li>Enter the amount you want to send.</li>
<li>Check the name of the receiver carefully.</li>
<li>Enter your UPI PIN to confirm the payment.</li>
<li>Wait for the success message before closing the app.</li>
</ol>
<p><b>Tip:</b> Never share your UPI PIN with anyone.</p>
`,

whatsapp: `
<h2>How to Use WhatsApp</h2>
<ol>
<li>Download WhatsApp from the Play Store or App Store.</li>
<li>Open the app and verify your phone number.</li>
<li>Add contacts from your phone.</li>
<li>Tap a contact to start chatting.</li>
<li>You can send text, photos, voice messages, or documents.</li>
<li>Use the call button to make voice or video calls.</li>
<li>Create groups to chat with multiple people.</li>
</ol>
<p><b>Safety Tip:</b> Do not click unknown links sent by strangers.</p>
`,

booking: `
<h2>How to Book Tickets Online</h2>
<ol>
<li>Visit a trusted website or app (IRCTC, airline website, bus apps).</li>
<li>Create an account or log in.</li>
<li>Select your travel location and date.</li>
<li>Choose the available train, bus, or flight.</li>
<li>Enter passenger details carefully.</li>
<li>Make payment using UPI, card, or net banking.</li>
<li>Download or screenshot your ticket confirmation.</li>
</ol>
<p><b>Tip:</b> Always book tickets from official or trusted websites.</p>
`,

scam: `
<h2>How to Avoid Online Scams</h2>
<ul>
<li>Never share OTP, passwords, or bank PIN with anyone.</li>
<li>Do not trust messages saying you won a lottery or prize.</li>
<li>Be careful of fake job offers asking for money.</li>
<li>Check the website URL before entering personal details.</li>
<li>Avoid clicking suspicious links sent through SMS or WhatsApp.</li>
<li>If someone calls claiming to be from the bank, do not share information.</li>
</ul>
<p><b>If you suspect fraud in India:</b> Call the Cyber Crime helpline <b>1930</b>.</p>
`
};


function showGuide(topic){
    document.getElementById("guide-content").innerHTML =guides[topic];
    //here 4 buttons will be replaced by guides 
}

document.getElementById("searchInput").addEventListener("keyup",function(){
    const value = this.value.toLowerCase();
    const buttons= document.querySelectorAll("#guide-content button");
     buttons.forEach(button =>{
        if(button.innerText.toLowerCase().includes(value)){
            button.style.display = "inline-block";
        }else{
            button.style.display = "none";
        }
     });
});
function darkMode(){
    document.body.classList.toggle("dark");
}
function textToSpeech(){
    const text = document.body.innerText;
    const speech = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(speech);
}