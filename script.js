
const calendar = document.getElementById("calendar");

const puzzleTitles = [
    "The Biscuit Problem",
    "The Mirror Room",
    "An Unusual Message",
    "The Date",
    "The Geometry of the Train"
];

for (let day = 1; day <= 31; day++) {

    const button = document.createElement("button");

    button.classList.add("day");

    const title = puzzleTitles[day - 1] || "Passenger File";

    button.innerHTML = `
        <span class="day-number">
            ENTRY ${String(day).padStart(2, "0")}
        </span>

        <span class="day-title">
            ${title}
        </span>
    `;

    button.addEventListener("click", () => {

        alert(
            `JANUARY ${day}\n\n` +
            "This passenger file has not yet been opened."
        );

    });

    calendar.appendChild(button);

}
