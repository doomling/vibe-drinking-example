<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import CreateUserForm from '../components/CreateUserForm.vue'

const name = ref('')
</script>

<template>
  <div class="container">
    <h1>Create User</h1>

    <CreateUserForm @created="(u) => { if (u?.name) name = u.name }" />

    <hr />
    <p>
      View a user: <RouterLink :to="{ name: 'user-detail', params: { name: name || 'Alice' } }">/user/{{ name || 'Alice' }}</RouterLink>
    </p>
  </div>
  
</template>

<style scoped>
.container {
  max-width: 420px;
  margin: 40px auto;
  padding: 24px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #fff;
}
</style>


