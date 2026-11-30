import Project from "../model/Project.js";

export let projects = [];

export function loadProjects() {
    const savedProjects = localStorage.getItem("projects")
    if (savedProjects) {
        projects = JSON.parse(savedProjects)
            .map(projectData => Project.fromJSON(projectData));
    }
    // console.log(`loadProjects:`, projects);
}

export function saveProjects() {
    localStorage.setItem("projects", JSON.stringify(projects));
    // console.log(`saveProjects: ${JSON.stringify(projects)}`);
}

export function createProject(name) {
    const projectId = crypto.randomUUID();
    const newProject = new Project(name, projectId)
    projects.push(newProject);
    // console.log(`createProject: ${name}, ${newProject.id}`);

    saveProjects();
    return projectId;
}

export function getProject(id) {
    return projects.find((project) => project.id == id);
}

export function deleteProject(id) {
    // console.log(`deleteProject id: ${id}`);
    const projectIdx = projects.findIndex((project) => project.id == id);
    if (projectIdx == -1) {
        throw new Error(`Project id ${id} doesn't exist`);
    }
    projects.splice(projectIdx, 1);
    saveProjects();
}