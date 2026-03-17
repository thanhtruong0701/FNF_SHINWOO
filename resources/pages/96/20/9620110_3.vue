<template>
<v-dialog id="bank-dialog" max-width="1800" v-model="dialogIsShow" transition="dialog-top-transition">
  <v-card>
    <v-card-title class="headline primary-gradient white--text py-2">
      <span>{{ $t("view_file") }}</span>
      <v-spacer></v-spacer>
      <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
    </v-card-title>
    <v-container fluid class="pa-2" v-resize="onResize">
      <v-row dense>
          <img :src="imageSend" class="img01"></img>
      </v-row>
    </v-container>
  </v-card>
</v-dialog>
</template>

<script>
import moment from "moment";

export default {
  layout: "default",
  middleware: "user",
  props: {
    callBackData: {
      type: Array,
      default: () => {
        return []
      },
    },
    imageSend:{
      type:String,
      default: ""
    }
  },

  components: {},

  data: () => ({
    dialogIsShow:false,
  }),

  async created() {},

  watch: {
    dialogIsShow(val) {
      if (val) {} else {

      }
    },
  },

  mounted() {
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  methods: {
    onClickCell(cell) {
    },
    onDblClickCell(row) {
    },
    onClick01(action) {
      switch (action) {
        case "search":
          break;
        case "select":
          break;
      }
    },
    async getDataList() {},
    initHeader() {
    },
  },
};
</script>

<style scoped>
.img01{
  background-size:auto;
}
</style>
