const textOutput = document.getElementById('textOutput');

function startListening() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = 'en-IN';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.start();

  recognition.onresult = function (event) {
    const transcript = event.results[0][0].transcript;
    textOutput.value += transcript + '\n';
  };

  recognition.onerror = function (event) {
    alert('Error: ' + event.error);
  };
}