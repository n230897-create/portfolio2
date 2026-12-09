
const planets = {
    mercury: {
        name: "Mercury",
        description: "The smallest planet and closest to the Sun.",
        position: "1st planet",
        type: "Terrestrial planet"
    },

    venus: {
        name: "Venus",
        description: "The hottest planet in our solar system.",
        position: "2nd planet",
        type: "Terrestrial planet"
    },

    earth: {
        name: "Earth",
        description: "Our home planet, known for supporting life.",
        position: "3rd planet",
        type: "Terrestrial planet"
    },

    mars: {
        name: "Mars",
        description: "Known as the Red Planet.",
        position: "4th planet",
        type: "Terrestrial planet"
    },

    jupiter: {
        name: "Jupiter",
        description: "The largest planet in our solar system.",
        position: "5th planet",
        type: "Gas giant"
    },

    saturn: {
        name: "Saturn",
        description: "Famous for its beautiful ring system.",
        position: "6th planet",
        type: "Gas giant"
    },

    uranus: {
        name: "Uranus",
        description: "An ice giant that rotates on its side.",
        position: "7th planet",
        type: "Ice giant"
    },

    neptune: {
        name: "Neptune",
        description: "A distant, cold and windy ice giant.",
        position: "8th planet",
        type: "Ice giant"
    }
};



const planetElements = document.querySelectorAll(".planet");


const infoSection = document.querySelector(".planet-info");



planetElements.forEach(planet => {

    planet.addEventListener("click", () => {

        const planetName = planet.classList[1];

        const details = planets[planetName];

        infoSection.innerHTML = `
            <h2>${details.name}</h2>
            <p>${details.description}</p>
            <p>Position: ${details.position}</p>
            <p>Type: ${details.type}</p>
        `;

    });

});
