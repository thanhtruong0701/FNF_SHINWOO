<!--
vng-201: PQH 
2020-07-06: Dialog for get data current stock
-->
<template>
<div>
  <v-dialog id="devide_pallet" max-width="1400" v-model="dialogIsShow">
      <v-card>
        <v-card-title class="headline primary-gradient white--text py-2">
          <span>{{ $t('devide_pallet') }}</span>
          <v-spacer></v-spacer>
          <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
        </v-card-title>
        <v-card-text class="pa-0">
          <v-container>
            <v-row align="center" justify="space-between" no-gutters >
              <v-col md="12" class="pa-1 py-0">
                <!-- Form "Role Entry" -->
                <v-fade-transition hide-on-leave leave-absolute>
                  <cs40100 v-if="dialogIsShow === true"></cs40100>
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
import cs40100 from '@/pages/CS/40/CS40100'
export default {
  name: 'free-item-dialog',
  components: { 'cs40100': cs40100 },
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
