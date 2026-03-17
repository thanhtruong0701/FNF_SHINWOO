<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <BaseTabs>
    <BaseTab :name="$t('clearance_inquiry')">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="2" class="pt-2">
                          <BaseSelect :label="$t('company')" v-model="modelSearch1.P_TCO_COMPANY_PK" :lstData="dataList.lstCompany1" item-text="TEXT"  item-value="PK"  @change="onChangeField('lstCompany1')"  />                           
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <BaseSelect :label="$t('biz_center')" v-model="modelSearch1.P_TCO_BUSPLACE_PK" :lstData="dataList.lstBizCenter1" item-text="TEXT"  item-value="PK"   />                           
                        </v-col>
                        <v-col md="3" class="pt-2">
                          <BaseInput v-model="modelSearch1.P_CONSIGNOR" :label="$t('consignor')" >       
                        @keyPressEnter="onClickButton('btnSearch1')" 
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
                            </template>
                          </BaseInput>
                        </v-col>      
                        
                                                                        
                        <v-col md="5" class="pt-2" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch1')"/>
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport1" v-show="false" />                          
                          </v-row>                                         
                        </v-col>                                          
                    </v-row>
                    <v-row class="pt-1" align="center" justify="space-between" >                       
                         
                        <v-col md="1"  class="pt-0">
                          <BaseDatePicker v-model="modelSearch1.P_RO_FROM_DT" :label="$t('ro_date_from')" start />                                                                        
                        </v-col>  
                        <v-col md="1"  class="pt-0">
                          <BaseDatePicker v-model="modelSearch1.P_RO_TO_DT" :label="$t('ro_date_to')" default />                                                                        
                        </v-col>   
                        <v-col md="1"  class="pt-0">
                          <BaseDatePicker v-model="modelSearch1.P_CLEARANCE_FROM_DT" :label="$t('clearance_date_from')"   />                                                                        
                        </v-col>  
                        <v-col md="1"  class="pt-0">
                          <BaseDatePicker v-model="modelSearch1.P_CLEARANCE_TO_DT" :label="$t('clearance_date_to')"  />                                                                        
                        </v-col>  
                        <v-col md="2" class="pt-0">
                           <BaseInput v-model="modelSearch1.P_RO_NO" :label="$t('ro_no')" @keyPressEnter="onClickButton('btnSearch1')" />                          
                        </v-col>      
                         <v-col md="2" class="pt-0">
                           <BaseInput v-model="modelSearch1.P_CLEARANCE_NO" :label="$t('clearance_no')" @keyPressEnter="onClickButton('btnSearch1')" />                          
                        </v-col>     
                        <v-col md="2" class="pt-0">
                           <BaseInput v-model="modelSearch1.P_ITEM_SEARCH" :label="$t('item')" @keyPressEnter="onClickButton('btnSearch1')" />                          
                        </v-col>  
                        <v-col md="2" class="pt-0">
                          <BaseSelect :label="$t('show_data_type')" v-model="modelSearch1.P_SHOW_TYPE" :lstData="dataList.lstShowType1" item-text="TEXT"  item-value="PK"   />                                     
                        </v-col>                                                                                   
                    </v-row>                                
                  </v-card>
                 
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="CW_SEL_CS30210_1"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @onRowPrepared="onRowPrepared"
                   
                    :filter_paras="[
                      this.modelSearch1.P_TCO_COMPANY_PK,
                      this.modelSearch1.P_TCO_BUSPLACE_PK,
                      this.modelSearch1.P_CONSIGNOR,
                      this.modelSearch1.P_CONSIGNOR_PK,
                      this.modelSearch1.P_RO_NO,
                      this.modelSearch1.P_RO_FROM_DT,
                      this.modelSearch1.P_RO_TO_DT,
                      this.modelSearch1.P_ITEM_SEARCH,
                      this.modelSearch1.P_CLEARANCE_FROM_DT,
                      this.modelSearch1.P_CLEARANCE_TO_DT,
                      this.modelSearch1.P_CLEARANCE_NO,
                      this.modelSearch1.P_SHOW_TYPE,
                                                  
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="headers1"                        
                  />
                </v-col>
              </v-row>
    </BaseTab>
    
  </BaseTabs>  
       
    <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
     
  </v-container>
</template>

<script>

import PartnerDialog from '@/components/dialog/CWPartnerDialog';


export default {
  layout: "default",
  middleware: "user",

  components: {
    PartnerDialog
  },
  data: () => ({
    
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstStorage1: [],  
      selectList:[],
      selectedDatas:[],
      lstShowType1: [],
      lstShowType2: [],
      lstStorageType: []
    },
    selectedTab: "1",
    CustomerType: "",
    returnRows1: 0, 
      
    modelSearch1:{
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_RO_NO: "",
      P_RO_FROM_DT: "",
      P_RO_TO_DT: "",
      P_ITEM_SEARCH: "",
      P_CLEARANCE_FROM_DT: "",
      P_CLEARANCE_TO_DT: "",
      P_CLEARANCE_NO: "",
      P_SHOW_TYPE: "",  
    },
   
  
    objClick: "",
   
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    this.dataList.lstShowType1 = [{PK: "1", TEXT: this.$t("all_detail")}, {PK: "2", TEXT: this.$t("Consignor_Category") }, {PK: "3", TEXT: this.$t("Consignor") }]; 
    this.modelSearch1.P_SHOW_TYPE = "1";
    //this.dataList.lstStorageType = [{PK: "", TEXT: this.$t('all')},{PK: "MAN", TEXT: this.$t('manual')}, {PK: "AUTO", TEXT: this.$t('auto')}];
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
                 
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false}, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name') , allowEditing: false }, 
                    {dataField: 'RO_NO',caption: this.$t('ro_no') , allowEditing: false },                    
                    {dataField: 'CLEARANCE_DT',caption: this.$t('clearance_dt') , allowEditing: false, dataType: 'date' },   
                    {dataField: 'CLEARANCE_NO',caption: this.$t('clearance_no') , allowEditing: false },                         
                    {
                      caption: this.$t("begin_qty"),
                      alignment: "center",
                      columns: [                        
                        {dataField: 'BEGIN_CNT',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'BEGIN_QTY_KQ',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'BEGIN_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 }      
                      ],
                    },
                    {
                      caption: this.$t("in_qty"),
                      alignment: "center",
                      columns: [                      
                        {dataField: 'IN_CNT',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'IN_QTY_KQ',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'IN_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 }        
                      ],
                    },
                    {
                      caption: this.$t("clearance_qty"),
                      alignment: "center",
                      columns: [                    
                        {dataField: 'CLEARANCE_CNT',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'CLEARANCE_QTY_KQ',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 } ,
                        {dataField: 'CLEARANCE_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 }        
                      ],
                    },
                    {
                      caption: this.$t("balance_qty"),
                      alignment: "center",
                      columns: [                       
                        {dataField: 'BALANCE_CNT',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'BALANCE_QTY_KQ',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'BALANCE_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 }         
                      ],
                    }              
                                                                                
                  ];
    },

  },
  methods: {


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
      
        else if(e.data.ISTOTAL === 1 && e.data.ORDERS === 4) 
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFFF00";// "#C0F40D";
        }
      }
    },
  
    onAfterLoad()
    {
     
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
    onClickButton(obj) {
      switch (obj) {
         case "btnProcess":         
          this.onProcess();        
          break;   
        case "btnSearch1":
          // if (!this._hasValue(this.modelSearch1.P_CONSIGNOR_PK))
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
        case "btnSearch2":
          if (!this._hasValue(this.modelSearch2.P_CONSIGNOR_PK) && this.modelSearch2.P_SHOW_TYPE != '3' )
          {
            this.showNotification(
                  "danger",
                  this.$t("please_select_one_consignor"),
                  "",
                  4000
                );
            return;
          }
          this.$refs.grdDetail02.loadData();        
          break;      
        case "btnSearch3":
          // if (!this._hasValue(this.modelSearch3.P_CONSIGNOR_PK))
          // {
          //   this.showNotification(
          //         "danger",
          //         this.$t("please_select_one_consignor"),
          //         "",
          //         4000
          //       );
          //   return;
          // }
          this.$refs.grdDetail03.loadData();        
          break; 
        case "btnSearch4":
          this.$refs.grdDetail04.loadData();        
          break; 
        case "btnSearch5":
          this.$refs.grdDetail05.loadData();        
          break;                                                              
        case "btnSearch6":
          this.$refs.grdDetail06.loadData();        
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
            this.modelSearch1.P_TCO_COMPANY_PK
          ]);
          break; 
        case "lstBizCenter1":
          this.LG_GET_STORAGE_COMM2([
            this.modelSearch1.P_TCO_COMPANY_PK, this.modelSearch1.P_TCO_BUSPLACE_PK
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
      //this.dataList.lstBizCenter1.unshift({ PK: "", TEXT: "All" });
      if (this.dataList.lstBizCenter1.length > 0) {
        this.modelSearch1.P_TCO_BUSPLACE_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
     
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
        case 'CUSTOMER02': 
        case 'CUSTOMER03': 
        case 'CUSTOMER04':        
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

    async onReport1_1() {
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
                          this.modelSearch1.P_TCO_BUSPLACE_PK,                      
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
        let report_name_ext = "xlsx";                  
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
                  { range: "A1:O3", proc: "CW_RPT_COMPANY_INFO", params: [this.modelSearch1.P_TCO_COMPANY_PK]  },//header
                  { range: "A6:O7", proc: "CW_RPT_CS80070_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 10, proc: "CW_RPT_CS80070v2_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true, name: 'Arial', family: 4,  }, fill: {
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
                          this.modelSearch1.P_TCO_BUSPLACE_PK,                      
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
                  { range: "A1:O3", proc: "CW_RPT_COMPANY_INFO", params: [this.modelSearch1.P_TCO_COMPANY_PK]  },//header
                  { range: "A6:O7", proc: "CW_RPT_CS80070_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 10, proc: "CW_RPT_CS80070v2_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true, name: 'Arial', family: 4, }, fill: {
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


     async onReport2() {
       if (!this._hasValue(this.modelSearch2.P_CONSIGNOR_PK))
       {
         this.showNotification(
              "danger",
              this.$t("please_select_one_consignor"),
              "",
              4000
            );
         return;
       }
        let p_param = [
          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TCO_BUSPLACE_PK,                      
                          this.modelSearch2.P_CONSIGNOR,
                          this.modelSearch2.P_CONSIGNOR_PK,
                          this.modelSearch2.P_STOCK_DATE_FROM,
                          this.modelSearch2.P_STOCK_DATE_TO,
                          this.modelSearch2.P_ITEM_SEARCH
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";
        let report_name_ext = "pdf";                  
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80070_02.xlsx"; 
            report_name = "rpt_CS80070_02." + report_name_ext; 
            excel = [
              //sheet1 
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:O3", proc: "CW_RPT_COMPANY_INFO", params: [this.modelSearch1.P_TCO_COMPANY_PK]  },//header
                  { range: "A6:O7", proc: "CW_RPT_CS80070V2_02_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 10, proc: "CW_RPT_CS80070v2_02_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true, name: 'Arial', family: 4,}, fill: {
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
      async onReport2_1() {
       if (!this._hasValue(this.modelSearch2.P_CONSIGNOR_PK))
       {
         this.showNotification(
              "danger",
              this.$t("please_select_one_consignor"),
              "",
              4000
            );
         return;
       }
        let p_param = [
          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TCO_BUSPLACE_PK,                      
                          this.modelSearch2.P_CONSIGNOR,
                          this.modelSearch2.P_CONSIGNOR_PK,
                          this.modelSearch2.P_STOCK_DATE_FROM,
                          this.modelSearch2.P_STOCK_DATE_TO,
                          this.modelSearch2.P_ITEM_SEARCH
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";
        let report_name_ext = "xlsx";                  
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80070_02.xlsx"; 
            report_name = "rpt_CS80070_02." + report_name_ext; 
            excel = [
              //sheet1 
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:O3", proc: "CW_RPT_COMPANY_INFO", params: [this.modelSearch1.P_TCO_COMPANY_PK]  },//header
                  { range: "A6:O7", proc: "CW_RPT_CS80070V2_02_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 10, proc: "CW_RPT_CS80070v2_02_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true, name: 'Arial', family: 4, }, fill: {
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
