<template>
  <div>
    <v-dialog id="sale-order-dialog" max-width="1300" v-model="dialogIsShow">
        <v-card>
          <v-card-title class="headline primary-gradient white--text py-2">{{ $t('get_so') }}</v-card-title>
          <v-card-text class="pa-0">
            <v-container>
              <v-row align="center" justify="space-between"  class="pt-2" >
                <v-col md="2" class="pt-0">
                  <BaseSelect
                          :label="$t('factory')"
                          v-model="modelSearch.v_Factory"
                          :lstData="dataList.lstFactory"
                          item-text="TEXT"
                          item-value="PK"                       
                      />
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseInput :label="$t('so_po_item')" v-model="modelSearch.v_so_po_item" />                    
                </v-col>
               <v-col md="2" class="pt-0">
                 <BaseInput :label="$t('part_list')" v-model="modelSearch.v_part_list" />                    
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseDatePicker :label="$t('date_from')" v-model="modelSearch.v_date_from" start />                               
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseDatePicker :label="$t('date_to')" v-model="modelSearch.v_date_to" start />                    
                </v-col>
                <v-col md="1" class="pt-0">
                  <BaseCheckbox :label="$t('balance_yn')" true-value="Y" false-value="N" v-model="modelSearch.v_bal_yn" />                     
                </v-col>
                <v-col md="1" class="pt-0">
                      <div class="d-flex justify-center">
                        <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnSearch')" />
                      </div>                   
                </v-col>               
              </v-row>
              <v-row dense align="start" justify="center">
                <v-col cols="12"  class="pt-0">
                  <DxDataGrid column-resizing-mode="widget" ref="grdFreeItemSearch" 
                    :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dataGrid1" 
                    :height="limitHeightGrd1"  :no-data-text="$t('no_data', 'common')"
                    :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onRowDblClick="onRowDblClickGrd1">

                    <DxColumn data-field="TLG_SA_SALEORDER_D_PK" 
                                dataType="number" :allow-editing="false" :visible="false"/>
                    <DxColumn data-field="PARTNER_NAME" :caption="$t('partner_name','common')" 
                                dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                    <DxColumn data-field="PO_NO" :caption="$t('po_no','common')" 
                                dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                    <DxColumn data-field="PART_LIST" :caption="$t('part_list','common')" 
                                dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />                                    
                    <DxColumn data-field="ETD" :caption="$t('etd','common')" 
                                dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                    <DxColumn data-field="TLG_IT_ITEM_PK" 
                                dataType="number" :allow-editing="false" :visible="false"/>
                    <DxColumn data-field="ITEM_CODE" :caption="$t('item_code','common')" 
                                dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                    <DxColumn data-field="ITEM_NAME" :caption="$t('item_accnm','common')" 
                                dataType="string" :allow-editing="false" width="200" css-class="cell-align-left" />
                    <DxColumn data-field="UOM" :caption="$t('uom','common')" 
                                dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                    <DxColumn data-field="ST_ORD_QTY" :caption="$t('st_ord_qty','common')" 
                                dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                    <DxColumn data-field="ORD_UOM" :caption="$t('ord_uom','common')" 
                                dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                    <DxColumn data-field="ORD_QTY" :caption="$t('ord_qty','common')" 
                                dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />                        
                    <DxColumn data-field="UNIT_PRICE" :caption="$t('unit_price','common')" 
                                dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                    <DxColumn data-field="AMOUNT" :caption="$t('amount','common')" 
                                dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                    <DxColumn data-field="PROD_QTY" :caption="$t('prod_qty','common')" 
                                dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                    <DxColumn data-field="BALANCE_QTY" :caption="$t('balance_qty','common')" 
                                dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" /> 
                    <DxColumn data-field="TABLE_NAME" :caption="$t('tablr_name','common')" 
                                dataType="string" :allow-editing="false" width="120" css-class="cell-align-left" />  
                    <DxColumn data-field="F_RATE" :caption="$t('f_rate','common')" 
                                dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />                                              
                    <DxColumn data-field="REF_UOM" :caption="$t('ref_uom','common')" 
                                dataType="string" :allow-editing="false" width="120" css-class="cell-align-left" />
                    <DxColumn data-field="QTY_U1" :caption="$t('ref_qty','common')" 
                                dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                    <DxColumn data-field="REF_UOM_2" :caption="$t('ref_uom_2','common')" 
                                dataType="string" :allow-editing="false" width="60" css-class="cell-align-left"/>
                    <DxColumn data-field="QTY_U2" :caption="$t('ref_qty_2','common')" 
                                dataType="number" :allow-editing="false" css-class="cell-align-right" />
                    <DxColumn data-field="TLG_SA_SALEORDER_M_PK" 
                                dataType="number" :allow-editing="false" :visible="false"/>

                    <DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
                    <DxSelection mode="multiple" show-check-boxes-mode="none" />
                  </DxDataGrid>
                </v-col>
              </v-row>
              <v-row dense align="start" justify="center">
                <v-col md="2" class="pt-0">
                  
                </v-col>
                <v-col md="2" class="pt-0">
                  
                </v-col>
                <v-col md="2" class="pt-0">
                  
                </v-col>
                <v-col md="2" class="pt-0">
                  
                </v-col>
                <v-col md="4" class="pt-0">
                  <v-row justify="end" class="mr-1">                                         
                      <BaseButton icon_type="select" :btn_text="$t('select')" :disabled="isProcessing" @onclick="onClickButton('btnSelectItemStock')"/>
                      <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnRemoveItemStock')"/>
                      <BaseButton icon_type="confirm" :btn_text="$t('get_data')" :disabled="isProcessing" @onclick="onClickButton('btnGetItemStock')"/>
                    </v-row> 
                </v-col>               
              </v-row>
              <v-row dense align="start" justify="center">
                <v-col cols="12"  class="pt-0">
                  <DxDataGrid column-resizing-mode="widget" ref="grdFreeItemSelect" 
                    :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dataGrid2" 
                    :height="limitHeightGrd2" :no-data-text="$t('no_data', 'common')"
                    :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onRowDblClick="onRowDblClickGrd2" >

                    <DxColumn data-field="TLG_SA_SALEORDER_D_PK" 
                                dataType="number" :allow-editing="false" :visible="false"/>
                    <DxColumn data-field="PARTNER_NAME" :caption="$t('partner_name','common')" 
                                dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                    <DxColumn data-field="PO_NO" :caption="$t('po_no','common')" 
                                dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                    <DxColumn data-field="PART_LIST" :caption="$t('part_list','common')" 
                                dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />                                    
                    <DxColumn data-field="ETD" :caption="$t('etd','common')" 
                                dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                    <DxColumn data-field="TLG_IT_ITEM_PK" 
                                dataType="number" :allow-editing="false" :visible="false"/>
                    <DxColumn data-field="ITEM_CODE" :caption="$t('item_code','common')" 
                                dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                    <DxColumn data-field="ITEM_NAME" :caption="$t('item_accnm','common')" 
                                dataType="string" :allow-editing="false" width="200" css-class="cell-align-left" />
                    <DxColumn data-field="UOM" :caption="$t('uom','common')" 
                                dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                    <DxColumn data-field="ST_ORD_QTY" :caption="$t('st_ord_qty','common')" 
                                dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                    <DxColumn data-field="ORD_UOM" :caption="$t('ord_uom','common')" 
                                dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                    <DxColumn data-field="ORD_QTY" :caption="$t('ord_qty','common')" 
                                dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />                        
                    <DxColumn data-field="UNIT_PRICE" :caption="$t('unit_price','common')" 
                                dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                    <DxColumn data-field="AMOUNT" :caption="$t('amount','common')" 
                                dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                    <DxColumn data-field="PROD_QTY" :caption="$t('prod_qty','common')" 
                                dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                    <DxColumn data-field="BALANCE_QTY" :caption="$t('balance_qty','common')" 
                                dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" /> 
                    <DxColumn data-field="TABLE_NAME" :caption="$t('tablr_name','common')" 
                                dataType="string" :allow-editing="false" width="120" css-class="cell-align-left" />  
                    <DxColumn data-field="F_RATE" :caption="$t('f_rate','common')" 
                                dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />                                              
                    <DxColumn data-field="REF_UOM" :caption="$t('ref_uom','common')" 
                                dataType="string" :allow-editing="false" width="120" css-class="cell-align-left" />
                    <DxColumn data-field="QTY_U1" :caption="$t('ref_qty','common')" 
                                dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                    <DxColumn data-field="REF_UOM_2" :caption="$t('ref_uom_2','common')" 
                                dataType="string" :allow-editing="false" width="60" css-class="cell-align-left"/>
                    <DxColumn data-field="QTY_U2" :caption="$t('ref_qty_2','common')" 
                                dataType="number" :allow-editing="false" :visible="false" css-class="cell-align-right" />
                    <DxColumn data-field="TLG_SA_SALEORDER_M_PK" 
                                dataType="number" :allow-editing="false" :visible="false"/>

                    <DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
                    <DxSelection mode="multiple" show-check-boxes-mode="none" />
                  </DxDataGrid>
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
  name: 'free-item-ei-dialog',
  components: { CellGridTextField, AlertDialog,
  DatePicker: () => import("@/components/control/DatePicker")
  },
  data: () => ({
    dialogIsShow: false,
    dataList: {lstFactory: []},
    modelSearch : {v_Factory: "",v_so_po_item:"",v_date_from:"",v_date_to:"", v_part_list: "", v_bal_yn: "Y"},
    dataGrid1: [],
    dataGrid2: []
  }),
  watch: {
    dialogIsShow(val) {
        if(val === true) {          
        }
    },
  },
 
  
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeightGrd1() { return 300 },
    limitHeightGrd2() { return 300 },
  },
  methods: {
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.$refs.grdFreeItemSearch.instance.deselectAll();
          this.AC_SEL_SALE_ORDER_DIALOG_1([this.modelSearch.v_Factory,this.modelSearch.v_date_from , this.modelSearch.v_date_to, this.modelSearch.v_so_po_item, 
                                          this.modelSearch.v_bal_yn? 'Y' : 'N', this.modelSearch.v_part_list]);
          break;
        case 'btnSelectItemStock':
            var arrRowSelected =  this.$refs.grdFreeItemSearch.instance.getSelectedRowsData();
            for(let i = 0; i < arrRowSelected.length; i++){
              let rowIdxGrd1 = this.getPositionRow('GRID_SEARCH', arrRowSelected[i]);
              this.dataGrid2.unshift(this.objRowSelected(arrRowSelected[i]));
              this.setColorRow(true, rowIdxGrd1);
            }
          break;
        case 'btnGetItemStock':
          this.callBackData(this.dataGrid2);
          break;
        case 'btnRemoveItemStock':
          var arrRowSelected =  this.$refs.grdFreeItemSelect.instance.getSelectedRowsData();
          for(let i = 0; i < arrRowSelected.length; i++){
              let rowIdxGrd1 = this.getPositionRow('GRID_SEARCH', arrRowSelected[i]);
              //let rowIdxGrd2 = this.getPositionRow('GRID_SELECTED', arrRowSelected[i]);
              this.dataGrid2.unshift(this.objRowSelected(arrRowSelected[i]));
              this.setColorRow(true, rowIdxGrd1);
            }
          break;
      }
    },
    onRowDblClickGrd1(_event){
      if(!this.isExists(_event.data)){
        this.dataGrid2.unshift(this.objRowSelected(_event.data));
        this.setColorRow(true, _event.dataIndex);
      }
    },
    onRowDblClickGrd2(_event){
      let rowSelected = _event.data;
      let rowIdxGrd1 = this.getPositionRow('GRID_SEARCH', rowSelected);
      if(rowIdxGrd1!=-1){
        this.setColorRow(false, rowIdxGrd1);
      }
      this.dataGrid2.splice(_event.dataIndex,1);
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
    isExists(rowSelected){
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
    async AC_SEL_SALE_ORDER_DIALOG_1(_param) {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_4080010_POP01_1',
        para: _param
      }
      this.dataGrid1 = await this._dsoCall(dso, 'select', false);
    },
    /*hasValueContain(value){
      if(!this._hasValue(value)){
        return "";
      }
      return value;
    },*/
  
    callBackData(_data) {
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
    },
   /*list load data listbox: */
		async LG_LST_4080010_LISTBOX(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_4080010',
        para: _param
			}
			switch(_param[0]){
        case "FACTORY":
          this.dataList.lstFactory = await this._dsoCall(dso, 'select', false);
          //this.dataList.lstFactory.unshift({CODEKEY: "", CODEDESC: "All"});
          this.modelSearch.v_Factory = "";
          //this.model_Right.IN_WH_PK = "";
          break;
        
      }
    },
  }
}
</script>

<style>
  .btn{
    min-width: 100px;
    min-height: 30px;
    max-width: 100px;
    max-height: 30px;
  }
</style>
