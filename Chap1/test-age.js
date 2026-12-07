"use strict";
function canDrive(usr) {
    console.log('usr is', usr.name);
    if (usr.age >= 16) {
        console.log('allow to drive');
    }
    else {
        console.log('do not allow to drive');
    }
}
const tom = {
    name: 'Tom',
    age: 25,
};
canDrive(tom);
