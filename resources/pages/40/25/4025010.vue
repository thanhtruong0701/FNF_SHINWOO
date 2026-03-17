<template>
<v-container fluid class="pa-0" v-resize="onResize">
  <v-row dense>
    <v-col :md="4" class="pr-2">
      <v-card dense class="pl-2 pr-2">
        <v-row>
          <v-col md="8">
            <BaseSelect :label="$t('item_group')" v-model="itemGroup" :lstData="lstGroupItem" item-text="CODEDESC" item-value="CODEKEY" :text_all="$t('all')" />
          </v-col>
          <v-col md="4" class="d-flex justify-center">
            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('search')" />
          </v-col>
        </v-row>

        <v-row>
          <v-col md="8">
            <BaseInput :label="$t('item')" v-model="txtItem" @keyPressEnter="onClick('search')" />
          </v-col>
          <v-col md="4" class="d-flex justify-center">
            <BaseCheckbox :label="$t('approve')" true-value="Y" false-value="N" v-model="chkboxApprove" />
          </v-col>
        </v-row>

        <v-row>
          <v-col md="1"> </v-col>
          <v-col md="1">
            <BaseButton class="d-flex justify-end" btn_type="icon" :icon_type="!showCol ? 'eye_on' : 'eye_off'" :btn_text="!showCol ? 'show_cols' : 'hide_cols'" @onclick="funcShowCols" />
          </v-col>
          <v-col md="6"> </v-col>
          <v-col md="4" class="d-flex justify-center">
            <BaseButton :btn_text="$t(!disApprove ? 'approve' : 'save')" :disabled="isProcessing" @onclick="onClick(!disApprove ? 'approve' : 'save')" />
          </v-col>
        </v-row>

        <v-row>
          <v-col md="12">
            <DataGridView ref="grdViewSearch" column-resizing-mode="widget" :header="headerGrdSearch" :auto_load="false" :max_height="limitHeightGrdSearch" select_mode="MultipleHideBox" :autocheckbox="false" :headertype="1" sel_procedure="LG_SEL_4025010" upd_procedure="LG_UPD_4025010" :filter_paras="[ itemGroup, txtItem, chkboxApprove, ]" :update_paras="[ 'BOM_VERSION', 'APPLY_FROM', 'APPLY_TO', 'ROOT_PK', ]" @cellClickData="onClickCellGrdSearch" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>

    <v-col :md="8">
      <v-card class="pl-2 pr-2">
        <!-- ROW 1 -->
        <v-row>
          <v-col md="2">
            <b>NEW BOM</b>
          </v-col>
          <v-col md="2"> </v-col>
          <v-col md="2"> </v-col>
          <v-col md="2">
            <b>Total Need: {{ this.txtTotalNeedNewBom }}</b>
          </v-col>
          <v-col md="2">
            <b>Total Cons: {{ this.txtTotalConsNewBom }}</b>
          </v-col>
        </v-row>

        <!--  NEW BOM Grid -->
        <v-row>
          <v-col md="12">
            <DataGridView ref="grdViewNewBom" column-resizing-mode="widget" sel_procedure="LG_SEL_4025010_1" :max_height="limitHeightGrdBom" :auto_load="false" :filter_paras="[parentPKforGrdBom]" :header="headerGrdNewBom" :editable="true" :gridfilter="false" :headertype="1" @setDataSource="onAfterLoadNewBom" />
          </v-col>
        </v-row>

        <!-- ROW 2 -->
        <v-row>
          <v-col md="2">
            <b>CURRENT BOM</b>
          </v-col>
          <v-col md="2">
            <b>{{ this.txtItemCode }}</b>
          </v-col>
          <v-col md="2">
            <b>Version: {{ this.txtBomVer }}</b>
          </v-col>
          <v-col md="2">
            <b>Total Need: {{ this.txtTotalNeedCurrentBom }}</b>
          </v-col>
          <v-col md="2">
            <b>Total Cons: {{ this.txtTotalConsCurrentBom }}</b>
          </v-col>
          <v-col md="2" class="d-flex justify-end">
            <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick('delete')" />
          </v-col>
        </v-row>

        <!-- CURRENT BOM Grid -->
        <v-row>
          <v-col md="12">
            <DataGridView ref="grdViewCurrentBom" column-resizing-mode="widget" sel_procedure="LG_SEL_4025010_2" :max_height="limitHeightGrdBom" :auto_load="false" :filter_paras="[parentPKforGrdBom, bomVerForGrdBom]" :header="headerGrdCurentBom" :editable="true" :gridfilter="false" :headertype="1" :selectionmode="'singlerow'" @setDataSource="onAfterLoadCurrentBom" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
  </v-row>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {},

  data: () => ({
    showCol: false,
    itemGroup: "",
    lstGroupItem: [],
    txtItem: "",
    chkboxApprove: "N",
    headerGrdSearch: [],
    headerGrdNewBom: [],
    headerGrdCurentBom: [],
    parentPKforGrdBom: 0,
    bomVerForGrdBom: "",
    txtTotalNeedNewBom: 0,
    txtTotalConsNewBom: 0,
    txtTotalNeedCurrentBom: 0,
    txtTotalConsCurrentBom: 0,
    txtItemCode: "",
    txtBomVer: 0,
    disApprove: false,
  }),

  async created() {
    await this.getDataList();
    await this.initHeaderGrdSearch();
    await this.initHeaderGrdNewBom();
    await this.initHeaderGrdCurentBom();
  },

  mounted() {},

  watch: {
    chkboxApprove(val) {
      this.$refs.grdViewNewBom.Clear();
      this.$refs.grdViewCurrentBom.Clear();
      this.$refs.grdViewSearch.loadData();
      if (val === "Y") {
        this.disApprove = true;
      } else {
        this.disApprove = false;
      }
      this.initHeaderGrdSearch();
    },
  },

  computed: {
    limitHeightGrdSearch() {
      // return 804;
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.56;
      } else {
        return this.windowHeight * 0.7;
      }
    },
    limitHeightGrdBom() {
      // return 420;
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.274;
      } else {
        return this.windowHeight * 0.368;
      }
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
    funcShowCols() {
      this.showCol = !this.showCol;
      this.initHeaderGrdSearch();
      this.initHeaderGrdNewBom();
      this.initHeaderGrdCurentBom();
    },
    onAfterLoadNewBom() {
      setTimeout(() => {
        this.txtTotalNeedNewBom = 0;
        this.txtTotalConsNewBom = 0;
        const arr = this.$refs.grdViewNewBom.getDataSource();
        arr.forEach((ee1) => {
          if (ee1.NEED_QTY == null) {
            ee1.NEED_QTY = 0;
          }
          if (ee1.CONS_QTY == null) {
            ee1.CONS_QTY = 0;
          }
          this.txtTotalNeedNewBom += parseFloat(ee1.NEED_QTY);
          this.txtTotalConsNewBom += parseFloat(ee1.CONS_QTY);
        });
        this.txtTotalNeedNewBom = this.txtTotalNeedNewBom.toFixed(4);
        this.txtTotalConsNewBom = this.txtTotalConsNewBom.toFixed(4);
      }, 100);
    },

    onAfterLoadCurrentBom() {
      setTimeout(() => {
        this.txtTotalNeedCurrentBom = 0;
        this.txtTotalConsCurrentBom = 0;
        const arr = this.$refs.grdViewCurrentBom.getDataSource();
        arr.forEach((ee1) => {
          if (ee1.NEED_QTY == null) {
            ee1.NEED_QTY = 0;
          }
          if (ee1.CONS_QTY == null) {
            ee1.CONS_QTY = 0;
          }
          this.txtTotalNeedCurrentBom += parseFloat(ee1.NEED_QTY);
          this.txtTotalConsCurrentBom += parseFloat(ee1.CONS_QTY);
        });
        this.txtTotalNeedCurrentBom = this.txtTotalNeedCurrentBom.toFixed(4);
        this.txtTotalConsCurrentBom = this.txtTotalConsCurrentBom.toFixed(4);
      }, 100);
    },

    async onClick(str = "") {
      switch (str) {
        case "search":
          this.$refs.grdViewSearch.Clear();
          this.$refs.grdViewNewBom.Clear();
          this.$refs.grdViewCurrentBom.Clear();
          this.$refs.grdViewSearch.loadData();
          break;
        case "save":
          this.$refs.grdViewSearch.saveData();
          break;
        case "approve":
          let arr = this.$refs.grdViewSearch.getSelectRowsData();
          if (arr.length > 0) {
            let objPara = {};
            objPara._rowstatus = "u";
            let po_pk = "";
            for (let i = 0; i < arr.length; i++) {
              let b = arr[i].ITEM_PK;
              let d = arr[i].BOM_NAME;
              let e = arr[i].BOM_TYPE;
              po_pk = po_pk + b + ";" + d + ";" + e + ",";
            }
            po_pk = po_pk.substring(0, po_pk.length - 1);
            objPara.ITEM_PK = po_pk;
            const dso = {
              type: "process",
              updpro: "LG_PRO_4025010_2",
              para: [objPara.ITEM_PK],
            };
            let res1 = await this._dsoCall(dso, "update", false);
            this.showNotification( "success", this.$t(res1[0].P_RTN_CUR), "", 2000 );
          } else {
            this.showNotification( "warning", this.$t("no_row_selected"), "", 2000 );
          }
          break;
        case "delete":
          let obj2 = this.$refs.grdViewSearch.selectedDatas[0];
          if (obj2 != undefined) {
            obj2._rowstatus = "d";
            const dso2 = {
              type: "process",
              updpro: "LG_PRO_4025010_1",
              para: [obj2.ROOT_PK, obj2.BOM_VERSION],
            };
            let res2 = await this._dsoCall(dso2, "update", false);
            this.showNotification( "success", this.$t(res2[0].P_RTN_CUR), "", 2000 );
          } else {
            this.showNotification( "warning", this.$t("no_row_selected"), "", 2000 );
          }
          break;
      }
    },

    async onClickCellGrdSearch(item) {
      this.bomVerForGrdBom = item.BOM_VERSION;
      if (this.chkboxApprove == "Y") {
        this.txtItemCode = item.ITEM_CODE;
        this.txtBomVer = item.BOM_VERSION;
        this.parentPKforGrdBom = item.ITEM_PK;
        await this.$refs.grdViewCurrentBom.loadData();
        await this.$refs.grdViewNewBom.loadData();
      } else {
        this.parentPKforGrdBom = item.ITEM_PK;
        await this.$refs.grdViewNewBom.loadData();
      }
    },

    async getDataList() {
      this.lstGroupItem = await this._getItemGroup();
    },

    initHeaderGrdSearch() {
      this.headerGrdSearch = [
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: false, },
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false, },
        { dataField: "CUST_ITEM_CODE", caption: this.$t("cust_item_code"), allowEditing: false, visible: this.showCol, },
        { dataField: "CUST_ITEM_NAME", caption: this.$t("cust_item_name"), allowEditing: false, visible: this.showCol, },
        { dataField: "UOM", caption: this.$t("uom"), allowEditing: false, },
        { dataField: "BOM_UOM", caption: this.$t("bom_uom"), allowEditing: false, },
        { dataField: "BOM_VERSION", caption: this.$t("bom_version"), allowEditing: false, },
        { dataField: "ACTIVE_YN", caption: this.$t("active_yn"), allowEditing: false, },
        { dataField: "APPLY_FROM", caption: this.$t("apply_from"), allowEditing: this.disApprove, dataType: "date", },
        { dataField: "APPLY_TO", caption: this.$t("apply_to"), allowEditing: this.disApprove, dataType: "date", },
        { dataField: "BOM_NAME", caption: this.$t("bom_name"), allowEditing: this.disApprove, },
        { dataField: "BOM_TYPE", caption: this.$t("bom_type"), allowEditing: this.disApprove, },
        { dataField: "APPROVE_BY", caption: this.$t("approve_by"), allowEditing: false, },
      ];
    },

    initHeaderGrdNewBom() {
      this.headerGrdNewBom = [
        { dataField: "LEVEL", caption: this.$t("level"), allowEditing: true, },
        { dataField: "SEQ", caption: this.$t("seq"), allowEditing: true, },
        { dataField: "WORK_PROCESS", caption: this.$t("work_process"), allowEditing: true, },
        { dataField: "SOURCE_TYPE", caption: this.$t("source_type"), allowEditing: true, },
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: true, },
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: true, },
        { dataField: "CUST_ITEM_CODE", caption: this.$t("cust_item_code"), allowEditing: true, visible: this.showCol, },
        { dataField: "CUST_ITEM_NAME", caption: this.$t("cust_item_name"), allowEditing: true, visible: this.showCol, },
        { dataField: "CHILD_UOM", caption: this.$t("child_uom"), allowEditing: true, },
        { dataField: "BOM_UOM", caption: this.$t("bom_uom"), allowEditing: true, },
        { dataField: "CONVERT_QTY", caption: this.$t("convert_qty"), allowEditing: true, },
        { dataField: "CONVERT_UOM", caption: this.$t("convert_uom"), allowEditing: true, },
        { dataField: "LOT_QTY", caption: this.$t("lot_qty"), allowEditing: true, },
        { dataField: "NET_QTY", caption: this.$t("net_qty"), allowEditing: true, },
        { dataField: "PROD_QTY", caption: this.$t("prod_qty"), allowEditing: true, },
        { dataField: "NEED_QTY", caption: this.$t("need_qty"), allowEditing: true, },
        { dataField: "LOSS_RATE_1", caption: this.$t("loss_rate_1"), allowEditing: true, },
        { dataField: "CONS_QTY", caption: this.$t("cons_qty"), allowEditing: true, },
        { dataField: "BOM_LOT_QTY", caption: this.$t("bom_lot_qty"), allowEditing: true, },
        { dataField: "BOM_NET_QTY", caption: this.$t("bom_net_qty"), allowEditing: true, },
        { dataField: "BOM_PROD_QTY", caption: this.$t("bom_prod_qty"), allowEditing: true, },
        { dataField: "BOM_NEED_QTY", caption: this.$t("bom_need_qty"), allowEditing: true, },
        { dataField: "LOSS_RATE_2", caption: this.$t("loss_rate_2"), allowEditing: true, },
        { dataField: "BOM_CONS_QTY", caption: this.$t("bom_cons_qty"), allowEditing: true, },
        { dataField: "BOM_STATUS", caption: this.$t("bom_status"), allowEditing: true, },
        { dataField: "CRT_BY", caption: this.$t("crt_by"), allowEditing: true, },
        { dataField: "CRT_DT", caption: this.$t("crt_dt"), allowEditing: true, },
        { dataField: "MAIN", caption: this.$t("main"), allowEditing: true, },
      ];
    },

    initHeaderGrdCurentBom() {
      this.headerGrdCurentBom = [
        { dataField: "LEVEL", caption: this.$t("level"), allowEditing: true, },
        // { dataField: "SEQ", caption: this.$t("seq"), allowEditing: true, },
        { dataField: "WORK_PROCESS", caption: this.$t("work_process"), allowEditing: true, },
        { dataField: "SOURCE_TYPE", caption: this.$t("source_type"), allowEditing: true, },
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: true, },
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: true, },
        { dataField: "CUST_ITEM_CODE", caption: this.$t("cust_item_code"), allowEditing: true, visible: this.showCol, },
        { dataField: "CUST_ITEM_NAME", caption: this.$t("cust_item_name"), allowEditing: true, visible: this.showCol, },
        { dataField: "PARENT_PK", caption: this.$t("parent_pk"), allowEditing: true, },
        { dataField: "PARENT_CODE", caption: this.$t("parent_code"), allowEditing: true, },
        { dataField: "PARENT_NAME", caption: this.$t("parent_name"), allowEditing: true, },
        { dataField: "PARENT_UOM", caption: this.$t("parent_uom"), allowEditing: true, },
        { dataField: "CHILD_PK", caption: this.$t("child_pk"), allowEditing: true, },
        { dataField: "CHILD_CODE", caption: this.$t("child_code"), allowEditing: true, },
        { dataField: "CHILD_NAME", caption: this.$t("child_name"), allowEditing: true, },
        { dataField: "CHILD_UOM", caption: this.$t("child_uom"), allowEditing: true, },
        { dataField: "BOM_UOM", caption: this.$t("bom_uom"), allowEditing: true, },
        { dataField: "CONVERT_QTY", caption: this.$t("convert_qty"), allowEditing: true, },
        { dataField: "CONVERT_UOM", caption: this.$t("convert_uom"), allowEditing: true, },
        { dataField: "LOT_QTY", caption: this.$t("lot_qty"), allowEditing: true, },
        { dataField: "NET_QTY", caption: this.$t("net_qty"), allowEditing: true, },
        { dataField: "PROD_QTY", caption: this.$t("prod_qty"), allowEditing: true, },
        { dataField: "NEED_QTY", caption: this.$t("need_qty"), allowEditing: true, },
        { dataField: "LOSS_RATE_1", caption: this.$t("loss_rate_1"), allowEditing: true, },
        { dataField: "CONS_QTY", caption: this.$t("cons_qty"), allowEditing: true, },
        { dataField: "BOM_LOT_QTY", caption: this.$t("bom_lot_qty"), allowEditing: true, },
        { dataField: "BOM_NET_QTY", caption: this.$t("bom_net_qty"), allowEditing: true, },
        { dataField: "BOM_PROD_QTY", caption: this.$t("bom_prod_qty"), allowEditing: true, },
        { dataField: "BOM_NEED_QTY", caption: this.$t("bom_need_qty"), allowEditing: true, },
        { dataField: "LOSS_RATE_2", caption: this.$t("loss_rate_2"), allowEditing: true, },
        { dataField: "BOM_CONS_QTY", caption: this.$t("bom_cons_qty"), allowEditing: true, },
        { dataField: "BOM_VERSION", caption: this.$t("bom_version"), allowEditing: true, },
        { dataField: "APPROVE_BY", caption: this.$t("approve_by"), allowEditing: true, },
        { dataField: "APPROVE_DT", caption: this.$t("approve_dt"), allowEditing: true, },
        { dataField: "MAIN", caption: this.$t("main"), allowEditing: true, },
      ];
    },
  },
};
</script>
