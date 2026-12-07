<script setup>
defineProps({
  total: Number,
  attending: Number
});
</script>

<template>
  <p class="event-summary">
    {{ attending }} of {{ total }} events marked as attending
  </p>
</template>

<style scoped>
.event-summary {
  margin: 0 0 1rem;
  font-weight: 600;
}
</style>