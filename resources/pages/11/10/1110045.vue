<template>
<v-container fluid class="py-0">
  <v-row dense>
      <v-col md="12">
        <BaseTabs @tabchanged="tabChanged" ref="tabs">
          <BaseTab :name="$t('access_time_zone')" :eager="false">
            <TAB1 ref="tab1"/>
          </BaseTab>
          <BaseTab :name="$t('access_time')" :eager="false">
            <TAB2 ref="tab2"/>
          </BaseTab>
          <BaseTab :name="$t('access_time_group')" :eager="false">
            <TAB3 ref="tab3"/>
          </BaseTab>
          <BaseTab :name="$t('history')" :eager="false">
            <TAB4 ref="tab4"/>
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
    TAB1: () => import("@/pages/11/10/1110045TAB1"),
    TAB2: () => import("@/pages/11/10/1110045TAB2"),
    TAB3: () => import("@/pages/11/10/1110045TAB3"),
    TAB4: () => import("@/pages/11/10/1110045TAB4"),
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
  },
  methods: {
    async tabChanged(){
      console.log(this.$refs.tabs.getActiveTabIndex());
      switch (this.$refs.tabs.getActiveTabIndex()){
        case 0:
        break;
        case 1:
          setTimeout(() => {
            this.$refs.tab2.initDataList();
          }, 1000);
        break;
        case 2:
          setTimeout(() => {
            this.$refs.tab3.initDataList();
          }, 1000);
        break;
        case 3:
          setTimeout(() => {
            // this.$refs.tab4.initDataList();
          }, 1000);
        break;
      }
    },
  },
};
</script>
