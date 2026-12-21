<template>
  <svg class="service-flights" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
    <g v-for="flight in flights" :key="flight.id" :style="{ '--launch': flight.launch }">
      <path :id="flight.id" :data-lower="flight.lower ? '' : null" pathLength="100" :d="flight.d" />
      <use :href="'#' + flight.id" :style="{ '--trail': flight.trail }" />
    </g>
  </svg>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({ opened: Boolean });

const routes = [
  { id: "flight-north", lower: false, d: "M-10 265 Q430 -38 1040 218" },
  { id: "flight-horizon", lower: false, d: "M-10 84 C380 270 690 58 1020 230" },
  { id: "flight-south", lower: true, d: "M-10 630 Q430 1050 1020 480" },
  { id: "flight-coast", lower: true, d: "M-10 870 C470 680 620 905 1170 540" },
  { id: "flight-dawn", lower: false, d: "M-10 160 C260 -35 745 12 1170 148" },
  { id: "flight-east", lower: false, d: "M-10 390 C245 94 660 305 989 263" },
  { id: "flight-bay", lower: true, d: "M-10 735 C270 913 730 938 1060 694" },
  { id: "flight-reef", lower: true, d: "M-10 815 C350 680 700 865 1040 550" },
];

const flights = computed(() => {
  if (props.opened) return [];
  const lanes = [
    routes.filter((item) => !item.lower),
    routes.filter((item) => item.lower),
  ];
  const first = Math.round(Math.random());
  return routes.map((_, i) => {
    const lane = lanes[(first + i) % 2];
    const [route] = lane.splice(Math.floor(Math.random() * lane.length), 1);
    return {
      ...route,
      launch: i * 2 + Math.random() * 0.5 + "s",
      trail: 2 + Math.random() * 4,
    };
  });
});
</script>
