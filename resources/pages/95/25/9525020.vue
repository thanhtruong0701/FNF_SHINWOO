<template>
  <v-container fluid v-resize="onResize">
    <v-row dense>
      <v-col md="2">
        <BaseSelect
          :label="$t('dept')"
          v-model="itemDept"
          :lstData="lstDept"
          item-text="DEPT_NAME"
          item-value="PK"
          :text_all="$t('all')"
        />
      </v-col>
      <v-col md="2">
        <BaseSelect
          :label="$t('item_group')"
          v-model="itemGrp"
          :lstData="lstGrp"
          item-text="GRP_NM"
          item-value="PK"
          :text_all="$t('all')"
        />
      </v-col>
      <v-col md="1"> </v-col>
      <v-col md="1">
        <BaseDatePicker v-model="txtFromDate" :label="$t('from_date')" today />
      </v-col>
      <v-col md="1">
        <BaseDatePicker v-model="txtToDate" :label="$t('to_date')" today />
      </v-col>
      <v-col md="5"></v-col>
    </v-row>
    <v-row dense>
      <v-col md="1">
        <div class="d-flex justify-center">
          <BaseButton
            :btn_text="$t('item_list')"
            @onclick="onClick('item_list')"
          />
        </div>
      </v-col>
      <v-col md="1">
        <BaseInput
          :label="$t('item_code')"
          v-model="txtItemCode"
          @keyPressEnter="onClick('search')"
        />
      </v-col>
      <v-col md="2">
        <BaseInput
          :label="$t('item_name')"
          v-model="txtItemName"
          @keyPressEnter="onClick('search')"
        />
      </v-col>
      <v-col md="1">
        <v-row dense>
          <v-col md="6">
            <BaseButton
              btn_type="icon"
              icon_type="clear"
              @onclick="onClick('clear')"
            />
          </v-col>
          <v-col md="6"></v-col>
        </v-row>
      </v-col>
      <v-col md="2">
        <BaseInput
          :label="$t('asset_serial_number')"
          v-model="txtAsSeNu"
          @keyPressEnter="onClick('search')"
        />
      </v-col>
      <v-col md="2">
        <BaseSelect
          :label="$t('status')"
          v-model="itemStatus"
          :lstData="lstStatus"
          item-text="CODE_NM"
          item-value="CODE"
          :text_all="$t('all')"
        />
      </v-col>
    </v-row>
    <v-row dense>
      <v-col md="2">
        <BaseSelect
          :label="$t('project')"
          v-model="itemProject"
          :lstData="lstProject"
          item-text="NAME"
          item-value="PK"
          :text_all="$t('all')"
        />
      </v-col>
      <v-col md="2">
        <BaseSelect
          :label="$t('location')"
          v-model="itemLocation"
          :lstData="lstLocation"
          item-text="CODE_NM"
          item-value="CODE"
          :text_all="$t('all')"
        />
      </v-col>
      <v-col md="1"> </v-col>
      <v-col md="2">
        <BaseInput
          :label="$t('sub_asset')"
          v-model="txtSubAsset"
          @keyPressEnter="onClick('search')"
        />
      </v-col>
      <v-col md="2">
        <BaseInput
          :label="$t('voucher_no')"
          v-model="txtVoucherNo"
          @keyPressEnter="onClick('search')"
        />
      </v-col>
      <v-col md="1"> </v-col>
      <v-col md="2">
        <div class="d-flex justify-center">
          <BaseButton
            icon_type="search"
            :btn_text="$t('search')"
            @onclick="onClick('search')"
          />
          <BaseButton
            icon_type="excel"
            :btn_text="$t('excel')"
            @onclick="onReport"
          />
        </div>
      </v-col>
    </v-row>
    <v-row dense>
      <BaseGridView
        ref="grdD"
        :setting="true"
        :multiselect="true"
        :height="heightGrdD"
        :header="headerGrdD"
        :showaggregates="true"
        :showstatusbar="true"
        sel_procedure="LG_SEL_9520020_NOCACHE"
        :filter_paras="[
          this.itemDept,
          this.txtItemPK,
          this.txtAsSeNu,
          this.itemGrp,
          this.txtFromDate,
          this.txtToDate,
          this.itemStatus,
          this.itemProject,
          this.itemLocation,
          this.txtSubAsset,
          this.txtVoucherNo,
        ]"
        @cellDblClick="onDbClickCellGrdD"
      >
      </BaseGridView>
    </v-row>
    <dialogDetailAsset ref="dialogDetailAsset" :txtAssetPK="txtAssetPK">
    </dialogDetailAsset>
  </v-container>
</template>

<script>
import dialogDetailAsset from "@/pages/95/25/9525020_POPUP_1";

export default {
  layout: "default",
  middleware: "user",

  components: { dialogDetailAsset },
  data: () => ({
    itemDept: "",
    lstDept: [],
    itemGrp: "",
    lstGrp: [],
    txtFromDate: "",
    txtToDate: "",
    txtItemPK: "",
    txtItemCode: "",
    txtItemName: "",
    txtAsSeNu: "",
    itemStatus: "",
    lstStatus: [],
    itemProject: "",
    lstProject: [],
    itemLocation: "",
    lstLocation: [],
    txtSubAsset: "",
    txtVoucherNo: "",
    headerGrdD: [],
    txtAssetPK: 0,
  }),
  async created() {
    await this.getDataList();
    this.initHeader();
  },
  mounted() {},
  watch: {},
  computed: {
    user: function () {
      return this.$store.getters["auth/user"];
    },
    heightGrdD() {
      return this.windowHeight - 260;
    },
  },
  methods: {
    async onReport() {
      let excel = [
        {
          sheet: 1,
          insertRange: [
            {
              range: "A1:M2",
              proc: "LG_RPT_9520020_1_NOCACHE",
              params: [this.itemDept, this.txtFromDate, this.txtToDate],
            },
          ],
          insertRows: [
            {
              startRow: 4,
              proc: "LG_SEL_9520020_NOCACHE",
              params: [
                this.itemDept,
                this.txtItemPK,
                this.txtAsSeNu,
                this.itemGrp,
                this.txtFromDate,
                this.txtToDate,
                this.itemStatus,
                this.itemProject,
                this.itemLocation,
                this.txtSubAsset,
                this.txtVoucherNo,
              ],
            },
          ],
        },
      ];
      const res = await this.$axios.$get("/dso/makereport", {
        responseType: "blob",
        params: {
          template: "report/95/20/rpt_9520020_01.xlsx",
          excel: JSON.stringify(excel),
          convert: "xlsx",
        },
      });
      if (res) {
        this._ExcelSaveAs(res, "rpt_9520020_01.xlsx");
      } else {
        this.showNotification(
          "danger",
          this.$t("fail_to_export_report"),
          "",
          4000
        );
      }
    },
    onDbClickCellGrdD(row) {
      this.txtAssetPK = row.data.ASSET_PK;
      this.$refs.dialogDetailAsset.dialogIsShow = true;
    },
    onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdD.loadData();
          break;
      }
    },
    async getDataList() {
      const resDept = await this._getDataList(
        "LG_SEL_9520020_ALL_SELBOX_NOCACHE",
        ["1"]
      );
      if (resDept.length > 0) {
        this.lstDept = resDept;
      }
      const resGrp = await this._getDataList(
        "LG_SEL_9520020_ALL_SELBOX_NOCACHE",
        ["2"]
      );
      if (resGrp.length > 0) {
        this.lstGrp = resGrp;
      }
      const resStatus = await this._getDataList(
        "LG_SEL_9520020_ALL_SELBOX_NOCACHE",
        ["3"]
      );
      if (resStatus.length > 0) {
        this.lstStatus = resStatus;
      }
      const resProject = await this._getDataList(
        "LG_SEL_9520020_ALL_SELBOX_NOCACHE",
        ["4"]
      );
      if (resProject.length > 0) {
        this.lstProject = resProject;
      }
      const resLocation = await this._getDataList(
        "LG_SEL_9520020_ALL_SELBOX_NOCACHE",
        ["5"]
      );
      if (resLocation.length > 0) {
        this.lstLocation = resLocation;
      }
    },
    async initHeader() {
      this.headerGrdD = [
        {
          dataField: "STATUS",
          caption: this.$t("status"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "GROUP_PK",
          caption: this.$t("group_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "GROUP_NM",
          caption: this.$t("group_nm"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ITEM_PK",
          caption: this.$t("item_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ASSET_PK",
          caption: this.$t("asset_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "ASSET_CODE",
          caption: this.$t("asset_code"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ASSET_NAME",
          caption: this.$t("asset_name"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "UOM",
          caption: this.$t("uom"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "MA_QTY",
          caption: this.$t("ma_qty"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "ASSET_DES",
          caption: this.$t("size"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ORIGIN",
          caption: this.$t("origin"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "WARRANTY_TO_DT",
          caption: this.$t("warranty_expiry"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "START_DATE",
          caption: this.$t("start_date"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "DEPT_NAME",
          caption: this.$t("department"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "PROJECT",
          caption: this.$t("project"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "LOCATION",
          caption: this.$t("location"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "VOUCHER_NO",
          caption: this.$t("voucher_no"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "CHARGER_PK",
          caption: this.$t("charger_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "CHARGER_NAME",
          caption: this.$t("charger_name"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "REGISTER_DT",
          caption: this.$t("register_date"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "BUY_DATE",
          caption: this.$t("buy_date"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "START_DATE_1",
          caption: this.$t("start_date"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "END_DATE",
          caption: this.$t("end_date"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ASSET_AMOUNT",
          caption: this.$t("amount"),
          width: 120,
          allowEditing: false,
          hidden: false,
          summaryType: "sum",
        },
        {
          dataField: "ASSET_SERIAL_NUMBER",
          caption: this.$t("serial"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ASSET_MODEL",
          caption: this.$t("asset_model"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "BRAND",
          caption: this.$t("brand"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ASSET_TYPE",
          caption: this.$t("asset_type"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ASSET_YN",
          caption: this.$t("asset_pic"),
          width: 120,
          allowEditing: false,
          hidden: true,
          dataType: "checkbox",
        },
        {
          dataField: "LABEL_YN",
          caption: this.$t("label_pic"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "CHECKING_DATE",
          caption: this.$t("check_dt"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "CHECKING_STATUS",
          caption: this.$t("check_status"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "CHECKER",
          caption: this.$t("checker"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("remark"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },

        //  {
        //     dataField: "SEQ",
        //     caption: this.$t("seq"),
        //     dataType: "date",
        //     width: 120,
        //     allowEditing: false,
        //     hidden: true,
        //     lookup: {
        //       dataSource: this.lstST,
        //       displayExpr: "NAME",
        //       valueExpr: "CODE",
        //     },
        //     formatFloat: 2,
        //     dataType: "number",
        //   },
      ];
    },
  },
};
</script>
/*  */
