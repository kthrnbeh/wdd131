
// ==================================================
// BLOOM & BEYOND
// Shared JavaScript for all five pages
// ==================================================


// ==================================================
// 1. IMPORTS
// ==================================================

// TODO: Import activity data when we create our data file

// TODO: Import additional modules if needed



// ==================================================
// 2. ACTIVITY DATA
// Arrays and objects
// ==================================================

// GARDEN ACTIVITIES

const gardenActivities = [

    // TODO: Create activity objects

    // Possible object properties:
    // id
    // title
    // description
    // category
    // mood
    // time
    // participants
    // image
    // instructions

];


// CRAFTING ACTIVITIES

const craftingActivities = [

    // TODO: Create crafting activity objects

    // Possible object properties:
    // id
    // title
    // description
    // category
    // difficulty
    // time
    // materials
    // cost
    // image
    // instructions

];


// FAITH ACTIVITIES

const faithActivities = [

    // TODO: Create faith activity objects

    // Possible object properties:
    // id
    // title
    // description
    // category
    // topic
    // scripture
    // time
    // age
    // participants
    // image
    // instructions

];


// FAMILY ACTIVITIES

const familyActivities = [

    // TODO: Create family activity objects

    // Possible object properties:
    // id
    // title
    // description
    // category
    // age
    // participants
    // time
    // cost
    // location
    // materials
    // image
    // instructions

];


// ==================================================
// 3. ADDITIONAL DATA COLLECTIONS
// ==================================================

const scriptures = [

    // TODO: Create scripture objects

    // Scripture text
    // Reference
    // Spiritual topic

];


const reflectionPrompts = [

    // TODO: Add spiritual reflection questions

];


const familyChallenges = [

    // TODO: Add family challenges

];


const conversationStarters = [

    // TODO: Add family conversation questions

];



// ==================================================
// 4. COMBINE ACTIVITY COLLECTIONS
// ==================================================

// TODO: Create a collection containing all activities

// TODO: Research the spread operator (...)

// TODO: Make sure every activity has a unique ID

// TODO: Identify activities to feature on the homepage



// ==================================================
// 5. GLOBAL VARIABLES AND STATE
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
// Connect JavaScript to HTML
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
// ==================================================

function detectPage() {

    // TODO: Determine which HTML page is open

    // TODO: Research window.location.pathname

    // TODO: Identify Home, Garden, Crafting, Faith, or Family

    // TODO: Return the current page

}


function getPageActivities(page) {

    // TODO: Check which page was passed into the function

    // TODO: Select the appropriate activity array

    // TODO: Return that activity array

}



// ==================================================
// 8. CREATE ACTIVITY CARDS
// DOM manipulation
// ==================================================

function createActivityCard(activity) {

    // TODO: Receive one activity object

    // TODO: Create the card container

    // TODO: Add the activity-card class

    // TODO: Display the activity image

    // TODO: Display the activity title

    // TODO: Display the activity description

    // TODO: Display time and category

    // TODO: Display additional details when available

    // TODO: Add the view activity button

    // TODO: Add the favorite button

    // TODO: Add the compare button

    // TODO: Return the completed card

}



// ==================================================
// 9. DISPLAY ACTIVITIES
// ==================================================

function displayActivities(activities) {

    // TODO: Find the correct activity grid

    // TODO: Clear previous results

    // TODO: Check whether the array is empty

    // TODO: Loop through the activities

    // TODO: Call createActivityCard for each activity

    // TODO: Add each card to the activity grid

    // TODO: Update the results counter

    // TODO: Display or hide the empty results message

}



// ==================================================
// 10. SEARCH FUNCTIONALITY
// ==================================================

function searchActivities(activities, searchTerm) {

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



// ==================================================
// 11. FILTER FUNCTIONALITY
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
// ==================================================

function selectCategory(category) {

    // TODO: Receive the selected category

    // TODO: Update the category filter

    // TODO: Highlight the selected category

    // TODO: Call updateResults()

}



// ==================================================
// 13. RANDOM SELECTION
// Reusable function
// ==================================================

function getRandomItem(items) {

    // TODO: Check whether the array is empty

    // TODO: Generate a random number

    // TODO: Research Math.random()

    // TODO: Research Math.floor()

    // TODO: Use the random number as an array index

    // TODO: Return the selected item

}



// ==================================================
// 14. SURPRISE ME FUNCTIONALITY
// ==================================================

function surpriseMe() {

    // TODO: Determine which page the visitor is on

    // TODO: Get the available activities

    // TODO: Decide whether to respect selected filters

    // TODO: Call getRandomItem()

    // TODO: Handle the situation when no activities match

    // TODO: Display the selected activity

    // TODO: Allow the visitor to generate another activity

}


function displaySurprise(activity) {

    // TODO: Find the surprise-result container

    // TODO: Clear the previous suggestion

    // TODO: Create the activity card

    // TODO: Display the new suggestion

}



// ==================================================
// 15. FAVORITES FUNCTIONALITY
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
// Save information between visits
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
// index.html
// ==================================================

function displayFeaturedActivities() {

    // TODO: Select featured activities

    // TODO: Find the featured-grid container

    // TODO: Generate featured activity cards

}


function initializeHome() {

    // TODO: Display featured activities

    // TODO: Connect homepage category links

    // TODO: Connect homepage search

    // TODO: Connect homepage Surprise Me

}



// ==================================================
// 20. GARDEN PAGE FUNCTIONALITY
// garden.html
// ==================================================

function initializeGarden() {

    // TODO: Load Garden activities

    // TODO: Display Garden activity cards

    // TODO: Prepare mood filters

    // TODO: Prepare interest filters

    // TODO: Prepare available time filters

}



// ==================================================
// 21. CRAFTING PAGE FUNCTIONALITY
// crafting.html
// ==================================================

function initializeCrafting() {

    // TODO: Load crafting activities

    // TODO: Display crafting activity cards

    // TODO: Prepare craft type filters

    // TODO: Prepare difficulty filters

    // TODO: Prepare materials filters

    // TODO: Prepare cost filters

}



// ==================================================
// 22. FAITH PAGE FUNCTIONALITY
// faith.html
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

    // TODO: Load faith activities

    // TODO: Display faith activity cards

    // TODO: Prepare spiritual topic filters

    // TODO: Display an initial scripture

    // TODO: Display an initial reflection prompt

    // TODO: Connect faith-specific buttons

}



// ==================================================
// 23. FAMILY PAGE FUNCTIONALITY
// family.html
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
// Connect visitor actions to functions
// ==================================================

function setupEventListeners() {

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

}



// ==================================================
// 25. INITIALIZE THE WEBSITE
// Starting point of the JavaScript
// ==================================================

function initializePage() {

    // TODO: Detect the current page

    // TODO: Load saved favorites

    // TODO: Select the correct activity collection

    // TODO: Call the correct page initialization function

    // TODO: Set up event listeners

}



// ==================================================
// 26. START THE PROGRAM
// ==================================================

// TODO: Call initializePage() when the HTML is ready

// TODO: Research DOMContentLoaded
