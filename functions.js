
const os = require('os');
const sys = require('util');
const net = require('net');



/* Functions are reusable blocks of code that perform a specific task. They can take in parameters, perform operations, and return a value. Functions help to break down complex problems into smaller, more manageable pieces, and they promote code reusability. */

// Function declaration
function getModuleMethods(module) {
    return Object.getOwnPropertyNames(module).filter(prop => {
        return typeof module[prop] === 'function';
    });
}

// arrow function
const greeting = (name) => console.log(`Hello, ${name}`);

// function expression
const add = function (a, b) {
    return a + b;
}


// callback function
function fetchData(name2, callback) {
    callback(`Data for ${name2}`);
}

fetchData('Revature', (name2) => console.log(`hello from ${callback}`));

// IIFE (Immediately Invoked Function Expression)
(function () {
    console.log('This function runs immediately!');
})();

module.exports = {
    getModuleMethods,
    greeting,
    add,
    fetchData
};