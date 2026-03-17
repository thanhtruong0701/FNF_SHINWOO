<template>
<v-container fluid class="py-0">
  <v-row dense>
    <v-col md="12">
      <BaseTabs @tabchanged="tabChanged" ref="tabs">
        <BaseTab :name="$t('face_registering')" :eager="false">
          <TAB1 ref="tab1"/>
        </BaseTab>
        <BaseTab :name="$t('group_access_time')" :eager="false">
          <TAB2 ref="tab2"/>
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
    TAB1: () => import("@/pages/11/10/1110040TAB1"),
    TAB2: () => import("@/pages/11/10/1110040TAB2"),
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
          setTimeout(() => {
            this.$refs.tab1.onClick('empSearch');
          }, 1000); 
        break;
        case 1:
        break;
      }
    },
  },
};
</script>
