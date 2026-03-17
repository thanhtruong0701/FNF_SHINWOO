<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-row align="center" justify="space-between" class="pt-2">
    <v-col md="2" class="pt-0">
      <BaseSelect :label="$t('company')" v-model="lstCompany" :lstData="itemCompany" item-text="TEXT" item-value="PK" @change="onChangeWHType($event)" />
    </v-col>
    <v-col md="2" class="pt-0">
      <BaseSelect :label="$t('warehouse_group')" v-model="lstWHGroup" :lstData="itemWHGroup" item-text="CODE_NM" item-value="CODE" @change="onChangeWHType($event)" :text_all="$t('all')" />
    </v-col>
    <v-col md="2" class="pt-0">
      <BaseSelect :label="$t('warehouse')" v-model="lstWareHouse" :lstData="itemWarehouse" item-text="WH_NAME" item-value="PK" :text_all="$t('all')" />
    </v-col>
    <v-col md="1" class="pt-0">
      <BaseSelect :label="$t('use_yn')" v-model="lstUseYN" :lstData="itemUseYN" item-text="CODE_NM" item-value="CODE" />
    </v-col>
    <v-col md="2" class="pt-0">
      <BaseDatePicker :label="$t('from_date')" v-model="inputFromDate" default />
    </v-col>
    <v-col md="2" class="pt-0">
      <BaseDatePicker :label="$t('to_date')" v-model="inputToDate" default />
    </v-col>
    <v-col md="1" class="pt-0" style="text-align: right">
      <v-row justify="end" class="mr-1">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch" />
      </v-row>
    </v-col>

  </v-row>
  <!-- <v-row align="center" justify="space-between" no-gutters> -->
  <v-row align="center" justify="space-between" class="pt-0">
    <v-col md="2" class="pt-0">
      <BaseSelect :label="$t('wh_tree')" v-model="lstWHTree" :lstData="itemWHTree" item-text="NAME_TYPE" item-value="PK" />
    </v-col>
    <v-col md="4" class="pt-0">
      <BaseSelect :label="$t('item_group')" v-model="lstItem" :lstData="itemItemList" item-text="GRP_NM" item-value="PK" :text_all="$t('all')" />
    </v-col>
    <v-col md="3" class="pt-0">
      <BaseInput :label="$t('item')" v-model="txtItem" />
    </v-col>

    <v-col md="2" class="pt-0">
      <BaseSelect :label="$t('report_list')" v-model="lstReportList" :lstData="itemReportList" item-text="NAME" item-value="CODE" />
    </v-col>
    <v-col md="1" class="pt-0" style="text-align: right">
      <v-row justify="end" class="mr-1">
        <BaseButton icon_type="excel" :btn_text="$t('btnexcel')" :disabled="isProcessing" @onclick="onReport" />
      </v-row>
    </v-col>
  </v-row>
  <v-row align="center" justify="space-between" class="pt-0">
    <v-col md="2" class="pt-0">
      <BaseInput :label="$t('po_no')" v-model="txtPoNo" />
    </v-col>
    <v-col md="2" class="pt-0">
      <BaseInput :label="$t('lot_no')" v-model="txtLotNo" />
    </v-col>

    <v-col md="5" class="pt-0">

    </v-col>
    <v-col md="1" class="pt-0">
      <BaseCheckbox :label="$t('po_no_yn')" true-value="Y" false-value="N" v-model="checkbox_po_no" />
    </v-col>
    <v-col md="1" class="pt-0">
      <BaseCheckbox :label="$t('lot_no_yn')" true-value="Y" false-value="N" v-model="checkbox_lot_no" />
    </v-col>

    <v-col md="1" class="pt-0">
      <BaseCheckbox :label="$t('bal_0')" true-value="Y" false-value="N" v-model="checkbox_bal" />
    </v-col>
  </v-row>
  <v-row no-gutters class="my-1" justify="space-between">
    <v-col cols="12">
      <v-card outlined tile v-resize="onResize">
        <DxDataGrid column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataList" :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true" :show-column-lines="true" @row-updating="onCellChanging" @row-updated="onCellChanged" :remote-operations="{ groupPaging: false }" :repaint-changes-only="true" :column-auto-width="true" :loadPanel="{ enabled: true,  text: $t('is_loading')  }" :no-data-text="$t('no_data', 'common')" ref="userDataGrid" @cellDblClick="onCellDblClickGrd">
          <DxGroupPanel :visible="true" />
          <DxColumn data-field="GRP_NM" :allow-editing="false" :caption="$t('item_group')"></DxColumn>
          <DxColumn data-field="WH_NAME" :allow-editing="false" :caption="$t('ware_house')"></DxColumn>
          <DxColumn data-field="ITEM_CODE" :allow-editing="false" :caption="$t('item_code')"></DxColumn>
          <DxColumn data-field="ITEM_NAME" :allow-editing="false" :caption="$t('item_name')"></DxColumn>
          <DxColumn data-field="PO_NO" :allow-editing="false" :caption="$t('po_no')"></DxColumn>
          <DxColumn data-field="LOT_NO" :allow-editing="false" :caption="$t('lot_no')"></DxColumn>
          <DxColumn data-field="EXPIRE_DATE_1" :allow-editing="false" :caption="$t('expire_date_1')" data-type="date"></DxColumn>
          <DxColumn data-field="UOM" :allow-editing="false" :caption="$t('uom')"></DxColumn>
          <DxColumn data-field="FUTURE_STOCK" :allow-editing="false" :caption="$t('next_booking')" :format="gdpFormatNumber" data-type="number"></DxColumn>
          <DxColumn data-field="BEGIN_QTY" :allow-editing="false" :caption="$t('begin_qty')" :format="gdpFormatNumber" data-type="number"></DxColumn>
          <DxColumn data-field="IN_QTY" :allow-editing="false" :caption="$t('in_qty')" :format="gdpFormatNumber" data-type="number"></DxColumn>
          <DxColumn data-field="OUT_QTY" :allow-editing="false" :caption="$t('out_qty')" :format="gdpFormatNumber" data-type="number"></DxColumn>
          <DxColumn data-field="END_QTY" :allow-editing="false" :caption="$t('end_qty')" :format="gdpFormatNumber" data-type="number"></DxColumn>
          <DxColumn data-field="BEGIN_REF_QTY" :allow-editing="false" :caption="$t('begin_ref_qty')" :format="gdpFormatNumber" data-type="number" :visible="this.cwCommonParam.SHOW_REF_QTY == 'Y'"></DxColumn>
          <DxColumn data-field="IN_REF_QTY" :allow-editing="false" :caption="$t('in_ref_qty')" :format="gdpFormatNumber" data-type="number" :visible="this.cwCommonParam.SHOW_REF_QTY == 'Y'"></DxColumn>
          <DxColumn data-field="OUT_REF_QTY" :allow-editing="false" :caption="$t('out_ref_qty')" :format="gdpFormatNumber" data-type="number" :visible="this.cwCommonParam.SHOW_REF_QTY == 'Y'"></DxColumn>
          <DxColumn data-field="END_REF_QTY" :allow-editing="false" :caption="$t('end_ref_qty')" :format="gdpFormatNumber" data-type="number" :visible="this.cwCommonParam.SHOW_REF_QTY == 'Y'"></DxColumn>

          <DxColumn data-field="BEGIN_FREE_QTY_01" :allow-editing="false" :caption="$t('begin_free_qty_1')" data-type="this.cwCommonParam.COL1_TYPE" :format="gdpFormatNumber" :visible="this.cwCommonParam.COL1_SHOW == 'Y'"></DxColumn>
          <DxColumn data-field="IN_FREE_QTY_01" :allow-editing="false" :caption="$t('in_free_qty_1')" data-type="this.cwCommonParam.COL1_TYPE" :format="gdpFormatNumber" :visible="this.cwCommonParam.COL1_SHOW == 'Y'"></DxColumn>
          <DxColumn data-field="OUT_FREE_QTY_01" :allow-editing="false" :caption="$t('out_free_qty_1')" data-type="this.cwCommonParam.COL1_TYPE" :format="gdpFormatNumber" :visible="this.cwCommonParam.COL1_SHOW == 'Y'"></DxColumn>
          <DxColumn data-field="END_FREE_QTY_01" :allow-editing="false" :caption="$t('end_free_qty_1')" data-type="this.cwCommonParam.COL1_TYPE" :format="gdpFormatNumber" :visible="this.cwCommonParam.COL1_SHOW == 'Y'"></DxColumn>

          <DxColumn data-field="BEGIN_FREE_QTY_02" :allow-editing="false" :caption="$t('begin_free_qty_2')" data-type="this.cwCommonParam.COL1_TYPE" :format="gdpFormatNumber" :visible="this.cwCommonParam.COL1_SHOW == 'Y'"></DxColumn>
          <DxColumn data-field="IN_FREE_QTY_02" :allow-editing="false" :caption="$t('in_free_qty_2')" data-type="this.cwCommonParam.COL1_TYPE" :format="gdpFormatNumber" :visible="this.cwCommonParam.COL1_SHOW == 'Y'"></DxColumn>
          <DxColumn data-field="OUT_FREE_QTY_02" :allow-editing="false" :caption="$t('out_free_qty_2')" data-type="this.cwCommonParam.COL1_TYPE" :format="gdpFormatNumber" :visible="this.cwCommonParam.COL1_SHOW == 'Y'"></DxColumn>
          <DxColumn data-field="END_FREE_QTY_02" :allow-editing="false" :caption="$t('end_free_qty_2')" data-type="this.cwCommonParam.COL1_TYPE" :format="gdpFormatNumber" :visible="this.cwCommonParam.COL1_SHOW == 'Y'"></DxColumn>

          <DxColumn data-field="BEGIN_FREE_QTY_03" :allow-editing="false" :caption="$t('begin_free_qty_3')" data-type="this.cwCommonParam.COL1_TYPE" :format="gdpFormatNumber" :visible="this.cwCommonParam.COL1_SHOW == 'Y'"></DxColumn>
          <DxColumn data-field="IN_FREE_QTY_03" :allow-editing="false" :caption="$t('in_free_qty_3')" data-type="this.cwCommonParam.COL1_TYPE" :format="gdpFormatNumber" :visible="this.cwCommonParam.COL1_SHOW == 'Y'"></DxColumn>
          <DxColumn data-field="OUT_FREE_QTY_03" :allow-editing="false" :caption="$t('out_free_qty_3')" data-type="this.cwCommonParam.COL1_TYPE" :format="gdpFormatNumber" :visible="this.cwCommonParam.COL1_SHOW == 'Y'"></DxColumn>
          <DxColumn data-field="END_FREE_QTY_03" :allow-editing="false" :caption="$t('end_free_qty_3')" data-type="this.cwCommonParam.COL1_TYPE" :format="gdpFormatNumber" :visible="this.cwCommonParam.COL1_SHOW == 'Y'"></DxColumn>

          <DxColumn data-field="FREE_CODE_01" :allow-editing="false" :caption="this.cwCommonParam.COL4_CAP" data-type="this.cwCommonParam.COL4_TYPE" :visible="this.cwCommonParam.COL4_SHOW == 'Y'"></DxColumn>
          <DxColumn data-field="FREE_CODE_02" :allow-editing="false" :caption="this.cwCommonParam.COL5_CAP" data-type="this.cwCommonParam.COL5_TYPE" :visible="this.cwCommonParam.COL5_SHOW == 'Y'"></DxColumn>
          <DxColumn data-field="FREE_CODE_03" :allow-editing="false" :caption="this.cwCommonParam.COL6_CAP" data-type="this.cwCommonParam.COL6_TYPE" :visible="this.cwCommonParam.COL6_SHOW == 'Y'"></DxColumn>

          <DxColumn data-field="FREE_DATE_01" :allow-editing="false" :caption="this.cwCommonParam.COL7_CAP" data-type="date" :visible="this.cwCommonParam.COL7_SHOW == 'Y'"></DxColumn>
          <DxColumn data-field="FREE_DATE_02" :allow-editing="false" :caption="this.cwCommonParam.COL8_CAP" data-type="date" :visible="this.cwCommonParam.COL8_SHOW == 'Y'"></DxColumn>
          <DxColumn data-field="FREE_DATE_03" :allow-editing="false" :caption="this.cwCommonParam.COL9_CAP" data-type="date" :visible="this.cwCommonParam.COL9_SHOW == 'Y'"></DxColumn>

          <DxSummary>
            <DxGroupItem column="STOCK_QTY" summary-type="sum" :align-by-column="true" display-format="{0}" :value-format="gdpFormatNumber">
            </DxGroupItem>
            <DxGroupItem column="FUTURE_STOCK" summary-type="sum" :align-by-column="true" display-format="{0}" :value-format="gdpFormatNumber">
            </DxGroupItem>
            <DxGroupItem column="BEGIN_QTY" summary-type="sum" :align-by-column="true" display-format="{0}" :value-format="gdpFormatNumber">
            </DxGroupItem>
            <DxGroupItem column="IN_QTY" summary-type="sum" :align-by-column="true" display-format="{0}" :value-format="gdpFormatNumber">
            </DxGroupItem>
            <DxGroupItem column="OUT_QTY" summary-type="sum" :align-by-column="true" display-format="{0}" :value-format="gdpFormatNumber">
            </DxGroupItem>
            <DxGroupItem column="END_QTY" summary-type="sum" :align-by-column="true" display-format="{0}" :value-format="gdpFormatNumber">
            </DxGroupItem>
            <DxTotalItem column="STOCK_QTY" summary-type="sum" show-in-column="STOCK_QTY" display-format="Total {0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="FUTURE_STOCK" summary-type="sum" show-in-column="FUTURE_STOCK" display-format="{0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="BEGIN_QTY" summary-type="sum" show-in-column="BEGIN_QTY" display-format="{0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="IN_QTY" summary-type="sum" show-in-column="IN_QTY" display-format="{0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="OUT_QTY" summary-type="sum" show-in-column="OUT_QTY" display-format="{0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="END_QTY" summary-type="sum" show-in-column="END_QTY" display-format="{0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="BEGIN_REF_QTY" summary-type="sum" show-in-column="BEGIN_REF_QTY" display-format="{0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="IN_REF_QTY" summary-type="sum" show-in-column="IN_REF_QTY" display-format="{0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="OUT_REF_QTY" summary-type="sum" show-in-column="OUT_REF_QTY" display-format="{0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="END_REF_QTY" summary-type="sum" show-in-column="END_REF_QTY" display-format="{0}" :value-format="gdpFormatNumber" />

            <DxTotalItem column="BEGIN_FREE_QTY_01" summary-type="sum" show-in-column="BEGIN_FREE_QTY_01" display-format="{0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="IN_FREE_QTY_01" summary-type="sum" show-in-column="IN_FREE_QTY_01" display-format="{0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="OUT_FREE_QTY_01" summary-type="sum" show-in-column="OUT_FREE_QTY_01" display-format="{0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="END_FREE_QTY_01" summary-type="sum" show-in-column="END_FREE_QTY_01" display-format="{0}" :value-format="gdpFormatNumber" />

            <DxTotalItem column="BEGIN_FREE_QTY_02" summary-type="sum" show-in-column="BEGIN_FREE_QTY_02" display-format="{0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="IN_FREE_QTY_02" summary-type="sum" show-in-column="IN_FREE_QTY_02" display-format="{0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="OUT_FREE_QTY_02" summary-type="sum" show-in-column="OUT_FREE_QTY_02" display-format="{0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="END_FREE_QTY_02" summary-type="sum" show-in-column="END_FREE_QTY_02" display-format="{0}" :value-format="gdpFormatNumber" />

            <DxTotalItem column="BEGIN_FREE_QTY_03" summary-type="sum" show-in-column="BEGIN_FREE_QTY_03" display-format="{0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="IN_FREE_QTY_03" summary-type="sum" show-in-column="IN_FREE_QTY_03" display-format="{0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="OUT_FREE_QTY_03" summary-type="sum" show-in-column="OUT_FREE_QTY_03" display-format="{0}" :value-format="gdpFormatNumber" />
            <DxTotalItem column="END_FREE_QTY_03" summary-type="sum" show-in-column="END_FREE_QTY_03" display-format="{0}" :value-format="gdpFormatNumber" />
          </DxSummary>
          <DxEditing :allow-updating="true" mode="cell" />
          <DxSelection mode="single" show-check-boxes-mode="none" />
          <DxFilterRow :visible="false" />
          <DxHeaderFilter :visible="false" />
          <DxFilterPanel :visible="false" />
        </DxDataGrid>
      </v-card>
    </v-col>
  </v-row>
  <Popup ref="refPopup" />
</v-container>
</template>

<script>
import moment from "moment";
// import GridRelationship from "@/components/part/50/60/5060100_grid";
import DatePicker from "@/components/control/DatePicker";
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import {
  DxDataGrid,
  DxPager,
  DxPaging,
  DxSummary,
  DxTotalItem,
  DxColumn,
  DxSelection,
  DxFilterRow,
  DxHeaderFilter,
  DxFilterPanel,
  DxGroupItem,
  DxGrouping,
  DxGroupPanel,
  DxValueFormat,
  DxScrolling
} from "devextreme-vue/data-grid";

export default {
  layout: "default",
  middleware: "user",

  components: {
    Popup: () => import("@/pages/50/60/5060100_popup"),
    //  GridRelationship, 
    "date-picker": DatePicker,
    CellGridCheckbox,
    DxDataGrid,
    DxSummary,
    DxTotalItem,
    DxColumn,
    DxPaging,
    DxSelection,
    DxFilterRow,
    DxHeaderFilter,
    DxFilterPanel,
    DxGroupItem,
    DxGrouping,
    DxGroupPanel,
    DxValueFormat,
    DxScrolling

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
    itemUseYN: [{
        CODE: "ALL",
        CODE_NM: "ALL"
      },
      {
        CODE: "Y",
        CODE_NM: "Y"
      },
      {
        CODE: "N",
        CODE_NM: "N"
      }
    ],
    startMenu2: false,
    startMenu3: false,
    inputFromDate: "",
    inputToDate: "",
    // lstGroupTotal: [],
    // itemGroupTotal: [
    //   { CODE: "10|", CODE_NM: "Grand Total" },
    //   { CODE: "20", CODE_NM: "Sub by ItemGroup" },
    //   { CODE: "30", CODE_NM: "Sub by Item" },
    //   { CODE: "40", CODE_NM: "Sub by Po No" }
    // ],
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
    txtGrade: "",
    dataList: [],
    relation_list: [],
    beforeDataUpdate: [],
    gdpFormatNumber: {
      type: "###,###,###.00",
      precision: 1
    }
  }),

  computed: {
    getUser: function () {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight * 0.53;
          break;
        case "xl":
          return this.windowHeight * 0.7;
          break;
        default:
          return this.windowHeight * 0.53;
      }
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    }
    /*searchTypeList: function() {
        return [
          { TEXT: this.$t('emp_id'), PK: '1' },
          { TEXT: this.$t('emp_name'), PK: '2' }
        ]
      }*/
  },

  mounted() {
    this.BodyInit()
  },

  filters: {
    // formatOrg(value, orgList) {
    //   let text = "";
    //   const found = orgList.find(item => item.PK === value);
    //   if (found) {
    //     text = found.TEXT.replace(/\./g, "");
    //   }
    //   return text;
    // }
  },

  methods: {
    async BodyInit() {
      const promises = [

        this.getCompany(),
        this.getWareHouseGroup(),
        this.getReportList(),
        this.getWareHouseTree(),
        this.getItemGroup(),

      ];
      await Promise.all(promises);
      // (this.inputFromDate = this.CurrentDate()),
      // (this.inputToDate = this.CurrentDate());
      if (this.itemCompany.length > 0) {
        this.lstCompany = this.itemCompany[0].PK
      }
      if (this.itemWHGroup.length > 0) {
        this.lstWHGroup = this.itemWHGroup[0].CODE
        this.onChangeWHType('A')
      }
    },
    async getCompany() {
      const dso = {
        type: "list",
        selpro: "sys_sel_list_company",
        para: [this.getUser.PK] //type array[]
      };
      this.itemCompany = await this._dsoCall(dso, "select", false);
    },
    async getWareHouseGroup() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_5060100_WHTYPE",
        para: [this.getUser.USER_ID] //type array[]
      };
      this.itemWHGroup = await this._dsoCall(dso, "select", false);
    },
    async getWareHouse(params) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_5060100_WAREHOUSE",
        para: params //type array[]
      };
      this.itemWarehouse = await this._dsoCall(dso, "select", false);
    },

    onChangeWHType(event) {
      this.getWareHouse([
        "",
        this.getUser.PK,
        "CHECKING_WH",
        this.lstWHGroup,
        this.lstCompany,
        "",
        this.lstUseYN
      ]);
    },
    async getWareHouseTree() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_5060100_WHTREE",
        para: [this.getUser.USER_ID] //type array[]
      };
      this.itemWHTree = await this._dsoCall(dso, "select", false);
    },
    async getReportList() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_5060100_REPORTLIST",
        para: [this.getUser.USER_ID] //type array[]
      };
      this.itemReportList = await this._dsoCall(dso, "select", false);
      if (this.itemReportList.length > 0) {
        this.lstReportList = this.itemReportList[0].CODE;
      }
    },
    async getItemGroup() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_5060100_ITEMGROUP",
        para: [this.getUser.USER_ID] //type array[]
      };
      this.itemItemList = await this._dsoCall(dso, "select", false);
    },
    onSearch() {
      let params = [
        this.inputFromDate.split("-").join(""),
        this.inputToDate.split("-").join(""),
        this.lstWHGroup == null ? '' : this.lstWHGroup,
        this.lstWareHouse == null ? '' : this.lstWareHouse,
        this.lstUseYN,
        this.lstItem,
        this.txtItem,
        this.checkbox_bal,
        this.lstWHTree,
        this.lstCompany,
        this.checkbox_po_no,
        this.checkbox_lot_no,
        this.txtPoNo,
        this.txtLotNo,
        this.getUser.PK
      ];

      // this.$refs.gridRelation.getDataGrid(params);
      this.getDataGrid(params);
    },

    CurrentDate() {
      let date = new Date();
      let yyyy = date.getFullYear();
      let month = ("0" + (date.getMonth() + 1)).slice(-2);
      let day = ("0" + date.getDate()).slice(-2);
      return yyyy + "-" + month + "-" + day;
    },

    async onReport() {
      let p_param = [
        this.inputFromDate,
        this.inputToDate,
        this.lstWHGroup,
        this.lstWareHouse,
        this.lstUseYN,
        this.lstItem,
        this.txtItem,
        this.checkbox_bal,
        this.lstWHTree,
        this.lstCompany,
        this.checkbox_po_no,
        this.checkbox_lot_no,
        this.txtPoNo,
        this.txtLotNo,
        this.getUser.PK
      ];
      let report_no = "01";
      let report_path = "";
      let report_name = "";
      let excel = [];
      let report_name_ext = "xlsx";

      switch (report_no) {
        case "01": {
          report_path = "report/50/60/rpt5060100_01.xlsx";
          report_name = "rpt5060100_01." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{
                  range: "A1:Q4",
                  proc: "LG_RPT_COMPANY_INFO_2",
                  params: [this.lstCompany],
                  imageColumns: ["COM_PIC"]
                }, //header
                {
                  range: "A5:Q6",
                  proc: "LG_RPT_5060100_01_1",
                  params: [...p_param]
                }, //master
              ],
              insertRows: [{
                startRow: 8,
                proc: "LG_RPT_5060100_01_2",
                params: [...p_param],
                stringColumns: ["ITEM_CODE", "ITEM_NAME"],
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

            },
          ];

          break;
        }

        default:
          report_path = "";
          break;
      }

      if (!report_path) {
        this.showNotification("danger", this.$t("please_select_report"), "", 4000);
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

    async onReport2() {
      try {
        let params2 = [
          this.inputFromDate.split("-").join(""),
          this.inputToDate.split("-").join(""),
          this.lstWHGroup == null ? '' : this.lstWHGroup,
          this.lstWareHouse == null ? '' : this.lstWareHouse,
          this.lstUseYN,
          this.lstItem,
          this.txtItem,
          this.checkbox_bal,
          this.lstWHTree,
          this.lstCompany,
          this.checkbox_po_no,
          this.checkbox_lot_no,
          this.txtPoNo,
          this.txtLotNo,
          this.getUser.PK
        ];
        let wh_name = ''
        if (this.itemWarehouse.filter((item) => item.PK == this.lstWareHouse).length > 0) {
          wh_name = this.itemWarehouse.filter((item) => item.PK == this.lstWareHouse)[0].WH_NAME
        }

        this.processingDialog = true;
        var res = null;
        res = await this.$axios.$get("/report/rpt5060100/report1", {
          responseType: "blob",
          params: {
            para: params2,
            warehouse: wh_name,
            fromDate: this.inputFromDate,
            toDate: this.inputToDate
          }
        });

        if (res) {
          this.processingDialog = false;

          let blob = new Blob([res], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          });

          this.showNotification(
            "success",
            this.$t("export_report_successful"),
            "",
            4000
          );

          let url = (window.URL ?
            window.URL :
            window.webkitURL
          ).createObjectURL(blob);
          //console.log(url)
          window.open(url);

          // let url = window.URL.createObjectURL(blob);
          // //console.log(url)
          // window.open(url);
        } else {
          this.processingDialog = false;
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }
      } catch (e) {
        this.processingDialog = false;
        this.showNotification("danger", e.message, "", 4000);
      }
    },

    async getDataGrid(p_params) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5060100_GRID_NOCACHE",
        para: p_params //type array[]
      };
      this.dataList = await this._dsoCall(dso, "select", false);
    },

    onCellChanging(data) {
      this.beforeDataUpdate = JSON.parse(JSON.stringify(data.oldData));
    },

    onCellChanged(data) {
      let afterUpdateData = data.data;
      let bCheck =
        JSON.stringify(this.beforeDataUpdate) ===
        JSON.stringify(afterUpdateData); // check change data

      if (!bCheck) {
        for (let i = 0; i < this.dataList.length; i++) {
          if (data.data.PK === this.dataList[i].PK) {
            this.dataList[i]._rowstatus = "u";
            break;
          }
        }
      }

      this.beforeDataUpdate = [];
    },

    onCellPrepared(info) {
      var mergeColumns = 2;
      if (isNaN(info.rowIndex)) return;

      if (info.columnIndex < mergeColumns) {
        if (info.rowIndex == 0 || values[info.columnIndex] != info.value) {
          values[info.columnIndex] = info.value;
        } else {
          console.log(info.cellElement.style);
          info.cellElement.style.fontSize = "0";
        }
      }
    },

    async onCellDblClickGrd(row) {
      let TYPE = null;
      if (row.column.dataField === "IN_QTY" && row.data.IN_QTY) {
        TYPE = "TOTAL_IN";
      } else if (row.column.dataField === "OUT_QTY" && row.data.OUT_QTY) {
        TYPE = "TOTAL_OUT";
      } else {
        return;
      }

      this.$refs.refPopup.ITEM_PK = row.data.ITEM_PK;
      this.$refs.refPopup.FROM_DATE = this.inputFromDate;
      this.$refs.refPopup.TO_DATE = this.inputToDate;
      this.$refs.refPopup.TYPE = TYPE;
      this.$refs.refPopup.PO_NO = row.data.PO_NO;
      this.$refs.refPopup.LOT_NO = row.data.LOT_NO;
      this.$refs.refPopup.WH_PK = row.data.WH_PK;
      this.$refs.refPopup.dialogIsShow = true;
    },

    //  async getOrgList()
    //  {

    //   const dso={
    //         type:'list',
    //         selpro:'SYS_SEL_LIST_ORG',
    //         para: [ '' ],   //type array[]
    //       }
    //   this.orgList = await this._dsoCall(dso,'select',false);

    //   },

    //   async getWgList()
    //   {

    //     const dso={
    //         type:'list',
    //         selpro:'SYS_SEL_LIST_WG',
    //         para: [ this.getUser.TCO_COMPANY_PK, this.getUser.HR_LEVEL ] ,   //type array[]
    //       }
    //     this.wgList = await this._dsoCall(dso,'select',false);

    //   },

    //   onSearch()
    //   {
    //      let  params = [
    //               this.selectedOrg,
    //               this.selectedWg,
    //               this.selectSearchList,
    //               this.searchText ,
    //               'ALL',
    //               'ALL'
    //               ];

    //     this.$refs.gridRelation.getDataGrid(params);
    //   },

    //   onAddNew()
    //   {

    //   },

    //   onSave()
    //   {
    //     let  params = [
    //               this.selectedOrg,
    //               this.selectedWg,
    //               this.selectSearchList,
    //               this.searchText ,
    //               'ALL',
    //               'ALL'
    //               ];

    //     this.$refs.gridRelation.onSave(params);
    //   }
  }
};
</script>
