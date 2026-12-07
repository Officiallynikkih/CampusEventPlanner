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

    <button
  class="attendance-button"
  type="button"
  @click="emit('toggle', event)"
>
  {{ event.attending ? "Undo attendance" : "Mark as attending" }}

  <Transition name="pixie">
    <span v-if="event.attending" class="pixie-dust" aria-hidden="true">
      <span>✦</span>
      <span>✧</span>
      <span>✦</span>
      <span>✧</span>
    </span>
  </Transition>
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
.attendance-button {
  position: relative;
  overflow: visible;
}

.pixie-dust {
  position: absolute;
  top: 50%;
  left: 50%;
  pointer-events: none;
  opacity: 0;
  color: var(--charger-gold, #ffc423);
}

.pixie-dust span {
  position: absolute;
  font-size: 1.15rem;
}

.pixie-dust span:nth-child(1) { --x: -65px; --y: -38px; }
.pixie-dust span:nth-child(2) { --x: -28px; --y: -55px; }
.pixie-dust span:nth-child(3) { --x: 30px; --y: -50px; }
.pixie-dust span:nth-child(4) { --x: 65px; --y: -32px; }

@media (prefers-reduced-motion: no-preference) {
  .pixie-enter-active {
    animation: pixie-fade 650ms ease-out;
  }

  .pixie-enter-active span {
    animation: pixie-fly 650ms ease-out;
  }
}

@keyframes pixie-fade {
  0%, 25% { opacity: 1; }
  100% { opacity: 0; }
}

@keyframes pixie-fly {
  from { transform: translate(-50%, -50%) scale(0.4); }
  to { transform: translate(var(--x), var(--y)) scale(1.2); }
}
</style>