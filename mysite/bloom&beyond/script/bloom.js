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
function createActivityCard(activity) {
return `
        <article class="activity-card">

            <img src="${activity.image}"
                 alt="${activity.title}">
            <h3> ${activity.title}</h3>
            <p>${activity.description}</p>
            <a class="activity-button" href="${activity.url}">
            View Activity
            </a>  
</article>`;
}




// Purpose: Place activity cards in the results container supplied by the caller.
function displayActivities(activities,selector="#search-results") {
    // TODO: Use the selector parameter instead of the hardcoded search-results selector.
    const results = document.querySelector(
        "#search-results"
    );

    if (!results) return;

    if (activities.length === 0) {
        results.textContent = "No matching activities found.";
        return;
    }

    results.innerHTML = activities.map(createActivityCard).join("");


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

// Purpose: Read the filter values that are available on the current page.
function getSelectedFilters() {
    // TODO: Fix the incomplete filter object and add only fields used by the current page.
    return{
        interest:document("#interest")?.value|| "",
        mood:document.querySelector("#mood")?.value ||
        time:
    }

}


// Purpose: Return activities that match the selected filter values.
function filterActivities(activities, filters) {
    const selectedFilters = Object.entries(filters).filter(([, value]) =>
        value !== "" && value !== null && value !== undefined
    );

    return activities.filter(activity => selectedFilters.every(([property, value]) =>
        String(activity[property]).toLowerCase() === String(value).toLowerCase()
    ));

}


// Purpose: Combine the current search and filter choices before displaying results.
function updateResults() {
    // TODO 1: Get the current page activities, search value, and selected filters.
    // TODO 2: Apply search and filters, then display the final results in that page's grid.

}


// Purpose: Clear the current filters and refresh the activity results.
function resetFilters() {
    // TODO 1: Reset the current filter form and search value.
    // TODO 2: Refresh the activity results.

}



// ==================================================
// 12. CATEGORY SELECTION
// Purpose: Let visitors choose a category and refresh the activity results.
// ==================================================

// Purpose: Store a selected category and refresh the activity results.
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
    dailySuprise(activity);

    // TODO: Replace the undefined dailySuprise call with the intended display function.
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

// Purpose: Add or remove one activity from the visitor's favorites.
function toggleFavorite(activityId) {
    // TODO 1: Add or remove the activity ID from the favorites state.
    // TODO 2: Save the state and update visible favorite buttons.

}


// Purpose: Check whether one activity ID is saved as a favorite.
function isFavorite(activityId) {
    // TODO: Return whether the activity ID is present in the favorites state.

}


// Purpose: Display the visitor's saved activities or an empty-state message.
function displayFavorites() {
    // TODO 1: Find saved activity objects by ID.
    // TODO 2: Display the saved cards or an empty-state message.

}



// ==================================================
// 16. LOCAL STORAGE
// Purpose: Keep saved favorites available after the visitor leaves and returns.
// ==================================================

// Purpose: Save the favorites state in local storage.
function saveFavorites() {
    // TODO: Convert the favorites state to JSON and save it with localStorage.

}


// Purpose: Load the saved favorites state from local storage.
function loadFavorites() {
    // TODO: Read the saved JSON, handle missing data, and restore the favorites state.

}



// ==================================================
// 17. COMPARE ACTIVITIES
// Purpose: Let visitors select activities and compare their details. Optional feature.
// ==================================================

// Purpose: Add or remove one activity from the optional comparison list.
function toggleComparison(activityId) {
    // TODO 1: Add or remove the activity ID and enforce the assignment's selection limit.
    // TODO 2: Update button states and refresh the comparison display.

}


// Purpose: Display the selected activities for the optional comparison feature.
function displayComparison() {
    // TODO: Display the selected activity objects and compare their available details.

}


// Purpose: Clear the optional comparison list and its visible results.
function clearComparison() {
    // TODO: Clear comparison state, displayed results, and selected button styles.

}



// ==================================================
// 18. ACTIVITY DETAILS
// Purpose: Show more information when a visitor views an activity. Candidate for removal if unused.
// ==================================================

function viewActivity(activityId) {

    // TODO: Confirm whether this function is still used; external tutorial links may make it unnecessary.

}



// ==================================================
// 19. HOME PAGE FUNCTIONALITY
// Purpose: Load homepage-only features such as the featured activity cards.
// ==================================================
// Purpose: Generate and display featured activity cards on the homepage.
function displayFeaturedActivities() {

    const featuredGrid = document.querySelector("#featured-grid");

    if (!featuredGrid) return;

    featuredGrid.innerHTML = allActivities
        .filter(activity => activity.featured)
        .map(createActivityCard)
        .join("");

}
// Purpose: Select and display a random Daily Bloom message.
function displayDailyBloom(){
    const result= document.querySelector(
        "#daily-bloom-result"
    );
    if (!result) return;
    result.textContent=getRandomItem(dailyBlooms);
}

// Purpose: Start the homepage features that are already available.
function initializeHome() {

    displayFeaturedActivities();
    displayDailyBloom();
}



// ==================================================
// 20. GARDEN PAGE FUNCTIONALITY
// Purpose: Prepare the garden page and its garden activity filters.
// ==================================================

function initializeGarden() {
    displayActivities(gardenActivities,"#activity-grid");
    // TODO: Connect interest, mood, and time filters to the results.
    // TODO: Connect saved activity display; completed activities remain optional.

}



// ==================================================
// 21. CRAFTING PAGE FUNCTIONALITY
// Purpose: Prepare the crafting page and its crafting activity filters.
// ==================================================

function initializeCrafting() {
    displayActivities(craftingActivities, "#crafting-grid");  
    // TODO: Connect craft type, difficulty, materials, season, and cost filters.
    // TODO: Reuse surpriseMe() for the random craft generator.

}



// ==================================================
// 22. FAITH PAGE FUNCTIONALITY
// Purpose: Prepare the faith page, activities, scriptures, and reflections.
// ==================================================

function displayRandomScripture() {
    // TODO 1: Create or import the scripture collection and choose one item.
    // TODO 2: Display its text and reference in the existing scripture elements.

}


function displayReflectionPrompt() {
    // TODO 1: Create the reflection prompt collection and choose one prompt.
    // TODO 2: Display it in the existing reflection section.

}


function initializeFaith() {
    displayActivities(faithActivities, "#faith-grid");
    // TODO: Connect topic, study-time, and age-group filters.
    // TODO: Connect scripture, reflection, and other faith-specific buttons.

}



// ==================================================
// 23. FAMILY PAGE FUNCTIONALITY
// Purpose: Prepare the family page and its family activity features.
// ==================================================

function displayFamilyChallenge() {
    // TODO: Keep this optional and separate from the Adventure Jar feature.

}


function displayConversationStarter() {
    // TODO 1: Create the conversation starter collection and choose one question.
    // TODO 2: Display it in the existing conversation result element.

}


function initializeFamily() {
     displayActivities(familyActivities, "#family-grid");
    // TODO: Connect age, budget, and indoor/outdoor filters.
    // TODO: Reuse surpriseMe() for the Adventure Jar.
    // TODO: Connect the conversation starter button; Family Challenge remains optional.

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
    // TODO: Add guarded listeners for filters, favorites, and page-specific controls.
}

// ==================================================
// 25. INITIALIZE THE WEBSITE
// Purpose: Start the correct JavaScript features when a page loads.
// ==================================================
// determines which page to initialize/use
function initializePage() {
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
