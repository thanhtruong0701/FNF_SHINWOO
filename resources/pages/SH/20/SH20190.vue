<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
      <v-col md="12">
        <BaseTabs>
          <BaseTab :name="$t('color_matching')">
            <SH20190TAB1/>
          </BaseTab>
          <BaseTab :name="$t('artwork')">
            <SH20190TAB2/>
          </BaseTab>
          <BaseTab :name="$t('stock_sample')">
            <SH20190TAB3/>
          </BaseTab>
          <BaseTab :name="$t('cooperation_request')">
            <SH20190TAB4/>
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
    SH20190TAB1: () => import("@/pages/SH/20/SH20190TAB1"),
    SH20190TAB2: () => import("@/pages/SH/20/SH20190TAB2"),
    SH20190TAB3: () => import("@/pages/SH/20/SH20190TAB3"),
    SH20190TAB4: () => import("@/pages/SH/20/SH20190TAB4"),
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
