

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
        url: "",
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
        url: "",
        featured: false
    }
];


// Purpose: Store faith activities so visitors can find reflective activities.
export const faithActivities = [
     {
    id:11,
    topic: "Gratitude",
    ageGroup: "All Ages",
    title: "Gratitude Journal",
    mood: "Reflective",
    category: "Faith",
     description:"Reflect on things you're grateful for.",
    time: 30,
    image: "images/gratitude-journal.jpg",
    url: "https://ggia.berkeley.edu/practice/gratitude_journal?utm_source=bloomandbeyond",
    featured: true
    },
    {
    id:12,
    topic: "Gratitude",
    ageGroup: "All Ages",
    title: "Gratitude Journal",
    mood: "Reflective",
    category: "Faith",
     description:"Reflect on things you're grateful for.",
    time: 30,
    image: "images/gratitude-journal-faith.jpg",
    url: "https://ggia.berkeley.edu/practice/gratitude_journal?utm_source=bloomandbeyond",
    featured: true
    },
     {
        id: 13,
        topic: "Service",
        title: "Acts of service",
        mood: "Relaxed",
        category: "Faith",
        description: "Service one another",
        time: 30,
        ageGroup: "All Ages",
        budget: "Free",
        setting: "Outdoor",
        image: "images/actsofservice-faith.jpg",
        url: "",
        featured: false
    },
    {
        id: 14,
        topic: "Scripture Study",
        ageGroup: "All Ages",
        title: "Scripture Study",
        category: "Faith",
        mood: "Reflective",
        description: "",
        time: 30,
        image: "images/scripturestudy-faith.jpg",
        url: "",
        featured: false
    }
];


export const craftingActivities = [
{
    id:3,
    topic: "Paper Crafts",
    materials: ["Paper"],
    difficulty: "Beginner",
    season: "Year Round",
    title: "Paper Flowers",
    mood: "Creative",
    category: "Crafting",
    description:" Create beautiful decorations",
    time: 30,
    image: "images/paper-flowers.jpg",
    url: "https://www.redtedart.com/paper-crafts/",
    featured: true
    },
    {
        id: 15,
        topic: "Painting",
        materials: ["Paper", "Paint"],
        difficulty: "Beginner",
        season: "Year Round",
        title: "Watercolor Art",
        category: "Crafting",
        mood: "Creative",
        description: "",
        time: 30,
        image: "images/watercolorart-crafing.jpg",
        url: "https://www.craftpassion.com/arts-crafts-tutorials/painting-crafts/",
        featured: false
    },
    {
        id: 16,
        topic: "Handmade Gifts",
        materials: ["Fabric", "Thread"],
        difficulty: "Intermediate",
        season: "Year Round",
        title: "Floral Embroidery",
        category: "Crafting",
        mood: "Creative",
        description: "",
        time: 30,
        image: "images/flowerembrodiery-crafing.jpg",
        url: "https://diyjoy.com/crafts-craft-projects/",
        featured: false
    }
];



export const familyActivities = [

    // Family Game Night activity.
    {
        id: 4,
        title: "Family Game Night",
        mood: "Energetic",
        category: "Family",
        topic: "Game Night",
        description: "Bond with your family through play.",
        time: 30,
        ageGroup: "All Ages",
        budget: "Free",
        setting: "Indoor",
        image: "images/family-game.jpg",
        url: "https://familygameideas.com/guides/family-game-night/",
        featured: true
    },

    // Baking activity.
    {
        id: 7,
        title: "Bake Together",
        mood: "Creative",
        category: "Family",
        topic: "Cooking",
        description: "Make delicious treats and memories together.",
        time: 60,
        ageGroup: "All Ages",
        budget: "Low Cost",
        setting: "Indoor",
        image: "images/baketogether-fam.jpg",
        url: "",
        featured: false
    },

    // Outdoor nature activity.
    {
        id: 8,
        title: "Nature Walk",
        mood: "Relaxed",
        category: "Family",
        topic: "Outdoor Fun",
        description: "Explore nature and discover the beauty around you.",
        time: 30,
        ageGroup: "All Ages",
        budget: "Free",
        setting: "Outdoor",
        image: "images/naturewalk-fam.jpg",
        url: "",
        featured: false
    },
    {
        id: 9,
        title: "Acts of service",
        mood: "Relaxed",
        category: "Family",
        topic: "Service",
        description: "Service one another",
        time: 30,
        ageGroup: "All Ages",
        budget: "Free",
        setting: "Outdoor",
        image: "images/actsofservice-faith.jpg",
        url: "",
        featured: false
    }

    



];
