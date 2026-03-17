<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>     
      <v-col md="12" class="pa-1">       
        <v-row class="px-3 py-0" align="center" justify="space-between" >
                  <v-tabs
                    dark
                    background-color="primary-gradient"
                    class="mb-2"
                    height="35"
                    show-arrows
                    v-model="selectedIndex01"
                    slider-color="white"
                    slider-size="5"
                  >
                    <v-tab>{{ $t("box_weight_stock") }} </v-tab>                                        
                  </v-tabs>
        </v-row>  
        <v-row align="center" justify="space-between" class="pa-1" v-show="selectedIndex01 == 0" >  
          <v-col md="12">
          
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="4" class="pt-2">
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
                              v-model="modelSearch.P_TCO_BUSPLACE_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstBizCenter1')"
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="4" class="pt-0">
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
                        <v-col md="2" class="pt-0" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport" />
                          </v-row>                                         
                        </v-col>                                          
                    </v-row>
                    <v-row class="pt-1" align="center" justify="space-between" >                        
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_RO_NO"
                            :label="$t('ro_no')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                          />
                        </v-col>     
                        <v-col md="1"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch.P_RO_DATE_FROM"
                                      :label="$t('ro_date_from')"
                                      @returnValue="modelSearch.P_RO_DATE_FROM = $event"      
                                      placeholder=" "
                                      :isClearable="true"
                                      :defaultType="''"
                              ></date-picker>                                               
                        </v-col>     
                        <v-col md="1"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch.P_RO_DATE_TO"
                                      :label="$t('ro_date_to')"
                                      @returnValue="modelSearch.P_RO_DATE_TO = $event"      
                                      placeholder=" "
                                      :isClearable="true"
                                      :defaultType="''"
                              ></date-picker>                                               
                        </v-col>
                         <v-col md="2" class="pt-0">
                          <v-select
                              v-model="modelSearch.P_STOCK_QTY_OPT"
                              :label="$t('stock_qty_option')"
                              :items="dataList.lstStockQtyOption"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstBizCenter1')"
                              dense
                              hide-details
                          />
                        </v-col>
                         <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_ITEM"
                            :label="$t('item')"                   
                            :readonly="_hasValue(modelSearch.P_ITEM_PK)"
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('ITEM')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('ITEM')" />
                            </template>
                           </v-text-field>
                        </v-col>                                                           
                        <v-col md="2" class="pt-0"> 
                          <date-picker
                                      :inputValue="modelSearch.P_STOCK_DATE"
                                      :label="$t('stock_date')"
                                      @returnValue="modelSearch.P_STOCK_DATE = $event"      
                                      placeholder=" "
                                      :isClearable="true"
                                      :defaultType="''"
                              ></date-picker>                               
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
                        
              <v-row align="center" justify="space-between" >
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="CW_SEL_CS80211_01_1_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @onRowPrepared="onRowPrepared"
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TCO_BUSPLACE_PK,                      
                          this.modelSearch.P_CONSIGNOR,
                          this.modelSearch.P_CONSIGNOR_PK,
                          this.modelSearch.P_RO_NO,
                          this.modelSearch.P_RO_DATE_FROM,
                          this.modelSearch.P_RO_DATE_TO,                          
                          this.modelSearch.P_ITEM,
                          this.modelSearch.P_ITEM_PK ,
                          this.modelSearch.P_STOCK_QTY_OPT,
                          this.modelSearch.P_STOCK_DATE                                                
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[                                    
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },      
                    {dataField: 'RO_DATE',caption: this.$t('ro_date'), allowEditing: false },                                  
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },                   
                    {dataField: 'MANUFACT_DATE',caption: this.$t('production_date'), allowEditing: true },    
                    {dataField: 'EXPIRE_DATE',caption: this.$t('expire_date'), allowEditing: false }    , 
                    {dataField: 'LOCATION_ID',caption: this.$t('location_id'), allowEditing: false },
                    {dataField: 'PALLET_NO',caption: this.$t('pallet_id'), allowEditing: false },
                    {dataField: 'WEIGHT_UNIT',caption: this.$t('weight_unit'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1, visible: false },
                    {dataField: 'CARTON_QTY',caption: this.$t('carton'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },  
                    {dataField: 'BOX_QTY',caption: this.$t('weight'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 }
                  ]"                        
                  />  
                </v-col>
              </v-row>

                             
          </v-col>
        </v-row>
      </v-col>
    </v-row>    
       
    <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
    <partner-item-dialog ref="refPartnerItemDialog"  @callBackData="callBackPartnerItem" />
  </v-container>
</template>

<script>

import PartnerDialog from '@/components/dialog/CWPartnerDialog';
import PartnerItemDialog from '@/pages/CS/10/CS10040_POP01';

export default {
  layout: "default",
  middleware: "user",

  components: {
    PartnerDialog,
    PartnerItemDialog
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstStorage1: [],  
      lstStockQtyOption:[{PK: "1", TEXT: ">0"}, {PK: "0", TEXT: "=0"}, {PK: "", TEXT: "All"}],
      lstReportList: [],
    },

    
    fReports: "",
    selectedIndex01: 0,
    selectedTab: "1",
    CustomerType: "",
    returnRows: 0,   
    modelSearch:{
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_TLG_IN_STORAGE_PK: "",
      P_LOCATION: "",      
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_RO_NO: "",
      P_RESULT_NO: "",
      P_PALLET_NO: "",
      P_RO_DATE_FROM: "",
      P_RO_DATE_TO: "",
      P_ITEM: "",
      P_ITEM_PK: "",    
      P_STOCK_QTY_OPT: "1",
      P_STOCK_DATE: ""
    },
  
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    this.getReportList();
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
      return this.windowHeight * 0.67;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  methods: {
    onRowPrepared(e) {      
      if(e.rowType === "data") {
        if(e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFECD9";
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
         // this.$refs.grdDetail02.loadData();   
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
            this.modelSearch.P_TCO_COMPANY_PK, this.modelSearch.P_TCO_BUSPLACE_PK
          ]);
          break;          
      }
    },

  /*NOTE: */
    async getReportList() {
      const dso = {
        type: "list",
        selpro: "CW_GET_REPORT_LIST_01",
        para: ["LGCM0050", "CS80211"] //type array[]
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

     callBackPartnerItem(objData) {
      if (objData) {
        let item_pk = '';
        let item_code = '';
        for(let i = objData.length -1 ; i >= 0; i--  )
        {           
           item_pk += objData[i].TLG_IT_ITEM_PK + ',';
           item_code += objData[i].ITEM_CODE + ',';           
        }  
        this.modelSearch.P_ITEM_PK =  item_pk;     
        this.modelSearch.P_ITEM =  item_code;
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
                          this.modelSearch.P_RO_NO,
                          this.modelSearch.P_RO_DATE_FROM,
                          this.modelSearch.P_RO_DATE_TO,                          
                          this.modelSearch.P_ITEM,
                          this.modelSearch.P_ITEM_PK,
                          this.modelSearch.P_STOCK_QTY_OPT,
                          this.modelSearch.P_STOCK_DATE

        ];
        let report_no = this.fReports;
        let report_path = "";
        let report_name = "";  
        let report_name_ext = "pdf";                
        let excel = [];


        switch(report_no) { 
         
          case "01": {
            report_name_ext = "xlsx";
            report_path = "report/CS/80/rpt_CS80211_01.xlsx"; 
            report_name = "rpt_CS80211_01." + report_name_ext; 

            excel = [
              //sheet1
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:Y3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch.P_TCO_BUSPLACE_PK],imageColumns: ["COM_PIC"]  },//header
                  { range: "A6:Y10", proc: "CW_RPT_CS80211_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [{
                startRow: 14,
                proc: "CW_RPT_CS80211_01_2_NOCACHE",
                params: [...p_param],
                stringColumns: ["ITEM_CODE", "ITEM_NAME"],
                subStyle: {
                  font: {
                    bold: true,
                  },
                  fill: {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: {
                      argb: 'FFE599'
                    },
                    bgColor: {
                      argb: 'FFE599'
                    }
                  }
                }
              }],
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
