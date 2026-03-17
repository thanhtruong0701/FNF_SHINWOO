<template>
  <v-container fluid v-resize="onResize" class="pa-2">
    <v-row dense>
      <v-col md="1">
        <BaseSelect
          :label="$t('status')"
          v-model="itemStatus"
          :lstData="lstStatus"
          item-text="NAME"
          item-value="VAL"
          :text_all="$t('all')"
        />
      </v-col>
      <v-col md="1">
        <BaseDatePicker v-model="fromDate" :label="$t('from_dt')" start />
      </v-col>
      &nbsp;~&nbsp;
      <v-col md="1">
        <BaseDatePicker v-model="toDate" :label="$t('to_dt')" end />
      </v-col>
      <v-col md="2">
        <BaseSelect
          :label="$t('budget')"
          v-model="itemBudget"
          :lstData="lstBudget"
          item-text="BUDGET_NM"
          item-value="PK"
          :text_all="$t('all')"
        />
      </v-col>
      <v-col md="2">
        <BaseInput
          :label="$t('no')"
          v-model="txtNo"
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
      <v-col md="1">
        <div class="d-flex justify-center">
          <BaseButton
            icon_type="get"
            :btn_text="$t('show_detail')"
            :disabled="isProcessing"
            @onclick="onClick('show_detail')"
          />
        </div>
      </v-col>
      <v-col md="1">
        <div class="d-flex justify-center">
          <BaseButton
            icon_type="excel"
            :btn_text="$t('excel')"
            :disabled="isProcessing"
            @onclick="onClick('excel')"
          />
        </div>
      </v-col>
    </v-row>
    <v-row dense>
      <BaseGridView
        column-resizing-mode="widget"
        ref="grdView"
        :headertype="1"
        :multiselect="true"
        :height="limitHeightGrd"
        :header="headerGrdView"
        sel_procedure="LG_SEL_3010038_1_NOCACHE"
        :filter_paras="[
          this.itemStatus,
          this.fromDate,
          this.toDate,
          this.itemBudget,
          this.txtNo,
        ]"
        :showaggregates="true"
        :showstatusbar="true"
        @cellDblClick="onDblClickCell"
        @cellClick="onClickCell"
      >
      </BaseGridView>
    </v-row>
    <popup-p-o ref="refPopupPO" :send_data="cellClicked"> </popup-p-o>
    <popup-p-i ref="refPopupPI" :send_data="cellClicked"> </popup-p-i>
  </v-container>
</template>

<script>
import popupPO from "@/pages/30/10/3010038_POPUP_PO";
import popupPI from "@/pages/30/10/3010038_POPUP_PI";

export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: { popupPO, popupPI },

  data: () => ({
    itemStatus: "",
    lstStatus: [
      {
        NAME: "SAVED",
        VAL: 1,
      },
      {
        NAME: "SUBMITTED",
        VAL: 2,
      },
      {
        NAME: "APPROVED",
        VAL: 3,
      },
      {
        NAME: "CANCEL",
        VAL: 4,
      },
    ],
    fromDate: "",
    toDate: "",
    itemBudget: "",
    lstBudget: [],
    txtNo: "",
    headerGrdView: [],
    cellClicked: {
      data: {
        BUDGET: "",
        PR_NO: "",
        REQ_DATE: "",
      },
    },
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {},

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrd() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.4;
      } else {
        return this.windowHeight * 0.83;
      }
    },
  },

  methods: {
    onClickCell(cell) {
      this.cellClicked = cell;
    },

    onDblClickCell(cell) {
      if (cell.column.datafield === "PO_QTY") {
        this.$refs.refPopupPO.send_data = cell;
        this.$refs.refPopupPO.dialogIsShow = true;
      }
      if (cell.column.datafield === "IN_QTY") {
        this.$refs.refPopupPI.send_data = cell;
        this.$refs.refPopupPI.dialogIsShow = true;
      }
    },

    async onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdView.loadData();
          break;
        case "show_detail":
          if (this.cellClicked.column.datafield === "PO_QTY") {
            this.$refs.refPopupPO.send_data = this.cellClicked;
            this.$refs.refPopupPO.dialogIsShow = true;
          }
          if (this.cellClicked.column.datafield === "IN_QTY") {
            this.$refs.refPopupPI.send_data = this.cellClicked;
            this.$refs.refPopupPI.dialogIsShow = true;
          }
          break;
        case "excel":
          const report = "rpt_3010038_01";
          const report_type = "xlsx";
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/30/10/" + report + ".xlsx",
                  excel: JSON.stringify([
                    {
                      sheet: 1,
                      insertRange: [
                        {
                          range: "B1:R3",
                          proc: "LG_RPT_3010038_1",
                          params: [this.fromDate, this.toDate],
                        },
                      ],
                      insertRows: [
                        {
                          startRow: 12,
                          proc: "LG_RPT_3010038_3",
                          params: [
                            this.fromDate,
                            this.toDate,
                            this.itemBudget,
                            this.txtNo,
                          ],
                        },
                        {
                          startRow: 11,
                          proc: "LG_RPT_3010038_2",
                          params: [
                            this.fromDate,
                            this.toDate,
                            this.itemBudget,
                            this.txtNo,
                          ],
                        },
                      ],
                    },
                  ]),
                  convert: report_type,
                },
              }),
              report + "." + report_type
            );
          } catch (e) {
            this.showNotification(
              "danger",
              this.$t("fail_to_export_report"),
              "",
              4000
            );
          }
          break;
      }
    },
    async getDataList() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_3010038_DEPT",
        para: ["nopara"],
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.lstBudget = result;
      } else {
        this.lstBudget = [];
      }
    },
    initHeader() {
      this.headerGrdView = [
        {
          dataField: "PK",
          caption: this.$t("pk"),
          // dataType: "date",
          width: 120,
          allowEditing: false,
          visible: false,
        },
        {
          dataField: "BUDGET",
          caption: this.$t("budget"),
          // dataType: "date",
          width: 240,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "REQ_DATE",
          caption: this.$t("req_date"),
          dataType: "date",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "PR_NO",
          caption: this.$t("pr_no"),
          // dataType: "date",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "STATUS",
          caption: this.$t("status"),
          // dataType: "date",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "SEQ",
          caption: this.$t("seq"),
          // dataType: "date",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          // dataType: "date",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          // dataType: "date",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "REQ_QTY",
          caption: this.$t("req_qty"),
          summaryType: "sum",
          format: "###,###,###.##",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "REQ_UOM",
          caption: this.$t("req_uom"),
          // dataType: "date",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "UNIT_PRICE",
          caption: this.$t("unit_price"),
          // summaryType: "sum",
          format: "###,###,###.##",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "ITEM_AMOUNT",
          caption: this.$t("item_amount"),
          summaryType: "sum",
          format: "###,###,###.#",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "TAX_RATE",
          caption: this.$t("tax_rate"),
          format: "###,###,###.#",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "TAX_AMOUNT",
          caption: this.$t("tax_amount"),
          summaryType: "sum",
          format: "###,###,###.#",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "TOTAL_AMOUNT",
          caption: this.$t("total_amount"),
          summaryType: "sum",
          format: "###,###,###.#",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "PO_QTY",
          caption: this.$t("po_qty"),
          summaryType: "sum",
          format: "###,###,###.##",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "UNIT_PRICE_1",
          caption: this.$t("unit_price_1"),
          summaryType: "sum",
          format: "###,###,###.##",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "PO_AMT",
          caption: this.$t("po_amt"),
          summaryType: "sum",
          format: "###,###,###.#",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "IN_QTY",
          caption: this.$t("in_qty"),
          summaryType: "sum",
          format: "###,###,###.##",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("remark"),
          // dataType: "date",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "CRT_BY",
          caption: this.$t("crt_by"),
          // dataType: "date",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "APPROVE_BY",
          caption: this.$t("approve_by"),
          // dataType: "date",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "CANCEL_BY",
          caption: this.$t("cancel_by"),
          // dataType: "date",
          width: 120,
          allowEditing: false,
          visible: true,
        },
      ];
    },
  },
};
</script>

<style>
</style>
