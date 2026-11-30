import * as ProjectCollector from "../service/ProjectCollector.js";
import * as ProjectViewer from "./ProjectViewer.js";
import config from "../config.json" with { type: "json" };

const projectList = document.querySelector("#project-list");
const addNewProjectButton = document.querySelector("#add-new-project-btn");
const newProjectNameInput = document.querySelector("#new-project-name-input");

// TODO: consider rewriting projectlistviewer to handle current project to send to updateProjectView
let currentProjectIdx;

function viewProject(project) {
    ProjectViewer.updateProjectView(project);
}

export function updateProjectList() {
    // clear old project buttons
    projectList.replaceChildren(addNewProjectButton, newProjectNameInput);

    ProjectCollector.loadProjects();

    if (ProjectCollector.projects.length == 0) {
        // create new default project
        const newProjectId = ProjectCollector.createProject(config.DEFAULT_PROJECT_NAME);
        ProjectViewer.updateProjectView(ProjectCollector.getProject(newProjectId));
    }

    for (const project of ProjectCollector.projects) {
        // create project buttons
        const newProjectButton = document.createElement("button");
        newProjectButton.textContent = project.name;
        newProjectButton.dataset.id = project.id;
        projectList.appendChild(newProjectButton);
    }
}

function showNewProjectInput() {
    addNewProjectButton.hidden = true;
    newProjectNameInput.hidden = false;
    newProjectNameInput.focus();
}

function hideNewProjectInput() {
    addNewProjectButton.hidden = false;
    newProjectNameInput.hidden = true;
    newProjectNameInput.value = "";
}

function submitNewProjectInput() {
    const newProjectName = newProjectNameInput.value;
    if (newProjectName.trim().length == 0) {
        return;
    }

    ProjectCollector.createProject(newProjectName);
    updateProjectList();
}

newProjectNameInput.addEventListener("blur", hideNewProjectInput);
newProjectNameInput.addEventListener("keypress", event => {
    if (event.code == "Enter") {
        submitNewProjectInput();
        hideNewProjectInput();
    }
});

// connect project button event
projectList.addEventListener("click", event => {
    if (event.target == addNewProjectButton) {
        showNewProjectInput();
        return;
    }

    const projectId = event.target.dataset.id;
    if (projectId == undefined) {
        return;
    }

    const project = ProjectCollector.getProject(projectId);
    ProjectViewer.updateProjectView(project);
});