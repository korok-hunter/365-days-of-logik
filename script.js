
const calendar = document.getElementById("calendar");

const puzzleTitles = [
    "Biscuits",
    "Mirror"
];

for (let day = 1; day <= 31; day++) {

    const button = document.createElement("button");

    button.classList.add("day");

    const title = puzzleTitles[day - 1] || "Unreleased";

    button.innerHTML = `
        <span class="day-number">
            DAY ${String(day).padStart(2, "0")}
        </span>

        <span class="day-title">
            ${title}
        </span>
    `;

    button.addEventListener("click", () => {

        alert(
            `JANUARY ${day}\n\n` +
            "Problem not released yet"
        );

    });

    calendar.appendChild(button);

}
