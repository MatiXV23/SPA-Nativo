import { printUsers, postUsers, printCreationForm, createUpdateForm } from "./logic/users.js";
import { printNavBar } from "./logic/elements/navbar.js";
import { printHero } from "./logic/elements/hero.js";

window.printUsers = printUsers
window.postUsers = postUsers
window.printCreationForm = printCreationForm
window.printNavBar = printNavBar
window.printHero = printHero
window.createUpdateForm = createUpdateForm


// document.addEventListener("DOMContentLoaded", function(event) {
//     document.getElementById('updateProductButton').click();
// });

printHero()


