postsMAJ.createPost({

    id: "post_01",

    page: "left",

    x: 30,
    y: 10,
    width: 40,

    username: "neonAngl",

    profileIcon: "../assets/profiles/default.jpg",

    timestamp: "18:19 Monday October 3, 2005",

    timelineTime: 1,

    text: "Girls omg, Pierre left his pen at my desk 😍 what do you think it means?? \n He was showing me the equation for the momentum calculation. I’m going to keep it next to my rosary \n <333333",

    comments: 2,

    prayers: 12,

    commentEntries: [
        {
            username: "qweencece",
            date: "October 3rd, 2005 · 06:21 PM",
            profileIcon: "../assets/profiles/default.jpg",
            text: "bruuuuh his pen ??? "
        },
        {
            username: "Or3liα333",
            date: "October 3rd, 2005 · 06:24 PM",
            profileIcon: "../assets/profiles/default.jpg",
            text: " NO WAY ?! "
        }
    ],

    scriptedComment: {
        username: "sparklizz",
        date: "October 3rd, 2005 · 06:30 PM",
        profileIcon: "../assets/profiles/default.jpg",
        text: "What do you think about the fact that there is no enough fantasy in our world ? like why there is no unicorn ? or magic spell ???? "
    }

});


postsMAJ.createPost({

    id: "post_02",

    page: "right",

    x: 8,
    y: 10,
    width: 42,

    username: "neonAngl",

    profileIcon: "../assets/profiles/default.jpg",

    timestamp: "September 4th, 02:20 PM",

    timelineTime: 10,

    text: "Does anyone wants to kill Therese with me ?",

    comments: 0,

    prayers: 1,

    scriptedComment: {
        username: "sparklizz",
        date: "October 4th, 2005 · 02:28 PM",
        profileIcon: "../assets/profiles/default.jpg",
        text: "ME !!!! "
    }

});

postsMAJ.createPost({

    id: "post_03",

    spread: 2,
    page: "left",

    x: 30,
    y: 30,
    width: 40,

    username: "ⵜgardeniaⵜ ",

    profileIcon: "../assets/profiles/default.jpg",

    timestamp: "September 5th, 11:15 AM",

    delayAfterVisit: 5,

    text: "are we really gonna start taking his stuff now? I thought we were just writing poems",

    comments: 0,

    prayers: 0,

    commentEntries: [
        {
            username: "qweencece",
            date: "October 3rd, 2005 · 06:21 PM",
            profileIcon: "../assets/profiles/default.jpg",
            text: "Best idea of the century ^ o ^ "
        },
        {
            username: "ⵜgardeniaⵜ",
            date: "October 3rd, 2005 · 06:24 PM",
            profileIcon: "../assets/profiles/default.jpg",
            text: "you are obsessed ? "
        }
    ],

    scriptedComment: {
        username: "sparklizz",
        date: "September 5th, 2005 · 11:20 AM",
        profileIcon: "../assets/profiles/default.jpg",
        text: "I love pandi panda of Chantal Goya ..."
    }

});

Timeline.play();
