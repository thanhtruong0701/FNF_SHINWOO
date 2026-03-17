<template>
  <v-container fluid class="px-0 pt-0"  v-resize="onResize" >

    <v-row align="center" class="px-2">
      <hr-basic-filter  ref="idGridFilter" :menu_cd="'1030060'" 
        :buttons="button1" @onsearch="onSearch" @onsave="onSave"
        :foreigner="true"  @orgchanged="orgchanged"
        @onReport2="onReport1"
      ></hr-basic-filter>
    </v-row>

    <v-row class="px-4 py-1" justify="center" align="center" >
      <v-col cols="12" lg="3" class="py-1 px-1">
        <BaseDatePicker default month v-model="selectedMonth" outlined  :label="$t('work_month')"  class="px-0"></BaseDatePicker>
      </v-col>

      <v-col cols="12" lg="3" class="px-0 py-1">
        <v-row no-gutters >
            <v-col cols="12" lg="6" class="px-1 ">
                <BaseInput :outlined="true"  :label="$t('exchange_rate')" v-model="exchangeRate"  number ></BaseInput>
            </v-col>
            <v-col cols="12" lg="6" class="px-1 ">
                <BaseInput :outlined="true"  :label="$t('wd_month')" v-model="wdInMonth" number ></BaseInput>
            </v-col>
        </v-row>
      </v-col>

      <v-col cols="12" lg="6" class="px-1 py-1">
        <v-row no-gutters  align="center">
            <v-col cols="12" lg="3" class="px-1 ">
              <BaseDatePicker default month v-model="selectedMonthGET" outlined  :label="$t('get_from_mon')"  class="px-0"></BaseDatePicker>
            </v-col>
            <v-col cols="12" lg="9" class="px-1 ">
              <v-row no-gutters>
                  <BaseButton btn_type="default" icon_type="get" :btn_text="$t('get_data')" @onclick="actionProcess = 'GET'; onProcessConfirm('GET', onProcess)" v-bind:disabled.sync="flagCloseYN" />
                  <BaseButton btn_type="default" icon_type="process" :btn_text="$t('process')" @onclick="actionProcess = 'PROCESS'; onProcessConfirm('PROCESS', onProcess)" v-bind:disabled.sync="flagCloseYN" />
                  <BaseButton btn_type="default" icon_type="delete" :btn_text="$t('delete')" @onclick="actionProcess = 'DELETE'; onProcessConfirm('DELETE', onProcess)" v-bind:disabled.sync="flagCloseYN" />
                  <v-spacer></v-spacer>
                  <BaseButton btn_type="default" icon_type="open" :btn_text="$t('open')" @onclick="actionProcess = 'OPEN'; onProcessConfirm('OPEN', onProcess)" v-bind:disabled.sync="flagCloseYN2" />
                  <BaseButton btn_type="default" icon_type="close" :btn_text="$t('close')" @onclick="actionProcess = 'CLOSE'; onProcessConfirm('CLOSE', onProcess)" v-bind:disabled.sync="flagCloseYN" />
                  
              </v-row>
            </v-col>
        </v-row>
      </v-col>
  </v-row>

  <BaseGridView ref='idGrid' :headertype="1"
    :editable="true" :multiselect='false'
    :gridfilter='true' :height="limitHeight"
    :header="header1" 
  ></BaseGridView>
</v-container>  
</template> 


<script>
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-basic-filter' :HRBasicFilter ,
    },

    data: () => ({
      selectedCompany: null,
      header1:[],
      button1:[ 'search','save'],
      exchangeRate:1,
      wdInMonth:1,
      flagCloseYN:false ,
      flagCloseYN2:false ,
      selectedMonth: null,
      selectedMonthGET: null,
      actionProcess:"",

      dsoMonthInfo: {
        type: 'process',
        updpro: 'hr_pro_1031060_month_info',
      },

      dsoOpenClose: {
        type: 'process',
        updpro: 'hr_pro_1031060_open_close',
      },

      dsoGet: {
        type: 'process',
        updpro: 'hr_pro_1031060_get_sal',
      },

      dso:  {
        type: 'grid',
        selpro: 'hr_sel_1031060_sal_foreigner',
        updpro: 'hr_upd_1031060_sal_foreigner',
        elname:[
          "_rowstatus", "PK", "THR_EMP_PK", "WORK_MON", "BASIC_SAL", "ALLOW_AMT1", "ALLOW_AMT2", "ALLOW_AMT3", "ALLOW_AMT4", "ALLOW_AMT5", "ALLOW_AMT6", "ALLOW_AMT7", "ALLOW_AMT8"
          , "WORKING_DAY", "WORKING_RATE", "TOTAL_NET_SAL_VND", "BONUS_USD", "TOTAL_INS", "DEDUCT_PIT", "INCOME_AMT", "INCOME_BEFORE_TAX", "PIT", "NET_AMT", "EX_RATE", "DAYS_IN_MONTH", "BY_HAND_YN"
        ],
      }
    }),

    watch:{
      selectedMonth: function(value){
        if(value){
          this.onGetMonthInfo();
        }
      },
      flagCloseYN: function(value) {
        if(value) {
          this.button1 = ["search"];
        } else {
          this.button1 = ["search","save"];
        }
      }
    },


    created() {
      let reportjs = require("./js/1031060.js");
      if(!!reportjs) {
          Object.assign(this, reportjs.default);
      }
      
      this.createHeader();
    },



    computed:  {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 300 },
    },

    
    methods: {

      async orgchanged(org_pk, org) {
        if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
            this.selectedCompany = org["TCO_COMPANY_PK"];
            await this.onGetMonthInfo();

            this.$refs.idGrid.Clear();
        }
      },

      async prepareCommonData(){

      },

      async createHeader(){
        await this.prepareCommonData();

        this.header1 = [
          { title: ("org"),  field: "ORG_NM",  type: "", width: 200, fixed:true},
          { title: ("emp_id"),  field: "EMP_ID",  type: "", fixed:true},
          { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 200},
          { title: ("basic_sal"),  field: "BASIC_SAL",  type: "", editable: true, format:"###,###,###.##"},
          { title: ("allow_amt1"),  field: "ALLOW_AMT1",  type: "", editable: true, format:"###,###,###.##" , group1: ("allowance")},
          { title: ("allow_amt2"),  field: "ALLOW_AMT2",  type: "", editable: true, format:"###,###,###.##", group1: ("allowance")},
          { title: ("allow_amt3"),  field: "ALLOW_AMT3",  type: "", editable: true, format:"###,###,###.##", group1: ("allowance")},
          { title: ("allow_amt4"),  field: "ALLOW_AMT4",  type: "", editable: true, format:"###,###,###.##", hidden: true, group1: ("allowance")},
          { title: ("allow_amt5"),  field: "ALLOW_AMT5",  type: "", editable: true, format:"###,###,###.##", hidden: true, group1: ("allowance")},
          { title: ("allow_amt6"),  field: "ALLOW_AMT6",  type: "", editable: true, format:"###,###,###.##", hidden: true, group1: ("allowance")},
          { title: ("allow_amt7"),  field: "ALLOW_AMT7",  type: "", editable: true, format:"###,###,###.##", hidden: true, group1: ("allowance")},
          { title: ("allow_amt8"),  field: "ALLOW_AMT8",  type: "", editable: true, format:"###,###,###.##", hidden: true, group1: ("allowance")},

          { title: ("working_day"),  field: "WORKING_DAY",  type: "", editable: true},
          { title: ("working_rate"),  field: "WORKING_RATE",  type: "", editable: true},
          { title: ("total_net_sal_vnd"),  field: "TOTAL_NET_SAL_VND",  type: "", editable: false, format:"###,###,###.##"},

          { title: ("adjust_amt1"),  field: "ADJUST_AMT1",  type: "", editable: true, format:"###,###,###.##", hidden: true, group1: ("adjust")},
          { title: ("adjust_amt2"),  field: "ADJUST_AMT2",  type: "", editable: true, format:"###,###,###.##", hidden: true, group1: ("adjust")},
          { title: ("adjust_amt3"),  field: "ADJUST_AMT3",  type: "", editable: true, format:"###,###,###.##", hidden: true, group1: ("adjust")},
          { title: ("adjust_amt4"),  field: "ADJUST_AMT4",  type: "", editable: true, format:"###,###,###.##", hidden: true, group1: ("adjust")},
          { title: ("adjust_amt5"),  field: "ADJUST_AMT5",  type: "", editable: true, format:"###,###,###.##", hidden: true, group1: ("adjust")},
          { title: ("adjust_amt6"),  field: "ADJUST_AMT6",  type: "", editable: true, format:"###,###,###.##", hidden: true, group1: ("adjust")},
          { title: ("adjust_amt7"),  field: "ADJUST_AMT7",  type: "", editable: true, format:"###,###,###.##", hidden: true, group1: ("adjust")},
          { title: ("adjust_amt8"),  field: "ADJUST_AMT8",  type: "", editable: true, format:"###,###,###.##", hidden: true, group1: ("adjust")},


          { title: ("bonus_usd"),  field: "BONUS_USD",  type: "", editable: true, format:"###,###,###.##"},
          { title: ("total_ins_employee"),  field: "TOTAL_INS",  type: "", editable: false, format:"###,###,###.##"},
          { title: ("deduction"),  field: "DEDUCT_PIT",  type: "", editable: false, format:"###,###,###.##"},
          
          { title: ("converted_income"),  field: "INCOME_AMT",  type: "", editable: false, format:"###,###,###.##"},
          { title: ("assessable_income"),  field: "INCOME_BEFORE_TAX",  type: "", editable: false, format:"###,###,###.##"},
        
          { title: ("pit"),  field: "PIT",  type: "", editable: false, format:"###,###,###.##"},
          { title: ("total_pit_usd"),  field: "TOTAL_PIT_USD",  type: "", editable: false, format:"###,###,###.##", hidden: true},
          { title: ("total_net_income"),  field: "NET_AMT",  type: "", editable: false, format:"###,###,###.##"},

          
          { title: ("work_mon"      ), field:  "WORK_MON"      , editable: false  ,  type: "month", alignment:"right" },
          { title: ("ex_rate"),  field: "EX_RATE",  type: "", editable: false, format:"###,###,###.##"},
          { title: ("days_in_month"),  field: "DAYS_IN_MONTH",  type: "", editable: false},
          { title: ("by_hand"), field:  "BY_HAND_YN", editable: true,  type: "boolean" },
        ];
      },

      async onGetMonthInfo() {
        let filters = this.$refs.idGridFilter.onGetFilter();
        let org = filters.TCO_ORG_PK;

        this.dsoMonthInfo.para = [this.selectedMonth, org];

        const result = await this._dsoCall(this.dsoMonthInfo, 'process', false)
        if(result) {
          const rtn = result[0];
          this.exchangeRate = rtn["EX_RATE"];
          this.wdInMonth = rtn["DAYS_IN_MONTH"];
          this.flagCloseYN = rtn["RESULT"] === "1" ? true : false ;
          this.flagCloseYN2 = !this.flagCloseYN; //ko su dung dc ! trong disabled 
        } 
      },

      async onProcess( ){
        //this.actionProcess = _action ? _action : this.actionProcess ;
        if(this.actionProcess === 'GET')
        {
          this. onGetData();
        }

        if(this.actionProcess === 'PROCESS')
        {
          //set exchange rate
          this.$refs.idGrid.onSetAll("EX_RATE", this.exchangeRate, true);

          //set wd
          this.$refs.idGrid.onSetAll("WORKING_DAY", this.wdInMonth, true);
          this.$refs.idGrid.onSetAll("DAYS_IN_MONTH", this.wdInMonth, true);
  
          this.$refs.idGridFilter.onSave();
        }

        if(this.actionProcess === 'DELETE')
        {
          this.onOpenCloseDelete('DELETE');
        }

        if(this.actionProcess === 'OPEN')
        {
          this.onOpenCloseDelete('OPEN');
        }

        if(this.actionProcess === 'CLOSE')
        {
          this.onOpenCloseDelete('CLOSE');
        }
      },

      async onOpenCloseDelete(_action){
        let filters = this.$refs.idGridFilter.onGetFilter();
        let org = filters.TCO_ORG_PK;
        this.dsoOpenClose.para = [this.selectedMonth, _action, org]

        const result = await this._dsoCall(this.dsoOpenClose, 'process', true)
        if(result) {
          const rtn = result[0];
          this.onGetMonthInfo();
          this.$refs.idGridFilter.onSearch();
        } 
      },

      async onGetData() {
        let filters = this.$refs.idGridFilter.onGetFilter();
        let org = filters.TCO_ORG_PK;
        this.dsoGet.para = [this.selectedMonth, this.selectedMonthGET, org]
        
        const result = await this._dsoCall(this.dsoGet, 'process', true)
        if(result) {
          const rtn = result[0];
          this.onGetMonthInfo();
          this.$refs.idGridFilter.onSearch();
        } 
      },

      //tab 1 process===================================================================
      //================================================================================
      async onSearch(p_search) {
        let pa = p_search;
        pa.push(this.selectedMonth);
        this.dso.para = pa;

        this.$refs.idGrid.onSearch(this.dso);
      },

      async onSave(p_search) {
        let pa = p_search;
        pa.push(this.selectedMonth);
        this.dso.para = pa;

        this.$refs.idGrid.onSave(this.dso);
      },

      async onReport1(reportInfo, p_search){
        await this.print(this, reportInfo, p_search);
      }

    }
  }
</script>
