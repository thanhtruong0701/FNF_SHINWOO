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
                        <v-col md="4" class="pt-2">
                          <BaseSelect
                            :label="$t('company')"
                            v-model="modelSearch.P_TCO_COMPANY_PK"
                            :lstData="dataList.lstCompany1"
                            item-text="TEXT"
                            item-value="PK"                   
                          />                          
                        </v-col>
                        <v-col md="3" class="pt-2">
                          <BaseSelect
                            :label="$t('biz_center')"
                            v-model="modelSearch.P_TCO_BUSPLACE_PK"
                            :lstData="dataList.lstBizCenter1"
                            item-text="TEXT"
                            item-value="PK"                   
                          />                                
                        </v-col>
                        <v-col md="3" class="pt-0">
                          <BaseInput v-model="modelSearch.P_CONSIGNOR" :label="$t('consignor')"> :readonly="_hasValue(modelSearch.P_CONSIGNOR_PK)"
                            <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
                            </template>
                          </BaseInput>
                         
                        </v-col>                                                                   
                        <v-col md="2" class="pt-0" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport" />
                          </v-row>                                         
                        </v-col>                                          
                    </v-row>
                    <v-row class="pt-1" align="center" justify="space-between" >                                                 
                        <v-col md="2"  class="pt-0">
                          <BaseDatePicker v-model="modelSearch.P_RO_DATE_FROM" default :label="$t('date_from')"></BaseDatePicker>                                                                   
                        </v-col>     
                        <v-col md="2"  class="pt-0">
                          <BaseDatePicker v-model="modelSearch.P_RO_DATE_TO" default :label="$t('date_to')"></BaseDatePicker>                                                                     
                        </v-col>
                        <v-col md="2" class="pt-0">
                         <BaseInput v-model="modelSearch.P_ITEM" :label="$t('prod_name')"  />
                        </v-col>
                        <v-col md="2" class="pt-0">
                         
                        </v-col>                                                           
                        <v-col md="2" class="pt-0"> 
                                              
                        </v-col>   
                        <v-col md="2" class="pt-0" >  
                         <BaseSelect
                            :label="$t('list_report')"
                            v-model="fReports"
                            :lstData="dataList.lstReportList"
                            item-text="NAME"
                            item-value="CODE"           
                          />                                     
                        </v-col>                                               
                    </v-row>                                
                  </v-card>
                 
                </v-col>
              </v-row>    
              
              <v-row align="center" justify="space-between" class="pa-2" >
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="CW_SEL_CS80221_02"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @onRowPrepared="onRowPrepared"
                    @cellDblClick="onCellDbClick"
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TCO_BUSPLACE_PK,                      
                          this.modelSearch.P_CONSIGNOR,
                          this.modelSearch.P_CONSIGNOR_PK,                         
                          this.modelSearch.P_RO_DATE_FROM,
                          this.modelSearch.P_RO_DATE_TO,                          
                          this.modelSearch.P_ITEM                                             
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="dataList.headerGrid11" 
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
import viewdetaildialog from  '@/pages/CS/80/CS80221_POP01';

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
      lstReportList: [],
      headerGrid11: []
    },
    lstHeader01: [],
    
    fReports: "",
    selectedIndex01: 0,
    selectedTab: "1",
    CustomerType: "",
    returnRows: 0,   
    modelSearch:{
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",     
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_RO_DATE_FROM: "",
      P_RO_DATE_TO: "",
      P_ITEM: "",
    },
  
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    //this.initView();    
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    this.getReportList();
    this.getHeader01();
  },


  watch: {   
    "modelSearch.P_TCO_COMPANY_PK"(val)
    {
      this.onChangeField('lstCompany1');
    }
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
    }
  },
  methods: {
    onCellDbClick(_event) { 
        this.cellDblClickGrdDetail = _event;
        this.objClick = _event.column.dataField;
        console.log(_event);
        if (!this._hasValue(_event.data.TLG_IT_ITEM_PK))
        {
          return;
        }
         switch (_event.column.dataField) {
          case "I01":  
          case "I02":
          case "I03": 
          case "I04": 
          case "I05":
          case "O01": 
          case "O02": 
          case "O03":  
          case "O04": 
          case "O05": 

              this.$refs.refViewDetail01Dialog.modelSearch.P_TCO_COMPANY_PK = this.modelSearch.P_TCO_COMPANY_PK;
              this.$refs.refViewDetail01Dialog.modelSearch.P_TCO_BUSPLACE_PK = this.modelSearch.P_TCO_BUSPLACE_PK;
              this.$refs.refViewDetail01Dialog.modelSearch.P_CONSIGNOR_PK = this.modelSearch.P_CONSIGNOR_PK ;
              
              this.$refs.refViewDetail01Dialog.modelSearch.P_ITEM_PK = _event.data.TLG_IT_ITEM_PK  ;
              this.$refs.refViewDetail01Dialog.modelSearch.P_ITEM_SEARCH = _event.data.ITEM_NAME  ;
              this.$refs.refViewDetail01Dialog.modelSearch.P_WH_NAME = _event.data.WH_NAME  ;
              this.$refs.refViewDetail01Dialog.modelSearch.P_WH_PK = _event.data.WH_PK  ;
              this.$refs.refViewDetail01Dialog.modelSearch.P_PO_NO = _event.data.PO_NO ;
              this.$refs.refViewDetail01Dialog.modelSearch.P_REF_NO = _event.data.REF_NO ;
              this.$refs.refViewDetail01Dialog.modelSearch.P_STOCK_DATE_FROM = this.modelSearch.P_RO_DATE_FROM ;
              this.$refs.refViewDetail01Dialog.modelSearch.P_STOCK_DATE_TO = this.modelSearch.P_RO_DATE_TO ;
              this.$refs.refViewDetail01Dialog.modelSearch.P_IO_TYPE = _event.column.dataField ;
              this.$refs.refViewDetail01Dialog.modelSearch.P_IO_TYPE_NAME = _event.column.caption ;
            
              this.$refs.refViewDetail01Dialog.dialogIsShow = true;   
          break;
         }  

    }, 
    initView() {
        this.dataList.headerGrid11 = [              
            {dataField: 'WH_NAME',caption: this.$t('warehouse'), allowEditing: false, width: 150 },   
            {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false, width: 150 },   
            {dataField: 'REF_NO',caption: this.$t('reference_no'), allowEditing: false, width: 150, visible: this.isVisible },  
            {dataField: 'ITEM_NAME',caption: this.$t('product_name'), allowEditing: false, width: 250 },                    
            {dataField: 'STOCK_QTY',caption: this.$t('inv_on_hand'), allowEditing: false, width: 100, formatFloat: 2 },    
            {dataField: 'RATE',caption: this.$t('reconcilation'), allowEditing: false, width: 100, formatFloat: 2 },    
            {dataField: 'REMARK',caption: this.$t('product_name'), allowEditing: false, width: 100 },            
             {dataField: 'ZZZ',caption: '-', allowEditing: false },                                                          
          ];                           
    },
    processHeader(id) {      
        this.dataList.headerGrid11 = [
            {dataField: 'WH_NAME',caption: this.$t('warehouse'), allowEditing: false, width: 150 },   
            {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false, width: 150 },   
            {dataField: 'REF_NO',caption: this.$t('reference'), allowEditing: false, width: 150 },  
            {dataField: 'ITEM_NAME',caption: this.$t('product_name'), allowEditing: false, width: 250 },                 
        ];

        let fieldCaption1 = "";                
        let dataField = "";
        let fieldWidth = 100;                

        for (let i = 0; i< this.lstHeader01.length; i++)
        {
                              
            fieldCaption1 = this.lstHeader01[i]['FIELD_CAPTION1'];            
            dataField = this.lstHeader01[i]['FIELD_NAME'];

            if (this._hasValue(fieldCaption1))
            {
              this.dataList.headerGrid11.push(this.pushColumn(dataField, fieldCaption1,  fieldWidth, 0));                                                                            
            }
            
        }
         
      this.dataList.headerGrid11.push(this.pushColumn("STOCK_QTY", this.$t('inv_on_hand'),  100, 0));   
      this.dataList.headerGrid11.push(this.pushColumn("RATE", this.$t('reconcilation'),  100, 0));   
      this.dataList.headerGrid11.push(this.pushColumn("REMARK", this.$t('remark'),  100, -1));   

      this.$refs.grdDetail01.reRender();
      //this.$refs.grdDetail01.loadData();
      
    },   
    pushColumn(fieldName, fieldCaption1, fieldWidth, isNumber) {
        let col;
        if (isNumber >= 0)
        {
          col = {dataField: fieldName,caption: fieldCaption1, allowEditing: false, formatFloat: isNumber, width: fieldWidth  };      
        }
        else
        {
          col = {dataField: fieldName,caption: fieldCaption1, allowEditing: false, width: fieldWidth  };      
        }
        
        return col;
    },  


    onRowPrepared(e) {      
      // if(e.rowType === "data") {
      //   if(e.data.ISTOTAL === 1) {
      //     e.rowElement.style.fontWeight = "bold"
      //     e.rowElement.style.background = "#FFECD9";
      //   }
      // }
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
        //  this.$refs.grdDetail02.loadData();   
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
      }
    },
   async getHeader01(obj) {

        const  dso = {
          type: "process",
          updpro: "CW_SEL_CS80221_01",
          para: ['']
        };
        this.lstHeader01 = await this._dsoCall(dso, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader(obj);
        }

    },  
  /*NOTE: */
    async getReportList() {
      const dso = {
        type: "list",
        selpro: "CW_GET_REPORT_LIST_01",
        para: ["LGCM0050", "CS80221"] //type array[]
      };
      this.dataList.lstReportList = await this._dsoCall(dso, "select", false);      
      if (this.dataList.lstReportList.length > 0) {
        this.fReports = this.dataList.lstReportList[0].CODE;
      }
    },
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
        this.modelSearch.P_TCO_BUSPLACE_PK = this.dataList.lstBizCenter1[0]["PK"];        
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
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
        case 'ITEM':
          if (!this._hasValue(this.modelSearch.P_CONSIGNOR_PK))
           {
             this.showNotification("danger", this.$t("pls_choose_consignor_first"), "");
             return;
           }
           this.$refs.refPartnerItemDialog.dataGrid1 = [];
           this.$refs.refPartnerItemDialog.dataGrid2 = [];
           this.$refs.refPartnerItemDialog.P_TCO_BUSPARTNER_PK = this.modelSearch.P_CONSIGNOR_PK;
           this.$refs.refPartnerItemDialog.dialogIsShow = true;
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
        case 'ITEM':
          this.modelSearch.P_ITEM = "";
          this.modelSearch.P_ITEM_PK = "";        
        break;
      }  
       
    },

     async onReport() {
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
        let p_param = [
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TCO_BUSPLACE_PK,                      
                          this.modelSearch.P_CONSIGNOR,
                          this.modelSearch.P_CONSIGNOR_PK,
                          this.modelSearch.P_RO_DATE_FROM,
                          this.modelSearch.P_RO_DATE_TO,                          
                          this.modelSearch.P_ITEM
        ];
        let report_no = this.fReports;
        let report_path = "";
        let report_name = "";  
        let report_name_ext = "xlsx";                
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80221_01.xlsx"; 
            report_name = "rpt_CS80060_01." + report_name_ext; 

            excel = [
              //sheet1
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:O3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch.P_TCO_BUSPLACE_PK],imageColumns: ["COM_PIC"]  },//header
                  { range: "A4:O7", proc: "CW_RPT_CS80221_01_1", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 8, proc: "CW_RPT_CS80221_01_2", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true   } } 
                  }
                ],
              },
            ];

            break;
          }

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
