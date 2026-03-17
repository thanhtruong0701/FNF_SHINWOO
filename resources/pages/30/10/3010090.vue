<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col cols="12" class="pa-1">       
        <v-row no-gutters>
          <v-col cols="12">
            <v-card class="pa-2 pt-0" >
              <v-row align="center" justify="space-between">                                              
                 <v-col md="1" class="pt-2">
                   <date-picker
                    :label="$t('from_date')"
                    @returnValue="modelSearch.P_FROM_DATE = $event"
                    :inputValue="modelSearch.P_FROM_DATE"
                    ></date-picker>
                 </v-col>
                 <v-col md="1" class="pt-2">
                  <date-picker
                    :label="$t('to_date')"
                    @returnValue="modelSearch.P_TO_DATE = $event"
                    :inputValue="modelSearch.P_TO_DATE"
                  ></date-picker>        
                </v-col>   
                <v-col md="2" class="pt-2"> 
                  <v-select v-model="modelSearch.P_TCO_COMPANY_PK" :items="dataList.lstCompany" item-text="TEXT" item-value="PK" :label="$t('company')"
                    placeholder=" " persistent-hint dense hide-details />                
                </v-col>
                <v-col md="2" class="pt-2"> 
                  <v-select v-model="modelSearch.P_LG_PARTNER_TYPE" :items="dataList.lstPartnerType" item-text="NAME" item-value="CODE"  :label="$t('supplier type')"
                    placeholder=" " persistent-hint dense hide-details />                
                </v-col>
                <v-col md="3" class="pt-2">   
                  <v-text-field
                    persistent-hint
                    hide-details
                    dense
                    clearable
                    :label="$t('po/supplier')"
                    v-model="modelSearch.P_PO_VENDOR"          
                    :disabled="isProcessing"
                    class="pr-2"
                  />
                </v-col>
                <v-col md="2" class="pt-2">   
                  <v-select
                    persistent-hint
                    hide-details
                    dense
                    v-model="modelSearch.P_REPORT_TYPE"
                    :items="dataList.lstReports"
                    item-text="NAME"
                    item-value="CODE"
                    :label="$t('report')"
                    :disabled="isProcessing"
                    class="pr-2"
                  />
                </v-col>
               
                <v-col md="1" class="pt-2">  
                    <v-btn
                      icon
                      tile
                      dark
                      :color="currentTheme"
                      v-show="false"                    
                      :disabled="isProcessing"
                      @click="onSearchGrid"
                    >
                      <v-icon>mdi-file-excel</v-icon>
                    </v-btn>                                              
                </v-col>
              </v-row>  

               <v-row align="center" justify="space-between">                                              
                 <v-col md="1" class="pt-0">
                 
                 </v-col>
                 <v-col md="1" class="pt-0">
                        
                </v-col>   
                <v-col md="4" class="pt-0"> 
                  <v-select v-model="modelSearch.P_ITEM_GROUP_PK" :items="dataList.lstItemGroup" item-text="NAME" item-value="CODE" :label="$t('item group')"
                    placeholder=" " persistent-hint dense hide-details />                                             
                </v-col>
                <v-col md="3" class="pt-0">   
                  <v-text-field
                    persistent-hint
                    hide-details
                    dense
                    clearable
                    :label="$t('item')"
                    v-model="modelSearch.P_ITEM"          
                    :disabled="isProcessing"
                    class="pr-2"
                  />
                </v-col>
                <v-col md="2" class="pt-0">   
                  <v-select
                    persistent-hint
                    hide-details
                    dense
                    v-model="modelSearch.P_SUB_TOTAL"
                    :items="dataList.lstSubTotal"
                    item-text="NAME"
                    item-value="CODE"
                    :label="$t('sub_total')"
                    :disabled="isProcessing"
                    class="pr-2"
                  />
                </v-col>
               
                <v-col md="1" class="pt-0">  
                    <v-btn
                      icon
                      tile
                      dark
                      :color="currentTheme"
                      :disabled="isProcessing"
                      @click="onSearchGrid"
                    >
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn> 
                                                           
                </v-col>
              </v-row>      
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail"                    
                    sel_procedure="lg_sel_3010090_1"
                    upd_procedure=""
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="heightGrid_detail"
                    :filter_paras="[this.modelSearch.P_FROM_DATE,this.modelSearch.P_TO_DATE, this.modelSearch.P_PO_VENDOR, this.modelSearch.P_ITEM_GROUP_PK, this.modelSearch.P_ITEM, this.modelSearch.P_TCO_COMPANY_PK, this.modelSearch.P_LG_PARTNER_TYPE, this.modelSearch.P_SUB_TOTAL]"
                    @cellDblClick="onCellDbClick"
                    @onRowPrepared="onRowPrepared"
                    :update_paras="[]"

                    :header="[
                        {dataField: 'PARTNER_NAME', caption: this.$t('supplier'),    allowEditing: false}, 
                        {dataField: 'PO_DATE',      caption: this.$t('po_date'),     allowEditing: false, dataType:'date'},
                        {dataField: 'PO_NO',        caption: this.$t('po_no'),       allowEditing: false},
                        {dataField: 'SEQ',          caption: this.$t('seq'),         allowEditing: false, formatFloat: 0},
                        {dataField: 'D_REF_NO',     caption: this.$t('ref_no'),      allowEditing: false},
                        {dataField: 'ITEM_CODE',    caption: this.$t('item_code'),   allowEditing: false},
                        {dataField: 'ITEM_NAME',    caption: this.$t('item_name'),   allowEditing: false},
                        {dataField: 'PO_UOM',       caption: this.$t('uom'),         allowEditing: false},
                        {dataField: 'PO_QTY',       caption: this.$t('po_qty'),      allowEditing: false, formatFloat: this.NumberFormat01},
                        {dataField: 'SUBMIT_QTY',   caption: this.$t('submit_qty'),  allowEditing: false, formatFloat: this.NumberFormat01},
                        {dataField: 'IN_QTY',       caption: this.$t('in_qty'),      allowEditing: false, formatFloat: this.NumberFormat01},
                        {dataField: 'BAL_QTY',      caption: this.$t('bal_qty'),     allowEditing: false, formatFloat: this.NumberFormat01},
                        {dataField: 'UNIT_PRICE',   caption: this.$t('unit_price'),  allowEditing: false, formatFloat: this.NumberFormat01},
                        {dataField: 'PO_AMT',       caption: this.$t('po_amount'),   allowEditing: false, formatFloat: this.NumberFormat01},
                        {dataField: 'VAT_RATE',     caption: this.$t('vat_rate'),    allowEditing: false, formatFloat: 0},
                        {dataField: 'VAT_AMOUNT',   caption: this.$t('vat_amount'),  allowEditing: false, formatFloat: this.NumberFormat01},
                        {dataField: 'TOTAL_AMT',    caption: this.$t('total_amount'),  allowEditing: false, formatFloat: this.NumberFormat01},                        
                        {dataField: 'PO_CCY',       caption: this.$t('ccy'),         allowEditing: false},
                        {dataField: 'BUDGET_NM',    caption: this.$t('dept'),        allowEditing: false},
                        {dataField: 'DESCRIPTION',  caption: this.$t('remark'),      allowEditing: false}                 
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
import CellGridTextField from "@/components/table/CellGridTextField";
import CellGridSelect from "@/components/table/CellGridSelect";
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import CellGridDatePicker from "@/components/table/CellGridDatePicker";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";

import FreeItemDialog from "@/components/dialog/FreeItemDialog";
import DataGridView from "@/components/control/DataGridView";
import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import commonDialog from '@/components/dialog/CommonCodeDialog';


// import FreeItemDialog from "@/components/dialog/FreeItemDialog";

export default {
  layout: "default",
  middleware: "user",

  components: {
    'common-code-dialog' : commonDialog,
    "free-item-dialog": FreeItemDialog,
     'date-control': DateControlPicker,
     "date-picker": DatePicker,
    DataGridView,
    CellGridTextField,
    CellGridSelect,
    CellGridCheckbox,
    CellGridDatePicker,
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    NumberFormat01: 3,
    currentDate:    new Date().toISOString().substr(0, 10).replaceAll("-",""),
    dataList: {
      lstSubTotal:[
          { CODE: "10",NAME: "Grand Total"},
          { CODE: "20",NAME: "Supplier Subtotal"},
          { CODE: "30",NAME: "Supplier/Date Subtotal"}
        ],      
      lstReports: [ { CODE: "10",NAME: "Type 1"},],       
      lstPartnerType: [],           
      lstItemGroup: [],  
      lstCompany: [],  
      selectList:[],
      selectedDatas:[]
    },
   
    modelSearch: {
      P_FROM_DATE: "",
      P_TO_DATE: "",           
      P_PO_VENDOR:"",
      P_ITEM_GROUP_PK:"",
      P_ITEM:"",
      P_TCO_COMPANY_PK:"",
      P_LG_PARTNER_TYPE:"",
      P_SUB_TOTAL:"",
      P_REPORT_TYPE:""
    },   
     
    dataGrid2: [],

    objClick: "",
      
    gw_btnExcel: { disabled: false, visibled: false }
       
  }),
  created() {
    /*TODO: */      
    this.modelSearch.P_SUB_TOTAL = this.dataList.lstSubTotal[0]["CODE"];
    this.modelSearch.P_REPORT_TYPE = this.dataList.lstReports[0]["CODE"];
  },

  watch: {},
  mounted() {
    /*TODO: */
    //this.onSetHeader(); 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    this.LG_SEL_3010090_LST(["ITEMGROUP", "", this.user.PK]);
    this.LG_SEL_3010090_LST(["PARTNERTYPE", "", this.user.PK]);
    
    this.modelSearch.P_s
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    }, 
     heightGrid_detail() {
        if( this.windowHeight >= 969)
        {
            return this.windowHeight * 0.8;
        }
        else
        {
            return this.windowHeight * 0.75;
        }    
    },
  },
  methods: {
    
    onCellDbClick(obj) {},
    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.onSearchGrid();
          break;       
        
      }
    },

    onSearchGrid()
     {
        this.$refs.grdDetail.loadData();   
     },
    /* ---------------------*/

  onRowPrepared({ data, rowElement, rowType }) {      
      if(rowType === "data") {
        if(data.SYS_TOTAL === 1) {
          rowElement.style.fontWeight = "bold"
          rowElement.style.background = "#FFECD9";
        }
      }
    }, 
   /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.dataList.lstCompany = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany.length > 0) {
        this.modelSearch.P_TCO_COMPANY_PK = this.dataList.lstCompany[0]["PK"];
      }    
    },
    /*NOTE: */
    async LG_SEL_3010090_LST(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_3010090_LST",
        para: _param
      };
      let seft = this ;
      switch (_param[0]) {        
        case "PARTNERTYPE":
           this.dataList.lstPartnerType = await this._dsoCall(dso,"select",false);      
           this.dataList.lstPartnerType.unshift({ CODE: "", NAME: "" });       
          break;    
        case "ITEMGROUP":
          this.dataList.lstItemGroup = await this._dsoCall(dso, "select", false);
          this.dataList.lstItemGroup.unshift({ CODE: "", NAME: "" });                                                               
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
