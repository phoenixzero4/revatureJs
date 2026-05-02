
const brodi = {
    name: 'Brodi',
    age: 10,
    color: 'black',
    breed: 'lab',
    greet() {
        console.log(`My name is ${this.name} and I am a ${this.color} ${this.breed}`);
    }
};

const kirra = {
    
    name: 'Kirra',
    age: 4,
    color: 'blue',
    breed: 'heeler',
    greet(){
        console.log(`My name is ${this.name} and I am a ${this.color} ${this.breed}`);
    }
};

kirra.greet();
brodi.greet();


