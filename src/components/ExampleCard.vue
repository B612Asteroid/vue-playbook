<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  summary: {
    type: String,
    required: true,
  },
  points: {
    type: Array,
    default: () => [],
  },
  tone: {
    type: String,
    default: "neutral",
  },
});
</script>

<template>
  <div class="example-card" :class="`example-card--${tone}`">
    <p class="example-card__label">{{ label }}</p>
    <h3 class="example-card__title">{{ title }}</h3>
    <p class="example-card__summary">{{ summary }}</p>

    <ul v-if="points.length" class="example-card__points">
      <li v-for="point in points" :key="point">
        {{ point }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.example-card {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  background: #fff;
}

.example-card--bad {
  border-color: #f3c7c7;
  background: #fff7f7;
}

.example-card--good {
  border-color: #bfdbfe;
  background: #f8fbff;
}

.example-card__label {
  margin: 0 0 8px;
  font-size: 12px;
  font-weight: 600;
  color: #666;
  text-transform: uppercase;
}

.example-card__title {
  margin: 0;
  font-size: 18px;
  line-height: 1.3;
}

.example-card__summary {
  margin: 10px 0 0;
  color: #444;
  line-height: 1.6;
}

.example-card__points {
  margin: 12px 0 0;
  padding-left: 18px;
}

.example-card__points li {
  margin-bottom: 6px;
  line-height: 1.5;
  list-style: none;
}
</style>
