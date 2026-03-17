<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
      <v-col md="12">
        <BaseTabs>
          <BaseTab :name="$t('process')">
            <TAB1/>
          </BaseTab>
          <BaseTab :name="$t('st_item_process')">
            <TAB2/>
          </BaseTab>
        </BaseTabs>
      </v-col>
    </v-row>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  components: {
    TAB1: () => import("@/pages/40/00/4000050TAB1"),
    TAB2: () => import("@/pages/40/00/4000050TAB2"),
  },
  data: () => ({
  }),
  async created() {
  },
  mounted() {
  },
  watch: {
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  methods: {
  },
};
</script>
