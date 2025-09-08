document.addEventListener("DOMContentLoaded", () => {
  const from = document.getElementById("from");
  const to = document.getElementById("to");
  const result = document.getElementById("result");

  // Load currency list from backend
  fetch("convert.php?symbols=1")
    .then(res => res.json())
    .then(data => {
      for (let key in data.symbols) {
        from.innerHTML += `<option value="${key}">${key}</option>`;
        to.innerHTML += `<option value="${key}">${key}</option>`;
      }
      from.value = "USD";
      to.value = "INR";
    });

  // Conversion
  document.getElementById("convertBtn").addEventListener("click", () => {
    const amount = document.getElementById("amount").value;
    fetch(`convert.php?from=${from.value}&to=${to.value}&amount=${amount}`)
      .then(res => res.json())
      .then(data => {
        if (data.result) {
          result.innerText = `${amount} ${from.value} = ${data.result.toFixed(2)} ${to.value}`;
        } else {
          result.innerText = "Error converting currency.";
        }
      });
  });
});
