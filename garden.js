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
    },
    {
        title: "03/01/26",
        message: "I'll always remember staying up on the phone with you all night the first night we started talking. We clicked immediately and it never felt awkward ever",
    },
    {
        title: "Your Smile",
        message: "Your smile makes even my worst day exponentially better",
    },
    {
        title: "Loving",
        message: "You are the most loving and caring person anyone could ever dream of",
    },
    {
        title: "Attentive",
        message: "When I tell you the smallest thing ever and you remmeber it days later makes my heart want to explode TALK ABOUT ADORABLE"
    },

    {
        title: "04/20/26",
        message: "I was so nervous to ask you out and it took me so long to build up the courage to do it. Should've done it way before really"
    },
    {
        title: "Casino",
        message: "Oh my goodness I was trying so hard not to look like a complete idiot in front of the casino. All my friends flame me that that's the first spot we went to but I really don't care I loved every second of it"
    },
    {
        title: "Butterflies",
        message: "I don't think there will ever be a day that you don't give me butterflies"
    },
    {
        title: "Our humor",
        message: "I love that we have the same sense of humor and you really tickle my fancy"
    },
    {
        title: "Your voice",
        message: "Your voice is the most soothing and reassuring thing ever"
    },
    {
        title: "Patience",
        message: "Even when I'm being an idiot out in public and doing things I probably shouldn't at the ripe age of 18, you stick with me"
    },
    {
        title: "Your eyes",
        message: "You have the most beautiful eyes anyone could ever imagine. I genuinely think I could stare into your eyes forever and still be mesmerized"
    },
    {
        title: "Your singing",
        message: "I love when you sing so so so much I can't even explain just seeing how happy you are with music makes my heart do little skips"
    },
    {
        title: "Pushing me to be better",
        message: "Since your so perfect and you deserve the world, I have to be the best version of myself not only for me but for you because you deserve nothing less"
    },
    {
        title: "Your style",
        message: "Everything about your style from your clothes to your room is just so UGH you're so cute"
    },
    {
        title: "Always fun",
        message: "I feel like every day with you is a new adventure and everything we do always makes my whole entire day"
    },
    {
        title: "Comforting",
        message: "Whenever I'm having a bad day you're always right there to pick me back up"
    },
    {
        title: "Radiant",
        message: "Other than just being jaw-droppingly gorgeous, you're just like such a warm and kind person and I will never take that for granted"
    },
    {
        title: "Safety",
        message: "You always make me feel so safe whether it's just like always being there and listening or your wawrm hugs in person"
    },
    {
        title: "Cooking with you",
        message: "Even though like 80% of the time I'm like a useless POS, it's so fun cooking with you and it makes me so so so happy"
    },
    {
        title: "Prom",
        message: "I know it wasn't the greatest day, but I'm forever grateful that I got to go with you and experience that with you"
    },
    {
        title: "Good at everything",
        message: "Whether you want to admit it or not you are genuinely the goat at everything. You are so unbelievably smaart, whooped my ass in bowling, better than me at gambling, best server out there and the list goes on"
    },
    {
        title: "Our calls",
        message: "I could talk to you forever and ever and never get bored of our conversations. There's never a boring moment talking to you"
    },
    {
        title: "Your hugs",
        message: "Words can't describe how much I love your hugs. Whenever I feel lonely or sad or anything a hug from you always makes me feel better. If t was an option I would never let go"
    },
    {
        title: "Valued",
        message: "Being with you, ever since we first started talking, this is the most valued I have ever felt. Nobody else has treated me the way you treat me and I can only hope to make you feel a fraction of the way you make me feel"
    },
    {
        title: "Future",
        message: "I love the way you talk about not only our future together but your own future for yourself. I'm so very excited to see what life has for the both of us"
    },
    {
        title: "Your tattoos",
        message: "Oh my goodness don't even get me started on how much I love them. I love how each tattoo is something that means so much to you and it's the sweetest thing ever. I love how you express yourself with them"
    },
    {
        title: "Never give up",
        message: "Not once have you ever given up on yourself and I really admire that about you Cadence"
    },
    {
        title: "Dreams",
        message: "Once you have your mind set on something there's nothing anyone could ever do to stop you from getting there"
    },
    {
        title: "Spontaneity",
        message: "I love all of the spontaneous things you do and all the adventures you go on. Someday I hope I can do it with you"
    },
    {
        title: "Promises",
        message: "You've never ever broken a promise and I love that about you"
    },
    {
        title: "How you are with friends",
        message: "I really love how I can tell you're not like a different person around me and that you don't have to change yourself to be with me"
    },
    {
        title: "Time flies",
        message: "Sadly, when I'm with you, you do this strange thing where you make the whole day go by in like 2 seconds or something like that. If you could like maybe slow it down that'd be greatly appreciated"
    },
    {
        title: "Everything",
        message: "Everything about you is perfect Cadence don't you ever forget that."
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

let heartPoints = generateHeartPoints(40);

const REMOVE = [0, 1, 2,20,21,19];

heartPoints = heartPoints.filter(
    (_, index) => !REMOVE.includes(index)
);

flowers.slice(0, daysPassed).forEach((flower, index) => {

    const div = document.createElement("div");
    div.classList.add("flower");

    const point = heartPoints[index];

    div.style.left = point.x + "%";
    div.style.top = point.y + "%";

    div.textContent = "🌸";

    div.onclick = () => {

        if (!flower.title && !flower.message) return;

        popup.innerHTML = `
            <h2>${flower.title}</h2>
            <p>${flower.message}</p>
            <button onclick="closePopup()">Close</button>
        `;

        popup.classList.add("show");
    };

    document.getElementById("garden").appendChild(div);
});

