// Initialize Firebase (ADD YOUR OWN DATA)
var config = {
  apiKey: "AIzaSyCvkp_ahvY2hHQvt4757AAEKX2S7xZ9el8",
  authDomain: "the-planetary-system-57a26.firebaseapp.com",
  databaseURL: "https://the-planetary-system-57a26-default-rtdb.firebaseio.com/",
  projectId: "the-planetary-system-57a26",
  storageBucket: "the-planetary-system-57a26.appspot.com",
  messagingSenderId: "G-2KLYBMQL60"
};
firebase.initializeApp(config);

// Reference messages collection
var updateRef = firebase.database().ref('update');

// Listen for form submit
document.getElementById('updateForm').addEventListener('submit', submitForm);

// Submit form
function submitForm(e){
  e.preventDefault();

  // Get values
  
  var update = getInputVal('update');

  // Save message
  saveUpdate(update);

  // Show alert
  //document.querySelector('.alert').style.display = 'block';

  // Hide alert after 3 seconds
 // setTimeout(function(){
 //   document.querySelector('.alert').style.display = 'none';
 // },3000);

  // Clear form
  document.getElementById('updateForm').reset();
}

// Function to get get form values
function getInputVal(id){
  return document.getElementById(id).value;
}

// Save message to firebase
function saveUpdate(update){
  var newUpdateRef = updateRef.push();
  newUpdateRef.set({
    update:update
  });
}


 