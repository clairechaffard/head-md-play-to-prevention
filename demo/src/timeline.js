
// ======================================
// TIMELINE SYSTEM
// ======================================

const Timeline = {

    currentTime: 0,

    isPlaying: false,

    startTimestamp: null,

    interval: null,

    spreadStartTimes: {},


    // Start timeline
    play() {

        if (this.isPlaying) return;

        this.enterSpread(postsMAJ.currentSpread);
        this.isPlaying = true;

        this.startTimestamp = Date.now() - this.currentTime * 1000;

        this.interval = setInterval(() => {

            this.update();

        }, 50);

    },


    // Update timeline
    update() {

        this.currentTime =
            (Date.now() - this.startTimestamp) / 1000;

        // Check all posts
        postsMAJ.posts.forEach(post => {
            const spreadStartTime = this.spreadStartTimes[post.spread];
            const shouldShow = post.delayAfterVisit === undefined
                ? this.currentTime >= post.timelineTime
                : spreadStartTime !== undefined
                    && this.currentTime - spreadStartTime >= post.delayAfterVisit;

            if (shouldShow) postsMAJ.showPost(post.id);

        });

    },

    enterSpread(spread) {
        if (this.spreadStartTimes[spread] === undefined) {
            this.spreadStartTimes[spread] = this.currentTime;
        }
    },


    // Pause timeline
    pause() {

        this.isPlaying = false;

        clearInterval(this.interval);

    },


    // Reset timeline
    reset() {

        this.pause();

        this.currentTime = 0;
        this.spreadStartTimes = {};

        postsMAJ.posts.forEach(post => {

            postsMAJ.hidePost(post.id);

        });

    }

};
