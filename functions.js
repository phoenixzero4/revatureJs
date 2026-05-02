/* Functions are reusable blocks of code that perform a specific task. They can take in parameters, perform operations, and return a value. Functions help to break down complex problems into smaller, more manageable pieces, and they promote code reusability. */

// Function declaration

function getModuleMethods(module) {
    return Object.getOwnPropertyNames(module).filter(prop => {
        return typeof module[prop] === 'function';
    });
}

// Example use with a built in module
console.log(getModuleMethods(Math));