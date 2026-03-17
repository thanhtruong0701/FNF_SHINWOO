<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col md="12" fluid class="pa-1">
        <v-card class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="3" class="px-1 py-2">
              <v-row align="center" justify="space-between" no-gutters >
                <v-col md="6" class="px-1 py-2">
                  <BaseDatePicker :label="$t('from_dt')" v-model="modelSearch.FROM_DT" start />      
                </v-col>
                <v-col md="6" class="px-1 py-2">
                  <BaseDatePicker :label="$t('to_dt')" v-model="modelSearch.TO_DT" default />
                </v-col>
              </v-row>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-row align="center" justify="space-between" no-gutters >
                <v-col md="6" class="px-1 py-2">
                  <BaseTimePicker v-model="modelSearch.FROM_TIME" :label="$t('from_time')" />                         
                </v-col>
                <v-col md="6" class="px-1 py-2">
                  <BaseTimePicker v-model="modelSearch.TO_TIME" :label="$t('to_time')" />                    
                </v-col>
              </v-row>
            </v-col>
            <v-col md="4" class="pa-0">
              <BaseInput :label="$t('slip_no')" v-model="modelSearch.SLIP_NO" />              
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <BaseInput :label="$t('po_no')" v-model="modelSearch.PO_NO" />                
            </v-col>
            <v-col md="1" class="px-1 py-2" align="right">
              <v-row justify="end" class="mr-1">                                               
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>
              </v-row>              
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="5" class="px-1 py-2">
              <BaseSelect
                          :label="$t('company')"
                          v-model="modelSearch.COMPANY"
                          :lstData="dataList.lstCompany"
                          item-text="TEXT"
                          item-value="PK"
                          @change="onChangeField('COMPANY')"
                      />             
            </v-col>
            <v-col md="2" class="pa-0">
               <BaseSelect
                          :label="$t('wh_type')"
                          v-model="modelSearch.WH_TYPE"
                          :lstData="dataList.lstWHType"
                          item-text="NAME"
                          item-value="CODE"                          
                      />             
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <BaseSelect
                          :label="$t('wh')"
                          v-model="modelSearch.WH_PK"
                          :lstData="dataList.lstWH"
                          item-text="TEXT"
                          item-value="PK"                          
                      />               
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <BaseSelect
                          :label="$t('list_report')"
                          v-model="modelSearch.REPORT"
                          :lstData="dataList.lstReport"
                          item-text="NAME"
                          item-value="CODE"                          
                      />            
            </v-col>
            <v-col md="1" class="px-1 py-2" align="right">
              
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="4" class="px-1 py-2" align="center">
              <input type="radio" id="bySlip" value="ITEM" v-model="modelSearch.TYPE_BY">
                <label class="pl-1 pr-4" v-bind:style="{color: modelSearch.TYPE_BY=='ITEM' ? 'blue' : ''}"  for="bySlip">{{$t('by_slip')}}</label>
              <input type="radio" id="byItem" value="SUM" v-model="modelSearch.TYPE_BY">
                <label class="pl-1 pr-4" v-bind:style="{color: modelSearch.TYPE_BY=='SUM' ? 'blue' : ''}" for="byItem">{{$t('by_item')}}</label>
              <input type="radio" id="byGroup" value="GROUP" v-model="modelSearch.TYPE_BY">
                <label class="pl-1 pr-4" v-bind:style="{color: modelSearch.TYPE_BY=='GROUP' ? 'blue' : ''}" for="byGroup">{{$t('by_group')}}</label>
              <input type="radio" id="byBarcoe" value="BC" v-model="modelSearch.TYPE_BY">
                <label class="pl-1 pr-4" v-bind:style="{color: modelSearch.TYPE_BY=='BC' ? 'blue' : ''}" for="byBarcoe">{{$t('by_barcode')}}</label>
            </v-col>
            <v-col md="1" class="px-1 py-2" align="center">
              <BaseSelect
                          :label="$t('slip_type')"
                          v-model="modelSearch.SLIP_TYPE"
                          :lstData="dataList.lstSlipType"
                          item-text="NAME"
                          item-value="CODE"                          
                      />             
            </v-col>
            <v-col md="2" class="px-1 py-2" align="center">
              <BaseSelect
                          :label="$t('itemgrp')"
                          v-model="modelSearch.ITEMGRP"
                          :lstData="dataList.lstItemGrp"
                          item-text="TEXT"
                          item-value="PK"                          
                      />             
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <BaseInput :label="$t('item')" v-model="modelSearch.ITEM" />                      
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <BaseSelect
                          :label="$t('grid_type')"
                          v-model="modelSearch.GRD_TYPE"
                          :lstData="dataList.lstGrdType"
                          item-text="CODEDESC"
                          item-value="CODEKEY"                          
                      /> 
            </v-col>
            <v-col md="1" class="px-1 py-2">

            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="12" class="pa-1">
              <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail"                   
                    sel_procedure="LG_SEL_4080030_1_NOCACHE"
                    upd_procedure=""
                    select_mode="Single"
                    :auto_load="false"                  
                    :max_height="heightGridDetail"  
                    :gridGroupPanel="modelSearch.TYPE_BY=='GROUP'"  
                    :gridexpandAll="true"                     
                    :filter_paras="[
                      this.modelSearch.TYPE_BY, this.modelSearch.WH_PK, this.modelSearch.FROM_DT, this.modelSearch.TO_DT, this.modelSearch.FROM_TIME, 
                      this.modelSearch.TO_TIME, this.modelSearch.SLIP_NO, this.modelSearch.ITEMGRP, this.modelSearch.ITEM, this.modelSearch.PO_NO,
                      this.modelSearch.COMPANY, this.user.PK, this.modelSearch.WH_TYPE, this.modelSearch.SLIP_TYPE             
                    ]"                   
                    :update_paras="[]"
                    :header="[                                   
                      {dataField: 'WAREHOUSE',caption: this.$t('w_h'), allowEditing: false }, 
                      {dataField: 'PROD_DATE',caption: this.$t('prod_date'), allowEditing: false, dataType: 'date', visible: isVisible.PROD_DATE  },
                      {dataField: 'SLIP_NO',caption: this.$t('slip_no'), allowEditing: false, visible: isVisible.SLIP_NO },  
                      {dataField: 'REF_NO',caption: this.$t('ref_no'), allowEditing: false, visible: isVisible.REF_NO }, 
                      
                      {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, visible: isVisible.SEQ },                       
                      {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },                                                           
                      {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false }, 
                      {dataField: 'BC',caption: this.$t('barcode'), allowEditing: false, visible: isVisible.BC }, 
                      {dataField: 'IN_UOM',caption: this.$t('in_uom'), allowEditing: false },   

                      {dataField: 'TOTAL_QTY',caption: this.$t('total_qty'), allowEditing: false, formatFloat: 0, visible: isVisible.TOTAL_QTY, summaryType: 'sum' },
                      {dataField: 'IN_QTY',caption: this.$t('in_qty'), allowEditing: false, formatFloat: 0 , summaryType: 'sum'},
                      {dataField: 'UNIT_PRICE',caption: this.$t('unit_price'), allowEditing: false, formatFloat: 0 },
                      {dataField: 'ITEM_AMOUNT',caption: this.$t('item_amt'), allowEditing: false, formatFloat: 0, summaryType: 'sum' },
                        
                      
                      {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false },
                      {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false},
                      {dataField: 'PART_LIST',caption: this.$t('crt_by'), allowEditing: false },
                      {dataField: 'LINE',caption: this.$t('line'), allowEditing: false },
                      {dataField: 'CHARGER_NM',caption: this.$t('charger'), allowEditing: false, visible: isVisible.CHARGER_NM},
                      {dataField: 'DESCRIPTION',caption: this.$t('description'), allowEditing: false, visible: isVisible.DESCRIPTION},
                      {dataField: 'HHMM',caption: this.$t('hh_mm'), allowEditing: false },                                     
                     
                    ]"                        
                /> 
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>


import { DxSelectBox } from 'devextreme-vue';
import CellGridCheckbox from '@/components/table/CellGridCheckbox';
import DatePicker from '@/components/control/DatePicker';
import {
  DxDataGrid,
  DxColumn,
  DxPaging,
  DxSelection,
  DxGrouping,
  DxGroupPanel,
  DxFilterRow
} from 'devextreme-vue/data-grid';

var selectedRow = []
var selectedRowCancel = []
export default {
  
  layout: 'default',
  middleware: 'user',
  
  components: { DxSelectBox,
    DxDataGrid,
    DxColumn,
    DxPaging,
    DxSelection,
    DxGrouping,
    DxGroupPanel,
    DxFilterRow,
    'date-picker': DatePicker,
    },

  data: () => ({
    modelSearch: { COMPANY: "", FROM_DT: "", TO_DT: "", FROM_TIME: "", TO_TIME: "", TYPE_BY: "ITEM", ITEM: "",
                    SLIP_NO: "", GRD_TYPE: "", REPORT: "", PO_NO: "", WH_TYPE: "", WH_PK: "", ITEMGRP: "", SLIP_TYPE: ""},
    dataList: { lstCompany: [], lstGrdType: [], lstReport: [], lstWHType: [], lstWH: [], lstItemGrp: [], lstSlipType: []},
    dsGrdDetail:[],
    isVisible: { PROD_DATE: true, SLIP_NO: true, REF_NO: true, SEQ: true, CHARGER_NM: true, DESCRIPTION: true,
                  TOTAL_QTY: false, BC: false}
  }),
  watch:{
    "modelSearch.TYPE_BY"(val){
      switch(val){
        case 'ITEM':
          this.isVisible= { PROD_DATE: true, SLIP_NO: true, REF_NO: true, SEQ: true, CHARGER_NM: true, DESCRIPTION: true,
                  TOTAL_QTY: false, BC: false};
          break;
        case 'SUM':
          this.isVisible= { PROD_DATE: false, SLIP_NO: false, REF_NO: false, SEQ: false, CHARGER_NM: false, DESCRIPTION: false,
                  TOTAL_QTY: true, BC: false};
          break;
        case 'GROUP':

          break;
        case 'BC':
          this.isVisible= { PROD_DATE: true, SLIP_NO: true, REF_NO: true, SEQ: true, CHARGER_NM: true, DESCRIPTION: true,
                  TOTAL_QTY: false, BC: true};
          break;
      }      
      this.$refs.grdDetail.Clear();
      this.$refs.grdDetail.reRender();
    }
  },
  mounted() {   
    

    let today = new Date();
    this.modelSearch.FROM_DT = this._plusdate(today,"","d",-7);
    this.modelSearch.COMPANY = this.user.TCO_COMPANY_PK;

    this.onBodyInit();
  },

  computed: {
    user() { return this.$store.getters["auth/user"] },   
    heightGridDetail() { return this.windowHeight-260},
  },

  methods: { 

    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.$refs.grdDetail.loadData();
          break;
      }
    },

    async onBodyInit() {
      this.dataList.lstCompany = await this._getCompanyByUser2(this.user.PK);   
      this.dataList.lstSlipType = await this._getCommonCodePar('LGIN0204', 'I20');   
      this.dataList.lstSlipType.unshift({CODE: "", NAME: ""});
      this.dataList.lstReport = await this._getCommonCodePar('LGCM0050', 'fppr00140');
      this.dataList.lstItemGrp = await this._getItemGroupLG(this.user.PK, this.user.PR_LEVEL);    
      this.dataList.lstItemGrp.unshift({PK: "", TEXT: this.$t('all')});  
      this.dataList.lstWHType = await this._getCommonCode('LGIN0210'); 
      this.dataList.lstWHType.unshift({CODE: "", NAME: this.$t('all')});

      this.dataList.lstGrdType.push({CODEKEY: "10", CODEDESC: this.$t("option_grand")});
      this.dataList.lstGrdType.push({CODEKEY: "20", CODEDESC: this.$t("option_wh_subtotal")});
      this.dataList.lstGrdType.push({CODEKEY: "30", CODEDESC: this.$t("option_wh_date_subtotal")});
      this.modelSearch.GRD_TYPE = "10";
    },
    
    onChangeField(obj){
      switch(obj){
        case 'COMPANY':                     
        case 'WH_TYPE':
             this.getWH();
          break;
      }
    },

    async getWH()
    {
      this.dataList.lstWH = await this._getWarehouseLG("",this.user.PK,"FROM_WH","",this.modelSearch.COMPANY);
    },

  }
}
</script>
