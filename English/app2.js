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

const dbRef = firebase.database().ref();

const usersRef = dbRef.child('update');
const udata = document.getElementById("data");

usersRef.on("child_added", snap => {
	let user = snap.val();

	//let $p = document.createElement("p");
	//$p.innerHTML = user.update;
	udata.innerHTML = user.update;
	
});


