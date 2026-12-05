// Data guide: Keep IDs unique across all arrays. Reuse matching category and mood values.
// TODO: For new filter fields, choose consistent property names in the data, HTML controls, and JavaScript.
// Purpose: Store garden activities so the website can display and link to them.
export const gardenActivities = [
    {
    id:1,
    title: "Grow an Herb Garden",
    category: "Garden",
     description:"Bring a little nature indoors by growing your own herbs.",
    mood:"Relaxed",
    time: 30,
    image: "images/garden-activity.jpg",
        url: "https://extension.psu.edu/growing-herbs-indoors",
    featured: true
    },
   
    
     
    {
        id: 5,
        title: "Press Wildflowers",
        category: "Garden",
        description: "Preserve the beauty of flowers by pressing them between the pages of a book.",
        mood: "Creative",
        time: 20,
        image: "images/garden-wildflowers.jpg",
        featured: false
    },
    {
        id: 6,
        title: "Create a Butterfly Garden",
        category: "Garden",
        description: "Plant nectar-rich flowers to attract butterflies and other pollinators.",
        mood: "Relaxed",
        time: 60,
        image: "images/butterfly-garden.jpg",
        featured: false
    }
];


// Purpose: Store faith activities so visitors can find reflective activities.
export const faithActivities = [
     {
    id:2,
    title: "Gratitude Journal",
    mood: "Reflective",
    category: "Faith",
     description:"Reflect on things you're grateful for.",
    time: 30,
    image: "images/gratitude-journal.jpg",
    url: "https://ggia.berkeley.edu/practice/gratitude_journal?utm_source=bloomandbeyond",
    featured: true
    },
    
];

// TODO: Add Scripture Study, Acts of Service, General Conference Study, and Family Scripture Study.
// Include unique IDs, existing image paths, URLs chosen by you, featured status, topic, study time, and age group.

// Purpose: Store crafting activities so visitors can find creative projects.
export const craftingActivities = [
{
    id:3,
    title: "Paper Flowers",
    mood: "Creative",
    category: "Crafting",
    description:" Create beautiful decorations",
    time: 30,
    image: "images/paper-flowers.jpg",
    url: "https://www.thecraftaholicwitch.com/paper-flowers/?utm_source=bloomandbeyond",
    featured: true
    },
];

// TODO: Add Watercolor Art and Floral Embroidery.
// Include unique IDs, existing images, mood, featured status, materials, difficulty, season, and time.
// Optional tutorial URLs should point to resources you have reviewed; cards already handle missing URLs.

// Purpose: Store family activities so visitors can find activities to do together.
export const familyActivities = [
    {
    id:4,
    title: "Family Game Night",
    mood: "Energetic",
    category: "Family",
    description:" Bond with your family through play.",
    time: 30,
    image: "images/family-game.jpg",
    url: "https://familygameideas.com/guides/family-game-night/?utm_source=bloomandbeyond",
    featured: true
    },
];

// TODO: Add Bake Together, Nature Walk, Blanket Fort, Family Picnic, and Conversation Starters.
// Include unique IDs, existing image paths, URLs chosen by you, featured status, age group, budget, setting, participants, and time.
