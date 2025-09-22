export const creationForm_template = `
        <div class=" px-6 py-8 lg:px-8 ">
            <div aria-hidden="true" class="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
                <div style="clip-path: polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)" class="relative left-1/2 -z-10 aspect-1155/678 w-144.5 max-w-none -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-40rem)] sm:w-288.75"></div>
            </div>
            <div class="mx-auto max-w-2xl text-center">
                <h2 class="text-3xl font-semibold tracking-tight text-balance text-white sm:text-5xl">Formulario de Creacion</h2>
                <p class="mt-2 text-sm text-gray-400">Crea un nuevo usuario rellenando este formulario</p>
            </div>
            <form id="creationForm" class="mx-auto mt-12 max-w-xl">
                <div id="creationFormDiv" class="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                    <div>
                        <label for="nombres" class="block text-sm/6 font-semibold text-white">Nombres</label>
                        <div class="mt-2.5">
                            <input id="nombres" type="text" name="nombres" class="block w-full rounded-md bg-white/5 px-3.5 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500" />
                        </div>
                    </div>
                    <div>
                        <label for="apellidos" class="block text-sm/6 font-semibold text-white">Apellidos</label>
                        <div class="mt-2.5">
                            <input id="apellidos" type="text" name="apellidos" class="block w-full rounded-md bg-white/5 px-3.5 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500"/>
                        </div>
                    </div>
                    <div class="sm:col-span-2">
                        <label for="email" class="block text-sm/6 font-semibold text-white">Email</label>
                        <div class="mt-2.5">
                            <input id="email" type="email" name="email" class="block w-full rounded-md bg-white/5 px-3.5 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500"/>
                        </div>
                    </div>
                    <div>
                        <label for="username" class="block text-sm/6 font-semibold text-white">Nombre de usuario</label>
                        <div class="mt-2.5">
                            <input id="username" type="text" name="username" class="block w-full rounded-md bg-white/5 px-3.5 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500" />
                        </div>
                    </div>
                    <div>
                        <label for="password" class="block text-sm/6 font-semibold text-white">Contraseña</label>
                        <div class="mt-2.5">
                            <input id="password" type="password" name="password" class="block w-full rounded-md bg-white/5 px-3.5 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500"/>
                        </div>
                    </div>
                    <div class="sm:col-span-2">
                        <label for="foto_url" class="block text-sm/6 font-semibold text-white">Direccion URL de foto</label>
                        <div class="mt-2.5">
                            <input id="foto_url" type="foto_url" name="foto_url" class="block w-full rounded-md bg-white/5 px-3.5 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500"/>
                        </div>
                    </div>
                    <div class="flex gap-x-4 sm:col-span-2">
                        <div class="flex h-6 items-center">
                        <div class="group relative inline-flex w-8 shrink-0 rounded-full bg-white/5 p-px inset-ring inset-ring-white/10 outline-offset-2 outline-indigo-500 transition-colors duration-200 ease-in-out has-checked:bg-indigo-500 has-focus-visible:outline-2">
                            <span class="size-4 rounded-full bg-white shadow-xs ring-1 ring-gray-900/5 transition-transform duration-200 ease-in-out group-has-checked:translate-x-3.5"></span>
                            <input id="is_admin" type="checkbox" name="is_admin" aria-label="Agree to policies" class="absolute inset-0 appearance-none opacity-0  focus:outline-hidden" />
                        </div>
                        </div>
                        <label for="is_admin" class="text-sm/6 text-gray-400">
                        Al marcar esta opcion, el usuario creado tendra el rol de 
                        <span class="font-semibold whitespace-nowrap text-indigo-400">Administrador</span>.
                        </label>
                    </div>
                    <div class="mt-10 sm:col-span-2">
                        <button id="creationFormButton" type="button" class="cursor-pointer block w-full rounded-md bg-indigo-500 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-xs hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">Crear Usuario</button>
                    </div>
                </div>  
            </form>
        </div>
    `