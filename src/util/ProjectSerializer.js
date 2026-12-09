import Project from "../model/Project.js";

// replacer and reviver functions used to handle serializing maps
function replacer(key, value) {
    if (value instanceof Map) {
        return {
            _dataType: "Map",
            value: [...value],
        }
    }
    return value;
}

function reviver(key, value) {
    if (typeof value === "object" && value != null) {
        if (value._dataType === "Map") {
            return new Map(value.value);
        }
    }
    return value;
}

export function serializeProjects(deserializedProjects) {
    return JSON.stringify(deserializedProjects, replacer);
}

export function deserializeProjects(serializedProjects) {
    return JSON.parse(serializedProjects, reviver).map(Project.fromJSON);
}