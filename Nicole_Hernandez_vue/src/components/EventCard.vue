<script setup>
defineProps({
  event: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(["toggle"]);
</script>

<template>
  <article class="event-card">
    <p>{{ event.category }}</p>
    <h2>{{ event.title }}</h2>
    <p><time :datetime="event.date">{{ event.date }}</time> · {{ event.location }}</p>
    <p>{{ event.description }}</p>

    <button type="button" @click="emit('toggle', event)">
      {{ event.attending ? "Undo attendance" : "Mark as attending" }}
    </button>
  </article>
</template>

<style scoped>
.event-card {
  padding: 1rem;
  border: 1px solid #9da8b8;
  border-radius: 0.75rem;
  text-align: left;
}
</style>