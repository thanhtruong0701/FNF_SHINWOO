8<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-row no-gutters>
    <v-col md="12" class="pa-1">
      <v-row no-gutters>
        <v-col md="12">
          <v-card class="pa-2 pt-0" v-show="selectedTab === '1'">
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="1">
                <v-card class="pt-0 rounded" outlined tile>
                  <v-row align="center" justify="space-between">
                    <v-col md="12" class="pt-3">
                      <date-control type='months' :value="dtMFrom" @returnValue="dtMFrom = $event" :label="$t('from_month')">
                      </date-control>
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between">
                    <v-col md="12" class="pt-0" align="center">
                      <v-tooltip bottom>
                        <template v-slot:activator="{ on }">
                          <v-btn icon tile color="success" :disabled="isProcessing" @click="onClickButton('btnGetSOPrice')" v-on="on">
                            <v-icon>mdi-calculator</v-icon>
                          </v-btn>
                        </template>
                        <span>{{ $t("get_price_prom_sale_order") }}</span>
                      </v-tooltip>
                    </v-col>
                  </v-row>
                </v-card>
                <v-card class="pa-2 py-0 rounded" outlined tile>
                  <v-row align="center" justify="space-between">
                    <v-col md="12" class="pb-3 pt-3">
                      <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('checkall')" v-model="chkCheckAll1" />
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>
              <v-col md="11">
                <v-card class="pa-2 py-0 rounded" outlined tile>
                  <v-row align="center" justify="space-between">
                    <v-col md="4" class="pt-3">
                      <v-text-field :label="$t('lbl_customer')" v-model="model_control01.txtPartnerName01" @click:clear="onClearDeliTo" @dblclick="onClickLabel('CUSTOMER01')" :placeholder="$t('doubleclick_to_get_data')" readonly clearable dense hide-details />
                    </v-col>

                    <v-col md="2" class="pt-3">
                      <v-select id="lstPriceType01" :label="$t('lbl_price_type')" v-model="model_control01.lstPriceType01" item-value="CODE" item-text="NAME" :items="dataList.lstPriceType01" dense cache-items hide-details />
                    </v-col>
                    <v-col md="2" class="pt-3">
                      <v-select id="lstCurrency" :label="$t('lbl_ccy')" v-model="model_control01.lstCurrency01" item-value="CODE" item-text="NAME" :items="dataList.lstCurrency01" dense cache-items hide-details />
                    </v-col>
                    <v-col md="2" class="pt-3">
                      <v-select id="lstTransType01" v-model="model_control01.lstTransType01" :label="$t('lbl_trans_type')" :items="dataList.lstTransType01" item-value="CODE" item-text="NAME" dense cache-items hide-details />
                    </v-col>

                    <v-col md="2" class="pt-3" align="center">
                      <b style="color:red; ">{{ $t('rows') }} : {{ this.dataGrid2.length }} </b>
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between">
                    <v-col md="4" class="pt-0">
                      <v-select v-model="model_control01.lstItemGroup01" :label="$t('lbl_item_group')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstItemGroup01" dense hide-details />
                    </v-col>
                    <v-col md="2" class="pt-0">
                      <v-select v-model="model_control01.lstItemSearch01" :label="$t('lbl_search_by')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstItemSearch01" dense hide-details />
                    </v-col>
                    <v-col md="2" class="pt-0">
                      <v-text-field v-model="model_control01.txtItem" :label="$t('lbl_item')" clearable dense hide-details />
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <v-select v-model="model_control01.lstConfirm" :label="$t('lbl_confirm')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstConfirm" dense hide-details />
                    </v-col>

                    <v-col md="1" class="pt-0">

                      <v-menu ref="menuCrtDate" :close-on-content-click="true" :return-value.sync="model_control01.date_Crt" transition="scale-transition" offset-y max-width="290px" min-width="290px">
                        <template v-slot:activator="{ on, attrs }">
                          <v-text-field v-model="model_control01.date_Crt" :label="$t('lbl_ctr_date')" readonly hide-details dense v-bind="attrs" v-on="on"></v-text-field>
                        </template>
                        <v-date-picker v-model="model_control01.date_Crt" type="date" no-title scrollable @input="$refs.menuCrtDate.save(model_control01.date_Crt)"></v-date-picker>
                      </v-menu>
                    </v-col>
                    <v-col md="2" class="pt-0">
                      <v-row justify="end" class="mr-1">
                        <BaseButton icon_type="search" :btn_text="$t('search')" onlyIcon :disabled="isProcessing" @onclick="onClickButton('btnSearch')" />
                        <BaseButton icon_type="new" :btn_text="$t('new')" onlyIcon :disabled="isProcessing" @onclick="onClickButton('btnAddNew')" />
                        <BaseButton icon_type="delete" :btn_text="$t('delete')" onlyIcon :disabled="isProcessing" v-show="false" @onclick="onClickButton('btnDelete')" />
                        <BaseButton icon_type="save" :btn_text="$t('save')" onlyIcon :disabled="isProcessing" @onclick="onClickButton('btnSave')" />
                        <BaseButton icon_type="excel" :btn_text="$t('excel')" onlyIcon :disabled="isProcessing" @onclick="onClickButton('btnReport')" />
                      </v-row>
                    </v-col>
                  </v-row>
                </v-card>
                <v-card class="pa-2 py-0 rounded" outlined tile>
                  <v-row align="center" justify="space-between">
                    <v-col md="1" class="pt-3">
                      <v-select v-model="model_control02.lstColumns" :label="$t('lbl_columns_set')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstColumns" dense hide-details />
                    </v-col>
                    <v-col md="3" class="pt-3">
                      <v-text-field :label="$t('lbl_customer')" v-model="model_control02.txtPartnerName02" @dblclick="onClickLabel('CUSTOMER02')" :placeholder="$t('doubleclick_to_get_data')" readonly clearable dense hide-details />
                    </v-col>
                    <v-col md="1" class="pt-3">
                      <v-select v-model="model_control02.lstUOM" :label="$t('lbl_ord_uom')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstUOM" dense hide-details />
                    </v-col>
                    <v-col md="1" class="pt-3">
                      <v-select v-model="model_control02.lstPriceType02" :label="$t('lbl_price_type')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstPriceType02" dense hide-details />
                    </v-col>
                    <v-col md="1" class="pt-3">
                      <v-select v-model="model_control02.lstCurrency02" :label="$t('lbl_ccy')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstCurrency02" dense hide-details />
                    </v-col>
                    <v-col md="1" class="pt-3">
                      <v-select v-model="model_control02.lstTransType02" :label="$t('lbl_trans_type')" item-value="CODE" item-text="NAME" :items="dataList.lstTransType02" dense hide-details />
                    </v-col>
                    <v-col md="1" class="pt-3">
                      <v-text-field v-model="model_control02.txtRatio" :label="$t('lbl_ratio')" clearable dense hide-details />
                    </v-col>
                    <v-col md="1" class="pt-3">
                      <v-menu ref="menuFromDt" :close-on-content-click="true" :return-value.sync="model_control02.date_Apply" transition="scale-transition" offset-y max-width="290px" min-width="290px">
                        <template v-slot:activator="{ on, attrs }">
                          <v-text-field v-model="model_control02.date_Apply" :label="$t('lbl_apply_date')" readonly hide-details dense v-bind="attrs" v-on="on"></v-text-field>
                        </template>
                        <v-date-picker v-model="model_control02.date_Apply" type="date" no-title scrollable @input="$refs.menuFromDt.save(model_control02.date_Apply)"></v-date-picker>
                      </v-menu>
                    </v-col>
                    <v-col md="2" class="pt-3">
                      <v-tooltip bottom>
                        <template v-slot:activator="{ on }">
                          <v-btn icon tile :color="currentTheme" @click="onClickButton('btnSetData')" v-on="on">
                            <v-icon>mdi-arrow-down-bold-circle</v-icon>
                          </v-btn>
                        </template>
                        <span>{{ $t("set_data") }}</span>
                      </v-tooltip>
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pa-0">
              <v-col cols="12" class="pt-0">
                <DxDataGrid column-resizing-mode="widget" ref="grdDetail" :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dataGrid2" :height="limitHeight" :no-data-text="$t('no_data', 'common')" :show-borders="true" :show-column-lines="true" dateSerializationFormat="yyyyMMdd" :show-row-lines="true" :onCellDblClick="onCellDblClickGrd2" @init-new-row="initNewRow" @row-inserted="rowInserted" @row-updated="checkUpdated">

                  <DxColumn data-field="CONFIRM_YN" :caption="$t('grd1_confirm_yn')" cell-template="check-yn-template" width="60" css-class="cell-align-center" />
                  <DxColumn data-field="TLG_IT_ITEM_PK" :allow-editing="false" :visible="false" />
                  <DxColumn data-field="ITEM_GROUP" :caption="$t('grd1_item_group')" data-type="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                  <DxColumn data-field="ITEM_CODE" :caption="$t('grd1_item_code')" data-type="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                  <DxColumn data-field="CUS_ITEM" :caption="$t('grd1_cust_item')" data-type="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                  <DxColumn data-field="ITEM_NAME" :caption="$t('grd1_item_name')" data-type="string" :allow-editing="false" width="240" css-class="cell-align-left" />
                  <DxColumn data-field="ORD_UOM" :caption="$t('grd1_ord_uom')" data-type="string" :allow-editing="false" width="70" css-class="cell-align-left" />
                  <DxColumn data-field="CUSTOMER" :caption="$t('grd1_customer')" data-type="string" :allow-editing="false" width="150" css-class="cell-align-left" />
                  <DxColumn data-field="DELI_TO" :caption="$t('grd1_deli_to')" data-type="string" :allow-editing="false" width="150" css-class="cell-align-left" />
                  <DxColumn data-field="INTERNAL_TRANS" :caption="$t('grd1_trans_type')" width="100" css-class="cell-align-left">
                    <DxLookup display-expr="NAME" value-expr="CODE" :data-source="dataList.lstTransType02" />
                  </DxColumn>
                  <DxColumn data-field="INTERNAL_TRANS_YN" :caption="$t('grd1_internal_trans')" cell-template="check-yn-template" width="80" css-class="cell-align-center" />
                  <DxColumn data-field="PRICE_TYPE" :caption="$t('grd1_price_type')" width="80" css-class="cell-align-left">
                    <DxLookup display-expr="NAME" value-expr="CODE" :data-source="dataList.lstPriceType02" />
                  </DxColumn>
                  <DxColumn data-field="ORD_MIN_QTY" :caption="$t('grd1_ord_min_qty')" data-type="number" :format="format.qty01" :allow-editing="true" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="TRANS_PRICE" :caption="$t('grd1_internal_price')" data-type="number" :format="format.price01" :allow-editing="true" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="UNIT_PRICE" :caption="$t('grd1_sale_price')" data-type="number" :format="format.price01" :allow-editing="true" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="CCY" :caption="$t('grd1_ccy')" width="80" css-class="cell-align-left">
                    <DxLookup display-expr="NAME" value-expr="CODE" :data-source="dataList.lstCurrency02" />
                  </DxColumn>
                  <DxColumn data-field="PRICE_DT" :caption="$t('grd1_price_dt')" data-type="date" :format="curLang.DATE_FORMAT" :allow-editing="false" width="80" css-class="cell-align-center" />
                  <DxColumn data-field="FROM_DT" :caption="$t('grd1_apply_from')" data-type="date" :format="curLang.DATE_FORMAT" :allow-editing="true" width="80" css-class="cell-align-center" />
                  <DxColumn data-field="TO_DT" :caption="$t('grd1_apply_to')" data-type="date" :format="curLang.DATE_FORMAT" :allow-editing="true" width="80" css-class="cell-align-center" />
                  <DxColumn data-field="MINUS_RATIO" :caption="$t('grd1_minus_ratio')" data-type="number" :format="format.ratio01" :allow-editing="true" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="PLUS_RATIO" :caption="$t('grd1_plus_ratio')" data-type="number" :format="format.ratio01" :allow-editing="true" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="PRICE_FROM" :caption="$t('grd1_price_from')" data-type="number" :format="format.price01" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="PRICE_TO" :caption="$t('grd1_price_to')" data-type="number" :format="format.price01" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="DATA_SOURCE" :caption="$t('grd1_data_source')" data-type="string" :allow-editing="false" width="80" css-class="cell-align-left" />

                  <DxColumn data-field="ORDER_NO" :allow-editing="false" :visible="false" />
                  <DxColumn data-field="TLG_CO_SALEORDER_D_PK" :allow-editing="false" :visible="false" />
                  <DxColumn data-field="TLG_IT_ITEM_PK" :allow-editing="false" :visible="false" />
                  <DxColumn data-field="BILL_TO_PK" :allow-editing="false" :visible="false" />
                  <DxColumn data-field="DELI_TO_PK" :allow-editing="false" :visible="false" />
                  <DxColumn data-field="TLG_CO_SALEORDER_D_PK" :allow-editing="false" :visible="false" />
                  <DxColumn data-field="TLG_CO_SALEORDER_D_PK" :allow-editing="false" :visible="false" />
                  <DxColumn data-field="PK" :allow-editing="false" :visible="false" />

                  <DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
                  <DxSelection mode="multiple" show-check-boxes-mode="none" />
                  <DxKeyboardNavigation :edit-on-key-press="true" />
                  <template #check-yn-template="{ data }">
                    <DxCheckBox :value="data.value === 'Y' ? true : false" @valueChanged="valueChanged($event, data.column.dataField, data.data)" />
                  </template>
                </DxDataGrid>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-col>
  </v-row>

  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
  <partner-dialog ref="delitoDialog" @callBackData="mappingPartner" />
  <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem" />
</v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from '@/components/dialog/PartnerDialog';
import DateControlPicker from '@/components/control/DateControl';
import FreeItemDialog from '@/components/dialog/FreeItemDialog'

export default {
  layout: "default",
  middleware: "user",

  components: {
    'date-control': DateControlPicker,
    'partner-dialog': PartnerDialog,
    'free-item-dialog': FreeItemDialog,
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    dataList: {
      lstPriceType01: [],
      lstPriceType02: [],
      lstCurrency01: [],
      lstCurrency02: [],
      lstTransType01: [],
      lstTransType02: [],
      lstUOM: [],
      lstConfirm: [],
      selectList: [],
      selectedDatas: []
    },
    selectedTab: "1",
    CustomerType: "",
    dtMFrom: "",
    chkCheckAll1: false,

    model_control02: {
      txtPartnerPK02: "",
      txtPartnerName02: "",
      lstPriceType02: "",
      lstCurrency02: "",
      lstUOM02: "",
      txtRatio: "",
      lstColumns: "",
      date_Apply: "",
      lstTransType02: ""
    },
    model_control01: {
      txtPartnerPK01: "",
      txtPartnerName01: "",
      lstPriceType01: "",
      lstCurrency01: "",
      lstItemGroup01: "",
      lstItemSearch01: "",
      txtItem: "",
      lstConfirm: "",
      date_Crt: "",
      lstTransType01: ""
    },
    format: {
      qty01: "###,###,###.00",
      ratio01: "###,###,###.00",
      price01: "###,###,###.00"
    },
    dataGrid2: [],

    visibleDetail: {
      BEGIN_QTY: false,
      BEGIN_AMOUNT: false,
      IN_QTY: false,
      IN_AMOUNT: false,
      OUT_QTY: false
    },

    objClick: "",

    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */
    let today = new Date();
    this.model_control02.INPUT_DATE = this._CurrentDate("-");
    this.onBodyInit();
    // this.LG_LST_2010110(["PRICETYPE", "", this.user.PK]);
    // this.LG_LST_2010110(["TRANSTYPE", "", this.user.PK]);
    // this.LG_LST_2010110(["CCY", "", this.user.PK]);
    // this.LG_LST_2010110(["COLUMNS", "", this.user.PK]);
    // this.LG_LST_2010110(["UOM", "", this.user.PK]);
    // this.LG_LST_2010110(["SEARCHTYPE", "", this.user.PK]);
    // this.LG_LST_2010110(["ITEMGROUP", "", this.user.PK]);
    // this.LG_LST_2010110(["CONFIRMYN", "", this.user.PK]);
  },

  watch: {
    chkCheckAll1(value) {
      this.onChangCheckAll(value);
    }
  },
  mounted() {
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 350;
    }
  },
  methods: {
    resetInputData() {
      this.model_control02 = {
        ACTION: "",
        PK: "",
        SLIP_NO: "",
        INPUT_DATE: "",
        EVA_SLIP_NO: "",
        CHARGER_NM: this.user.USER_NAME,
        DESCRIPTION: "",
        CONFIRM_YN: "N",
        CCY: "",
        EX_RATE: 1,
        STATUS: "",
        CHARGER_PK: this.user.THR_ABEMP_PK
      };

      let today = new Date();
      this.dataGrid2 = [];
    },

    initNewRow(e) {
      e.data._rowstatus = "INSERT";
    },
    rowInserted(e) {
      this.dataGrid2.unshift(e.data);
      this.dataGrid2.pop();
    },

    checkUpdated(e) {
      if (!e.cancel) {
        if (e.data._rowstatus !== "INSERT") {
          e.data._rowstatus = "UPDATE";
        }
      }
    },

    onSelectionChanged({
      selectedRowKeys,
      selectedRowsData
    }) {
      this.selectList = selectedRowKeys;
      this.selectedDatas = selectedRowsData;
    },

    valueChanged(e, colName, data) {
      const newValue = e.value ? 'Y' : 'N'
      this.changeValue(newValue, colName, data.PK, true)
    },

    changeValue(value, key, pk, isModified) {
      this.dataGrid2.map((item, index) => {
        if (item.PK === pk) {
          this.$set(item, key, value)
          if (isModified && item.PK && item._rowstatus != "INSERT") {
            item._rowstatus = "UPDATE";
          }
        }
      })
    },

    onClearDeliTo() {
      this.model_control01.txtPartnerPK01 = '';
      this.model_control01.txtPartnerName01 = '';
    },
    mappingPartner(item) {
      if (item) {
        if (this.CustomerType == 'CUSTOMER01') {
          this.model_control01.txtPartnerPK01 = item.PK;
          this.model_control01.txtPartnerName01 = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        } else if (this.CustomerType == 'CUSTOMER02') {
          this.model_control02.txtPartnerPK02 = item.PK;
          this.model_control02.txtPartnerName02 = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        } else if (this.CustomerType == 'BILL_TO_PK') {
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "BILL_TO_PK", item.PK);
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "CUSTOMER", item.PARTNER_ID + " - " + item.PARTNER_NAME);
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "_rowstatus", "UPDATE");
          this.$refs.grdDetail.instance.saveEditData();
        } else if (this.CustomerType == 'BILL_TO_PK') {
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "BILL_TO_PK", item.PK);
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "CUSTOMER", item.PARTNER_ID + " - " + item.PARTNER_NAME);
          if (this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "DELI_TO_PK") == null) {
            this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "DELI_TO_PK", item.PK);
            this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "DELI_TO", item.PARTNER_ID + " - " + item.PARTNER_NAME);
          }
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "_rowstatus", "UPDATE");
          this.$refs.grdDetail.instance.saveEditData();
        } else if (this.CustomerType == 'DELI_TO_PK') {
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "DELI_TO_PK", item.PK);
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "DELI_TO", item.PARTNER_ID + " - " + item.PARTNER_NAME);
          if (this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "BILL_TO_PK") == null) {
            this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "BILL_TO_PK", item.PK);
            this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "CUSTOMER", item.PARTNER_ID + " - " + item.PARTNER_NAME);
          }
          this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "_rowstatus", "UPDATE");
          this.$refs.grdDetail.instance.saveEditData();
        }
      }
    },

    onChangCheckAll(value) {
      let updValue1 = (value ? "Y" : "N");
      let arrRowSelected = this.$refs.grdDetail.instance.getSelectedRowsData();
      if (arrRowSelected.length > 0) {
        for (let i = 0; i < arrRowSelected.length; i++) {
          if (this._hasValue(arrRowSelected[i].PK)) {
            let arrIdx = this.dataGrid2.findIndex(e => e.PK == arrRowSelected[i].PK);
            this.dataGrid2[arrIdx]["CONFIRM_YN"] = updValue1;
            this.dataGrid2[arrIdx]._rowstatus = "UPDATE";
          }
        }
      } else {
        for (let i = 0; i < this.dataGrid2.length; i++) {
          this.dataGrid2[i]["CONFIRM_YN"] = updValue1;
          this.dataGrid2[i]._rowstatus = "UPDATE";
        }
      }

    },

    onClickLabel(obj) {
      if (this.isPopYN) {
        return
      }
      switch (obj) {
        case 'CUSTOMER01':
          this.CustomerType = obj;
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
        case 'CUSTOMER02':
          this.CustomerType = obj;
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
      }
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail.instance.deselectAll();
          this.DSO_LG_2010110_1("select");
          break;
        case "btnAddNew":
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
          this.$refs.refFreeItemDialog.dialogIsShow = true;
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
        case "btnGetSOPrice":
          this.objClick = "btnGetSOPrice";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_to_get_price_from_sale_order")
          );
          break;

        case "btnReport":
          this.onReport();
          break;

        case "btnSetData":
          let arrRowSelected = this.$refs.grdDetail.instance.getSelectedRowsData();
          let isUpdate = false;
          let colindex1 = "";
          let colindex2 = "";
          let updateValue1 = "";
          let updateValue2 = "";
          switch (this.model_control02.lstColumns) {
            case "CUS":
              colindex1 = "BILL_TO_PK";
              colindex2 = "CUSTOMER";
              updateValue1 = this.model_control02.txtPartnerPK02;
              updateValue2 = this.model_control02.txtPartnerName02;
              break;
            case "CUS":
              colindex1 = "DELI_TO_PK";
              colindex2 = "DELI_TO";
              updateValue1 = this.model_control02.txtPartnerPK02;
              updateValue2 = this.model_control02.txtPartnerName02;
              break;
            case "UOM":
              colindex1 = "ORD_UOM";
              colindex2 = "";
              updateValue1 = this.model_control02.lstUOM2;
              updateValue2 = "";
              break;
            case "PRI":
              colindex1 = "PRICE_TYPE";
              colindex2 = "";
              updateValue1 = this.model_control02.lstPriceType02;
              updateValue2 = "";
              break;
            case "TRA":
              colindex1 = "INTERNAL_TRANS";
              colindex2 = "";
              updateValue1 = this.model_control02.lstTransType02;
              updateValue2 = "";
              break;
            case "CCY":
              colindex1 = "CCY";
              colindex2 = "";
              updateValue1 = this.model_control02.lstCurrency02;
              updateValue2 = "";
              break;
            case "MIN":
              colindex1 = "MINUS_RATIO";
              colindex2 = "";
              updateValue1 = this.model_control02.txtRatio;
              updateValue2 = "";
              break;
            case "PLU":
              colindex1 = "PLUS_RATIO";
              colindex2 = "";
              updateValue1 = this.model_control02.txtRatio;
              updateValue2 = "";
              break;
            case "FRO":
              colindex1 = "PRICE_FROM";
              colindex2 = "";
              updateValue1 = this.model_control02.date_Apply;
              updateValue2 = "";
              break;
            case "TO":
              colindex1 = "PRICE_TO";
              colindex2 = "";
              updateValue1 = this.model_control02.date_Apply;
              updateValue2 = "";
              break;
          }
          if (updateValue1 == "") {
            this.showNotification("danger", this.$t('please_input_data_beforce_set!'), "");
            return;
          }
          if (colindex1 == "INTERNAL_TRANS") {
            let trans_type = updateValue1.substr(0, 1);
            let trans_yn = (trans_type == "INSERT" ? "Y" : "N");
            if (arrRowSelected.length > 0) {
              for (let i = 0; i < arrRowSelected.length; i++) {
                //if (this._hasValue(arrRowSelected[i].PK)) {
                let arrIdx = (this._hasValue(arrRowSelected[i].PK)) ? this.dataGrid2.findIndex(e => e.PK == arrRowSelected[i].PK) : this.dataGrid2.findIndex(e => e.RowID == arrRowSelected[i].RowID);
                let old_trans_type = this.dataGrid2[arrIdx][colindex1].substr(0, 1);
                this.dataGrid2[arrIdx][colindex1] = updateValue1;
                this.dataGrid2[arrIdx]["INTERNAL_TRANS_YN"] = trans_yn;
                if (trans_type == "INSERT" && old_trans_type == "INSERT") {} else {
                  this.dataGrid2[arrIdx]["TRANS_PRICE"] = 0;
                }
                if (this.dataGrid2[arrIdx]._rowstatus != "INSERT") {
                  this.dataGrid2[arrIdx]._rowstatus = "UPDATE";
                }
                // } 
              }
            } else {
              for (let i = 0; i < this.dataGrid2.length; i++) {
                let old_trans_type = this.dataGrid2[i][colindex1].substr(0, 1);
                this.dataGrid2[i][colindex1] = updateValue1;
                this.dataGrid2[i]["INTERNAL_TRANS_YN"] = trans_yn;
                if (trans_type == "INSERT" && old_trans_type == "INSERT") {} else {
                  this.dataGrid2[i]["TRANS_PRICE"] = 0;
                }
                if (this.dataGrid2[i]._rowstatus != "INSERT") {
                  this.dataGrid2[i]._rowstatus = "UPDATE";
                }
              }
            }
          } else if (colindex1 == "BILL_TO_PK") {
            if (arrRowSelected.length > 0) {
              for (let i = 0; i < arrRowSelected.length; i++) {
                //if (this._hasValue(arrRowSelected[i].PK)) {
                //let arrIdx = this.dataGrid2.findIndex( e => e.PK == arrRowSelected[i].PK );                                         
                let arrIdx = (this._hasValue(arrRowSelected[i].PK)) ? this.dataGrid2.findIndex(e => e.PK == arrRowSelected[i].PK) : this.dataGrid2.findIndex(e => e.RowID == arrRowSelected[i].RowID);
                this.dataGrid2[arrIdx][colindex1] = updateValue1;
                if (colindex2 != "") {
                  this.dataGrid2[arrIdx][colindex2] = updateValue2;
                }
                let deli_to = this.dataGrid2[arrIdx]["DELI_TO_PK"];
                if (deli_to == "" || deli_to == null) {
                  this.dataGrid2[arrIdx]["DELI_TO_PK"] = updateValue1;
                  this.dataGrid2[arrIdx]["DELI_TO"] = updateValue2;
                }

                if (this.dataGrid2[arrIdx]._rowstatus != "INSERT") {
                  this.dataGrid2[arrIdx]._rowstatus = "UPDATE";
                }
                //} 
              }
            } else {
              for (let i = 0; i < this.dataGrid2.length; i++) {
                this.dataGrid2[i][colindex1] = updateValue1;
                if (colindex2 != "") {
                  this.dataGrid2[i][colindex2] = updateValue2;
                }
                let deli_to = this.dataGrid2[arrIdx]["DELI_TO_PK"];
                if (deli_to == "") {
                  this.dataGrid2[arrIdx]["DELI_TO_PK"] = updateValue1;
                  this.dataGrid2[arrIdx]["DELI_TO"] = updateValue2;
                }

                if (this.dataGrid2[i]._rowstatus != "INSERT") {
                  this.dataGrid2[i]._rowstatus = "UPDATE";
                }
              }
            }
          } else {
            if (arrRowSelected.length > 0) {
              for (let i = 0; i < arrRowSelected.length; i++) {
                //if (this._hasValue(arrRowSelected[i].PK)) {
                //  let arrIdx = this.dataGrid2.findIndex( e => e.PK == arrRowSelected[i].PK );                                         
                let arrIdx = (this._hasValue(arrRowSelected[i].PK)) ? this.dataGrid2.findIndex(e => e.PK == arrRowSelected[i].PK) : this.dataGrid2.findIndex(e => e.RowID == arrRowSelected[i].RowID);
                this.dataGrid2[arrIdx][colindex1] = updateValue1;
                if (colindex2 != "") {
                  this.dataGrid2[arrIdx][colindex2] = updateValue2;
                }
                if (this.dataGrid2[arrIdx]._rowstatus != "INSERT") {
                  this.dataGrid2[arrIdx]._rowstatus = "UPDATE";
                }
                //} 
              }
            } else {
              for (let i = 0; i < this.dataGrid2.length; i++) {
                this.dataGrid2[i][colindex1] = updateValue1;
                if (colindex2 != "") {
                  this.dataGrid2[i][colindex2] = updateValue2;
                }
                if (this.dataGrid2[i]._rowstatus != "INSERT") {
                  this.dataGrid2[i]._rowstatus = "UPDATE";
                }
              }
            }
          }

          break;

        case "btnAgreeCF":
          if (this.objClick == "btnGetSOPrice") {
            this.DSO_PRO_2010110_1([this.dtMFrom]);
          } else if (this.objClick == "btnSave") {
            this.DSO_LG_2010110_1();
          } else if (this.objClick == "btnDelete") {
            let arrRowSelected = this.$refs.grdDetail.instance.getSelectedRowsData();
            let isUpdate = false;
            for (let i = 0; i < arrRowSelected.length; i++) {
              if (this._hasValue(arrRowSelected[i].PK)) {
                let arrIdx = this.dataGrid2.findIndex(
                  e => e.PK == arrRowSelected[i].PK
                );
                this.dataGrid2[arrIdx]._rowstatus = "D";
                isUpdate = true;
              } else {
                let arrIdx = this.dataGrid2.findIndex(
                  e => e.RowID == arrRowSelected[i].RowID
                );
                this.dataGrid2.splice(arrIdx, 1);
              }
            }
            if (isUpdate) {
              this.DSO_LG_2010110_1();
            }
          }

          break;
      }
    },

    onChangeField(obj) {
      switch (obj) {
        case "lstCurrency01":
          this.LG_LST_2010110([ "LINE", this.model_control02.TLG_PB_PRICETYPE_PK, this.user.PK ]);
          break;
        case "lstTransType01":
          this.LG_LST_2010110([ "WORK_TRANSTYPE", this.model_control02.TLG_PB_TRANSTYPE_PK, this.user.PK ]);
          break;
      }
    },

    onCellDblClickGrd2(_event) {
      switch (_event.column.dataField) {
        case "CUSTOMER":
          this.CustomerType = "BILL_TO_PK";
          this.$refs.delitoDialog.dialogIsShow = true;
          this.cellDblClickGrdDetail = _event;
          break;
        case "DELI_TO":
          this.CustomerType = "DELI_TO_PK";
          this.$refs.delitoDialog.dialogIsShow = true;
          this.cellDblClickGrdDetail = _event;
          break;
      }
    },
    generateRowID() {
      return (
        Math.floor(Math.random() * 10000000000).toString(16) +
        "-" +
        Math.floor(Math.random() * 10000000000).toString(16) +
        "-" +
        Math.floor(Math.random() * 10000000000).toString(16) +
        "-" +
        new Date().getTime().toString()
      );
    },
    callBackMold(objData) {
      if (objData) {
        this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "TLG_MA_MOLD_PK", objData.TLG_MA_MOLD_PK);
        this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "MOLD_CODE", objData.MOLD_CODE);
        this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "_rowstatus", "UPDATE");
        this.$refs.grdDetail.instance.saveEditData();
      }
    },
    callBackActCavity(objData) {
      if (objData) {
        this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "ACT_CAVITY", objData.CAVITY_CODE);
        this.$refs.grdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex, "_rowstatus", "UPDATE");
        this.$refs.grdDetail.instance.saveEditData();
      }
    },

    callBackMapUser(objData) {},
    callBackNonTime(objData) {

    },
    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach(item => {
          let ccyIndex = 0; // this.dataList.lstCurrency02.findIndex(p => p.CODEKEY == item.TLG_PB_LINE_PK);    
          let insertRow = {};

          insertRow.ITEM_GROUP = item.IT_GRP;

          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.CUS_ITEM = "";
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.ORD_UOM = item.UOM;

          insertRow.UNIT_PRICE = item.SALE_PRICE;
          //insertRow.CCY = this.dataList.lstCurrency02[ccyIndex]["CODEKEY"] ; 
          insertRow.DATA_SOURCE = "N";
          insertRow.CONFIRM_YN = "N";
          insertRow.ORD_MIN_QTY = 1;

          insertRow.BILL_TO_PK = this.model_control01.txtPartnerPK01;
          insertRow.CUSTOMER = this.model_control01.txtPartnerName01;
          insertRow.DELI_TO_PK = this.model_control01.txtPartnerPK01;
          insertRow.DELI_TO = this.model_control01.txtPartnerName01;
          if (this._hasValue(this.model_control02.lstPriceType02)) {
            insertRow.PRICE_TYPE = this.model_control02.lstPriceType02;
          }
          if (this._hasValue(this.model_control02.lstCurrency02)) {
            insertRow.CCY = this.model_control02.lstCurrency02;
          }
          insertRow._rowstatus = "INSERT";
          insertRow.RowID = this.generateRowID();
          //insertRow.PK =  insertRow.RowID;
          this.dataGrid2.unshift(insertRow);
        });
      }
    },

    /*NOTE: */
    async DSO_LG_2010110_1(action = "update") {
      //const dataIsModified = this.dataGrid2.some(x => x._rowstatus !== "")      
      this.$refs.grdDetail.instance.saveEditData();
      const dso = {
        type: "grid",
        selpro: "LG_SEL_2010110_1",
        updpro: "LG_UPD_2010110_1",
        para: [
          this.model_control01.txtPartnerPK01,
          this.model_control01.lstPriceType01,
          this.model_control01.lstCurrency01,
          this.model_control01.lstItemGroup01,
          this.model_control01.lstItemSearch01,
          this.model_control01.txtItem,
          this.model_control01.lstConfirm,
          this.model_control01.date_Crt.replace(/-/g, ""),
          this.model_control01.lstTransType01
        ],

        elname: [
          "_rowstatus",
          "PK", "CONFIRM_YN", "ITEM_GROUP", "ITEM_CODE", "CUS_ITEM", "ITEM_NAME", "ORD_UOM", "CUSTOMER", "DELI_TO", "INTERNAL_TRANS", "INTERNAL_TRANS_YN", "PRICE_TYPE",
          "ORD_MIN_QTY", "TRANS_PRICE", "UNIT_PRICE", "CCY", "PRICE_DT", "FROM_DT", "TO_DT", "MINUS_RATIO", "PLUS_RATIO", "PRICE_FROM", "PRICE_TO", "ORDER_NO",
          "TLG_CO_SALEORDER_D_PK", "TLG_IT_ITEM_PK", "BILL_TO_PK", "DELI_TO_PK", "OLD_CONFIRM_YN", "DATA_SOURCE"
        ],
        data: this.dataGrid2
      };
      this.dataGrid2 = await this._dsoCall(dso, action, true);
      //this.$refs.grdDetail.instance.clearSelection();
      // this.calTotalQty();
      // if (action == "update") {
      //   this.DSO_LG_2010110_1("select");
      // }
    },
    DSO_PRO_2010110_1zz(_param) {
      this.isProcessing = true;
      for (let i = 0; i < _param.length; i++) {
        if (!this._hasValue(_param[i])) {
          _param[i] = "";
        }
      }
      this.$axios
        .$post("dso/callproc", {
          proc: "LG_PRO_2010110_1",
          para: _param
        })
        .then(res => {
          if (res.success) {
            this.DSO_LG_2010110_1("Select");
          }
        });
    },

    onEndEditGrid(e) {},

    /*NOTE: */
    DSO_PRO_2010110_1(_param) {
      this.isProcessing = true;
      for (let i = 0; i < _param.length; i++) {
        if (!this._hasValue(_param[i])) {
          _param[i] = "";
        }
      }
      this.$axios
        .$post("dso/callproc", {
          proc: "LG_PRO_2010110_1",
          para: _param
        })
        .then(res => {
          if (res.success) {
            if (res.data.length) {
              let msg = res.data[0].RTN_MSG;
              this.showNotification("Finished!", this.$t('notifi_information'), this.$t(msg));
              this.DSO_LG_2010110_1("Select");
            }
          } else {
            this.$refs.alertDialog.showAlert( "error", "Error Occurs", res.message.split("\n")[0] );
          }
        })
        .catch(e => {
          this.$refs.alertDialog.showAlert("error", "Error Occurs", e.message);
        })
        .then(() => {
          this.isProcessing = false;
        });
    },

    hasValue(value) {
      if (typeof value == "number") return true;
      else if (value == null || value == undefined || value == "null")
        return false;

      if (typeof value == "object") {
        for (var i = 0; i < value.length; i++) {
          if (value[i] == null || value[i] == undefined || value[i] == "null") {
            return false;
          }
        }
      } else if (typeof value == "string") {
        if (value == null || value == undefined || value == "null") {
          return false;
        }
      }
      return true;
    },
    /*NOTE: */
    async LG_LST_2010110(_param) {
      const dso = {
        type: "list",
        selpro: "LG_LST_2010110",
        para: _param
      };
      switch (_param[0]) {
        case "PRICETYPE":
          this.dataList.lstPriceType01 = await this._dsoCall(dso, "select", false);
          this.dataList.lstPriceType02 = [...this.dataList.lstPriceType01];
          this.dataList.lstPriceType01.unshift({ CODEKEY: "", CODEDESC: "All" });
          if (this.dataList.lstPriceType01.length > 0) {
            this.model_control01.lstPriceType01 = this.dataList.lstPriceType01[0]["CODEKEY"];
          }
          if (this.dataList.lstPriceType02.length > 0) {
            this.model_control02.lstPriceType02 = this.dataList.lstPriceType02[0]["CODEKEY"];
          }
          break;

        case "SEARCHTYPE":
          this.dataList.lstItemSearch01 = await this._dsoCall(dso, "select", false);
          if (this.dataList.lstItemSearch01.length > 0) {
            this.model_control01.lstItemSearch01 = this.dataList.lstItemSearch01[0]["CODEKEY"];
          }
          break;
        case "UOM":
          this.dataList.lstUOM = await this._dsoCall(dso, "select", false);
          this.model_control02.TLG_PB_LINE_PK = "";
          if (this.dataList.lstUOM.length > 0) {
            this.model_control02.lstUOM = this.dataList.lstUOM[0]["CODEKEY"];
          }
          break;
        case "UOM":
          this.dataList.lstUOM2 = await this._dsoCall(dso, "select", false);
          break;
        case "TRANSTYPE":
          this.dataList.lstTransType01 = await this._dsoCall(dso, "select", false);
          this.dataList.lstTransType02 = [...this.dataList.lstTransType01]
          this.dataList.lstTransType01.unshift({
            CODEKEY: "",
            CODEDESC: "All"
          });
          this.model_control01.lstTransType01 = "";
          if (this.dataList.lstTransType02.length > 0) {
            this.model_control02.lstTransType02 = this.dataList.lstTransType02[0]["CODEKEY"];
          }
          break;

        case "CCY":
          this.dataList.lstCurrency01 = await this._dsoCall(dso, "select", false);
          this.dataList.lstCurrency02 = [...this.dataList.lstCurrency01];
          this.dataList.lstCurrency01.unshift({ CODEKEY: "", CODEDESC: "All" });
          this.model_control01.lstCurrency01 = "";
          if (this.dataList.lstTransType02.length > 0) {
            this.model_control02.lstCurrency02 = this.dataList.lstCurrency02[0]["CODEKEY"];
          }
          break;
        case "COLUMNS":
          this.dataList.lstColumns = await this._dsoCall(dso, "select", false);
          if (this.dataList.lstColumns.length > 0) {
            this.model_control02.lstColumns = this.dataList.lstColumns[0]["CODEKEY"];
          }
          break;
        case "ITEMGROUP":
          this.dataList.lstItemGroup01 = await this._dsoCall(dso, "select", false);
          this.dataList.lstItemGroup01.unshift({ CODEKEY: "", CODEDESC: "All" });
          if (this.dataList.lstItemGroup01.length > 0) {
            this.model_control01.lstItemGroup01 = this.dataList.lstItemGroup01[0]["CODEKEY"];
          }
          break;
        case "CONFIRMYN":
          this.dataList.lstConfirm = await this._dsoCall(dso, "select", false);
          this.dataList.lstConfirm.unshift({ CODEKEY: "", CODEDESC: "All" });
          if (this.dataList.lstConfirm.length > 0) {
            this.model_control01.lstConfirm = this.dataList.lstConfirm[0]["CODEKEY"];
          }
          break;
      }
    },
    async onBodyInit() {
      let lstCommoncode = await this._getCommonCode2(['LGCM0130', 'BPG001', 'LGCM0100', ''], this.user.TCO_COMPANY_PK);
      this.dataList.lstPriceType01 = lstCommoncode[0];;
      this.dataList.lstPriceType02 = [...lstCommoncode[0]];
      this.dataList.lstPriceType01.unshift({ CODE: "", NAME: "All" });

      this.dataList.lstTransType01 = lstCommoncode[1];
      this.dataList.lstTransType02 = [...lstCommoncode[1]]
      this.dataList.lstTransType01.unshift({ CODE: "", NAME: "All" });
      this.model_control01.lstTransType01 = "";

      this.dataList.lstCurrency01 = lstCommoncode[2];
      this.dataList.lstCurrency02 = [...lstCommoncode[2]]
      this.dataList.lstCurrency01.unshift({ CODE: "", NAME: "All" });
      this.model_control01.lstCurrency01 = "";

      // this.LG_LST_2010110(["PRICETYPE", "", this.user.PK]);
      // this.LG_LST_2010110(["TRANSTYPE", "", this.user.PK]);
      // this.LG_LST_2010110(["CCY", "", this.user.PK]);
      this.LG_LST_2010110(["COLUMNS", "", this.user.PK]);
      this.LG_LST_2010110(["UOM", "", this.user.PK]);
      this.LG_LST_2010110(["SEARCHTYPE", "", this.user.PK]);
      this.LG_LST_2010110(["ITEMGROUP", "", this.user.PK]);
      this.LG_LST_2010110(["CONFIRMYN", "", this.user.PK]);

    },
    async onReport() {
      let p_param = [
        this.model_control01.txtPartnerPK01,
        this.model_control01.lstPriceType01,
        this.model_control01.lstCurrency01,
        this.model_control01.lstItemGroup01,
        this.model_control01.lstItemSearch01,
        this.model_control01.txtItem,
        this.model_control01.lstConfirm,
        this.model_control01.date_Crt.replace(/-/g, ""),
        this.model_control01.lstTransType01
      ];
      let report_no = "01";
      let report_path = "";
      let report_name = "";
      let report_name_ext = "xlsx";
      let excel = [];

      switch (report_no) {
        case "01":
          report_path = "report/20/10/rpt_2010110_01.xlsx";
          report_name = "rpt_2010110_01." + report_name_ext;
          excel = [{
            sheet: 1,
            insertRange: [{
              range: "A1:T4",
              proc: "LG_RPT_COMPANY_INFO_02",
              params: [this.user.TCO_COMPANY_PK],
              imageColumns: ["COM_PIC"]
            }, ],
            insertRows: [{
              startRow: 7,
              proc: "LG_RPT_2010110_01_1_NOCACHE",
              params: [...p_param],
              subStyle: {
                font: {
                  bold: true
                },
                fill: {
                  type: 'pattern',
                  pattern: 'solid',
                  fgColor: {
                    argb: 'FFE599'
                  },
                  bgColor: {
                    argb: 'FFE599'
                  }
                }
              }
            }],
          }, ];
          break;

        default:
          report_path = "";
          break;
      }

      if (!report_path) {
        this.showNotification( "danger", this.$t("please_select_report"), "", 4000 );
        return;
      }

      const res = await this.$axios.$get('/dso/makereport', {
        responseType: "blob",
        params: {
          template: report_path,
          excel: JSON.stringify(excel),
          convert: report_name_ext
        }
      });
      if (res) {
        this._ExcelSaveAs(res, report_name);
      } else {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }

    },

  }
};
</script>

<style>
.btn { min-width: 100px; min-height: 30px; max-width: 100px; max-height: 30px; }
</style>
