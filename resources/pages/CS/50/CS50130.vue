<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-row no-gutters>
    <v-col cols="12">
    </v-col>  
  </v-row>  
   <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="4" class="pt-2">
                              <v-select
                                  v-model="modelSearch1.P_TCO_COMPANY_PK"
                                  :label="$t('company')"
                                  :items="dataList.lstCompany1"
                                  item-value="PK"
                                  item-text="TEXT"
                                  @change="onChangeField('lstCompany1')"
                                  dense
                                  hide-details
                              />
                        </v-col>
                        <v-col md="5" class="pt-2">
                          <v-text-field
                            v-model="modelSearch1.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            :readonly="_hasValue(modelSearch1.P_CONSIGNOR_PK)"
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
                            </template>
                           </v-text-field>
                        </v-col>    
                        
                         <v-col md="3"  class="pt-0">
                             <div class="d-flex">
                                  <date-picker
                                      :inputValue="modelSearch1.P_STOCK_DATE_FROM"
                                      :label="$t('billing_from')"
                                      @returnValue="modelSearch1.P_STOCK_DATE_FROM = $event"      
                                      placeholder=" "
                              ></date-picker> 
                               <date-picker
                                      :inputValue="modelSearch1.P_STOCK_DATE_TO"
                                      :label="$t('billing_to')"
                                      @returnValue="modelSearch1.P_STOCK_DATE_TO = $event"      
                                      placeholder=" "
                              ></date-picker>   
                              </div>   
                                                                          
                        </v-col>     
                       
                                                                        
                                                             
                    </v-row>
                                                
                  </v-card>
                 
                </v-col>
              </v-row>  
               <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    <v-row class="pt-1" align="center" justify="space-between" >
                      
                        <v-col md="4" class="pt-2">
                            <v-select
                              v-model="modelSearch1.P_TAC_ABPL_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstBizCenter1')"
                              dense
                              hide-details
                          />
                         
                        </v-col>
                        <v-col md="4" class="pt-2">
                            <BaseSelect
                            :label="$t('category')"
                            v-model="modelSearch1.P_CATEGORY"
                            :lstData="lstServiceCategory"
                            item-text="NAME"
                            item-value="CODE"     
                            :text_all="$t('all')"      
                          />
                        </v-col>    
                        
                         <v-col md="3"  class="pt-0">
                           
                            <v-text-field
                            v-model="modelSearch1.P_ITEM_SEARCH"
                            :label="$t('Item')"  
                            @keypress.enter="onClickButton1"                                          
                            dense
                            hide-details
                            >
                           </v-text-field>
                                                                          
                        </v-col>     
                       
                                                                        
                       <v-col md="1" class="pt-2" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton1"/>
                          </v-row>                                         
                        </v-col>                                           
                    </v-row>
                                                
                  </v-card>
                 
                </v-col>
              </v-row>   
  <BaseTabs @tabchanged="onClickButton">
    <BaseTab :name="$t('customer')">
                       
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="CW_CS50130_1_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight + 50 "
                    @onRowPrepared="onRowPrepared"
                   
                    :filter_paras="[
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch1.P_CONSIGNOR_PK,
                          this.modelSearch1.P_STOCK_DATE_FROM,
                          this.modelSearch1.P_STOCK_DATE_TO,
                        
                                                  
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="headers1"                        
                  />
                </v-col>
              </v-row>
    </BaseTab>
    <BaseTab :name="$t('service')">
                    
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail02"                   
                    sel_procedure="CW_CS50130_2_NOCACHE"
                    upd_procedure=""
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @onRowPrepared="onRowPrepared"
                    :filter_paras="[
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch1.P_CONSIGNOR_PK,
                          this.modelSearch1.P_STOCK_DATE_FROM,
                          this.modelSearch1.P_STOCK_DATE_TO,
                          this.modelSearch1.P_CATEGORY,
                          this.modelSearch1.P_ITEM_SEARCH,
                                                  
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="headers2"                        
                  />
                </v-col>
              </v-row>
    </BaseTab>
    <BaseTab :name="$t('stock')">
                   
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail03"                   
                    sel_procedure="CW_CS50130_3_NOCACHE"
                    upd_procedure=""
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    :filter_paras="[
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch1.P_CONSIGNOR_PK,
                          this.modelSearch1.P_STOCK_DATE_FROM,
                          this.modelSearch1.P_STOCK_DATE_TO,
                          this.modelSearch1.P_CONSIGNOR,
                          this.modelSearch1.P_ITEM_SEARCH,
                                               
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="headers3"                        
                  />
                </v-col>
              </v-row>
    </BaseTab>
  </BaseTabs>  
       
    <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
   
  </v-container>
</template>

<script>

import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import PartnerDialog        from "@/components/dialog/PartnerDialog";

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
      selectedDatas:[],
      lstShowType: [],
     
    },
    lstServiceCategory: [],
    selectedTab: 0,
    CustomerType: "",
    returnRows1: 0, 
      
    modelSearch1:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_ITEM_SEARCH: "",
      P_STOCK_DATE_FROM: "",
      P_STOCK_DATE_TO: "",
      P_SHOW_TYPE: ""  ,
      P_CATEGORY: "",     
    },
     
    objClick: "",
   
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    this.dataList.lstShowType = [{PK: "1", TEXT: this.$t("all_detail")}, {PK: "2", TEXT: this.$t("Consignor_Category") }, {PK: "3", TEXT: this.$t("Consignor") }]; 
    this.modelSearch1.P_SHOW_TYPE = "1";
    this.getListCodes();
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
    headers1() {
      return [  
                   
                    {dataField: 'PK',caption: this.$t('pk'), allowEditing: false}, 
                    {dataField: 'STATUS',caption: this.$t('status') , allowEditing: false },     
                    {dataField: 'MONTH_',caption: this.$t('month'), allowEditing: false },           
                    {dataField: 'PARTNER_ID',caption: this.$t('partner_id'), allowEditing: false }, 
                    {dataField: 'PARTNER_NAME',caption: this.$t('partner_name'), allowEditing: false },
                    {dataField: 'PERIOD_',caption: this.$t('period'), allowEditing: false }, 
                    {dataField: 'AMT',caption: this.$t('net_amt'), allowEditing: false,summaryType: 'sum',formatFloat: '0', },
                    {dataField: 'VAT_AMT',caption: this.$t('vat_amt'), allowEditing: false,summaryType: 'sum',formatFloat: '0', },
                    {dataField: 'TT_AMT',caption: this.$t('total_amt'), allowEditing: false,summaryType: 'sum',formatFloat: '0', },
                    {dataField: 'DESCRIPTION',caption: this.$t('description'), allowEditing: false },
                   
                             
                                                                                
                  ];
    },
    headers2() {
      return [  
                   
                    {dataField: 'PK',caption: this.$t('pk'), allowEditing: false}, 
                    {dataField: 'STATUS',caption: this.$t('status') , allowEditing: false },     
                    {dataField: 'MONTH_',caption: this.$t('month'), allowEditing: false },           
                    {dataField: 'PARTNER_ID',caption: this.$t('partner_id'), allowEditing: false }, 
                    {dataField: 'PARTNER_NAME',caption: this.$t('partner_name'), allowEditing: false },
                    {dataField: 'PERIOD_',caption: this.$t('period'), allowEditing: false }, 
                    {dataField: 'CATEGORY_NM',caption: this.$t('category'), allowEditing: false }, 
                    {dataField: 'SERVICE_CODE',caption: this.$t('service_code'), allowEditing: false }, 
                    {dataField: 'SERVICE_NAME',caption: this.$t('service_name'), allowEditing: false }, 
                    {dataField: 'SERVICE_UOM',caption: this.$t('service_uom'), allowEditing: false }, 
                    {dataField: 'SERVICE_QTY',caption: this.$t('service_qty'), allowEditing: false,summaryType: 'sum',formatFloat: '3', }, 
                    {dataField: 'U_PRICE',caption: this.$t('u_price'), allowEditing: false,formatFloat: '0', },
                    {dataField: 'AMT',caption: this.$t('net_amt'), allowEditing: false,summaryType: 'sum',formatFloat: '0', },
                    {dataField: 'VAT_AMT',caption: this.$t('vat_amt'), allowEditing: false,summaryType: 'sum',formatFloat: '0', },
                    {dataField: 'TT_AMT',caption: this.$t('total_amt'), allowEditing: false,summaryType: 'sum',formatFloat: '0', },
                    {dataField: 'DESCRIPTION',caption: this.$t('description'), allowEditing: false },
                   
                             
                                                                                
                  ];
    },
    headers3() {
      return [  
                    {dataField: 'PK',caption: this.$t('pk'), allowEditing: false}, 
                    {dataField: 'STATUS',caption: this.$t('status'), allowEditing: false}, 
                    {dataField: 'MONTH_',caption: this.$t('month') , allowEditing: false },   
                    {dataField: 'PERIOD_',caption: this.$t('period') , allowEditing: false }, 
                    {dataField: 'PARTNER_ID',caption: this.$t('partnerid') , allowEditing: false },
                    {dataField: 'PARTNER_NAME',caption: this.$t('partner_name') , allowEditing: false }, 
                  
                    {
                      caption: this.$t("begin"),
                      alignment: "center",
                      columns: [                        
                        {dataField: 'BEGIN_CNTS',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'BEGIN_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'BEGIN_PALLET',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 }      
                      ],
                    },
                    {
                      caption: this.$t("in"),
                      alignment: "center",
                      columns: [                      
                        {dataField: 'IN_CNTS',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'IN_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'IN_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 }        
                      ],
                    },
                    {
                      caption: this.$t("out"),
                      alignment: "center",
                      columns: [                    
                        {dataField: 'OUT_CNTS',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'OUT_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 } ,
                        {dataField: 'OUT_FULL_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 }    ,    
                        {dataField: 'OUT_PLTS',caption: this.$t('plts_charge'), allowEditing: false, formatFloat: 0 }        
                      ],
                    },
                    {
                      caption: this.$t("end"),
                      alignment: "center",
                      columns: [                       
                        {dataField: 'END_CNTS',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'END_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'END_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 }         
                      ],
                    },
                                
                                                                                
                  ];
    },
  },
  methods: {

    onCellDbClick(_event) { 
       /* this.cellDblClickGrdDetail = _event;
        this.objClick = _event.column.dataField;
        if (!this._hasValue(_event.data.TLG_IT_ITEM_PK))
        {
          return;
        }
       
            this.$refs.refViewDetail01Dialog.modelSearch1.P_TCO_COMPANY_PK = this.modelSearch1.TCO_COMPANY_PK;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_TCO_BUSPLACE_PK = this.modelSearch1.TCO_BUSPLACE_PK;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_TCO_BUSPARTNER_PK = this.modelSearch1.TCO_BUSPARTNER_PK ;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_ITEM_PK = _event.data.TLG_IT_ITEM_PK  ;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_ITEM_SEARCH = _event.data.ITEM_CODE + ' - ' +  _event.data.ITEM_NAME  ;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_DATE1 = _event.data.DAILY_DATE ;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_STOCK_DATE_FROM = _event.data.DAILY_DATE2 ;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_STOCK_DATE_TO = _event.data.DAILY_DATE2 ;
            this.$refs.refViewDetail01Dialog.dialogIsShow = true;
      */             
    }, 

    onRowPrepared(e) {      
     /* if(e.rowType === "data") {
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
      
        else if(e.data.ISTOTAL === 1 && e.data.ORDERS === 4) 
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFFF00";// "#C0F40D";
        }
      }*/
    },
   
    onAfterLoad()
    {
     
    },

    onClickLabel(obj){
      /*if(this.isPopYN)
      {
        return
      }
      switch(obj){
        case 'CUSTOMER01':
          this.CustomerType = obj;
          this.$refs.delitoDialog.dialogIsShow = true;
          break;    
      }*/
    },
    /************************ */
    
    onClickButton1() 
    {
      var  val = this.selectedTab;
      // console.log('vo onClickButton1 = ' + this.selectedTab);
      // console.log('biz = ' + this.modelSearch1.P_TAC_ABPL_PK);
       switch (val) 
       {
         
          case 0:
            
              this.$refs.grdDetail01.loadData();        
          break;    
          case 1:
             
              setTimeout(() => {
                  this.$refs.grdDetail02.loadData(); 
              }, 1000);       
          break; 
          case 2:
             
              setTimeout(() => {
                  this.$refs.grdDetail03.loadData(); 
              }, 1000);       
          break;                            
             
      }
    },
    onClickButton(val) 
    {
      this.selectedTab=val;
     // console.log('onClickButton val =' + val);
       switch (val) 
       {
         
          case 0:
              this.$refs.grdDetail01.loadData();        
          break;    
          case 1:
             
              setTimeout(() => {
                  this.$refs.grdDetail02.loadData(); 
              }, 1000);       
          break; 
          case 2:
              setTimeout(() => {
                  this.$refs.grdDetail03.loadData(); 
              }, 1000);       
          break;                            
             
      }
    },

    onChangeField(obj) {
      switch (obj) {   
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.modelSearch1.P_TCO_COMPANY_PK
          ]);
          break; 
        case "lstBizCenter1":
          this.LG_GET_STORAGE_COMM2([
            this.modelSearch1.P_TCO_COMPANY_PK, this.modelSearch1.P_TAC_ABPL_PK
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
        this.modelSearch1.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];        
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
      // this.dataList.lstBizCenter1.unshift({ PK: "", TEXT: "All" });
      if (this.dataList.lstBizCenter1.length > 0) {
        this.modelSearch1.P_TAC_ABPL_PK = this.dataList.lstBizCenter1[0]["PK"];        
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
        this.modelSearch1.P_TLG_IN_STORAGE_PK = this.dataList.lstStorage1[0]["PK"];        
      }    
      //this.$refs.grdDetail01.reRender(); 
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['CS0018','CS0025'],  this.user.TCO_COMPANY_PK  );
      //this.lstServiceType= lstCommoncode[0];
      this.lstServiceCategory= lstCommoncode[1];        
    },
    /*NOTE: */
    onPopup(obj){    
      this.objClick = obj;
      switch(obj){        
        case 'CUSTOMER01': 
        case 'CUSTOMER02':         
          this.$refs.delitoDialog.dialogIsShow = true;
          break;      
      }
    },
    callBackData(item) {      
      if(item){    
        if (this.objClick == 'CUSTOMER01')
        {
          this.modelSearch1.P_CONSIGNOR_PK = item.PK;
          this.modelSearch1.P_CONSIGNOR = item.PARTNER_ID+" - "+item.PARTNER_NAME;                           
        }      
           
      }
    },

    onClearData(obj)
    {    
      switch (obj){
        case 'CUSTOMER01':
          this.modelSearch1.P_CONSIGNOR = "";
          this.modelSearch1.P_CONSIGNOR_PK = "";        
        break;
     
      }  
       
    },

     async onReport1() {
       if (!this._hasValue(this.modelSearch1.P_CONSIGNOR_PK))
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
          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch1.P_CONSIGNOR,
                          this.modelSearch1.P_CONSIGNOR_PK,
                          this.modelSearch1.P_STOCK_DATE_FROM,
                          this.modelSearch1.P_STOCK_DATE_TO,
                          this.modelSearch1.P_ITEM_SEARCH,
                          this.modelSearch1.P_SHOW_TYPE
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
                  { range: "A1:O3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch1.P_TAC_ABPL_PK]  },//header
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
