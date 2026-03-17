<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
    <v-col :md="cols_left" class="pa-0 pr-3" v-show="isShowLeft">
      <v-row class="pt-1" dense>
        <v-col md="8">
          <BaseSelect :label="$t('item_group')" v-model="itemGroup" :lstData="lstGroupItem" item-text="CODEDESC" item-value="CODEKEY" :text_all="$t('all')" />
        </v-col>
        <v-col md="4" class="d-flex justify-end">
          <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('search')" />
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="6">
          <BaseInput :label="$t('item')" v-model="txtItem" @keyPressEnter="onClick('search')" />
        </v-col>
        <v-col md="2">
          <BaseButton btn_type="icon" :icon_type="isShowHideCols1 ? 'eye_on' : 'eye_off'" :btn_text="isShowHideCols1 ? $t('hide_cols') : $t('show_cols')" @onclick="onShowHideCols1" />
        </v-col>
        <v-col md="4" class="d-flex justify-end">
          <BaseCheckbox :label="$t('consumption')" true-value="Y" false-value="N" v-model="chkboxConsumption" />
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <DataGridView column-resizing-mode="widget" ref="grdSearch" sel_procedure="LG_SEL_4025000_1" upd_procedure="" :max_height="limitHeightGrd" :filter_paras="[ itemGroup, txtItem, chkboxConsumption, ]" :header="headerSearch" @cellClickData="onClickCellGrd1" />
        </v-col>
      </v-row>
    </v-col>
    <v-col :md="cols_right" class="pa-0">
      <v-row class="pt-1" dense>
        <v-col md="1">
          <BaseButton btn_type="icon" :icon_type="isShowLeft ? 'left' : 'right'" :btn_text="isShowLeft ? $t('collapse') : $t('expand')" @onclick="onShowLeft" />
        </v-col>
        <v-col md="11" class="d-flex justify-end">
          <BaseButton icon_type="get" :btn_text="$t('get_material')" @onclick="onClick('get_material')" />
          <BaseButton icon_type="copy" @onclick="onClick('copy')" />
          <BaseButton icon_type="paste" @onclick="onClick('paste')" />
          <BaseButton icon_type="delete" @onclick="onClick('delete')" />
          <BaseButton icon_type="undelete" @onclick="onClick('undelete')" />
          <BaseButton icon_type="save" @onclick="onClick('save')" />
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="1">
          <BaseButton btn_type="icon" :icon_type="isShowHideCols2 ? 'eye_on' : 'eye_off'" :btn_text="isShowHideCols2 ? $t('hide_cols') : $t('show_cols')" @onclick="onShowHideCols2" />
        </v-col>
        <v-col md="5">
          <BaseInput :label="$t('material')" v-model="txtMaterial" />
        </v-col>
        <v-col md="3">
          <BaseInput number readonly :label="$t('total_need_qty')" v-model="txtTotalNeedQty" precision="4" />
        </v-col>
        <v-col md="3">
          <BaseInput number readonly :label="$t('total_cons_qty')" v-model="txtTotalConsQty" precision="4" />
        </v-col>
      </v-row>

      <!-- Material Grid -->
      <v-row class="pt-1" dense>
        <v-col md="12">
          <DataGridView ref="grdMaterial" :header="headerMaterial" :max_height="limitHeightGrd" column-resizing-mode="widget" :editable="true" :gridfilter="false" :headertype="1" :selectionmode="'singlerow'" :auto_load="false" sel_procedure="LG_SEL_4025000_2" :filter_paras="[parentPKGrd2, itemCodeGrd2]" upd_procedure="LG_UPD_4025000_2" :update_paras="paraUpdGrd2" @setDataSource="onAfterLoadGrid" @row-updated="checkUpdatedItem" />
        </v-col>
      </v-row>
    </v-col>
  </v-row>
  <FreeItemDialog ref="freeIDialog" @callBackData="callBackFreeItem" />
</v-container>
</template>

<script>
import {
  Column
} from "jspdf-autotable";
export default {
  layout: "default",
  middleware: "user",

  components: {
    FreeItemDialog: () => import("@/components/dialog/FreeItemDialog"),
  },

  data: () => ({
    isShowHideCols1: false,
    isShowHideCols2: false,
    itemGroup: "",
    lstGroupItem: [],
    txtItem: "",
    chkboxConsumption: "N",
    headerSearch: [],
    headerMaterial: [],
    isShowLeft: true,
    cols_right: 9,
    cols_left: 3,
    txtMaterial: "",
    txtTotalNeedQty: 0,
    txtTotalConsQty: 0,
    parentPKGrd2: 0,
    itemCodeGrd2: "",
    paraUpdGrd2: [
      // '_rowstatus',
      "SEQ",
      "PK", // or "BOM_D_PK",
      "PARENT_PK",
      "CHILD_PK",
      "ITEM_CODE",
      "ITEM_NAME",
      "CUST_ITEM_CODE",
      "CUST_ITEM_NAME",
      "CHILD_UOM",
      "LOT_QTY",
      "NET_QTY", // is  "NET_WEIGHT",
      "PROD_QTY",
      "NEED_QTY",
      "LOSS_RATE",
      "CONS_QTY",
      "CHILD_REF_UOM",
      "NEED_REF_QTY",
      "DESCRIPTION",
      "P_C",
      "TLG_PB_WORK_PROCESS_PK",
      "SOURCE_TYPE",
      "APPLY_FROM",
      "APPLY_TO",
      "BOM_UOM",
      "BOM_LEAF_YN",
      "REF_UOM",
      "REF_SEQ",
      "CHILD_MAIN_YN",
    ],
    itemWP: "",
    lstWP: [],
    itemST: "",
    lstST: [],
  }),

  async created() {
    await this.initDataList();
    await this.getGroup();
    await this.initHeaderList();
  },

  mounted() {},

  watch: {
    isShowLeft(val) {
      if (val) {
        this.cols_right = 9;
        this.cols_left = 3;
      } else {
        this.cols_right = 12;
        this.cols_left = 0;
      }
    },
  },

  computed: {
    limitHeightGrd() {
      return this.windowHeight * 0.77;
    },
    user() {
      return this.$store.getters["auth/user"];
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"],
      };
    },
  },

  methods: {
    checkUpdatedItem(item, colName) {
      // item.data.LOT_QTY, item.data.NET_QTY, item.data.BY_PROD_QTY, item.data.LOSS_RATE, item.data.NEED_QTY, item.data.CONS_QTY
      if (
        isNaN(item.data.NET_QTY) ||
        item.data.NET_QTY == null ||
        item.data.NET_QTY.length == 0
      ) {
        item.data.NET_QTY = 0;
      }
      if (
        isNaN(item.data.PROD_QTY) ||
        item.data.PROD_QTY == null ||
        item.data.PROD_QTY.length == 0
      ) {
        item.data.PROD_QTY = 0;
      }
      if (
        isNaN(item.data.LOSS_RATE) ||
        item.data.LOSS_RATE == null ||
        item.data.LOSS_RATE.length == 0
      ) {
        item.data.LOSS_RATE = 0;
      }
      item.data.NEED_QTY =
        parseFloat(item.data.NET_QTY) + parseFloat(item.data.PROD_QTY);
      item.data.CONS_QTY =
        parseFloat(item.data.NEED_QTY) +
        (parseFloat(item.data.NEED_QTY) * parseFloat(item.data.LOSS_RATE)) /
        100;

      // update total
      setTimeout(() => {
        let totalNeedQty = 0;
        let totalConsQty = 0;
        const arr = this.$refs.grdMaterial.getDataSource();
        arr.forEach((ee1) => {
          totalNeedQty += parseFloat(ee1.NEED_QTY);
          totalConsQty += parseFloat(ee1.CONS_QTY);
        });
        this.txtTotalNeedQty = totalNeedQty.toFixed(4);
        this.txtTotalConsQty = totalConsQty.toFixed(4);
      }, 100);
    },
    onShowHideCols1() {
      this.isShowHideCols1 = !this.isShowHideCols1;
      this.isShowHideCols2 = !this.isShowHideCols2;
      this.initHeaderList();
    },

    onShowHideCols2() {
      this.isShowHideCols2 = !this.isShowHideCols2;
      this.isShowHideCols1 = !this.isShowHideCols1;
      this.initHeaderList();
    },

    onShowLeft() {
      this.isShowLeft = !this.isShowLeft;
    },

    async onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdSearch.loadData();
          break;
        case "get_material":
          this.$refs.freeIDialog.dialogIsShow = true;
          break;
        case "copy":
          let row = this.$refs.grdSearch.selectedDatas[0];
          if (row) {
            await this._dsoCall({
                type: "process",
                updpro: "LG_UPD_4025000_3",
                para: [row.ITEM_PK],
              },
              "update",
              false
            ).then((res) => {
              if (res) {
                this.showNotification("success", this.$t(res[0].P_RTN_CUR));
              }
            });
          }
          break;
        case "paste":
          if (this.$refs.grdSearch.selectedDatas.length > 0) {
            await this._dsoCall({
                type: "process",
                updpro: "LG_SEL_4025000_3",
                para: ["0"],
              },
              "update",
              false
            ).then((res) => {
              if (res) {
                res.forEach((row) => {
                  this.$refs.grdMaterial.addRowStruct({
                    PARENT_PK: this.$refs.grdSearch.selectedDatas[0]["ITEM_PK"],
                    CHILD_PK: row.CHILD_PK,
                    SEQ: (this.$refs.grdMaterial.dataList.length + 1) * 10,
                    ITEM_CODE: row.ITEM_CODE,
                    ITEM_NAME: row.ITEM_NAME,
                    CUST_ITEM_CODE: row.CUST_ITEM_CODE,
                    CUST_ITEM_NAME: row.CUST_ITEM_NAME,
                    LOT_QTY: row.LOT_QTY,
                    NET_QTY: row.NET_QTY,
                    BY_PROD_QTY: row.PROD_QTY,
                    NEED_QTY: row.NEED_QTY,
                    LOSS_RATE: row.LOSS_RATE,
                    CONS_QTY: row.CONS_QTY,
                    REMARK: row.DESCRIPTION,
                    TLG_PB_WORK_PROCESS_PK: row.TLG_PB_WORK_PROCESS_PK,
                    SOURCING_TYPE: row.SOURCING_TYPE,
                  });
                });
              }
            });
          } else {
            this.showNotification("warning", this.$t("no_row_sel"), "", 2000);
          }
          break;
        case "delete":
          this.$refs.grdMaterial.deleteRows();
          break;
        case "undelete":
          this.$refs.grdMaterial.unDeleteRows();
          break;
        case "save":
          this.$refs.grdMaterial.saveData();
          break;
      }
    },

    callBackFreeItem(data) {
      if (data) {
        data.forEach((row) => {
          this.$refs.grdMaterial.addRowStruct({
            PARENT_PK: this.$refs.grdSearch.selectedDatas[0]["ITEM_PK"],
            CHILD_PK: row.TLG_IT_ITEM_PK,
            SEQ: (this.$refs.grdMaterial.dataList.length + 1) * 10,
            ITEM_CODE: row.ITEM_CODE,
            ITEM_NAME: row.ITEM_NAME,
            CHILD_UOM: row.UOM,
            LOT_QTY: 1,
            BOM_LEAF_YN: row.BOM_LEAF_YN,
            REF_UOM: row.REF_UOM,
          });
        });
      }
    },

    async getGroup() {
      let res1 = await this._getItemGroup();
      if (res1.length > 0) {
        const obj = { CODEKEY: null, CODEDESC: "ALL", };
        res1.unshift(obj);
        this.lstGroupItem = res1;
        this.itemGroup = this.lstGroupItem[0].CODEKEY;
      }
    },

    async initDataList() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_LST_4025000",
        para: ["WP"],
      };
      const res1 = await this._dsoCall(dso, "select", false);
      if (res1.length > 0) {
        this.lstWP = res1;
        // this.itemWP = this.lstWP[0].PK;
      }
      const res2 = await this._getCommonCode2(["LGPC0210"]);
      if (res2[0].length > 0) {
        this.lstST = res2[0];
        // this.itemST = this.lstST[0].CODE;
      }
    },

    onClickCellGrd1(item) {
      this.parentPKGrd2 = item.ITEM_PK;
      this.itemCodeGrd2 = ""; // khoan hãy truyền lên, vì dữ liệu nó khác nhau nên chú ý chút.
      this.$refs.grdMaterial.loadData();
    },

    onAfterLoadGrid() {
      // total qty
      setTimeout(() => {
        let totalNeedQty = 0;
        let totalConsQty = 0;
        const arr = this.$refs.grdMaterial.getDataSource();
        arr.forEach((ee1) => {
          totalNeedQty += parseFloat(ee1.NEED_QTY);
          totalConsQty += parseFloat(ee1.CONS_QTY);
        });
        this.txtTotalNeedQty = totalNeedQty.toFixed(4);
        this.txtTotalConsQty = totalConsQty.toFixed(4);
      }, 100);
    },

    initHeaderList() {
      this.headerSearch = [
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: false, },
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false, },
        { dataField: "CUST_ITEM_CODE", caption: this.$t("cust_item_code"), allowEditing: false, visible: this.isShowHideCols2, },
        { dataField: "CUST_ITEM_NAME", caption: this.$t("cust_item_name"), allowEditing: false, visible: this.isShowHideCols2, },
        { dataField: "CHILD_UOM", caption: this.$t("uom"), allowEditing: false, },
        { dataField: "BOM_UOM", caption: this.$t("bom_uom"), allowEditing: false, },
        { dataField: "KG_ROLL", caption: this.$t("kg_roll"), allowEditing: false, },
        { dataField: "CONVERT_QTY", caption: this.$t("convert_qty"), allowEditing: false, visible: this.isShowHideCols2, },
        { dataField: "CONVERT_UOM", caption: this.$t("convert_uom"), allowEditing: false, },
        { dataField: "WORK_PROCESS", caption: this.$t("work_process"), allowEditing: false, },
        { dataField: "WPROCESS_PK", caption: this.$t("wprocess_pk"), allowEditing: false, },
        { dataField: "SOURCE_TYPE", caption: this.$t("source_type"), allowEditing: false, },
        { dataField: "APPLY_FORM", caption: this.$t("apply_form"), allowEditing: false, },
        { dataField: "APPLY_TO", caption: this.$t("apply_to"), allowEditing: false, },
        { dataField: "ROOT_YN", caption: this.$t("root_yn"), allowEditing: false, },
        { dataField: "REF_UOM", caption: this.$t("ref_uom"), allowEditing: false, },
        { dataField: "RATE_UOM", caption: this.$t("rate_uom"), allowEditing: false, },
        { dataField: "REF_UOM_2", caption: this.$t("ref_uom_2"), allowEditing: false, },
        { dataField: "RATE_UOM_2", caption: this.$t("rate_uom_2"), allowEditing: false, },
      ];

      this.headerMaterial = [
        { dataField: "SEQ", caption: this.$t("seq"), },
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), },
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), },
        { dataField: "CUST_ITEM_CODE", caption: this.$t("cust_item_code"), visible: this.isShowHideCols2, },
        { dataField: "CUST_ITEM_NAME", caption: this.$t("cust_item_name"), visible: this.isShowHideCols2, },
        { dataField: "LOT_QTY", caption: this.$t("lot_qty"), formatFloat: 2, dataType: "number", },
        { dataField: "NET_QTY", caption: this.$t("net_weight"), formatFloat: 6, dataType: "number", },
        { dataField: "PROD_QTY", caption: this.$t("prod_qty"), formatFloat: 6, dataType: "number", },
        { dataField: "NEED_QTY", caption: this.$t("need_qty"), formatFloat: 6, allowEditing: false, dataType: "number", },
        { dataField: "LOSS_RATE", caption: this.$t("loss_rate"), formatFloat: 1, dataType: "number", },
        { dataField: "CONS_QTY", caption: this.$t("cons_qty"), allowEditing: false, formatFloat: 6, dataType: "number", },
        { dataField: "REMARK", caption: this.$t("remark"), },
        { dataField: "TLG_PB_WORK_PROCESS_PK", caption: this.$t("input_wp"), lookup: { dataSource: this.lstWP, displayExpr: "WP_NAME", valueExpr: "PK", }, },
        { dataField: "SOURCING_TYPE", caption: this.$t("sourcing_type"), lookup: { dataSource: this.lstST, displayExpr: "NAME", valueExpr: "CODE", }, },
        { dataField: "MAIN", caption: this.$t("main"), },
      ];
    },
  },
};
</script>
