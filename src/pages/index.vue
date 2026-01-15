<script setup lang="ts"></script>

<template>
  <div>
    <h1>Home Projrct</h1>
    <!-- <RouterLink to="/project">Go to project</RouterLink> -->
    <RouterLink :to="{ name: '/projects/[id]', params: { id: 1 } }">Go to project</RouterLink>
  </div>
</template>
