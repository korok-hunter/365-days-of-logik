const calendar = document.getElementById("calendar");

const problems = [
    {
        day: 1,
        title: "Biscuits",
        released: true,
        file: "problems/day-01.html"
    },
    {
        day: 2,
        title: "Mirror",
        released: false,
        file: "problems/day-01.html"
    }
];

for (let day = 1; day <= 31; day++) {

    const button = document.createElement("button");

    button.classList.add("day");

    const problem = problems.find(p => p.day === day);

    const title = problem ? problem.title : "Unreleased";

    button.innerHTML = `
        <span class="day-number">
            DAY ${String(day).padStart(2, "0")}
        </span>

        <span class="day-title">
            ${title}
        </span>
    `;

    button.addEventListener("click", () => {

        if (problem && problem.released) {
            window.location.href = problem.file;
        } else {
            alert(`JANUARY ${day}\n\nProblem not released yet`);
        }

    });

    calendar.appendChild(button);
}
