// ======================
// LOGIN
// ======================

function login() {

    const password =

        document.getElementById(
            "password"
        ).value;

    if (password === "1234") {

        document.getElementById(
            "loginSection"
        ).style.display = "none";

        document.getElementById(
            "app"
        ).style.display = "block";

        loadTrades();

    } else {

        alert(
            "Wrong password"
        );

    }

}

// ======================
// SAVE TRADE
// ======================

function saveTrade() {

    const pair =
        document.getElementById("pair").value;

    const direction =
        document.getElementById("direction").value;

    const entry =
        document.getElementById("entry").value;

    const stoploss =
        document.getElementById("stoploss").value;

    const takeprofit =
        document.getElementById("takeprofit").value;

    const exit =
        document.getElementById("exit").value;

    const profit =
        document.getElementById("profit").value;

    const strategy =
        document.getElementById("strategy").value;

    // VALIDATION

    if (
        !pair ||
        !direction ||
        !entry ||
        !stoploss ||
        !takeprofit ||
        !exit ||
        !profit ||
        !strategy
    ) {

        alert(
            "Please fill all fields"
        );

        return;

    }

    const trade = {

        id: Date.now(),

        pair,

        direction,

        entry,

        stoploss,

        takeprofit,

        exit,

        profit,

        strategy,

        date:
            new Date().toLocaleDateString(),

        time:
            new Date().toLocaleTimeString()

    };

    // GET OLD TRADES

    const trades =

        JSON.parse(
            localStorage.getItem("trades")
        ) || [];

    // SAVE

    trades.push(trade);

    localStorage.setItem(

        "trades",

        JSON.stringify(trades)

    );

    // CLEAR FORM

    document.getElementById("pair").value = "";

    document.getElementById("direction").value = "";

    document.getElementById("entry").value = "";

    document.getElementById("stoploss").value = "";

    document.getElementById("takeprofit").value = "";

    document.getElementById("exit").value = "";

    document.getElementById("profit").value = "";

    document.getElementById("strategy").value = "";

    alert(
        "Trade Saved Successfully"
    );

    loadTrades();

}

// ======================
// RR CALCULATOR
// ======================

function calculateRR() {

    const entry =

        Number(
            document.getElementById(
                "entry"
            ).value
        );

    const stoploss =

        Number(
            document.getElementById(
                "stoploss"
            ).value
        );

    const takeprofit =

        Number(
            document.getElementById(
                "takeprofit"
            ).value
        );

    if (
        !entry ||
        !stoploss ||
        !takeprofit
    ) {

        return;

    }

    const risk =

        Math.abs(
            entry - stoploss
        );

    const reward =

        Math.abs(
            takeprofit - entry
        );

    const rr =

        (reward / risk)
        .toFixed(2);

    document.getElementById(
        "riskValue"
    ).innerText =

        `Risk: ${risk}`;

    document.getElementById(
        "rewardValue"
    ).innerText =

        `Reward: ${reward}`;

    document.getElementById(
        "rrValue"
    ).innerText =

        `RR Ratio: 1 : ${rr}`;

}

// ======================
// LOAD TRADES
// ======================

function loadTrades() {

    const trades =

        JSON.parse(
            localStorage.getItem("trades")
        ) || [];

    const tradesDiv =
        document.getElementById("trades");

    tradesDiv.innerHTML = "";

    // ANALYTICS

    let wins = 0;

    let losses = 0;

    trades.forEach((trade) => {

        if (
            Number(trade.profit) > 0
        ) {

            wins++;

        } else {

            losses++;

        }

    });

    const total =
        wins + losses;

    const winRate =

        total > 0

        ? (
            (wins / total) * 100
        ).toFixed(1)

        : 0;

    document.getElementById(
        "wins"
    ).innerText = `Wins: ${wins}`;

    document.getElementById(
        "losses"
    ).innerText = `Losses: ${losses}`;

    document.getElementById(
        "winrate"
    ).innerText =

        `Win Rate: ${winRate}%`;

    // NO TRADES

    if (trades.length === 0) {

        tradesDiv.innerHTML =

            "<p>No trades saved yet</p>";

        renderChart([]);

        return;

    }

    // DISPLAY TRADES

    trades.forEach((trade) => {

        const div =
            document.createElement("div");

        div.className =
            "trade-card";

        div.innerHTML = `

            <h3>${trade.pair}</h3>

            <p>${trade.direction}</p>

            <p>Profit: ${trade.profit}</p>

            <p>${trade.date}</p>

            <p>${trade.time}</p>

        `;

        // CLICKABLE

        div.onclick = () => {

            alert(

`PAIR: ${trade.pair}

DIRECTION: ${trade.direction}

ENTRY: ${trade.entry}

STOP LOSS: ${trade.stoploss}

TAKE PROFIT: ${trade.takeprofit}

EXIT: ${trade.exit}

PROFIT: ${trade.profit}

STRATEGY: ${trade.strategy}

DATE: ${trade.date}

TIME: ${trade.time}`

            );

        };

        tradesDiv.appendChild(div);

    });

    // RENDER CHART

    renderChart(trades);

}

// ======================
// EQUITY CURVE
// ======================

function renderChart(trades) {

    const ctx =

        document
            .getElementById("equityChart")
            .getContext("2d");

    if (window.myChart) {

        window.myChart.destroy();

    }

    let cumulative = 0;

    const equityData = [];

    const labels = [];

    trades.forEach((trade, index) => {

        cumulative +=
            Number(trade.profit);

        equityData.push(cumulative);

        labels.push(
            `Trade ${index + 1}`
        );

    });

    window.myChart =

        new Chart(ctx, {

            type: "line",

            data: {

                labels,

                datasets: [

                    {

                        label:
                            "Equity Curve",

                        data:
                            equityData,

                        borderWidth: 3,

                        tension: 0.3

                    }

                ]

            },

            options: {

                responsive: true

            }

        });

}

// ======================
// DARK MODE
// ======================

function toggleDarkMode() {

    document.body.classList.toggle(
        "dark-mode"
    );

    loadTrades();

}