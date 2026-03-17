<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
      <v-col md="12">
        <BaseTabs>
          <!-- <BaseTab :name="$t('mapping_scan')" eager>
            <mepd060TAB1/>
          </BaseTab> -->
          <!-- <BaseTab :name="$t('mapping_scan')" eager>
            <mepd060TAB1v2/>
          </BaseTab> -->
          <BaseTab :name="$t('mapping_scan')" eager>
            <mepd060TAB1v3/>
          </BaseTab>
          <!-- <BaseTab :name="$t('mapping_scan_2')" eager>
            <mepd060TAB2/>
          </BaseTab> -->
          <!-- <BaseTab :name="$t('mapping_scan_2')" eager>
            <mepd060TAB2v3/>
          </BaseTab> -->
          <!--<BaseTab :name="$t('mapping_scan_wo_buyer_label')" eager>
            <mepd060TAB6/>
          </BaseTab>  -->
          <BaseTab :name="$t('mapping_inquiry')" eager>
            <mepd060TAB3/>
          </BaseTab>         
          <BaseTab :name="$t('checking_internal_label')" eager>
            <mepd060TAB4/>
          </BaseTab>
          <BaseTab :name="$t('exchange_pallet')" eager>
            <mepd060TAB5/>
          </BaseTab>
          <BaseTab :name="$t('mapping_scan_wo_buyer_label')" eager>
            <mepd060TAB6/>
          </BaseTab>         
          <BaseTab :name="$t('mapping_inquiry_wo_buyer_label')" eager>
            <mepd060TAB7/>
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
    mepd060TAB1: () => import("@/pages/me/pd/mepd060TAB1"),
    mepd060TAB1v2: () => import("@/pages/me/pd/mepd060TAB1_v2"),
    mepd060TAB1v3: () => import("@/pages/me/pd/mepd060TAB1_v3"),
    mepd060TAB2: () => import("@/pages/me/pd/mepd060TAB2"),
    mepd060TAB2v2: () => import("@/pages/me/pd/mepd060TAB2_v2"),
    mepd060TAB2v3: () => import("@/pages/me/pd/mepd060TAB2_v3"),
    mepd060TAB3: () => import("@/pages/me/pd/mepd060TAB3"),
    mepd060TAB4: () => import("@/pages/me/pd/mepd060TAB4"),
    mepd060TAB5: () => import("@/pages/me/pd/mepd060TAB5"),
    mepd060TAB6: () => import("@/pages/me/pd/mepd060TAB6"),
    mepd060TAB7: () => import("@/pages/me/pd/mepd060TAB7"),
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