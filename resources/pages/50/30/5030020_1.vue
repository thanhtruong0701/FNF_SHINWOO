<template>
<v-dialog id="bank-dialog" max-width="1600" v-model="dialogIsShow" transition="dialog-top-transition" persistent>
  <v-card>
    <v-card-title class="headline primary-gradient white--text py-2">
      <span>{{ $t("stock_out_entry") }}</span>
      <v-spacer></v-spacer>
      <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
    </v-card-title>
    <v-container fluid class="pa-2" v-resize="onResize">
			<stock-out></stock-out>
    </v-container>
  </v-card>
</v-dialog>
</template>

<script>
import moment from "moment";
import StockOut from "@/pages/50/30/5030050"

export default {
  layout: "default",
  middleware: "user",
  props: {
  },

  components: {StockOut},

  data: () => ({
    dialogIsShow: false,
  }),

  async created() {
  },

  watch: {
  },

  mounted() {
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdD() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.8;
      }
    },
  },

  methods: {
  },
};
</script>

<style>
</style>
