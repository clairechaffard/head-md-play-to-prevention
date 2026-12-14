const postsMAJ = {

    posts: [],

    createPost({
        id,
        page = "left",

        x = 5,
        y = 5,
        width = 40,

        username,
        profileIcon,

        timestamp,
        timelineTime = 0,

        text,

        comments = 0,
        prayers = 0
    }) {

        const template = document.getElementById("post-template");
        const post = template.content.cloneNode(true);
        const article = post.querySelector(".post");

        article.id = id;
        article.style.left = `${x}%`;
        article.style.top = `${y}%`;
        article.style.width = `${width}%`;

        const icon = article.querySelector(".post-profile-icon");
        icon.src = profileIcon;

        icon.alt = `${username}'s profile`;

        article.querySelector(".post-username").textContent = username;

        article.querySelector(".post-timestamp").textContent = timestamp;

        article.querySelector(".post-text").textContent = text;

        article.querySelector(".comment-count").textContent = comments;

        const prayerCount = article.querySelector(".prayer-count");
        prayerCount.textContent = prayers;

        article.querySelector(".prayer-button").addEventListener("click", () => {
            prayerCount.textContent = Number(prayerCount.textContent) + 1;
        });

        const container = page === "left"
            ? document.getElementById("left-page-content")
            : document.getElementById("right-page-content");

        const postData = {
            id,
            page,
            timelineTime,
            element: article,
            visible: false
        };

        this.posts.push(postData);
        article.style.display = "none";
        container.appendChild(post);

        return postData;

    },

    showPost(id) {
        const post = this.posts.find(p => p.id === id);
        if (!post) return;
        post.visible = true;
        post.element.style.display = "block";
    },

    hidePost(id) {
        const post = this.posts.find(p => p.id === id);
        if (!post) return;
        post.visible = false;
        post.element.style.display = "none";

    }

};
