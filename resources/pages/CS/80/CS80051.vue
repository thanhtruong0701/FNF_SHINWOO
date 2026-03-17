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
                        <v-col md="1" class="pt-2">
                          <v-select
                              v-model="modelSearch.P_TR_TYPE"
                              :label="$t('tr_type')"
                              :items="dataList.lstTrType"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstTrType')"
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="1" class="pt-2">
                          <v-select
                              v-model="modelSearch.P_TRANS_TYPE"
                              :label="$t('tr_type')"
                              :items="dataList.lstTransType"
                              item-value="CODE"
                              item-text="NAME"
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="1" class="pt-2">
                          <v-select
                              v-model="modelSearch.P_TLG_IN_STORAGE_PK"
                              :label="$t('storage')"
                              :items="dataList.lstStorage1"
                              item-value="PK"
                              item-text="TEXT"
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="1" class="pt-2">
                          <v-text-field
                            v-model="modelSearch.P_LOCATION"
                            :label="$t('location')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                          />
                        </v-col>   
                        
                        <v-col md="2" class="pt-2">
                          <v-text-field
                            v-model="modelSearch.P_PALLET_NO"
                            :label="$t('pallet_no')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                          />
                        </v-col>                                         
                        <v-col md="2" class="pt-0" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport" v-show="false"  />
                          </v-row>                                         
                        </v-col>                                          
                      </v-row>
                     <v-row class="pt-1" align="center" justify="space-between" >                        
                       <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            :readonly="_hasValue(modelSearch.P_CONSIGNOR_PK)"
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
                            </template>
                           </v-text-field>
                        </v-col>    
                        <v-col md="2" class="pt-0">
                          <BaseSelect
                            :label="$t('partner_type')"
                            v-model="modelSearch.P_PARTNER_TYPE"
                            :lstData="dataList.lstPartnerType"
                            item-text="NAME"
                            item-value="CODE"
                            :readonly="_hasValue(modelSearch.P_CONSIGNOR_PK)"
                          />            
                        </v-col>                      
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
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_RESULT_NO"
                            :label="$t('Result_no')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                          />
                        </v-col>
                        <v-col md="1"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch.P_STOCK_DATE_FROM"
                                      :label="$t('stock_date_from')"
                                      @returnValue="modelSearch.P_STOCK_DATE_FROM = $event"      
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>     
                        <v-col md="1"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch.P_STOCK_DATE_TO"
                                      :label="$t('stock_date_to')"
                                      @returnValue="modelSearch.P_STOCK_DATE_TO = $event"      
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>                          
                        <v-col md="1" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_ITEM_SEARCH"
                            :label="$t('item')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                          />
                        </v-col> 
                                                                       
                        <v-col md="1" class="pt-2"  align="center">
                          <i style="color:red; ">{{$t('rows')}} : {{this.returnRows}}  </i>    
                        </v-col>                                                             
                     </v-row>                                                
                  </v-card>
                 
                </v-col>
              </v-row>  
          <BaseTabs>
            <BaseTab :name="$t('stock_detail')">              
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="CW_SEL_CS80051_1_NOCACHE"
                    upd_procedure=""                  
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                   
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TAC_ABPL_PK,
                          this.modelSearch.P_TLG_IN_STORAGE_PK,
                          this.modelSearch.P_LOCATION,
                          this.modelSearch.P_CONSIGNOR,
                          this.modelSearch.P_CONSIGNOR_PK,
                          this.modelSearch.P_RO_NO,
                          this.modelSearch.P_RESULT_NO,
                          this.modelSearch.P_ITEM_SEARCH,
                          this.modelSearch.P_PALLET_NO,
                          this.modelSearch.P_STOCK_DATE_FROM,
                          this.modelSearch.P_STOCK_DATE_TO ,
                          this.modelSearch.P_TR_TYPE,
                          this.modelSearch.P_TRANS_TYPE,
                          this.modelSearch.P_PARTNER_TYPE
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[  
                    {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' }, 
                    {dataField: 'BIZ_CENTER',caption: this.$t('biz_center'), allowEditing: false, visible: false },                                              
                    {dataField: 'STRG_NAME',caption: this.$t('storage_name'), allowEditing: false,  visible: false },                        
                    {dataField: 'TR_DATE2',caption: this.$t('tr_date'), allowEditing: false },
                    {dataField: 'TR_TYPE',caption: this.$t('tr_type'), allowEditing: false}, 
                    {dataField: 'TRANS_TYPE',caption: this.$t('trans_type'), allowEditing: false}, 
                    {dataField: 'SLIP_NO',caption: this.$t('slip_no'), allowEditing: false}, 
                    {dataField: 'PARTNER_NAME',caption: this.$t('partner_name'), allowEditing: false },  
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },                                        
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },
                    {dataField: 'UOM',caption: this.$t('unit'), allowEditing: false },
                    {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                    {dataField: 'P_COUNT',caption: this.$t('count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 , summaryType: 'sum'},
                    {dataField: 'QTY',caption: this.$t('qty_kg'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM3 , summaryType: 'sum'},
                    {dataField: 'PALLET_NO',caption: this.$t('pallet_no'), allowEditing: false },
                    {dataField: 'PARENT_PALLET_NO',caption: this.$t('parent_pallet_no'), allowEditing: false },
                    {dataField: 'LOCATION_NAME',caption: this.$t('location_name'), allowEditing: false }, 
                    {dataField: 'STORAGE_TYPE',caption: this.$t('location_type'), allowEditing: false }, 
                    {dataField: 'INPUT_DATE',caption: this.$t('input_date'), allowEditing: false,visible: false } ,
                    {dataField: 'EXECUTION_DATE',caption: this.$t('execution_date'), allowEditing: false, visible: false } ,
                    {dataField: 'EXPIRE_DATE2',caption: this.$t('expire_date'), allowEditing: false }    ,      
                    {dataField: 'CRT_BY',caption: this.$t('user_id'), allowEditing: false }, 
                    {dataField: 'DESCRIPTION',caption: this.$t('description'), allowEditing: false }                                      
                  ]"                        
                  />
                </v-col>
              </v-row>
            </BaseTab>
            <BaseTab :name="$t('stock_summary')">              
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail02"                   
                    sel_procedure="CW_SEL_CS80051_2_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                   
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TAC_ABPL_PK,
                          this.modelSearch.P_TLG_IN_STORAGE_PK,
                          this.modelSearch.P_LOCATION,
                          this.modelSearch.P_CONSIGNOR,
                          this.modelSearch.P_CONSIGNOR_PK,
                          this.modelSearch.P_RO_NO,
                          this.modelSearch.P_RESULT_NO,
                          this.modelSearch.P_ITEM_SEARCH,
                          this.modelSearch.P_PALLET_NO,
                          this.modelSearch.P_STOCK_DATE_FROM,
                          this.modelSearch.P_STOCK_DATE_TO ,
                          this.modelSearch.P_TR_TYPE,
                          this.modelSearch.P_TRANS_TYPE,
                          this.modelSearch.P_PARTNER_TYPE
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[  
                    {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' },                                         
                    {dataField: 'TR_DATE2',caption: this.$t('tr_date'), allowEditing: false },
                    {dataField: 'TR_TYPE',caption: this.$t('tr_type'), allowEditing: false}, 
                    {dataField: 'TRANS_TYPE',caption: this.$t('trans_type'), allowEditing: false}, 
                    {dataField: 'SLIP_NO',caption: this.$t('slip_no'), allowEditing: false}, 
                    {dataField: 'PARTNER_NAME',caption: this.$t('partner_name'), allowEditing: false },  
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },                                        
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },
                    {dataField: 'UOM',caption: this.$t('unit'), allowEditing: false },
                    {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                    {dataField: 'P_COUNT',caption: this.$t('count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 , summaryType: 'sum'},
                    {dataField: 'QTY',caption: this.$t('qty_kg'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM3 , summaryType: 'sum'},                   
                    {dataField: 'EXPIRE_DATE2',caption: this.$t('expire_date'), allowEditing: false }  
                                                                                 
                  ]"                        
                  />
                </v-col>
              </v-row>
            </BaseTab>
          </BaseTabs>  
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
      lstTrType:[],
      lstTransType:[],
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
      P_TR_TYPE: "",
      P_TRANS_TYPE: "",
      P_PARTNER_TYPE: ""      
    },
  
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    this.dataList.lstTrType = [{PK: 'IN', TEXT: this.$t('in')}, {PK: 'OUT', TEXT: this.$t('out')}, {PK: '', TEXT: this.$t('all')}];
    this.modelSearch.P_TR_TYPE = '';
    this.getTransList();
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
    }
  },
  methods: {
    async getPartnerTypeList() {
      this.dataList.lstPartnerType = await this._getCommonCodePar('CODC0010', '1');
      this.dataList.lstPartnerType.unshift({CODE: '', NAME: this.$t('all')});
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
          this.$refs.grdDetail01.loadData();        
          this.$refs.grdDetail02.loadData();        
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
        case "lstTrType":
          this.getTransList();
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
    async getTransList() {
      const dso = {
        type: "list",
        selpro: "CW_GET_TRANS_LIST_01",
        para: ["CS0026", this.modelSearch.P_TR_TYPE ] //type array[]
      };
      this.dataList.lstTransType = await this._dsoCall(dso, "select", false); 
      this.dataList.lstTransType.unshift({ CODE: "", NAME: "All" });     
      if (this.dataList.lstTransType.length > 0) {
        this.modelSearch.P_TRANS_TYPE = "";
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
                          this.modelSearch.P_TAC_ABPL_PK,
                          this.modelSearch.P_TLG_IN_STORAGE_PK,
                          this.modelSearch.P_LOCATION,
                          this.modelSearch.P_CONSIGNOR,
                          this.modelSearch.P_CONSIGNOR_PK,
                          this.modelSearch.P_RO_NO,
                          this.modelSearch.P_RESULT_NO,
                          this.modelSearch.P_ITEM_SEARCH,
                          this.modelSearch.P_PALLET_NO,
                          this.modelSearch.P_STOCK_DATE_FROM,
                          this.modelSearch.P_STOCK_DATE_TO ,
                          this.modelSearch.P_TR_TYPE,
                          this.modelSearch.P_TRANS_TYPE,
                          this.modelSearch.P_PARTNER_TYPE 
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";  
        let report_name_ext = "pdf";                
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80051_01.xlsx"; 
            report_name = "rpt_CS80051_01." + report_name_ext; 


            excel = [
              //sheet1
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:K3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch.P_TAC_ABPL_PK],imageColumns: ["COM_PIC"]  },//header
                  { range: "A6:K6", proc: "CW_RPT_CS80051_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 9, proc: "CW_RPT_CS80051_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"],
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
