<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col cols="12">
        <!-- Search Panel -->
        <v-row align="center" justify="center">
          <v-col cols="12">
            <v-card  tile>
              <v-container fluid class="py-1">
                <v-row dense align="center" justify="space-between">
                  <!-- Company -->
                  <v-col cols="3">
                    <v-select cache-items clearable dense hide-details  item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="lstCompany" @change="onSearch"></v-select> 
                  </v-col>
                  <v-col cols="2" >
                       <v-select dense cache-items hide-details  item-value="PK" item-text="TEXT" :label="$t('machine_list')" :items="machineList" v-model="lstMachine" ></v-select>
                  </v-col>  
                  <!-- Proposed From/To -->
                  <v-col  cols="2" class="d-flex align-center">
                    <date-picker :label="$t('date_from')" @returnValue="transDateFrom = $event"></date-picker>
                    <div class="mx-1"></div>
                    <date-picker :label="$t('date_to')" @returnValue="transDateTo = $event"></date-picker>
                  </v-col>
                  <!-- Customer -->
                  <v-col  cols="2">
                      <v-text-field clearable dense hide-details  :label="$t('ip_address')" v-model="txtIp_Address"  ></v-text-field>
                  </v-col>
                  <v-col cols="2">
                       <b>{{$t('total_rows') +": "+ totalRow}}</b>
                  </v-col>
                  <!-- Buttons -->
                  <v-col cols="1" class="text-sm-right text-center">
                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSearch">
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row> 
        <!-- Tabs & Tab Contents -->
        <v-row no-gutters align="center" justify="start" class="mb-2" >
          <v-col cols="12">
              <BaseGridView
                    ref="gridSearch" @rowCount="onRowCount"
                    :header="[
                                {dataField: 'IP_ADDRESS',caption: this.$t('ip_address'),},
                                {dataField: 'PORT', caption: this.$t('port')},
                                {dataField: 'DATE_INPUT',caption: this.$t('date_input') },
                                {dataField: 'CYCLE_SHOT', caption: this.$t('cycle_shot'), },
                                {dataField: 'V_1ST', caption: this.$t('v_1st'),  formatFloat: '3',},
                                {dataField: 'V_2ND', caption: this.$t('v_2nd') , formatFloat: '3'  },
                                {dataField: 'V_3RD',    caption: this.$t('v_3rd'),   formatFloat: '3'},
                                {dataField: 'HIGH_SPEED_SHOT',    caption: this.$t('high_speed_shot'),   formatFloat: '3' },
                                {dataField: 'MAX_SHOT_SPEED', caption: this.$t('max_shot_speed'),    formatFloat: '3'  },
                                {dataField: 'CYLINDER_PRESS',         caption: this.$t('cylinder_press'),formatFloat: '1'   }, 
                                {dataField: 'CAST_PRESS',      caption: this.$t('cast_press'),      formatFloat: '1'    },
                                {dataField: 'BISCUIT_THICKNESS',     caption: this.$t('biscuit_thickness'),  formatFloat: '0'   },
                                {dataField: 'LOCK_G',    caption: this.$t('lock_g'),    formatFloat: '1'  },
                                {dataField: 'LOW_SPEED_TIME',      caption: this.$t('low_speed_time'),  formatFloat: '2'  },
                                {dataField: 'HIGH_SPEED_SHOT_TIME',    caption: this.$t('high_speed_shot_time'),   formatFloat: '3'   },
                                {dataField: 'H_SPEED_RISE_UP',       caption: this.$t('h_speed_rise_up'),      formatFloat: '3'   },
                                {dataField: 'INT_S_P_RISE_UP',      caption: this.$t('int_s_p_rise_up'),    formatFloat: '3'   },
                                {dataField: 'CYCLE_TIME',  caption: this.$t('cycle_time'),    formatFloat: '1'    },
                                {dataField: 'LADLING_TIME',   caption: this.$t('ladling_time'),   formatFloat: '1'  },
                                {dataField: 'LOW_SPEED_STROKE', caption: this.$t('low_speed_stroke')  },
                                {dataField: 'HIGH_SPEED_STROKE',  caption: this.$t('high_speed_stroke') },
                                {dataField: 'TOTAL_STROKE', caption: this.$t('total_stroke')  },
                                {dataField: 'LOW_SPEED_SHOT', caption: this.$t('extrator_time'), formatFloat: '1'  },
                                {dataField: 'V_REJECT', caption: this.$t('v_reject') },
                                {dataField: 'V_START', caption: this.$t('v_start') }
                                ]"
                    sel_procedure="AC_SEL_9020090_MODBUS_NOCACHE"
                    select_mode="Single"
                    :auto_load="false"
                    :filter_paras="[
                      this.lstCompany,
                      this.lstMachine,
                      this.transDateFrom,
                      this.transDateTo,
                      this.txtIp_Address
                    ]"
                    :is_allow_paste="false"
                    :max_height="limitHeight"
                  />
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  layout: 'default',
  middleware: 'user',

data: () => ({
    txtIp_Address:'',
    companyList: [],
    lstCompany: null,
    machineList:[],
    lstMachine:'',
    totalRow:0,
    transDateFrom:'',
    transDateTo:''
  }),
  watch:{
    lstMachine(val){
        this.onSearch()
    }
  },
  created() {
    this.getListCodes()
  },

  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeight() { 
      if(this.$vuetify.breakpoint.smAndUp) 
        {  return  this.windowHeight - 120 }  
      },// this.windowHeight 570},    
  },

  methods: {
    onRowCount(p_rows){
      this.totalRow = p_rows
    },
    async getListCodes() {
      const dso_company_list = { type: 'list', selpro: 'SYS_SEL_LIST_COMPANY', para: [ this.user.PK ] }
      this.companyList = await this._dsoCall(dso_company_list, 'select', false)
      this.lstCompany = this.companyList[0].PK

        const dso_bizplace_list = { type: 'list', selpro: 'SYS_SEL_MACHINE', para: [ this.lstCompany ] }
      this.machineList = await this._dsoCall(dso_bizplace_list, 'select', false) 
      this.lstMachine = this.machineList[0].PK
    },
    onSearch()
      { 
        this.$refs.gridSearch.loadData();
      },     
   
  },
}
</script>
