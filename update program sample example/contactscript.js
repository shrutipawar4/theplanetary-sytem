// Initialize Firebase (ADD YOUR OWN DATA)
var config = {
  apiKey: "AIzaSyDkSFkwtvLOj3ivbevb5wSg2nDochM_09M",
  authDomain: "testdemo-f0aaa.firebaseapp.com",
  databaseURL: "https://testdemo-f0aaa-default-rtdb.firebaseio.com/",
  projectId: "testdemo-f0aaa",
  storageBucket: "testdemo-f0aaa.appspot.com",
  messagingSenderId: "873773319483"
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


 