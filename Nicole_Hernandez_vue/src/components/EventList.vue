<script setup>
import EventCard from "./EventCard.vue";

defineProps({
  events: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(["toggle"]);
</script>

<template>
  <section class="event-grid" aria-label="Campus events">
    <EventCard
      v-for="event in events"
      :key="event._id"
      :event="event"
      @toggle="emit('toggle', $event)"
    />
  </section>
</template>

<style scoped>
.event-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 700px) {
  .event-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>