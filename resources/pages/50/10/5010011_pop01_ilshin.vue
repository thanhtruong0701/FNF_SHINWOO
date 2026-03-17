<template>
<div>
  <v-dialog id="deli_plan" max-width="1300" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("so_stock") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-text class="pa-0">
        <v-container>
          <v-row class="pt-1" align="center" justify="space-between">
            <v-col md="2" class="pt-0">
              <BaseInput :label="$t('partner_name')" v-model="modelSearch1.P_PARTNER_NAME" readonly />
            </v-col>
            <v-col md="1" class="pt-0">
              <BaseSelect :label="$t('date_type')" v-model="modelSearch1.P_DATE_TYPE" :lstData="dataList.lstDateType" item-text="NAME" item-value="CODE" />
            </v-col>
            <v-col md="3" class="pa-0">
              <v-row>
                <v-col md="6" class="pt-0">
                  <BaseDatePicker :label="$t('from_date')" v-model="modelSearch1.P_FROM_DT" start />
                </v-col>
                <v-col md="6" class="pt-0">
                  <BaseDatePicker :label="$t('date_to')" v-model="modelSearch1.P_TO_DT" default />
                </v-col>
              </v-row>
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseInput :label="$t('so_po_no')" v-model="modelSearch1.P_SLIP_PO" />
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseInput :label="$t('item')" v-model="modelSearch1.P_ITEM" />
            </v-col>
            <v-col md="1" class="pt-0">
              <BaseCheckbox :label="$t('balance')" true-value="Y" false-value="N" v-model="modelSearch1.P_BAL_YN" />
            </v-col>

            <v-col md="1" class="pt-0" align="right">
              <v-row justify="end" class="mr-1">
                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')" />
              </v-row>
            </v-col>
          </v-row>
          <v-row dense align="start" justify="center">
            <v-col cols="12" class="pt-0">
              <DataGridView column-resizing-mode="widget" ref="grdDetail" sel_procedure="LG_SEL_5010011_1_NC" upd_procedure="" select_mode="MultipleHideBox" @cellClick="onRowClickGrd1" :auto_load="false" :max_height="limitHeightGrd1" :filter_paras="[ modelSearch1.P_COMPANY_PK, modelSearch1.P_TCO_BUSPARTNER_PK, modelSearch1.P_DATE_TYPE, modelSearch1.P_FROM_DT, modelSearch1.P_TO_DT, modelSearch1.P_SLIP_PO, modelSearch1.P_ITEM, modelSearch1.P_BAL_YN ]" :update_paras="[ 'TLG_SA_SALEORDER_D_PK' ]" :header="header1" />
            </v-col>
          </v-row>
          <v-row dense align="start" justify="center">
            <v-col md="2" class="pt-0">
              <BaseSelect :label="$t('warehouse')" v-model="modelSearch2.P_WH_PK " :lstData="dataList.lstWH" item-text="TEXT" item-value="PK" />
            </v-col>
            <v-col md="2" class="pt-0" align="right">
              <BaseSelect :label="$t('item_group')" v-model="modelSearch2.P_ITEMGRP_PK " :lstData="dataList.lstItemGrp" item-text="TEXT" item-value="PK" />
            </v-col>
            <v-col md="2" class="pt-0" align="right">
              <BaseInput :label="$t('item')" v-model="modelSearch2.P_ITEM_CODE" />
            </v-col>
            <v-col md="2" class="pt-0" align="right">
              <BaseInput :label="$t('lot_no')" v-model="modelSearch2.P_LOT_NO" />
            </v-col>
            <v-col md="4" class="pt-0" align="right">
              <v-row justify="end" class="mr-1">
                <BaseButton icon_type="set" :btn_text="$t('select_item')" :disabled="false" @onclick="onClickButton('btnSelectItemStock')" />
              </v-row>
            </v-col>
          </v-row>
          <v-row dense align="start" justify="center">
            <v-col cols="12" class="pt-0">
              <DataGridView column-resizing-mode="widget" ref="grdStock" sel_procedure="LG_SEL_5010011_2_NC" select_mode="Multiple" :auto_load="false" :max_height="limitHeightGrd2" :filter_paras="[ modelSearch2.P_WH_PK, modelSearch2.P_ITEMGRP_PK, modelSearch2.P_ITEM_CODE, modelSearch2.P_LOT_NO, ]" :update_paras="[ 'PK' ]" :header="header2" />
            </v-col>
          </v-row>

          <v-row dense align="start" justify="center">
            <v-col md="4" class="pt-0">
            </v-col>

            <v-col md="4" class="pt-0" align="center">
              <v-row justify="end" class="mr-1">
                <BaseButton icon_type="delete" :btn_text="$t('remove_item')" :disabled="false" @onclick="onClickButton('btnRemoveItemStock')" />
                <BaseButton icon_type="select" :btn_text="$t('get_item')" :disabled="false" @onclick="onClickButton('btnGetItemStock')" />
              </v-row>
            </v-col>
            <v-col md="4" class="pt-0">
            </v-col>
          </v-row>
          <v-row dense align="start" justify="center">
            <v-col cols="12" class="pt-0">
              <DataGridView column-resizing-mode="widget" ref="grdFreeItemSelect" select_mode="MultipleHideBox" sel_procedure="" @cellDblClick="onRowDblClickGrd2" :auto_load="false" :max_height="limitHeightGrd2" :filter_paras="[
                      ]" :update_paras="[ 
                      'PK'
                      ]" :header="header3" />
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
  name: 'item-so-stock',
  components: {
    CellGridTextField,
    AlertDialog
  },
  data: () => ({
    header1: [],
    header2: [],
    header3: [],
    dialogIsShow: false,
    dataList: {
      lstWH: [],
      lstDateType: [],
      lstItemGrp:[]
    },

    modelSearch1: {
      P_COMPANY_PK: "",
      P_TCO_BUSPARTNER_PK: "",
      P_DATE_TYPE: "",
      P_FROM_DT: "",
      P_TO_DT: "",
      P_SLIP_PO: "",
      P_ITEM: "",
      P_BAL_YN: "Y",
      P_PARTNER_NAME: ""
    },
    modelSearch2: {
      P_WH_PK: '',
      P_ITEMGRP_PK: '',
      P_ITEM_CODE: '',
      P_LOT_NO: '',
    },
    ArrayPONo: "",
    arrRowSelectedSOSlip: {},
  }),
  watch: {
    dialogIsShow(val) {
      if (val === false) {
        this.$refs.grdDetail.Clear();
        this.$refs.grdStock.Clear();
        this.$refs.grdFreeItemSelect.Clear();
      } else {
        this.ArrayPONo = "",
          this.getWH();
      }
    },
  },
  mounted() {

  },
  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    limitHeightGrd1() {
      return 180
    },
    limitHeightGrd2() {
      return 230
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    }
  },
  created() {
    this.dataList.lstDateType = [{ CODE: "O", NAME: this.$t('order') }, { CODE: "E", NAME: this.$t('etd') }];
    //this.getWH();
    this.initHeader()
  },
  methods: {
    initHeader(){
      this.header1 = [
        // PO_NO, SO_ITEM_NO, TLG_IT_ITEM_PK, ITEM_CODE, ITEM_NAME, UOM, ORD_QTY, DELI_QTY, DELI_BAL, TLG_SA_SALEORDER_D_PK, DESCRIPTION
        {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false }, 
        {dataField: 'SO_ITEM_NO',caption: this.$t('so_item_no'), allowEditing: false },  
        {dataField: 'TLG_IT_ITEM_PK',caption: 'item_pk', allowEditing: false, visible: false }, 
        {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },
        {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },
        {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false, visible: false },
        {dataField: 'ORD_QTY',caption: this.$t('ord_qty'), allowEditing: false, formatFloat: 0 },
        {dataField: 'DELI_QTY',caption: this.$t('deli_qty'), allowEditing: false, formatFloat: 0 },
        {dataField: 'DELI_BAL',caption: this.$t('deli_bal'), allowEditing: false, formatFloat: 0 },
        {dataField: 'TLG_SA_SALEORDER_D_PK',caption: '_tlg_sa_saleorder_d_pk', allowEditing: false, visible: false }, 
        {dataField: 'DESCRIPTION',caption: this.$t('description'), allowEditing: false, visible: false },  
      ]
      this.header2 = [
        // LOT_NO, STOCK_QTY, TLG_IN_WAREHOUSE_PK, TLG_IT_ITEM_PK, ITEM_CODE, ITEM_NAME, UOM, WH_NAME
        {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false, visible: true },  
        {dataField: 'STOCK_QTY',caption: this.$t('stock_qty'), allowEditing: false, formatFloat: 0 },
        {dataField: 'TLG_IN_WAREHOUSE_PK',caption: 'wh_pk', allowEditing: false, visible: false },
        {dataField: 'TLG_IT_ITEM_PK',caption: 'TLG_IT_ITEM_PK', allowEditing: false, visible: false },
        {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },
        {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },
        {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false },
        {dataField: 'WH_NAME',caption: this.$t('wh_name'), allowEditing: false },
      ]
      this.header3 = [  
        {dataField: 'SLIP_NO',caption: this.$t('po_no'), allowEditing: false },  
        {dataField: 'SO_ITEM_NO',caption: this.$t('so_item_no'), allowEditing: false },
        {dataField: 'ITEM_PK',caption: this.$t('req_req_pk'), allowEditing: false, visible: false },
        {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },
        {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },
        {dataField: 'ORD_UOM',caption: this.$t('ord_uom'), allowEditing: false },
        {dataField: 'BAL_ORD_QTY',caption: this.$t('ord_bal'), allowEditing: false, formatFloat: 0 },
        {dataField: 'ITEM_UOM',caption: this.$t('item_uom'), allowEditing: false, visible: false },
        {dataField: 'BAL_ST_QTY',caption: this.$t('_item_bal'), allowEditing: false, formatFloat: 0, visible: false },
        {dataField: 'STOCK_QTY',caption: this.$t('stock_qty'), allowEditing: false, formatFloat: 0 },
        {dataField: 'ORD_QTY',caption: this.$t('_stoc_ord_qty'), allowEditing: false, formatFloat: 0, visible: false },
        {dataField: 'REF_QTY',caption: this.$t('ref_qty'), allowEditing: true,  formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY == 'Y' },  
        {dataField: 'REF_UOM',caption: this.$t('ref_uom'), allowEditing: false,  visible: this.cwCommonParam.SHOW_REF_QTY == 'Y'  }, 
        {dataField: 'REF_QTY_2',caption: this.$t('ref_qty_2'), allowEditing: true,  formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY_2 == 'Y'  },  
        {dataField: 'REF_UOM_2',caption: this.$t('ref_uom_2'), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY_2 == 'Y' }, 
        {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false, visible: false  }, 
        {dataField: 'TLG_IT_ITEM_PK',caption: 'stock_item_pk', allowEditing: false, visible: false }, 
        {dataField: 'STOCK_ITEM_CODE',caption: this.$t('stock_item_code'), allowEditing: false, visible: false },
        {dataField: 'STOCK_ITEM_NAME',caption: this.$t('stock_item_name'), allowEditing: false, visible: false },
        {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false, visible: false },
        {dataField: 'TLG_CO_SALEORDER_D_PK',caption: 'TLG_CO_SALEORDER_D_PK', allowEditing: false, visible: false }, 
        {dataField: 'TLG_IN_WAREHOUSE_PK',caption: 'TLG_IN_WAREHOUSE_PK', allowEditing: false, visible: false },
        {dataField: 'WH_NAME',caption: this.$t('wh_name'), allowEditing: false },
        {dataField: 'DESCRIPTION',caption: this.$t('description'), allowEditing: false },
        {dataField: 'TABLE_NAME',caption: 'TABLE_NAME', allowEditing: false, visible: false }, 
        {dataField: 'UNIT_PRICE',caption: 'UNIT_PRICE', allowEditing: false, formatFloat: 0, visible: false }, 
        {dataField: 'STR_SEQ',caption: 'STR_SEQ', allowEditing: false, visible: false }, 
        {dataField: 'VAT_RATE',caption: this.$t('vat_rate'), allowEditing: false, formatFloat: 0, visible: false},
        {dataField: 'REF02_UOM',caption: this.$t('ref01_uom'), allowEditing: false, visible: false }, 
        {dataField: 'REF02_UNIT_PRICE',caption: this.$t('ref01_uprice'), allowEditing: false, formatFloat: 0, visible: false },
        {dataField: 'REF03_UOM',caption: this.$t('ref02_uom'), allowEditing: false, visible: false }, 
        {dataField: 'REF03_UNIT_PRICE',caption: this.$t('ref02_uprice'), allowEditing: false, formatFloat: 0, visible: false },
        {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false, visible: false },
        {dataField: 'TLG_SA_SALEORDER_M_PK',caption: 'tlg_sa_saleorder_m_pk', allowEditing: false }, 
        {dataField: 'PLAN_QTY',caption: this.$t('item_qty'), allowEditing: false, formatFloat: 0, visible: false},
        {dataField: 'GRADE',caption: this.$t('grade'), allowEditing: false, visible: false },
        {dataField: 'LOC_NAME',caption: this.$t('location'), allowEditing: false, visible: false },
        {dataField: 'TLG_IN_WHLOC_PK',caption: 'TLG_IN_WHLOC_PK', allowEditing: false, visible: false },
        {dataField: 'TLG_SA_SALEORDER_D_PK',caption: 'tlg_sa_saleorder_d_pk', allowEditing: false, visible: false },
        {dataField: 'EXPIRE_DATE_1',caption: this.$t('expire_date_1'), allowEditing: true, dataType: 'date',  visible: this.cwCommonParam.SHOW_EXPIRE_DATE == 'Y' },  
        {dataField: 'STOCK_FREE_QTY_01',caption:   this.cwCommonParam.COL1_CAP, allowEditing: true, dataType: this.cwCommonParam.COL1_TYPE, formatFloat: this.cwCommonParam.COL1_NUMBER, visible: this.cwCommonParam.COL1_SHOW == 'Y' },
        {dataField: 'STOCK_FREE_QTY_02',caption:   this.cwCommonParam.COL2_CAP, allowEditing: true, dataType: this.cwCommonParam.COL2_TYPE, formatFloat: this.cwCommonParam.COL2_NUMBER, visible: this.cwCommonParam.COL2_SHOW == 'Y' },
        {dataField: 'STOCK_FREE_QTY_03',caption:   this.cwCommonParam.COL3_CAP, allowEditing: true, dataType: this.cwCommonParam.COL3_TYPE, formatFloat: this.cwCommonParam.COL3_NUMBER, visible: this.cwCommonParam.COL3_SHOW == 'Y' },
        {dataField: 'FREE_CODE_01',caption:  this.cwCommonParam.COL4_CAP, allowEditing: true, dataType: this.cwCommonParam.COL4_TYPE,  visible: this.cwCommonParam.COL4_SHOW == 'Y' },
        {dataField: 'FREE_CODE_02',caption:  this.cwCommonParam.COL5_CAP, allowEditing: true, dataType: this.cwCommonParam.COL5_TYPE,  visible: this.cwCommonParam.COL5_SHOW == 'Y' },
        {dataField: 'FREE_CODE_03',caption:  this.cwCommonParam.COL6_CAP, allowEditing: true, dataType: this.cwCommonParam.COL6_TYPE,  visible: this.cwCommonParam.COL6_SHOW == 'Y' },
        {dataField: 'FREE_DATE_01',caption:  this.cwCommonParam.COL7_CAP, allowEditing: true, dataType: this.cwCommonParam.COL7_TYPE,  visible: this.cwCommonParam.COL7_SHOW == 'Y' },
        {dataField: 'FREE_DATE_02',caption:  this.cwCommonParam.COL8_CAP, allowEditing: true, dataType: this.cwCommonParam.COL8_TYPE,  visible: this.cwCommonParam.COL8_SHOW == 'Y' },
        {dataField: 'FREE_DATE_03',caption:  this.cwCommonParam.COL9_CAP, allowEditing: true, dataType: this.cwCommonParam.COL9_TYPE,  visible: this.cwCommonParam.COL9_SHOW == 'Y' },
      ]
    },
    async getWH() {
      this.dataList.lstWH = await this._getWarehouseLG("", this.user.PK, "FROM_WH", "", this.modelSearch1.P_COMPANY_PK);
      this.dataList.lstWH.unshift({ PK: "", TEXT: '' });
      this.dataList.lstItemGrp = await this._getItemGroupLG();
    },

    onClickButton(obj) {
      switch (obj) {
        case 'btnSearch':
          this.$refs.grdDetail.loadData();
          break;
        case 'btnSelectItemStock':
          this.onAddGrd1();
          break;
        case 'btnGetItemStock':
          let l_last_po_no = "";
          let l_comma = "";
          for (let i = 0; i < this.$refs.grdFreeItemSelect.getDataSource().length; i++) {
            if (l_last_po_no != this.$refs.grdFreeItemSelect.getDataSource()[i].SLIP_NO) {
              this.ArrayPONo = this.ArrayPONo + l_comma + this.$refs.grdFreeItemSelect.getDataSource()[i].SLIP_NO;

              l_last_po_no = this.$refs.grdFreeItemSelect.getDataSource()[i].SLIP_NO;
              l_comma = ",";
            }
          }
          this.callBackData(this.$refs.grdFreeItemSelect.getDataSource());
          break;
        case 'btnRemoveItemStock':
          this.$refs.grdFreeItemSelect.deleteRows();
          break;
      }
    },
    onRowClickGrd1(_even) {
      this.arrRowSelectedSOSlip = _even.data;
      this.modelSearch2.P_WH_PK = '';
      this.modelSearch2.P_ITEMGRP_PK = '';
      this.modelSearch2.P_ITEM_CODE = this.arrRowSelectedSOSlip.ITEM_CODE;
      this.modelSearch2.P_LOT_NO = '';
      this.$refs.grdStock.loadData();

    },

    onAddGrd1() {
      let arrRowSelectedStock = this.$refs.grdStock.getSelectRowsData();
      for (let i = 0; i < arrRowSelectedStock.length; i++) {
        let rowData = {};
        rowData.STOCK_QTY = arrRowSelectedStock[i].STOCK_QTY;
        rowData.ORD_QTY = arrRowSelectedStock[i].STOCK_QTY;
        rowData.LOT_NO = arrRowSelectedStock[i].LOT_NO;
        rowData.TLG_IT_ITEM_PK = arrRowSelectedStock[i].TLG_IT_ITEM_PK;
        rowData.STOCK_ITEM_CODE = arrRowSelectedStock[i].ITEM_CODE;
        rowData.STOCK_ITEM_NAME = arrRowSelectedStock[i].ITEM_NAME;
        rowData.UOM = arrRowSelectedStock[i].UOM;
        rowData.TLG_IN_WAREHOUSE_PK = arrRowSelectedStock[i].TLG_IN_WAREHOUSE_PK;
        rowData.WH_NAME = arrRowSelectedStock[i].WH_NAME;
        // rowData.PO_NO = arrRowSelectedStock[i].PO_NO;
        // rowData.TLG_SA_SALEORDER_M_PK = arrRowSelectedStock[i].TLG_SA_SALEORDER_M_PK;
        // rowData.GRADE = arrRowSelectedStock[i].GRADE;
        // rowData.LOC_NAME = arrRowSelectedStock[i].LOC_NAME;
        // rowData.TLG_IN_WHLOC_PK = arrRowSelectedStock[i].TLG_IN_WHLOC_PK;

        // rowData.SLIP_NO = this.arrRowSelectedSOSlip.SLIP_NO;
        rowData.SO_ITEM_NO = this.arrRowSelectedSOSlip.SO_ITEM_NO;
        rowData.ITEM_PK = this.arrRowSelectedSOSlip.TLG_IT_ITEM_PK;
        rowData.ITEM_CODE = this.arrRowSelectedSOSlip.ITEM_CODE;
        rowData.ITEM_NAME = this.arrRowSelectedSOSlip.ITEM_NAME;
        rowData.ORD_UOM = this.arrRowSelectedSOSlip.UOM;
        rowData.BAL_ORD_QTY = this.arrRowSelectedSOSlip.ORD_QTY;
        rowData.ITEM_UOM = this.arrRowSelectedSOSlip.UOM;
        rowData.BAL_ST_QTY = this.arrRowSelectedSOSlip.DELI_BAL;
        rowData.TLG_SA_SALEORDER_D_PK = this.arrRowSelectedSOSlip.TLG_SA_SALEORDER_D_PK;
        // rowData.TLG_CO_SALEORDER_D_PK = this.arrRowSelectedSOSlip.TLG_CO_SALEORDER_D_PK;
        // rowData.TABLE_NAME = this.arrRowSelectedSOSlip.TABLE_NAME;
        // rowData.TABLE_PK = this.arrRowSelectedSOSlip.TLG_GD_PLAN_M_PK;
        // rowData.UNIT_PRICE = this.arrRowSelectedSOSlip.UNIT_PRICE;
        // rowData.STR_SEQ = this.arrRowSelectedSOSlip.STR_SEQ;
        // rowData.VAT_RATE = this.arrRowSelectedSOSlip.VAT_RATE;
        // rowData.REF02_UNIT_PRICE = this.arrRowSelectedSOSlip.REF02_UNIT_PRICE;
        // rowData.REF03_UNIT_PRICE = this.arrRowSelectedSOSlip.REF03_UNIT_PRICE;

        // rowData.REF_QTY = arrRowSelectedStock[i].REF_QTY;
        // rowData.REF_QTY_2 = arrRowSelectedStock[i].REF_QTY_2;
        // rowData.REF_UOM = arrRowSelectedStock[i].REF_UOM;
        // rowData.REF_UOM_2 = arrRowSelectedStock[i].REF_UOM_2;

        this.$refs.grdFreeItemSelect.addRowStruct(rowData);

      }
    },

    onRowDblClickGrd2(_event) {
      this.$refs.grdFreeItemSelect.deleteRows();
    },

    callBackData(_data) {
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
      //this.dataGrid1 = [];
      //this.dataGrid2 = [];
    },

  }
}
</script>
