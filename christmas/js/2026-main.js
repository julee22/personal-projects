
// Copy
const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const dresscode = document.getElementById('dresscode');

$(document).ready(function() {
  playAudio("sound/bells.mp3");
});

// typewriter effect
function openLetter() {
  playAudio("sound/jingle-bells.mp3");
  console.log(envelope);
  envelope.classList.add('open');

    setTimeout(() => {
      letter.classList.toggle('open');
      envelope.classList.toggle('hide');
    }, 3000);
}

function switchLetters(id) {
  console.log("switchLetters called with id:", id);
  if (dresscode.classList.contains('inactive')) {
    dresscode.classList.remove('inactive');
    dresscode.classList.add('open');
  }

  switch (id) {
    // Switch to letter
    case 'letter':
      dresscode.classList.add('switch-animation');
      letter.classList.remove('switch-animation');
      break;
    // Switch to dresscode
    case 'dresscode':
      letter.classList.add('switch-animation');
      dresscode.classList.remove('switch-animation');
      break;
    default:
      break;
  }
  // selectedLetter.classList.add('open');
}

// Play audio
function playAudio(file) {
  const audioPlayer = document.getElementById('audioPlayer');
  audioPlayer.src = file; // Set the source to the selected file
  audioPlayer.style.display = 'block'; // Display the audio controls if hidden
  audioPlayer.play(); // Play the audio
}