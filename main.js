// import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
// import {
//   getDatabase,
//   ref,
//   push,
//   onValue,
//   remove,
//   update,
// } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-database.js";

// const firebaseConfig = {
//   databaseURL:
//     "https://choreslist-app-1902e-default-rtdb.europe-west1.firebasedatabase.app/",
// };
// const app = initializeApp(firebaseConfig);
// const database = getDatabase(app);
// const referenceInDb = ref(database, "choreslist");

const choreInput = document.getElementById("chore-input");
const addButton = document.getElementById("add-button");
const deleteAllButton = document.getElementById("delete-all-button");
const choresList = document.getElementById("chores-list");

// onValue(referenceInDb, function (snapshot) {
//   if (snapshot.exists()) {
//     const snapshotValues = snapshot.val();
//     const chores = Object.entries(snapshotValues);
//     render(chores);
//   }
// });

addButton.addEventListener("click", function () {
  const chore = choreInput.value.trim();
  if (chore) {
    push(referenceInDb, { text: chore, done: false });
    choreInput.value = "";
  }
});

function render(list) {
  let choreLi = "";
  list.forEach(([id, value]) => {
    choreLi += `<li>
        <span class="chore-text ${value.done ? "done" : ""}"  >${
      value.text
    }</span>
        <input type="checkbox" data-id="${id}" class="chore-checkbox" 
        ${value.done ? "checked" : ""} />
        <button class="chore-btn-delete" data-id="${id}">X</button>
    </li>`;
  });
  choresList.innerHTML = choreLi;
}

// deleteAllButton.addEventListener("dblclick", function () {
//   remove(referenceInDb);
//   choresList.innerHTML = "";
// });

// choresList.addEventListener("click", function (event) {
//   const id = event.target.dataset.id;
//   if (event.target.classList.contains("chore-btn-delete")) {
//     remove(ref(database, "choreslist/" + id));
//   } else if (event.target.classList.contains("chore-checkbox")) {
//     update(ref(database, "choreslist/" + id), { done: event.target.checked });
//   }
// });
