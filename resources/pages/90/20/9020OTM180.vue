<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">

        <v-card class="pa-2 pt-0">
          <v-row align="center" justify="space-between" class="pt-2">
                <v-col md="3" class="pt-0">                   
                   <BaseSelect
                    :label="$t('company')"
                    v-model="tab01.lstCompany"
                    :lstData="dataList.lstCompany"
                    item-text="TEXT"
                    item-value="PK"                   
                  />          
                </v-col>                        
                 <v-col md="1" class="pt-0">                   
                   <BaseSelect
                    :label="$t('date_type')"
                    v-model="tab01.lstDateType"
                    :lstData="dataList.lstDateType"
                    item-text="TEXT"
                    item-value="PK"                   
                  />          
                </v-col> 
                  
                <v-col md="1" class="pt-0">
                  <BaseDatePicker v-model="tab01.dtMTo" month default :label="$t('month')"></BaseDatePicker>            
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
                      v-model="tab01.txtCCYUnit"
                      :label="$t('ccy_unit')"
                      number
                    >           
                  </BaseInput>  
                </v-col>                     
                <v-col md="2" class="pt-0">                   
                  <v-row justify="end" class="mr-1">
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(1)"/>   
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
                    sel_procedure="LG_SEL_9020OTM180_01" 
                    upd_procedure="LG_UPD_9020OTM180_01_1"
                    @onRowPrepared = "onRowPreparedGrid11"
                    :filter_paras="[
                                  tab01.dtMTo,
                                  tab01.lstCompany,
                                  tab01.lstDateType,
                                  tab01.txtCCYUnit,
                                  tab01.lstCCYConvert                                                                                         
                                  
                                  ]"                                                             
                    :header="dataList.headerGrid11"            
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
      lstDateType: "DEL",
      dtMTo: "",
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
    
    this.dataList.lstDateType = [{PK: 'DEL', TEXT: this.$t('tr_date')}, {PK: 'CDD', TEXT: this.$t('cd_date')}, {PK: 'BLD', TEXT: this.$t('bl_date')}];    
    this.getListCodes();
    this.SYS_SEL_LIST_COMPANY([this.user.PK, '', '', '', '', 5]);
    this.initView();

  },

 watch: {      
    "tab01.lstCCYConvert"(val)
    {     
      this.onGetCCYUnit();
    },
    "tab01.dtMTo"(val)
    {
      //this.onGetInfo1();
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

    processHeader1(id) {      
                this.dataList.headerGrid01 = 
                [{
                     dataField: "COMPANY_NAME",
                    caption: this.$t("company"),
                    allowEditing: false,  
                    allowMerge: true,   
                    bgColor: "#FFFFFF",
                    width: 120
                 },                              
                 {
                    dataField: "TYPE01_NAME",
                    caption: this.$t("sale_type"),
                    allowEditing: false,
                    allowMerge: true,
                    bgColor: "#FFFFFF",
                    width: 120          
                 },
                
                 {
                    dataField: "TYPE02_NAME",
                    caption: this.$t("type"),
                    allowEditing: false,
                    width: 120          
                 },
                 {
                    dataField: "COL00",
                    caption: this.$t("total"),
                    allowEditing: false,
                    width: 100,
                    formatFloat: 2,              
                 }                
               ];
                let fieldCaption = "";
                let fieldName = "";
                let fieldWidth = 90;                
                let next = 0;
                let i = 1;
                while (next == 0)
                {
                  try
                  {
                    fieldName = "COL" + i.toString().padStart(2, '0');                    
                    fieldCaption = this.lstHeader01[0][fieldName];    

                    if (this._hasValue(fieldCaption))
                    {
                      this.dataList.headerGrid01.push(this.pushColumn(fieldName, fieldCaption, fieldWidth, 2));
                    }
                    else
                    {
                      next = 1;
                    }
                    i = i + 1;
                  }
                  catch
                  {
                    next = 1;
                  }
                }
              this.dataList.headerGrid01.push({dataField: "ZZZZ", caption: "-", allowEditing: false});                                          
              switch(id)      
              {
                case 1:
                  this.dataList.headerGrid11 = [...this.dataList.headerGrid01];                 
                  this.$refs.grdDetail11.reRender();  
                  this.$refs.grdDetail11.loadData();  
                break;               
              }              
      },
    
    pushColumn(fieldName, fieldCaption,fieldWidth, isNumber) {
                let col;
                if (isNumber === 0)
                {
                  col = {
                        dataField: fieldName,
                        caption: fieldCaption,
                        allowEditing: false,
                        width: fieldWidth,               
                    };
                }
                else
                {
                  col = {
                        dataField: fieldName,
                        caption: fieldCaption,
                        allowEditing: false,
                        width: fieldWidth, 
                        dataType: 'number',
                        formatFloat: isNumber,                     
                    }; 
                }
                return col;
            },

    initView() {
                this.dataList.headerGrid01 = 
                [{
                     dataField: "COMPANY_NAME",
                    caption: this.$t("company"),
                    allowEditing: false,                  
                    allowMerge: true,
                    width: 120
                 },                    
                 {
                    dataField: "TYPE01_NAME",
                    caption: this.$t("sale_type"),
                    allowEditing: false,
                    allowMerge: true,
                    width: 100          
                 },
                 {
                    dataField: "TYPE02_NAME",
                    caption: this.$t("type"),
                    allowEditing: false,
                    width: 100          
                 },
                 {
                    dataField: "COL00",
                    caption: this.$t("total"),
                    allowEditing: false,
                    width: 100 ,
                    formatFloat: 2,            
                 },
                 {
                    dataField: "ZZZZ",
                    caption: "-",
                    allowEditing: false            
                 }
               ];
               this.dataList.headerGrid11 = [...this.dataList.headerGrid01];                              
            },



    OnSearch(obj) { 
        if(obj=='1')
        {
          this.getHeader01(1);
          //this.$refs.grdDetail11.loadData();    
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
          e.rowElement.style.background = "#FFE599";
       
        }        
      }  
    },


    async onGetCCYUnit() {  
        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM180_03",
          para: [
                 this.tab01.lstCCYConvert                 
                ]
        };
        let result01 = await this._dsoCall(dso, "process", false);     
        if (result01.length > 0)
        {
          this.tab01.txtCCYUnit = result01[0].CCY_UNIT;
        }
    },

     async getHeader01(obj) {
      if (obj === 1) 
      {
        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM180_01",
          para: [this.tab01.dtMTo]
        };
        this.lstHeader01 = await this._dsoCall(dso, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader1(obj);
        }
      }    
    },
    
    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_GET_COMMON_LIST",
        para: _param,
      };
      this.dataList.lstCompany = await this._dsoCall(dso, "select", false);
      //this.dataList.lstCompany.unshift({PK: "", TEXT: ""});
      if (this.dataList.lstCompany.length > 0) {
        this.tab01.lstCompany = this.dataList.lstCompany[0]["PK"];        
      }  
     
    },

    async SYS_SEL_LIST_COMPANY_ALL() {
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
                                  this.tab01.dtMTo,
                                  this.tab01.lstCompany,
                                  this.tab01.lstDateType,
                                  this.tab01.txtCCYUnit,
                                  this.tab01.lstCCYConvert 
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";   
        let report_name_ext = "xlsx";        
        let excel = [];

        switch(report_no) { 
          case "01": 
            report_path = "report/90/20/rpt_9020OTM180_01.xlsx"; 
            report_name = "rpt_9020OTM180_01." + report_name_ext; 
            excel = [
              {
                sheet: 1,               
                insertRange: [              
                  { range: "A1:T4", proc: "LG_RPT_COMPANY_INFO_02", params: [this.tab01.lstCompany], imageColumns: ["COM_PIC"]  },
                  { range: "A6:T6", proc: "LG_RPT_9020OTM180_01_1", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                               
                    startRow: 9, proc: "LG_RPT_9020OTM180_01_2", params: [...p_param], subStyle: { font : {   bold: true   } }, 
                    sumColumns: [ "COL01","COL02","COL03","COL04","COL05","COL06","COL07","COL08","COL09","COL10","COL11","COL12" ],
                   total: [
                      {   column: "COMPANY_NAME", isDisplay: false, type: null, text:  null  , isMerge: true    },            
                      {   column: "TYPE01_NAME", isDisplay: false, type: null, text: null , isMerge: true   },               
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
