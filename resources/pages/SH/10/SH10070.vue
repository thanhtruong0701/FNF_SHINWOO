<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
      <v-col md="12">
        <BaseTabs>
          <BaseTab :name="$t('color_matching')">
            <SH10070TAB1/>
          </BaseTab>
          <BaseTab :name="$t('artwork')">
            <SH10070TAB2/>
          </BaseTab>
          <BaseTab :name="$t('stock_sample')">
            <SH10070TAB3/>
          </BaseTab>
          <BaseTab :name="$t('cooperation_request')">
            <SH10070TAB4/>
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
    SH10070TAB1: () => import("@/pages/SH/10/SH10070TAB1"),
    SH10070TAB2: () => import("@/pages/SH/10/SH10070TAB2"),
    SH10070TAB3: () => import("@/pages/SH/10/SH10070TAB3"),
    SH10070TAB4: () => import("@/pages/SH/10/SH10070TAB4"),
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
