<template>
  <v-container fluid class="px-0 pt-0"  v-resize="onResize" >
    <v-row align="center" class="px-2">
      <hr-basic-filter  ref="idGridFilter" :menu_cd="'1031060_GHS'" 
        :buttons="button1" @onsearch="onSearch" @onsave="onSave" @onadd="openDialogEmp"
        :foreigner="true"  @orgchanged="orgchanged"
        @onReport2="onReport1" :isProcess="isProcessing"
      ></hr-basic-filter>
    </v-row>

    <v-row class="px-4 py-1" justify="center" align="center" >
      <v-col cols="12" lg="3" class="py-1 px-0">
        <v-row no-gutters >
            <v-col cols="12" lg="6" class="px-1 ">
                <BaseDatePicker default month v-model="selectedMonth" outlined  :label="$t('work_month')"  class="px-0" :clearable="false"></BaseDatePicker>
            </v-col>
            <v-col cols="12" lg="6" class="px-1 ">
                <BaseInput :outlined="true"  :label="$t('ex_rate_ins_per_6_months')" v-model="exchangeRateIns6Month" number readonly :precision="2" @click="dialogIsShow = true"></BaseInput>
            </v-col>
            
        </v-row>
      </v-col>

      <v-col cols="12" lg="3" class="px-0 py-1">
        <v-row no-gutters >
            <v-col cols="12" lg="4" class="px-1 ">
                <BaseInput :outlined="true"  :label="$t('exchange_rate_ins')" v-model="exchangeRateIns" number :precision="2"></BaseInput>
            </v-col>
            <v-col cols="12" lg="4" class="px-1 ">
                <BaseInput :outlined="true"  :label="$t('exchange_rate')" v-model="exchangeRate"  number :precision="2"></BaseInput>
            </v-col>
            <v-col cols="12" lg="4" class="px-1 ">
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


  <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onAddNew" :multiSelectMode="false" :foreigner="true"></employee-dialog>
<!-- DIALOG EXCHANGE RATE PER 6 MONTHS -->
  <v-dialog id="ex-rate-6-months" max-width="600" v-model="dialogIsShow">
			<v-card>
				<v-card-title class="headline primary-gradient white--text py-2">
					<span>{{ $t("insurance_exchange_rate_per_6_months") }}</span>
					<v-spacer></v-spacer>
					<v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
				</v-card-title>
				<v-card-text>
					<v-row no-gutters class="px-1 py-1">
            <v-spacer></v-spacer>
            <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" v-bind:disabled.sync="isProcessing" @onclick="onSearchIns"/>
            <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" v-bind:disabled.sync="isProcessing" @onclick="onAddIns"/>
            <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" v-bind:disabled.sync="isProcessing" @onclick="onSaveIns"/>
            <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" v-bind:disabled.sync="isProcessing" @onclick="onDeleteIns"/>
          </v-row>
          <BaseGridView :headertype="1" ref='idGridIns'
            :editable="true" 
            :height="limitHeight2"
            :header="headerIns"
            :id="'idGrid2'" 
          ></BaseGridView>
				</v-card-text>
			</v-card>
		</v-dialog>
</v-container>  
</template> 


<script>
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-basic-filter' :HRBasicFilter ,
      'employee-dialog':EmployeeDialog,
    },

    data: () => ({
      selectedCompany: null,
      header1:[],
      headerIns:[],
      button1:[ 'add', 'search','save'],
      exchangeRate:1,
      exchangeRateIns:1,
      exchangeRateIns6Month:1,
      wdInMonth:1,
      flagCloseYN:false ,
      flagCloseYN2:false ,
      selectedMonth: null,
      selectedMonthGET: null,
      actionProcess:"",

      dialogIsShow:false,

      dsoMonthInfo: {
        type: 'process',
        updpro: 'hr_pro_1031060_month_info_ghs',
      },

      dsoOpenClose: {
        type: 'process',
        updpro: 'hr_pro_1031060_mon_open_close_ghs',
      },

      dsoGet: {
        type: 'process',
        updpro: 'hr_pro_1031060_get_sal_ghs',
      },

      dsoCheckAddNew: {
        type: 'process',
        updpro: 'hr_pro_1031060_check_add_ghs',
      },

      dso:  {
        type: 'grid',
        selpro: 'HR_SEL_1031060_SAL_FOREIGNER_GHS',
        updpro: 'HR_UPD_1031060_SAL_FOREIGNER_GHS',
        elname:[
          "_rowstatus", "PK", "THR_EMP_PK", "ORG_NM", "EMP_ID", "FULL_NAME", "FULL_KNAME", "TAX_10_YN", "TAX_20_YN", "BASIC_SAL", "ALLOW_AMT1_FULL", "ALLOW_AMT2_FULL", "ALLOW_AMT3_FULL", "ALLOW_AMT4_FULL"
            , "WORKING_DAY", "TOTAL_NET_SAL_VND", "OT_AMT_USD", "OT_MONEY_KIND", "RETURN_AMT", "BONUS_USD", "BONUS_2_USD", "OTHER_INCOME_USD", "OTHER_INCOME_MONEY_KIND", "SOCIAL_INS", "HEALTH_INS"
            , "DEDUCT_USD", "DEDUCT_VISA_FEE", "DEDUCT_HEALTH_FEE", "DEDUCT_2_USD", "DEDUCT_MONEY_KIND", "TOTAL_OTHER_AMT", "ALLOW_AMT1", "ALLOW_AMT2", "ALLOW_AMT3", "ALLOW_AMT4", "BY_HAND_YN", "TOTAL_NET_AMT1"
            , "ADD_FOR_TAX_VND", "DEDUCT_FOR_TAX_VND", "TOTAL_NET_AMT2", "DEDUCT_PIT", "TOTAL_NET_AMT3", "TOTAL_GROSS_AMT1", "HOUSING_FEE1", "HOUSING_FEE2", "TOTAL_NET_AMT4", "TOTAL_GROSS_AMT2"
            , "TOTAL_GROSS_AMT3", "KOREAN_INCOME_USD", "TOTAL_GROSS_AMT4", "ASS_INCOME_TNCT", "ASS_INCOME_OF_TAX_PAYER", "PIT", "PIT_10", "PIT_20", "TOTAL_PIT_USD", "TAX_IN_KOREA_USD", "DEDUCT_PIT_IN_KOREA"
            , "ACTUAL_PIT", "WORK_MON", "EX_RATE", "EX_RATE_INS", "DAYS_IN_MONTH", "PAY_YN", "PAY_DT", "WORK_PERMIT_YN", "SEQ_ORG", "SAL_FULL_YN", "RESIDENT_YN"
        ],
      },

      dsoIns: {
        type: 'grid',
        selpro: 'HR_SEL_1031060_EX_RATE_INS',
        updpro: 'HR_UPD_1031060_EX_RATE_INS',
        para: null,
        elname:[
          "_rowstatus", "PK", "FROM_MONTH", "TO_MONTH", "EXCHANGE_RATE"
        ],
      },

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
          this.button1 = ["add", "search","save"];
        }
      },
      dialogIsShow: function(value){
        if(!value){
          this.onGetMonthInfo();
        }
      },
    },


    created() {
      let reportjs = require("./js/1031060_ghs.js");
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
      limitHeight2() { return 300 },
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
            { title: "pk"                                              , field: "PK"                       , type:"", editable:false , hidden: true},
            { title: "thr_emp_pk"                                      , field: "THR_EMP_PK"               , type:"", editable:false , hidden: true},
            { title: "org_nm"                                          , field: "ORG_NM"                   , type:"", editable:false, fixed: true },
            { title: "emp_id"                                          , field: "EMP_ID"                   , type:"", editable:false, fixed: true },
            { title: "full_name"                                       , field: "FULL_NAME"                , type:"", editable:false },
            { title: "full_kname"                                      , field: "FULL_KNAME"               , type:"", editable:true },
            { title: "pos_type"                                        , field: "POS_TYPE"                 , type:"", editable:false },
            { title: "tax_10_yn"                                       , field: "TAX_10_YN"                , type:"boolean", editable:true },
            { title: "tax_20_yn"                                       , field: "TAX_20_YN"                , type:"boolean", editable:true },
            { title: "basic_sal"                                       , field: "BASIC_SAL"                , type:"", editable:true, format:"###,###,###.##" },
            { title: "allow_amt1_full"                                 , field: "ALLOW_AMT1_FULL"          , type:"", editable:true, format:"###,###,###.##" },
            { title: "allow_amt2_full"                                 , field: "ALLOW_AMT2_FULL"          , type:"", editable:true, format:"###,###,###.##" },
            { title: "allow_amt3_full"                                 , field: "ALLOW_AMT3_FULL"          , type:"", editable:true, format:"###,###,###.##" },
            //{ title: "allow_amt4_full"                                 , field: "ALLOW_AMT4_FULL"          , type:"", editable:true, format:"###,###,###.##" },
            { title: "working_day"                                     , field: "WORKING_DAY"              , type:"", editable:true, format:"###,###,###.##" },
            { title: "total_net_sal_vnd"                               , field: "TOTAL_NET_SAL_VND"        , type:"", editable:false, format:"###,###,###.##", hidden: true },
            { title: "ot_amt_usd"                                      , field: "OT_AMT_USD"               , type:"", editable:true, format:"###,###,###.##" , hidden: true},
            { title: "ot_money_kind"                                   , field: "OT_MONEY_KIND"            , type:"", editable:true , hidden: true},
            { title: "reimburse"                                       , field: "RETURN_AMT"               , type:"", editable:true, format:"###,###,###.##" },
            { title: "bonus_usd"                                       , field: "BONUS_USD"                , type:"", editable:true, format:"###,###,###.##" },
            { title: "bonus_13_th"                                     , field: "BONUS_2_USD"              , type:"", editable:true, format:"###,###,###.##" },
            { title: "other_income_usd"                                , field: "OTHER_INCOME_USD"         , type:"", editable:true, format:"###,###,###.##" , hidden: true},
            { title: "other_income_money_kind"                         , field: "OTHER_INCOME_MONEY_KIND"  , type:"", editable:true, format:"###,###,###.##" , hidden: true},
            { title: "social_ins"                                      , field: "SOCIAL_INS"               , type:"", editable:false, format:"###,###,###.##" },
            { title: "health_ins"                                      , field: "HEALTH_INS"               , type:"", editable:false, format:"###,###,###.##" },
            { title: "deduct_mobile"                                   , field: "DEDUCT_USD"               , type:"", editable:true, format:"###,###,###.##" },
            { title: "deduct_visa_fee"                                 , field: "DEDUCT_VISA_FEE"          , type:"", editable:true, format:"###,###,###.##" },
            { title: "deduct_health_fee"                               , field: "DEDUCT_HEALTH_FEE"        , type:"", editable:true, format:"###,###,###.##" },
            { title: "deduct_advanced"                                 , field: "DEDUCT_2_USD"             , type:"", editable:true, format:"###,###,###.##" },
            { title: "deduct_money_kind"                               , field: "DEDUCT_MONEY_KIND"        , type:"", editable:false , hidden: true},
            { title: "total_other_amt"                                 , field: "TOTAL_OTHER_AMT"          , type:"", editable:false, format:"###,###,###.##" },
            { title: "allow_amt1"                                      , field: "ALLOW_AMT1"               , type:"", editable:true, format:"###,###,###.##" },
            { title: "allow_amt1"                                      , field: "ALLOW_AMT2"               , type:"", editable:true, format:"###,###,###.##" },
            { title: "allow_amt3"                                      , field: "ALLOW_AMT3"               , type:"", editable:true, format:"###,###,###.##" },
            //{ title: "allow_amt4"                                      , field: "ALLOW_AMT4"               , type:"", editable:true, format:"###,###,###.##" },
            { title: "by_hand_yn"                                      , field: "BY_HAND_YN"               , type:"boolean", editable:true },
            { title: "total_net_amt1"                                  , field: "TOTAL_NET_AMT1"           , type:"", editable:false, format:"###,###,###.##" },
            { title: "add_for_tax_vnd"                                 , field: "ADD_FOR_TAX_VND"          , type:"", editable:false, format:"###,###,###.##" , hidden: true},
            { title: "deduct_for_tax_vnd"                              , field: "DEDUCT_FOR_TAX_VND"       , type:"", editable:false, format:"###,###,###.##" , hidden: true},
            { title: "total_assessable_net_before_deduct_housing"      , field: "TOTAL_NET_AMT2"           , type:"", editable:false, format:"###,###,###.##" },     
            { title: "deduct_pit"                                      , field: "DEDUCT_PIT"               , type:"", editable:false, format:"###,###,###.##" },
            { title: "total_net_before_housing"                        , field: "TOTAL_NET_AMT3"           , type:"", editable:false, format:"###,###,###.##" },
            { title: "total_gross_before_housing"                      , field: "TOTAL_GROSS_AMT1"         , type:"", editable:false, format:"###,###,###.##" },
            { title: "housing_fee1"                                    , field: "HOUSING_FEE1"             , type:"", editable:false, format:"###,###,###.##" },
            { title: "assessable_housing"                              , field: "HOUSING_FEE2"             , type:"", editable:false, format:"###,###,###.##" },
            { title: "net_before_deduction"                            , field: "TOTAL_NET_AMT4"           , type:"", editable:false, format:"###,###,###.##" },
            { title: "gross_after_deduct"                              , field: "TOTAL_GROSS_AMT2"         , type:"", editable:false, format:"###,###,###.##" },
            { title: "assessable_income_vnd"                           , field: "TOTAL_GROSS_AMT3"         , type:"", editable:false, format:"###,###,###.##" },
            { title: "korean_income_usd"                               , field: "KOREAN_INCOME_USD"        , type:"", editable:false, format:"###,###,###.##" },
            { title: "total_gross_taxable_income"                      , field: "TOTAL_GROSS_AMT4"         , type:"", editable:false, format:"###,###,###.##" },
            { title: "ass_income_tnct"                                 , field: "ASS_INCOME_TNCT"          , type:"", editable:false, format:"###,###,###.##" },
            { title: "ass_income_of_tax_payer"                         , field: "ASS_INCOME_OF_TAX_PAYER"  , type:"", editable:false, format:"###,###,###.##" },
            { title: "pit"                                             , field: "PIT"                      , type:"", editable:false, format:"###,###,###.##" },
            { title: "pit_10"                                          , field: "PIT_10"                   , type:"", editable:false, format:"###,###,###.##" },
            { title: "pit_20"                                          , field: "PIT_20"                   , type:"", editable:false, format:"###,###,###.##" },
            { title: "total_pit_usd"                                   , field: "TOTAL_PIT_USD"            , type:"", editable:false, format:"###,###,###.##" },
            { title: "tax_in_korea_usd"                                , field: "TAX_IN_KOREA_USD"         , type:"", editable:false, format:"###,###,###.##" },
            { title: "deduct_pit_in_korea"                             , field: "DEDUCT_PIT_IN_KOREA"      , type:"", editable:false, format:"###,###,###.##" },
            { title: "actual_pit"                                      , field: "ACTUAL_PIT"               , type:"", editable:false, format:"###,###,###.##" },
            { title: "work_mon"                                        , field: "WORK_MON"                 , type:"month", editable:false },
            { title: "ex_rate"                                         , field: "EX_RATE"                  , type:"", editable:false, format:"###,###,###.##" },
            { title: "ex_rate_ins"                                     , field: "EX_RATE_INS"              , type:"", editable:false, format:"###,###,###.##" },
            { title: "days_in_month"                                   , field: "DAYS_IN_MONTH"            , type:"", editable:false, format:"###,###,###.##" },
            { title: "pay_yn"                                          , field: "PAY_YN"                   , type:"boolean", editable:true },
            { title: "pay_dt"                                          , field: "PAY_DT"                   , type:"date", editable:true },
            { title: "work_permit_yn"                                  , field: "WORK_PERMIT_YN"           , type:"boolean", editable:false },
            { title: "pay_type"                                        , field: "PAY_TYPE"                 , type:"", editable:false },
            { title: "status"                                          , field: "STATUS"                   , type:"", editable:false },
            { title: "issue_place"                                     , field: "ISSUE_PLACE"              , type:"", editable:false },
            { title: "seq_org"                                         , field: "SEQ_ORG"                  , type:"", editable:false },
            { title: "sal_full_yn"                                     , field: "SAL_FULL_YN"              , type:"boolean", editable:true },
            { title: "adj_lunch_amt"                                   , field: "ADJ_LUNCH_AMT"            , type:"", editable:false, format:"###,###,###.##" },
            { title: "adj_child_amt"                                   , field: "ADJ_CHILD_AMT"            , type:"", editable:false, format:"###,###,###.##" },
            //{ title: "adj_child_care_amt"                              , field: "ADJ_CHILD_CARE_AMT"            , type:"", editable:false, format:"###,###,###.##" },
            { title: "adj_social_ins_amt"                              , field: "ADJ_SOCIAL_INS_AMT"       , type:"", editable:false, format:"###,###,###.##" },
            { title: "resident_yn"                                  , field: "RESIDENT_YN"           , type:"boolean", editable:true },
        ];

        this.headerIns = [
          { title: "from_month" , field: "FROM_MONTH" , type:"month", editable:true },
          { title: "to_month" , field: "TO_MONTH" , type:"month", editable:true },
          { title: "exchange_rate" , field: "EXCHANGE_RATE" , type:"", editable:true, format:"###,###,###.##" },
          { title: "pk" , field: "PK" , type:"", editable:false , hidden: true},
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
          this.exchangeRateIns = rtn["EX_RATE_INS"];
          this.exchangeRateIns6Month = rtn["EX_RATE_INS_2"];
          this.wdInMonth = rtn["DAYS_IN_MONTH"];
          this.flagCloseYN = rtn["RESULT"] === "1" ? true : false ;
          this.flagCloseYN2 = !this.flagCloseYN; //ko su dung dc ! trong disabled 
        } 
      },

      openDialogEmp(){
        this.$refs.employeeDialog.dialogIsShow = true
      },

      async onAddNew(data){
        let _data = [];
        let pks ='';

        if (data && !Array.isArray(data)) {
            _data=[data];
        } else {
            _data = [...data];
        }

        pks = _data.map(q => q["PK"]);

        this.dsoCheckAddNew.para = [this.selectedMonth, pks.join(',')];
        const result = await this._dsoCall(this.dsoCheckAddNew, 'process', false)
        if(result && result.length > 0) {
          let exists = result.filter(q => q["REMARK"] == "added");   //.map(q => `${q["EMP_ID"]}`).join(", ");
          let addNews = result.filter(q => q["REMARK"] == "new");

          if(exists && exists.length > 0) {
            exists = exists.map(q => `${q["EMP_ID"]}`).join(", ");
            this.showNotification("warning", exists + " " + this.$t("aldready_added"), "", 4000);
          }

          if(addNews && addNews.length > 0) {
            this.$refs.idGrid.onAdds(addNews, true);
          }
          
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
          this.$refs.idGrid.onSetAll("EX_RATE_INS", this.exchangeRateIns, true);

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
      },

      onSearchIns(){
        this.$refs.idGridIns.onSearch(this.dsoIns);
      },

      onAddIns(){
        this.$refs.idGridIns.onAdd({},true);
      },

      onSaveIns(){
        this.$refs.idGridIns.onSave(this.dsoIns);
      },

      onDeleteIns(){
        this.$refs.idGridIns.onDelete(this.dsoIns);
      },

    }
  }
</script>
