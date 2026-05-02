
const mixedArray = [0, "one", false, { some: 'object', with:'properties' }];

for (const element of mixedArray) {
    console.log(element + '\n');
}

/* The of keywor is used to iterate over the values of an object, while the in keyword is used to iterate over the keys of an object. */


for (const key in mixedArray) {
    console.log('for key ' + key + ' ' + mixedArray[key] + '\n');
}