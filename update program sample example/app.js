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


var ref = firebase.database().ref('update');

ref.on("value", function(snapshot) {


   //console.log(snapshot.val());
var d = snapshot.val();


document.getElementById('data').innerHTML = d.update;


});