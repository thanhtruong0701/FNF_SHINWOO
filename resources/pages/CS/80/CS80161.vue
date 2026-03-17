<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>     
      <v-col md="12" class="pa-1">       
        <v-row no-gutters>
          <v-col md="12">
            <v-card class="pa-2 pt-0" v-show="selectedTab === '1'">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch.P_TCO_COMPANY_PK"
                              :label="$t('company')"
                              :items="dataList.lstCompany1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstCompany1')"
                              dense
                              
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch.P_TAC_ABPL_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstBizCenter1')"
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-text-field
                            v-model="modelSearch.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            :readonly="_hasValue(modelSearch.P_CONSIGNOR_PK)"
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
                            </template>
                           </v-text-field>
                        </v-col> 
                        <v-col md="2" class="pt-2">
                          <BaseInput :label="$t('location')" v-model="modelSearch.P_LOCATION"  @keyPressEnter="onClickButton('btnSearch')" />   
                        </v-col>     
                         <v-col md="1" class="pt-2">
                          <v-select
                              v-model="modelSearch.P_CAL_BILL_YN"
                              :label="$t('cal_bill_yn')"
                              :items="dataList.lstCalBillYN"
                              item-value="PK"
                              item-text="TEXT"                              
                              dense
                              
                              hide-details
                          />
                        </v-col>
                         <v-col md="1"  class="pt-2">
                              <date-picker
                                      :inputValue="modelSearch.P_STOCK_DATE_FROM"
                                      :label="$t('stock_date_from')"
                                      @returnValue="modelSearch.P_STOCK_DATE_FROM = $event"      
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>     
                        <v-col md="1"  class="pt-2">
                              <date-picker
                                      :inputValue="modelSearch.P_STOCK_DATE_TO"
                                      :label="$t('stock_date_to')"
                                      @returnValue="modelSearch.P_STOCK_DATE_TO = $event"      
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>                                                   
                        <v-col md="1" class="pt-2" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing" v-show="false"  @onclick="onReport" />
                          </v-row>                                         
                        </v-col>                                          
                    </v-row>                               
                  </v-card>
                 
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-2">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="CW_SEL_CS80161_1_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @cellDblClick="onCellDbClick"                  
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TAC_ABPL_PK,                      
                          this.modelSearch.P_CONSIGNOR,
                          this.modelSearch.P_CONSIGNOR_PK,
                          this.modelSearch.P_STOCK_DATE_FROM,
                          this.modelSearch.P_STOCK_DATE_TO ,                       
                          this.modelSearch.P_CAL_BILL_YN,
                          this.modelSearch.P_LOCATION                             
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="headers"                        
                  />
                </v-col>
              </v-row>
            </v-card>                      
          </v-col>
        </v-row>
      </v-col>
    </v-row>    
       
    <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
    <viewdetaildialog ref="refViewDetail01Dialog"/>
  </v-container>
</template>

<script>

import PartnerDialog from '@/components/dialog/CWPartnerDialog';
import viewdetaildialog from  '@/pages/CS/80/CS80161_POP01';

export default {
  layout: "default",
  middleware: "user",

  components: {

    PartnerDialog,
    viewdetaildialog
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstStorage1: [],  
      selectList:[],
      lstCalBillYN:[],
      lstShowType: [],
    },
    selectedTab: "1",
    CustomerType: "",
    returnRows: 0, 
      
    modelSearch:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",
      P_TLG_IN_STORAGE_PK: "",
      P_LOCATION: "",      
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_RO_NO: "",
      P_RESULT_NO: "",
      P_ITEM_SEARCH: "",
      P_PALLET_NO: "",
      P_STOCK_DATE_FROM: "",
      P_STOCK_DATE_TO: "",
      P_SHOW_TYPE: "" ,
      P_CAL_BILL_YN: ""          
    },
  
    objClick: "",
   
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    this.dataList.lstCalBillYN =[{PK: "", TEXT: this.$t("all")}, {PK: "Y", TEXT: this.$t("yes")}];
    this.modelSearch.P_CAL_BILL_YN = "";
  },


  watch: {   
  },
  mounted() {
  
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 280;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    },
    headers() {
      return [  
                   
                    {dataField: 'PARTNER_ID',caption: this.$t('consignor_id'), allowEditing: false}, 
                    {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name') , allowEditing: false },     
                    {dataField: 'LOCATION_ID',caption: this.$t('location_id') , allowEditing: false },
                    {dataField: 'DAILY_DATE2',caption: this.$t('stock_date') , allowEditing: false },                    
                    {
                      caption: this.$t("begin"),
                      alignment: "center",
                      columns: [                        
                        {dataField: 'BEGIN_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },
                        {dataField: 'BEGIN_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, summaryType: 'sum' },
                        {dataField: 'BEGIN_PLT_COUNT',caption: this.$t('plts'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4, summaryType: 'sum' }      
                      ],
                    },
                    {
                      caption: this.$t("in"),
                      alignment: "center",
                      columns: [                      
                        {dataField: 'IN_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },
                        {dataField: 'IN_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, summaryType: 'sum' },
                        {dataField: 'IN_PLT_COUNT',caption: this.$t('plts'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4, summaryType: 'sum' }        
                      ],
                    },
                    {
                      caption: this.$t("out"),
                      alignment: "center",
                      columns: [                    
                        {dataField: 'OUT_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },
                        {dataField: 'OUT_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, summaryType: 'sum' } ,
                        {dataField: 'OUT_PLT_COUNT',caption: this.$t('plts'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4, summaryType: 'sum' }        
                      ],
                    },
                    {
                      caption: this.$t("end"),
                      alignment: "center",
                      columns: [                       
                        {dataField: 'END_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },
                        {dataField: 'END_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, summaryType: 'sum' },
                        {dataField: 'END_PLT_COUNT',caption: this.$t('plts'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4, summaryType: 'sum' }         
                      ],
                    }                   
                                                                                
                  ];
    },
  },
  methods: {
       onCellDbClick(_event) { 
        this.cellDblClickGrdDetail = _event;
        this.objClick = _event.column.dataField;
        if (!this._hasValue(_event.data.LOCATION_ID))
        {
          return;
        }

            this.$refs.refViewDetail01Dialog.modelSearch1.P_TCO_COMPANY_PK = this.modelSearch.TCO_COMPANY_PK;
            this.$refs.refViewDetail01Dialog.modelSearch1.TCO_BUSPLACE_PK = this.modelSearch.TCO_BUSPLACE_PK;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_CONSIGNOR_PK = this.modelSearch.P_CONSIGNOR_PK ;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_LOCATION_ID = _event.data.LOCATION_ID  ;                        
            this.$refs.refViewDetail01Dialog.modelSearch1.P_STOCK_DATE_FROM = _event.data.DAILY_DATE ;            
            this.$refs.refViewDetail01Dialog.modelSearch1.P_DATE1 = _event.data.DAILY_DATE ;

            this.$refs.refViewDetail01Dialog.dialogIsShow = true;
        //   break;
       
        // }                 
    }, 


    onRowPrepared(e) {      
      if(e.rowType === "data") {
        if(e.data.ORDERS === 0  && e.data.ISTOTAL === 0 )
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFE599"; // "#FFFF00";// "#0DEBF4";
        }
        else if(e.data.ISTOTAL === 0 && e.data.ORDERS ===1 ) 
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFF2CC"; //"#FFECD9";
        }
        // if((e.data.ORDERS === 0  || e.data.ORDERS ===1)) 
        // {
        //   e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#FFFF00";// "#0DEBF4";
        // }
        // if( e.data.ORDERS === 1) 
        // {
        //   e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#0DF40F";
        // }
        else if(e.data.ISTOTAL === 1 && e.data.ORDERS === 4) 
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFFF00";// "#C0F40D";
        }
      }
    },
    onAfterLoad()
    {
      this.returnRows = this.$refs.grdDetail01.getDataSource().length;
    },

    onClickLabel(obj){
      if(this.isPopYN)
      {
        return
      }
      switch(obj){
        case 'CUSTOMER01':
          this.CustomerType = obj;
          this.$refs.delitoDialog.dialogIsShow = true;
          break;    
      }
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          if (!this._hasValue(this.modelSearch.P_CONSIGNOR_PK))
          {
            this.showNotification(
                  "danger",
                  this.$t("please_select_one_consignor"),
                  "",
                  4000
                );
            return;
          }
          this.$refs.grdDetail01.loadData();        
          break;                          
        case "btnAgreeCF":    
          if (this.objClick == "btnSave") {
            this.$refs.grdDetail01.saveData();          
          } else if (this.objClick == "btnDelete") {
            this.$refs.grdDetail01.deleteRows2();
          } 
          
          break;        
      }
    },

    onChangeField(obj) {
      switch (obj) {   
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.modelSearch.P_TCO_COMPANY_PK
          ]);
          break; 
        case "lstBizCenter1":
          this.LG_GET_STORAGE_COMM2([
            this.modelSearch.P_TCO_COMPANY_PK, this.modelSearch.P_TAC_ABPL_PK
          ]);
          break;          
      }
    },

  /*NOTE: */
   
    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany1.length > 0) {
        this.modelSearch.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];        
      }
      this.onChangeField("lstCompany1");
    },
    /*NOTE: */
    async LG_SEL_WMS_BIZ(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: _param,
      };
      this.dataList.lstBizCenter1 = await this._dsoCall(dso, "select", false);
      
      if (this.dataList.lstBizCenter1.length > 0) {
        this.modelSearch.P_TAC_ABPL_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
      this.onChangeField("lstBizCenter1");
    },
     /*NOTE: */
    async LG_GET_STORAGE_COMM2(_param) {
      const dso = {
        type: "list",
        selpro: "LG_GET_STORAGE_COMM2",
        para: _param,
      };
      this.dataList.lstStorage1 = await this._dsoCall(dso, "select", false);
      this.dataList.lstStorage1.unshift({ PK: "", TEXT: "All" });
      if (this.dataList.lstStorage1.length > 0) {
        this.modelSearch.P_TLG_IN_STORAGE_PK = this.dataList.lstStorage1[0]["PK"];        
      }    
      //this.$refs.grdDetail01.reRender(); 
    },
    async getListCodes() {
      // let lstCommoncode = await this._getCommonCode2( ['CODC0010','LGCM0210','CS0002','CS0001','CS0004','CS0005' ],  this.user.TCO_COMPANY_PK  );
      // this.dataList.lstPartnerType01 = lstCommoncode[0];     
      // this.dataList.lstPartnerType01.unshift({ CODE: "", NAME: "All" });          
    },
    /*NOTE: */
    onPopup(obj){    
      this.objClick = obj;
      switch(obj){        
        case 'CUSTOMER01':          
          this.$refs.delitoDialog.dialogIsShow = true;
          break;      
      }
    },
    callBackData(item) {      
      if(item){    
        if (this.objClick == 'CUSTOMER01')
        {
          this.modelSearch.P_CONSIGNOR_PK = item.PK;
          this.modelSearch.P_CONSIGNOR = item.PARTNER_ID+" - "+item.PARTNER_NAME;                           
        }       
      }
    },

    onClearData(obj)
    {    
      switch (obj){
        case 'CUSTOMER01':
          this.modelSearch.P_CONSIGNOR = "";
          this.modelSearch.P_CONSIGNOR_PK = "";        
        break;
      }  
       
    },

     async onReport() {
       if (!this._hasValue(this.modelSearch.P_CONSIGNOR_PK))
       {
        //  this.showNotification(
        //       "danger",
        //       this.$t("please_select_one_consignor"),
        //       "",
        //       4000
        //     );
        //  return;
       }
        let p_param = [
          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TAC_ABPL_PK,                      
                          this.modelSearch.P_CONSIGNOR,
                          this.modelSearch.P_CONSIGNOR_PK,
                          this.modelSearch.P_STOCK_DATE_FROM,
                          this.modelSearch.P_STOCK_DATE_TO,
                          this.modelSearch.P_ITEM_SEARCH,
                          this.modelSearch.P_SHOW_TYPE
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";
        let report_name_ext = "pdf";                  
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80070_01.xlsx"; 
            report_name = "rpt_CS80070_01." + report_name_ext; 
            excel = [
              //sheet1 
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:O3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch.P_TAC_ABPL_PK]  },//header
                  { range: "A6:O7", proc: "CW_RPT_CS80070_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 10, proc: "CW_RPT_CS80070v2_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true, }, fill: {
                                        type: 'pattern',
                                        pattern:'solid',
                                        fgColor : { argb: 'FFE599'},
                                        bgColor : { argb: 'FFE599'}
                                      } } 
                  }
                ],
              },
            ];

            break;
          }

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
          
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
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
