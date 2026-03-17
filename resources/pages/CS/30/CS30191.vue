<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>     
      <v-col md="12" class="pa-1">       
        <v-row no-gutters>
          <v-col md="6">
            <v-card class="pa-2 pt-0"  >
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                                 
                     <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="12" class="pt-2">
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
                                                             
                     </v-row>
                     <v-row class="pt-1" align="center" justify="space-between" >                      
                        <v-col md="12" class="pt-0">
                          <v-select
                              v-model="modelSearch.P_TAC_ABPL_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              dense
                              hide-details
                          />
                        </v-col>
                                                                                     
                     </v-row>
                      <v-row align="center" justify="space-between" >  
                       <v-col md="8" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                          />
                        </v-col>  
                        <v-col md="4" class="pt-0">
                          <v-select                
                            :label="$t('partner_type')"
                            v-model="modelSearch.P_PARTNER_TYPE"                   
                            item-value="CODE"
                            item-text="NAME"
                            :items="dataList.lstPartnerType01"               
                            dense
                            
                            hide-details

                          />
                        </v-col> 
                    
                     </v-row> 
                     <v-row class="pt-0" align="center" justify="space-between" >                                               
                        <v-col md="4" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_RO_NO"
                            :label="$t('ro_no')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                          />
                        </v-col>  
                        <v-col md="4"  class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_CONTAINER_NO"
                            :label="$t('truck_container_no')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                          />                                            
                        </v-col>
                        <v-col md="2"  class="pt-0">
                            <v-select
                              v-model="modelSearch.P_INCOME_STATUS"
                              :label="$t('incoming_status')"
                              :items="dataList.lstIncomeStatus"
                              item-value="CODE"
                              item-text="NAME"
                              dense
                              
                              hide-details
                          />
                        </v-col>                                                      
                        <v-col md="2"  class="pt-0">
                            <v-select
                              v-model="modelSearch.P_CLOSE_YN"
                              :label="$t('close_yn')"
                              :items="dataList.lstClosingYN"
                              item-value="CODE"
                              item-text="NAME"
                              dense
                              
                              hide-details
                          />
                        </v-col>                                        
                     </v-row>           
                     <v-row class="pt-0" align="center" justify="space-between" >                                               
                        <v-col md="4"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch.P_RO_DATE_FR"
                                      :label="$t('ro_date_from')"
                                      @returnValue="modelSearch.P_RO_DATE_FR = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>
                        <v-col md="4"  class="pt-0">
                            <date-picker
                                      :inputValue="modelSearch.P_RO_DATE_TO"
                                      :label="$t('ro_date_to')"
                                      @returnValue="modelSearch.P_RO_DATE_TO = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                                          
                        </v-col>  
                         <v-col md="4" class="pt-0" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>                           
                          </v-row>                                         
                        </v-col>                                   
                     </v-row>                                                                              
                </v-col>
              </v-row>    
             
              <v-row align="center" justify="space-between" class="pa-1">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="CW_SEL_CS30190_1_NOCACHE"
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight1"                                        
                     @cellDblClick="onCellDbClick"
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TAC_ABPL_PK,  
                          this.modelSearch.P_CONSIGNOR,
                          this.modelSearch.P_PARTNER_TYPE,                                
                          this.modelSearch.P_RO_NO,
                          this.modelSearch.P_CONTAINER_NO,
                          this.modelSearch.P_INCOME_STATUS,  
                          this.modelSearch.P_CLOSE_YN,   
                          this.modelSearch.P_RO_DATE_FR,
                          this.modelSearch.P_RO_DATE_TO                      
                                                 
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="header0"          
                  />
                </v-col>
              </v-row>
            </v-card>                      
          </v-col>
          <v-col md="6">
            <v-card class="pa-2 pt-0"   >
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                                  
                    <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="4" class="pt-2">
                          <v-text-field
                            v-model="modelSearch.P_INF_RO_NO"
                            :label="$t('ro_no')"                   
                            readonly
                            dense
                            hide-details
                          />
                        </v-col>  
                        <v-col md="4" class="pt-2">
                          <v-text-field
                            v-model="modelSearch.P_INF_RO_DATE"
                            :label="$t('ro_date')"                   
                            readonly
                            dense
                            hide-details
                          />
                        </v-col>  
                        <v-col md="4" class="pt-2">
                          <v-text-field
                            v-model="modelSearch.P_INF_TRUCK_NO"
                            :label="$t('truck_container_no')"                   
                            readonly
                            dense
                            hide-details
                          />
                        </v-col>                                                                                                                                    
                    </v-row>                 
                    <v-row class="pt-1" align="center" justify="space-between" >
                       
                        <v-col md="3" class="pt-2">
                          <v-text-field
                            v-model="modelSearch.P_INF_INCOME_STATUS"
                            :label="$t('incoming_status')"                   
                            readonly
                            dense
                            hide-details
                          />
                        </v-col>  
                        <v-col md="3" class="pt-2">
                          <v-text-field
                            v-model="modelSearch.P_INF_CLOSE_YN"
                            :label="$t('close_yn')"                   
                            readonly
                            dense
                            hide-details
                          />
                        </v-col>                                             
                        <v-col md="3" class="pt-2" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">                          
                            <BaseButton icon_type="process" :btn_text="$t('closing_ro')" :disabled="modelSearch.P_INF_CLOSE_YN == 'Y'"  @onclick="onClickButton('btnProcess')"  />                          
                          </v-row>                                         
                        </v-col>  
                        <v-col md="3" class="pt-2" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">                          
                            <BaseButton icon_type="process" :btn_text="$t('un_closing_ro')" :disabled="modelSearch.P_INF_CLOSE_YN == 'N'"  @onclick="onClickButton('btnProcess')"  />                          
                          </v-row>                                         
                        </v-col>                                        
                      </v-row>   
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail02"                   
                    sel_procedure="CW_SEL_CS30190_2_NOCACHE"
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight2"
                    @onRowPrepared="onRowPrepared"
                    :filter_paras="[
                          this.modelSearch.PK                                              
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
       
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>

    
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";


export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    'date-control': DateControlPicker,
    DataGridView,
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstPartnerType01: [],
      lstIncomeStatus: [],
      lstClosingYN: [],
      selectList:[],
      selectedDatas:[]
    },
    selectedTab: "1",
 
    chkCheckAll1: false,
    returnRows: 0,   
    
    modelSearch:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",
      P_CONSIGNOR: "",     
      P_RO_DATE_FR: "",
      P_RO_DATE_TO: "",
      P_RO_NO: "",
      P_INCOME_STATUS: "",
      P_CONTAINER_NO: "",
      P_PARTNER_TYPE: "",
      PK: "",   
      P_INF_RO_NO: "",
      P_INF_RO_DATE: "",
      P_INF_TRUCK_NO: "",
      P_INF_INCOME_STATUS: "",
      P_CLOSE_YN: "",
      P_INF_CLOSE_YN: ""
    },
   
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    this.getListCodes();
    
  },

  

  watch: { 
  },
  mounted() {
  this.dataList.lstClosingYN = [{CODE: "", NAME: "All"},{CODE: "Y", NAME: "Y"}, {CODE: "N", NAME: "N"}];
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
     limitHeight() {
      return this.windowHeight - 200;
    },
    limitHeight1() {
      return this.windowHeight - 390;
    },
     limitHeight2() {
      return this.windowHeight - 210;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    },
    header0() {
        return [  
                    {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' },                     
                    {dataField: 'PARTNER_ID',caption: this.$t('consignor_code'), visible:false, allowEditing: false }, 
                    {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false }, 
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },   
                    {dataField: 'RO_DATE2',caption: this.$t('ro_date'), allowEditing: false },                          
                    {dataField: 'TRUCK_NO',caption: this.$t('truck_container_no'), allowEditing: false },                     
                    {
                      caption: this.$t("in"),
                      alignment: "center",
                      columns: [
                        {dataField: 'IN_P_COUNT',caption: this.$t('cnt'), allowEditing: false, formatFloat:'0' },
                        {dataField: 'IN_QTY',caption: this.$t('qty'), allowEditing: false, formatFloat:'0' },
                      ]
                    },
                    {
                      caption: this.$t("out"),
                      alignment: "center",
                      columns: [
                        {dataField: 'OUT_P_COUNT',caption: this.$t('cnt'), allowEditing: false, formatFloat:'0' },
                     {dataField: 'OUT_QTY',caption: this.$t('qty'), allowEditing: false, formatFloat:'0' },
                      ]
                    },
                    {
                      caption: this.$t("balance"),
                      alignment: "center",
                      columns: [
                        {dataField: 'BAL_P_COUNT',caption: this.$t('cnt'), allowEditing: false, formatFloat:'0' },
                        {dataField: 'BAL_QTY',caption: this.$t('qty'), allowEditing: false, formatFloat:'0' },
                      ]
                    },
                    {dataField: 'CLOSE_YN',caption: this.$t('close_yn'), allowEditing: false }, 
                    {dataField: 'CLOSE_BY',caption: this.$t('close_by'), allowEditing: false }, 
                    {dataField: 'INCOME_STATUS',caption: this.$t('incoming_status'), allowEditing: false },                                                                   
                  ]
    },                                
      headers() {
      return [  
                   
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false}, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name') , allowEditing: false },     
                               
                    {
                      caption: this.$t("ro_quantity"),
                      alignment: "center",
                      columns: [
                        {dataField: 'W_COUNT',caption: this.$t('w/cnt'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                        {dataField: 'P_COUNT',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'QTY',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 }   
                      ],
                    },
                     {
                      caption: this.$t("in"),
                      alignment: "center",
                      columns: [
                        {dataField: 'IN_P_COUNT',caption: this.$t('cnt'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'IN_QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                      ]
                    },
                    {
                      caption: this.$t("out"),
                      alignment: "center",
                      columns: [
                        {dataField: 'OUT_P_COUNT',caption: this.$t('cnt'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2},
                     {dataField: 'OUT_QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                      ]
                    },
                    {
                      caption: this.$t("balance"),
                      alignment: "center",
                      columns: [
                        {dataField: 'BAL_P_COUNT',caption: this.$t('cnt'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'BAL_QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                      ]
                    }        
                                                                                
                  ];
    },

  },
  methods: {
   
    onAfterLoad()
    {
      this.returnRows = this.$refs.grdDetail01.getDataSource().length;
    },

    onCellDbClick(_event) { 
        this.modelSearch.PK =  _event.data.PK;
        this.modelSearch.P_INF_RO_NO = _event.data.RO_NO;
        this.modelSearch.P_INF_RO_DATE = _event.data.RO_DATE;
        this.modelSearch.P_INF_TRUCK_NO = _event.data.TRUCK_NO ;
        this.modelSearch.P_INF_INCOME_STATUS = _event.data.INCOME_STATUS ;
        this.modelSearch.P_INF_CLOSE_YN = _event.data.CLOSE_YN ;
        this.$refs.grdDetail02.loadData();
        
    },   

    onRowPrepared(e) {      
      if(e.rowType === "data") {
        if(e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFECD9";
        }
      }
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail01.loadData();        
          break;       
        case "btnAddNew":         
           this.$refs.refFormEntry.dialogIsShow = true;
          break;
        case "btnEdit":         
           let selectRows = this.$refs.grdDetail01.getSelectRowsData().length;
           if (selectRows == 0)
           {
             this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
             return;
           }      
           this.$refs.refFormEntry.modelMaster.PK =  this.$refs.grdDetail01.getSelectRowsData()[0].PK;
           this.$refs.refFormEntry.modelMaster.TLG_RO_M_HIS_PK =  this.$refs.grdDetail01.getSelectRowsData()[0].TLG_RO_M_HIS_PK;
           this.$refs.refFormEntry.dialogIsShow = true;
          break;  
        case "btnSave":
          this.objClick = "btnSave";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_save")
          );
          break;
        case "btnDelete":
         
           if (this.$refs.grdDetail01.getSelectRowsData().length == 0)
           {
             this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
             return;
           }   
          this.objClick = "btnDelete";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;  
        case "btnProcess":           
           if (!this._hasValue(this.modelSearch.PK))
           {
             return;
           }              
               
          break;    
        case "btnSync":         
           let selectRows2 = this.$refs.grdDetail01.getSelectRowsData().length;
           if (selectRows2 == 0)
           {
             this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
             return;
           }   
           this.objClick = "btnSync";         
           this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_sync_data"));
          break;  
        case "btnAgreeCF":    
          if (this.objClick == "btnSave") {
            this.$refs.grdDetail01.saveData();          
          } else if (this.objClick == "btnDelete") {
            this.$refs.grdDetail01.deleteRows2();
          } else if (this.objClick == "btnSync") {
            this.syncData();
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
      //this.$refs.grdDetail01.reRender(); 
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['CODC0010','CS0001' ],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstPartnerType01 = lstCommoncode[0];
      this.dataList.lstPartnerType01.unshift({ CODE: "", NAME: "All" });
      this.dataList.lstIncomeStatus = lstCommoncode[1];  
      this.dataList.lstIncomeStatus.unshift({ CODE: "", NAME: "All" });
   
    },
 
    async onReport() {
        let p_param = [ this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TAC_ABPL_PK,
                          this.modelSearch.PK,
                          this.modelSearch.P_RO_DATE_FR,
                          this.modelSearch.P_RO_DATE_TO,
                          this.modelSearch.P_RO_NO,
                          this.modelSearch.P_INCOME_STATUS     ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";      
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/30/rpt_CS30190_01.xlsx"; 
            report_name = "rpt_CS30190_01.xlsx"; 

   
            excel = [
              //sheet1
              {
                sheet: 1,
                insertRange: [
                  { range: "A1:K3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch.P_TAC_ABPL_PK]  },//header
                  { range: "A6:K7", proc: "CW_RPT_CS30190_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 10, proc: "CW_RPT_CS30190_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"],  subStyle: { font : {   bold: true   } }       ,        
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

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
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
