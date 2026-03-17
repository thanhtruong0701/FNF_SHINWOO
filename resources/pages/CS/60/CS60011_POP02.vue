<!--
vng-201: PQH 
2020-07-06: Dialog for get data current stock
-->
<template>
<div>
  <v-dialog id="Stock_dialog" max-width="1200" v-model="dialogIsShow">
      <v-card>
        <v-card-title class="headline primary-gradient white--text py-2">
          <span>{{ $t("stock_item_dialog") }}</span>
          <v-spacer></v-spacer>
          <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
        </v-card-title>
        <v-card-text class="pa-0">
          <v-container>
            <v-row class="pt-1" align="center" justify="space-between" >                        
                       <v-col md="4" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            readonly
                            :clearable="false"
                            dense
                            hide-details
                          />
                        </v-col>                          
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_RO_NO"
                            :label="$t('ro_no')"                   
                            clearable
                            dense
                            hide-details
                          />
                        </v-col>                         
                      
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_LOT_NO"
                            :label="$t('lot_no')"                   
                            clearable
                            dense
                            hide-details
                          />
                        </v-col>  
                        <v-col cols="2" class="pt-0">
                           <v-select v-model="modelSearch.P_STORAGE_TYPE" :label="$t('p_storage_type')" :disabled="true" :items="dataList.lstStorageType" item-value="CODE" item-text="NAME" 
                              placeholder=" "  dense cache-items hide-details />                                                
                      </v-col>                                                
              <v-col md="2" class="pt-0" align="right">
                <v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearch')" :title="$t('btn_search')"
                :loading="isProcessing"  >
                  <v-icon>mdi-magnify</v-icon>
                </v-btn>
              </v-col>                                                                
            </v-row>  

            <v-row class="pt-1" align="center" justify="space-between" >  
              <v-col md="4" class="pt-0" align="right">
                <v-select v-model="modelSearch.P_ITEMGRP_PK" :label="$t('item_group')" :items="dataList.lstItemGrp" item-value="CODEKEY" item-text="CODEDESC" 
                      placeholder=" "  dense cache-items hide-details />
              </v-col>
              <v-col md="2" class="pt-0">
                <v-text-field :label="$t('item')" v-model="modelSearch.P_ITEM_SEARCH" 
                @keypress.enter="onClickButton('btnSearch')"
                placeholder=" " clearable dense hide-details  />
              </v-col>
              <v-col md="2"  class="pt-0">
                            <date-picker
                                      :inputValue="modelSearch.P_EXP_DATE_FROM"
                                      :label="$t('expired_date_from')"
                                      @returnValue="modelSearch.P_EXP_DATE_FROM = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                                          
              </v-col>  
              <v-col md="2"  class="pt-0">
                            <date-picker
                                      :inputValue="modelSearch.P_EXP_DATE_TO"
                                      :label="$t('expired_date_to')"
                                      @returnValue="modelSearch.P_EXP_DATE_TO = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                                          
              </v-col>  
               <v-col md="2"  class="pt-0">
                                                                                 
              </v-col>  
            </v-row>
             
            <v-row dense align="start" justify="center">
              <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdFreeItemSearch"                   
                    sel_procedure="CW_SEL_CS40010_POP01_1_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    @cellDblClick="onRowDblClickGrd1"
                    :auto_load="false"
                    :max_height="limitHeightGrd1"
                   
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TCO_BUSPLACE_PK,
                          this.modelSearch.P_TCO_BUSPARTNER_PK,
                          this.modelSearch.P_ITEMGRP_PK,
                          this.modelSearch.P_RO_NO,
                          this.modelSearch.P_ITEM_SEARCH,
                          this.modelSearch.P_LOT_NO,
                          this.modelSearch.P_EXP_DATE_FROM,
                          this.modelSearch.P_EXP_DATE_TO,
                          this.modelSearch.P_STORAGE_TYPE  
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[  
                    {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' },                     
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },  
                    {dataField: 'RO_DATE',caption: this.$t('ro_date'), allowEditing: false, dataType:'date' }, 
                    {dataField: 'CATEROGY',caption: this.$t('category'), allowEditing: false },
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },
                    {dataField: 'UOM',caption: this.$t('unit'), allowEditing: false },
                    {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1  },
                    {dataField: 'STOCK_QTY',caption: this.$t('stock_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2,summaryType:'sum' },
                    {dataField: 'BOOK_QTY',caption: this.$t('book_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2,summaryType:'sum' },
                    {dataField: 'P_COUNT',caption: this.$t('count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType:'sum' },
                    {dataField: 'QTY',caption: this.$t('qty_kg'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, summaryType:'sum' },
                    {dataField: 'P_SIZE',caption: this.$t('p_size'), allowEditing: false }, 
                    {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false }, 
                    {dataField: 'EXPIRE_DATE',caption: this.$t('expire_date'), allowEditing: false, dataType:'date' }, 
                    {dataField: 'MANUFACT_DATE',caption: this.$t('manu_date'), allowEditing: false, dataType:'date' }                                                                    
                  ]"                        
                  />
                </v-col>                        
            </v-row>
            <v-row dense align="start" justify="center">
              <v-col md="8" class="pt-0">                
              </v-col>            
              <v-col md="4" class="pt-0" align="right">
                <v-btn icon tile dark color="warning"  @click="onClickButton('btnSelectItemStock')" :title="$t('btn_select')">
                  <v-icon>mdi-hand</v-icon>
                </v-btn>
                <v-btn icon tile dark color="error"  @click="onClickButton('btnRemoveItemStock')" :title="$t('btn_remove')">
                  <v-icon>mdi-delete</v-icon>
                </v-btn>
                <v-btn icon tile dark color="success"  @click="onClickButton('btnGetItemStock')" :title="$t('btn_get')">
                  <v-icon>mdi-check</v-icon>
                </v-btn>
              </v-col>
            </v-row>
            <v-row dense align="start" justify="center">
              <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdFreeItemSelect"                   
                    select_mode="MultipleHideBox"
                    @cellDblClick="onRowDblClickGrd2"
                    :auto_load="false"
                    :max_height="limitHeightGrd2"
                   
                    :filter_paras="[                         
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[  
                    {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' },                     
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },  
                    {dataField: 'RO_DATE',caption: this.$t('ro_date'), allowEditing: false, dataType:'date' }, 
                    {dataField: 'CATEROGY',caption: this.$t('category'), allowEditing: false },
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },
                    {dataField: 'UOM',caption: this.$t('unit'), allowEditing: false },
                    {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                    {dataField: 'P_COUNT',caption: this.$t('count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2,summaryType:'sum' },
                    {dataField: 'QTY',caption: this.$t('qty_kg'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3,summaryType:'sum' },
                    {dataField: 'P_SIZE',caption: this.$t('p_size'), allowEditing: false }, 
                    {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false }, 
                    {dataField: 'EXPIRE_DATE',caption: this.$t('expire_date'), allowEditing: false, dataType:'date' }, 
                    {dataField: 'MANUFACT_DATE',caption: this.$t('manu_date'), allowEditing: false, dataType:'date' }                                                                   
                  ]"                        
                  />
                </v-col>            
            </v-row>
          </v-container>
        </v-card-text>
      </v-card>
    </v-dialog>
    
      <alert-dialog ref="alertDialog"></alert-dialog>
    </div>
</template>

<script>
import CellGridTextField from '@/components/table/CellGridTextField'
import AlertDialog from '@/components/dialog/AlertDialog'
export default {
  name: 'free-item-dialog',
  components: { CellGridTextField, AlertDialog},
  data: () => ({
    dialogIsShow: false,
    dataList: {lstItemGrp: [], lstStorageType: []},
     
     modelSearch:{
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_TCO_BUSPARTNER_PK: "", 
      P_ITEMGRP_PK: "",      
      P_CONSIGNOR: "",
      P_RO_NO: "",
      P_ITEM_SEARCH: "",
      P_LOT_NO: "",
      P_EXP_DATE_FROM: "",
      P_EXP_DATE_TO: "",     
      P_STORAGE_TYPE : ""
    },
  
    dataGrid1: [],
    dataGrid2: []
  }),
  watch: {
    dialogIsShow(val) {
      if(val === false) {
        this.$refs.grdFreeItemSearch.Clear();
        this.$refs.grdFreeItemSelect.Clear();
      }else{      
        if(this.dataList.lstItemGrp.length==0){
          this.LG_LST_FREEITEM_DIALOG( ["ITEMGRP",this.P_TCO_COMPANY_PK, this.user.PK,'']);
        }        
        this.dataGrid1 = [];
        this.dataGrid2 = [];
      }
    },
  },
  mounted(){
    
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeightGrd1() { return 300 },
    limitHeightGrd2() { return 300 },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  created() {
    console.log('created - paras Item Info Create 11')  
  },
  methods: {
    onAfterLoad()
    {

    },
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.$refs.grdFreeItemSearch.loadData();         
          break;
        case 'btnSelectItemStock':
            var arrRowSelected =  this.$refs.grdFreeItemSearch.getSelectRowsData();
            for(var i = 0; i < arrRowSelected.length; i++){
                this.onAddGrd1(arrRowSelected[i]);
            }
          break;
        case 'btnGetItemStock':
          this.callBackData(this.$refs.grdFreeItemSelect.getDataSource());
          break;
        case 'btnRemoveItemStock':
          this.$refs.grdFreeItemSelect.deleteRows();
          break;
      }
    },
    onRowDblClickGrd1(_even){
      // if(!this.isExists(_event.data)){
      //   this.dataGrid2.unshift(this.objRowSelected(_event.data));
      //   this.setColorRow(true, _event.dataIndex);
      // }
      let entry = _even.data;
      this.onAddGrd1(entry);      
    },

    onAddGrd1(entry){     
      let idx = this.$refs.grdFreeItemSelect.getDataSource().findIndex((d) => d["PK"] == entry.PK);
      if (idx >= 0) {
         this.$refs.alertDialog.showAlert( "warning","warning",this.$t("duplicate_data") );
      } 
      else 
      {
          this.$refs.grdFreeItemSelect.addRowStruct({
                  PK: entry.PK,
                  SEQ: this.$refs.grdFreeItemSelect.getDataSource().length + 1,
                  RO_NO: entry.RO_NO,
                  RO_DATE: entry.RO_DATE,
                  CATEROGY: entry.CATEROGY,
                  ITEM_CODE: entry.ITEM_CODE,
                  ITEM_NAME: entry.ITEM_NAME,
                  UOM: entry.UOM,
                  W_COUNT: entry.W_COUNT,
                  P_COUNT: entry.P_COUNT,
                  QTY: entry.QTY,
                  P_SIZE: entry.P_SIZE,
                  LOT_NO: entry.LOT_NO,
                  EXPIRE_DATE: entry.EXPIRE_DATE,
                  MANUFACT_DATE: entry.MANUFACT_DATE,
                  TLG_IT_ITEM_PK: entry.TLG_IT_ITEM_PK,
                  TLG_RO_M_PK: entry.TLG_RO_M_PK,
                  TLG_RO_D_PK: entry.TLG_RO_D_PK               
                });
      }          
    },
   
    onRowDblClickGrd2(_event){
      this.$refs.grdFreeItemSelect.deleteRows();
    },
    getPositionRow(_Grid, _data){
      var rowIdx = -1;
      if(_Grid == "GRID_SEARCH"){
        rowIdx = this.$refs.grdFreeItemSearch.instance.getRowIndexByKey(_data);
      }else if(_Grid == "GRID_SELECTED"){
        rowIdx = this.$refs.grdFreeItemSelect.instance.getRowIndexByKey(_data);
      }
      return rowIdx;
    },
    objRowSelected(rowData){
      let rowSelected = {};
      let lstColumn = Object.keys(rowData);
      for(let i = 0; i< lstColumn.length; i++){
        rowSelected[lstColumn[i]] = rowData[lstColumn[i]];
      }
      return rowSelected;
    },
    isExists_old(rowSelected){
      let rowIdx = this.getPositionRow('GRID_SELECTED', rowSelected);
      if(rowIdx != -1){
        this.$refs.alertDialog.showAlert("error", "Error", "DUPLICATE_DATA");
        return true;
      }
      return false;
    },
    setColorRow(isMarked, idx) {
      if(isMarked){
        this.$refs.grdFreeItemSearch.instance.getRowElement(idx)[0].style.backgroundColor = "#ff5252";
      }else{
        this.$refs.grdFreeItemSearch.instance.getRowElement(idx)[0].style.backgroundColor = "";
      }
    },
   
    hasValueContain(value){
      if(!this._hasValue(value)){
        return "";
      }
      return value;
    },
    callBackData(_data) {
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
      //this.dataGrid1 = [];
      //this.dataGrid2 = [];
    },
    async LG_LST_FREEITEM_DIALOG(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_FREEITEM_DIALOG',
        para: _param
			}
			switch(_param[0]){
        case 'ITEMGRP':
          this.dataList.lstItemGrp = await this._dsoCall(dso, 'select', false);
          this.dataList.lstItemGrp.unshift({CODEKEY: "", CODEDESC: "All"});
          if(this.dataList.lstItemGrp.length>0){
            this.gw_ItemGrp_PK.value = this.dataList.lstItemGrp[0].CODEKEY;
          }
          break;
      }
		},
  }
}
</script>
