<template>
  <v-container fluid v-resize="onResize" class="pa-2">
    <v-row dense>
      
    </v-row>
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {},

  data: () => ({
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrd() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.4;
      } else {
        return this.windowHeight * 0.83;
      }
    },
  },

  methods: {
    onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdView.loadData();
          break;
        case "select":
          this.$refs.grdView.loadData();
          break;
        case "excel":
          this.$refs.grdView.loadData();
          break;
      }
    },
    async getDataList() {
    },
    initHeader() {
      
      // dataType: "date",
      //  {
      //     dataField: "SEQ",
      //     caption: this.$t("seq"),
      //     width: 120,
      //     allowEditing: false,
      //     visible: true,
      //   },
    },
  },
};
</script>

<style>
</style>
