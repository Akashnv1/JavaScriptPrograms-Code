//var args : rest parameter : ...

function selectCountryFromDropDown(...countryName)
{
    console.log('country name is :  ' + countryName)
    for(let e of countryName)
{
    console.log(e);

};
}



 selectCountryFromDropDown('India', 'USA', 'UK', 'Canada', 'Australia');


 function fillValues(name, ...details) {
    console.log('checking the details: for '+ name, details);
    console.log(details.length);

    for (let e of details) {
        console.log(e);
    }
};

fillValues('pawan', 101, 'new colony', 'sector 7', 'bangalore', '65444', 'India');
