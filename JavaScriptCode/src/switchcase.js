let browser='chrome';
switch(browser.trim().toLowerCase())
{
    case 'chrome':
    console.log('launch chrome');
    break;

   case 'firefox':
    console.log('launch firefox');
   // break;

    case 'edge':
    console.log('launch edge');
   // break;

    default:
    console.log('plz pass the right browser, invalid browser...' );
    break;
}

console.log('bye');

let marks = 17;

switch (marks) {
    case 1:
        console.log('marks = 1');
        break;
    case 2:
        console.log('marks = 2');
        break;

    default:
        console.log('invalid marks');
        break;
}

let isElementActive = true;

switch (isElementActive) {
    case true:
        console.log('ele is active');
        break;
    case false:
        console.log('ele is not active');
        break;
    default:
        break;
}

// console.log('==================');
// //use cases:
// //1. cross browser logic:
// //2. months -- jan to dec
// //3. RBAC: user permissions/roles: admin, seller, partner, vendor, customer
// //4. multiple environments: QA, DEV, Stage, Prod
// //5. in API: GET, POST, PUT, DELETE
// //6. payment options: upi, cc, paypal, cash

//nested switch cases:
let env = 'qa';
let username = 'admin';

switch (env) {
    case 'qa':
        console.log('run tcs on qa env');
            switch (username) {
                case 'admin':
                    console.log('login with admin');
                    break;
            
                default:
                    break;
            }
        break;

    default:
        break;
}