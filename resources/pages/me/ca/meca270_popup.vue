<template>
  <v-dialog eager id="casting-none-work-log-dialog" max-width="1600" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("casting_none_work_log") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pt-0">
        <v-row no-gutters align="center" justify="space-between">
          <v-col cols="12">
            <meca270 ref="refMECA270" :date_from="date_from" :date_to="date_to" :shift="shift" />
          </v-col>
        </v-row>
      </v-container>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "casting-none-work-log-dialog",
  components: {
    meca270: () => import("@/pages/me/ca/meca270"),
  },

  props: {},

  data: () => ({
    dialogIsShow: false,
    date_from: null,
    date_to: null,
    shift: null,
  }),
  async created() {},
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  watch: {
    dialogIsShow(val) {
      if (val) {
        console.log(this.$refs.refMECA270);
        this.$refs.refMECA270.onAction("search");
      }
    },
  },

  methods: {},
};
</script>
