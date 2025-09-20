const users = {
  "Pagal": "Pagal Ho",
  "Divyam": "Secret123",
  "Admin": "Admin@123",
  "Guest": "Welcome",
  "Skibidi": "Savagesubba@12",
  "Soyam": "Soyam05",
  "Udayan": "#Udayan",
  "Sai Prasad": "Sai@2007",
  "Sorree": "Sorree07",
  "tusumams": "Tusumams@7699",
  "Ankit": "@Ank._.g31",
  "babaadam": "0987",
  "Ashwin": "Thatal82",
  "Dipendra": "Dipendra@07",
  "Shanmukh": "Shanmukh10",
  "Sujjwal": "Sujjwal07",
  "Bishwa": "Bishwa091",
  "Mausam": "Mausam21"
};

const unlockBtn = document.getElementById("unlockBtn");
const userIdInput = document.getElementById("userIdInput");
const passwordInput = document.getElementById("passwordInput");
const lockScreen = document.getElementById("lockScreen");
const appContent = document.getElementById("appContent");
const errorMsg = document.getElementById("errorMsg");

function unlock() {
  const userId = userIdInput.value.trim();
  const password = passwordInput.value.trim();
  if (users[userId] && users[userId] === password) {
    lockScreen.style.display = "none";
    appContent.style.display = "block";
  } else {
    errorMsg.style.display = "block";
    setTimeout(() => errorMsg.style.display = "none", 2000);
    passwordInput.value = "";
  }
}
unlockBtn.addEventListener("click", unlock);
[userIdInput, passwordInput].forEach(input => {
  input.addEventListener("keypress", (e) => { if (e.key === "Enter") unlock(); });
});

// Popup handling
var mpopup = document.getElementById('mpopupBox');
var mpLink = document.getElementById("mpopupLink");
var close = document.getElementsByClassName("close")[0];
mpLink.onclick = () => mpopup.style.display = "block";
close.onclick = () => mpopup.style.display = "none";
window.onclick = (event) => { if (event.target == mpopup) mpopup.style.display = "none"; };
