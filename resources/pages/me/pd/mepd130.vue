<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
      <v-col md="12">
        <BaseTabs>        
          <BaseTab :name="$t('merge_pallet')" eager>
            <mepd130TAB1/>
          </BaseTab>  
          <BaseTab :name="$t('merge_pallet_inqtuiry')" eager>
            <mepd130TAB2/>
          </BaseTab>   
          <BaseTab :name="$t('merge_box')" eager>
            <mepd130TAB3/>
          </BaseTab>  
          <BaseTab :name="$t('merge_box_inquiry')" eager>
            <mepd130TAB4/>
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
    mepd130TAB1: () => import("@/pages/me/pd/mepd130TAB1")  ,
    mepd130TAB2: () => import("@/pages/me/pd/mepd130TAB2"),    
    mepd130TAB3: () => import("@/pages/me/pd/mepd130TAB3"), 
    mepd130TAB4: () => import("@/pages/me/pd/mepd130TAB4"), 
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