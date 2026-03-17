<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">

        <v-card class="pa-2 pt-0">
          <v-row align="center" justify="space-between" class="pt-2">
                <v-col md="6" class="pt-0">                   
                   <BaseSelect
                    :label="$t('company')"
                    v-model="tab01.lstCompany"
                    :lstData="dataList.lstCompany"
                    item-text="TEXT"
                    item-value="PK"                   
                  />          
                </v-col>                        
                <v-col md="2" class="pt-0">
                  <BaseInput
                      v-model="tab01.txtBasicCCY"
                      :label="$t('basic_ccy')"
                      readonly
                    >           
                  </BaseInput>  
                </v-col> 
                <v-col md="2" class="pt-0">                   
                   <BaseInput
                      v-model="tab01.txtCCYUnit"
                      :label="$t('ccy_unit')"
                      number
                    >           
                  </BaseInput>  
                </v-col>              
                               
                <v-col md="2" class="pt-0">                   
                  <v-row justify="end" class="mr-1">
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(1)"/>                    
                  </v-row>   
                </v-col>                      
          </v-row>
           <v-row align="center" justify="space-between" class="pt-0">
                 <v-col md="2" class="pt-0">
                  <BaseDatePicker v-model="tab01.dtYear" year default :label="$t('year')"></BaseDatePicker>            
                </v-col>                                     
                <v-col md="2" class="pt-0">                   
                  <BaseSelect
                    :label="$t('ccy')"
                    v-model="tab01.lstCCY"
                    :lstData="dataList.lstCCYConvert"
                    item-text="NAME"
                    item-value="CODE"  
                    readonly                 
                  />     
                </v-col>              
                 <v-col md="2" class="pt-0">
                  <BaseInput
                      v-model="tab01.txtExRateFrom"
                      :label="$t('exc_rate')"
                      number
                      readonly
                    >           
                  </BaseInput>  
                </v-col> 
               <v-col md="2" class="pt-0">                   
                  <BaseSelect
                    :label="$t('ccy_convert')"
                    v-model="tab01.lstCCYConvert"
                    :lstData="dataList.lstCCYConvert"
                    item-text="NAME"
                    item-value="CODE"                   
                  />     
                </v-col>              
                 <v-col md="2" class="pt-0">
                  <BaseInput
                      v-model="tab01.txtExRateTo"
                      :label="$t('exc_rate')"
                      number
                      readonly
                    >           
                  </BaseInput>  
                </v-col> 
                
                <v-col md="2" class="pt-0">                   
                  <v-row justify="end" class="mr-1">
                    <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onReport"/>                    
                  </v-row>   
                </v-col>                     
          </v-row>
        </v-card>    

            <v-card class="pt-0">
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail11" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.75"                    
                    sel_procedure="LG_SEL_9020OTM170_01" 
                    upd_procedure="LG_UPD_9020OTM170_01_1"
                    @onRowPrepared = "onRowPreparedGrid11"
                    :filter_paras="[
                                  tab01.dtYear,
                                  tab01.txtCCYUnit,
                                  tab01.lstCCYConvert,
                                  tab01.txtExRateFrom,
                                  tab01.txtExRateTo,                                                                   
                                  tab01.lstCompany
                                  ]"  
                                                             
                    :header="[                        
                      {dataField: 'STT',caption: this.$t('no'), allowEditing: false, width: 30, allowMerge: true }, 
                      {dataField: 'PLAN_ACTUAL_TYPE',caption: this.$t('plan_actual_sales'), allowEditing: false, width: 120, allowMerge: true }, 
                      {dataField: 'R_TYPE',caption: this.$t('type'), allowEditing: false, width: 100, allowMerge: true },
                      {dataField: 'UNIT_PLAN',caption: this.$t('unit'), allowEditing: false, formatFloat:'0', width: 80 },  
                      {dataField: 'DATA_TYPE',caption: this.$t('data_type'), allowEditing: false, width: 60 },  
                      {
                      caption: this.$t('plan_actual'),
                      alignment: 'center',
                      columns: [                       
                          {dataField: 'AVE',caption: this.$t('average'), allowEditing: false, formatFloat:'0', width: 80 },
                          {dataField: 'JAN',caption: this.$t('jan'), allowEditing: false, formatFloat:'0', width: 80 },
                          {dataField: 'FEB',caption: this.$t('feb'), allowEditing: false, formatFloat:'0', width: 80 },
                          {dataField: 'MAR',caption: this.$t('mar'), allowEditing: false, formatFloat:'0', width: 80 },
                          {dataField: 'APR',caption: this.$t('apr'), allowEditing: false, formatFloat:'0', width: 80 },
                          {dataField: 'MAY',caption: this.$t('may'), allowEditing: false, formatFloat:'0', width: 80 },
                          {dataField: 'JUN',caption: this.$t('jun'), allowEditing: false, formatFloat:'0', width: 80 },
                          {dataField: 'JUL',caption: this.$t('jul'), allowEditing: false, formatFloat:'0', width: 80 },
                          {dataField: 'AUG',caption: this.$t('aug'), allowEditing: false, formatFloat:'0', width: 80 },
                          {dataField: 'SEP',caption: this.$t('sep'), allowEditing: false, formatFloat:'0', width: 80 },
                          {dataField: 'OCT',caption: this.$t('oct'), allowEditing: false, formatFloat:'0', width: 80 },
                          {dataField: 'NOV',caption: this.$t('nov'), allowEditing: false, formatFloat:'0', width: 80 },
                          {dataField: 'DEC',caption: this.$t('dec'), allowEditing: false, formatFloat:'0', width: 80 },
                          {dataField: 'TOTAL_AMT',caption: this.$t('total'), allowEditing: false, formatFloat:'0', width: 80 }
                        ]
                     }
                    ]"           
                    />                     
                </v-col>             
              </v-row>
            </v-card>
               
  </v-container>
</template>

<script>

export default {
  layout: "default",
  middleware: "user",
  
  components: {
   
  },
  data: () => ({
   
    isBegin: 1,
   
    dataList: {
      headerGrid01: [],
      headerGrid11: [],
     
      lstDateType: [], 
      lstCompany: [],
      lstCCYConvert:[]        
    },
    isShowMess: "N",
    selectedTab: "1",
    tab01: {
      lstCompany: "",
      dtYear: "",
      txtBasicCCY: ""  ,
      txtCCYUnit: "",
      lstCCY: "",
      txtExRateFrom: "",   
      txtCustomerName: "",
      lstCCYConvert: "",
      txtExRateTo: ""      
    },

    lstHeader01:[],
    limitHeight01: 0,
    limitHeight02: 0,
    objClick: "",
    cellDblClickgrdDetail01: {}
  }),
  created() {
    
    //this.dataList.lstDateType = [{PK: 'DEL', TEXT: this.$t('tr_date')}, {PK: 'CDD', TEXT: this.$t('cd_date')}, {PK: 'BLD', TEXT: this.$t('bl_date')}];
    this.getListCodes();
    /*TODO: */
   this.SYS_SEL_LIST_COMPANY();
   //this.limitHeight();
   //this.initView();
   //this.getWeekDF();
  },

 watch: {      
    "tab01.lstCCYConvert"(val)
    {
      if (this.isBegin == 0) 
      {
        if(val=='USD' || val=='EUR')
            this.tab01.txtCCYUnit='1';
        else
            this.tab01.txtCCYUnit='1000000';
        this.onGetCCYUnit();
      }
    },
    "tab01.dtYear"(val)
    {
      this.onGetInfo1();
    }
   },
 
  mounted() {
    /*TODO: */
    
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    
  },
  methods: {
    
    limitHeight() {
      this.limitHeight01 =  this.windowHeight - 250;
      this.limitHeight02 =  this.windowHeight - 250;
    },


    OnSearch(obj) { 
        if(obj=='1')
        {
          this.$refs.grdDetail11.loadData();    
        }                   
    },
    
    onRowClickDetail(row) {
      this.tab02.txtPartnerPK = row.data.CUST_PK;
      this.$refs.grdDetail22.loadData();  
    },

    onRowPreparedGrid11(e) {      
      this.onRowPreparedGrid_ALL(e);
    },
     onRowPreparedGrid22(e) {      
      this.onRowPreparedGrid_ALL(e);
    },
    
    onRowPreparedGrid_ALL(e) {      
      if(e.rowType === "data") {       
        if(e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#EFCDAB";
       
        }
        // else if(e.data.ROW_ORD === 2) {
        //   e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#D7B3B3";
        // }
        // else if(e.data.ROW_ORD === 3) {
        //   e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#EE82EE";
        // }
        // else if(e.data.ROW_ORD === 4) {
        //   e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#CC00CC";
        // }
      }  
    },

    
    async onGetCCYUnit() {  
        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM170_2",
          para: [
                 this.tab01.lstCCY,
                 this.tab01.txtExRateTo,
                 this.tab01.lstCCYConvert                 
                ]
        };
        let result01 = await this._dsoCall(dso, "process", false);     
        if (result01.length > 0)
        {
          this.tab01.txtExRateFrom = result01[0].EX_RATE_TO;
        }
    },

    async onGetInfo1() {  
        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM170_1",
          para: [
                 this.tab01.dtYear                
                ]
        };
        let result01 = await this._dsoCall(dso, "process", false);     
        if (result01.length > 0)
        {
          this.tab01.txtBasicCCY = result01[0].BASIC_CCY;
          this.tab01.txtCCYUnit = result01[0].CCY_UNIT;
          this.tab01.lstCCY = result01[0].CCY;
          this.tab01.txtExRateFrom = result01[0].EXRATE_CCY_FROM;
          this.tab01.lstCCYConvert = result01[0].CCY_CONVERT;
          this.tab01.txtExRateTo = result01[0].EXRATE_CCY_TO;
        }
        
        this.isBegin = 0;
    },

    /*NOTE: */
    async SYS_SEL_LIST_COMPANY() {
      const dso = {
        type: "list",
        selpro: "sys_get_company",
        para: null,
      };
      this.dataList.lstCompany = await this._dsoCall(dso, "select", false);
      this.dataList.lstCompany.unshift({PK: '', TEXT: this.$t('all')});
      if (this.dataList.lstCompany.length > 0) {
        this.tab01.lstCompany = this.dataList.lstCompany[0]["PK"];        
      }     
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['LGCM0100'],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstCCYConvert = lstCommoncode[0];    
    },

    async onReport() {       
        let p_param = [
                                  this.tab01.dtYear,
                                  this.tab01.txtCCYUnit,
                                  this.tab01.lstCCYConvert,
                                  this.tab01.txtExRateFrom,
                                  this.tab01.txtExRateTo,                                                                   
                                  this.tab01.lstCompany
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";   
        let report_name_ext = "xlsx";        
        let excel = [];

        switch(report_no) { 
          case "01": 
            report_path = "report/90/20/rpt_9020OTM170_01.xlsx"; 
            report_name = "rpt_9020OTM170_01." + report_name_ext; 
            excel = [
              {
                sheet: 1,               
                insertRange: [              
                  { range: "A3:T3", proc: "LG_RPT_9020OTM170_01_1", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 7, proc: "LG_RPT_9020OTM170_01_2", params: [...p_param], subStyle: { font : {   bold: true   } }, 

                   total: [
                      {   column: "STT", isDisplay: false, type: null, text:  null  , isMerge: true    },            
                      {   column: "PLAN_ACTUAL_TYPE", isDisplay: false, type: null, text: null , isMerge: true   },            
                      {   column: "R_TYPE", isDisplay: false, type: null, text:  null , isMerge: true  },    
                      {   column: null, isDisplay: false, type: "SUM", text: this.$t("total"), isGrandTotal: true  }        
                    ]

                  }
                ],
              },
            ];
            break;

          default: report_path=""; break;
        }

        if(!report_path) {
          this.showNotification(
              "danger",
              this.$t("please_select_report"),
              "",
              4000
            );
          return;
        }

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel), convert: report_name_ext  } }  );
        if(res){
          this._ExcelSaveAs(res, report_name);         
        } else {          
          this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
        }

      },

  }
};
</script>

<style>
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
