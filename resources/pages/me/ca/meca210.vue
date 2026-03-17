<template>
  <mecaStockMonitoring
    :type01="type01"
    :procedureStock="procedureStock"
    :procedureInOutStock="procedureInOutStock"
    :procedureLocationLotno="procedureLocationLotno"
  >
  </mecaStockMonitoring>
</template>

<script>
import mecaStockMonitoring from "@/components/part/me/ca/meca_stock_monitoring.vue";

export default {
  layout: "default",
  middleware: "user",
  components: {
    mecaStockMonitoring,
  },
  data: () => ({
    type01: 2,
    procedureStock: "LG_SEL_MECA210_1_NOCACHE",
    procedureInOutStock: "LG_SEL_MECA210_2_NOCACHE",
    procedureLocationLotno: "LG_SEL_LOC_STOCK_2_NOCACHE",
  }),
  created() {},

  watch: {},
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  mounted() {},

  beforeDestroy() {},
  methods: {},
};
</script>

<style scoped>
</style>
