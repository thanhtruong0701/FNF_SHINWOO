<template>
<v-container fluid class="pa-2">
  <v-row align="center" justify="space-between" no-gutters>
    <v-col md="2" class="px-2">
      <v-select dense v-model="lstCompany" :items="itemCompany" item-text="TEXT" item-value="PK" :label="$t('company')" @change="onChangeField('lstCompany')" hide-details></v-select>
    </v-col>
    <v-col md="3" class="px-2">
      <v-select dense v-model="lstWHGroup" :items="itemWHGroup" item-text="CODEDESC" item-value="CODEKEY" :label="$t('warehouse_group')" @change="onChangeField('lstWHGroup')" hide-details></v-select>
    </v-col>
    <v-col md="3" class="px-2">
      <v-select dense v-model="lstWareHouse" :items="itemWarehouse" item-text="TEXT" item-value="PK" :label="$t('warehouse')" hide-details></v-select>
    </v-col>
    <v-col md="1" class="px-2">
      <v-select dense v-model="lstUseYN" :items="itemUseYN" item-text="CODEDESC" item-value="CODEKEY" :label="$t('use_y_n')" @change="onChangeField('lstUseYN')" hide-details></v-select>
    </v-col>
    <v-col md="2" class="d-flex align-center justify-space-between px-2">
      <date-picker :label="$t('from_date')" @returnValue="inputFromDate = $event" :inputValue="inputFromDate"></date-picker>
      <div class="mx-2"></div>
      <date-picker :label="$t('to_date')" @returnValue="inputToDate = $event" :inputValue="inputToDate"></date-picker>
    </v-col>
    <v-col md="1" sm="1" class="px-2" align="right">
      <v-btn icon tile :color="currentTheme" @click="onSearch">
        <v-icon>mdi-magnify</v-icon>
      </v-btn>
    </v-col>
  </v-row>
  <v-row align="center" justify="space-between" no-gutters>
    <v-col md="2" class="px-2">
      <v-select v-model="lstWHTree" :items="itemWHTree" item-text="TEXT" item-value="PK" :label="$t('w/h tree')" dense hide-details></v-select>
    </v-col>
    <v-col md="3" class="px-2">
      <v-select v-model="lstItem" :items="itemItemList" item-text="TEXT" item-value="PK" :label="$t('item_group')" dense hide-details></v-select>
    </v-col>
    <v-col md="3" class="px-2">
      <v-text-field label="Item" v-model="txtItem" placeholder="Item" dense hide-details></v-text-field>
    </v-col>
    <v-col md="1" class="px-2">
      <v-checkbox v-model="checkbox_bal" :value="true ? 'Y' : 'N'" label="Bal<0" dense hide-details></v-checkbox>
    </v-col>
    <v-col md="2" class="px-2">
      <v-select v-model="lstReportList" :items="itemReportList" item-text="CODEDESC" item-value="CODEKEY" :label="$t('report list')" dense hide-details></v-select>
    </v-col>
    <v-col md="1" class="px-2" align="right">
      <v-btn icon tile color="success" @click="onReport" :title="$t('btnexcel')">
        <v-icon>mdi-file-excel</v-icon>
      </v-btn>
    </v-col>
  </v-row>
  <v-row>
    <v-col cols="12">
      <grid-relationship :relationProps="relationProps" ref="gridRelation"></grid-relationship>
    </v-col>
  </v-row>
</v-container>
</template>

<script>
import GridRelationship from "@/components/part/50/60/5060020_grid";
import DatePicker from "@/components/control/DatePicker";

export default {
  layout: "default",
  middleware: "user",

  components: {
    GridRelationship,
    "date-picker": DatePicker
  },

  data: () => ({
    orgList: [],
    selectedOrg: "",

    wgList: [],
    selectedWg: "",

    searchList: [],
    selectSearchList: "1",

    searchText: "",
    relationProps: [],

    lstCompany: "",
    itemCompany: [],

    lstWHGroup: "",
    itemWHGroup: [],
    lstWareHouse: "",
    itemWarehouse: [],
    lstUseYN: "ALL",
    itemUseYN: [{ CODEKEY: "ALL", CODEDESC: "" }, { CODEKEY: "Y", CODEDESC: "Y" }, { CODEKEY: "N", CODEDESC: "N" } ],
    startMenu2: false,
    startMenu3: false,
    inputFromDate: "",
    inputToDate: "",
    radioGroup: "ALL",
    lstWHTree: "",
    itemWHTree: [],
    lstReportList: "",
    itemReportList: [],
    lstItem: "",
    itemItemList: [],
    txtPoNo: "",
    checkbox_bal: "N",
    checkbox_loc_id: "N",
    checkbox_lot_no: "N",
    checkbox_po_no: "N",
    checkbox_grade: "N",
    checkbox_in_out: "N",
    txtItem: "",
    txtLocID: "",
    txtLotNo: "",
    txtGrade: ""
  }),

  computed: {
    getUser: function () {
      return this.$store.getters["auth/user"];
    }
  },
  created() {
    this.getCompany();
    this.getWareHouseGroup();
    this.getReportList();
    this.getWareHouseTree();
    this.getItemGroup();
    this.getWareHouse();
    (this.inputFromDate = this.CurrentDate());
    (this.inputToDate = this.CurrentDate());

  },
  mounted() {

  },

  filters: {
    formatOrg(value, orgList) {
      let text = "";
      const found = orgList.find(item => item.PK === value);
      if (found) {
        text = found.TEXT.replace(/\./g, "");
      }
      return text;
    }
  },

  methods: {
    async getCompany() {
      const dso = {
        type: "list",
        selpro: "sys_sel_list_company",
        para: [this.getUser.PK] //type array[]
      };
      this.itemCompany = await this._dsoCall(dso, "select", false);
      if (this.itemCompany.length > 0) {
        this.lstCompany = this.itemCompany[0].PK;
      }
    },
    async getWareHouseGroup() {
      const dso = {
        type: "list",
        selpro: "LG_GET_TCO_COMMCODE_01",
        para: ["LGIN0210"]
      };
      this.itemWHGroup = await this._dsoCall(dso, "select", false);
      this.itemWHGroup.unshift({ CODEKEY: "", CODEDESC: "ALL" });

    },

    async getWareHouse() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_COMPANY_WH",
        para: ["", this.getUser.PK, "CHECKING_WH", this.lstWHGroup, this.lstCompany, "", this.lstUseYN]
      };
      this.itemWarehouse = await this._dsoCall(dso, "select", false);
      this.itemWarehouse.unshift({ PK: "", TEXT: "ALL" });
    },
    onChangeField(obj) {
      this.getWareHouse();
    },
    async getWareHouseTree() {
      const dso = {
        type: "list",
        selpro: "LG_GET_WH_TREE_LST",
        para: [this.getUser.USER_ID]
      };
      this.itemWHTree = await this._dsoCall(dso, "select", false);
      this.itemWHTree.unshift({ PK: "", TEXT: "ALL" });
    },
    async getReportList() {
      const dso = {
        type: "list",
        selpro: "LG_GET_REPORT_LIST_01",
        para: ["LGCM0050", "5060020"] //type array[]
      };
      this.itemReportList = await this._dsoCall(dso, "select", false);
      if (this.itemReportList.length > 0) {
        this.lstReportList = this.itemReportList[0].CODEKEY;
      }
    },
    async getItemGroup() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_IT_ITEMGROUP",
        para: [this.getUser.USER_ID] //type array[]
      };
      this.itemItemList = await this._dsoCall(dso, "select", false);
      this.itemItemList.unshift({
        PK: "",
        TEXT: "ALL"
      });
    },
    onSearch() {
      let params = [
        this.inputFromDate.split("-").join(""), this.inputToDate.split("-").join(""), this.lstWHGroup == null ? '' : this.lstWHGroup, this.lstWareHouse == null ? '' : this.lstWareHouse, this.lstUseYN, this.lstItem, this.txtItem, this.checkbox_bal, this.lstWHTree, this.lstCompany, this.getUser.PK
      ];

      this.$refs.gridRelation.getDataGrid(params);
    },

    CurrentDate() {
      let date = new Date();
      let yyyy = date.getFullYear();
      let month = ("0" + (date.getMonth() + 1)).slice(-2);
      let day = ("0" + date.getDate()).slice(-2);
      return yyyy + "-" + month + "-" + day;
    },
    async onReport() {
      let reportName = "rpt5060020_1.xlsx"
      let param1 = [this.inputFromDate.split("-").join(""), this.inputToDate.split("-").join(""), this.lstWHGroup == null ? '' : this.lstWHGroup, this.lstWareHouse == null ? '' : this.lstWareHouse, this.lstUseYN, this.lstItem, this.txtItem, this.checkbox_bal, this.lstWHTree, this.lstCompany, this.getUser.PK]
      try {
        this._ExcelSaveAs(
          await this.$axios.$get("/dso/makereport", {
            responseType: "blob",
            params: {
              template: "report/50/60/" + reportName,
              excel: JSON.stringify([{
                sheet: 1,
                insertRange: [
                  { range: "A1:J3", proc: "LG_RPT_BASIC_INFO_3", params: [this.getUser.USER_ID, this.getUser.TCO_COMPANY_PK], imageColumns: ["PIC"]  },
                  { range: "C5:H5", proc: "LG_RPT_5060020_2", params: param1, },// câu ni ở SAMBU, site nào thiếu thì cứ ngắm SAMBU bợ qua là đc
                  { range: "F9:AD9", proc: "LG_RPT_5060020_3", params: param1, }, // câu ni ở SAMBU, site nào thiếu thì cứ ngắm SAMBU bợ qua là đc
                ],
                insertRows: [{ startRow: 8, proc: "LG_RPT_5060020_1", params: param1, },], // câu ni ở SAMBU, site nào thiếu thì cứ ngắm SAMBU bợ qua là đc
              },]),
              convert: "xlsx",
            },
          }),
          "wh_stock_chk_3_transaction_" + parseInt(Math.random()*1000) + ".xlsx"
        );
      } catch (e) {
        console.log('1 ', e);
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }

    }

  }
};
</script>
