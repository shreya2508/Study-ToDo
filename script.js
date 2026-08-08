// ==========================================
// STUDY TO-DO LIST
// ==========================================


// ---------------- DATA ----------------

const sections = {

    "Aptitude": [

        "Number System",
        "Simplification",
        "Mensuration",
        "Percentage",
        "Profit and Loss",
        "Ratio and Proportion",
        "Simple Interest",
        "Compound Interest",
        "Average",
        "Algebra",
        "Mixture and Allegations",
        "Trigonometry",
        "Geometry",
        "Time, Speed and Distance",
        "Time and Work",
        "Partnership",
        "Line Chart",
        "Pie Chart",
        "Bar Chart",
        "Data Interpretation"

    ],


    "Reasoning": [

        "Analogy",
        "Coding-Decoding",
        "Classification",
        "Blood Relation",
        "Puzzle / Seating Arrangement",
        "Mathematical Reasoning",
        "Direction Sense",
        "Syllogism",
        "Odd One Out",
        "Miscellaneous",
        "Venn Diagram",
        "Mirror and Water Image",
        "Statement and Conclusions",
        "Statement and Assumptions",
        "Order Ranking",
        "New Pattern Questions"

    ],


    "Static GK": [

        "Dances",
        "Awards",
        "Books & Authors",
        "Festivals",
        "Organizations",
        "Government Schemes",
        "Sports",
        "Music",
        "Musical Instruments",
        "Temples & Architecture",
        "Painting",
        "Important Days",
        "UNESCO World Heritage",
        "Science & Technology"

    ],


    "Current Affairs": [],


    "Physics": [],

    "Chemistry": [],

    "Biology": [],

    "History": [],

    "Economics": [],

    "Polity": [],


    "English": [

        "Passage",
        "Error Detection",
        "Jumbled",
        "Synonyms",
        "Antonyms",
        "Spellings",
        "Sentence Improvement",
        "One Word Substitution",
        "Fill in the Blanks",
        "Active & Passive",
        "Direct & Indirect",
        "Idioms and Homonyms"

    ],


    "Computer": []

};


// ---------------- ELEMENTS ----------------

const homePage = document.getElementById("homePage");

const topicsPage = document.getElementById("topicsPage");

const sectionCards = document.getElementById("sectionCards");

const sectionTitle = document.getElementById("sectionTitle");

const topicsContainer = document.getElementById("topicsContainer");

const backButton = document.getElementById("backButton");


// ---------------- CREATE SECTION CARDS ----------------

function createSectionCards() {

    sectionCards.innerHTML = "";


    Object.keys(sections).forEach(function(sectionName) {

        const card = document.createElement("div");

        card.className = "section-card";

        card.textContent = sectionName;


        card.addEventListener("click", function() {

            openSection(sectionName);

        });


        sectionCards.appendChild(card);

    });

}


// ---------------- OPEN SECTION ----------------

function openSection(sectionName) {

    homePage.classList.add("hidden");

    topicsPage.classList.remove("hidden");


    sectionTitle.textContent = sectionName;

    topicsContainer.innerHTML = "";


    if (sectionName === "Current Affairs") {

        createCurrentAffairs();

    }

    else {

        createTopics(sectionName);

    }

}


// ---------------- BACK BUTTON ----------------

backButton.addEventListener("click", function() {

    topicsPage.classList.add("hidden");

    homePage.classList.remove("hidden");

});


// ---------------- CREATE TOPICS ----------------

function createTopics(sectionName) {

    const topics = sections[sectionName];


    // Empty section

    if (topics.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent = "Topics will be added here.";

        emptyMessage.style.color = "#777";

        topicsContainer.appendChild(emptyMessage);

        return;

    }


    // Header

    const header = document.createElement("div");

    header.className = "topic-header";


    header.innerHTML = `

        <span>Topic</span>

        <span>Completed</span>

        <span>Test Completed</span>

        <span>Practice</span>

    `;


    topicsContainer.appendChild(header);


    // Create each topic

    topics.forEach(function(topic, index) {


        const row = document.createElement("div");

        row.className = "topic-row";


        // Topic name

        const topicName = document.createElement("span");

        topicName.className = "topic-name";

        topicName.textContent = topic;


        row.appendChild(topicName);


        // Completed

        row.appendChild(

            createHeartCheckbox(

                sectionName,

                index,

                "completed"

            )

        );


        // Test Completed

        row.appendChild(

            createHeartCheckbox(

                sectionName,

                index,

                "test"

            )

        );


        // Practice

        row.appendChild(

            createHeartCheckbox(

                sectionName,

                index,

                "practice"

            )

        );


        topicsContainer.appendChild(row);

    });

}


// ---------------- HEART CHECKBOX ----------------

function createHeartCheckbox(section, index, type) {

    const container = document.createElement("label");

    container.className = "heart-checkbox";


    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";


    // Unique storage key

    const storageKey =

        "studyTodo_" +

        section +

        "_" +

        index +

        "_" +

        type;


    // Load saved value

    checkbox.checked =

        localStorage.getItem(storageKey) === "true";


    // Save value when clicked

    checkbox.addEventListener("change", function() {

        localStorage.setItem(

            storageKey,

            checkbox.checked

        );

    });


    // Heart

    const heart = document.createElement("span");

    heart.className = "heart";

    heart.textContent = "♥";


    container.appendChild(checkbox);

    container.appendChild(heart);


    return container;

}


// ---------------- CURRENT AFFAIRS ----------------

function createCurrentAffairs() {


    const startDate = new Date(2026, 7, 1);

    const endDate = new Date(2026, 8, 30);


    let currentDate = new Date(startDate);


    while (currentDate <= endDate) {


        const row = document.createElement("div");

        row.className = "date-row";


        // Date

        const dateName = document.createElement("span");

        dateName.className = "date-name";


        const day = String(

            currentDate.getDate()

        ).padStart(2, "0");


        const month = String(

            currentDate.getMonth() + 1

        ).padStart(2, "0");


        const year = currentDate.getFullYear();


        dateName.textContent =

            `${day}-${month}-${year}`;


        row.appendChild(dateName);


        // Checkbox

        const heartContainer =

            createHeartCheckbox(

                "CurrentAffairs",

                `${year}_${month}_${day}`,

                "completed"

            );


        row.appendChild(heartContainer);


        topicsContainer.appendChild(row);


        // Next date

        currentDate.setDate(

            currentDate.getDate() + 1

        );

    }

}


// ---------------- START ----------------

createSectionCards();