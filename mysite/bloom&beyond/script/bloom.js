// Purpose: Import the activity data so this file can display it on the pages.
import{
    gardenActivities,
    faithActivities,
    craftingActivities,
    familyActivities
} from "./activities.js";
// The imported arrays are kept in activities.js so the data and page behavior stay separate.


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

// TODO: Add only the shared state needed for the current page, filters, favorites, and comparison.
let favoriteActivities=[];
let completedActivities=[];
let gardenView="saved";


// ==================================================
// 6. DOM ELEMENTS
// Purpose: Select HTML elements so JavaScript can read or update them.
// ==================================================

// TODO: Select shared and page-specific elements only where a function needs them.



// ==================================================
// 7. DETECT THE CURRENT PAGE
// Purpose: Identify which page is open so the correct activities can be used.
// ==================================================

function detectPage() {
    const page=window.location.pathname.split("/").pop();
    return page || "index.html";

}


// Purpose: Return the activity array that belongs to the current page.
function getPageActivities(page) {
    switch(page){
        case "garden.html":
            return gardenActivities;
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



// Purpose: Generate one HTML activity card from an activity object.




// Purpose: Place activity cards in the results container supplied by the caller.
function displayActivities(activities,selector="#search-results") {
    const results = document.querySelector(selector);

    if (!results) return;

    if (activities.length === 0) {
        results.textContent = "No matching activities found.";
        return;
    }

    results.innerHTML = activities.map(activity => createActivityCard(activity)).join("");


}



// ==================================================
// 10. SEARCH FUNCTIONALITY
// Purpose: Find activities that match words typed by the visitor.
// ==================================================
// search activity titles, categories, and descriptions for matching key words. 
    function searchActivities(activities, searchTerm) {
        const keyword = searchTerm.trim().toLowerCase();
    
    return activities.filter(activity => 
        activity.title.toLowerCase().includes(keyword) ||
        activity.category.toLowerCase().includes(keyword)||
        activity.description.toLowerCase().includes(keyword)
    );
}

function handleSearch(event) {
    // TODO: Search the current page's activities and handle pages without a results container.
    event.preventDefault();
    const input= document.querySelector("#search-input");
    if (!input || !document.querySelector("#search-results")) return;
    const searchTerm = input.value.trim();
    if(searchTerm ==="") {
        document.querySelector("#search-results").textContent ="";
        return;
    }
    const matches =searchActivities(
        allActivities,
        searchTerm
    );
    displayActivities(matches);
}


// ==================================================
// 11. FILTER FUNCTIONALITY
// Purpose: Narrow activities using the choices selected by the visitor.
// ==================================================

function getSelectedFilters() {
    return {
        interest: document.querySelector("#interest")?.value || "",
        mood: document.querySelector("#mood")?.value || "",
        time: document.querySelector("#time")?.value || ""
    };
}


function filterActivities(activities, filters) {
    return activities.filter(activity =>
        (!filters.interest || activity.category === filters.interest) &&
        (!filters.mood || activity.mood === filters.mood) &&
        (!filters.time || activity.time <= Number(filters.time))
    );
}


function updateResults() {
    const filters =getSelectedFilters();
    const matches =filterActivities(
        allActivities, filters
    );
    displayActivities(matches,"#activity-grid");



}


function resetFilters(event) {
    event.preventDefault();
    document.querySelectorAll("#filter-form select").forEach(select => {
        select.selectedIndex = 0;
    });
    updateResults();
}



// ==================================================
// 12. CATEGORY SELECTION
// Purpose: Let visitors choose a category and refresh the activity results.
// ==================================================

function selectCategory(category) {
    // TODO 1: Store the selected category in the filter state.
    // TODO 2: Update the category appearance and refresh the results.

}



// ==================================================
// 13. RANDOM SELECTION
// Purpose: Select one random item for features such as Surprise Me.
// ==================================================
//returns a random item or null if nothing is there 
function getRandomItem(items) {

    if(items.length==0){
        return null;
    }
    const randomIndex = Math.floor(
        Math.random() * items.length
    );
    return items[randomIndex]
}



// ==================================================
// 14. SURPRISE ME FUNCTIONALITY
// Purpose: Choose and display a random activity for the visitor.
// ==================================================
function surpriseMe() {
    const activities = getPageActivities(detectPage());
    const activity = getRandomItem(activities);
    displaySurprise(activity);

    // TODO: Decide whether Surprise Me should use selected filters.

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
        button.textContent = saved ? "Remove" : "Save Idea";
    });
}
function toggleCompleted(activityId) {
    if (completedActivities.includes(activityId)) {
        completedActivities = completedActivities.filter(id => id !== activityId);
    } else {
        completedActivities.push(activityId);
    }
    saveFavorites();
    displayFavorites();
}


function isFavorite(activityId) {


    return favoriteActivities.includes(activityId)

}


function displayFavorites() {
    const grid = document.querySelector("#favorites-grid");
    const heading = document.querySelector("#collection-heading");
    if (!grid || !heading) return;
    const showingCompleted = gardenView === "completed";
    heading.textContent = showingCompleted ? "Completed Activities" : "Ideas Waiting to Bloom";
    const ids = showingCompleted ? completedActivities :
        favoriteActivities.filter(id => !completedActivities.includes(id));
    const activities = allActivities.filter(activity => ids.includes(activity.id));
    if (activities.length === 0) {
        grid.innerHTML = `<p class="empty-message">${showingCompleted
            ? "Your completed activities will appear here."
            : "Your garden is waiting to grow. Save an activity to get started."}</p>`;
        return;
    }
    grid.innerHTML = activities.map(activity => createActivityCard(activity, true)).join("");
}



// ==================================================
// 16. LOCAL STORAGE
// Purpose: Keep saved favorites available after the visitor leaves and returns.
// ==================================================

function saveFavorites() {
    localStorage.setItem(
        "bloomFavorites",
        JSON.stringify(favoriteActivities)
    );
    localStorage.setItem(
        "bloomCompleted",
        JSON.stringify(completedActivities)
    );




}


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
// 17. COMPARE ACTIVITIES
// Purpose: Let visitors select activities and compare their details.
// ==================================================

function toggleComparison(activityId) {

    // TODO: Check whether the activity is already selected

    // TODO: Add or remove the activity ID

    // TODO: Limit the number of activities selected

    // TODO: Update the compare button appearance

    // TODO: Call displayComparison()

}


function displayComparison() {

    // TODO: Find the selected activity objects

    // TODO: Clear the previous comparison results

    // TODO: Display selected activities side by side

    // TODO: Compare titles

    // TODO: Compare time

    // TODO: Compare cost when available

    // TODO: Compare difficulty when available

    // TODO: Compare other relevant details

}


function clearComparison() {

    // TODO: Empty the comparison array

    // TODO: Clear the comparison results

    // TODO: Reset the compare buttons

}



// ==================================================
// 18. ACTIVITY DETAILS
// Purpose: Show more information when a visitor views an activity.
// ==================================================

function viewActivity(activityId) {

    // TODO: Find the activity using its ID

    // TODO: Research the find() array method

    // TODO: Display the full activity information

    // TODO: Display instructions

    // TODO: Display materials if available

    // TODO: Display additional resources if available

    // TODO: Decide how visitors close the activity details

}
function createActivityCard(activity, inGarden = false) {
    const saved = isFavorite(activity.id);
    const completed= completedActivities.includes(activity.id);
    return `<article class="activity-card">
        <img src="${activity.image}"
                 alt="${activity.title}"
                 loading="lazy">
         <h3>${activity.title}</h3>

            <p>${activity.description}</p>

            <p class="activity-details">
                ${activity.category} · ${activity.time} minutes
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
                        data-complete="${activity.id}">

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
// generates and displayse the activity cards on the homepage
function displayFeaturedActivities() {

    const featuredGrid = document.querySelector("#featured-grid");

    if (!featuredGrid) return;

    featuredGrid.innerHTML = allActivities
        .filter(activity => activity.featured)
        .map(activity => createActivityCard(activity))
        .join("");

}
//randomly selects and displays a daily bloom message
function displayDailyBloom(){
    const result= document.querySelector(
        "#daily-bloom-result"
    );
    if (!result) return;
    result.textContent=getRandomItem(dailyBlooms);
}

//loads homepage features
function initializeHome() {

    displayFeaturedActivities();
    displayDailyBloom();
    // TODO: Connect homepage category links

    // TODO: Connect homepage search

    // TODO: Connect homepage Surprise Me

}



// ==================================================
// 20. GARDEN PAGE FUNCTIONALITY
// Purpose: Prepare the garden page and its garden activity filters.
// ==================================================

function initializeGarden() {
    updateResults();
    displayFavorites();






}



// ==================================================
// 21. CRAFTING PAGE FUNCTIONALITY
// Purpose: Prepare the crafting page and its crafting activity filters.
// ==================================================

function initializeCrafting() {
    displayActivities(craftingActivities, "#crafting-grid");  

    // TODO: Load crafting activities

    // TODO: Display crafting activity cards

    // TODO: Prepare craft type filters

    // TODO: Prepare difficulty filters

    // TODO: Prepare materials filters

    // TODO: Prepare cost filters

}



// ==================================================
// 22. FAITH PAGE FUNCTIONALITY
// Purpose: Prepare the faith page, activities, scriptures, and reflections.
// ==================================================

function displayRandomScripture() {

    // TODO: Call getRandomItem() with the scriptures array

    // TODO: Display the selected scripture

    // TODO: Display the scripture reference

}


function displayReflectionPrompt() {

    // TODO: Call getRandomItem() with reflectionPrompts

    // TODO: Display the selected reflection question

}


function initializeFaith() {
    displayActivities(faithActivities, "#faith-grid");

    // TODO: Load faith activities

    // TODO: Display faith activity cards

    // TODO: Prepare spiritual topic filters

    // TODO: Display an initial scripture

    // TODO: Display an initial reflection prompt

    // TODO: Connect faith-specific buttons

}



// ==================================================
// 23. FAMILY PAGE FUNCTIONALITY
// Purpose: Prepare the family page and its family activity features.
// ==================================================

function displayFamilyChallenge() {

    // TODO: Call getRandomItem() with familyChallenges

    // TODO: Display the selected challenge

}


function displayConversationStarter() {

    // TODO: Call getRandomItem() with conversationStarters

    // TODO: Display the selected question

}


function initializeFamily() {
     displayActivities(familyActivities, "#family-grid");

    // TODO: Load family activities

    // TODO: Display family activity cards

    // TODO: Prepare age filters

    // TODO: Prepare budget filters

    // TODO: Prepare indoor and outdoor filters

    // TODO: Display an initial family challenge

    // TODO: Display an initial conversation question

    // TODO: Connect family-specific buttons

}



// ==================================================
// 24. EVENT LISTENERS
// Purpose: Connect clicks and form actions to the functions that respond to them.
// ==================================================

function setupEventListeners() {

    const searchForm = document.querySelector("#search-form");
    const dailyBloomButton = document.querySelector("#daily-bloom-button");
    const surpriseButton = document.querySelector("#surprise-button");
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#site-navigation");

    if (searchForm) {
        searchForm.addEventListener("submit", handleSearch);
    }

    if (dailyBloomButton) {
        dailyBloomButton.addEventListener("click", displayDailyBloom);
    }

    if (surpriseButton) {
        surpriseButton.addEventListener("click", surpriseMe);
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
        if (favorite) toggleFavorite(Number(favorite.dataset.favorite));
        if (complete) toggleCompleted(Number(complete.dataset.complete));
    });
    document.querySelector("#saved-tab")?.addEventListener("click", () => {
        gardenView = "saved";
        displayFavorites();
    });
    document.querySelector("#completed-tab")?.addEventListener("click", () => {
        gardenView = "completed";
        displayFavorites();
    });
    const filterForm =document.querySelector("#filter-form");
    if(filterForm){
        filterForm.addEventListener("submit",event =>{
            event.preventDefault();
            updateResults();
        });
        filterForm.addEventListener("reset",resetFilters);
    }
}
       
    
    
    // TODO: Check whether each HTML element exists
    // before adding its event listener

    // TODO: Listen for search input or search button clicks

    // TODO: Listen for filter form submission

    // TODO: Prevent unwanted page refreshes

    // TODO: Listen for reset filter button clicks

    // TODO: Listen for Surprise Me button clicks

    // TODO: Listen for category selection

    // TODO: Handle dynamically generated favorite buttons

    // TODO: Handle dynamically generated compare buttons

    // TODO: Handle activity details buttons

    // TODO: Listen for clear comparison button clicks

    // TODO: Connect page-specific event listeners





// ==================================================
// 25. INITIALIZE THE WEBSITE
// Purpose: Start the correct JavaScript features when a page loads.
// ==================================================
// determines which page to initialize/use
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
//starts the websites process 

initializePage();
