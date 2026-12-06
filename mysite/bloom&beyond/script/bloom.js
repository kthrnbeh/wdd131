// Purpose: Import the activity data so this file can display it on the pages.
import{
    gardenActivities,
    faithActivities,
    craftingActivities,
    familyActivities
} from "./activities.js";


// ==================================================
// 2. DAILY BLOOM DATA
// Purpose: Keep several short suggestions so the page can offer a new idea.
// ==================================================

// Purpose: Store the messages used by the Daily Bloom feature.
const dailyBlooms =[
     "Take a moment to do something that brings you joy.",
    "Create something beautiful today.",
    "Spend time with someone you love.",
    "Write down three things you are grateful for.",
    "Make time for something that brings you peace.",
    "Try something you have never done before.",
    "Find a small way to serve someone today.",
    "Joy comes to those who serve."

];
const scriptures =[
     {
        text: "Be still, and know that I am God.",
        reference: "Psalm 46:10"
    },
    {
        text: "I can do all things through Christ which strengtheneth me.",
        reference: "Philippians 4:13"
    },
    {
        text: "Men are, that they might have joy.",
        reference: "2 Nephi 2:25"
    },
    {
        text: "When ye are in the service of your fellow beings ye are only in the service of your God.",
        reference: "Mosiah 2:17"
    },
    {
        text: "Counsel with the Lord in all thy doings, and he will direct thee for good.",
        reference: "Alma 37:37"
    }
];
const reflectionPrompts = [
    "Where have you seen God's hand in your life this week?",
    "What blessings are you especially grateful for today?",
    "How can you serve someone this week?",
    "What scripture has brought you comfort recently?",
    "What is one way you can strengthen your faith today?",
    "How can you show more kindness and patience?"
];
const conversationStarters = [
    "What was your favorite moment today?",
    "What is something new you would like to learn?",
    "What is your favorite family memory?",
    "What made you laugh this week?",
    "What adventure would you like our family to try?",
    "What is something you appreciate about someone here?",
    "What family tradition would you like to start?",
    "What is one thing we could do to help someone?"
];


// Purpose: Combine every category into one list for searching and featured cards.
const allActivities =[
    ...gardenActivities,
    ...craftingActivities,
    ...faithActivities,
    ...familyActivities
];


// ==================================================
// 5. GLOBAL VARIABLES AND STATE
// Purpose: Keep track of information that changes while the visitor uses the site.
// ==================================================

let favoriteActivities=[];
let completedActivities=[];
let gardenView="saved";
let selectedCategory="";


// 7. DETECT THE CURRENT PAGE
// Purpose: Identify which page is open so the correct activities can be used.
// ==================================================

// Purpose: Identify the current HTML page from its URL.
function detectPage() {
    const page=window.location.pathname.split("/").pop();
    return page || "index.html";

}


// Purpose: Return the activity array that belongs to the current page.
function getPageActivities(page) {

    switch(page) {

        case "garden.html":
            return allActivities;

        case "crafting.html":
            return craftingActivities;

        case "faith.html":
            return faithActivities;

        case "family.html":
            return familyActivities;

        default:
            return allActivities;
    }
}


// Purpose: Place activity cards in the results container supplied by the caller.
function displayActivities(activities, selector = "#search-results") {

    const results = document.querySelector(selector);

    if (!results) return;

    if (activities.length === 0) {
        results.textContent = "No matching activities found.";
        return;
    }

    const cards = activities
        .map(activity => createActivityCard(activity))
        .join("");

    if (selector === "#search-results") {
        results.innerHTML = `
            <h2>Search Results</h2>
            <div class="activity-grid">
                ${cards}
            </div>
        `;
    } else {
        results.innerHTML = cards;
    }
}


// ==================================================
// 10. SEARCH FUNCTIONALITY
// Purpose: Find activities that match words typed by the visitor.
// ==================================================
// Purpose: Match search text against activity titles, categories, and descriptions.
    function searchActivities(activities, searchTerm) {
        const keyword = searchTerm.trim().toLowerCase();
    
    return activities.filter(activity => 
        activity.title.toLowerCase().includes(keyword) ||
        activity.category.toLowerCase().includes(keyword)||
        activity.description.toLowerCase().includes(keyword)
    );
}

// Purpose: Read the shared search input and display matching cards.
function handleSearch(event) {

    event.preventDefault();

    const input = document.querySelector("#search-input");

    if (!input || !document.querySelector("#search-results")) return;

    const searchTerm = input.value.trim();

    if (searchTerm === "") {
        document.querySelector("#search-results").textContent = "";
        return;
    }

    const matches = searchActivities(
        getPageActivities(detectPage()),
        searchTerm
    );

    displayActivities(matches);
}


// ==================================================
// 11. FILTER FUNCTIONALITY
// Purpose: Narrow activities using the choices selected by the visitor.
// ==================================================

// Purpose: Read the current page's filters; missing controls have no restriction.
function getSelectedFilters() {

    return {

        interest: document.querySelector("#interest")?.value || "",
        mood: document.querySelector("#mood")?.value || "",
        time: document.querySelector("#time")?.value || "",

        materials: document.querySelector("#materials")?.value || "",
        difficulty: document.querySelector("#difficulty")?.value || "",
        season: document.querySelector("#season")?.value || "",

        topic: document.querySelector("#topic")?.value || "",

        ageGroup: document.querySelector("#age-group")?.value || "",

        budget: document.querySelector("#budget")?.value || "",
        setting: document.querySelector("#setting")?.value || ""
    };
}


// Purpose: Keep activities matching the category, mood, and maximum available time.
function filterActivities(activities, filters) {

    return activities.filter(activity =>

        (!filters.interest ||
            activity.category === filters.interest) &&

        (!filters.mood ||
            activity.mood === filters.mood) &&

        (!filters.time ||
            activity.time <= Number(filters.time)) &&

        (!filters.materials ||
            (Array.isArray(activity.materials)
                ? activity.materials.includes(filters.materials)
                : activity.materials === filters.materials)) &&

        (!filters.difficulty ||
            activity.difficulty === filters.difficulty) &&

        (!filters.season ||
            activity.season === "Year Round" ||
            activity.season === filters.season) &&

        (!filters.topic ||
            activity.topic === filters.topic) &&

        (!filters.ageGroup ||
            activity.ageGroup === "All Ages" ||
            activity.ageGroup === filters.ageGroup) &&

        (!filters.budget ||
            activity.budget === filters.budget) &&

        (!filters.setting ||
            activity.setting === filters.setting) &&

        // Checks whether the activity matches the selected category button.
        (!selectedCategory ||
            activity.topic === selectedCategory)
    );
}

// Purpose: Sort activities alphabetically or by their estimated time
function sortActivities(activities, sortBy) {

    const sortedActivities = [...activities];

    switch(sortBy) {

        case "name":
            return sortedActivities.sort((a, b) =>
                a.title.localeCompare(b.title)
            );

        case "time":
            return sortedActivities.sort((a, b) =>
                a.time - b.time
            );

        default:
            return sortedActivities;
    }
}

// Purpose: Filter and sort the current page's activities, then update its grid and optional count.
function updateResults() {

    const filters = getSelectedFilters();

    const page = detectPage();

    const matches = filterActivities(
        getPageActivities(page),
        filters
    );

    const sortBy = document.querySelector("#sort")?.value || "";

    const sortedActivities = sortActivities(matches, sortBy);

    switch(page) {

        case "garden.html":
            displayActivities(sortedActivities, "#activity-grid");
            break;

        case "crafting.html":
            displayActivities(sortedActivities, "#crafting-grid");
            break;

        case "faith.html":
            displayActivities(sortedActivities, "#faith-grid");
            break;

        case "family.html":
            displayActivities(sortedActivities, "#family-grid");
            break;
    }

    const counter = document.querySelector("#results-count");

    if (counter) {
        counter.textContent = `${sortedActivities.length} activities found`;
    }
}


// Purpose: Reset the current filter form and category selection, then refresh results.
function resetFilters(event) {

    event.preventDefault();

    document.querySelectorAll("#filter-form select").forEach(select => {
        select.selectedIndex = 0;
    });

    selectedCategory = "";

    document.querySelectorAll("[data-category]").forEach(button => {
        button.classList.remove("category-active");
        button.setAttribute("aria-pressed", "false");
    });

    updateResults();
}


// ==================================================
// 12. CATEGORY SELECTION
// Purpose: Let visitors choose a category and refresh the activity results.
// ==================================================

// Purpose: Toggle the selected activity type and update category buttons.
function selectCategory(category) {

    if (selectedCategory === category) {
        selectedCategory = "";
    } else {
        selectedCategory = category;
    }

    document.querySelectorAll("[data-category]").forEach(button => {

        const active = button.dataset.category === selectedCategory;

        button.classList.toggle("category-active", active);

        button.setAttribute("aria-pressed", active);
    });

    updateResults();
}


// ==================================================
// 13. RANDOM SELECTION
// Purpose: Select one random item for features such as Surprise Me.
// ==================================================
// Purpose: Select one random item from the supplied array.
function getRandomItem(items) {

    // Stops the function if the array contains no items.
    if (items.length === 0) {
        return null;
    }

    // Generates a random whole number within the array's index range.
    const randomIndex = Math.floor(
        Math.random() * items.length
    );

    // Returns the item located at the randomly selected index.
    return items[randomIndex];
}


// ==================================================
// 14. SURPRISE ME FUNCTIONALITY
// Purpose: Choose and display a random activity for the visitor.
// ==================================================
function surpriseMe() {

    const activities = getPageActivities(detectPage());

    const filters = getSelectedFilters();

    const matches = filterActivities(activities, filters);

    const activity = getRandomItem(matches);

    displaySurprise(activity);
}

// Purpose: Display a randomly selected activity or a no-results message.
function displaySurprise(activity) {

    const result = document.querySelector("#surprise-result");

    if (!result) return;

    if (!activity) {
        result.textContent = "No activities available.";
        return;
    }

    result.innerHTML = createActivityCard(activity);
}


// ==================================================
// 15. FAVORITES FUNCTIONALITY
// Purpose: Save activities that the visitor wants to find again.
// ==================================================

// Purpose: Add or remove a saved ID, persist it, and refresh collection controls.
function toggleFavorite(activityId) {
    if (isFavorite(activityId)) {
        favoriteActivities = favoriteActivities.filter(id => id !== activityId);
    } else {
        favoriteActivities.push(activityId);
    }
    saveFavorites();
    displayFavorites();
    document.querySelectorAll(`[data-favorite="${activityId}"]`).forEach(button => {
        const saved = isFavorite(activityId);
        button.classList.toggle("favorite-active", saved);
        button.setAttribute("aria-pressed", saved);
        button.textContent = saved ? "♥ Saved" : "♡ Save Idea";
    });
}
// Purpose: Toggle an activity ID in the completed collection and refresh My Garden.
function toggleCompleted(activityId) {
    if (completedActivities.includes(activityId)) {
        completedActivities = completedActivities.filter(id => id !== activityId);
    } else {
        completedActivities.push(activityId);
    }
    saveFavorites();
    displayFavorites();
}


// Purpose: Check whether an activity ID is saved.
function isFavorite(activityId) {


    return favoriteActivities.includes(activityId)

}


// Purpose: Display the selected saved or completed collection, including its empty state.
function displayFavorites() {

    const grid = document.querySelector("#favorites-grid");

    const heading = document.querySelector("#collection-heading");

    if (!grid || !heading) return;

    const showingCompleted = gardenView === "completed";

    heading.textContent = showingCompleted
        ? "Completed Activities"
        : "Ideas Waiting to Bloom";

    const ids = showingCompleted
        ? completedActivities
        : favoriteActivities.filter(
            id => !completedActivities.includes(id)
        );

    const activities = allActivities.filter(
        activity => ids.includes(activity.id)
    );

    const savedTab = document.querySelector("#saved-tab");
    const completedTab = document.querySelector("#completed-tab");

    if (savedTab) {
        savedTab.classList.toggle("active", !showingCompleted);
        savedTab.setAttribute("aria-pressed", !showingCompleted);
    }

    if (completedTab) {
        completedTab.classList.toggle("active", showingCompleted);
        completedTab.setAttribute("aria-pressed", showingCompleted);
    }

    if (activities.length === 0) {
        grid.innerHTML = `<p class="empty-message">${showingCompleted
            ? "Your completed activities will appear here."
            : "Your garden is waiting to grow. Save an activity to get started."}</p>`;
        return;
    }

    grid.innerHTML = activities
        .map(activity => createActivityCard(activity, true))
        .join("");
}


// ==================================================
// 16. LOCAL STORAGE
// Purpose: Keep saved favorites available after the visitor leaves and returns.
// ==================================================

// Purpose: Store saved and completed ID arrays as JSON in local storage.
function saveFavorites() {
    try{
    localStorage.setItem(
        "bloomFavorites",
        JSON.stringify(favoriteActivities)
    );
    localStorage.setItem(
        "bloomCompleted",
        JSON.stringify(completedActivities)
    );
}catch(error){
    console.warn("unable to save activities, error.",error)
}
}


// Purpose: Attempt to retrieve previously saved collections.
function loadFavorites() {
    try {
        const favorites = JSON.parse(localStorage.getItem("bloomFavorites"));

        const completed = JSON.parse(localStorage.getItem("bloomCompleted"));

        favoriteActivities = Array.isArray(favorites) ? favorites : [];

        completedActivities = Array.isArray(completed) ? completed : [];

    } catch (error) {
        favoriteActivities = [];
        completedActivities = [];
    }
}


// ==================================================
// 18. ACTIVITY DETAILS
// Purpose: Show more information when a visitor views an activity.
// ==================================================

// Purpose: Build shared card HTML; inGarden enables completion controls.
function createActivityCard(activity, inGarden = false) {
    const saved = isFavorite(activity.id);
    const completed= completedActivities.includes(activity.id);
    // Generates the card using activity properties.
    // Optional information is displayed only when it exists.
    return `<article class="activity-card">
        <img src="${activity.image}"
                 alt="${activity.title}"
                 loading="lazy">
         <h3>${activity.title}</h3>

            <p>${activity.description}</p>

            <p class="activity-details">
                ${activity.category} · ${activity.time} minutes
                ${activity.difficulty ? ` · ${activity.difficulty}` : ""}
            </p>

            <div class="card-buttons">

                ${activity.url ? `
                    <a class="activity-button"
                       href="${activity.url}">
                        View Activity
                    </a>
                ` : ""}

                <button type="button"
                    class="favorite-button ${saved ? "favorite-active" : ""}"
                    data-favorite="${activity.id}"
                    aria-pressed="${saved}">

                    ${saved ? "♥ Saved" : "♡ Save Idea"}

                </button>

                ${inGarden ? `
                    <button type="button"
                        class="complete-button"
                        data-complete="${activity.id}"
                        aria-pressed="${completed}">

                        ${completed ? "Mark Incomplete" : "Complete"}

                    </button>
                ` : ""}

            </div>

        </article>
    `;

}


// ==================================================
// 19. HOME PAGE FUNCTIONALITY
// Purpose: Load homepage-only features such as the featured activity cards.
// ==================================================
// Purpose: Display activities marked as featured on the homepage.
function displayFeaturedActivities() {

    const featuredGrid = document.querySelector("#featured-grid");

    if (!featuredGrid) return;

    featuredGrid.innerHTML = allActivities
        .filter(activity => activity.featured)
        .map(activity => createActivityCard(activity))
        .join("");

}
// Purpose: Choose and display a Daily Bloom message.
function displayDailyBloom(){
    const result= document.querySelector(
        "#daily-bloom-result"
    );
    if (!result) return;
    result.textContent=getRandomItem(dailyBlooms);
}

// Purpose: Initialize the homepage cards and daily message; shared listeners are connected separately.
function initializeHome() {

    displayFeaturedActivities();
    displayDailyBloom();

}


// ==================================================
// 20. GARDEN PAGE FUNCTIONALITY
// Purpose: Prepare the garden page and its garden activity filters.
// ==================================================

// Purpose: Display discovery results and the selected personal collection.
function initializeGarden() {
    updateResults();
    displayFavorites();


}


// ==================================================
// 21. CRAFTING PAGE FUNCTIONALITY
// Purpose: Prepare the crafting page and its crafting activity filters.
// ==================================================

// Purpose: Initialize craft cards with the shared filters and sorting.
function initializeCrafting() {

    updateResults();

}


// ==================================================
// 22. FAITH PAGE FUNCTIONALITY
// Purpose: Prepare the faith page, activities, scriptures, and reflections.
// ==================================================

// Purpose: Choose a scripture and display its text and reference.
function displayRandomScripture() {

    const result = document.querySelector("#scripture-result");

    if (!result) return;

    const scripture = getRandomItem(scriptures);

    if (!scripture) return;

    result.innerHTML = `
        <blockquote>${scripture.text}</blockquote>
        <p>${scripture.reference}</p>
    `;
}


// Purpose: Choose and display a personal reflection question.
function displayReflectionPrompt() {

    const result = document.querySelector("#reflection-result");

    if (!result) return;

    result.textContent = getRandomItem(reflectionPrompts);
}


// Purpose: Display faith cards and outline scripture, reflection, and filter setup.
function initializeFaith() {
  updateResults();
  displayRandomScripture();
  displayReflectionPrompt();


}


// ==================================================
// 23. FAMILY PAGE FUNCTIONALITY
// Purpose: Prepare the family page and its family activity features.
// ==================================================



// Purpose: Choose and display a family conversation question.
function displayConversationStarter() {

    const result = document.querySelector("#conversation-result");

    if (!result) return;

    result.textContent = getRandomItem(conversationStarters);
}


// Purpose: Display family cards and outline filters and conversation setup.
function initializeFamily() {
   updateResults();
   displayConversationStarter();


}


// ==================================================
// 24. EVENT LISTENERS
// Purpose: Connect clicks and form actions to the functions that respond to them.
// ==================================================

// Purpose: Connect existing controls and delegated card buttons; guard page-specific elements.
function setupEventListeners() {

    const searchForm = document.querySelector("#search-form");

    const dailyBloomButton = document.querySelector("#daily-bloom-button");

    const surpriseButton = document.querySelector("#surprise-button");

    const menuButton = document.querySelector(".menu-toggle");

    const navigation = document.querySelector("#site-navigation");

    const scriptureButton = document.querySelector("#scripture-button");

    const reflectionButton = document.querySelector("#reflection-button");

    const conversationButton = document.querySelector("#conversation-button");


    if (searchForm) {
        searchForm.addEventListener("submit", handleSearch);
    }

    if (dailyBloomButton) {
        dailyBloomButton.addEventListener("click", displayDailyBloom);
    }

    if (surpriseButton) {
        surpriseButton.addEventListener("click", surpriseMe);
    }

    if (scriptureButton) {
        scriptureButton.addEventListener("click", displayRandomScripture);
    }

    if (reflectionButton) {
        reflectionButton.addEventListener("click", displayReflectionPrompt);
    }

    if (conversationButton) {
        conversationButton.addEventListener("click", displayConversationStarter);
    }


    if (menuButton && navigation) {

        menuButton.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("open");

            menuButton.setAttribute("aria-expanded", isOpen);
        });
    }


    document.addEventListener("click", event => {

        const favorite = event.target.closest("[data-favorite]");

        const complete = event.target.closest("[data-complete]");

        const category = event.target.closest("[data-category]");

        if (favorite) {
            toggleFavorite(Number(favorite.dataset.favorite));
        }

        if (complete) {
            toggleCompleted(Number(complete.dataset.complete));
        }

        if (category) {
            selectCategory(category.dataset.category);
        }
    });


    document.querySelector("#saved-tab")?.addEventListener("click", () => {

        gardenView = "saved";

        displayFavorites();
    });

    document.querySelector("#completed-tab")?.addEventListener("click", () => {

        gardenView = "completed";

        displayFavorites();
    });


    const filterForm = document.querySelector("#filter-form");

    if (filterForm) {

        filterForm.addEventListener("submit", event => {

            event.preventDefault();

            updateResults();
        });

        filterForm.addEventListener("reset", resetFilters);
    }


    const sort = document.querySelector("#sort");

    if (sort) {
        sort.addEventListener("change", updateResults);
    }


    document.querySelectorAll("#site-navigation a").forEach(link => {

        const linkedPage = link.getAttribute("href");

        if (linkedPage === detectPage()) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}


// ==================================================
// 25. INITIALIZE THE WEBSITE
// Purpose: Start the correct JavaScript features when a page loads.
// ==================================================
// Purpose: Load saved IDs, connect shared controls, and initialize the current page.
function initializePage() {
    loadFavorites();
    setupEventListeners();
    switch(detectPage()){
        case "garden.html":
            initializeGarden();
            break;
        case "crafting.html":
            initializeCrafting();
            break;
        case "faith.html":
            initializeFaith();
            break;
        case "family.html":
            initializeFamily();
            break;
        default:
            initializeHome();
    }

}


// ==================================================
// 26. START THE PROGRAM
// Purpose: Begin the website setup after the JavaScript file loads.
// ==================================================

initializePage();
