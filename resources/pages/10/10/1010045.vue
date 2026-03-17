<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <hr-basic-filter-biz 
      :buttons='button1' :buttonCustoms='buttonCustom'
      @onsearch="onSearch" @onsave="onSave"  @onprocess="onProcess"
      :disabled="{statusList: true, selectedStatus: 'R'}"
      :isProcess="isProcessing"
      @orgchanged="orgchanged" @bizchanged="bizchanged"
    ></hr-basic-filter-biz>

    <v-row no-gutters class="px-2 py-0" justify="center" align="center">
      <v-col cols="12" lg="3" class="px-1 py-1">
        <BaseSelect outlined  item-value="CODE" item-text="NAME" :label="$t('search_by')" :lstData="searchBy" v-model="selectedSearchBy"></BaseSelect>
      </v-col>
      <v-col cols="12" lg="3" class="px-0 py-0">
        <BaseDatePicker default month v-model="selectedMonth" outlined  :label="$t('resigned_month')"  class="px-1 py-1" v-show="selectedSearchBy == 'MONTH'"></BaseDatePicker>
        <v-row no-gutters v-show="selectedSearchBy !== 'MONTH'">
          <v-col cols="12" md="6"  class="px-1 py-1">
            <BaseDatePicker start v-model="selectedFromDate" outlined  :label="$t('from')"  ></BaseDatePicker>
          </v-col>
          <v-col cols="12" md="6"  class="px-1 py-1">
            <BaseDatePicker end v-model="selectedToDate" outlined  :label="$t('to')" ></BaseDatePicker>
          </v-col>
        </v-row>
      </v-col>

      <v-col cols="12" lg="3" class="px-0 py-0">
        <v-row no-gutters justify="center" align="center">
          <v-col cols="12" md="5" class="px-1 py-1">
            <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('set_data')" :lstData="setColumnList" v-model="selectedSetColumn"></BaseSelect>
          </v-col>
          <!-- SET VALUE TEXT-->
          <v-col cols="12" md="6" class="px-1 py-1" v-if="selectedSetColumn==='DEDUCT_MON'" >
            <BaseInput outlined  :label="$t('set_value')" v-model="setColumnValue" number="2" ></BaseInput>
          </v-col>
          <v-col cols="12" md="1" class="px-1 py-1" >
            <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet" v-bind:disabled.sync="isProcessing" />
          </v-col>
        </v-row>
      </v-col>
      <v-col cols="12" lg="3" class="px-0 py-0">
        <v-row no-gutters justify="center" align="center">
          <v-spacer></v-spacer>
          <v-tooltip top>
            <template v-slot:activator="{ on, attrs }">
                <div v-bind="attrs" v-on="on">
                    <v-switch v-model="showBreakContract" inset hide-details></v-switch>
                </div>
            </template>
            <span>{{$t('break_contract')}}</span>
          </v-tooltip>
        </v-row>
      </v-col>
    </v-row>

    <BaseGridView :headertype="1" ref='idGrid'
      :editable="true" :height="limitHeight"
      :header="header1" 
      @cellDblClick="onShowPopup"
    ></BaseGridView>

    <hr-average-salary ref="popupAverage" :employee="selectedRow"></hr-average-salary>

  </v-container>  
</template> 

<script>
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter_biz.vue';
  import HRAverageSalary from '@/components/part/10/10/1010045_avarage_salary.vue';

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-basic-filter-biz' :HRBasicFilter ,
      'hr-average-salary': HRAverageSalary
    },

    data: () => ({

      button1:[ 'search','save'],
      header1:[],
      selectedCompany: null,
      selectedBizPLace:[],
      selectedSearchBy:'MONTH',

      resignTypeList:[],//HR0004
      resignTypeGrid:[],//HR0004
      equipList:[], //HR0118

      selectedMonth: null,
      selectedFromDate: null,
      selectedToDate: null,

      selectedSetColumn:'DEDUCT_MON',
      setColumnValue:'',
      selectedRow:{},
      
      showBreakContract:false,
      breakContractColumns:[],
      salary_security:'N',
      salaryColumns:[],

      dso: {
        type: 'grid',
        selpro: 'hr_sel_1010045_resigned_biz',
        updpro: 'hr_upd_1010045_resigned_biz',
        elname:[
          "_rowstatus", 'PK', "THR_EMP_PK", "LEFT_DT", "RESIGN_TYPE", "RESIGN_NOTE", "ANNUAL_STOP", "ANNUAL_STOP_AMT", "SEVERANCE_FLAG", "SEVERANCE_MONTH", "NOT_UNEMP_MON",
          "SEVERANCE_AMT", "SENIORITY_AMT", "RETURN_HEALTH_CARD", "NOT_ON_TIME", "DEDUCT_MON", "RETURN_CARD",
          "RETURN_EQUIP1", "EQUIP1_AMT", "RETURN_EQUIP2", "EQUIP2_AMT", "RETURN_EQUIP3", "EQUIP3_AMT", "RETURN_EQUIP4", "EQUIP4_AMT", 
          "RETURN_EQUIP5", "EQUIP5_AMT", "RETURN_EQUIP6", "EQUIP6_AMT", "RETURN_EQUIP7", "EQUIP7_AMT", "RETURN_EQUIP8", "EQUIP8_AMT", 
          "INPUT_BY_HAND", "DEDUCT_DAYS_RULE", "BREAK_CONTRACT_YN", "NOTICE_DT", "DEDUCT_DAYS", "DEDUCT_AMT", "DEDUCT_BREAK_CONTRACT_YN"
        ],
      },

      dsoCalculate: {
        type:'process',
        selpro:null,
        updpro:'hr_pro_1010045_calculate_biz',
      }
    }),

    watch:{
      showBreakContract(value){
        this.$refs.idGrid.setColumnsHidden(this.breakContractColumns, !value);
      }
    },

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 300 },
      ynList(){
        return [  
           { CODE: 'Y', NAME: this.$t('yes') },
           { CODE: 'N', NAME: this.$t('no') },
           { CODE: 'ALL', NAME: this.$t('select_all') },
        ]
      },
      ynGrid(){
        return [  
           { CODE: 'Y', NAME: this.$t('yes') },
           { CODE: 'N', NAME: this.$t('no') },
           { CODE: 'C', NAME: this.$t('not_yet') },
        ]
      },
      searchBy(){
        return [
          { CODE: 'MONTH', NAME: this.$t('month') },
          { CODE: 'PERIOD', NAME: this.$t('period') },
        ];
      },
      setColumnList(){
        return [  
            { CODE: 'DEDUCT_MON', NAME: this.$t('deduct_mon') },
         ]
      },
      buttonCustom(){
        return [
          { name: "Calculate", action: 'CALCULATE' }
        ]
      },
    },

    async created() {
      this.salary_security = await this._getSalarySecurity(this.user.PK);
    },

    methods: {
      async orgchanged(org_pk, org) {
        if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
            this.selectedCompany = org["TCO_COMPANY_PK"];
            await this.getDynamicData();
            await this.createHeader();
            this.$refs.idGrid.Clear();
        }
      },

      async bizchanged(biz) {
        this.selectedBizPLace = [...biz];
        try {
          await this.getDynamicData();
          await this.createHeader();
          this.$refs.idGrid.Clear();
        } catch {}
      },

      async getDynamicData(){
        let parentCodes = [  "HR0004", "HR0118"  ] ;
        let listCommonCode = await this._getHRCode2(parentCodes, this.selectedCompany, false, this.selectedBizPLace ? this.selectedBizPLace.join(',') : '');

        this.resignTypeList = listCommonCode[0];
        this.equipList = listCommonCode[1];
        this.resignTypeGrid = JSON.parse(JSON.stringify(this.resignTypeList));
        this.resignTypeList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
      },

      
      async prepareCommonData(){ },

      async createHeader(){

        if(this.salary_security === "N"){
          this.salaryColumns = [ "ANNUAL_STOP_AMT", "SEVERANCE_AMT", "SENIORITY_AMT", "DEDUCT_AMT", "AVERAGE_SAL" ];
        }

        this.header1 = [
          { title: ("org"),  field: "ORG_NM",  type: "", width: 200,},
          { title: ("emp_id"),  field: "EMP_ID",  type: ""},
          { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250},
          { title: ("join_dt"),  field: "JOIN_DT",  type: "date"},
          { title: ("left_dt"),  field: "LEFT_DT",  type: "date"},
          { title: ("resign_type"),  field: "RESIGN_TYPE",  type: "list", editable: true, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.resignTypeGrid}},
          { title: ("resign_note"),  field: "RESIGN_NOTE",  type: "", editable: true},
          { title: ("ale_last_year"),  field: "ALE_LAST_YEAR",  type: ""},
          { title: ("annual_stop"),  field: "ANNUAL_STOP",  type: "", editable: true},
          { title: ("annual_stop_amt"),  field: "ANNUAL_STOP_AMT",  type: "", editable: true, format:"###,###,###.##"},
          { title: ("severance_flag"),  field: "SEVERANCE_FLAG",  type: "boolean", editable: true},
          
          { title: ("severance_month"),  field: "SEVERANCE_MONTH",  type: "", editable: true},
          { title: ("maternity_time"),  field: "MATERNITY_TIME",  type: "", editable: false},
          { title: ("not_unemp_mon"),  field: "NOT_UNEMP_MON",  type: "", editable: true},

          { title: ("severance_mon_total"),  field: "SEVERANCE_MON_TOTAL",  type: "", editable: false},
          { title: ("severance_amt"),  field: "SEVERANCE_AMT",  type: "", editable: true, format:"###,###,###.##"},
          { title: ("seniority_amt"),  field: "SENIORITY_AMT",  type: "", editable: true, format:"###,###,###.##"},
          { title: ("average_sal"),  field: "AVERAGE_SAL",  type: "", editable: false, format:"###,###,###.##"},
          { title: ("health_yn"),  field: "HEALTH_YN",  type: "list", editable: false, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.ynGrid}},
          { title: ("return_health_card"),  field: "RETURN_HEALTH_CARD",  type: "list", editable: true, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.ynGrid}},
          { title: ("not_on_time"),  field: "NOT_ON_TIME",  type: "list", editable: false, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.ynGrid}},
          { title: ("deduct_mon"),  field: "DEDUCT_MON",  type: "", editable: true},
        ];

        this.equipList.forEach( (x, idx) => {
          this.header1.push( { title: x.NAME  ,  field: "RETURN_EQUIP"+(idx+1) ,  type: "boolean", editable: true} ); //check
          this.header1.push( { title: ("amount")  ,  field: "EQUIP"+(idx+1)+"_AMT",  type: "", editable: true, format:"###,###,###.##"} ); // amount
          if(this.salary_security === "N"){
            this.salaryColumns.push("EQUIP"+(idx+1)+"_AMT");
          }
        });

        this.header1.push({ title: ("input_by_hand"),  field: "INPUT_BY_HAND",  type: "boolean", editable: true});


         //break contract:
        this.header1.push({ title: ("contract_type"),  field: "CONTRACT_TYPE",  type: "", editable: false});
        this.header1.push({ title: ("deduct_days_rule"),  field: "DEDUCT_DAYS_RULE",  type: "", editable: false});
        this.header1.push({ title: ("break_contract_yn"),  field: "BREAK_CONTRACT_YN",  type: "boolean", editable: true});
        this.header1.push({ title: ("notice_dt"),  field: "NOTICE_DT",  type: "date", editable: true});
        this.header1.push({ title: ("deduct_days"),  field: "DEDUCT_DAYS",  type: "", editable: true});
        this.header1.push({ title: ("deduct_amt"),  field: "DEDUCT_AMT",  type: "", editable: true, format:"###,###,###.##"});
        this.header1.push({ title: ("deduct_break_contract_yn"),  field: "DEDUCT_BREAK_CONTRACT_YN",  type: "boolean", editable: true});

        this.breakContractColumns = ["CONTRACT_TYPE", "DEDUCT_DAYS_RULE", "BREAK_CONTRACT_YN", "NOTICE_DT", "DEDUCT_DAYS", "DEDUCT_BREAK_CONTRACT_YN"];

        if(this.salary_security === "Y"){
          this.breakContractColumns.push("DEDUCT_AMT");
        } else {
          await this.$refs.idGrid.setColumnsHidden(this.salaryColumns, true);
        }

        await this.$refs.idGrid.setColumnsHidden(this.breakContractColumns, !this.showBreakContract);
      },

      getParameters(p_search){
        let pa = [...p_search];
        pa.push( this.selectedSearchBy );
        pa.push( this.selectedMonth );
        pa.push( this.selectedFromDate );
        pa.push( this.selectedToDate );

        return pa;
      },

      async onSearch(p_search) {
        this.dso.para =  this.getParameters( p_search);
        this.$refs.idGrid.onSearch(this.dso);
      },


      onSet(){
        let setValue = this.setColumnValue ;
        this.$refs.idGrid.onSet(this.selectedSetColumn, setValue);
      },

      async onSave(p_search) {
        this.dso.para =  this.getParameters( p_search);
        this.$refs.idGrid.onSave(this.dso);
      },

      async onProcess(action, p_search, p_params){
        this.dsoCalculate.para = this.getParameters(p_search);

        const result = await this._dsoCall(this.dsoCalculate,'update',true);
        if(result) {
           this.onSearch(p_search);
        }
      },
     

      onShowPopup(e) {
        this.selectedRow = e.data;
        if(e.column.datafield == 'AVERAGE_SAL') {
          this.$refs.popupAverage.dialogIsShow = true;
        }
      }
     

    } 


  }
</script>
