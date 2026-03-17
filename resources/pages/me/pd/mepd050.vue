<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
      <v-col md="12">
        <BaseTabs>
          <BaseTab :name="$t('mapping_scan')" eager>
            <mepd050TAB1/>
          </BaseTab>
          <!-- <BaseTab :name="$t('mapping_scan_2')" eager>
            <mepd050TAB2/>
          </BaseTab> -->
          <BaseTab :name="$t('mapping_scan_2')" eager>
            <mepd050TAB2v2/>
          </BaseTab>
          <BaseTab :name="$t('mapping_inquiry')" eager>
            <mepd050TAB3/>
          </BaseTab>
          <BaseTab :name="$t('checking_internal_label')" eager>
            <mepd050TAB4/>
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
    mepd050TAB1: () => import("@/pages/me/pd/mepd050TAB1"),
    mepd050TAB2: () => import("@/pages/me/pd/mepd050TAB2"),
    mepd050TAB2v2: () => import("@/pages/me/pd/mepd050TAB2_v2"),
    mepd050TAB3: () => import("@/pages/me/pd/mepd050TAB3"),
    mepd050TAB4: () => import("@/pages/me/pd/mepd050TAB4"),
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