<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
      <v-col md="12">
        <BaseTabs>        
          <BaseTab :name="$t('exchange_pallet')" eager>
            <mepd110TAB1/>
          </BaseTab>  
          <BaseTab :name="$t('exchange_pallet_inqtuiry')" eager>
            <mepd110TAB2/>
          </BaseTab>  
          <BaseTab :name="$t('update_pallet_seq')" eager>
            <mepd110TAB3/>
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
    mepd110TAB1: () => import("@/pages/me/pd/mepd110TAB1")  ,
    mepd110TAB2: () => import("@/pages/me/pd/mepd110TAB2"),
    mepd110TAB3: () => import("@/pages/me/pd/mepd110TAB3")    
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