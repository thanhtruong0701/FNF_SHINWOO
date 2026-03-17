<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>     
      <v-col md="12" class="pa-1">       
        <v-row no-gutters>
          <v-col md="4">
            <v-card class="pa-2 pt-0" v-show="selectedTab === '1'">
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
                        <v-col md="4"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch.P_DO_DATE_FR"
                                      :label="$t('do_date_from')"
                                      @returnValue="modelSearch.P_DO_DATE_FR = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>
                        <v-col md="4"  class="pt-0">
                            <date-picker
                                      :inputValue="modelSearch.P_DO_DATE_TO"
                                      :label="$t('do_date_to')"
                                      @returnValue="modelSearch.P_DO_DATE_TO = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                                          
                        </v-col>  
                         <v-col md="4" class="pt-0" align="right" justify="space-between">  
                                                             
                        </v-col>                                   
                     </v-row>           
                     <v-row class="pt-0" align="center" justify="space-between" >                                               
                        <v-col md="4"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch.P_RR_DATE_FR"
                                      :label="$t('stock_date_from')"
                                      @returnValue="modelSearch.P_RR_DATE_FR = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>
                        <v-col md="4"  class="pt-0">
                            <date-picker
                                      :inputValue="modelSearch.P_RR_DATE_TO"
                                      :label="$t('stock_date_to')"
                                      @returnValue="modelSearch.P_RR_DATE_TO = $event"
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
                    sel_procedure="CW_SEL_CS40080_1_NOCACHE"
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
                          this.modelSearch.P_DO_DATE_FR,
                          this.modelSearch.P_DO_DATE_TO,
                          this.modelSearch.P_RR_DATE_FR,
                          this.modelSearch.P_RR_DATE_TO                          
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[  
                    {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' }, 
                    
                    {dataField: 'PARTNER_ID',caption: this.$t('consignor_code'), visible:false, allowEditing: false }, 
                    {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false },                                      
                    {dataField: 'P_COUNT',caption: this.$t('p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                    {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 }                  
                                                             
                  ]"                        
                  />
                </v-col>
              </v-row>
            </v-card>                      
          </v-col>
          <v-col md="8">
            <v-card class="pa-2 pt-0" v-show="selectedTab === '1'">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                                  
                     <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="11" class="pt-2">
                          <v-text-field
                            v-model="modelSearch.P_CONSIGNOR_NAME"
                            :label="$t('consignor')"                   
                            readonly
                            dense
                            hide-details
                          />
                        </v-col>  
                                                                   
                        <v-col md="1" class="pt-2" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">                          
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onClickButton('btnPrint')"  />                          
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
                    sel_procedure="CW_SEL_CS40080_2_NOCACHE"
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight2"
                    @onRowPrepared="onRowPrepared"
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TAC_ABPL_PK,
                          this.modelSearch.P_CONSIGNOR_PK,
                          this.modelSearch.P_DO_DATE_FR,
                          this.modelSearch.P_DO_DATE_TO,
                          this.modelSearch.P_RR_DATE_FR,
                          this.modelSearch.P_RR_DATE_TO                           
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[  
                    {dataField: 'ITEM_CODE',caption: this.$t('do_no/item_code'), allowEditing: false}, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name') , allowEditing: false },                  
                    {dataField: 'W_COUNT',caption: this.$t('w/cnt'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1},
                    {dataField: 'P_COUNT',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                    {dataField: 'QTY',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },                    
                    {dataField: 'DESCRIPTION',caption: 'REMARK', allowEditing: false}
                                                             
                  ]"                        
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
      P_DO_DATE_FR: "",
      P_DO_DATE_TO: "",
      P_RR_DATE_FR: "",
      P_RR_DATE_TO: "",
      P_PARTNER_TYPE: "",
      P_CONSIGNOR_PK: "",   
      P_CONSIGNOR_NAME: "",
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
  
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight1() {
      return this.windowHeight - 390;
    },
     limitHeight2() {
      return this.windowHeight - 230;
    },
    cwCommonParam() {
        return {...this.$store.getters["auth/cwCommonParam"]}
      }
  },
  methods: {
   
    onAfterLoad()
    {
      this.returnRows = this.$refs.grdDetail01.getDataSource().length;
    },

    onCellDbClick(_event) { 
        this.modelSearch.P_CONSIGNOR_PK =  _event.data.TCO_BUSPARTNER_PK;
        this.modelSearch.P_CONSIGNOR_NAME = _event.data.PARTNER_NAME;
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
           this.$refs.refFormEntry.modelMaster.TLG_DO_M_HIS_PK =  this.$refs.grdDetail01.getSelectRowsData()[0].TLG_DO_M_HIS_PK;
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
        case "btnPrint":           
           if (!this._hasValue(this.modelSearch.P_CONSIGNOR_PK))
           {
             return;
           }              
           this.onReport();           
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
      let lstCommoncode = await this._getCommonCode2( ['CODC0010' ],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstPartnerType01 = lstCommoncode[0];
      this.dataList.lstPartnerType01.unshift({ CODE: "", NAME: "All" }); 
   
    },
 
    async onReport() {
        let p_param = [ this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TAC_ABPL_PK,
                          this.modelSearch.P_CONSIGNOR_PK,
                          this.modelSearch.P_DO_DATE_FR,
                          this.modelSearch.P_DO_DATE_TO,
                          this.modelSearch.P_RR_DATE_FR,
                          this.modelSearch.P_RR_DATE_TO     ];
        
        let report_no = "01";
        let report_path = "";
        let report_name = "";      
        let excel = [];
        let report_name_ext = "pdf";


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/40/rpt_CS40080_01.xlsx"; 
            report_name = "rpt_CS40080_01." + report_name_ext; 

   
            excel = [
              //sheet1
              {
                sheet: 1,
                insertRange: [
                  { range: "A1:K3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch.P_TAC_ABPL_PK]  },//header
                  { range: "A6:K7", proc: "CW_RPT_CS40080_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 10, proc: "CW_RPT_CS40080_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"],  subStyle: { font : {   bold: true   } }       ,        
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
