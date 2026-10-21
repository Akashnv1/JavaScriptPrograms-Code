//has no name: Annonymous function
//used in callback function
let world=function()
{
    console.log("hello world");
    return 100;
}
let t1= world();
console.log(t1);
/**
 * 
 * @param {string} browserName 
 */
let initDriver =function(browserName)
{
    console.log(`browser name is : ${browserName}`);

    switch(browserName.trim().toLowerCase())
    { case 'chrome':
        console.log("Lunch the chrome ");
        return true;

    
     case 'firefox':
        console.log("Lunch the ff ");
         return true;

    
     case 'edge':
        console.log("Lunch the edge ");
         return true;

        default:
         console.log('plz pass the right browser', browserName);
         return false;


    }

};

let isInit =initDriver('chrome');
if(isInit )
{
  console.log('enter the url: google.com');
}

