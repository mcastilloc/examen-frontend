<template>

    <form class="form-container" @submit.prevent="registrar">

        <div class="mb-4">
            <label class="form-label">Nombre</label>
            <input v-model.trim="nombre" type="text" class="form-control">
            <p v-if="errors.nombre" class="error-message">
                {{ errors.nombre }}
            </p>
        </div>

        <div class="mb-4">
            <label class="form-label">Correo</label>
            <input v-model.trim="correo" type="email" class="form-control">
            <p v-if="errors.correo" class="error-message">
                {{ errors.correo }}
            </p>
        </div>

        <div class="mb-4">
            <label class="form-label">Contraseña</label>
            <input v-model="password" type="password" class="form-control">
            <p v-if="errors.password" class="error-message">
                {{ errors.password }}
            </p>
        </div>

        <div class="mb-4">
            <label class="form-label">Repetir Contraseña</label>
            <input v-model="repetirPassword" type="password" class="form-control">
            <p v-if="errors.repetirPassword" class="error-message">
                {{ errors.repetirPassword }}
            </p>
        </div>

        <button type="submit" class="btn btn-success">Enviar</button>

    </form>

</template>

<script>
export default {

    data() {
        return {
            nombre: '',
            correo: '',
            password: '',
            repetirPassword: '',

            errors: {
                nombre: '',
                correo: '',
                password: '',
                repetirPassword: ''
            }
        }
    },

    methods: {

        registrar() {
            this.errors.nombre = ''
            this.errors.correo = ''
            this.errors.password = ''
            this.errors.repetirPassword = ''

            if (!this.nombre) {
                this.errors.nombre =
                    'Debe ingresar un nombre'
            }

            const regex =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/

            if (!regex.test(this.correo)) {
                this.errors.correo =
                    'Correo electrónico no válido'
            }

            if (!this.password) {
                this.errors.password =
                    'El campo contraseña es requerido'
            }

            if (!this.repetirPassword) {
                this.errors.repetirPassword =
                    'El campo repetir contraseña es requerido'
            }

            if (
                this.password &&
                this.repetirPassword &&
                this.password !== this.repetirPassword
            ) {
                this.errors.repetirPassword =
                    'Las contraseñas no coinciden'
            }

            const tieneErrores =
                Object.values(this.errors)
                    .some(error => error !== '')

            if (tieneErrores) {
                return
            }

            alert(
                'El registro se ha realizado correctamente'
            )

            this.nombre = ''
            this.correo = ''
            this.password = ''
            this.repetirPassword = ''
        }
    }
}
</script>

<style scoped>
.form-container {
    width: 60%;
    margin: 0 auto;
    text-align: center;
}

.error-message {
    color: red;
    margin-top: 5px;
    margin-bottom: 0;
    font-size: 1rem;
}

.form-label {
    display: block;
    margin-bottom: 10px;
}
</style>