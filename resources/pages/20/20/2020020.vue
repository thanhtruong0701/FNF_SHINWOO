<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-card  class="px-1 py-2">
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="2">
          <date-control type='years' :value="modelSearch.YEAR" @returnValue="modelSearch.YEAR = $event" :label="$t('year')" />
        </v-col>
        <v-col md="2" class="px-1 py-2" align="right">
          <v-select :label="$t('company')" v-model="modelSearch.COMPANY" :items="dataList.lstCompany" item-text="CODEDESC" item-value="CODEKEY"
                        placeholder=" " persistent-hint dense hide-details/>
        </v-col>
        <v-col md="2" class="px-1 py-2" align="right">
          <v-text-field v-model="modelSearch.ITEM" :label="$t('item')"  placeholder=" " clearable dense hide-details  />
        </v-col>
        
        <v-col md="2" class="px-1 py-2" align="right">
          <v-select :label="$t('use_yn')" v-model="modelSearch.USE_YN" :items="dataList.lstUseYN" item-text="CODEDESC" item-value="CODEKEY"
                        placeholder=" " persistent-hint dense hide-details/>
        </v-col>
        <v-col md="1" class="px-1 py-2">
          
        </v-col>
        <v-col md="3" class="px-1 py-2" align="right">
          <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onClickButton('btnSearch')" :title="$t('btn_search')">
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
          <v-btn icon tile color="success" :disabled="isProcessing" @click="onClickButton('btnAddNew')">
            <v-icon>mdi-plus-thick</v-icon>
          </v-btn>
          <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onClickButton('btnSave')">
            <v-icon>mdi-content-save</v-icon>
          </v-btn>
          <v-btn icon tile color="error" :disabled="isProcessing" @click="onClickButton('btnDelete')">
            <v-icon>mdi-delete</v-icon>
          </v-btn>
          <v-btn icon tile color="success" :disabled="isProcessing" @click="onClickButton('btnUpdateQty')">
            <v-icon>mdi-open-in-new</v-icon>
          </v-btn>
        </v-col>
      </v-row>
      <v-row align="center" justify="space-between" no-gutters>
        <v-col cols="12">
          <DxDataGrid column-resizing-mode="widget" ref="refGrdDetail" 
                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdDetail" 
                :height="limitHeightGrd1" :no-data-text="$t('no_data', 'common')"
                :paging="{ pageSize: 300 }"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onCellPrepared="onCellPrepared"
                @init-new-row="initNewRow" @row-inserted="rowInserted" @row-updated="checkUpdated" :onRowDblClick="onRowDblClickGrdDetail" :onCellClick="onCellClickGrdDetail">
                <DxSelection mode="single" show-check-boxes-mode="none" />
                <DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
                <DxKeyboardNavigation :edit-on-key-press="true" />

                <DxColumn data-field="PK" :visible="false"
                          dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="COMPANY_NM" :caption="$t('company')" :visible="false"
                            data-type="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="INTERNAL_TRANS" :caption="$t('internal_transaction')" :visible="false"
                            data-type="string" :allow-editing="false" width="100" css-class="cell-align-center"/>
                <DxColumn data-field="ITEM_CODE" :caption="$t('item_code')" 
                            data-type="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                <DxColumn data-field="ITEM_NAME" :caption="$t('item_name')" 
                            data-type="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                <DxColumn data-field="RAW_MAT_STR" :caption="$t('raw_material')" 
                            data-type="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                <DxColumn data-field="UNIT_COST" :caption="$t('unit_price')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="90" css-class="cell-align-right"/>
                <DxColumn data-field="CCY" :caption="$t('ccy')" 
                            data-type="string" :allow-editing="false" width="60" css-class="cell-align-left"/>
                <DxColumn data-field="RAW_WEIGHT" :caption="$t('raw_weight')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="90" css-class="cell-align-right"/>
                <DxColumn data-field="UOM" :caption="$t('uom')" 
                            data-type="string" :allow-editing="false" width="60" css-class="cell-align-left"/>


                <DxColumn data-field="JAN_QTY" :caption="$t('jan_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="true" width="80" css-class="cell-align-right"/>
								<DxColumn data-field="FEB_QTY" :caption="$t('feb_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="true" width="80" css-class="cell-align-right"/>
								<DxColumn data-field="MAR_QTY" :caption="$t('mar_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="true" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="APR_QTY" :caption="$t('apr_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="true" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="MAY_QTY" :caption="$t('may_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="true" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="JUN_QTY" :caption="$t('jun_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="true" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="JUL_QTY" :caption="$t('jul_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="true" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="AUG_QTY" :caption="$t('aug_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="true" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="SEP_QTY" :caption="$t('sep_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="true" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="OCT_QTY" :caption="$t('oct_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="true" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="NOV_QTY" :caption="$t('nov_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="true" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="DEC_QTY" :caption="$t('dec_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="true" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="TTL_QTY_YEAR" :caption="$t('ttl_qty_year')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="100" css-class="cell-align-right"/>
                <DxColumn data-field="TTL_AMT" :caption="$t('ttl_amt')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="100" css-class="cell-align-right"/>
					</DxDataGrid>
        </v-col>
      </v-row>
    </v-card>
    <register-dialog ref="refRegisterDialog"  @callBackData="callBackRegister" />
    <update-month-dialog ref="refUpdateMonthDialog" />
    <delete-confirm-dialog ref="refDeleteConfirm" :dialogInfo="[$t('do_you_want_delete'),'warning']" @onConfirm="onDelete()" />
  </v-container>
</template>

<script>

import CellGridTextField from '@/components/table/CellGridTextField'
import CellGridSelect from '@/components/table/CellGridSelect'
import CellGridCheckbox from '@/components/table/CellGridCheckbox'
import CellGridDatePicker from '@/components/table/CellGridDatePicker'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'
import AlertDialog from '@/components/dialog/AlertDialog'
import DatePicker from '@/components/control/DatePicker';
import DateControl from '@/components/control/DateControl';
import RegisterDialog from '@/components/part/20/20/2020020_pop_1_register';
import UpdateMonthDialog from '@/components/part/20/20/2020020_pop_3_month';
export default {
  layout: 'default',
  middleware: 'user',

  components: { CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker, 
                ConfirmDialog, AlertDialog,
                'date-picker': DatePicker,
                'date-control': DateControl,
                'register-dialog': RegisterDialog,
                'delete-confirm-dialog': ConfirmDialog,
                'update-month-dialog': UpdateMonthDialog},
  data: () => ({
    dataList: {lstCompany: [], lstUseYN: []},
    modelSearch: {MONTH: "", ITEM: "", COMPANY: "", USE_YN: "Y"},
    dsGrdDetail: [],
  }),
  created() {
		/*TODO: */

  },
  watch: {
    "modelSearch.MONTH"(val){
      this.onChangeField('MONTH');
    }
  },
  mounted(){
    /*TODO: */
    this.onBindDataList();
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeightGrd1() { return this.windowHeight-160 },
	},
  methods: {
    onBindDataList(){
      this.dataList.lstUseYN.push({CODEKEY: "", CODEDESC: this.$t('option_all')});
      this.dataList.lstUseYN.push({CODEKEY: "Y", CODEDESC: this.$t('option_yes')});
      this.dataList.lstUseYN.push({CODEKEY: "N", CODEDESC: this.$t('option_no')});
      this.modelSearch.USE_YN = "Y";

      this.LG_LST_2020020(['COMPANY',this.user.TCO_COMPANY_PK, this.user.PK]);
    },
    onChangeField(obj){
      switch(obj){
        case 'MONTH':
          this.dsGrdDetail = [];
          
          break;
      }
    },
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.DSO_GRD_2020020_1('select');
          break;
        case 'btnAddNew':
          this.$refs.refRegisterDialog.dialogIsShow = true;
          break;
        case 'btnSave':
          this.DSO_GRD_2020020_1('update');
          break;
        case 'btnDelete':
          this.$refs.refDeleteConfirm.dialogIsShow = true;
          break;
        case 'btnUpdateQty':
          this.$refs.refUpdateMonthDialog.dialogIsShow = true;
          break;
      }
    },
    onDelete(){
      var arrRowSelected =  this.$refs.refGrdDetail.instance.getSelectedRowsData();
      var isUpdate = false;
      for(var i = 0; i < arrRowSelected.length; i++){
        if(this._hasValue(arrRowSelected[i].PK)){
          var arrIdx = this.dsGrdDetail.findIndex(e => e.PK == arrRowSelected[i].PK);
          this.dsGrdDetail[arrIdx]._rowstatus = 'DELETE';
          isUpdate = true;
        }
      }
        
      if(isUpdate){
        this.DSO_GRD_2020020_1('update');
      }
    },
    onRowDblClickGrdDetail(e){
      var rowSelected = e.data;
      if(this._hasValue(rowSelected.PK)){
        this.$refs.refRegisterDialog.dialogIsShow = true;
        this.$refs.refRegisterDialog.onSearch(rowSelected.PK, this.modelSearch.YEAR);
      }
    },
    onCellPrepared(e) {
      if (e.rowType == "data") {
        var dataField = e.column.dataField;
        if(dataField == "JAN_QTY" || dataField == "FEB_QTY" || dataField == "MAR_QTY" || dataField == "APR_QTY" || dataField == "MAY_QTY" || 
            dataField == "JUN_QTY" || dataField == "JUL_QTY" || dataField == "AUG_QTY" || dataField == "SEP_QTY" || dataField == "OCT_QTY" || 
            dataField == "NOV_QTY" || dataField == "DEC_QTY"){
          e.cellElement.style.backgroundColor = "#F9FBE7";
        }
      }
    },
    onCellClickGrdDetail(e){
      this.$refs.refGrdDetail.instance.focus(e.cellElement);
    },
    callBackRegister(obj){
      if(obj == "UPDATE"){
        this.onClickButton('btnSearch');
      }
    },
    initNewRow(e) {
      e.data._rowstatus = "INSERT";
    },

    rowInserted(e) {
      this.dsGrdDetail.unshift(e.data);
      this.dsGrdDetail.pop();
    },

    checkUpdated(e) {
      if (!e.cancel) {
        if (e.data._rowstatus !== "INSERT") {
          e.data._rowstatus = "UPDATE";
        }
        this.onCalculateDetail(e.data);
      }
    },
    onCalculateDetail(item){
      item.TTL_QTY_YEAR = Number(item.JAN_QTY) + Number(item.FEB_QTY) + Number(item.MAR_QTY) + Number(item.APR_QTY) + Number(item.MAY_QTY)
                           + Number(item.JUN_QTY) + Number(item.JUL_QTY) + Number(item.AUG_QTY) + Number(item.SEP_QTY) + Number(item.OCT_QTY)
                            + Number(item.NOV_QTY) + Number(item.DEC_QTY);
      item.TTL_AMT = Number(item.TTL_QTY_YEAR) * Number(item.UNIT_COST);
    },
    async DSO_GRD_2020020_1(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_2020020_1',
        updpro: "LG_UPD_2020020_1",
        para: [this.modelSearch.YEAR, this.modelSearch.COMPANY, this.modelSearch.ITEM, this.modelSearch.USE_YN],
        elname: ["_rowstatus", "PK", "JAN_QTY", "FEB_QTY",  "MAR_QTY", "APR_QTY", "MAY_QTY", "JUN_QTY", "JUL_QTY", "AUG_QTY"
                  , "SEP_QTY", "OCT_QTY", "NOV_QTY", "DEC_QTY"],
        data: this.dsGrdDetail
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.dsGrdDetail = row;
      }
    },
    /*NOTE: */
		async LG_LST_2020020(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_2020020',
        para: _param
			}
			switch(_param[0]){
        case 'COMPANY':
          this.dataList.lstCompany = await this._dsoCall(dso, 'select', false);
          this.dataList.lstCompany.unshift({CODEKEY: "", CODEDESC: this.$t("option_all")});
          this.modelSearch.COMPANY = "";
          break;
      }
    },
	},
}
</script>
