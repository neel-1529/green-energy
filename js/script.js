// PRELOAD IMAGES

function preloader() {
    const imagesList = [
        "./images/solar.jpg",
        "./images/wind.jpg",
        "./images/community.jpg"
    ];

    const images = [];

    for (let i = 0; i < imagesList.length; i++) {
        images[i] = new Image();
        images[i].src = imagesList[i];
    }

    console.log(`Preloaded images:
    ${images[0].src}
    ${images[1].src}
    ${images[2].src}`);
}
window.addEventListener("load", preloader);

// BUTTON NODE LIST
const buttons = document.querySelectorAll(".btn-group button");

// CONTENT CONTAINER
const contentContainer = document.getElementById("content");

// RESOURCE OBJECT
const resourceContent = {

    solar: {
        headingContent: "Solar Energy",
        bodyText: "Solar panels allow households to generate their own electricity, reducing energy bills and making renewable energy affordable for everyday use.",
        imgUrl: "./images/solar.jpg",
        imgAlt: "solar panels"
    },

    wind: {
        headingContent: "Wind Energy",
        bodyText: "Small wind turbines provide a sustainable and cost-effective solution for generating electricity in residential and rural environments.",
        imgUrl: "./images/wind.jpg",
        imgAlt: "wind turbines"
    },

    community: {
        headingContent: "Community Energy",
        bodyText: "Community solar programs allow multiple households to share renewable energy resources, reducing costs and increasing accessibility.",
        imgUrl: "./images/community.jpg",
        imgAlt: "community energy"
    }
};

// HANDLE SELECTION FUNCTION

function handleSelection(event) {

    // REMOVE ACTIVE BUTTON
    for (let i = 0; i < buttons.length; i++) {
        if (buttons[i].hasAttribute("id")) {
            buttons[i].removeAttribute("id");
        }
    }

    // SET ACTIVE BUTTON
    event.target.setAttribute("id", "active-button");

    let selectedData;

    // CHECK WHICH BUTTON IS CLICKED
    if (event.target.textContent === "Solar") {
        selectedData = resourceContent.solar;

    } else if (event.target.textContent === "Wind") {
        selectedData = resourceContent.wind;

    } else {
        selectedData = resourceContent.community;
    }

    // LOAD CONTENT INTO HTML
    contentContainer.innerHTML = `
        <h1>${selectedData.headingContent}</h1>
        <img src="${selectedData.imgUrl}" alt="${selectedData.imgAlt}">
        <p>${selectedData.bodyText}</p>
    `;
}

// REGISTER EVENT LISTENERS

for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", handleSelection);
}