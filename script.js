//Playlists Objects
const booPlaylists = [
  {
    name: "Boo 1",
    createdIn: "May 2020",
    vibes: "Liminal",
    identifier: 1,
    description: 'Test 1.'
  },
  {
    name: "Boo 2",
    createdIn: "June 2020",
    vibes: "Deep Space",
    identifier: 2,
    description: 'Test 2.'
  },
  {
    name: "Boo 3",
    createdIn: "June 2020",
    vibes: "Palm Trees & Thoughts",
    identifier: 3,
    description: 'Test 3.'
  },
  {
    name: "Boo 4",
    createdIn: "June 2020",
    vibes: "Energy",
    identifier: 4,
    description: 'Test 4.'
  },
  {
    name: "Boo 5",
    createdIn: "July 2020",
    vibes: "Indie Electricity",
    identifier: 5,
    description: 'Test 5.'
  },
  {
    name: "Boo 6",
    createdIn: "July 2020",
    vibes: "Palm Trees & Thoughts",
    identifier: 6,
    description: 'Test 6.'
  },
  {
    name: "Boo 7",
    createdIn: "July 2020",
    vibes: "Indie Electricity",
    identifier: 7,
    description: 'Test 7.'
  },
  {
    name: "Boo 8",
    createdIn: "August 2020",
    vibes: "Energy",
    identifier: 8,
    description: 'Test 8.'
  },
  {
    name: "Boo 9",
    createdIn: "August 2020",
    vibes: "Liminal",
    identifier: 9,
    description: 'Test 9.'
  },
  {
    name: "Boo 10",
    createdIn: "September 2020",
    vibes: "Liminal",
    identifier: 10,
    description: 'Test 10.'
  },
  {
    name: "Boo 11",
    createdIn: "September 2020",
    vibes: "Energy",
    identifier: 11,
    description: 'Test 11.'
  },
  {
    name: "Boo 12",
    createdIn: "September 2020",
    vibes: "Indie Electricity",
    identifier: 12,
    description: 'Test 12.'
  },
  {
    name: "Boo 13",
    createdIn: "October 2020",
    vibes: "Indie Electricity",
    identifier: 13,
    description: 'Test 13.'
  },
  {
    name: "Boo 14",
    createdIn: "October 2020",
    vibes: "Reckoning",
    identifier: 14,
    description: 'Test 14.'
  },
  {
    name: "Boo 15",
    createdIn: "October 2020",
    vibes: "Indie Electricity",
    identifier: 15,
    description: 'Test 15.'
  },
  {
    name: "Boo 16",
    createdIn: "November 2020",
    vibes: "Liminal",
    identifier: 16,
    description: 'Test 16.'
  },
  {
    name: "Boo 17",
    createdIn: "November 2020",
    vibes: "Indie Electricity",
    identifier: 17,
    description: 'Test 17.'
  },
  {
    name: "Boo 18",
    createdIn: "November 2020",
    vibes: "Energy",
    identifier: 18,
    description: 'Test 18.'
  },
  {
    name: "Boo 19",
    createdIn: "November 2020",
    vibes: "Liminal",
    identifier: 19,
    description: 'Test 19.'
  },
  {
    name: "Boo 20",
    createdIn: "November 2020",
    vibes: "Energy",
    identifier: 20,
    description: 'Test 20.'
  },
  {
    name: "Boo 21",
    createdIn: "November 2020",
    vibes: "Deep Space",
    identifier: 21,
    description: 'Test 21.'
  },
  {
    name: "Boo 22",
    createdIn: "December 2020",
    vibes: "Indie Electricity",
    identifier: 22,
    description: 'Test 22.'
  },
  {
    name: "Boo 23",
    createdIn: "December 2020",
    vibes: "Energy",
    identifier: 23,
    description: 'Test 23.'
  },
  {
    name: "Boo 24",
    createdIn: "Decemeber 2020",
    vibes: "Liminal",
    identifier: 24,
    description: 'Test 24.'
  },
  {
    name: "Boo 25",
    createdIn: "December 2020",
    vibes: "Indie Electricity",
    identifier: 25,
    description: 'Test 25.'
  },
  {
    name: "Boo 26",
    createdIn: "Decemeber 2020",
    vibes: "Deep Space",
    identifier: 26,
    description: 'Test 26.'
  },
  {
    name: "Boo 27",
    createdIn: "Decemeber 2020",
    vibes: "Liminal",
    identifier: 27,
    description: 'Test 27.'
  },
  {
    name: "Boo 28",
    createdIn: "January 2021",
    vibes: "Chaos",
    identifier: 28,
    description: 'Test 28.'
  },
  {
    name: "Boo 29",
    createdIn: "January 2020",
    vibes: "Purity",
    identifier: 29,
    description: 'Test 29.'
  }
];


// Playlists Card Parts
const playlistName = document.getElementById("playlist-name")
const creationDate = document.getElementById("created-in")
const vibeOfPlaylist = document.getElementById("vibe")
const descriptionButtonSection = document.querySelector('.description-button-section')

// Modal Parts
const inquiryButton = document.getElementById("inquiryButton")
const modals = document.getElementsByClassName(".modal")
const generalModal = document.getElementById("generalModal")
const playlistModal = document.getElementById("playlistModal")
const generalCloseButton = document.getElementById("generalCloseButton")
const playlistCloseButton = document.getElementById("playlistCloseButton")

function openGeneralModal(){
  generalModal.style.display = "block";
}
function closeGeneralModal(){
  generalModal.style.display = "none";
}

function closePlaylistModal(){
  playlistModal.style.display = "none";
}

// The acutal functionality of  the website goes below here.
// This function will generate our playlist, and display it to the website.
function displayPlaylist() {
  // NEW Step Five: Create link button.
  function createButton(){
    if(document.getElementsByTagName('button').length < 3){
    // Create the button
    let descriptionButton = document.createElement('button')

    // Append the button
    descriptionButtonSection.append(descriptionButton)
    
    // Add text
    document.getElementsByTagName('button')[2].innerHTML = 'LEARN'

    // Add Identifiers
    descriptionButton.classList.add('large-button', 'white')
    document.getElementsByTagName('button')[2].id = 'learn'
    } else{
      ;
    }
  }

  createButton()

  // Button functionality
  let builtLearn = document.getElementsByTagName('button')[2]

  builtLearn.addEventListener("click", function(e){
    playlistModal.style.display = "block";
  })

  // Step One: Generate a number.
  let playlistNumber = Math.floor(Math.random() * 29);
  function generateNumber() {
    console.log(playlistNumber);
    return playlistNumber;
  }

  generateNumber();

  // Step Two: Use the number to call up a playlist.
  function fetchPlaylist() {
    if (playlistNumber == 0) {
      console.log("No playlist found.");
    } else {
      console.log(booPlaylists[Number(playlistNumber)]);
    }
    chosenPlaylist = booPlaylists[Number(playlistNumber)];
    return chosenPlaylist
  }

  fetchPlaylist();

  // Step Three: Display the playlist's information to the card.
  function updateCard(){
    // Constant components
    const playlistTitle = document.getElementById('playlist-title')
    const playlistDescription = document.getElementById('playlist-description')

    playlistName.innerHTML = String(chosenPlaylist.name)
    creationDate.innerHTML = String(chosenPlaylist.createdIn)
    vibeOfPlaylist.innerHTML = String(chosenPlaylist.vibes)
    playlistTitle.innerHTML = String(chosenPlaylist.name)
    playlistDescription.innerHTML = String(chosenPlaylist.description)
  }

  updateCard()

  // NEW Step Six: Shift parts of the UI seemlessly.
  function shiftCard(){
    // Animate the inquiry button
    inquiryButton.classList.add('raised')
    inquiryButton.innerHTML = 'RESET?'
    inquiryButton.classList.add('reset')
    // Add the general playlist button


  }
  shiftCard()
}

function resetWebsite(){
  if(inquiryButton.classList.contains('reset')){
  let resetButton = document.getElementsByClassName('reset')[0]
  let builtLearn = document.getElementsByTagName('button')[2]
    resetButton.innerHTML = '?'
    resetButton.classList.remove('raised', 'reset')
    playlistName.innerHTML = String('Playlist')
    creationDate.innerHTML = String('Created In')
    vibeOfPlaylist.innerHTML = String('Vibes')
    builtLearn.parentNode.removeChild(builtLearn)
  }
 else{
    inquiryButton.addEventListener("click", function(e){
      openGeneralModal()
})
}
}