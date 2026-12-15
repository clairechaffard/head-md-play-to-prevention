const postsMAJ = {

    posts: [],
    currentSpread: 1,
    activeCommentPost: null,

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

        prayerButton.addEventListener("click", () => {
            prayerCount.textContent = Number(prayerCount.textContent) + 1;
        });

        const container = page === "left"
            ? document.getElementById("left-page-content")
            : document.getElementById("right-page-content");

        const postData = {
            id,
            page,
            spread,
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

        this.posts.forEach(post => {
            post.element.style.display =
                post.visible && post.spread === this.currentSpread ? "block" : "none";
        });

        const pageIndicator = document.getElementById("book-page-indicator");
        const previousPageButton = document.getElementById("previous-page");
        if (pageIndicator) pageIndicator.textContent = `Spread ${this.currentSpread}`;
        if (previousPageButton) previousPageButton.disabled = this.currentSpread === 1;
    }

};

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
