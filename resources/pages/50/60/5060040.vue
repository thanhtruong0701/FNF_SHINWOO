<template>
<v-container fluid class="mt-3 px-0 py-0">
  <v-row dense>
    <v-col md="2" sm="12">
      <v-select dense hide-details :label="$t('company')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.companyList" v-model="modelVal.lstCompany" :disabled="isProcessing" @change="onChangeField('COMPANY')"></v-select>
    </v-col>
    <v-col md="2" sm="12">
      <v-select dense hide-details :label="$t('wh_type')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.whTypeList" v-model="modelVal.lstWHType" :disabled="isProcessing" @change="onChangeField('WHTYPE')"></v-select>
    </v-col>
    <v-col md="2" sm="12">
      <v-select dense hide-details :label="$t('wh_name')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.warehouseList" v-model="modelVal.lstWarehouse" :disabled="isProcessing"></v-select>
    </v-col>
    <v-col md="2" sm="12">
      <v-select dense hide-details :label="$t('use_yn')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.useYNList" v-model="modelVal.lstUseYN" :disabled="isProcessing" @change="onChangeField('USEYN')"></v-select>
    </v-col>
    <v-col md="1" sm="6">
      <DatePicker dense hide-details :label="$t('from')" :defaultType="'startOfMonth'" @returnValue="modelVal.dtFrom = $event" :disabled="isProcessing"></DatePicker>
    </v-col>
    <v-col md="1" sm="6">
      <DatePicker dense hide-details :label="$t('to')" :defaultType="'today'" @returnValue="modelVal.dtTo = $event" :disabled="isProcessing">
      </DatePicker>
    </v-col>
    <v-col md="1" sm="12">
      <v-select dense hide-details :label="$t('rpt_type')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.rptTypeList" v-model="modelVal.lstRptType" :disabled="isProcessing"></v-select>
    </v-col>
    <v-col md="1" sm="12" class="text-center">
      <v-tooltip bottom>
        <template v-slot:activator="{ on }">
          <v-btn dense icon tile color="green" :disabled="isProcessing" @click="onClick('btnReport')" v-on="on">
            <v-icon>mdi-file-excel</v-icon>
          </v-btn>
        </template>
        <span>{{ $t("report", "common") }}</span>
      </v-tooltip>
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="1" sm="12">
      <v-select dense hide-details :label="$t('in_out_type')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.inOutTypeList" v-model="modelVal.lstInOutType" :disabled="isProcessing" @change="onChangeField('INOUTTYPE')"></v-select>
    </v-col>
    <v-col md="2" sm="12">
      <v-select dense hide-details :label="$t('tr_type')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.trTypeList" v-model="modelVal.lstTrType" :disabled="isProcessing"></v-select>
    </v-col>
    <v-col md="2" sm="12">
      <v-text-field clearable dense hide-details :label="$t('item')" v-model="modelVal.txtItem" :disabled="isProcessing"></v-text-field>
    </v-col>
    <v-col md="2" sm="12">
      <v-text-field clearable dense hide-details :label="$t('slip_no')" v-model="modelVal.txtSlipNo" :disabled="isProcessing">
      </v-text-field>
    </v-col>
    <v-col md="2" sm="12">
      <v-text-field clearable dense hide-details :label="$t('lot_no')" v-model="modelVal.txtLotNo" :disabled="isProcessing">
      </v-text-field>
    </v-col>
    <v-col md="2" sm="12">
      <v-text-field clearable dense hide-details :label="$t('po_no')" v-model="modelVal.txtPONo" :disabled="isProcessing">
      </v-text-field>
    </v-col>
    <v-col md="1" sm="12" class="text-center">
      <v-tooltip bottom>
        <template v-slot:activator="{ on }">
          <v-btn dense icon tile :color="currentTheme" :disabled="isProcessing" @click="onClick('btnSearch')" v-on="on">
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
        </template>
        <span>{{ $t("search", "common") }}</span>
      </v-tooltip>
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="12" sm="12">
			<DataGridView column-resizing-mode="widget" ref="dataGrid" :header="headerGrdD" :filterRow="true" select_mode="Single" :auto_load="false" :max_height="windowHeight -230" sel_procedure="LG_SEL_5060040" upd_procedure="LG_SEL_5060040" :filter_paras="[ modelVal.lstCompany, modelVal.lstWHType, modelVal.lstWarehouse, modelVal.lstUseYN, modelVal.lstInOutType, modelVal.lstTrType, modelVal.txtItem, modelVal.txtSlipNo, modelVal.txtLotNo, modelVal.txtPONo, modelVal.dtFrom, modelVal.dtTo, user.PK ]" :update_paras="['TRANS_TYPE']" />

      <!-- <DxDataGrid ref="dataGrid" :column-auto-width="true" :cache-enabled="false" :data-source="dataList.gridList" :height="this.windowHeight -230" :no-data-text="$t('no_data')" :show-borders="true" :show-column-lines="true" :show-row-lines="true">
        <DxColumn data-field="TRANS_TYPE" :caption="$t('trans_type')"></DxColumn>
        <DxColumn data-field="TR_WH" :caption="$t('tr_wh')"></DxColumn>
        <DxColumn data-field="LOC_ID" :caption="$t('loc_id')"></DxColumn>
        <DxColumn data-field="TR_DATE" :caption="$t('tr_date')"></DxColumn>
        <DxColumn data-field="SLIP_NO" :caption="$t('slip_no')"></DxColumn>
        <DxColumn data-field="ITEM_CODE" :caption="$t('item_code')"></DxColumn>
        <DxColumn data-field="ITEM_NAME" :caption="$t('item_name')"></DxColumn>
        <DxColumn data-field="UOM" :caption="$t('uom')"></DxColumn>
        <DxColumn data-field="LOT_NO" :caption="$t('lot_no')"></DxColumn>
        <DxColumn data-field="PO_NO" :caption="$t('po_no')"></DxColumn>
        <DxColumn data-field="REF_UOM" :caption="$t('ref_uom')"></DxColumn>
        <DxColumn data-field="TR_QTY_TRANS_RATE" :caption="$t('tr_qty_trans_rate')" :format="gdpFormatNumber" data-type="number"></DxColumn>
        <DxColumn data-field="TR_QTY" :caption="$t('tr_qty')" :format="gdpFormatNumber" data-type="number"></DxColumn>
        <DxColumn data-field="TR_AMOUNT" :caption="$t('tr_amount')" :format="gdpFormatNumber" data-type="number"></DxColumn>
        <DxColumn data-field="TR_CCY" :caption="$t('tr_ccy')"></DxColumn>
        <DxColumn data-field="COST_YN" :caption="$t('cost_yn')"></DxColumn>
        <DxColumn data-field="REF_WH_NAME" :caption="$t('ref_wh_name')"></DxColumn>
        <DxColumn data-field="LINE" :caption="$t('line')"></DxColumn>
        <DxColumn data-field="REF_ITEM_CODE" :caption="$t('ref_item_code')"></DxColumn>
        <DxColumn data-field="GRADE" :caption="$t('grade')"></DxColumn>
        <DxColumn data-field="LOTNO_SUPPLIER" :caption="$t('motno_supplier')"></DxColumn>
        <DxColumn data-field="PROD_CARD_NO" :caption="$t('prod_card_no')"></DxColumn>
        <DxColumn data-field="PALLET_CODE" :caption="$t('pallet_code')"></DxColumn>
        <DxColumn data-field="BARCODE" :caption="$t('barcode')"></DxColumn>
        <DxColumn data-field="PART_LIST" :caption="$t('part_list')"></DxColumn>
        <DxSelection mode="multiple" show-check-boxes-mode="none" />
        <DxPaging v-if="dataList.gridList.length < 500" :page-size="dataList.gridList.length" />
        <DxScrolling v-else mode="infinite" />
      </DxDataGrid> -->
    </v-col>
  </v-row>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  components: {
    "DatePicker": () => import("@/components/control/DatePicker"),
  },

  data: () => ({
		headerGrdD:[],
    gdpFormatNumber: {
      type: "###,###,###.00",
      precision: 2
    },
    dataList: {
      companyList: [],
      whTypeList: [],
      warehouseList: [],
      useYNList: [],
      rptTypeList: [],
      inOutTypeList: [],
      trTypeList: [],
      gridList: []
    },
    modelVal: {
      lstCompany: null,
      lstWHType: null,
      lstWarehouse: null,
      lstUseYN: null,
      lstRptType: null,
      lstInOutType: null,
      lstTrType: null,
      txtItem: null,
      txtSlipNo: null,
      txtLotNo: null,
      txtPONo: null,
      dtFrom: null,
      dtTo: null,
    }
  }),

  async created() {
    await this.LG_LST_5060040("COMPANY");
    await this.LG_LST_5060040("USEYN");
    await this.LG_LST_5060040("INOUTTYPE");
    await this.LG_LST_5060040("REPORT");
		this.initHeader()
  },

  methods: {
    initHeader() {
      this.headerGrdD = [ { dataField: "TRANS_TYPE", caption: this.$t("trans_type"), width: 120, allowEditing: false, },
				{ dataField: "TR_WH", caption: this.$t("tr_wh"), width: 120, allowEditing: false, },
				{ dataField: "LOC_ID", caption: this.$t("loc_id"), width: 120, allowEditing: false, },
				{ dataField: "TR_DATE", caption: this.$t("tr_date"), width: 120, allowEditing: false, },
				{ dataField: "SLIP_NO", caption: this.$t("slip_no"), width: 120, allowEditing: false, },
				{ dataField: "ITEM_CODE", caption: this.$t("item_code"), width: 120, allowEditing: false, },
				{ dataField: "ITEM_NAME", caption: this.$t("item_name"), width: 120, allowEditing: false, },
				{ dataField: "UOM", caption: this.$t("uom"), width: 120, allowEditing: false, },
				{ dataField: "LOT_NO", caption: this.$t("lot_no"), width: 120, allowEditing: false, },
				{ dataField: "PO_NO", caption: this.$t("po_no"), width: 120, allowEditing: false, },
				{ dataField: "REF_UOM", caption: this.$t("ref_uom"), width: 120, allowEditing: false, },
				{ dataField: "TR_QTY_TRANS_RATE", caption: this.$t("tr_qty_trans_rate"), width: 120, allowEditing: false, formatFloat: this.gdpFormatNumber, dataType: "number"},
				{ dataField: "TR_QTY", caption: this.$t("tr_qty"), width: 120, allowEditing: false, formatFloat: this.gdpFormatNumber, dataType: "number"},
				{ dataField: "TR_AMOUNT", caption: this.$t("tr_amount"), width: 120, allowEditing: false, formatFloat: this.gdpFormatNumber, dataType: "number"},
				{ dataField: "TR_CCY", caption: this.$t("tr_ccy"), width: 120, allowEditing: false, },
				{ dataField: "COST_YN", caption: this.$t("cost_yn"), width: 120, allowEditing: false, },
				{ dataField: "REF_WH_NAME", caption: this.$t("ref_wh_name"), width: 120, allowEditing: false, },
				{ dataField: "LINE", caption: this.$t("line"), width: 120, allowEditing: false, },
				{ dataField: "REF_ITEM_CODE", caption: this.$t("ref_item_code"), width: 120, allowEditing: false, },
				{ dataField: "GRADE", caption: this.$t("grade"), width: 120, allowEditing: false, },
				{ dataField: "LOTNO_SUPPLIER", caption: this.$t("motno_supplier"), width: 120, allowEditing: false, },
				{ dataField: "PROD_CARD_NO", caption: this.$t("prod_card_no"), width: 120, allowEditing: false, },
				{ dataField: "PALLET_CODE", caption: this.$t("pallet_code"), width: 120, allowEditing: false, },
				{ dataField: "BARCODE", caption: this.$t("barcode"), width: 120, allowEditing: false, },
				{ dataField: "PART_LIST", caption: this.$t("part_list"), width: 120, allowEditing: false, },
			]
		},
    onChangeField(obj) {
      switch (obj) {
        case 'COMPANY':
          this.LG_LST_5060040("WHTYPE");
          break;
        case 'WHTYPE':
          this.LG_LST_5060040("WAREHOUSE");
          break;
        case 'USEYN':
          this.LG_LST_5060040("WAREHOUSE");
          break;
        case 'INOUTTYPE':
          this.LG_LST_5060040("TRTYPE");
          break;
      }
    },

    async LG_LST_5060040(action) {
      const dso = {
        type: "list",
        selpro: "LG_LST_5060040",
        para: [action, this.modelVal.lstCompany, this.modelVal.lstWHType, this.modelVal.lstUseYN, this.modelVal.lstInOutType, this.user.PK],
      };
      switch (action) {
        case "COMPANY":
          this.dataList.companyList = await this._dsoCall(dso, "select", false);
          this.modelVal.lstCompany = this.dataList.companyList.length > 0 ? this.dataList.companyList[0].CODEKEY : null;
          this.onChangeField('COMPANY');
          break;
        case "WHTYPE":
          this.dataList.whTypeList = await this._dsoCall(dso, "select", false);
          this.modelVal.lstWHType = null;
          this.onChangeField('WHTYPE');
          break;
        case "WAREHOUSE":
          this.dataList.warehouseList = await this._dsoCall(dso, "select", false);
          this.modelVal.lstWarehouse = null;
          break;
        case "USEYN":
          this.dataList.useYNList = await this._dsoCall(dso, "select", false);
          this.modelVal.lstUseYN = null;
          this.onChangeField('USEYN');
          break;
        case "INOUTTYPE":
          this.dataList.inOutTypeList = await this._dsoCall(dso, "select", false);
          this.modelVal.lstInOutType = null;
          this.onChangeField('INOUTTYPE');
          break;
        case "TRTYPE":
          this.dataList.trTypeList = await this._dsoCall(dso, "select", false);
          this.modelVal.lstTrType = null;
          break;
        case "REPORT":
          this.dataList.rptTypeList = await this._dsoCall(dso, "select", false);
          this.modelVal.lstRptType = this.dataList.rptTypeList.length > 0 ? this.dataList.rptTypeList[0].CODEKEY : null;
          break;
      }
    },

    onClick(obj) {
      switch (obj) {
        case "btnSearch":
          // this.$refs.dataGrid.instance.deselectAll();
          // this.getDataGrid("select");
					this.$refs.dataGrid.loadData()
          break;
        case "btnReport":
					
          break;
      }
    },

    async getDataGrid(action) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5060040",
        para: [
          this.modelVal.lstCompany,
          this.modelVal.lstWHType,
          this.modelVal.lstWarehouse,
          this.modelVal.lstUseYN,
          this.modelVal.lstInOutType,
          this.modelVal.lstTrType,
          this.modelVal.txtItem,
          this.modelVal.txtSlipNo,
          this.modelVal.txtLotNo,
          this.modelVal.txtPONo,
          this.modelVal.dtFrom,
          this.modelVal.dtTo,
          this.user.PK
        ],
      };
      this.dataList.gridList = await this._dsoCall(dso, action, false);
    },
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
};
</script>
