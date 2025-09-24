<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import http from '../httpClient'

const route = useRoute()
const userName = ref(route.params.name)
const loading = ref(false)
const error = ref('')
const user = ref(null)

async function fetchUserByName(name) {
  if (!name) return
  loading.value = true
  error.value = ''
  user.value = null
  try {
    const { data } = await http.get(`/api/user/${encodeURIComponent(name)}`)
    // Expecting shape: { name, uid, favDrink }
    user.value = data
  } catch (err) {
    error.value = err?.data?.message || err?.message || 'Failed to load user'
  } finally {
    loading.value = false
  }
}

onMounted(() => fetchUserByName(userName.value))

watch(
  () => route.params.name,
  (newName) => {
    userName.value = newName
    fetchUserByName(newName)
  }
)
</script>

<template>
  <div class="container">
    <h1>User: {{ userName }}</h1>
    <div v-if="loading">Loading...</div>
    <p class="error" v-if="error">{{ error }}</p>
    <div v-if="user && !loading" class="card">
      <div class="row">
        <span class="label">Name</span>
        <span class="value">{{ user.name }}</span>
      </div>
      <div class="row">
        <span class="label">UID</span>
        <span class="value">{{ user.uid }}</span>
      </div>
      <div class="row">
        <span class="label">Favorite Drink</span>
        <span class="value">{{ user.favDrink }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 540px;
  margin: 40px auto;
  padding: 24px;
}
.card {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  background: #fff;
}
.row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px dashed #e5e7eb;
}
.row:last-child {
  border-bottom: none;
}
.label {
  color: #6b7280;
}
.value {
  font-weight: 600;
}
.error {
  color: #b91c1c;
}
</style>

