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
                        <v-col md="1" class="pt-2">
                          <BaseSelect
                            :label="$t('partner_type')"
                            v-model="modelSearch.P_PARTNER_TYPE"
                            :lstData="dataList.lstPartnerType"
                            item-text="NAME"
                            item-value="CODE"
                            :readonly="_hasValue(modelSearch.P_CONSIGNOR_PK)"
                          />            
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
                        <v-col md="2" class="pt-2" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing" v-show="false"  @onclick="onReport" />
                            <BaseButton icon_type="process" :btn_text="$t('process_data')" :disabled="isProcessing" @onclick="onClickButton('btnProcess')"/>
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
                    sel_procedure="CW_SEL_CS80231_1_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @onRowPrepared="onRowPrepared"                  
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TAC_ABPL_PK,                      
                          this.modelSearch.P_CONSIGNOR,
                          this.modelSearch.P_CONSIGNOR_PK,                          
                          this.modelSearch.P_STOCK_DATE_FROM,
                          this.modelSearch.P_STOCK_DATE_TO,
                          this.modelSearch.P_CAL_BILL_YN,   
                          this.modelSearch.P_PARTNER_TYPE                     
                                                  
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
  </v-container>
</template>

<script>

import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import PartnerDialog from '@/components/dialog/CWPartnerDialog';

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    'date-control': DateControlPicker,
    PartnerDialog
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstStorage1: [],  
      selectList:[],
      lstCalBillYN:[],
      lstShowType: [],
      lstPartnerType: []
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
      P_CAL_BILL_YN: "",
      P_PARTNER_TYPE: ""     
    },
    bgColor1: "#9FC5E8",
    bgColor2: "#FCE5CD" ,
    objClick: "",
   
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    this.dataList.lstCalBillYN =[{PK: "", TEXT: this.$t("all")}, {PK: "Y", TEXT: this.$t("yes")}, {PK: "X", TEXT: this.$t("x")}, {PK: "Z", TEXT: this.$t("z")}];
    this.modelSearch.P_CAL_BILL_YN = "";
    this.getPartnerTypeList();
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
                    {dataField: 'DAILY_DATE2',caption: this.$t('stock_date') , allowEditing: false },                      
                    {dataField: 'GRP_CD',caption: this.$t('grp_cd') , allowEditing: false },                        
                    {dataField: 'GRP_NM',caption: this.$t('grp_name') , allowEditing: false },                        
                    {
                      caption: this.$t("storage_qty"),
                      alignment: "center",
                      columns: [                        
                        {dataField: 'STORAGE_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'STORAGE_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, bgColor: this.bgColor1 },
                        {dataField: 'STORAGE_PLT_COUNT',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 },
                        {dataField: 'STORAGE_LOCATION',caption: this.$t('num_of_loc'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4, bgColor: this.bgColor2 }          
                      ],
                    },
                    {
                      caption: this.$t("handling_qty"),
                      alignment: "center",
                      columns: [                        
                        {dataField: 'HANDLING_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'HANDLING_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, bgColor: this.bgColor1 },
                        {dataField: 'HANDLING_PLT_COUNT',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 },
                        {dataField: 'HANDLING_LOCATION',caption: this.$t('num_of_loc'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4, bgColor: this.bgColor2 }          
                      ],
                    },
                    {
                      caption: this.$t("begin"),
                      alignment: "center",
                      columns: [                        
                        {dataField: 'BEGIN_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'BEGIN_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, bgColor: this.bgColor1 },
                        {dataField: 'BEGIN_PLT_COUNT',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 },
                        {dataField: 'BEGIN_LOCATION',caption: this.$t('num_of_loc'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4, bgColor: this.bgColor2 }          
                      ],
                    },
                    {
                      caption: this.$t("in"),
                      alignment: "center",
                      columns: [                      
                        {dataField: 'IN_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'IN_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, bgColor: this.bgColor1 },
                        {dataField: 'IN_PLT_COUNT',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 },
                        {dataField: 'IN_LOCATION',caption: this.$t('num_of_loc'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4, bgColor: this.bgColor2 }        
                      ],
                    },
                    {
                      caption: this.$t("out"),
                      alignment: "center",
                      columns: [                    
                        {dataField: 'OUT_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'OUT_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, bgColor: this.bgColor1 } ,
                        {dataField: 'OUT_PLT_COUNT',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 },
                        {dataField: 'OUT_LOCATION',caption: this.$t('num_of_loc'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4, bgColor: this.bgColor2 }        
                      ],
                    },
                    {
                      caption: this.$t("end"),
                      alignment: "center",
                      columns: [                       
                        {dataField: 'END_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'END_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, bgColor: this.bgColor1 },
                        {dataField: 'END_PLT_COUNT',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 },
                        {dataField: 'END_LOCATION',caption: this.$t('num_of_loc'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4, bgColor: this.bgColor2 }         
                      ],
                    }                   
                                                                                
                  ];
    },
  },
  methods: {
    async getPartnerTypeList() {
      this.dataList.lstPartnerType = await this._getCommonCodePar('CODC0010', '1');
      this.dataList.lstPartnerType.unshift({CODE: '', NAME: this.$t('all')});
    },

    onRowPrepared(e) {      
      if(e.rowType === "data") {
        if(e.data.ISTOTAL === 1) 
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFFF00";// "#C0F40D";
        }
        // if(e.data.ORDERS === 0  && e.data.ISTOTAL === 0 )
        // {
        //   e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#FFE599"; // "#FFFF00";// "#0DEBF4";
        // }
        // else if(e.data.ISTOTAL === 0 && e.data.ORDERS ===1 ) 
        // {
        //   e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#FFF2CC"; //"#FFECD9";
        // }
       
        // else if(e.data.ISTOTAL === 1 && e.data.ORDERS === 4) 
        // {
        //   e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#FFFF00";// "#C0F40D";
        // }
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
          // if (!this._hasValue(this.modelSearch.P_CONSIGNOR_PK))
          // {
          //   this.showNotification(
          //         "danger",
          //         this.$t("please_select_one_consignor"),
          //         "",
          //         4000
          //       );
          //   return;
          // }
          this.$refs.grdDetail01.loadData();        
          break;   
        case "btnProcess":         
          this.onProcess();        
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

    async onProcess() {
      const dso = {
        type: "process",
        updpro: "CW_DAILY_JOB",
        para: null,
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success","Information",this.$t("success"));   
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
          this.modelSearch.P_PARTNER_TYPE = item.PARTNER_TYPE;                          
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
                          this.modelSearch.P_SHOW_TYPE,
                          this.modelSearch.P_PARTNER_TYPE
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
                  { range: "A1:O3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch.P_TAC_ABPL_PK] ,imageColumns: ["COM_PIC"] },//header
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
