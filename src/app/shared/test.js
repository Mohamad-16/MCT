const _ = require('underscore'); 
let numbers = [1,2,3];
waitingFunc = (num) => {
    return new Promise((res, rej) => {
        // setTimeout(() => {
            //console.log('num',num);
            res();
        // }, 1000);
    })
}
// _.each(numbers,async function(num,index,array) {
    let name= 'naveen';
    asynccallFunc= ()=> {
        numbers.forEach(async(num) => {
            await waitingFunc(num);
            //console.log('wait here'); 
        });
       
    }
// }) ;
asynccallFunc();


//console.log("finished");
