<template>
  <mecaStockMonitoring
  :type01="type01"
  :procedureStock="procedureStock"
  :procedureInOutStock="procedureInOutStock"
  :procedureLocationLotno="procedureLocationLotno"
  :warehouseTitle="warehouseTitle"
  :test="test"
  :storagePk="storagePk"
  :detailpara1="[]"
  :heightWareHouse="_calculateHeight(formContainerHeight,75)"
  >

  </mecaStockMonitoring>
</template>

<script>
import mecaStockMonitoring from '@/components/part/me/ca/meca220_stock_monitoring.vue';

export default {
  layout: "default",
  middleware: "user",
  components: {
    mecaStockMonitoring,
  },
  data: () => ({
    type01:1,
    procedureStock: "LG_SEL_MECA220_1_NOCACHE",
    procedureInOutStock: "LG_SEL_MECA220_2_NOCACHE",
    procedureLocationLotno: "LG_SEL_LOC_STOCK_2_NOCACHE",
    warehouseTitle: "CONSUMABLE",//CONSUMABLE
    test: 0,
    storagePk: 348, ///consumable (Location parent name: CON1 CONSUMABLE WH1)
  }),
  created() {
  },

  watch: {},
  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    masterContainerHeight() {
      return this.formContainerHeight;
    },
    detailContainerHeight() {
      return this.formContainerHeight / 2;
    },
  },
  mounted() { },

  beforeDestroy() { },
  methods: {
  },
};
</script>

<style scoped>

</style>
