<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="2">
      <BaseInput :label="$t('team_code')" v-model="txtTeamCode" @keyPressEnter="onClick('search')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('team_name')" v-model="txtTeamName" @keyPressEnter="onClick('search')" />
    </v-col>
    <v-col md="4">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('search')" btn_type="icon" />
        <BaseButton icon_type="add" :btn_text="$t('add')" @onclick="onClick('add')" btn_type="icon" />
        <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('delete')" btn_type="icon" />
        <BaseButton icon_type="undelete" :btn_text="$t('undelete')" @onclick="onClick('undelete')" btn_type="icon" />
        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('save')" btn_type="icon" />
        <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="reportExcel" btn_type="icon" />
      </div>
    </v-col>
    <v-col md="4"></v-col>
  </v-row>
  <v-row dense>
    <BaseGridView ref="grdD" :setting="true" :multiselect="true" :height="limitHeightGrdD" :header="headerGrdD" :autoresize="false" sel_procedure="LG_SEL_9510030_1_NOCACHE" upd_procedure="LG_UPD_9510030_1" :filter_paras="[this.txtTeamCode, this.txtTeamName]" :update_paras="paraUpdGrdD" @cellDblClick="onDblClickCell">
    </BaseGridView>
  </v-row>

  <!-- dialog -->
  <dialogDepartment ref="dialogDepartment" :txtDeptPK="txtDeptPK" :txtDeptName="txtDeptName">
  </dialogDepartment>
</v-container>
</template>

<script>
import dialogDepartment from "@/pages/95/10/9510030_POPUP_1";

export default {
  // form tham khảo 4025000, 5070010, 8040070, 8050050
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {
    dialogDepartment
  },

  data: () => ({
    txtTeamCode: "",
    txtTeamName: "",
    headerGrdD: [],
    lstCompany: [],
    lstOrg: [],
    paraUpdGrdD: [
      "SEQ",
      "PK",
      "DEPT_ID",
      "DEPT_NAME",
      "TCO_COMPANY_PK",
      "TCO_ORG_PK",
      "FROM_DATE",
      "TO_DATE",
      "EXPENSE_PK",
      "EXPENSE_ACC",
      "REVENUE_PK",
      "REVENUE_ACC",
      "DEPR_PK",
      "DEPR_ACC",
      "PL_PK",
      "PL_NM",
      "COST_PK",
      "CENTER_NAME",
      "PK_1",
      "DEPT_ID_1",
      "TLG_IN_WAREHOUSE_PK",
      "PMS_YN",
      "DESCRIPTION",
      "ACTIVE_YN",
    ],
    txtDeptPK: 0,
    txtDeptName: "",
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
    limitHeightGrdD() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.4;
      } else {
        return this.windowHeight * 0.83;
      }
    },
  },

  methods: {
    async reportExcel() {
      let startRow = 3;
      let exceljs = require("@/plugins/exceljs.js");
      if (!!exceljs) {
        exceljs = exceljs.default;
      }
      await exceljs.createWorkbook(this, "report/95/10/rpt_9510030_01.xlsx");
      let _worksheet = exceljs.worksheet();
      const dso = {
        type: "list",
        selpro: "LG_RPT_9510030_1",
      };
      let _datas = await this._dsoCall(dso, "select", false);
      if (_datas.length > 0) {
        for (let i = 0; i < _datas.length * 2; i++) {
          if (i > 0) {
            exceljs.copyRow(startRow + i, startRow, "c");
          }
        }
        for (let i = 0; i < _datas.length; i++) {
          let row4 = _worksheet.getRow(startRow);
          _worksheet.mergeCells(startRow, 1, startRow + 1, 1);
          _worksheet.mergeCells(startRow, 3, startRow + 1, 3);
          _worksheet.mergeCells(startRow, 2, startRow + 1, 2);
          row4.getCell(1).value = _datas[i].SEQ2;
          row4.getCell(2).value = _datas[i].DEPT_ID;
          row4.getCell(3).value = _datas[i].DEPT_NAME;
          row4.getCell(4).value = `*#${_datas[i].DEPT_ID}*`;
          startRow++;
          let row5 = _worksheet.getRow(startRow);
          row5.getCell(4).value = `${_datas[i].DEPT_ID}`;
          for (let index = 1; index <= 4; index++) {
            row4.getCell(index).alignment = {
              horizontal: "center",
              vertical: "middle",
            };
            row5.getCell(4).alignment = {
              horizontal: "center",
              vertical: "middle",
            };
            row5.height = 20;
            row5.getCell(4).font = {
              size: 12,
              bold: false
            };
          }
          startRow++;
        }
        await exceljs.dowloadWorkbook(
          this,
          "rpt_9510030_01_" + this.user.USER_ID + ".xlsx"
        );
      }
    },
    onDblClickCell(cell) {
      if (
        cell.column.datafield == "DEPT_NAME" ||
        cell.column.datafield == "DEPT_ID"
      ) {
        if (cell.data.DEPT_NAME != null || cell.data.DEPT_ID != null) {
          this.txtDeptPK = cell.data.PK;
          this.txtDeptName = cell.data.DEPT_NAME;
          this.$refs.dialogDepartment.dialogIsShow = true;
        }
      }
    },
    onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdD.loadData();
          break;
        case "add":
          this.$refs.grdD.addRowStruct({
            SEQ: "",
            PK: "",
            DEPT_ID: "",
            DEPT_NAME: "",
            TCO_COMPANY_PK: 22134, // OT MOTOR VINA CO., LTD
            TCO_ORG_PK: this.lstOrg[0].PK,
            FROM_DATE: "",
            TO_DATE: "",
            EXPENSE_PK: "",
            EXPENSE_ACC: "",
            REVENUE_PK: "",
            REVENUE_ACC: "",
            DEPR_PK: "",
            DEPR_ACC: "",
            PL_PK: "",
            PL_NM: "",
            COST_PK: "",
            CENTER_NAME: "",
            PK_1: "",
            DEPT_ID_1: "",
            TLG_IN_WAREHOUSE_PK: "",
            PMS_YN: "",
            DESCRIPTION: "",
          });
          break;
        case "delete":
          this.$refs.grdD.deleteRows();
          break;
        case "undelete":
          this.$refs.grdD.unDeleteRows();
          break;
        case "save":
          this.$refs.grdD.saveData();
          break;
        case "excel":
          this.reportExcel();
          break;
      }
    },
    async getDataList() {
      const resCom = await this._getDataList(
        "LG_SEL_9510030_ALL_SELBOX_NOCACHE",
        ["1"]
      );
      if (resCom.length > 0) {
        this.lstCompany = resCom;
      }
      const resOrg = await this._getDataList(
        "LG_SEL_9510030_ALL_SELBOX_NOCACHE",
        ["2"]
      );
      if (resOrg.length > 0) {
        this.lstOrg = resOrg;
      }
    },
    initHeader() {
      this.headerGrdD = [{
          dataField: "SEQ",
          caption: this.$t("seq"),
          width: 120,
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "DEPT_ID",
          caption: this.$t("maintenance_team_code"),
          width: 120,
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "DEPT_NAME",
          caption: this.$t("maintenance_team_name"),
          width: 280,
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "TCO_COMPANY_PK",
          caption: this.$t("company"),
          width: 120,
          allowEditing: true,
          hidden: true,
          lookup: {
            dataSource: this.lstCompany,
            displayExpr: "PARTNER_NAME",
            valueExpr: "PK",
          },
        },
        {
          dataField: "TCO_ORG_PK",
          caption: this.$t("org"),
          width: 280,
          allowEditing: true,
          hidden: false,
          lookup: {
            dataSource: this.lstOrg,
            displayExpr: "NAME",
            valueExpr: "PK",
          },
        },
        {
          dataField: "ACTIVE_YN",
          caption: this.$t("active"),
          width: 120,
          allowEditing: true,
          hidden: false,
          dataType: "checkbox",
        },
        {
          dataField: "FROM_DATE",
          caption: this.$t("from_date"),
          width: 120,
          allowEditing: true,
          hidden: false,
          dataType: "date",
        },
        {
          dataField: "TO_DATE",
          caption: this.$t("to_date"),
          width: 120,
          allowEditing: true,
          hidden: false,
          dataType: "date",
        },
        {
          dataField: "EXPENSE_PK",
          caption: this.$t("expense_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "EXPENSE_ACC",
          caption: this.$t("expense_acc"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "REVENUE_PK",
          caption: this.$t("revenue_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "REVENUE_ACC",
          caption: this.$t("revenue_acc"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "DEPR_PK",
          caption: this.$t("depr_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "DEPR_ACC",
          caption: this.$t("depr_acc"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "PL_PK",
          caption: this.$t("pl_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "PL_NM",
          caption: this.$t("pl_nm"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "COST_PK",
          caption: this.$t("cost_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "CENTER_NAME",
          caption: this.$t("center_name"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "PK_1",
          caption: this.$t("pk_1"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "DEPT_ID_1",
          caption: this.$t("dept_id_1"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "TLG_IN_WAREHOUSE_PK",
          caption: this.$t("tlg_in_warehouse_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "PMS_YN",
          caption: this.$t("pms_yn"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("description"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
      ];
      //  {
      //     dataField: "SEQ",
      //     caption: this.$t("seq"),
      //     dataType: "date",
      //     width: 120,
      //     allowEditing: false,
      //     hidden: true,
      //     lookup: {
      //       dataSource: this.lstCompany,
      //       displayExpr: "NAME",
      //       valueExpr: "CODE",
      //     },
      //     formatFloat: 2,
      //     dataType: "number",
      //   },
    },
  },
};
</script>

<style>
</style>
