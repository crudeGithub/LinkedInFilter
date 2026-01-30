let BLOCK_KEYWORDS = [];

chrome.storage.sync.get(["blockedKeywords"], (result) => {
    BLOCK_KEYWORDS = (result.blockedKeywords || []).map(k => k.toLowerCase());
    filterAllPosts();
});

function containsBlockedKeyword(text) {
    return BLOCK_KEYWORDS.some(keyword => text.includes(keyword));
}

function filterPost(post) {
    if (post.dataset.filtered) return;

    const text = post.innerText?.toLowerCase() || "";
    if (containsBlockedKeyword(text)) {
        post.style.display = "none";
    }

    post.dataset.filtered = "true";
}

function filterAllPosts() {
    document.querySelectorAll("div.feed-shared-update-v2, div.occludable-update")
        .forEach(filterPost);
}

// Watch for new posts loading while scrolling
const observer = new MutationObserver((mutations) => {
    mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
            if (!(node instanceof HTMLElement)) return;

            if (node.matches?.("div.feed-shared-update-v2, div.occludable-update")) {
                filterPost(node);
            }

            node.querySelectorAll?.("div.feed-shared-update-v2, div.occludable-update")
                .forEach(filterPost);
        });
    });
});

observer.observe(document.body, { childList: true, subtree: true });
