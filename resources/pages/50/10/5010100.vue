<template>
  <v-container fluid class="px-0 py-0">
    <v-row dense class="mt-3">
      <v-col md="3" sm="12">
        <v-select dense hide-details :disabled="isProcessing" :label="$t('company')" item-value="CODEKEY"
          item-text="CODEDESC" :items="dataList.companyList" v-model="modelVal.lstCompany"></v-select>
      </v-col>
      <v-col md="3" sm="12">
        <v-select dense hide-details :disabled="isProcessing" :label="$t('no_cust')" item-value="CODEKEY"
          item-text="CODEDESC" :items="dataList.orderTypeList" v-model="modelVal.lstOrderType"></v-select>
      </v-col>
      <v-col md="3" sm="12">
        <v-text-field clearable dense hide-details :disabled="isProcessing" :label="$t('po_vendor')"
          v-model="modelVal.txtPOVendor"></v-text-field>
      </v-col>
      <v-col md="3" sm="6" class="text-center">
        <v-select dense hide-details :disabled="isProcessing" :label="$t('sub_total')" item-value="CODEKEY"
          item-text="CODEDESC" :items="dataList.gridTypeList" v-model="modelVal.lstGridType"></v-select>
      </v-col>
    </v-row>
    <v-row dense class="mt-2">
      <v-col md="3" sm="6" class="py-0">
        <v-row dense>
          <v-col md="6" sm="6">
            <date-picker dense hide-details :disabled="isProcessing" :label="$t('from')"
              :defaultType="'startOfMonth'" @returnValue="modelVal.dtFrom = $event"></date-picker>
          </v-col>
          <v-col md="6" sm="6">
            <date-picker dense hide-details :disabled="isProcessing" :label="$t('to')" :defaultType="'today'"
              @returnValue="modelVal.dtTo = $event"></date-picker>
          </v-col>
        </v-row>
      </v-col>
      <v-col md="3" sm="12">
        <v-select dense hide-details :disabled="isProcessing" :label="$t('item_group')" item-value="CODEKEY"
          item-text="CODEDESC" :items="dataList.itemGroupList" v-model="modelVal.lstItemGroup"></v-select>
      </v-col>
      <v-col md="3" sm="12">
        <v-text-field clearable dense hide-details :disabled="isProcessing" :label="$t('item')"
          v-model="modelVal.txtItem"></v-text-field>
      </v-col>
      <v-col md="3" sm="6" class="text-center">
        <v-select dense hide-details :disabled="isProcessing" :label="$t('gd_type')" item-value="CODEKEY"
          item-text="CODEDESC" :items="dataList.gdTypeList" v-model="modelVal.lstGDType"></v-select>
      </v-col>
    </v-row>
    <v-row dense class="mt-2">
      <v-col md="3" sm="6" class="py-0">
        <v-row dense>
          <v-col md="6" sm="6">
            <date-picker dense hide-details :disabled="isProcessing" :label="$t('etd_from')"
              :defaultType="'startOfMonth'" @returnValue="modelVal.dtETDFrom = $event"></date-picker>
          </v-col>
          <v-col md="6" sm="6">
            <date-picker dense hide-details :disabled="isProcessing" :label="$t('etd_to')" :defaultType="'today'"
              @returnValue="modelVal.dtETDTo = $event"></date-picker>
          </v-col>
        </v-row>
      </v-col>
      <v-col md="3" sm="12">
        <v-select dense hide-details :disabled="isProcessing" :label="$t('wh_type')" item-value="CODEKEY"
          item-text="CODEDESC" :items="dataList.whTypeList" v-model="modelVal.lstWHType"></v-select>
      </v-col>
      <v-col md="3" sm="12">
        <v-select dense hide-details :disabled="isProcessing" :label="$t('wh_name')" item-value="CODEKEY"
          item-text="CODEDESC" :items="dataList.warehouseList" v-model="modelVal.lstWarehouse"></v-select>
      </v-col>
      <v-col md="3" sm="6" class="text-center">
        <v-select dense hide-details :label="$t('slip_type')" item-value="CODEKEY" item-text="CODEDESC"
          :items="dataList.inOutTypeList" v-model="modelVal.lstInOutType" :disabled="isProcessing"></v-select>
      </v-col>
    </v-row>
    <v-row dense class="mt-2">
      <v-col md="3" sm="12">
        <v-row dense justify="space-around">
          <v-radio-group dense hide-details row class="my-0 py-0" v-model="modelVal.radSearchType">
            <v-radio :disabled="isProcessing" :label="$t('req')" value="req"></v-radio>
            <v-radio :disabled="isProcessing" :label="$t('out')" value="out"></v-radio>
            <v-radio :disabled="isProcessing" :label="$t('return')" value="return"></v-radio>
          </v-radio-group>
        </v-row>
      </v-col>
      <v-col md="3" sm="12">
        <v-row dense justify="space-around">
          <v-checkbox dense hide-details class="my-0 py-0" true-value="Y" false-value="N" :disabled="isProcessing"
            :label="$t('group')" v-model="modelVal.cbGroup"></v-checkbox>
          <v-checkbox dense hide-details class="my-0 py-0" true-value="Y" false-value="N" :disabled="isProcessing"
            :label="$t('so_price')" v-model="modelVal.cbSalePrice"></v-checkbox>
        </v-row>
      </v-col>
      <v-col md="3" sm="12">
        <v-select dense hide-details :disabled="isProcessing" :label="$t('transaction')" item-value="CODEKEY"
          item-text="CODEDESC" :items="dataList.currencyList" v-model="modelVal.lstCurrency"></v-select>
      </v-col>
      <v-col md="2" sm="6" class="text-center">
        <v-select dense hide-details :disabled="isProcessing" :label="$t('rpt_type')" item-value="CODEKEY"
          item-text="CODEDESC" :items="dataList.rptTypeList" v-model="modelVal.lstRptType"></v-select>
      </v-col>
      <v-col md="1" sm="12" class="text-center">
        <v-tooltip bottom>
          <template v-slot:activator="{ on }">
            <v-btn dense icon tile color="green" @click="onClick('btnApprove')" v-on="on">
              <v-icon>mdi-file-excel</v-icon>
            </v-btn>
          </template>
          <span>{{ $t("report") }}</span>
        </v-tooltip>
        <v-tooltip bottom>
          <template v-slot:activator="{ on }">
            <v-btn dense icon tile :color="currentTheme" @click="onClick('btnSearch')" v-on="on">
              <v-icon>mdi-magnify</v-icon>
            </v-btn>
          </template>
          <span>{{ $t("search") }}</span>
        </v-tooltip>
      </v-col>
    </v-row>
    <v-row dense>
      <v-col md="12" sm="12">
        <DataGridView ref="dataGDItemGrid" :auto_load="false" select_mode="No" :max_height="this.windowHeight + 635"
          :header="this.dataList.headerGDItemGrid" @onRowPrepared="onRowPrepared" sel_procedure="LG_SEL_5010100_GDITEM"
          :filter_paras="[
            this.modelVal.dtFrom,
            this.modelVal.dtTo,
            this.modelVal.dtETDFrom,
            this.modelVal.dtETDTo,
            this.modelVal.lstOrderType,
            this.modelVal.txtPOVendor,
            this.modelVal.lstItemGroup,
            this.modelVal.txtItem,
            this.modelVal.radSearchType,
            this.modelVal.lstCurrency,
            this.modelVal.lstInOutType,
            this.modelVal.cbSalePrice,
            this.modelVal.lstWHType,
            this.modelVal.lstWarehouse,
            this.modelVal.lstGDType,
            this.modelVal.lstCompany,
            this.user.PK,
          ]" />
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
  export default {
    layout: "default",
    middleware: "user",
    components: {
      DataGridView: () => import("@/components/control/DataGridView"),
      DatePicker: () => import("@/components/control/DatePicker"),
    },

    computed: {
      user() {
        return this.$store.getters["auth/user"];
      },
    },

    data: () => ({
      dataList: {
        companyList: [],
        orderTypeList: [],
        gridTypeList: [],
        itemGroupList: [],
        gdTypeList: [],
        whTypeList: [],
        warehouseList: [],
        inOutTypeList: [],
        currencyList: [],
        rptTypeList: [],
        headerGDItemGrid: [],
      },
      modelVal: {
        lstCompany: null,
        lstCompany: null,
        lstOrderType: null,
        lstGridType: null,
        lstItemGroup: null,
        lstGDType: null,
        lstWHType: null,
        lstWarehouse: null,
        lstInOutType: null,
        lstCurrency: null,
        lstRptType: null,
        txtPOVendor: null,
        txtItem: null,
        dtFrom: null,
        dtTo: null,
        dtETDFrom: null,
        dtETDTo: null,
        radSearchType: "out",
        cbGroup: "N",
        cbSalePrice: "N",
      },
    }),
    async created() {
      this.onLoadHeader();
      this.LG_LST_5010100("COMPANY");
      this.LG_LST_5010100("ORDERTYPE");
      this.LG_LST_5010100("GRIDTYPE");
      this.LG_LST_5010100("ITEMGROUP");
      this.LG_LST_5010100("GDTYPE");
      this.LG_LST_5010100("WAREHOUSE");
      this.LG_LST_5010100("INOUTTYPE");
      this.LG_LST_5010100("CURRENCY");
      this.LG_LST_5010100("RPTTYPE");
    },

    watch: {
      "modelVal.lstCompany"(val) {
        this.LG_LST_5010100("WHTYPE");
      },
      "modelVal.lstWHType"(val) {
        this.LG_LST_5010100("WAREHOUSE");
      },
      "modelVal.cbGroup"(val) {
        if(val == "N"){
          
        }
      },
    },

    methods: {
      async LG_LST_5010100(action) {
        const dso = {
          type: "list",
          selpro: "LG_LST_5010100",
          para: [action, this.lstCompany, this.lstWHType, this.user.PK],
        };
        switch (action) {
          case "COMPANY":
            this.dataList.companyList = await this._dsoCall(dso, "select", false);
            this.modelVal.lstCompany = this.dataList.companyList.length > 0 ? this.dataList.companyList[0].CODEKEY : null;
            break;
          case "ORDERTYPE":
            this.dataList.orderTypeList = await this._dsoCall(dso, "select", false);
            this.modelVal.lstOrderType = null;
            break;
          case "GRIDTYPE":
            this.dataList.gridTypeList = await this._dsoCall(dso, "select", false);
            this.modelVal.lstGridType = 10;
            break;
          case "ITEMGROUP":
            this.dataList.itemGroupList = await this._dsoCall(dso, "select", false);
            this.modelVal.lstItemGroup = null;
            break;
          case "GDTYPE":
            this.dataList.gdTypeList = await this._dsoCall(dso, "select", false);
            this.modelVal.lstGDType = null;
            break;
          case "WHTYPE":
            this.dataList.whTypeList = await this._dsoCall(dso, "select", false);
            this.modelVal.lstWHType = null;
            break;
          case "WAREHOUSE":
            this.dataList.warehouseList = await this._dsoCall(dso, "select", false);
            this.modelVal.lstWarehouse = null;
            break;
          case "INOUTTYPE":
            this.dataList.inOutTypeList = await this._dsoCall(dso, "select", false);
            this.modelVal.lstInOutType = null;
            break;
          case "CURRENCY":
            this.dataList.currencyList = await this._dsoCall(dso, "select", false);
            this.modelVal.lstCurrency = this.dataList.currencyList.length > 0 ? this.dataList.currencyList[0].CODEKEY : null;
            break;
          case "RPTTYPE":
            this.dataList.rptTypeList = await this._dsoCall(dso, "select", false);
            this.modelVal.lstRptType = this.dataList.rptTypeList.length > 0 ? this.dataList.rptTypeList[0].CODEKEY : null;
            break;
        }
      },

      onClick(obj) {
        switch (obj) {
          case "btnSearch":
            this.$refs.dataGrid.instance.deselectAll();
            this.getDataGrid("select");
            break;
          case "btnReport":
            alert("btnReport");
            break;
        }
      },

      onLoadHeader() {
        this.dataList.headerGDItemGrid = [
          {
            dataField: "PARTNER_NAME",
            caption: this.$t("partner_name"),
            allowEditing: false,
          },
          {
            dataField: "ORDER_DT",
            caption: this.$t("order_dt"),
            allowEditing: false,
          },
          {
            dataField: "ETD",
            caption: this.$t("etd"),
            allowEditing: false,
          },
          {
            dataField: "OUT_DATE",
            caption: this.$t("out_date"),
            allowEditing: false,
          },
          {
            dataField: "SLIP_NO",
            caption: this.$t("slip_no"),
            allowEditing: false,
          },
          {
            dataField: "SLIP_TYPE",
            caption: this.$t("slip_type"),
            allowEditing: false,
          },
          {
            dataField: "REF_NO",
            caption: this.$t("ref_no"),
            allowEditing: false,
          },
          {
            dataField: "SEQ",
            caption: this.$t("seq"),
            allowEditing: false,
          },
          {
            dataField: "ITEM_CODE",
            caption: this.$t("item_code"),
            allowEditing: false,
          },
          {
            dataField: "ITEM_NAME",
            caption: this.$t("item_name"),
            allowEditing: false,
          },
          {
            dataField: "UOM",
            caption: this.$t("uom"),
            allowEditing: false,
          },
          {
            dataField: "LOT_NO",
            caption: this.$t("lot_no"),
            allowEditing: false,
          },
          {
            dataField: "OUT_QTY",
            caption: this.$t("out_qty"),
            allowEditing: false,
          },
          {
            dataField: "UNIT_PRICE",
            caption: this.$t("unit_price"),
            allowEditing: false,
          },
          {
            dataField: "ITEM_AMOUNT",
            caption: this.$t("item_amount"),
            allowEditing: false,
          },
          {
            dataField: "DISCOUNT_RATE_1",
            caption: this.$t("discount_rate_1"),
            allowEditing: false,
          },
          {
            dataField: "DISCOUNT_AMT_1",
            caption: this.$t("discount_amt_1"),
            allowEditing: false,
          },
          {
            dataField: "DISCOUNT_RATE_2",
            caption: this.$t("discount_rate_2"),
            allowEditing: false,
          },
          {
            dataField: "DISCOUNT_AMT_2",
            caption: this.$t("discount_amt_2"),
            allowEditing: false,
          },
          {
            dataField: "DISCOUNT_RATE_3",
            caption: this.$t("discount_rate_3"),
            allowEditing: false,
          },
          {
            dataField: "DISCOUNT_AMT_3",
            caption: this.$t("discount_amt_3"),
            allowEditing: false,
          },
          {
            dataField: "DISCOUNT_RATE_4",
            caption: this.$t("discount_rate_4"),
            allowEditing: false,
          },
          {
            dataField: "DISCOUNT_AMT_4",
            caption: this.$t("discount_amt_4"),
            allowEditing: false,
          },
          {
            dataField: "DISCOUNT_AMT_TT",
            caption: this.$t("discount_amt_tt"),
            allowEditing: false,
          },
          {
            dataField: "VAT_RATE",
            caption: this.$t("vat_rate"),
            allowEditing: false,
          },
          {
            dataField: "TOTAL_AMOUNT",
            caption: this.$t("total_amount"),
            allowEditing: false,
          },
          {
            dataField: "TR_CCY",
            caption: this.$t("tr_ccy"),
            allowEditing: false,
          },
          {
            dataField: "SEL_AMT",
            caption: this.$t("sel_amt"),
            allowEditing: false,
          },
          {
            dataField: "PARTNER_WH_IDNAME",
            caption: this.$t("partner_wh_idname"),
            allowEditing: false,
          },
          {
            dataField: "CHARGER_NM",
            caption: this.$t("charger_nm"),
            allowEditing: false,
          },
          {
            dataField: "GD_TYPE",
            caption: this.$t("gd_type"),
            allowEditing: false,
          },
          {
            dataField: "DESCRIPTION",
            caption: this.$t("description"),
            allowEditing: false,
          },
        ];
      },
    },
  };
</script>
