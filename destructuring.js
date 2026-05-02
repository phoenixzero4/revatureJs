
const fileP = require('fs');
const osP = require('os');
const netP = require('net');
const processP = require('process');

function listMethods(obj){
    return Object.getOwnPropertyNames(obj).filter(function(property){
     
        return obj[property] == 'function';
      
    });
}

//console.log(listMethods(filePackage));
//console.log(listMethods(osPackage));

 function methods(x) {

  console.log(x);
}


methods(osP);
methods(fileP);
methods(netP);
methods(processP);