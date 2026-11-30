<template>

    <form class="form-container" @submit.prevent="calcular">

        <div class="mb-4">
            <label class="form-label">Nota 1</label>
            <input v-model.number="nota1" type="number" min="10" max="70" required class="form-control">
        </div>

        <div class="mb-4">
            <label class="form-label">Nota 2</label>
            <input v-model.number="nota2" type="number" min="10" max="70" required class="form-control">
        </div>

        <div class="mb-4">
            <label class="form-label">Nota 3</label>
            <input v-model.number="nota3" type="number" min="10" max="70" required class="form-control">
        </div>

        <div class="mb-4">
            <label class="form-label">Asistencia (%)</label>
            <input v-model.number="asistencia" type="number" min="0" max="100" required class="form-control">
        </div>

        <button type="submit" class="btn btn-primary">Calcular</button>

        <p v-if="hayError" class="error-message mt-4">
            Por favor, ingrese valores válidos para las notas y la asistencia
        </p>

        <div v-if="promedio !== null && !hayError" class="resultado">
            <p>
                Promedio: {{ promedio.toFixed(2) }}
            </p>

            <p :class="estado === 'Tu estado es: Aprobado'
                ? 'text-success'
                : 'text-danger'">
                {{ estado }}
            </p>
        </div>

    </form>

</template>

<script>
export default {

    data() {
        return {
            nota1: null,
            nota2: null,
            nota3: null,
            asistencia: null,

            promedio: null,
            estado: ''
        }
    },

    computed: {
        hayError() {
            return (
                (this.nota1 !== null &&
                    (this.nota1 < 10 || this.nota1 > 70)) ||

                (this.nota2 !== null &&
                    (this.nota2 < 10 || this.nota2 > 70)) ||

                (this.nota3 !== null &&
                    (this.nota3 < 10 || this.nota3 > 70)) ||

                (this.asistencia !== null &&
                    (this.asistencia < 0 || this.asistencia > 100))
            )
        }
    },

    methods: {
        calcular() {
            if (this.hayError) {
                this.promedio = null
                this.estado = ''
                return
            }
            this.promedio =
                (this.nota1 * 0.35) +
                (this.nota2 * 0.35) +
                (this.nota3 * 0.30)
            if (
                this.promedio >= 40 &&
                this.asistencia >= 80
            ) {
                this.estado = 'Tu estado es: Aprobado'
            }
            else {
                this.estado = 'Tu estado es: Reprobado'
            }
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

.form-label {
    display: block;
    margin-bottom: 10px;
}

.error-message {
    color: red;
    font-weight: bold;
    margin-top: 15px;
}

.resultado {
    margin-top: 25px;
    font-weight: bold;
}

button {
    margin-top: 10px;
}
</style>