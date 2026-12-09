import * as ProjectCollector from "../service/ProjectCollector.js";
import * as ProjectViewer from "./ProjectViewer.js";

const projectList = document.querySelector("#project-list");
const addNewProjectButton = document.querySelector("#add-new-project-btn");
const newProjectNameInput = document.querySelector("#new-project-name-input");

let currentViewingProjectId;

export function updateProjectList() {
    // clear old project buttons
    projectList.replaceChildren(addNewProjectButton, newProjectNameInput);

    ProjectCollector.loadProjects();

    for (const project of ProjectCollector.projects) {
        // create project buttons
        const newProjectButton = document.createElement("button");
        newProjectButton.textContent = project.name;
        newProjectButton.dataset.id = project.id;
        projectList.appendChild(newProjectButton);
    }

    // update project viewer
    let currentViewingProject = ProjectCollector.getProject(currentViewingProjectId);
    if (currentViewingProject) {
        ProjectViewer.updateProjectView(currentViewingProject);
    } else {
        currentViewingProject = ProjectCollector.projects[0];
        currentViewingProjectId = currentViewingProject.id;
        ProjectViewer.updateProjectView(currentViewingProject);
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

    currentViewingProjectId = projectId;
    ProjectViewer.updateProjectView(ProjectCollector.getProject(projectId));
});