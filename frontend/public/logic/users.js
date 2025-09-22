import { getUsers, createUser, getUserById, putUserById, deleteUserById } from "./api_connection.js"
import { setCurrentPage } from "./state.js"
import { getUpdateForm_template } from "./elements/updateForm.js"
import { getUserList_template } from "./elements/usersList.js"
import { creationForm_template } from "./elements/creationForm.js"

export async function printUsers() {
    setCurrentPage('users')
    let users = await getUsers() 
    const api = document.getElementById("api")
    api.innerHTML= getUserList_template(users)
    

    users.forEach((u)=>{
        document.getElementById(`user_${u.id_usuario}`).addEventListener('click', (e) => {
            e.preventDefault()
            createUpdateForm(u.id_usuario)
        })
    })
}

export async function createUpdateForm(id_usuario) {
    const updateForm = document.getElementById("aware") ?? document.createElement('div')
    updateForm.id = "drawer-update-user"
    updateForm.classList = "fixed top-0 left-0 z-40 w-full h-screen max-w-xs p-4 overflow-y-auto transition-transform bg-white dark:bg-gray-800"
    updateForm.tabIndex = "-1"

    const user = await getUserById(id_usuario)
    
    updateForm.innerHTML = getUpdateForm_template(user)
    const api = document.getElementById('api')

    api.appendChild(updateForm)

    document.getElementById("close-button").addEventListener('click', closeDrawer)
    document.getElementById("drawer-overlay").addEventListener('click', closeDrawer)

    document.getElementById("modUserButton").addEventListener('click', async () => {
        await modUser(id_usuario)
        closeDrawer()
        setTimeout(()=>printUsers(), 10)
    })

    document.getElementById("deleteUserButton").addEventListener('click', async () => {
        await deleteUser(id_usuario)
        closeDrawer()
        setTimeout(()=>printUsers(), 10)
    })
}

function closeDrawer() {
    const drawer = document.getElementById("drawer-update-user")
        drawer.classList.add("-translate-x-full");

        drawer.addEventListener("transitionend", () => {
            drawer.remove();
        }, { once: true });
}

export async function printCreationForm() {
    setCurrentPage('form')
    const api = document.getElementById("api")

    api.innerHTML= creationForm_template

    document.getElementById("creationFormButton").addEventListener('click', (e)=> {
        e.preventDefault()
        postUsers()
    })
}

export async function postUsers() {
    const form = document.getElementById("creationForm");

    const user = {}
    for (const input of form.elements) {
        if (input.tagName === "INPUT") {
            if (input.name === "password") continue
            if (input.name === "is_admin"){
                user[input.name] = input.checked
                continue
            }

            if (!input.value) {
                if (input.name === "foto_url") continue
                aware(input.name)
                return
            }

            user[input.name] = input.value
        }
    }

    try {
        createUser(user)
        aware('created')
    } catch (error) {
        console.error("Error:", error);
    }
}

function aware(field){
    const classList = `p-2 mt-4 rounded-md sm:col-span-2 justify-self-center ${(field !== 'created')? 'bg-red-500': 'bg-green-500'}`
    const pText = (field !== 'created')? `El campo: ${field} no puede estar vacio` : 'Usuario creado correctamente'
    const awareDiv = document.getElementById("aware") ?? document.createElement('div')
    awareDiv.id = "aware"
    awareDiv.className =classList
    awareDiv.innerHTML = `   
        <p class="block text-sm/6 font-semibold text-white text-balance text-center">
            ${pText}
        </p> 
    `

    const form = document.getElementById("creationFormDiv");
    form.appendChild(awareDiv)
}

async function modUser(id_usuario) {
    const form = document.getElementById("updateUserForm");
    
    const user = {id_usuario: id_usuario}
    for (const input of form.elements) {
        if (input.tagName === "INPUT") {
            if (input.name === "password") continue
            if (input.name === "is_admin"){
                user[input.name] = input.checked
                continue
            }

            user[input.name] = input.value
        }
    }

    try {
        await putUserById(user)
    } catch (error) {
        console.error("Error:", error);
    }
}

// TODO: agregar verificacion antes de eliminar user  
async function deleteUser(id_usuario) {
    try {
        await deleteUserById(id_usuario)
    } catch (error) {
        console.error("Error:", error);
    }
}