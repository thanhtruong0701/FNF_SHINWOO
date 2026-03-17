<template>
<v-container fluid class="px-1 pt-1" v-resize="onResize">
  <BaseTabs @tabchanged="tabChanged">
    <BaseTab :name="$t('tree_viewer')">
      <v-row dense>
        <v-col md="4">
          <v-row dense>
            <v-col md="8">
              <BaseSelect :label="$t('item_group')" v-model="itemGroup" :lstData="lstGroupItem" item-text="CODEDESC" item-value="CODEKEY" :text_all="$t('all')" />
            </v-col>
            <v-col md="4">
              <div class="d-flex justify-center">
                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch('grdS')" />
              </div>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="8">
              <BaseInput :label="$t('item')" v-model="txtItem" @keyPressEnter="onSearch('grdS')" />
            </v-col>
            <v-col md="4" class="d-flex justify-center">
              <BaseCheckbox :label="$t('approved')" true-value="Y" false-value="N" v-model="chkboxApprove" />
            </v-col>
          </v-row>

          <v-row dense>
            <v-col md="8">
              <BaseInput :label="$t('version')" v-model="txtVersion" @keyPressEnter="onSearch('grdS')" />
            </v-col>
            <v-col md="4">
              <BaseButton btn_type="icon" :icon_type="isShowHideCols1 ? 'eye_off' : 'eye_on'" :btn_text="
                    isShowHideCols1 ? $t('hide_cols') : $t('show_cols')
                  " @onclick="onShowHideCols1" />
            </v-col>
          </v-row>

          <v-row dense>
            <v-col md="12">
              <DataGridView ref="grdViewSearch" :header="headerGrdSearch" column-resizing-mode="widget" :max_height="limitHeightGrdSearch" select_mode="Single" sel_procedure="LG_SEL_4025020_1" :filter_paras="[ itemGroup, txtItem, chkboxApprove, txtVersion, ]" @cellClickData="onClickCellGrdSearch" />
            </v-col>
          </v-row>
        </v-col>

        <v-col :md="8">
          <!-- ROW 1 -->
          <v-row dense>
            <v-col md="2">
              <b>{{ this.$t("item") }}: {{ this.txtItemCode }}</b>
            </v-col>
            <v-col md="3">
              <b>
                {{ this.txtItemNameShow }}
              </b>
            </v-col>
            <v-col md="2">
              <b>{{ this.$t("bom_uom") }}: {{ this.txtBomUom }}</b>
            </v-col>
            <v-col md="1">
              <b>{{ this.$t("version") }} : {{ this.txtBomVer }}</b>
            </v-col>
            <v-col md="1">
              <b>{{ this.$t("active") }}: {{ this.txtActiveYN }}</b>
            </v-col>
            <v-col md="2">
              <BaseSelect :label="$t('report')" v-model="itemReport" :lstData="lstReport" item-value="VAL2" item-text="NAME" />
            </v-col>
            <v-col md="1" class="d-flex justify-center">
              <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onClick('print_tree')" />
            </v-col>
          </v-row>

          <!--  Alter Grid -->
          <v-row dense>
            <v-col md="12">
              <DataGridView ref="grdViewAlter" :header="headerGrdAlter" column-resizing-mode="widget" :auto_load="false" :max_height="limitHeightGrdAlter" select_mode="Single" sel_procedure="LG_SEL_4025020_2" :filter_paras="[para1, para2, para3]" />
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </BaseTab>
    <BaseTab :name="$t('detail_viewer')">
      <!-- code tab 02 -->
      <v-row dense>
        <v-col md="2">
          <BaseSelect :label="$t('factory')" v-model="itemFactory" :lstData="lstFactory" item-text="FACTORY_ID" item-value="PK" :text_all="$t('all')" />
        </v-col>
        <v-col md="2">
          <BaseSelect :label="$t('item_group')" v-model="itemGroup" :lstData="lstGroupItem" item-text="CODEDESC" item-value="CODEKEY" :text_all="$t('all')" />
        </v-col>
        <v-col md="1" class="d-flex justify-center">
          <BaseCheckbox :label="$t('root')" true-value="Y" false-value="N" v-model="chkboxRoot" />
        </v-col>
        <v-col md="1"> </v-col>
        <v-col md="2">
          <BaseInput :label="$t('prod_item')" v-model="txtProdItem" @keyPressEnter="onSearch('grdD')" />
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('mat_item')" v-model="txtMatItem" @keyPressEnter="onSearch('grdD')" />
        </v-col>
        <v-col md="1" class="d-flex justify-center">
          <BaseCheckbox :label="$t('active')" true-value="Y" false-value="N" v-model="chkboxActive" />
        </v-col>
        <v-col md="1">
          <div class="d-flex justify-center">
            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch('grdD')" />
          </div>
        </v-col>
      </v-row>

      <v-row dense>
        <v-col md="1" class="d-flex justify-center">
          <BaseCheckbox :label="$t('last_version')" true-value="Y" false-value="N" v-model="chkboxLastVersion" />
        </v-col>
        <v-col md="1" class="d-flex justify-center">
          <BaseCheckbox :label="$t('approve')" true-value="Y" false-value="N" v-model="chkboxApprove2" />
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('version')" v-model="txtVersion" @keyPressEnter="onSearch('grdD')" />
        </v-col>
        <v-col md="1">
          <BaseSelect :label="$t('report')" v-model="itemReport2" :lstData="lstReport2" item-value="VAL2" item-text="NAME" />
        </v-col>
        <v-col md="1"></v-col>
        <v-col md="2">
          <BaseDatePicker null v-model="fromDate" :label="$t('from_dt')" />
        </v-col>
        <v-col md="2">
          <BaseDatePicker null v-model="toDate" :label="$t('to_dt')" />
        </v-col>
        <v-col md="1" class="d-flex justify-center"> </v-col>
        <v-col md="1">
          <div class="d-flex justify-center">
            <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onClick('print_detail')" />
          </div>
        </v-col>
      </v-row>

      <!-- grd Detail -->
      <v-row dense class="pt-1">
        <DataGridView ref="grdViewDetail" :header="headerGrdDetail" column-resizing-mode="widget" :auto_load="false" :max_height="limitHeightGrdDetail" select_mode="Single" sel_procedure="LG_SEL_4025020_3" :filter_paras="[ itemFactory, itemGroup, chkboxRoot, txtProdItem, txtMatItem, txtVersion, fromDate, toDate, chkboxActive, chkboxApprove2, chkboxLastVersion, ]"></DataGridView>
      </v-row>
    </BaseTab>
  </BaseTabs>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {},

  data: () => ({
    itemGroup: "",
    lstGroupItem: [],
    txtItem: "",
    txtVersion: "",
    chkboxApprove: "N",
    headerGrdSearch: [],
    headerGrdAlter: [],
    itemReport: "",
    lstReport: [],
    itemReport2: "",
    lstReport2: [],
    txtItemCode: "",
    txtItemName: "",
    txtItemNameShow: '',
    txtBomVer: 0,
    txtBomUom: "",
    txtActiveYN: "",
    para1: "",
    para2: "",
    para3: "",
    isShowHideCols1: false,
    txtBomPK: "",
    itemFactory: "",
    lstFactory: [],
    chkboxRoot: "Y",
    txtProdItem: "",
    txtMatItem: "",
    chkboxActive: "Y",
    chkboxLastVersion: "Y",
    txtVersion: "",
    fromDate: "",
    toDate: "",
    chkboxApprove2: "Y",
    headerGrdDetail: [],
  }),

  async created() {

    await this.getDataList();
    await this.initHeaderGrd();
    await this.initHeaderGrdDetail();
  },

  computed: {
    limitHeightGrdSearch() {
      // return 597;
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.56;
      } else {
        return this.windowHeight * 0.7;
      }
    },

    limitHeightGrdAlter() {
      // return 630;
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.647;
      } else {
        return this.windowHeight * 0.777;
      }
    },

    limitHeightGrdDetail() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.647;
      } else {
        return this.windowHeight * 0.777;
      }
    },

    user: function () {
      return this.$store.getters["auth/user"];
    },
  },

  mounted() {},

  watch: {
    chkboxApprove(val) {
      this.checkHeaderAlter();
      this.cleanGrdTxt();
      this.$refs.grdViewSearch.loadData();
    },
  },
  methods: {
    cleanGrdTxt() {
      this.$refs.grdViewAlter.Clear();
      this.txtItemCode = "";
      this.txtItemName = "";
      this.txtItemNameShow = "";
      this.txtBomVer = "";
      this.txtBomUom = "";
      this.txtActiveYN = "";
    },
    async tabChanged(data) {
      if (data == 1) {
        this.chkboxApprove = "Y";
      } else {
        this.chkboxApprove = "N";
      }
    },
    onClick(action) {
      switch (action) {
        case "print_tree":
          if (!this.$refs.grdViewSearch.selectedDatas.length) {
            this.showNotification("warning", this.$t("PLS_CHOOSE_ONE_DO_TO_PRINT"));
            return;
          }
          this.onReport("01", "xlsx");
          break;
        case "print_detail":
          if (!this.$refs.grdViewDetail.dataList.length) {
            this.showNotification("warning", this.$t("PLS_SEARCH_DO_TO_PRINT"));
            return;
          }
          this.onReport("02", "xlsx");
          break;
      }
    },

    async getDataList() {
      this.lstGroupItem = await this._getItemGroup();
      this.lstReport = await this._getDataList("LG_SEL_4025020_RP", ["REPORT", "TREE"]);
      this.lstReport2 = await this._getDataList("LG_SEL_4025020_RP", ["REPORT", "DETAIL"]);
      this.lstFactory = await this._getDataList("LG_SEL_4025020_RP", ["FACTORY", ""]);
    },

    onSearch(str = "") {
      switch (str) {
        case "grdS":
          this.$refs.grdViewSearch.loadData();
          break;
        case "grdD":
          this.$refs.grdViewDetail.loadData();
          break;
      }
    },
    onClickCellGrdSearch(item) {
      this.txtItemCode = item.ITEM_CODE;
      this.txtItemName = item.ITEM_NAME;
      this.txtItemNameShow = this.txtItemName.length > 28 ? this.txtItemName.slice(0, 27) + '...' : this.txtItemName
      this.txtBomVer = item.BOM_VERSION;
      this.txtBomUom = item.BOM_UOM;
      this.txtActiveYN = item.ACTIVE_YN;
      this.para1 = item.ITEM_PK;
      this.para2 = item.BOM_VERSION;
      this.para3 = this.chkboxApprove;
      this.$refs.grdViewAlter.loadData();
      this.txtBomPK = item.TLG_BOM_PK;
    },

    async onReport(type, report_type) {
      let report = null;
      switch (type) {
        case "01":
          report = "rpt_4025020_01";
          try {
            this._ExcelSaveAs(await this.$axios.$get('/dso/makereport', {
              responseType: "blob",
              params: {
                template: "report/40/25/" + report + ".xlsx",
                excel: JSON.stringify([{
                  sheet: 1,
                  insertRange: [{
                    range: "E3:H3",
                    proc: "LG_RPT_4025020_01_1",
                    params: [this.txtItemCode, this.txtItemName, this.txtBomUom, ]
                  }, ],
                  insertRows: [{
                    startRow: 6,
                    proc: "LG_RPT_4025020_01_2",
                    params: [this.$refs.grdViewSearch.selectedDatas[0].TLG_DO_BO_BOM_PK, this.$refs.grdViewSearch.selectedDatas[0].BOM_VERSION, ]
                  }],
                }]),
                convert: report_type
              }
            }), report + "." + report_type);
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          break;
        case "02":
          report = "rpt_4025020_02";
          try {
            this._ExcelSaveAs(await this.$axios.$get('/dso/makereport', {
              responseType: "blob",
              params: {
                template: "report/40/25/" + report + ".xlsx",
                excel: JSON.stringify([{
                  sheet: 1,
                  insertRange: [{
                    range: "AB1:AB1",
                    proc: "LG_RPT_4025020_02_1",
                    params: ['para']
                  }, ],
                  insertRows: [{
                    startRow: 3,
                    proc: "LG_RPT_4025020_02_2",
                    params: [this.itemFactory, this.itemGroup, this.chkboxRoot, this.txtProdItem, this.txtMatItem, this.txtVersion, this.fromDate, this.toDate, this.chkboxActive, this.chkboxApprove2, this.chkboxLastVersion]
                  }],
                }]),
                convert: report_type
              }
            }), report + "." + report_type);
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          break;
      }
    },

    onShowHideCols1() {
      this.isShowHideCols1 = !this.isShowHideCols1;
      this.initHeaderGrd();
    },

    checkHeaderAlter() {
      if (this.chkboxApprove === "N") {
        this.headerGrdAlter = [
          { dataField: "T_LEVEL", caption: this.$t("t_level"), allowEditing: false, visible: true, },
          { dataField: "SEQ", caption: this.$t("seq"), allowEditing: false, visible: true, },
          { dataField: "WP_NAME", caption: this.$t("wp_name"), allowEditing: false, visible: true, },
          { dataField: "SOURCING_TYPE", caption: this.$t("sourcing_type"), allowEditing: false, visible: true, },
          { dataField: "PARENT_ITEM_PK", caption: this.$t("parent_item_pk"), allowEditing: false, visible: false, },
          { dataField: "PARENT_ITEM_CODE", caption: this.$t("parent_item_code"), allowEditing: false, visible: false, },
          { dataField: "PARENT_ITEM_NAME", caption: this.$t("parent_item_name"), allowEditing: false, visible: false, },
          { dataField: "PARENT_ITEM_UOM", caption: this.$t("parent_item_uom"), allowEditing: false, visible: false, },
          { dataField: "ITEM_PK", caption: this.$t("item_pk"), allowEditing: false, visible: false, },
          { dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: false, visible: true, },
          { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false, visible: true, },
          { dataField: "CUST_ITEM_CODE", caption: this.$t("cust_item_code"), allowEditing: false, visible: this.isShowHideCols1, },
          { dataField: "CUST_ITEM_NAME", caption: this.$t("cust_item_name"), allowEditing: false, visible: this.isShowHideCols1, },
          { dataField: "ITEM_UOM", caption: this.$t("item_uom"), allowEditing: false, visible: true, },
          { dataField: "LOT_QTY_RATE", caption: this.$t("lot_qty_rate"), allowEditing: false, visible: true, formatFloat: 6, dataType: "number", },
          { dataField: "NET_QTY_RATE", caption: this.$t("net_qty_rate"), allowEditing: false, visible: true, formatFloat: 6, dataType: "number", },
          { dataField: "PROD_QTY_RATE", caption: this.$t("prod_qty_rate"), allowEditing: false, visible: true, formatFloat: 6, dataType: "number", },
          { dataField: "NEED_QTY_RATE", caption: this.$t("need_qty_rate"), allowEditing: false, visible: true, formatFloat: 6, dataType: "number", },
          { dataField: "LOSS_RATE", caption: this.$t("loss_rate"), allowEditing: false, visible: true, formatFloat: 2, dataType: "number", },
          { dataField: "CONS_QTY_RATE", caption: this.$t("cons_qty_rate"), allowEditing: false, visible: true, formatFloat: 6, dataType: "number", },
          { dataField: "LOT_QTY", caption: this.$t("lot_qty"), allowEditing: false, visible: false, },
          { dataField: "NET_QTY", caption: this.$t("net_qty"), allowEditing: false, visible: false, },
          { dataField: "PROD_QTY", caption: this.$t("prod_qty"), allowEditing: false, visible: false, },
          { dataField: "NEED_QTY", caption: this.$t("need_qty"), allowEditing: false, visible: false, },
          { dataField: "LOSS_RATE_1", caption: this.$t("loss_rate_1"), allowEditing: false, visible: false, },
          { dataField: "CONS_QTY", caption: this.$t("cons_qty"), allowEditing: false, visible: false, },
          { dataField: "CRT_BY", caption: this.$t("crt_by"), allowEditing: false, visible: false, },
          { dataField: "CRT_DT", caption: this.$t("crt_dt"), allowEditing: false, visible: false, dataType: "date", },
          { dataField: "DESCRIPTION", caption: this.$t("remark"), allowEditing: false, visible: true, },
        ];
      } else {
        this.headerGrdAlter = [
          { dataField: "T_LEVEL", caption: this.$t("t_level"), allowEditing: false, visible: true, },
          { dataField: "SEQ", caption: this.$t("seq"), allowEditing: false, visible: true, },
          { dataField: "WP_NAME", caption: this.$t("wp_name"), allowEditing: false, visible: true, },
          { dataField: "SOURCING_TYPE", caption: this.$t("sourcing_type"), allowEditing: false, visible: true, },
          { dataField: "PARENT_ITEM_PK", caption: this.$t("parent_item_pk"), allowEditing: false, visible: false, },
          { dataField: "PARENT_ITEM_CODE", caption: this.$t("parent_item_code"), allowEditing: false, visible: false, },
          { dataField: "PARENT_ITEM_NAME", caption: this.$t("parent_item_name"), allowEditing: false, visible: false, },
          { dataField: "PARENT_ITEM_UOM", caption: this.$t("parent_item_uom"), allowEditing: false, visible: false, },
          { dataField: "ITEM_PK", caption: this.$t("item_pk"), allowEditing: false, visible: false, },
          { dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: false, visible: true, },
          { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false, visible: true, },
          { dataField: "CUST_ITEM_CODE", caption: this.$t("cust_item_code"), allowEditing: false, visible: this.isShowHideCols1, },
          { dataField: "CUST_ITEM_NAME", caption: this.$t("cust_item_name"), allowEditing: false, visible: this.isShowHideCols1, },
          { dataField: "ITEM_UOM", caption: this.$t("item_uom"), allowEditing: false, visible: true, },
          { dataField: "LEVEL_1", caption: this.$t("level_1"), allowEditing: false, visible: false, },
          { dataField: "LEVEL_2", caption: this.$t("level_2"), allowEditing: false, visible: false, },
          { dataField: "LEVEL_3", caption: this.$t("level_3"), allowEditing: false, visible: false, },
          { dataField: "LOT_QTY", caption: this.$t("lot_qty"), allowEditing: false, visible: true, formatFloat: 6, dataType: "number", },
          { dataField: "NET_QTY", caption: this.$t("net_qty"), allowEditing: false, visible: true, formatFloat: 6, dataType: "number", },
          { dataField: "PROD_QTY", caption: this.$t("prod_qty"), allowEditing: false, visible: true, formatFloat: 6, dataType: "number", },
          { dataField: "NEED_QTY", caption: this.$t("need_qty"), allowEditing: false, visible: true, formatFloat: 6, dataType: "number", },
          { dataField: "LOSS_RATE", caption: this.$t("loss_rate"), allowEditing: false, visible: true, formatFloat: 2, dataType: "number", },
          { dataField: "CONS_QTY", caption: this.$t("cons_qty"), allowEditing: false, visible: true, formatFloat: 6, dataType: "number", },
          { dataField: "BOM_LOT_QTY", caption: this.$t("bom_lot_qty"), allowEditing: false, visible: false, },
          { dataField: "BOM_NET_QTY", caption: this.$t("bom_net_qty"), allowEditing: false, visible: false, },
          { dataField: "BOM_PROD_QTY", caption: this.$t("bom_prod_qty"), allowEditing: false, visible: false, },
          { dataField: "BOM_NEED_QTY", caption: this.$t("bom_need_qty"), allowEditing: false, visible: false, },
          { dataField: "LOSS_RATE_1", caption: this.$t("loss_rate_1"), allowEditing: false, visible: false, },
          { dataField: "BOM_CONS_QTY", caption: this.$t("bom_cons_qty"), allowEditing: false, visible: false, },
          { dataField: "CREATE_BY", caption: this.$t("create_by"), allowEditing: false, visible: false, },
          { dataField: "CREATE_DT", caption: this.$t("create_dt"), allowEditing: false, visible: false, dataType: "date", },
          { dataField: "APPROVE_BY", caption: this.$t("approve_by"), allowEditing: false, visible: false, },
          { dataField: "APPROVE_DT", caption: this.$t("approve_dt"), allowEditing: false, visible: false, dataType: "date", },
          { dataField: "DESCRIPTION", caption: this.$t("description"), allowEditing: false, visible: true, },
        ];
      }
    },
    initHeaderGrd() {
      this.headerGrdSearch = [
        { dataField: "TLG_DO_BO_BOM_PK", caption: this.$t("tlg_do_bo_bom_pk"), allowEditing: false, visible: false, },
        { dataField: "ITEM_PK", caption: this.$t("item_pk"), allowEditing: false, visible: false, },
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: false, },
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false, },
        { dataField: "CUST_ITEM_CODE", caption: this.$t("cust_item_code"), allowEditing: false, visible: this.isShowHideCols1, },
        { dataField: "CUST_ITEM_NAME", caption: this.$t("cust_item_name"), allowEditing: false, visible: this.isShowHideCols1, },
        { dataField: "UOM", caption: this.$t("uom"), allowEditing: false, },
        { dataField: "BOM_UOM", caption: this.$t("bom_uom"), allowEditing: false, },
        { dataField: "CONVERT_QTY", caption: this.$t("convert_qty"), allowEditing: false, visible: false, },
        { dataField: "CONVERT_UOM", caption: this.$t("convert_uom"), allowEditing: false, visible: false, },
        { dataField: "BOM_VERSION", caption: this.$t("bom_version"), allowEditing: false, },
        { dataField: "BOM_NAME", caption: this.$t("bom_name"), allowEditing: false, },
        { dataField: "BOM_TYPE", caption: this.$t("bom_type"), allowEditing: false, },
        { dataField: "ACTIVE_YN", caption: this.$t("active_yn"), allowEditing: false, },
        { dataField: "APPLY_FORM", caption: this.$t("apply_form"), allowEditing: false, },
        { dataField: "APPLY_TO", caption: this.$t("apply_to"), allowEditing: false, },
      ];
      this.checkHeaderAlter();
    },
    initHeaderGrdDetail() {
      this.headerGrdDetail = [
        { dataField: "PARENT_ITEM_PK", caption: this.$t("parent_item_pk"), allowEditing: false, visible: false, },
        { dataField: "P_ITEM_CODE", caption: this.$t("p_item_code"), allowEditing: false, visible: true, },
        { dataField: "P_ITEM_NAME", caption: this.$t("p_item_name"), allowEditing: false, visible: true, },
        { dataField: "P_CUST_ITEM_CODE", caption: this.$t("p_cust_item_code"), allowEditing: false, visible: false, },
        { dataField: "P_CUST_ITEM_NAME", caption: this.$t("p_cust_item_name"), allowEditing: false, visible: false, },
        { dataField: "P_ITEM_UOM", caption: this.$t("p_item_uom"), allowEditing: false, visible: true, },
        { dataField: "BOM_UOM", caption: this.$t("bom_uom"), allowEditing: false, visible: false, },
        { dataField: "SOURCING_TYPE", caption: this.$t("sourcing_type"), allowEditing: false, visible: true, },
        { dataField: "WP_NAME", caption: this.$t("wp_name"), allowEditing: false, visible: false, },
        { dataField: "P_LEVEL", caption: this.$t("p_level"), allowEditing: false, visible: true, },
        { dataField: "ITEM_PK", caption: this.$t("item_pk"), allowEditing: false, visible: false, },
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: false, visible: true, },
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false, visible: true, },
        { dataField: "CUST_ITEM_CODE", caption: this.$t("cust_item_code"), allowEditing: false, visible: false, },
        { dataField: "CUST_ITEM_NAME", caption: this.$t("cust_item_name"), allowEditing: false, visible: false, },
        { dataField: "ITEM_UOM", caption: this.$t("item_uom"), allowEditing: false, visible: true, },
        { dataField: "LOT_QTY", caption: this.$t("lot_qty"), allowEditing: false, visible: true, formatFloat: 2, dataType: "number", },
        { dataField: "NET_WEIGHT", caption: this.$t("net_weight"), allowEditing: false, visible: true, formatFloat: 6, dataType: "number", },
        { dataField: "BY_PROD_QTY", caption: this.$t("by_prod_qty"), allowEditing: false, visible: true, formatFloat: 6, dataType: "number", },
        { dataField: "NEED_QTY", caption: this.$t("need_qty"), allowEditing: false, visible: true, formatFloat: 6, dataType: "number", },
        { dataField: "LOSS_RATE", caption: this.$t("loss_rate"), allowEditing: false, visible: true, formatFloat: 2, dataType: "number", },
        { dataField: "CONS_QTY", caption: this.$t("cons_qty"), allowEditing: false, visible: true, formatFloat: 6, dataType: "number", },
        { dataField: "BOM_VERSION", caption: this.$t("bom_version"), allowEditing: false, visible: true, },
        { dataField: "ACTIVE_FLAG", caption: this.$t("active_flag"), allowEditing: false, visible: true, cellTemplate: "checkbox", },
        { dataField: "APPLY_FROM", caption: this.$t("apply_from"), allowEditing: false, visible: true, },
        { dataField: "APPLY_TO", caption: this.$t("apply_to"), allowEditing: false, visible: true, },
        { dataField: "ROOT_PK", caption: this.$t("root_pk"), allowEditing: false, visible: false, },
        { dataField: "DESCRIPTION", caption: this.$t("remark"), allowEditing: false, visible: true, },
      ];
    },
  },
};
</script>
