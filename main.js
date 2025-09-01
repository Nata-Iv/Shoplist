import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
import {
  getDatabase,
  ref,
  push,
  onValue,
  remove,
  update,
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-database.js";

const firebaseConfig = {
  databaseURL:
    "https://shop-list-4bcbd-default-rtdb.europe-west1.firebasedatabase.app/",
};
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const referenceInDb = ref(database, "itemsList");

const itemInput = document.getElementById("item-input");
const addButton = document.getElementById("add-button");
const deleteAllButton = document.getElementById("delete-all-button");
const itemsList = document.getElementById("items-list");

let pressTimer;
let touchStartX = 0;

onValue(referenceInDb, function (snapshot) {
  if (snapshot.exists()) {
    const snapshotValues = snapshot.val();
    const items = Object.entries(snapshotValues);
    render(items);
  }
});

addButton.addEventListener("click", function () {
  const item = itemInput.value.trim();
  if (item) {
    push(referenceInDb, item);
    itemInput.value = "";
    itemInput.focus();
  }
});

function render(items) {
  itemsList.innerHTML = "";
  items.forEach(([id, el]) => {
    const shopItemBtn = document.createElement("button");
    shopItemBtn.className = "item";
    shopItemBtn.dataset.id = id;
    shopItemBtn.textContent = el;
    itemsList.appendChild(shopItemBtn);
  });
}

deleteAllButton.addEventListener("touchstart", function () {
  pressTimer = setTimeout(() => {
    remove(referenceInDb);
    itemsList.innerHTML = "";
  }, 600);
});

deleteAllButton.addEventListener("touchend", function () {
  clearTimeout(pressTimer);
});

deleteAllButton.addEventListener("touchmove", function () {
  clearTimeout(pressTimer);
});

itemsList.addEventListener("touchstart", function (event) {
  if (event.target.classList.contains("item")) {
    touchStartX = event.changedTouches[0].screenX;
  }
});

itemsList.addEventListener("touchend", function (event) {
  if (event.target.classList.contains("item")) {
    let touchEndX = event.changedTouches[0].screenX;
    handleSwipe(event, touchStartX, touchEndX);
  }
});

function handleSwipe(event, startX, endX) {
  const id = event.target.dataset.id;
  const movement = endX - startX;
  if (Math.abs(movement) > 50) {
    remove(ref(database, `itemsList/${id}`));
    event.target.remove();
  }
}
