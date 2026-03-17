<template>
  <v-container fluid class="px-0 pt-0">
    <v-row align="center" justify="space-between" no-gutters >
      <v-col md="6" class="pa-3">
        <v-select                
                            :label="$t('Forms_List')"
                            v-model="toggleForm"                   
                            item-value="CODE"
                            item-text="NAME"
                            :items="lstReports"               
                            dense
                            
                            hide-details

                          />           
      </v-col>
      <v-col md="6" class="pa-3">       
      </v-col>
    </v-row>
    <v-row align="center" justify="space-between" no-gutters >
      <v-col md="12" class="pa-1 py-0">
        <!-- Form "Role Entry" -->
        <v-fade-transition hide-on-leave leave-absolute>
          <cs30010 v-show="toggleForm === 'CS30010'"></cs30010>
        </v-fade-transition>
        <v-fade-transition hide-on-leave leave-absolute>
          <cs30030 v-show="toggleForm === 'CS30030'"></cs30030>
        </v-fade-transition>
        <v-fade-transition hide-on-leave leave-absolute>
          <cs30110 v-show="toggleForm === 'CS30110'"></cs30110>
        </v-fade-transition>
        <v-fade-transition hide-on-leave leave-absolute>
          <cs30150 v-show="toggleForm === 'CS30150'"></cs30150>
        </v-fade-transition>
        <v-fade-transition hide-on-leave leave-absolute>
          <cs30160 v-show="toggleForm === 'CS30160'"></cs30160>
        </v-fade-transition>
        <v-fade-transition hide-on-leave leave-absolute>
          <cs30170 v-show="toggleForm === 'CS30170'"></cs30170>
        </v-fade-transition>
        
        <v-fade-transition hide-on-leave leave-absolute>
          <cs40010 v-show="toggleForm === 'CS40010'"></cs40010>
        </v-fade-transition>       
        <v-fade-transition hide-on-leave leave-absolute>
          <cs40030 v-show="toggleForm === 'CS40030'"></cs40030>
        </v-fade-transition>
        <v-fade-transition hide-on-leave leave-absolute>
          <cs40040 v-show="toggleForm === 'CS40040'"></cs40040>
        </v-fade-transition>
        <v-fade-transition hide-on-leave leave-absolute>
          <cs40060 v-show="toggleForm === 'CS40060'"></cs40060>
        </v-fade-transition>
        <v-fade-transition hide-on-leave leave-absolute>
          <cs40070 v-show="toggleForm === 'CS40070'"></cs40070>
        </v-fade-transition>
        <v-fade-transition hide-on-leave leave-absolute>
          <cs40080 v-show="toggleForm === 'CS40080'"></cs40080>
        </v-fade-transition>
        <v-fade-transition hide-on-leave leave-absolute>
          <cs40090 v-show="toggleForm === 'CS40090'"></cs40090>
        </v-fade-transition>

        <v-fade-transition hide-on-leave leave-absolute>
          <cs80010 v-show="toggleForm === 'CS80010'"></cs80010>
        </v-fade-transition>       
        <v-fade-transition hide-on-leave leave-absolute>
          <cs80020 v-show="toggleForm === 'CS80020'"></cs80020>
        </v-fade-transition>
        <v-fade-transition hide-on-leave leave-absolute>
          <cs80030 v-show="toggleForm === 'CS80030'"></cs80030>
        </v-fade-transition>
        <v-fade-transition hide-on-leave leave-absolute>
          <cs80040 v-show="toggleForm === 'CS80040'"></cs80040>
        </v-fade-transition>
        <v-fade-transition hide-on-leave leave-absolute>
          <cs80050 v-show="toggleForm === 'CS80050'"></cs80050>
        </v-fade-transition>
      </v-col>
    </v-row>

  </v-container>  
</template> 

<script>
import cs30010 from '@/pages/CS/30/CS30010'
import cs30030 from '@/pages/CS/30/CS30030'
import cs30110 from '@/pages/CS/30/CS30110'
import cs30150 from '@/pages/CS/30/CS30150'
import cs30160 from '@/pages/CS/30/CS30160'
import cs30170 from '@/pages/CS/30/CS30170'
import cs40010 from '@/pages/CS/40/CS40010'
import cs40030 from '@/pages/CS/40/CS40030'
import cs40040 from '@/pages/CS/40/CS40040'
import cs40060 from '@/pages/CS/40/CS40060'
import cs40070 from '@/pages/CS/40/CS40070'
import cs40080 from '@/pages/CS/40/CS40080'
import cs40090 from '@/pages/CS/40/CS40090'

import cs80010 from '@/pages/CS/80/CS80010'
import cs80020 from '@/pages/CS/80/CS80020'
import cs80030 from '@/pages/CS/80/CS80030'
import cs80040 from '@/pages/CS/80/CS80040'
import cs80050 from '@/pages/CS/80/CS80050'

export default {
  layout: 'default',
  middleware: 'user',

  components: 
    { 'cs30010': cs30010,
      'cs30030': cs30030,
      'cs30110': cs30110,
      'cs30150': cs30150,
      'cs30160': cs30160,
      'cs30170': cs30170,
      
      'cs40010': cs40010,
      'cs40030': cs40030,
      'cs40040': cs40040,
      'cs40060': cs40060,
      'cs40070': cs40070,
      'cs40080': cs40080,
      'cs40090': cs40090,
      
      'cs80010': cs80010,
      'cs80020': cs80020,
      'cs80030': cs80030,
      'cs80040': cs80040,
      'cs80050': cs80050
    },

 
  data: () => ({
    lstReports: [],
    toggleForm: '',
  }),

  mounted() {    
    
  },
  created() {   
    this.getListCode();
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  methods: {
    async getListCodeAlls() {
      let lstCommoncode = await this._getCommonCode2( ['CS10100'],  this.user.TCO_COMPANY_PK  );
      this.lstReports = lstCommoncode[0];
      if ( this.lstReports.length > 0)
      {
        this.toggleForm = this.lstReports[0].CODE;
      }
    },
    async getListCode() {
      this.isProcessing = true;
      let param = [this.user.TCO_COMPANY_PK, this.user.PK];
      const dso = {
        type: "list",
        selpro: "CW_SEL_CS10100_01",
        para: param,
      };
      this.lstReports = await this._dsoCall(dso, "select", false);
      if ( this.lstReports.length > 0)
      {
        this.toggleForm = this.lstReports[0].CODE;
      }
    },
  }
}
</script>