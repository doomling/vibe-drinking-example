<script setup>
import { ref } from 'vue'
import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
import http from '../httpClient'

const emit = defineEmits(['created'])

const isSubmitting = ref(false)
const apiError = ref('')
const apiSuccess = ref('')

const schema = yup.object({
  name: yup.string().required('Name is required').min(2, 'Name is too short'),
  age: yup
    .number()
    .typeError('Age must be a number')
    .required('Age is required')
    .integer('Age must be an integer')
    .min(0, 'Age must be at least 0'),
  favDrink: yup.string().required('Favorite drink is required')
})

const { handleSubmit, resetForm } = useForm({
  validationSchema: schema,
  initialValues: {
    name: '',
    age: '',
    favDrink: ''
  }
})

const { value: name, errorMessage: nameError } = useField('name')
const { value: age, errorMessage: ageError } = useField('age')
const { value: favDrink, errorMessage: favDrinkError } = useField('favDrink')

const onSubmit = handleSubmit(async (values) => {
  apiError.value = ''
  apiSuccess.value = ''
  isSubmitting.value = true
  try {
    const payload = {
      name: values.name,
      age: typeof values.age === 'string' ? Number(values.age) : values.age,
      favDrink: values.favDrink
    }
    const { data } = await http.post('/api/user', payload)
    apiSuccess.value = 'User created successfully.'
    if (data && (data.id || data.userId)) {
      apiSuccess.value += ` ID: ${data.id || data.userId}`
    }
    emit('created', data)
    resetForm()
  } catch (err) {
    apiError.value = err?.data?.message || err?.message || 'Failed to create user'
  } finally {
    isSubmitting.value = false
  }
})
</script>

<template>
  <form @submit.prevent="onSubmit" novalidate>
    <div class="form-field">
      <label for="name">Name</label>
      <input id="name" type="text" v-model="name" autocomplete="name" />
      <span class="error" v-if="nameError">{{ nameError }}</span>
    </div>

    <div class="form-field">
      <label for="age">Age</label>
      <input id="age" type="number" v-model.number="age" min="0" />
      <span class="error" v-if="ageError">{{ ageError }}</span>
    </div>

    <div class="form-field">
      <label for="favDrink">Favorite Drink</label>
      <input id="favDrink" type="text" v-model="favDrink" />
      <span class="error" v-if="favDrinkError">{{ favDrinkError }}</span>
    </div>

    <button type="submit" :disabled="isSubmitting">
      {{ isSubmitting ? 'Creating...' : 'Create User' }}
    </button>

    <p class="success" v-if="apiSuccess">{{ apiSuccess }}</p>
    <p class="error" v-if="apiError">{{ apiError }}</p>
  </form>
</template>

<style scoped>
.form-field {
  display: flex;
  flex-direction: column;
  margin-bottom: 14px;
}
label {
  font-weight: 600;
  margin-bottom: 6px;
}
input {
  padding: 8px 10px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
}
button {
  margin-top: 8px;
  padding: 10px 12px;
  border-radius: 6px;
  background: #3b82f6;
  color: white;
  border: none;
  cursor: pointer;
}
button[disabled] {
  opacity: 0.6;
  cursor: not-allowed;
}
.error {
  color: #b91c1c;
  font-size: 0.875rem;
  margin-top: 4px;
}
.success {
  color: #065f46;
  font-weight: 600;
  margin-top: 16px;
}
</style>

