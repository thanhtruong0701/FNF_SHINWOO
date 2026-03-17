<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
      <v-col md="12">
        <BaseTabs>        
          <BaseTab :name="$t('revise_pallet')" eager>
            <mepd140TAB1/>
          </BaseTab>  
          <BaseTab :name="$t('revise_pallet_inqtuiry')" eager>
            <mepd140TAB2/>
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
    mepd140TAB1: () => import("@/pages/me/pd/mepd140TAB1")  ,
    mepd140TAB2: () => import("@/pages/me/pd/mepd140TAB2"),    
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