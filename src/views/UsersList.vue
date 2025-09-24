<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import http from '../httpClient'

const loading = ref(false)
const error = ref('')
const users = ref([])

async function fetchUsers() {
  loading.value = true
  error.value = ''
  try {
    const { data } = await http.get('/api/users')
    users.value = Array.isArray(data) ? data : []
  } catch (err) {
    error.value = err?.data?.message || err?.message || 'Failed to load users'
  } finally {
    loading.value = false
  }
}

onMounted(fetchUsers)
</script>

<template>
  <div class="container">
    <h1>All Users</h1>
    <div v-if="loading">Loading...</div>
    <p class="error" v-if="error">{{ error }}</p>
    <ul v-if="!loading && users.length" class="list">
      <li v-for="u in users" :key="u.uid || u.name">
        <RouterLink :to="{ name: 'user-detail', params: { name: u.name } }">
          {{ u.name }} <span class="muted">(uid: {{ u.uid }})</span>
        </RouterLink>
        <span class="drink">{{ u.favDrink }}</span>
      </li>
    </ul>
    <p v-else-if="!loading">No users found.</p>
  </div>
</template>

<style scoped>
.container {
  max-width: 640px;
  margin: 40px auto;
  padding: 24px;
}
.list {
  list-style: none;
  padding: 0;
}
.list li {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #e5e7eb;
}
.list li:last-child {
  border-bottom: none;
}
.muted {
  color: #6b7280;
}
.drink {
  color: #111827;
  font-weight: 600;
}
.error {
  color: #b91c1c;
}
</style>

