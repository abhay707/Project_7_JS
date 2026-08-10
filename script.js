const COLORS = ["red", "blue", "green", "yellow"];
const POINTS = [50, 25, 15, 0];
const eventLog = document.getElementById("event-log");
const scoreboard = document.getElementById("scoreboard");
const status = document.getElementById("status");
const startBtn = document.getElementById("start-button");

function log(mes) {
    console.log(mes);
    const item = document.createElement("li");
    item.textContent = mes;
    status.textContent = mes;
    eventLog.append(item);
}

function renderScore(scores) {
    scoreboard.replaceChildren(...COLORS.map((color) => {
        const card = document.createElement("div");
        card.className = "score-card";
        card.innerHTML = `<strong>${color}</strong><span>${scores[color]} pts</span>`;
        return card;
    }));
}

function logScore(label, score) {
    console.log(label, { ...score });
}

function OpeningCeremon(nextEvent) {
    log("Sports day is starting");

    setTimeout(() => {
        const score = Object.fromEntries(COLORS.map((color) => [color, 0]));
        log("Opening ceremony complete. All teams start at 0 points.");
        logScore("Initial scores:", score);
        renderScore(score);
        nextEvent(score);
    }, 1000);
}

function race100M(score, nextEvent) {
    setTimeout(() => {
        log("Race100M has started. Previous scores are shown above.");
        logScore("Previous Race100M Score: ", score);

        const results = COLORS.map((color) => ({
            color, time: Number((10 + Math.random() * 5).toFixed(2)),
        }))
            .sort((a, b) => a.time - b.time);

        console.table(results);
        results.slice(0, 4).forEach((runner, index) => {
            score[runner.color] += POINTS[index];
        });

        log(`Race100M winners: ${results[0].color}, ${results[1].color}, ${results[2].color}, ${results[3].color}.`);

        renderScore(score);
        log("Scores updated after Race100M.");
        logScore("Updated Race100M scores:", score);
        nextEvent(score);
    }, 3000);
}

function LongJump(score, nextEvent) {
    setTimeout(() => {
        log("LongJump has started. Previous scores are shown above.");
        logScore("Previous LongJump Score: ", score);

        const winner = COLORS[Math.floor(Math.random() * COLORS.length)];
        score[winner] += 100;


        log(`${winner} won LongJump and earned 100 points`);
        renderScore(score);
        log("Scores updated after LongJump.");
        logScore("Updated LongJump scores:", score);
        nextEvent(score);
    }, 2000);
}

function HighJump(score, nextEvent) {
    setTimeout(() => {
        log("HighJump has started. Previous scores are shown above.");
        logScore("Previous HighJump Score: ", score);

        const answer = window.prompt("Which colour won the High Jump? (Red, Blue, Green, Yellow, or Black)");
        const choose_color = answer && answer.trim().toLowerCase();
        const winner = COLORS.find((color) => color.toLowerCase() === choose_color);

        if (winner) {
            score[winner] += 100;
            log(`${winner} won HighJump and gained 100 points`);
        } else {
            log("No valid HighJump winner was entered. No points awarded.");
        }

        renderScore(score);
        log("Scores updated after HighJump.");
        logScore("Updated HighJump scores:", score);
        nextEvent(score);
    }, 2000);

}

function AwardCeremony(score) {
    log("Award ceremony has started. Final scores are shown above.");
    logScore("Final Scores: ", score);

    const standing = Object.entries(score)
        .map(([color, score]) => ({ color, score }))
        .sort((a, b) => b.score - a.score || a.color.localeCompare(b.color));

    const medals = ["First", "Second", "Third", "Fourth"];
    standing.slice(0, 4).forEach((competitor, index) => {
        log(`${medals[index]} place: ${competitor.color} (${competitor.score} points)`);
    });

    log(`Congratulations, ${standing[0].color}! You are the sports day champion.`);
    startBtn.disabled = false;
    startBtn.textContent = "Run again";
}

function beginSportDay() {
    startBtn.disabled = true;
    startBtn.textContent = "Sports Day started...";
    eventLog.replaceChildren();
    OpeningCeremon((score) => {
        race100M(score, (raceScore) => {
            LongJump(raceScore, (jumpScore) => {
                HighJump(jumpScore, AwardCeremony);
            });
        });
    });
}

startBtn.addEventListener("click", beginSportDay);