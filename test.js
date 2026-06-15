const START_DATE = new Date("2025-06-13");
const today = new Date();

const daysPassed = Math.floor(
    (today - START_DATE) / (1000 * 60 * 60 * 24)
) + 1;

const popup = document.getElementById("popup");

const HEART_WIDTH = 1.4;
const HEART_HEIGHT = 2.6;
const HEART_Y_OFFSET = 40;

const flowers = [
    {
        title: "Your Laugh",
        message: "Your laugh is so contagious and brightens my day IMMEDIATELY",
        x: 20,
        y: 75
    },
    {
        title: "March 1st",
        message: "I'll always remember staying up on the phone with you all night the first night we started talking. We clicked immediately and it never felt awkward ever",
        x: 40,
        y: 60
    },
    {
        title: "Your Smile",
        message: "Your smile makes even my worst day feel better",
        x: 65,
        y: 70
    },
    {
        title: "Loving",
        message: "You are the most loving and caring person anyone could ever dream of",
        x: 75,
        y: 45
    }
];

function closePopup() {
    popup.classList.remove("show");
}

function generateHeartPoints(numPoints) {
    const points = [];

    for (let i = 0; i < numPoints; i++) {
        const t = (Math.PI * 2 * i) / numPoints;

        const x = 16 * Math.pow(Math.sin(t), 3);

        const y =
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t);

        points.push({
            x: 50 + x * HEART_WIDTH,
            y: HEART_Y_OFFSET - y * HEART_HEIGHT
        });
    }

    return points;
}

while (flowers.length < 40) {
    flowers.push({
        title: "",
        message: ""
    });
}

// Generate lots of points so we can inspect the shape
let heartPoints = generateHeartPoints(40);
const REMOVE = [0, 1, 2,20,21];
heartPoints = heartPoints.filter(
    (_, index) => !REMOVE.includes(index)
);

// OPTIONAL: comment these out while debugging
// heartPoints.splice(28, 1);
// heartPoints.splice(30, 1);
// heartPoints.splice(31, 1);
// heartPoints.splice(58, 2);

// Create one debug marker for EVERY generated point
heartPoints.forEach((point, index) => {

    const div = document.createElement("div");
    div.classList.add("flower");

    div.style.left = point.x + "%";
    div.style.top = point.y + "%";

    // Show generation order instead of flower
    div.textContent = index;

    div.style.fontSize = "12px";
    div.style.fontWeight = "bold";
    div.style.color = "black";

    document.getElementById("garden").appendChild(div);
});