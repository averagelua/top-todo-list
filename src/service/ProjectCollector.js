import Project from "../model/Project.js";
import config from "../config.json" with { type: "json" };
import { serializeProjects, deserializeProjects } from "../util/ProjectSerializer.js";

export let projects = [];

function ensureDefaultProject() {
    if (projects.length == 0) {
        createProject(config.DEFAULT_PROJECT_NAME);
    }
}

export function loadProjects() {
    const savedProjects = localStorage.getItem("projects")
    if (savedProjects) {
        projects = deserializeProjects(savedProjects);
    }
    ensureDefaultProject();
    console.log(`loadProjects:`, projects);
}

export function saveProjects() {
    localStorage.setItem("projects", serializeProjects(projects));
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

    ensureDefaultProject();
    saveProjects();
}