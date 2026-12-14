
// ======================================
// TIMELINE SYSTEM
// ======================================

const Timeline = {

    currentTime: 0,

    isPlaying: false,

    startTimestamp: null,

    interval: null,


    // Start timeline
    play() {

        if (this.isPlaying) return;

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

            if (this.currentTime >= post.timelineTime) {

                postsMAJ.showPost(post.id);

            }

        });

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

        postsMAJ.posts.forEach(post => {

            postsMAJ.hidePost(post.id);

        });

    }

};
