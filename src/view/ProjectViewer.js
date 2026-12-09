import * as ProjectCollector from "../service/ProjectCollector.js";
import * as ProjectListViewer from "./ProjectListViewer.js";
import * as DeleteConfirmationPrompt from "./DeleteConfirmationPrompt.js";
import config from "../config.json" with { type: "json" };
import { intlFormatDistance } from "date-fns";

const projectTitleLabel = document.querySelector("#project-name");
const projectActionButtonsContainer = document.querySelector("#project-action-btns");
const projectNameInput = document.querySelector("#project-name-input");
const todoItemListContainer = document.querySelector("#todo-item-list");
const addTodoButton = document.querySelector("#add-todo-btn");

let currentProject;

export function updateProjectView(project) {
    console.log(`Updating ProjectView for Project id ${project.id}`);

    // update project details
    projectTitleLabel.textContent = project.name;

    // clear old todo items
    todoItemListContainer.replaceChildren(addTodoButton.parentElement);

    // sort todo items
    const sortedTodoItems = project.todolist.items.entries().toArray().sort(([idA, todoItemA], [idB, todoItemB]) => {
        if (config.PRIORITY_DISPLAY_ORDER.indexOf(todoItemA.priority) < config.PRIORITY_DISPLAY_ORDER.indexOf(todoItemB)) return -1;
        return todoItemB.dueDate - todoItemA.dueDate;
    });

    // create todo items
    for (const [id, todoItem] of sortedTodoItems) {
        const listItem = document.createElement("li");

        const todoItemButton = document.createElement("button");
        todoItemButton.classList.add("todo-item", todoItem.priority); // add classes for appearance
        todoItemButton.dataset.id = id;

        const todoNameLabel = document.createElement("h3");
        todoNameLabel.textContent = todoItem.title;
        todoItemButton.appendChild(todoNameLabel);

        const todoDueDateLabel = document.createElement("p");
        todoDueDateLabel.textContent = `Due: ${intlFormatDistance(todoItem.dueDate, new Date())}`;
        todoItemButton.appendChild(todoDueDateLabel);

        listItem.appendChild(todoItemButton);
        todoItemListContainer.appendChild(listItem);
    }

    currentProject = project;
}

function submitNewProjectName() {
    const newProjectName = projectNameInput.value;
    currentProject.name = newProjectName;
    ProjectCollector.saveProjects();
    ProjectListViewer.updateProjectList();
}

function showProjectTitleInput() {
    projectNameInput.hidden = false;
    projectTitleLabel.hidden = true;

    projectNameInput.value = currentProject.name;
    projectNameInput.focus();
}

function hideProjectTitleInput() {
    projectNameInput.hidden = true;
    projectTitleLabel.hidden = false;
    projectNameInput.value = "";
}

function deleteCurrentProject() {
    ProjectCollector.deleteProject(currentProject.id);
    ProjectListViewer.updateProjectList();
}

projectNameInput.addEventListener("blur", hideProjectTitleInput);
projectNameInput.addEventListener("keypress", event => {
    if (event.code == "Enter") {
        submitNewProjectName();
        hideProjectTitleInput();
    }
});

projectActionButtonsContainer.addEventListener("click", event => {
    if (event.currentTarget == event.target || currentProject == undefined) {
        return;
    }

    if (event.target.parentElement.id == "delete-project-btn") {
        DeleteConfirmationPrompt.promptDelete(deleted => {
            if (deleted) deleteCurrentProject();
        })
    } else if (event.target.parentElement.id == "edit-project-btn") {
        showProjectTitleInput();
    }
})