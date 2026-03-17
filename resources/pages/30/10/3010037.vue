<template>
  <v-container fluid v-resize="onResize" class="pa-2">
    <v-row class="pt-2" dense>
      <v-col>
        <v-row dense>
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
              :label="$t('item')"
              v-model="txtItem"
              @keyPressEnter="onClick('search')"
            />
          </v-col>
          <v-col md="1">
            <BaseCheckbox
              :label="$t('in_bal')"
              v-model="chkInBal"
              true-value="Y"
              false-value="N"
            />
          </v-col>
          <v-col md="1">
            <BaseCheckbox
              :label="$t('out_bal')"
              v-model="chkOutBal"
              true-value="Y"
              false-value="N"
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
            sel_procedure="LG_SEL_3010037_1_NOCACHE"
            :filter_paras="[
              this.fromDate,
              this.toDate,
              this.itemBudget,
              this.txtItem,
              this.chkInBal,
              this.chkOutBal,
            ]"
            :showaggregates="true"
            :showstatusbar="true"
            @cellDblClick="onDblClickCell"
            @cellClick="onClickCell"
          >
          </BaseGridView>
        </v-row>
      </v-col>
    </v-row>
    <popup-p-o ref="refPopupPO" :send_data="cellClicked"> </popup-p-o>
    <popup-income ref="refPopupIN" :send_data="cellClicked"> </popup-income>
    <popup-trans ref="refPopupTR" :send_data="cellClicked"> </popup-trans>
    <popup-outgo ref="refPopupOU" :send_data="cellClicked"> </popup-outgo>
  </v-container>
</template>

<script>
import popupPO from "@/pages/30/10/3010037_POPUP_PO";
import popupIncome from "@/pages/30/10/3010037_POPUP_INCOME";
import popupTrans from "@/pages/30/10/3010037_POPUP_TRANS";
import popupOutgo from "@/pages/30/10/3010037_POPUP_OUTGO";

export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {
    popupPO,
    popupIncome,
    popupTrans,
    popupOutgo,
  },

  data: () => ({
    fromDate: "",
    toDate: "",
    itemBudget: "",
    lstBudget: [],
    txtItem: "",
    chkInBal: "N",
    chkOutBal: "N",
    headerGrdView: [],
    cellClicked: {
      data: {
        DEPT_NAME: "",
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
        return this.windowHeight * 0.77;
      }
    },
  },

  methods: {
    changeBackground3(row, columnfield, value, rowdata) {
      return "cellChanged3010037_03";
    },
    changeBackground2(row, columnfield, value, rowdata) {
      return "cellChanged3010037_02";
    },

    changeBackground(row, columnfield, value, rowdata) {
      return "cellChanged3010037_01";
    },

    onClickCell(cell) {
      this.cellClicked = cell;
    },

    onDblClickCell(cell) {
      if (cell.column.datafield === "PO_QTY") {
        this.$refs.refPopupPO.send_data = cell;
        this.$refs.refPopupPO.dialogIsShow = true;
      }
      if (cell.column.datafield === "IN_QTY") {
        this.$refs.refPopupIN.send_data = cell;
        this.$refs.refPopupIN.dialogIsShow = true;
      }
      if (cell.column.datafield === "TR_QTY") {
        this.$refs.refPopupTR.send_data = cell;
        this.$refs.refPopupTR.dialogIsShow = true;
      }
      if (cell.column.datafield === "OUT_QTY") {
        this.$refs.refPopupOU.send_data = cell;
        this.$refs.refPopupOU.dialogIsShow = true;
      }
    },

    async onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdView.loadData();
          break;
        case "show_detail":
          if (this.cellClicked) {
            if (this.cellClicked.column.datafield === "PO_QTY") {
              this.$refs.refPopupPO.send_data = this.cellClicked;
              this.$refs.refPopupPO.dialogIsShow = true;
            }
            if (this.cellClicked.column.datafield === "IN_QTY") {
              this.$refs.refPopupIN.send_data = this.cellClicked;
              this.$refs.refPopupIN.dialogIsShow = true;
            }
            if (this.cellClicked.column.datafield === "TR_QTY") {
              this.$refs.refPopupTR.send_data = this.cellClicked;
              this.$refs.refPopupTR.dialogIsShow = true;
            }
            if (this.cellClicked.column.datafield === "OUT_QTY") {
              this.$refs.refPopupOU.send_data = this.cellClicked;
              this.$refs.refPopupOU.dialogIsShow = true;
            }
          }
          break;
        case "excel":
          const report = "rpt_3010037_01";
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
                      insertRows: [
                        {
                          startRow: 5,
                          proc: "LG_RPT_3010037_1",
                          params: [
                            this.fromDate,
                            this.toDate,
                            this.itemBudget,
                            this.txtItem,
                            this.chkInBal,
                            this.chkOutBal,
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
        selpro: "LG_SEL_3010037_DEPT",
        para: ['nopara']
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
          dataField: "TLG_PO_DEPT_PK",
          caption: this.$t("tlg_po_dept_pk"),
          width: 120,
          allowEditing: false,
          visible: false,
        },
        {
          dataField: "DEPT_NAME",
          caption: this.$t("dept_name"),
          width: 240,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "REQ_DATE",
          caption: this.$t("req_date"),
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "PR_NO",
          caption: this.$t("pr_no"),
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "SEQ",
          caption: this.$t("seq"),
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "TLG_IT_ITEM_PK",
          caption: this.$t("tlg_it_item_pk"),
          width: 120,
          allowEditing: false,
          visible: false,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          width: 120,
          allowEditing: false,
          visible: true,
          cellclassname: this.changeBackground3,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          width: 120,
          allowEditing: false,
          visible: true,
          cellclassname: this.changeBackground,
        },
        {
          dataField: "REQ_UOM",
          caption: this.$t("req_uom"),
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
          dataField: "PO_QTY",
          caption: this.$t("po_qty"),
          cellclassname: this.changeBackground,
          summaryType: "sum",
          format: "###,###,###.##",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "IN_QTY",
          caption: this.$t("in_qty"),
          cellclassname: this.changeBackground,
          summaryType: "sum",
          format: "###,###,###.##",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "IN_BAL",
          caption: this.$t("in_bal"),
          cellclassname: this.changeBackground,
          summaryType: "sum",
          format: "###,###,###.##",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "TR_QTY",
          caption: this.$t("tr_qty"),
          cellclassname: this.changeBackground2,
          summaryType: "sum",
          format: "###,###,###.##",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "OUT_QTY",
          caption: this.$t("out_qty"),
          cellclassname: this.changeBackground2,
          summaryType: "sum",
          format: "###,###,###.##",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "OUT_BAL",
          caption: this.$t("out_bal"),
          cellclassname: this.changeBackground2,
          summaryType: "sum",
          format: "###,###,###.##",
          width: 120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "TLG_PO_PR_D_PK",
          caption: this.$t("tlg_po_pr_d_pk"),
          width: 120,
          allowEditing: false,
          visible: false,
        },
      ];
    },
  },
};
</script>

<style>
.cellChanged3010037_01 {
  background-color: #ffffcc !important;
}
.cellChanged3010037_02 {
  background-color: #ccffff !important;
}
.cellChanged3010037_03 {
  background-color: #ffffcc !important;
  font-weight: bold;
}
</style>
