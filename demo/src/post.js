const postsMAJ = {

    posts: [],
    currentSpread: 1,
    activeCommentPost: null,
    playerPosts: [],
    activePlayerPost: null,

    createPost({
        id,
        page = "left",
        spread = 1,

        x = 5,
        y = 5,
        width = 40,

        username,
        profileIcon,

        timestamp,
        timelineTime = 0,
        delayAfterVisit,

        text,

        comments = 0,
        prayers = 0,
        commentEntries = [],
        scriptedComment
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


        const commentCount = article.querySelector(".comment-count");
        commentCount.textContent = comments;

        const prayerCount = article.querySelector(".prayer-count");
        prayerCount.textContent = prayers;

        const prayerButton = article.querySelector(".prayer-button");
        const prayerIcon = prayerButton.querySelector("img");

        prayerButton.addEventListener("click", () => {
            prayerCount.textContent = Number(prayerCount.textContent) + 1;
            prayerIcon.src = "../assets/posts/slaycol.png";
        });

        const container = page === "left"
            ? document.getElementById("left-page-content")
            : document.getElementById("right-page-content");

        const postData = {
            id,
            page,
            spread,
            x,
            width,
            timelineTime,
            delayAfterVisit,
            commentEntries: commentEntries.map(comment => ({ ...comment })),
            scriptedComment,
            commentProgress: 0,
            scriptedCommentPublished: false,
            commentDraftEntry: null,
            commentCountElement: commentCount,
            element: article,
            visible: false
        };

        article.querySelector(".comment-button").addEventListener("click", () => {
            this.openComments(id);
        });

        this.posts.push(postData);
        article.style.display = "none";
        container.appendChild(post);

        return postData;

    },

    configurePlayerPosts(configurations) {
        const spreads = configurations.map(config => config.spread || 1);
        if (new Set(spreads).size !== spreads.length) {
            throw new Error("Configure only one player post per spread.");
        }

        this.playerPosts = configurations.map(config => {
            const spread = config.spread || 1;
            const post = this.createPost({
                ...config,
                id: `player-post-${spread}`,
                page: "right",
                spread,
                timelineTime: Number.POSITIVE_INFINITY,
                text: ""
            });
            post.playerText = config.text;
            post.playerProgress = 0;
            post.playerPublished = false;
            post.element.classList.add("player-post-draft");
            return post;
        });
        this.updatePlayerPostComposer();
    },

    updatePlayerPostComposer() {
        const composeButton = document.getElementById("player-post-compose-button");
        const actions = document.getElementById("player-post-actions");
        if (!composeButton || !actions) return;

        const post = this.playerPosts.find(item => item.spread === this.currentSpread);
        composeButton.hidden =
            !post || post.playerPublished || this.activePlayerPost !== null;
        actions.hidden = this.activePlayerPost === null;
    },

    beginPlayerPost() {
        if (this.activePlayerPost) return;
        const post = this.playerPosts.find(item => item.spread === this.currentSpread);
        if (!post || post.playerPublished) return;

        const textElement = post.element.querySelector(".post-text");
        textElement.id = "player-post-text-editor";
        textElement.classList.add("player-post-text");
        textElement.tabIndex = 0;
        textElement.setAttribute("role", "textbox");
        textElement.setAttribute("aria-readonly", "true");
        textElement.setAttribute("aria-label", "Press any key to reveal the post");

        const value = document.createElement("span");
        value.className = "comment-draft-value";
        const cursor = document.createElement("span");
        cursor.className = "comment-typing-cursor";
        cursor.setAttribute("aria-hidden", "true");
        textElement.append(value, cursor);

        const availableWidth = 100 - post.x;
        post.element.style.width = `${Math.max(post.width, Math.min(72, availableWidth))}%`;
        post.playerProgress = 0;
        this.activePlayerPost = post;
        post.visible = true;
        post.element.style.display = "block";
        document.getElementById("player-post-publish").disabled =
            Array.from(post.playerText).length > 0;
        this.updatePlayerPostComposer();
        textElement.focus();
    },

    handlePlayerPostKeydown(event) {
        if (
            !this.activePlayerPost
            || event.target.id !== "player-post-text-editor"
        ) return;
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        if (event.key.length !== 1 && event.key !== "Enter") return;

        event.preventDefault();
        const post = this.activePlayerPost;
        const target = Array.from(post.playerText);
        post.playerProgress = Math.min(post.playerProgress + 1, target.length);
        event.target.querySelector(".comment-draft-value").textContent =
            target.slice(0, post.playerProgress).join("");
        document.getElementById("player-post-publish").disabled =
            post.playerProgress < target.length;
    },

    cancelPlayerPost() {
        const post = this.activePlayerPost;
        if (!post) return;

        const textElement = post.element.querySelector(".post-text");
        textElement.textContent = "";
        textElement.removeAttribute("id");
        textElement.removeAttribute("tabindex");
        textElement.removeAttribute("role");
        textElement.removeAttribute("aria-readonly");
        textElement.removeAttribute("aria-label");
        textElement.classList.remove("player-post-text");

        post.element.style.width = `${post.width}%`;
        post.playerProgress = 0;
        this.activePlayerPost = null;
        this.hidePost(post.id);
        document.getElementById("player-post-publish").disabled = true;
        this.updatePlayerPostComposer();
    },

    publishPlayerPost() {
        const post = this.activePlayerPost;
        if (!post || post.playerPublished) return;
        if (post.playerProgress < Array.from(post.playerText).length) return;

        const textElement = post.element.querySelector(".post-text");
        textElement.textContent = post.playerText;
        textElement.removeAttribute("id");
        textElement.removeAttribute("tabindex");
        textElement.removeAttribute("role");
        textElement.removeAttribute("aria-readonly");
        textElement.removeAttribute("aria-label");
        textElement.classList.remove("player-post-text");
        post.element.classList.remove("player-post-draft");

        post.element.style.width = `${post.width}%`;
        post.timelineTime = Timeline.currentTime;
        post.playerPublished = true;
        this.activePlayerPost = null;
        this.showPost(post.id);
        this.updatePlayerPostComposer();
    },

    openComments(id) {
        const post = this.posts.find(item => item.id === id);
        const dialog = document.getElementById("comments-dialog");
        if (!post || !dialog) return;

        this.activeCommentPost = post;
        this.renderComments(post);
        document.getElementById("comment-actions").hidden = true;
        const composeButton = document.getElementById("comment-compose-button");
        composeButton.hidden = post.scriptedCommentPublished;
        composeButton.disabled = !post.scriptedComment;
        dialog.showModal();
    },

    renderComments(post) {
        const list = document.getElementById("comments-list");
        list.replaceChildren();

        if (post.commentEntries.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.className = "comments-empty";
            emptyMessage.textContent = "No comments yet.";
            list.appendChild(emptyMessage);
            return;
        }

        post.commentEntries.forEach(comment => {
            list.appendChild(this.createCommentEntry(comment));
        });
    },

    createCommentEntry(comment, isDraft = false) {
        const entry = document.createElement("article");
        entry.className = "comment-entry";

        const avatar = document.createElement("img");
        avatar.className = "comment-avatar";
        avatar.src = comment.profileIcon;
        avatar.alt = `${comment.username}'s profile`;

        const content = document.createElement("div");
        content.className = "comment-entry-content";

        const heading = document.createElement("div");
        heading.className = "comment-entry-heading";

        const username = document.createElement("strong");
        username.textContent = comment.username;

        const date = document.createElement("time");
        date.textContent = comment.date;

        heading.append(username, date);
        content.appendChild(heading);

        if (isDraft) {
            const text = document.createElement("div");
            text.id = "comment-draft";
            text.className = "comment-draft-text";
            text.tabIndex = 0;
            text.setAttribute("role", "textbox");
            text.setAttribute("aria-readonly", "true");
            text.setAttribute("aria-label", "Press any key to reveal the comment");

            const value = document.createElement("span");
            value.className = "comment-draft-value";
            const cursor = document.createElement("span");
            cursor.className = "comment-typing-cursor";
            cursor.setAttribute("aria-hidden", "true");

            text.append(value, cursor);
            content.appendChild(text);
        } else {
            const text = document.createElement("p");
            text.textContent = comment.text;
            content.appendChild(text);
        }

        entry.append(avatar, content);
        return entry;
    },

    showPost(id) {
        const post = this.posts.find(p => p.id === id);
        if (!post) return;
        post.visible = true;
        post.element.style.display = post.spread === this.currentSpread ? "block" : "none";
    },

    hidePost(id) {
        const post = this.posts.find(p => p.id === id);
        if (!post) return;
        post.visible = false;
        post.element.style.display = "none";

    },

    setSpread(spread) {
        this.currentSpread = Math.max(1, spread);
        Timeline.enterSpread(this.currentSpread);

        if (this.activePlayerPost && this.activePlayerPost.spread !== this.currentSpread) {
            this.cancelPlayerPost();
        }

        this.posts.forEach(post => {
            post.element.style.display =
                post.visible && post.spread === this.currentSpread ? "block" : "none";
        });

        const pageIndicator = document.getElementById("book-page-indicator");
        const previousPageButton = document.getElementById("previous-page");
        if (pageIndicator) pageIndicator.textContent = `Spread ${this.currentSpread}`;
        if (previousPageButton) previousPageButton.disabled = this.currentSpread === 1;
        this.updatePlayerPostComposer();
    }

};

const playerPostComposeButton = document.getElementById("player-post-compose-button");
if (playerPostComposeButton) {
    playerPostComposeButton.addEventListener("click", () => {
        postsMAJ.beginPlayerPost();
    });

    document.getElementById("player-post-cancel").addEventListener("click", () => {
        postsMAJ.cancelPlayerPost();
    });

    document.getElementById("player-post-publish").addEventListener("click", () => {
        postsMAJ.publishPlayerPost();
    });

    document.getElementById("right-page-content").addEventListener("keydown", event => {
        postsMAJ.handlePlayerPostKeydown(event);
    });
}

const commentsDialog = document.getElementById("comments-dialog");
if (commentsDialog) {
    document.getElementById("comments-close").addEventListener("click", () => {
        commentsDialog.close();
    });

    commentsDialog.addEventListener("close", () => {
        const post = postsMAJ.activeCommentPost;
        if (post && post.commentDraftEntry) {
            post.commentDraftEntry.remove();
            post.commentDraftEntry = null;
        }
        postsMAJ.activeCommentPost = null;
        document.getElementById("comment-actions").hidden = true;
        document.getElementById("comment-compose-button").hidden =
            post && post.scriptedCommentPublished;
    });

    document.getElementById("comment-compose-button").addEventListener("click", () => {
        const post = postsMAJ.activeCommentPost;
        if (!post || !post.scriptedComment || post.scriptedCommentPublished) return;

        const composer = document.getElementById("comment-actions");
        const target = Array.from(post.scriptedComment.text);

        const list = document.getElementById("comments-list");
        const emptyMessage = list.querySelector(".comments-empty");
        if (emptyMessage) emptyMessage.remove();

        post.commentDraftEntry = postsMAJ.createCommentEntry(post.scriptedComment, true);
        list.appendChild(post.commentDraftEntry);
        const draft = post.commentDraftEntry.querySelector("#comment-draft");
        draft.querySelector(".comment-draft-value").textContent =
            target.slice(0, post.commentProgress).join("");
        document.getElementById("comment-publish").disabled =
            post.commentProgress < target.length;

        composer.hidden = false;

        document.getElementById("comment-compose-button").hidden = true;

        draft.focus();
        post.commentDraftEntry.scrollIntoView({ block: "nearest" });
    });

    document.getElementById("comments-list").addEventListener("keydown", event => {
        if (event.target.id !== "comment-draft") return;
        const post = postsMAJ.activeCommentPost;
        if (!post || !post.scriptedComment || post.scriptedCommentPublished) return;
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        if (event.key.length !== 1 && event.key !== "Enter") return;

        event.preventDefault();
        const target = Array.from(post.scriptedComment.text);
        post.commentProgress = Math.min(post.commentProgress + 1, target.length);
        const draft = event.target;
        draft.querySelector(".comment-draft-value").textContent =
            target.slice(0, post.commentProgress).join("");
        document.getElementById("comment-publish").disabled =
            post.commentProgress < target.length;
    });

    document.getElementById("comment-cancel").addEventListener("click", () => {
        const post = postsMAJ.activeCommentPost;
        if (post) post.commentProgress = 0;

        if (post && post.commentDraftEntry) {
            post.commentDraftEntry.remove();
            post.commentDraftEntry = null;
        }
        if (post) postsMAJ.renderComments(post);
        document.getElementById("comment-actions").hidden = true;

        // Show pencil again
        document.getElementById("comment-compose-button").hidden = false;
    });

    document.getElementById("comment-publish").addEventListener("click", () => {
        const post = postsMAJ.activeCommentPost;
        if (!post || !post.scriptedComment || post.scriptedCommentPublished) return;

        const comment = post.scriptedComment;
        if (post.commentProgress < Array.from(comment.text).length) return;

        post.commentEntries.push({ ...comment });
        post.scriptedCommentPublished = true;
        post.commentCountElement.textContent =
            Number(post.commentCountElement.textContent) + 1;
        post.commentDraftEntry = null;
        postsMAJ.renderComments(post);
        document.getElementById("comment-actions").hidden = true;
        document.getElementById("comment-compose-button").hidden = true;
        document.getElementById("comment-compose-button").disabled = true;
    });
}

const previousPageButton = document.getElementById("previous-page");
if (previousPageButton) {
    previousPageButton.addEventListener("click", () => {
        postsMAJ.setSpread(postsMAJ.currentSpread - 1);
    });
}

const nextPageButton = document.getElementById("next-page");
if (nextPageButton) {
    nextPageButton.addEventListener("click", () => {
        postsMAJ.setSpread(postsMAJ.currentSpread + 1);
    });
}
