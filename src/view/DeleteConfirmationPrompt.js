const deleteConfirmationPrompt = document.querySelector("#delete-confirmation");
const deleteConfirmationButtonContainer = document.querySelector("#delete-confirmation-btns");

let activeCallbacks = [];

function performAction(result) {
    for (const callback of activeCallbacks) {
        callback(result);
    }
    deleteConfirmationPrompt.close();
    activeCallbacks = [];
}

export function promptDelete(callback) {
    activeCallbacks.push(callback);
    deleteConfirmationPrompt.showModal();
}

deleteConfirmationButtonContainer.addEventListener("click", event => {
    if (event.currentTarget == event.target) {
        return;
    }

    if (event.target.classList.contains("delete-button")) {
        performAction(true);
    } else if (event.target.classList.contains("cancel-button")) {
        performAction(false);
    }
})