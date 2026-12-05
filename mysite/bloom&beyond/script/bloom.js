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

// TODO: Create a variable for the current page

// TODO: Create a variable for the current activities

// TODO: Create a variable for filtered activities

// TODO: Create an array for favorite activities

// TODO: Create an array for selected comparison activities

// TODO: Create a variable for the search value

// TODO: Create an object for selected filters



// ==================================================
// 6. DOM ELEMENTS
// Purpose: Select HTML elements so JavaScript can read or update them.
// ==================================================

// TODO: Select the search input

// TODO: Select the search button

// TODO: Select the filter form

// TODO: Select the Surprise Me button

// TODO: Select the Surprise Me result container

// TODO: Select the activity grid for the current page

// TODO: Select the empty results container

// TODO: Select the comparison results container

// TODO: Select additional page-specific elements



// ==================================================
// 7. DETECT THE CURRENT PAGE
// Purpose: Identify which page is open so the correct activities can be used.
// ==================================================

function detectPage() {
    const page=window.location.pathname.split("/").pop();
    return page || "index.html";

    // TODO: Determine which HTML page is open

    // TODO: Research window.location.pathname

    // TODO: Identify Home, Garden, Crafting, Faith, or Family

    // TODO: Return the current page

}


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


    // TODO: Check which page was passed into the function

    // TODO: Select the appropriate activity array

    // TODO: Return that activity array

}



// Purpose: Turn one activity object  from an Html card .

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




// Purpose: Filter featured activities and place their cards into the homepage grid.

function displayActivities(activities,selector="#search-results") {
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
    // TODO: Convert the search term to lowercase

    // TODO: Remove unnecessary spaces

    // TODO: Search through the activity array

    // TODO: Check activity titles

    // TODO: Check activity descriptions

    // TODO: Check categories

    // TODO: Research includes()

    // TODO: Research filter()

    // TODO: Return matching activities

}

function handleSearch(event) {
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

function getSelectedFilters() {

    // TODO: Read the selected form values

    // TODO: Identify which filters exist on this page

    // TODO: Store the selected values in an object

    // TODO: Return the filter object

}


function filterActivities(activities, filters) {

    // TODO: Loop through the activities using filter()

    // TODO: Check the category

    // TODO: Check the available time

    // TODO: Check the mood, if applicable

    // TODO: Check difficulty, if applicable

    // TODO: Check cost, if applicable

    // TODO: Check age group, if applicable

    // TODO: Check participants, if applicable

    // TODO: Ignore filters that were not selected

    // TODO: Return matching activities

}


function updateResults() {

    // TODO: Get the activities for the current page

    // TODO: Get the current search value

    // TODO: Get the selected filters

    // TODO: Apply the search function

    // TODO: Apply the filter function

    // TODO: Display the final results

}


function resetFilters() {

    // TODO: Reset the filter form

    // TODO: Clear selected filter values

    // TODO: Clear the search value if desired

    // TODO: Call updateResults()

}



// ==================================================
// 12. CATEGORY SELECTION
// Purpose: Let visitors choose a category and refresh the activity results.
// ==================================================

function selectCategory(category) {

    // TODO: Receive the selected category

    // TODO: Update the category filter

    // TODO: Highlight the selected category

    // TODO: Call updateResults()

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
    // TODO: Check whether the array is empty

    // TODO: Generate a random number

    // TODO: Research Math.random()

    // TODO: Research Math.floor()

    // TODO: Use the random number as an array index

    // TODO: Return the selected item

}



// ==================================================
// 14. SURPRISE ME FUNCTIONALITY
// Purpose: Choose and display a random activity for the visitor.
// ==================================================
// selects a random activity from all four categories
function surpriseMe() {
    const activities = getPageActivities(detectPage());
    const activity = getRandomItem(activities);
    dailySuprise(activity);

    // TODO: Determine which page the visitor is on

    // TODO: Get the available activities

    // TODO: Decide whether to respect selected filters

    // TODO: Call getRandomItem()

    // TODO: Handle the situation when no activities match

    // TODO: Display the selected activity

    // TODO: Allow the visitor to generate another activity

}

// displays the randomly selected activity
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

    // TODO: Check whether the activity is already saved

    // TODO: Add it if it is not saved

    // TODO: Remove it if it is already saved

    // TODO: Update local storage

    // TODO: Update the appearance of favorite buttons

}


function isFavorite(activityId) {

    // TODO: Check whether an ID exists in the favorites array

    // TODO: Return true or false

}


function displayFavorites() {

    // TODO: Retrieve saved activity IDs

    // TODO: Find the matching activity objects

    // TODO: Display the saved activities

    // TODO: Display a message if no favorites exist

}



// ==================================================
// 16. LOCAL STORAGE
// Purpose: Keep saved favorites available after the visitor leaves and returns.
// ==================================================

function saveFavorites() {

    // TODO: Convert favorites into JSON

    // TODO: Research JSON.stringify()

    // TODO: Save favorites using localStorage.setItem()

}


function loadFavorites() {

    // TODO: Retrieve favorites using localStorage.getItem()

    // TODO: Research JSON.parse()

    // TODO: Handle the situation when nothing is saved

    // TODO: Restore the favorites array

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
        .map(createActivityCard)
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
    displayActivities(gardenActivities,"#activity-grid");
    // TODO: Load Garden activities

    // TODO: Display Garden activity cards

    // TODO: Prepare mood filters

    // TODO: Prepare interest filters

    // TODO: Prepare available time filters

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
