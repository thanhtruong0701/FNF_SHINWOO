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
                              :items="lstCompany1"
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
                              v-model="modelSearch.P_TCO_BUSPLACE_PK"
                              :label="$t('biz_center')"
                              :items="lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              dense
                              
                              hide-details
                          />
                        </v-col>
                                                                                     
                     </v-row>
                     
                    
                     <v-row class="pt-0" align="center" justify="space-between" >                                               
                          <v-col md="4" class="pt-0">
                                 <date-picker
                                  :inputValue="modelSearch.P_CLOSE_DATE"
                                  :label="$t('close_date')"
                                  @returnValue="modelSearch.P_CLOSE_DATE = $event"
                                ></date-picker>
                         </v-col>
                         <v-col md="8" class="pt-0" align="right" justify="space-between">  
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
                    sel_procedure="CW_SEL_CS80000_1"
                    @setDataSource="onAfterLoad"
                    select_mode="Multiple"
                    :auto_load="false"
                    :max_height="limitHeight1"                    
                    @cellClick="onCellCickGrdDetail01" 
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TCO_BUSPLACE_PK                                            
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[  
                    {dataField: 'BIZ_CENTER',caption: this.$t('biz_center'), allowEditing: false }, 
                    {dataField: 'CLOSE_DATE',caption: this.$t('close_date'), allowEditing: false, dataType:'date' },                                      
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
            <v-card class="pa-2 pt-0" v-show="selectedTab === '1'">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                                  
                     <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="4" class="pt-2">
                          <v-text-field
                            v-model="modelSearch.P_BIZ_CENTER"
                            :label="$t('biz_center')"                   
                            disabled
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch02')" 
                          />
                        </v-col>  
                        <v-col md="2" class="pt-2">
                          <v-text-field
                            v-model="modelSearch.P_CONSIGNOR"
                            :label="$t('consignor')"                                               
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch02')" 
                          />
                        </v-col>  
                         <v-col md="2" class="pt-2">
                          <v-text-field
                            v-model="modelSearch.P_RO_NO"
                            :label="$t('ro_no')"                                               
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch02')" 
                          />
                        </v-col>  
                         <v-col md="2" class="pt-2">
                          <v-text-field
                            v-model="modelSearch.P_ITEM_SEARCH"
                            :label="$t('item')"                                               
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch02')" 
                          />
                        </v-col>  
                                                                   
                        <v-col md="2" class="pt-2" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">                          
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing"  @onclick="onClickButton('btnSearch02')"  />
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
                    sel_procedure="CW_SEL_CS80000_2"
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight2"
                    @onRowPrepared="onRowPrepared"
                    :filter_paras="[
                          this.modelSearch.P_CLOSE_M_PK,
                          this.modelSearch.P_CONSIGNOR,                                              
                          this.modelSearch.P_RO_NO,                                              
                          this.modelSearch.P_ITEM_SEARCH                                              
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[  
                    {dataField: 'CONSIGNOR',caption: this.$t('consignor_name'), allowEditing: false },            
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },                                   
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false}, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name') , allowEditing: false },                  
                    {dataField: 'UOM',caption: this.$t('unit') , allowEditing: false },                  
                    {dataField: 'W_COUNT',caption: this.$t('w/cnt'), allowEditing: false, formatFloat:'0' },
                    {dataField: 'RO_QTY',caption: this.$t('ro_qty'), allowEditing: false, formatFloat:'0' },
                    {dataField: 'BEGIN_QTY',caption: this.$t('begin_qty'), allowEditing: false, formatFloat:'0' },
                    {dataField: 'IN_QTY',caption: this.$t('in_qty'), allowEditing: false, formatFloat:'0' },                    
                    {dataField: 'OUT_QTY',caption: this.$t('out_qty'), allowEditing: false, formatFloat:'0' },
                    {dataField: 'END_QTY',caption: this.$t('end_qty'), allowEditing: false, formatFloat:'0' },                    
                    {dataField: 'LOT_NO',caption: 'LOT_NO', allowEditing: false},
                    {dataField: 'EXPIRE_DATE',caption: 'EXPIRE_DATE', allowEditing: false}
                                                             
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

      lstCompany1: [],
      lstBizCenter1: [],
      lstPartnerType01: [],
    
      selectList:[],
      selectedDatas:[],

    selectedTab: "1",
 
    chkCheckAll1: false,
    returnRows: 0,   
    selectRows: 0,
    isRefresh: 0,
    modelSearch:{
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_CONSIGNOR: "",     
      P_CLOSE_DATE: "",
      P_RO_NO: "",
      P_ITEM_SEARCH: "",    
      P_CLOSE_M_PK: "",
      P_BIZ_CENTER: ""      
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
      return this.windowHeight * 0.7;
    },
     limitHeight2() {
      return this.windowHeight * 0.7 + 90;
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

    onCellCickGrdDetail01(_event) { 
        this.modelSearch.P_CLOSE_M_PK =  _event.data.CLOSE_M_PK;
        this.modelSearch.P_BIZ_CENTER = _event.data.BIZ_CENTER;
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
          objMaster.forEach(item => {
              this.onConfirm(action,  item.TCO_BUSPLACE_PK);
          });
    },

    async onConfirm(p_action,  P_TCO_BUSPLACE_PK) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS80000_3",
        para: [p_action, this.modelSearch.P_TCO_COMPANY_PK, P_TCO_BUSPLACE_PK, this.modelSearch.P_CLOSE_DATE],
      };
      let row = await this._dsoCall(dso, p_action, false);
      if (row) {
        this.isRefresh = this.isRefresh + 1;        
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
      this.lstCompany1 = await this._dsoCall(dso, "select", false);
      if (this.lstCompany1.length > 0) {
        this.modelSearch.P_TCO_COMPANY_PK = this.lstCompany1[0]["PK"];        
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
      this.lstBizCenter1 = await this._dsoCall(dso, "select", false);
      
      if (this.lstBizCenter1.length > 0) {
        this.modelSearch.P_TCO_BUSPLACE_PK = this.lstBizCenter1[0]["PK"];          
      }    
      //this.$refs.grdDetail01.reRender(); 
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['CODC0010' ],  this.user.TCO_COMPANY_PK  );
      this.lstPartnerType01 = lstCommoncode[0];
      this.lstPartnerType01.unshift({ CODE: "", NAME: "All" }); 
   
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
