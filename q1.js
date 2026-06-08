

document.getElementById("convertBtn").addEventListener("click", function () {

    let amount = parseFloat(
        document.getElementById("amount").value
    );

    let base = document
        .getElementById("base")
        .value
        .toUpperCase();

    let target = document
        .getElementById("target")
        .value
        .toUpperCase();

    fetch(
        `https://api.frankfurter.dev/v1/latest?base=${base}&symbols=${target}`
    )

    .then(response => response.json())

    .then(data => {

        console.log(data);

      
        let rate = data.rates[target];

        if (rate === undefined) {

            document.getElementById("result").textContent =
                "Invalid currency";

            document.getElementById("date").textContent = "";

            return;
        }

        let convertedAmount = amount * rate;

        document.getElementById("result").textContent =
            `Amount ${amount} ${base} = ${convertedAmount.toFixed(2)} ${target}`;

        document.getElementById("date").textContent =
            `Rates as of ${data.date}`;
    })

    .catch(error => {

        document.getElementById("result").textContent =
            "Network Error";

        console.error(error);
    });
});





document.getElementById("loadRates").addEventListener("click", function () {

    let base = document
        .getElementById("tableBase")
        .value
        .toUpperCase();

    fetch(
        `https://api.frankfurter.dev/v1/latest?base=${base}`
    )

    .then(response => response.json())

    .then(data => {

        let tbody =
            document.querySelector("#ratesTable tbody");

        tbody.innerHTML = "";

        Object.entries(data.rates).forEach(([code, rate]) => {

            let row = document.createElement("tr");

            row.innerHTML = `
                <td>${code}</td>
                <td>${rate}</td>
            `;

            tbody.appendChild(row);
        });
    })

    .catch(error => {
        console.error(error);
    });

});