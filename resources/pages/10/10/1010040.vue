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
              ></hr-basic-filter>
           </v-row>

           <v-row align="center" class="px-2">
             <v-col cols='12' lg='3' class='pr-1'>
                <v-select dense cache-items hide-details outlined 
                        item-value="CODE" item-text="NAME" :label="$t('search_by')" 
                        :items="searchBy" v-model="selectedSearchBy"
                        >
                </v-select>
             </v-col>
             <v-col cols='12' lg='3' class='pl-1 pr-1'>
                <v-row  no-gutters v-show="selectedSearchBy === 'MONTH'">
                  <v-col cols='12' >
                    <date-picker :outlined="true" :type="'month'" @returnValue="selectedMonth = $event" ></date-picker>
                  </v-col>
                </v-row>
                <v-row  no-gutters v-show="selectedSearchBy !== 'MONTH'">
                  <v-col cols='12' lg='6' class="pr-1">
                    <date-picker :outlined="true"  :label="$t('from')" @returnValue="selectedFromDate = $event" :defaultType="'startOfMonth'"></date-picker>
                  </v-col>
                  <v-col cols='12' lg='6' class="pl-1">
                    <date-picker :outlined="true" :label="$t('to')" @returnValue="selectedToDate = $event" :defaultType="'endOfMonth'"></date-picker>
                  </v-col>
                </v-row>
             </v-col>
             <v-col cols="12" lg="3" class="text-right">
                <v-row no-gutters justify="center" align="center">
                   <v-col cols="12" lg="5" class="pr-1">
                     <v-select dense cache-items hide-details outlined item-value="CODE" item-text="NAME" :label="$t('set_data')" :items="setColumnList" v-model="selectedSetColumn"></v-select>
                   </v-col>
                   <!-- SET VALUE TEXT-->
                   <v-col cols="12" lg="6" class="pl-1" v-if="selectedSetColumn==='DEDUCT_MON'" >
                     <v-text-field clearable dense hide-details outlined  :label="$t('set_value')" v-model="setColumnValue" ></v-text-field>
                   </v-col>

                   <v-col cols="12" lg="1" class="pl-1" >
                      <v-tooltip top>
                        <template v-slot:activator="{ on, attrs }">
                          <v-btn icon tile color="success" large v-bind="attrs"  v-on="on" @click='onSet'>
                            <v-icon large>mdi-arrow-down-box</v-icon>
                          </v-btn>
                        </template>
                        <span>Set</span>
                      </v-tooltip>
                      
                   </v-col>
                 </v-row>
              </v-col>
             <v-col cols="12" lg="3" class="text-right">
                <v-row no-gutters>
                  <v-col cols='12' lg='10'></v-col>
                  <v-col cols='12' lg='2'>
                    <v-tooltip top>
                      <template v-slot:activator="{ on, attrs }">
                        <div  v-bind="attrs" v-on="on">
                          <v-switch v-model="showBreakContract" inset hide-details ></v-switch> 
                        </div>
                        
                      </template>
                      <span>{{$t('break_contract')}}</span>
                    </v-tooltip>
                    
                  </v-col>
                </v-row>
                  
              </v-col>
           </v-row>

           <v-row align="center"  no-gutters>
             <v-col cols="12">
                <v-card outlined tile >
                  <hr-grid ref='idGrid'
                    :editable="true" :multiselect='true'
                    :gridfilter='true' :height="limitHeight"
                    :header="header1" @rownum="setRowNum" 
                    @onCellDblClick="onShowPopup"
                  ></hr-grid>
                </v-card>
             </v-col>
           </v-row>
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
      selectedCompany:'',
      selectedSearchBy:'MONTH',

      resignTypeList:[],//HR0004
      resignTypeGrid:[],//HR0004

      equipList:[], //HR0118

      selectedMonth: new Date().toISOString().substr(0, 7),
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

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      
      this.createHeader();
    },


   
    methods: {
      
      async prepareCommonData(){

         let parentCodes = [
            "HR0004", "HR0118"
        ] ;

        let listCommonCode = await this._getCommonCode2( parentCodes,  this.user.TCO_COMPANY_PK  );

        this.resignTypeList = listCommonCode[0];
        this.equipList = listCommonCode[1];

        this.resignTypeGrid = JSON.parse(JSON.stringify(this.resignTypeList));
        this.resignTypeList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });

        this.salary_security = await this._getSalarySecurity(this.user.PK);

      },

      async createHeader(){

        await this.prepareCommonData();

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
                { title: this.$t("org"),  field: "ORG_NM",  type: "", width: 200,},
                { title: this.$t("emp_id"),  field: "EMP_ID",  type: ""},
                { title: this.$t("full_name"),  field: "FULL_NAME",  type: "", width: 250},
                { title: this.$t("join_dt"),  field: "JOIN_DT",  type: "date"},
                { title: this.$t("left_dt"),  field: "LEFT_DT",  type: "date"},
                { title: this.$t("resign_type"),  field: "RESIGN_TYPE",  type: "list", editable: true, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.resignTypeGrid}},
                { title: this.$t("resign_note"),  field: "RESIGN_NOTE",  type: "", editable: true},
                { title: this.$t("ale_last_year"),  field: "ALE_LAST_YEAR",  type: ""},
                { title: this.$t("annual_stop"),  field: "ANNUAL_STOP",  type: "", editable: true},
                { title: this.$t("annual_stop_amt"),  field: "ANNUAL_STOP_AMT",  type: "", editable: true, format:"###,###,###.##"},
                { title: this.$t("severance_flag"),  field: "SEVERANCE_FLAG",  type: "boolean", editable: true},
                
                { title: this.$t("severance_month"),  field: "SEVERANCE_MONTH",  type: "", editable: true},
                { title: this.$t("maternity_time"),  field: "MATERNITY_TIME",  type: "", editable: false},
                { title: this.$t("not_unemp_mon"),  field: "NOT_UNEMP_MON",  type: "", editable: true},

                { title: this.$t("severance_mon_total"),  field: "SEVERANCE_MON_TOTAL",  type: "", editable: false},
                { title: this.$t("severance_amt"),  field: "SEVERANCE_AMT",  type: "", editable: true, format:"###,###,###.##"},
                { title: this.$t("seniority_amt"),  field: "SENIORITY_AMT",  type: "", editable: true, format:"###,###,###.##"},
                { title: this.$t("average_sal"),  field: "AVERAGE_SAL",  type: "", editable: false, format:"###,###,###.##"},
                { title: this.$t("health_yn"),  field: "HEALTH_YN",  type: "list", editable: false, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.ynGrid}},
                //{ title: this.$t("return_health_card"),  field: "RETURN_HEALTH_CARD",  type: "list", editable: true, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.ynGrid}},
                //{ title: this.$t("not_on_time"),  field: "NOT_ON_TIME",  type: "list", editable: false, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.ynGrid}},
                { title: this.$t("deduct_mon"),  field: "DEDUCT_MON",  type: "", editable: true},
              ];

        this.equipList.forEach( (x, idx) => {
          this.header1.push( { title: x.NAME  ,  field: "RETURN_EQUIP"+(idx+1) ,  type: "boolean", editable: true} ); //check
          this.header1.push( { title: this.$t("amount")  ,  field: "EQUIP"+(idx+1)+"_AMT",  type: "", editable: true, format:"###,###,###.##"} ); // amount
          if(this.salary_security === "N"){
            this.salaryColumns.push("EQUIP"+(idx+1)+"_AMT");
          }
        });

        this.header1.push({ title: this.$t("input_by_hand"),  field: "INPUT_BY_HAND",  type: "boolean", editable: true});


         //break contract:
        this.header1.push({ title: this.$t("contract_type"),  field: "CONTRACT_TYPE",  type: "", editable: false});
        this.header1.push({ title: this.$t("deduct_days_rule"),  field: "DEDUCT_DAYS_RULE",  type: "", editable: false});
        this.header1.push({ title: this.$t("break_contract_yn"),  field: "BREAK_CONTRACT_YN",  type: "boolean", editable: true});
        this.header1.push({ title: this.$t("notice_dt"),  field: "NOTICE_DT",  type: "date", editable: true});
        this.header1.push({ title: this.$t("deduct_days"),  field: "DEDUCT_DAYS",  type: "", editable: true});
        this.header1.push({ title: this.$t("deduct_amt"),  field: "DEDUCT_AMT",  type: "", editable: true, format:"###,###,###.##"});
        this.header1.push({ title: this.$t("deduct_break_contract_yn"),  field: "DEDUCT_BREAK_CONTRACT_YN",  type: "boolean", editable: true});



        this.breakContractColumns = ["CONTRACT_TYPE", "DEDUCT_DAYS_RULE", "BREAK_CONTRACT_YN", "NOTICE_DT", "DEDUCT_DAYS", "DEDUCT_BREAK_CONTRACT_YN"];

        if(this.salary_security === "Y"){
          this.breakContractColumns.push("DEDUCT_AMT");
        } else {
          await this.$refs.idGrid.setColumnsHidden(this.salaryColumns, true);
        }


        await this.$refs.idGrid.setColumnsHidden(this.breakContractColumns, !this.showBreakContract);
      },

      async onSearch(p_search) {

        let pa = p_search;
        pa.push( this.selectedSearchBy );
        pa.push( this.selectedMonth );
        pa.push( this.selectedFromDate );
        pa.push( this.selectedToDate );


        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1010045_resigned',
          para: pa
        }

        this.$refs.idGrid.onSearch(dso);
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


        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1010045_resigned',
          updpro: 'hr_upd_1010045_resigned',
          para: pa,
          elname:[
            "_rowstatus", 'PK', "THR_EMP_PK", "LEFT_DT", "RESIGN_TYPE", "RESIGN_NOTE", "ANNUAL_STOP", "ANNUAL_STOP_AMT", "SEVERANCE_FLAG", "SEVERANCE_MONTH", "NOT_UNEMP_MON",
            "SEVERANCE_AMT", "SENIORITY_AMT", "RETURN_HEALTH_CARD", "NOT_ON_TIME", "DEDUCT_MON", "RETURN_CARD",
            "RETURN_EQUIP1", "EQUIP1_AMT", "RETURN_EQUIP2", "EQUIP2_AMT", "RETURN_EQUIP3", "EQUIP3_AMT", "RETURN_EQUIP4", "EQUIP4_AMT", 
            "RETURN_EQUIP5", "EQUIP5_AMT", "RETURN_EQUIP6", "EQUIP6_AMT", "RETURN_EQUIP7", "EQUIP7_AMT", "RETURN_EQUIP8", "EQUIP8_AMT", 
            "INPUT_BY_HAND", "DEDUCT_DAYS_RULE", "BREAK_CONTRACT_YN", "NOTICE_DT", "DEDUCT_DAYS", "DEDUCT_AMT", "DEDUCT_BREAK_CONTRACT_YN"
          ],
          requirecol:[ ]
        }

        this.$refs.idGrid.onSave(dso);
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
     
      setRowNum(value){
        this.rowNum = value;
      },

      onShowPopup(column, datas) {
        this.selectedRow = datas;

        if(column.dataField === 'AVERAGE_SAL') {
          this.$refs.popupAverage.dialogIsShow = true;
        }
      }
     

    } 


  }
</script>
