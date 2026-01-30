const textarea = document.getElementById("keywords");
const saveBtn = document.getElementById("save");

chrome.storage.sync.get(["blockedKeywords"], (result) => {
    textarea.value = (result.blockedKeywords || []).join(", ");
});

saveBtn.addEventListener("click", () => {
    const words = textarea.value
        .split(",")
        .map(w => w.trim())
        .filter(Boolean);

    chrome.storage.sync.set({ blockedKeywords: words });
});