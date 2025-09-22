export function getUserList_template(users) {
return `
    <div class="mx-auto max-w-2xl text-center mt-11">
        <h2 class="text-3xl font-semibold tracking-tight text-balance text-white sm:text-5xl">Listado de Usuarios</h2>
    </div>
    <div class="mt-10 relative overflow-x-auto shadow-md sm:rounded-lg">
        <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                    <th scope="col" class="p-4">
                        Id
                    </th>
                    <th scope="col" class="px-6 py-3">
                        Informacion Personal
                    </th>
                    <th scope="col" class="px-6 py-3">
                        Nombre de Usuario
                    </th>
                    <th scope="col" class="px-6 py-3">
                        Rol
                    </th>
                    <th scope="col" class="px-6 py-3">
                        Accion
                    </th>
                </tr>
            </thead>
            <tbody>
            ${users.reduce((acc, u) => acc + `
                <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                    <td class="w-4 p-4">
                        <div class="flex items-center">
                            <div class="text-base font-semibold">${u.id_usuario}</div>
                        </div>
                    </td>
                    <th scope="row" class="flex items-center px-6 py-4 text-gray-900 whitespace-nowrap dark:text-white">
                        <img class="w-10 h-10 rounded-full" src="${u.foto_url}" alt="">
                        <div class="ps-3">
                            <div class="text-base font-semibold">${u.nombres} ${u.apellidos}</div>
                            <div class="font-normal text-gray-500">${u.email}</div>
                        </div>  
                    </th>
                    <td class="px-6 py-4">
                        ${u.username}
                    </td>
                    <td class="px-6 py-4">
                        <div class="flex items-center">
                            <div class="h-2.5 w-2.5 rounded-full ${u.is_admin ? 'bg-green-500': 'bg-purple-500'} me-2"></div>${u.is_admin ? 'Admin': 'User'}
                        </div>
                    </td>
                    <td class="px-6 py-4">
                        <a id="user_${u.id_usuario}" class="cursor-pointer font-medium text-blue-600 dark:text-blue-500 hover:underline">Editar usuario</a>
                    </td>
                </tr>
                `, '')}
            </tbody>
        </table>
    </div>
    `
    }