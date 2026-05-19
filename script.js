function checkInfo() {
  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;

  if (name !== "" && age >= 10) {
    document.getElementById("screen1").classList.add("hidden");
    document.getElementById("screen2").classList.remove("hidden");
  } else {
    document.getElementById("error").innerText =
      "Vui lòng nhập đúng thông tin!";
  }
}

let random = Math.floor(Math.random() * 5) + 1;

function playGame() {
  let guess = Number(document.getElementById("guess").value);

  if (guess === random) {
    document.getElementById("gameResult").innerText = "Bạn thắng rồi!";

    setTimeout(() => {
      document.getElementById("screen2").classList.add("hidden");

      document.getElementById("screen3").classList.remove("hidden");
    }, 1500);
  } else {
    document.getElementById("gameResult").innerText = "Sai rồi, thử lại!";
  }
}

function nextScreen() {
  document.getElementById("screen3").classList.add("hidden");

  document.getElementById("screen4").classList.remove("hidden");
}
