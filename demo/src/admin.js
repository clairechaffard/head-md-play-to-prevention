postsMAJ.createPost({

    id: "post_01",

    page: "left",

    x: 30,
    y: 10,
    width: 72,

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
            date: "18:21 Monday October 3, 2005",
            profileIcon: "../assets/profiles/default.jpg",
            text: "bruuuuh his pen ??? "
        },
        {
            username: "Or3liα333",
            date: "18:24 Monday October 3, 2005",
            profileIcon: "../assets/profiles/default.jpg",
            text: " NO WAY ?! "
        }
    ],

    scriptedComment: {
        username: "sparklizz",
        date: "18:31 Monday October 3, 2005",
        profileIcon: "../assets/profiles/default.jpg",
        text: "What do you think about the fact that there is no enough fantasy in our world ? like why there is no unicorn ? or magic spell ???? "
    }

});


postsMAJ.createPost({

    id: "post_02",

    page: "right",

    x: 8,
    y: 10,
    width: 72,

    username: "neonAngl",

    profileIcon: "../assets/profiles/default.jpg",

    timestamp: "9:05 Tuesday October 4, 2005",

    timelineTime: 10,

    text: "Does anyone wants to kill Therese with me ?",

    comments: 0,

    prayers: 1,

    scriptedComment: {
        username: "sparklizz",
        date: "12:34 Tuesday October 4, 2005",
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
    width: 72,

    username: "or3lia333",

    profileIcon: "../assets/profiles/default.jpg",

    timestamp: "11:53 Wednesday October 5, 2005",

    delayAfterVisit: 5,

    text: "are we really gonna start taking his stuff now? I thought we were just writing poems",

    comments: 0,

    prayers: 0,

    commentEntries: [
        {
            username: "qweencece",
            date: "12:01 Wednesday October 5, 2005",
            profileIcon: "../assets/profiles/default.jpg",
            text: "Best idea of the century ^ o ^ "
        },
        {
            username: "ⵜgardeniaⵜ",
            date: "14:10 Wednesday October 5, 2005",
            profileIcon: "../assets/profiles/default.jpg",
            text: "Aren't you all obsessed ? "
        }
    ],

    scriptedComment: {
        username: "sparklizz",
        date: "16:16 wednesday October 5, 2005",
        profileIcon: "../assets/profiles/default.jpg",
        text: "waouf"
    }

});

postsMAJ.configurePlayerPosts([
    {
        spread: 1,
        x: 8,
        y: 48,
        width: 72,
        username: "sparklizz",
        profileIcon: "../assets/profiles/default.jpg",
        timestamp: "15:28 Saturday October 8, 2005",
        text: "I love Aya's COOKIES", 
        scriptedComment: {
        username: "sparklizz",
        date: "16:16 wednesday October 5, 2005",
        profileIcon: "../assets/profiles/default.jpg",
        text: "waouf"
    }
    },
    {
        spread: 2,
        x: 8,
        y: 48,
        width: 72,
        username: "sparklizz",
        profileIcon: "../assets/profiles/default.jpg",
        timestamp: "9:36 Monday October 10, 2005",
        text: "What do you think of Chantal Goya song ? "
    }, 
        {
        spread: 3,
        x: 8,
        y: 48,
        width: 72,
        username: "sparklizz",
        profileIcon: "../assets/profiles/default.jpg",
        timestamp: "9:36 Monday October 17, 2005",
        text: "miaou miaou"
    }, 

]);

Timeline.play();
