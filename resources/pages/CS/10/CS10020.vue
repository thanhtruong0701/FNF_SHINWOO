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
                     <v-row align="center" justify="space-between" >
                        <v-col md="2" class="pt-3">
                          <v-select
                              v-model="modelSearch.P_TCO_COMPANY_PK"
                              :label="$t('company')"
                              :items="dataList.lstCompany1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstCompany1')"
                              dense
                              cache-items
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-3">
                          <v-select
                              v-model="modelSearch.P_TCO_BUSPLACE_PK"
                              :label="$t('Biz_Center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              dense
                              cache-items
                              hide-details
                          />
                        </v-col>
                        <v-col md="3" class="pt-3">
                                  <v-text-field
                                    :label="$t('Consignor')"
                                    v-model="modelSearch.P_TCO_BUSPARTNER"                                   
                                    readonly
                                    dense
                                    hide-details
                                    @keypress.enter="onClickButton('btnSearch')"
                                    >                                   
                                  </v-text-field>
                        </v-col>                                
                        <v-col md="1"  class="pt-3">
                          <v-select
                              v-model="modelSearch.P_LOCK_YN"
                              :label="$t('LOCK_YN')"
                              :items="dataList.lstLockYN"
                              item-value="PK"
                              item-text="TEXT"
                              dense
                              cache-items
                              hide-details
                          />
                        </v-col>                                                          
                         <v-col md="4" class="pt-3">  
                              <v-row justify="end" class="mr-1">          
                                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>                                   
                                  <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" @onclick="onClickButton('btnAddNew')"/>                                                                                
                                  <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave')"/>
                                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDelete')"/>
                                  <BaseButton icon_type="view" :btn_text="$t('view_history')" :disabled="isProcessing"  @onclick="onClickButton('btnViewHistory')"/>
                              </v-row>                                                                                                  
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
                    sel_procedure="CW_SEL_CS10020_1"
                    upd_procedure="CW_UPD_CS10020_1"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                   
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TCO_BUSPLACE_PK,
                          this.modelSearch.P_TCO_BUSPARTNER,
                          this.modelSearch.P_LOCK_YN
                      ]"                   
                    :update_paras="[
                        'SEQ',
                        'PK',
                        'TCO_COMPANY_PK',
                        'TCO_BUSPLACE_PK',
                        'CUST_GROUP',
                        'CONSIGNOR_ID',
                        'CONSIGNOR_NAME',                        
                        'LOCK_YN',
                        'REASON',
                        'TCO_BUSPARTNER_PK' ,
                        'APPLY_FROM_DT',
                        'APPLY_TO_DT',
                        'UPDATE_DT'
                      ]"
                  :header="[  
                    {dataField: 'SEQ',caption: this.$t('SEQ'), allowEditing: false },  
                    {dataField: 'TCO_COMPANY_PK',caption: this.$t('Company'), allowEditing: true,
                      lookup: { dataSource: this.dataList.lstCompany1, displayExpr:'TEXT', valueExpr: 'PK' } 
                    }, 
                    {dataField: 'TCO_BUSPLACE_PK',caption: this.$t('Biz_Center'), allowEditing: true,
                      lookup: { dataSource: this.dataList.lstBizCenter1, displayExpr:'TEXT', valueExpr: 'PK' } 
                    },                       
                    {dataField: 'CUST_GROUP',caption: this.$t('CONSIGNOR_GROUP'), allowEditing: false },   
                    {dataField: 'CONSIGNOR_ID',caption: this.$t('CONSIGNOR_ID'), allowEditing: false }, 
                    {dataField: 'CONSIGNOR_NAME',caption: this.$t('CONSIGNOR_NAME'), allowEditing: false },  
                    {dataField: 'LOCK_YN',caption: this.$t('LOCK_YN'), allowEditing: true, dataType:'checkbox'  }, 
                    {dataField: 'REASON',caption: this.$t('REASON'), allowEditing: true },       
                    {dataField: 'UPDATE_DT',caption: this.$t('UPDATE_DT'), allowEditing: false },  
                    {dataField: 'UPDATE_BY',caption: this.$t('UPDATE_BY'), allowEditing: false }                                                                                                                       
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
    <partner-dialog ref="refPartnerDialog" @callBackData="callBackPartner" />
    <form-history ref="refFormHistory" />
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from '@/components/dialog/CWPartnerDialog';
import FormHistory from "@/pages/CS/10/CS10020_POP01";

export default {
  layout: "default",
  middleware: "user",

  components: {  
    'partner-dialog' : PartnerDialog,   
    FormHistory,
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstCompany2: [],
      lstBizCenter1: [],
      lstLockYN:[],          
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,
       

    modelSearch:{      
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_TCO_BUSPARTNER: "",
      P_APPLY_TO_FR: "",
      P_APPLY_TO_TO: "",      
      P_LOCK_YN: ""      
    },


    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);  
    this.dataList.lstLockYN = [{PK: "", TEXT: "ALL"}, {PK: "Y", TEXT: "Y"}, {PK: "N", TEXT: "N"}];
    this.modelSearch.P_LOCK_YN = "";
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
      return this.windowHeight * 0.75  ;
    }
  },
  methods: {


    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail01.loadData();        
          break;       
        case "btnAddNew":         
           if (!this._hasValue(this.modelSearch.P_TCO_COMPANY_PK ) || !this._hasValue(this.modelSearch.P_TCO_BUSPLACE_PK))
           {
             this.showNotification("danger", this.$t("PLS_CHOOSE_COMPANY_FIRST"), "");
             return;
           }
           this.$refs.refPartnerDialog.dialogIsShow = true;
          break;
        case "btnSave":
          this.objClick = "btnSave";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_save")
          );
          break;
        case "btnDelete":
          this.objClick = "btnDelete";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;    
        case "btnViewHistory":                   
           this.$refs.refFormHistory.dialogIsShow = true;
          break;  
        case "btnAgreeCF":    
          if (this.objClick == "btnSave") {
            this.$refs.grdDetail01.saveData();          
          } else if (this.objClick == "btnDelete") {
            this.$refs.grdDetail01.deleteRows();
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

    callBackPartner(objData) {
      if (objData) {
          let insertRow = {};                     
          insertRow.PK = this._uniqueID(); 
          if (this._hasValue(this.modelSearch.P_TCO_COMPANY_PK))
          {
            insertRow.TCO_COMPANY_PK = this.modelSearch.P_TCO_COMPANY_PK;
          }      
          else
          {
            insertRow.TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"] ; 
          }    
          if (this._hasValue(this.modelSearch.P_TCO_BUSPLACE_PK))
          {
            insertRow.TCO_BUSPLACE_PK = this.modelSearch.P_TCO_BUSPLACE_PK;
          }      
          else
          {
            insertRow.TCO_BUSPLACE_PK = this.dataList.lstBizCenter1[0]["PK"] ; 
          }
          insertRow.TCO_BUSPARTNER_PK = objData.PK ; 
          insertRow.CONSIGNOR_ID = objData.PARTNER_ID;                     
          insertRow.CONSIGNOR_NAME = objData.PARTNER_NAME;    
          this.$refs.grdDetail01.addRowStruct(insertRow); 
       
      }
    },
         
    /*NOTE: */
    

    onEndEditGrid(e) {     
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
      this.$refs.grdDetail01.reRender(); 
    },
 
    /*NOTE: */
    async CW_LST_CS10020(_param) {
      const dso = {
        type: "list",
        selpro: "CW_LST_CS10020",
        para: _param
      };
      switch (_param[0]) {
        case "PRICETYPE":
          this.dataList.lstPriceType01 = await this._dsoCall(dso, "select", false);
          this.dataList.lstPriceType02  = [...this.dataList.lstPriceType01];
          this.dataList.lstPriceType01.unshift({ CODE: "", NAME: "All" });
          if (this.dataList.lstPriceType01.length > 0) {
            this.modelSearch.lstPriceType01 = this.dataList.lstPriceType01[0]["CODE"];
          }  
          if (this.dataList.lstPriceType02.length > 0) {
            this.modelSet.lstPriceType02 = this.dataList.lstPriceType02[0]["CODE"];
          }          
          break;
                  
        case "UOM":
          this.dataList.lstLockYN = await this._dsoCall(dso, "select", false);                         
          if (this.dataList.lstLockYN.length > 0) {
               this.modelSet.lstLockYN = this.dataList.lstLockYN[0]["CODE"];
           }
          break;
                      
        case "CCY":
          this.dataList.lstCurrency01 = await this._dsoCall(dso, "select", false);
          this.dataList.lstCurrency02 =  [...this.dataList.lstCurrency01];
          this.dataList.lstCurrency01.unshift({ CODE: "", NAME: "All" });                    
          this.modelSearch.lstCurrency01 = "";   
          if (this.dataList.lstTransType02.length > 0) {
            this.modelSet.lstCurrency02 = this.dataList.lstCurrency02[0]["CODE"];
          }          
          break;
        case "COLUMNS":
          this.dataList.lstColumns = await this._dsoCall(dso, "select", false);                             
           if (this.dataList.lstColumns.length > 0) {
            this.modelSet.lstColumns = this.dataList.lstColumns[0]["CODE"];
          }         
          break;   
         case "ITEMGROUP":
          this.dataList.lstItemGroup01 = await this._dsoCall(dso, "select", false);
          this.dataList.lstItemGroup01.unshift({ CODE: "", NAME: "All" });                                     
           if (this.dataList.lstItemGroup01.length > 0) {
            this.modelSearch.lstItemGroup01 = this.dataList.lstItemGroup01[0]["CODE"];
          }         
          break;                        
      }
    }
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