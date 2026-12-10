
// Copy
const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');

$(document).ready(function() {
});

// typewriter effect
function openLetter() {
  console.log(envelope);
  envelope.classList.add('open');

    setTimeout(() => {
      letter.classList.toggle('open');
      envelope.classList.toggle('hide');
    }, 3000);
}

// Play audio
function playAudio(file) {
  const audioPlayer = document.getElementById('audioPlayer');
  audioPlayer.src = file; // Set the source to the selected file
  audioPlayer.style.display = 'block'; // Display the audio controls if hidden
  audioPlayer.play(); // Play the audio
}