<template>
  <v-dialog id="bank-dialog" max-width="1200" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("get_one_item") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pa-2" v-resize="onResize">
        <v-row dense>
          <v-col>
            <BaseTabs ref="tabs" @tabchanged="tabChanged">
              <BaseTab :name="$t('expense')">
                <v-row dense>
                  <v-col md="2">
                    <BaseDatePicker
                      :label="$t('invoice_date_fr')"
                      v-model="txtInvDateFr"
                      today
                    />
                  </v-col>
                  &nbsp;~&nbsp;
                  <v-col md="2">
                    <BaseDatePicker
                      :label="$t('invoice_date_to')"
                      v-model="txtInvDateTo"
                      today
                  /></v-col>
                  <v-col md="1"> </v-col>
                  <v-col md="2">
                    <BaseInput
                      :label="$t('invoice_no')"
                      v-model="txtInvNo"
                      @keyPressEnter="onClick('search')"
                    />
                  </v-col>

                  <v-col md="1">
                    <div class="d-flex justify-center">
                      <BaseButton
                        icon_type="search"
                        :btn_text="$t('search')"
                        :disabled="isProcessing"
                        @onclick="onClick('search')"
                      />
                    </div>
                  </v-col>
                </v-row>
                <v-row dense>
                  <v-col md="2">
                    <BaseDatePicker
                      :label="$t('acc_date_fr')"
                      v-model="txtAccDateFr"
                      today
                    />
                  </v-col>
                  &nbsp;~&nbsp;
                  <v-col md="2">
                    <BaseDatePicker
                      :label="$t('acc_date_to')"
                      v-model="txtAccDateTo"
                      today
                  /></v-col>
                  <v-col md="1"> </v-col>
                  <v-col md="2">
                    <BaseInput
                      :label="$t('trx_num')"
                      v-model="txtTrxNum"
                      @keyPressEnter="onClick('search')"
                    />
                  </v-col>
                </v-row>
                <v-row dense>
                  <BaseGridView
                    column-resizing-mode="widget"
                    ref="grdViewTab1"
                    :setting="true"
                    :height="limitHeightGrdViewTab1"
                    :header="headerGrdViewTab1"
                    selectionmode="singlerow"
                    sel_procedure="LG_SEL_9525010_POPUP_6_TRANS_NOCACHE"
                    :filter_paras="[
                      this.txtInvDateFr,
                      this.txtInvDateTo,
                      this.txtInvNo,
                      this.txtAccDateFr,
                      this.txtAccDateTo,
                      this.txtTrxNum,
                    ]"
                    @cellDblClick="onDblClickCell"
                    @cellClick="onClickCell"
                  >
                  </BaseGridView>
                </v-row>
              </BaseTab>
              <BaseTab :name="$t('gfa_asset')">
                <v-row dense>
                  <v-col md="2">
                    <BaseDatePicker
                      :label="$t('month')"
                      v-model="txtMonth"
                      month
                    />
                  </v-col>
                  <v-col md="1"> </v-col>
                  <v-col md="2">
                    <BaseInput
                      :label="$t('asset_num')"
                      v-model="txtAssetNum"
                      @keyPressEnter="onClick('searchAsset')"
                    />
                  </v-col>
                  <v-col md="2">
                    <BaseInput :label="$t('asset_name')" v-model="txtAssetName"
                  /></v-col>
                  <v-col md="1"> </v-col>
                  <v-col md="2">
                    <BaseInput
                      :label="$t('trx_num')"
                      v-model="txtTrxNumAsset"
                      @keyPressEnter="onClick('searchAsset')"
                    />
                  </v-col>
                  <v-col md="2">
                    <div class="d-flex justify-center">
                      <BaseButton
                        icon_type="search"
                        :btn_text="$t('search')"
                        :disabled="isProcessing"
                        @onclick="onClick('searchAsset')"
                      />
                    </div>
                  </v-col>
                </v-row>
                <v-row dense>
                  <BaseGridView
                    column-resizing-mode="widget"
                    ref="grdViewTab2"
                    :setting="true"
                    :height="limitHeightGrdViewTab2"
                    :header="headerGrdViewTab2"
                    selectionmode="singlerow"
                    sel_procedure="LG_SEL_9525010_POPUP_6_ASSET_NOCACHE"
                    :filter_paras="[
                      this.txtMonth,
                      this.txtAssetNum,
                      this.txtAssetName,
                      this.txtTrxNumAsset,
                    ]"
                    @cellDblClick="onDblClickCellTab2"
                    @cellClick="onClickCellTab2"
                  >
                  </BaseGridView>
                </v-row>
              </BaseTab>
            </BaseTabs>
          </v-col>
        </v-row>
      </v-container>
    </v-card>
  </v-dialog>
</template>

<script>
// form tham khảo 4025000, 5070010, 8040070, 8050050
export default {
  layout: "default",
  middleware: "user",
  props: {
    callBackData: {
      type: Array,
      default() {
        return [];
      },
    },
  },

  components: {},

  data: () => ({
    dialogIsShow: false,
    headerGrdView: [],
    txtInvDateFr: "",
    txtInvDateTo: "",
    txtInvNo: "",
    txtAccDateFr: "",
    txtAccDateTo: "",
    txtTrxNum: "",
    headerGrdViewTab1: [],
    headerGrdViewTab2: [],
    itemCell: {},
    itemCellTab2: {},
    txtMonth: "",
    txtAssetNum: "",
    txtAssetName: "",
    txtTrxNumAsset: "",
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {
    dialogIsShow(val) {
      if (val) {
        // bi loi delay nen phai setimeout, code chay nhanh nen chua kip load ref cua popup.
        setTimeout(() => {
          // this.$refs.grdView.loadData();
        }, 10);
      }
    },
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrdViewTab1() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.7;
      }
    },
    limitHeightGrdViewTab2() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.7;
      }
    },
  },

  methods: {
    tabChanged(val) {},
    onClickCell(cell) {
      this.itemCell = cell.data;
    },
    onClickCellTab2(cell) {
      this.itemCellTab2 = cell.data;
    },
    onDblClickCell(row) {
      const obj = {
        TranNum: row.data.VOUCHER_NO,
        // Month: row.data.PK,
      };
      const _data = [obj];
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
    },
    onDblClickCellTab2(row) {
      const obj = {
        TranNum: row.data.TRANS_NUM,
        // Month: row.data.PK,
      };
      const _data = [obj];
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
    },
    onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdViewTab1.loadData();
          break;
        case "searchAsset":
          this.$refs.grdViewTab2.loadData();
          break;
        case "select":
          let _data = [this.itemCell];
          this.$emit("callBackData", _data);
          this.dialogIsShow = false;
          break;
        case "delete":
          let _data2 = [
            {
              PK: "",
              ITEM_CODE: "",
              ITEM_NAME: "",
              TLG_IT_ITEMGRP_PK: "",
              IT_GRP: "",
              UOM: "",
              UNIT_PRICE: "",
              DESCRIPTION: "",
            },
          ];
          this.$emit("callBackData", _data2);
          this.dialogIsShow = false;
          break;
      }
    },
    async getDataList() {
      const resGrp = await this._getDataList(
        "LG_SEL_9525010_ALL_SELBOX_NOCACHE",
        ["2"]
      );
      if (resGrp.length > 0) {
        this.lstGrp = resGrp;
      }
    },
    initHeader() {
      this.headerGrdViewTab1 = [
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "VOUCHER_NO",
          caption: this.$t("voucher_no"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "C0_1",
          caption: this.$t("num_mapping"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "VOUCHER_DT",
          caption: this.$t("date"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "CCY",
          caption: this.$t("ccy"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "TR_AMT",
          caption: this.$t("tran_amt"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "TR_BOOKAMT",
          caption: this.$t("book_amt"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "INVOICE_NO",
          caption: this.$t("invoice_no"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "INVOICE_DATE",
          caption: this.$t("invoice_date"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "PARTNER",
          caption: this.$t("partner"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "PROJECT",
          caption: this.$t("project"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "ACCOUNT_CODE",
          caption: this.$t("account_code"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "REMARK",
          caption: this.$t("remark"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "REMARK2",
          caption: this.$t("remark2"),
          width: 120,
          hidden: false,
        },
      ];
      //==
      //==
      //==
      this.headerGrdViewTab2 = [
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "MON",
          caption: this.$t("mon"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "ASSET_NUMBER",
          caption: this.$t("asset_number"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "TRANS_NUM",
          caption: this.$t("trx_num"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "NUM_MAPPING",
          caption: this.$t("mapping"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "UNITS",
          caption: this.$t("units"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "ASSET_TYPE",
          caption: this.$t("asset_type"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "MAJOR_CATEGORY",
          caption: this.$t("major_category"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "MINOR_CATEGORY",
          caption: this.$t("minor_category"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "ASSET_NAME",
          caption: this.$t("asset_name"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "DATE_PLACE_IN_SERVICE",
          caption: this.$t("date_place_in_service"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "LIFE_IN_MONTH",
          caption: this.$t("life_in_month"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "LOCATION",
          caption: this.$t("location"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "COST_LAST_YEAR",
          caption: this.$t("cost_last_year"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "CIP_COST_LAST_YEAR",
          caption: this.$t("cip_cost_last_year"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "COST_CURRENT_YEAR",
          caption: this.$t("cost_current_year"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "ADD_TO_ASSET_CURRENT_YEAR",
          caption: this.$t("add_to_asset_current_year"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "RETIREMENT_CURRENT_YEAR",
          caption: this.$t("retirement_current_year"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "COST",
          caption: this.$t("cost"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "DEPRN_AMOUNT",
          caption: this.$t("deprn_amount"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "DEPRN_ACCUM_LAST_YEAR",
          caption: this.$t("deprn_accum_last_year"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "DEPRN_INCREASE_CURRENT_YEAR",
          caption: this.$t("deprn_increase_current_year"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "DEPRN_DECREASE_CURRENT_YEAR",
          caption: this.$t("deprn_decrease_current_year"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "DEPRN_ACCUM",
          caption: this.$t("deprn_accum"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "NET_BOOK_VALUE",
          caption: this.$t("net_book_value"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "SYSTEM_DEPRN_AMOUNT",
          caption: this.$t("system_deprn_amount"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "COMPLETED_YEAR",
          caption: this.$t("completed_year"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "ASSET_CATEGORY",
          caption: this.$t("asset_category"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "ASSET_KEY",
          caption: this.$t("asset_key"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "ASSET_TYPE1",
          caption: this.$t("asset_type1"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "PROJECT_CODE",
          caption: this.$t("project_code"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "PROJECT_NAME",
          caption: this.$t("project_name"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "TRANS_NUM_1",
          caption: this.$t("trans_num_1"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "EX_RATE",
          caption: this.$t("ex_rate"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "STATUS",
          caption: this.$t("status"),
          width: 120,
          hidden: true,
        },
      ];
    },
  },
};
</script>

<style>
</style>
