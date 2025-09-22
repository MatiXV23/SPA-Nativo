const baseUrl = "http://localhost:3000/usuarios" 

export async function getUsers() {
    try {
        const response = await fetch(baseUrl);
        const data = await response.json();

        const users = [];
        for (const e of data) {
            users.push({ id_usuario: e.id_usuario, is_admin: e.is_admin, username: e.username, email: e.email, nombres: e.nombres, apellidos: e.apellidos, foto_url: e.foto_url });
        }

        return users

    } catch (error) {
        console.error("Error:", error);
    }
}

export async function createUser(user) {
    await fetch(baseUrl, {
            method: "POST", 
            headers: {
                "Content-Type": "application/json" 
            },
            body: JSON.stringify(user) 
        });
}


export async function getUserById(id_usuario) {
    try {
        const response = await fetch(`${baseUrl}/${id_usuario}`);
        const data = await response.json();
        return { id_usuario: data.id_usuario, is_admin: data.is_admin, username: data.username, email: data.email, nombres: data.nombres, apellidos: data.apellidos, foto_url: data.foto_url }

    } catch (error) {
        console.error("Error:", error);
    }
}


export async function putUserById(user) {
    try {
        await fetch(`${baseUrl}/${user.id_usuario}`, {
            method: "PUT", 
            headers: {
                "Content-Type": "application/json" 
            },
            body: JSON.stringify(user)
        });

    } catch (error) {
        console.error("Error:", error);
    }
}


export async function deleteUserById(id_usuario) {
    try {
        await fetch(`${baseUrl}/${id_usuario}`, {
            method: "DELETE"
        });

    } catch (error) {
        console.error("Error:", error);
    }
}
