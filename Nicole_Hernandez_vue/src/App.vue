<script setup>
import { computed, onMounted, ref } from "vue";
import EventList from "./components/EventList.vue";
import EventSummary from "./components/EventSummary.vue";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "https://campuseventplanner-v5e5.onrender.com";
const events = ref([]);
const selectedOrganizer = ref("");
const searchQuery = ref("");
const attendingOnly = ref(false);

const organizers = computed(() => {
  const names = events.value.map(event => event.organizer).filter(Boolean);
  return [...new Set(names)].sort();
});

const filteredEvents = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();

  return events.value.filter(event => {
    const matchesClub =
      !selectedOrganizer.value || event.organizer === selectedOrganizer.value;

    const matchesAttendance = !attendingOnly.value || event.attending;

    const matchesSearch = [event.title, event.location, event.organizer]
      .some(value => (value ?? "").toLowerCase().includes(query));

    return matchesClub && matchesAttendance && matchesSearch;
  });
});

function clearFilters() {
  selectedOrganizer.value = "";
  searchQuery.value = "";
  attendingOnly.value = false;
}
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
    <header class="campus-header">
      <h1>Campus Event Planner</h1>
    </header>

    <p v-if="loading" role="status">Loading events…</p>
    <p v-else-if="error" role="alert">{{ error }}</p>
    <p v-else-if="events.length === 0">No events are available yet.</p>

    <div v-else>
      <EventSummary
        :total="events.length"
        :attending="events.filter(event => event.attending).length"
      />

      <div class="club-filter">
        <label for="event-search">Search events</label>
        <input
          id="event-search"
          v-model="searchQuery"
          type="search"
          placeholder="Search by title, location, or club"
        />

        <label for="club-filter">Browse by Club</label>
        <select id="club-filter" v-model="selectedOrganizer">
          <option value="">All clubs</option>
          <option v-for="organizer in organizers" :key="organizer" :value="organizer">
            {{ organizer }}
          </option>
        </select>

        <label>
          <input v-model="attendingOnly" type="checkbox" />
          Show attending only
        </label>

        <button type="button" @click="clearFilters">Clear filters</button>
      </div>

      <p role="status">
        Showing {{ filteredEvents.length }} of {{ events.length }} events
      </p>
      <p v-if="saveError" role="alert">{{ saveError }}</p>

      <p v-if="filteredEvents.length === 0">No events match your filters.</p>
      <EventList v-else :events="filteredEvents" @toggle="toggleAttendance" />
    </div>
  </main>
</template>