import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword,signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getDatabase,ref, set,onChildAdded,remove } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAockDqbPWsOWkofhS7eEvmE0Xbnvg3BQU",
  authDomain: "fir-authentication-fd2f8.firebaseapp.com",
  projectId: "fir-authentication-fd2f8",
  storageBucket: "fir-authentication-fd2f8.firebasestorage.app",
  messagingSenderId: "571874472444",
  appId: "1:571874472444:web:8c41c0d7dca413df2d4279",
  measurementId: "G-M00LCM4C9C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);
getAnalytics(app);

// ✅ Sign Up Function
window.signUp = async function (e) {
  e.preventDefault(); 
  
  const name = document.getElementById("username").value.trim();
  const email = document.getElementById("signup-email").value.trim();
  const password = document.getElementById("signup-password").value.trim();

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email,password);
    const user = userCredential.user;

    localStorage.setItem("username", name); // Store username in local storage
    console.log("✅ User signed up:", user);
    alert("Sign up successful!");
  } catch (error) {
    console.log("❌ Sign up error:", error.message);
    alert("Sign up failed: " + error.message);
  }
};


// ✅ Log In Function
window.Login = async function (e) {
  e.preventDefault(); 
  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value.trim();
  console.log("Logging in with email:", email, password);

  try{
    const loginuser = await signInWithEmailAndPassword(auth, email, password);
    const user = loginuser.user;
    console.log("✅ User logged in:", user);
    alert("Log in successful!");
    window.location.href = "Todo.html"; // Redirecting to a pg after successful login

  }catch (error) {
    console.log("❌ Log in error:", error.message);
    alert("Log in failed: " + error.message);
  }
}


//TO DO
var Todolistref = ref(database, "Todolist");
onChildAdded(Todolistref, (data) => {
  var todo = data.val();
    console.log("New todo added:", todo);

  var li = document.createElement("li");
  li.textContent = todo.val;
  //EDit button
  var editButton = document.createElement("button");
  var edittext = document.createTextNode("Edit");
  editButton.appendChild(edittext);
  editButton.onclick=()=>Edittodo(todo.id,li);

  // Delete button
  var deleteButton = document.createElement("button");
  var deletetext = document.createTextNode("Delete");
  deleteButton.appendChild(deletetext);
deleteButton.onclick = () => deletesingle(todo.id);

  // Append buttons to the list item
  li.appendChild(editButton);
  li.appendChild(deleteButton);
  document.getElementById("todo-data").appendChild(li);
})



window.Addtodo = ()=> {
  var todo_input= document.getElementById("todo-input");
  if (!todo_input.value.trim()) {
    alert("Please enter a todo item.");
    return;
  }
var id =Date.now().toString();
var obj ={
  val:
    todo_input.value,
  id: id
  }


set(ref(database, `Todolist/${id}`), obj)
todo_input.value = "";
}



window.deleteAll = () => {

  document.getElementById("todo-data").innerHTML = "";
  remove(ref(database, "Todolist"))
  alert("All todos deleted successfully!");
}

window.deletesingle = (id) => {
  remove(ref(database, `Todolist/${id}`))
      alert("Todo deleted successfully!");



    
    }

window.Edittodo = (id,element) => {
  var newtodo = prompt("Enter new todo item:", element.textContent.replace("EditDelete", "").trim());
  if (newtodo) {
    set(ref(database, `Todolist/${id}`), { val: newtodo, id: id })
      .then(() => {
        element.firstChild.nodeValue = newtodo; // Update the text content of the list item
        alert("Todo updated successfully!");
      })
      .catch((error) => {
        console.error("Error updating todo:", error);
        alert("Failed to update todo: " + error.message);
      });
  }


}


window.logout = () => {
  auth.signOut().then(() => {
    console.log("User signed out successfully.");
    alert("Logged out successfully!");
    window.location.href = "index.html"; // Redirect to login page after logout
  }).catch((error) => {
    console.error("Error signing out:", error);
    alert("Logout failed: " + error.message);
  });
}


//for showing username in todo page
auth.onAuthStateChanged(user => {
  if (user) {
    // If stored a username manually
    const name = localStorage.getItem("username") || user.email;
    document.getElementById("username-placeholder").textContent = name;
  }
});

// For the welcome message
window.onload = () => {
  const username = localStorage.getItem("username") || "User";
  document.getElementById("username-placeholder").textContent = username;
};
