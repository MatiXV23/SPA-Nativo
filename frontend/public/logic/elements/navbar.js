import { CURRENT_PAGE } from "../state.js"
import { printCreationForm, printUsers } from "../users.js"
import { printHero } from "./hero.js"

const inPageClass = "rounded-md bg-gray-950/50 px-3 py-2 text-sm font-medium text-white cursor-pointer"
const notInPageClass = "rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white cursor-pointer"



function getNavTemplate(){return `
<div id="navBar" class="min-h-full">
        <nav class="bg-gray-800/50">
            <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-center">
                <div class="flex h-16 items-center justify-center flew-row">
                    <div class="flex items-baseline justify-center space-x-4">
                        <a id="heroLink" class="${CURRENT_PAGE.page=='hero'? inPageClass : notInPageClass}" >Home</a>
                        <a id="userListLink" class="${CURRENT_PAGE.page=='users'? inPageClass : notInPageClass}">Usuarios</a>
                        <a id="creationFormLink" class="${CURRENT_PAGE.page=='form' ? inPageClass : notInPageClass}">Crear</a>
                    </div>
                </div>
            </div>
        </nav>
    </div>
` }

export async function printNavBar(){
    document.getElementById("nav").innerHTML = getNavTemplate()

    const links = {
        "heroLink": printHero,
        "userListLink": printUsers,
        "creationFormLink": printCreationForm
    }

    for (const linkId in links) {
        document.getElementById(linkId).addEventListener('click', (e)=>{
            e.preventDefault()
            links[linkId]()
        })
    }
}