const accountId = 144553
let accountEmail = "user@gmail.com"
var accountPassword = "12345"
accountCity = "Jaipur"
let accountState;

// accountId = 2  // not allowed

accountEmail = "hc@hfk.com"
accountPassword = "8628634"
accountCity = "Delhi"

console.log(accountId);

/*
Preferred not to use var
because of issue in block scope and functional scope
*/

console.table([accountId, accountEmail, accountPassword, accountCity, accountState])
