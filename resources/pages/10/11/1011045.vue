<template>
  <v-container fluid class="px-0 pt-0">
      <v-row no-gutters>
      <v-col cols='12'>
        <v-card outlined tile v-resize="onResize" >
           <v-row align="center" class="px-2">
             <hr-basic-filter 
                :records="rowNum" :buttons='button1' :buttonCustoms='buttonCustom'
                @onsearch="onSearch" @onsave="onSave"  @onprocess="onProcess"
                :disabled="{statusList: true, selectedStatus: 'R'}"
                @orgchanged="orgchanged"
                :menu_cd="'1011040'" @onReport2="onReport1" 
              ></hr-basic-filter>
           </v-row>

            <v-row class="px-4 py-1" justify="center" align="center">
              <v-col cols="12" lg="3" class="py-1 px-1">
                  <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('search_by')" :lstData="searchBy" v-model="selectedSearchBy" > </BaseSelect>
              </v-col>

              <v-col cols="12" lg="3" class="px-0 py-1">
                <v-row  no-gutters v-show="selectedSearchBy === 'MONTH'">
                  <v-col cols='12' class="px-1" >
                    <BaseDatePicker default month v-model="selectedMonth" outlined  :label="$t('month')"  class="px-0"></BaseDatePicker>
                  </v-col>
                </v-row>
                <v-row  no-gutters v-show="selectedSearchBy !== 'MONTH'">
                  <v-col cols='12' lg='6' class="px-1">
                    <BaseDatePicker start v-model="selectedFromDate" outlined  :label="$t('from')"  class="px-0"></BaseDatePicker>
                  </v-col>
                  <v-col cols='12' lg='6' class="px-1">
                    <BaseDatePicker end v-model="selectedToDate" outlined  :label="$t('to')"  class="px-0"></BaseDatePicker>
                  </v-col>
                </v-row>
              </v-col>

              <v-col cols="12" lg="3" class="px-0 py-1">
                <v-row no-gutters justify="center" align="center" >
                  <v-col cols="12" lg="6" class="px-1 ">
                    <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('set_data')" :lstData="setColumnList" v-model="selectedSetColumn" > </BaseSelect>
                  </v-col>

                  <v-col cols="12" lg="6" class="pl-1" v-if="selectedSetColumn==='DEDUCT_MON'" >
                    <BaseInput :outlined="true"   :label="$t('set_value')" v-model="setColumnValue" ></BaseInput>
                  </v-col>
                </v-row>
              </v-col>
              <v-col cols="12" lg="3" class="px-0 py-1">
                <v-row no-gutters>
                  <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')"      @onclick="onSet" v-bind:disabled.sync="isProcessing" />
                  <v-spacer></v-spacer>
                  <v-tooltip top>
                    <template v-slot:activator="{ on, attrs }">
                      <div  v-bind="attrs" v-on="on">
                        <v-switch v-model="showBreakContract" inset hide-details ></v-switch> 
                      </div>
                      
                    </template>
                    <span>{{$t('break_contract')}}</span>
                  </v-tooltip>
                </v-row>
              </v-col>
            </v-row>

           <BaseGridView :headertype="1" ref='idGrid'
                :editable="true" :multiselect="true"
                :height="limitHeight"
                :header="header1" @rownum="setRowNum" 
                @cellDblClick="onShowPopup"
              ></BaseGridView>
         </v-card>
      </v-col>
    </v-row>

    <hr-average-salary ref="popupAverage" :employee="selectedRow"></hr-average-salary>

  </v-container>  
</template> 






<script>
  import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import HRAverageSalary from '@/components/part/10/10/1010045_avarage_salary.vue';
  import DatePicker from '@/components/control/DatePicker';

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      'hr-basic-filter' :HRBasicFilter ,
      'date-picker': DatePicker,
      'hr-average-salary': HRAverageSalary
    },

    data: () => ({
      commonCodeDialog:false,
      header1:[],
      rowNum:0,
      selectedCompany:null,
      selectedSearchBy:'MONTH',
      resignTypeList:[],//HR0004
      resignTypeGrid:[],//HR0004
      equipList:[], //HR0118
      selectedMonth: null,
      menu: false,
      selectedFromDate:'',
      selectedToDate:'',
      selectedSetColumn:'DEDUCT_MON',
      setColumnValue:'',
      selectedRow:{},
      workingDataRow:'',
      parentCode:'',

      button1:[ 'search','save'],

      showBreakContract:false,
      breakContractColumns:[],
      salary_security:'N',
      salaryColumns:[],

      dso : {
          type: 'grid',
          selpro: 'hr_sel_1011045_resigned',
          updpro: 'hr_upd_1011045_resigned',
          elname:[
            "_rowstatus", 'PK', "THR_EMP_PK", "LEFT_DT", "RESIGN_TYPE", "RESIGN_NOTE", "ANNUAL_STOP", "ANNUAL_STOP_AMT", "SEVERANCE_FLAG", "SEVERANCE_MONTH", "NOT_UNEMP_MON",
            "SEVERANCE_AMT", "SENIORITY_AMT", "RETURN_HEALTH_CARD", "NOT_ON_TIME", "DEDUCT_MON", "RETURN_CARD",
            "RETURN_EQUIP1", "EQUIP1_AMT", "RETURN_EQUIP2", "EQUIP2_AMT", "RETURN_EQUIP3", "EQUIP3_AMT", "RETURN_EQUIP4", "EQUIP4_AMT", 
            "RETURN_EQUIP5", "EQUIP5_AMT", "RETURN_EQUIP6", "EQUIP6_AMT", "RETURN_EQUIP7", "EQUIP7_AMT", "RETURN_EQUIP8", "EQUIP8_AMT", 
            "INPUT_BY_HAND", "DEDUCT_DAYS_RULE", "BREAK_CONTRACT_YN", "NOTICE_DT", "DEDUCT_DAYS", "DEDUCT_AMT", "DEDUCT_BREAK_CONTRACT_YN",'BREAK_CONTRACT_DEDUCT_SAL_YN',
            "COM_HEALTH_COVER"
          ],
          requirecol:[ ]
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
          { name: "calculate", action: 'CALCULATE' }
        ]
      },
    },

    created() {
      this.prepareCommonData();
      this.reportjs = require("./js/1011040.js");
      if(!!this.reportjs) {
        Object.assign(this, this.reportjs.default);
      }
    },


   
    methods: {
      
      async prepareCommonData(){
        this.salary_security = await this._getSalarySecurity(this.user.PK);
      },

      async orgchanged(org_pk, org){
        if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
          this.selectedCompany = org["TCO_COMPANY_PK"];
          let parentCodes = [
              "HR0004", "HR0118"
          ] ;
          let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany  );
          this.resignTypeList = listCommonCode[0];
          this.equipList = listCommonCode[1];
          this.resignTypeGrid = JSON.parse(JSON.stringify(this.resignTypeList));
          this.resignTypeList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });


          if(this.salary_security === "N"){
            this.salaryColumns = [  
              "ANNUAL_STOP_AMT",
              "SEVERANCE_AMT",
              "SENIORITY_AMT",
              "DEDUCT_AMT",
              "AVERAGE_SAL"
            ]
          }

          this.header1 = [
                  { title: ("org"),  field: "ORG_NM",  type: "", width: 200, fixed: true},
                  { title: ("emp_id"),  field: "EMP_ID",  type: "", fixed: true},
                  { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250},
                  { title: ("join_dt"),  field: "JOIN_DT",  type: "date"},
                  { title: ("left_dt"),  field: "LEFT_DT",  type: "date"},
                  { title: ("resign_type"),  field: "RESIGN_TYPE",  type: "list", editable: true, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.resignTypeGrid}},
                  { title: ("resign_note"),  field: "RESIGN_NOTE",  type: "", editable: true},
                  { title: ("ale_last_year"),  field: "ALE_LAST_YEAR",  type: "number"},
                  { title: ("annual_stop"),  field: "ANNUAL_STOP",  type: "number", editable: true, format:"###,###,###.##"},
                  { title: ("annual_stop_amt"),  field: "ANNUAL_STOP_AMT",  type: "", editable: true, format:"###,###,###.##"},
                  { title: ("severance_flag"),  field: "SEVERANCE_FLAG",  type: "boolean", editable: true},
                  
                  { title: ("severance_month"),  field: "SEVERANCE_MONTH",  type: "number", editable: true, round: 2},
                  { title: ("maternity_time"),  field: "MATERNITY_TIME",  type: "number", editable: false, round: 2},
                  { title: ("not_unemp_mon"),  field: "NOT_UNEMP_MON",  type: "number", editable: true, round: 2},

                  { title: ("severance_mon_total"),  field: "SEVERANCE_MON_TOTAL",  type: "", editable: false, round: 2},
                  { title: ("severance_amt"),  field: "SEVERANCE_AMT",  type: "", editable: true, format:"###,###,###.##"},
                  { title: ("seniority_amt"),  field: "SENIORITY_AMT",  type: "", editable: true, format:"###,###,###.##"},
                  { title: ("average_sal"),  field: "AVERAGE_SAL",  type: "", editable: false, format:"###,###,###.##"},
                  { title: ("health_yn"),  field: "HEALTH_YN",  type: "list", editable: false, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.ynGrid}},
                  //{ title: ("return_health_card"),  field: "RETURN_HEALTH_CARD",  type: "list", editable: true, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.ynGrid}},
                  //{ title: ("not_on_time"),  field: "NOT_ON_TIME",  type: "list", editable: false, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.ynGrid}},
                  { title: ("deduct_mon"),  field: "DEDUCT_MON",  type: "", editable: true},
                ];

          this.equipList.forEach( (x, idx) => {
            this.header1.push( { title: x.NAME  ,  field: "RETURN_EQUIP"+(idx+1) ,  type: "boolean", editable: true, isAdditionColumn: true} ); //check
            this.header1.push( { title: ("amount")  ,  field: "EQUIP"+(idx+1)+"_AMT",  type: "number", editable: true, format:"###,###,###.##"} ); // amount
            if(this.salary_security === "N"){
              this.salaryColumns.push("EQUIP"+(idx+1)+"_AMT");
            }
          });

          this.header1.push({ title: ("input_by_hand"),  field: "INPUT_BY_HAND",  type: "boolean", editable: true});
          this.header1.push({ title: ("com_health_cover"),  field: "COM_HEALTH_COVER",  type: "boolean", editable: true});


          //break contract:
          this.header1.push({ title: ("contract_type"),  field: "CONTRACT_TYPE",  type: "", editable: false, visible:false} );
          this.header1.push({ title: ("deduct_days_rule"),  field: "DEDUCT_DAYS_RULE",  type: "", editable: false, visible:false});
          this.header1.push({ title: ("break_contract_yn"),  field: "BREAK_CONTRACT_YN",  type: "boolean", editable: true, visible:false});
          this.header1.push({ title: ("notice_dt"),  field: "NOTICE_DT",  type: "date", editable: true, visible:false});
          this.header1.push({ title: ("deduct_days"),  field: "DEDUCT_DAYS",  type: "", editable: true, visible:false});
          this.header1.push({ title: ("deduct_amt"),  field: "DEDUCT_AMT",  type: "", editable: true, format:"###,###,###.##", visible:false});
          this.header1.push({ title: ("break_contract_by_hand"),  field: "DEDUCT_BREAK_CONTRACT_YN",  type: "boolean", editable: true, visible:false});
          this.header1.push({ title: ("break_contract_deduct_sal_yn"),  field: "BREAK_CONTRACT_DEDUCT_SAL_YN",  type: "boolean", editable: true, visible:false});



          this.breakContractColumns = ["CONTRACT_TYPE", "DEDUCT_DAYS_RULE", "BREAK_CONTRACT_YN", "NOTICE_DT", "DEDUCT_DAYS", "DEDUCT_BREAK_CONTRACT_YN" ,"BREAK_CONTRACT_DEDUCT_SAL_YN"];

          if(this.salary_security === "Y"){
            this.breakContractColumns.push("DEDUCT_AMT");
          } else {
            await this.$refs.idGrid.setColumnsHidden(this.salaryColumns, true);
          }


          await this.$refs.idGrid.setColumnsHidden(this.breakContractColumns, !this.showBreakContract);

        }
      },

      async onSearch(p_search) {

        let pa = p_search;
        pa.push( this.selectedSearchBy );
        pa.push( this.selectedMonth );
        pa.push( this.selectedFromDate );
        pa.push( this.selectedToDate );


        this.dso.para = pa;

        this.$refs.idGrid.onSearch(this.dso, true);
      },

    

      callbackGridDialog(data){
        // this.$refs.idGrid.changeValue(data === null || data === undefined ? '' : data.CODE, this.workingDataRow.column.dataField, this.workingDataRow.data.PK, true);
      },

      onSet(){
        let setValue = this.setColumnValue ;
        this.$refs.idGrid.onSet(this.selectedSetColumn, setValue);
      },

      async onSave(p_search) {
        let pa = p_search;
        pa.push( this.selectedSearchBy );
        pa.push( this.selectedMonth );
        pa.push( this.selectedFromDate );
        pa.push( this.selectedToDate );

        this.dso.para = pa;

        this.$refs.idGrid.onSave(this.dso);
      },

      async onProcess(action, p_search, p_params){
        let pa = JSON.parse(JSON.stringify(p_search));
        pa.push( this.selectedSearchBy );
        pa.push( this.selectedMonth );
        pa.push( this.selectedFromDate );
        pa.push( this.selectedToDate );

        const   dso={
          type:'process',
          selpro:null,
          updpro:'hr_pro_1010045_calculate',
          para: pa      
        }

        const result = await this._dsoCall(dso,'update',true);
        if(result) {
           this.onSearch(p_search);
        }
      },
      async onReport1(reportInfo, p_search) {
        await this.print(this, reportInfo, p_search);
  
      },
      setRowNum(value){
        this.rowNum = value;
      },

      onShowPopup(data) {
        this.selectedRow = data.data;

        if(data.column.datafield === 'AVERAGE_SAL') {
          this.$refs.popupAverage.dialogIsShow = true;
        }
      }
     

    } 


  }
</script>
