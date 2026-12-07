<script setup>
import { onMounted, ref } from "vue";
import EventList from "./components/EventList.vue";
import EventSummary from "./components/EventSummary.vue";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";
const events = ref([]);
const loading = ref(true);
const error = ref("");

onMounted(async () => {
  try {
    const response = await fetch(`${apiBaseUrl}/api`);

    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`);
    }

    events.value = await response.json();
  } catch {
    error.value = "Could not load campus events. Please try refreshing the page.";
  } finally {
    loading.value = false;
  }
});
const saveError = ref("");
const savingIds = new Set();

async function toggleAttendance(event) {
  if (savingIds.has(event._id)) return;

  saveError.value = "";
  savingIds.add(event._id);

  try {
    const response = await fetch(`${apiBaseUrl}/api/events/${event._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ attending: !event.attending })
    });

    if (!response.ok) {
      throw new Error(`Save failed (${response.status})`);
    }

    const updatedEvent = await response.json();
    event.attending = updatedEvent.attending;
  } catch {
    saveError.value = "Could not save attendance. Please try again.";
  } finally {
    savingIds.delete(event._id);
  }
}
</script>

<template>
  <main>
    <h1>Campus Event Planner</h1>

    <p v-if="loading" role="status">Loading events…</p>
    <p v-else-if="error" role="alert">{{ error }}</p>
    <p v-else-if="events.length === 0">No events are available yet.</p>

  <div v-else>
  <EventSummary
    :total="events.length"
    :attending="events.filter(event => event.attending).length"
  />
  <p v-if="saveError" role="alert">{{ saveError }}</p>
<EventList :events="events" @toggle="toggleAttendance" />
</div>
  </main>
</template>
