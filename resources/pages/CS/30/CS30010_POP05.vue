<!--
vng-201: PQH 
2020-07-06: Dialog for get data current stock
-->
<template>
<div>
  <v-dialog id="item-management" max-width="1200" v-model="dialogIsShow">
      <v-card>
        <v-card-title class="headline primary-gradient white--text py-2">
          <span>{{ $t("Item_management") }}</span>
          <v-spacer></v-spacer>
          <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
        </v-card-title>
        <v-card-text class="pa-0">
          <v-container>
            <v-row align="center" justify="space-between" no-gutters >
              <v-col md="12" class="pa-1 py-0">
                <!-- Form "Role Entry" -->
                <v-fade-transition hide-on-leave leave-absolute>
                  <f8040010 v-if="dialogIsShow === true"></f8040010>
                </v-fade-transition>                
              </v-col>
            </v-row>                
          </v-container>
        </v-card-text>
      </v-card>
    </v-dialog>
    
    </div>
</template>

<script>
import f8040010 from '@/pages/80/40/8040010'
export default {
  name: 'free-item-dialog',
  components: { 'f8040010': f8040010 },
  data: () => ({
    dialogIsShow: false,       
  }),
  watch: {
  
  },
  mounted(){
    
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeightGrd1() {return this.windowHeight * 0.45 }
  },
  created() {
   
  },
  methods: {  
  }
}
</script>
