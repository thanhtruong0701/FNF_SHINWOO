<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
      <v-col md="12">
        <BaseTabs>        
          <BaseTab :name="$t('divide_pallet')" eager>
            <mepd100TAB1/>
          </BaseTab>  
          <BaseTab :name="$t('divide_pallet_inqtuiry')" eager>
            <mepd100TAB2/>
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
    mepd100TAB1: () => import("@/pages/me/pd/mepd100TAB1")  ,
    mepd100TAB2: () => import("@/pages/me/pd/mepd100TAB2"),    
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