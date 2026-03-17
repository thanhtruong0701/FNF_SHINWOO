<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>     
      <v-col md="12" class="pa-1"> 
        <v-row align="center" justify="space-between"  class="pt-3" >
          <v-col md="2" class="pt-0">
          </v-col>
          <v-col md="4" class="pt-0">
              <BaseSelect
                  :label="$t('company')"
                  v-model="modelSearch.P_TCO_COMPANY_PK"
                  :lstData="lstCompany"
                  item-text="TEXT"
                  item-value="PK"
                  @change="onChangeField('lstCompany')"
              />  
          </v-col>
          <v-col md="2" class="pt-0">
              <BaseSelect
                  :label="$t('storage')"
                  v-model="modelSearch.P_STORAGE_PK"
                  :lstData="lstStorage"
                  item-text="TEXT"
                  item-value="PK"
                  @change="onChangeField('lstStorage')"
              />  
          </v-col>  
          <v-col md="2" class="pt-0">
            <BaseDatePicker :label="$t('close_date')" v-model="modelSearch.P_STOCK_DATE" default />    
          </v-col>  
          <v-col md="2" class="pt-0">
          </v-col>                
        </v-row>    
        <v-row no-gutters>
          <v-col md="4">
            <v-card class="pa-2 pt-0">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                                 
                     <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="12" class="pt-2">
                          <BaseSelect
                            :label="$t('warehouse')"
                            v-model="modelSearch.P_WH_PK"
                            :lstData="lstWH"
                            item-text="TEXT"
                            item-value="PK"
                           
                        /> 
                        </v-col>
                                                             
                     </v-row>
                   
                    
                     <v-row class="pt-0" align="center" justify="space-between" >                                               
                      
                        <v-col md="12" class="pt-0" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch01')"/> 
                            <BaseButton icon_type="approve" :btn_text="$t('loading')" :disabled="isProcessing" @onclick="onClickButton('btnConfirm')"/> 
                            <BaseButton icon_type="cancel" :btn_text="$t('release')" :disabled="isProcessing" @onclick="onClickButton('btnCancel')"/>                           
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
                    sel_procedure="LG_SEL_5055010_1_NOCACHE"
                    @setDataSource="onAfterLoad"
                    select_mode="Multiple"
                    :auto_load="false"
                    :max_height="limitHeight1"                    
                    @cellClick="onCellCickGrdDetail01" 
                    :filter_paras="[
                          this.modelSearch.P_STORAGE_PK,
                          this.modelSearch.P_WH_PK,
                          this.modelSearch.P_USER_PK,
                          this.modelSearch.P_TCO_BUSPLACE_PK                                            
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[  
                    {dataField: 'WH_ID',caption: this.$t('wh_id'), allowEditing: false }, 
                    {dataField: 'WH_NAME',caption: this.$t('wh_name'), allowEditing: false }, 
                    {dataField: 'STOCK_DT',caption: this.$t('close_date'), allowEditing: false, dataType:'date' },                                      
                    {dataField: 'CHARGER',caption: this.$t('charger'), allowEditing: false },
                    {dataField: 'CLOSE_TIME',caption: this.$t('close_time'), allowEditing: false },
                    {dataField: 'ITEMS',caption: this.$t('items'), allowEditing: false, formatFloat:'0' }                  
                                                             
                  ]"  
                                    
                  />
                </v-col>
              </v-row>
            </v-card>                      
          </v-col>
          <v-col md="8">
            <v-card class="pa-2 pt-0" >
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                                  
                     <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="4" class="pt-2">
                         <BaseInput :label="$t('warehouse')" v-model="modelSearch.P_WH_NAME" readonly />   
                        </v-col>
                         <v-col md="4" class="pt-2">
                           <BaseInput :label="$t('item')" v-model="modelSearch.P_ITEM_SEARCH" />                            
                        </v-col>  
                                                                   
                        <v-col md="2" class="pt-2" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">                          
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing"  @onclick="onClickButton('btnSearch02')"  />                          
                          </v-row>                                         
                        </v-col>  
                        <v-col md="2" class="pt-2">
                           
                        </v-col>                                          
                      </v-row>                 
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail02"                   
                    sel_procedure="LG_SEL_5055010_2_NOCACHE"
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight2"
                    @onRowPrepared="onRowPrepared"
                    :filter_paras="[
                          this.modelSearch.P_CLOSE_M_PK,                                              
                          this.modelSearch.P_ITEM_SEARCH                                              
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                      
                  :header="[  
                                               
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false}, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name') , allowEditing: false },                  
                    {dataField: 'UOM',caption: this.$t('unit') , allowEditing: false },                  
                    {dataField: 'BEGIN_QTY',caption: this.$t('begin_qty'), allowEditing: false, formatFloat:'0' },
                    {dataField: 'IN_QTY',caption: this.$t('in_qty'), allowEditing: false, formatFloat:'0' },                    
                    {dataField: 'OUT_QTY',caption: this.$t('out_qty'), allowEditing: false, formatFloat:'0' },
                    {dataField: 'END_QTY',caption: this.$t('end_qty'), allowEditing: false, formatFloat:'0' },
                    {dataField: 'PO_QTY',caption: this.$t('po_qty'), allowEditing: false, formatFloat:'0' },                     
                                                                                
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

      lstCompany: [],
      lstStorage: [],
      lstWH: [],
    
 
    chkCheckAll1: false,
    returnRows: 0,   
    selectRows: 0,
    isRefresh: 0,
    modelSearch:{
      P_TCO_COMPANY_PK: "",
      P_STORAGE_PK: "",
      P_WH_PK: "",     
      P_USER_PK: "",
      P_RO_NO: "",
      P_STOCK_DATE:"",
      P_ITEM_SEARCH: "",    
      P_CLOSE_M_PK: "",  
      P_EMP_PK: ""  ,
      P_CLOSE_METHOD: "0",
      P_WH_NAME: "" 
    },
    
    
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.onBodyInit();
   
  },

  

  watch: { 
    isRefresh(val)
    {
      if (val == this.selectRows)
      {
        this.showNotification("success","Information",this.$t("finish"));
        this.selectRows = 0;
        this.$refs.grdDetail01.loadData(); 
      }
    }
  },
  mounted() {
  
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight1() {
      return this.windowHeight * 0.68;
    },
     limitHeight2() {
      return this.windowHeight * 0.73 ;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  methods: {
    async onBodyInit() {
      this.modelSearch.P_EMP_PK = this.user.THR_ABEMP_PK;
      this.modelSearch.P_USER_PK = this.user.PK;      
      this.lstCompany = await this._getCompanyByUser2(this.user.PK);   
           
      let lstCommoncode = await this._getCommonCode2( ['LGPC0071','LGIN0310'], this.user.TCO_COMPANY_PK);
      this.dataList.lstGrade = lstCommoncode[0];
      let result = lstCommoncode[1];
      this.FROM_HOUR = result[0].VAL1;
      this.TO_HOUR = result[0].VAL2;
      this.DAYS = result[0].NUM1;  

      this.onAddNew_Master();     
    },

   
    onAfterLoad()
    {
      this.returnRows = this.$refs.grdDetail01.getDataSource().length;
    },

    onCellCickGrdDetail01(_event) { 
        this.modelSearch.P_CLOSE_M_PK =  _event.data.CLOSING_PK;
        this.modelSearch.P_WH_NAME =  _event.data.WH_ID + '-' + _event.data.WH_NAME;
        this.$refs.grdDetail02.Clear();    
        if (this._hasValue(this.modelSearch.P_CLOSE_M_PK))
          {
            this.$refs.grdDetail02.loadData();        
          } 
        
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
        case "btnSearch01":
          this.$refs.grdDetail01.loadData();        
          break; 
        case "btnSearch02":
          this.$refs.grdDetail02.Clear();        
          if (this._hasValue(this.modelSearch.P_CLOSE_M_PK))
          {
            this.$refs.grdDetail02.loadData();        
          }          
          break;         
        
        case "btnConfirm":         
           this.selectRows = this.$refs.grdDetail01.getSelectRowsData().length;
           if (this.selectRows == 0)
           {
             this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
             return;
           }      
           this.objClick = "btnConfirm";
           this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_loading"));
          break;  
       
        case "btnCancel":         
           this.selectRows = this.$refs.grdDetail01.getSelectRowsData().length;
           if (this.selectRows == 0)
           {
             this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
             return;
           }      
           this.objClick = "btnCancel";
           this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_realease"));
          break;  
      
      
        case "btnAgreeCF":    
          if (this.objClick == "btnConfirm") {           
            this.onProcess('LOAD_STOCK');

          } else if (this.objClick == "btnCancel") {
             this.onProcess('RELEASE_STOCK');
          } else if (this.objClick == "btnSync") {
            this.syncData();
          } 
          
          break;        
      }
    },

    /*NOTE: */
    onProcess(action) {
       this.isRefresh = 0;
       var objMaster = this.$refs.grdDetail01.getSelectRowsData();
       if (action == 'LOAD_STOCK')
       {
         objMaster.forEach(item => {
              this.onConfirm(action,  item.PK);
          });
       }
       if (action == 'RELEASE_STOCK')
       {
         objMaster.forEach(item => {
              this.onCancel(action,  item.CLOSING_PK);
          });
       }
          
    },

    async onConfirm(p_action,  P_WH_PK) {
      const dso = {
        type: "process",
        updpro: "LG_PRO_5055010_2",
        para: [P_WH_PK, this.modelSearch.P_STOCK_DATE, this.modelSearch.P_EMP_PK, this.modelSearch.P_CLOSE_METHOD ],
      };
      let row = await this._dsoCall(dso, p_action, false);
      if (row) {
        this.isRefresh = this.isRefresh + 1;        
      }
    },
    async onCancel(p_action,  P_MASTER_PK) {
      const dso = {
        type: "process",
        updpro: "LG_PRO_5055010_RELEASE",
        para: [P_MASTER_PK],
      };
      let row = await this._dsoCall(dso, p_action, false);
      if (row) {
        this.isRefresh = this.isRefresh + 1;        
      }
    },

    onChangeField(obj) {
      switch (obj) {   
        case "lstCompany":
          this.GSF20_LG_SEL_COMPANY_STORAGE([this.user.PK, this.modelSearch.P_TCO_COMPANY_PK]);
          break; 
        case "lstStorage":         
          this.onGetWH();
          break;       
      }
    },
    async onGetWH()
    {
      this.lstWH = await this._getWarehouseLG(this.modelSearch.P_STORAGE_PK,this.user.PK,"CLOSE_WH","",this.modelSearch.P_TCO_COMPANY_PK);      
      this.lstWH.unshift({PK: "", TEXT: ""});       
    },

    /*NOTE: */
    async GSF20_LG_SEL_COMPANY_STORAGE(_param) {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_COMPANY_STORAGE",
        para: _param,
      };
      this.lstStorage = await this._dsoCall(dso, "select", false);
      this.lstStorage.unshift({PK: "", TEXT: ""});
      this.onChangeField("lstStorage");
    },
    /*NOTE: */
    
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
