<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
    <v-col md="2">
      <BaseSelect item-value="CODEKEY" item-text="CODEDESC" :label="$t('item_group')" :lstData="lstGrpItem" v-model="itemGrpItem" :text_all="$t('all')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('item_code_or_name')" v-model="txtItem" @keyPressEnter="onClick('search')" />
    </v-col>
    <v-col md="4">
      <v-row dense>
        <BaseCheckbox :label="$t('stock_in')" v-model="chkStockIn" true-value="Y" false-value="N" />
        <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="setStockIn" />
        <v-spacer></v-spacer>
        <BaseCheckbox :label="$t('expired_date')" v-model="chkExpired" true-value="Y" false-value="N" />
        <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="setExpired" />
        <v-spacer></v-spacer>
        <BaseInput :label="$t('expired_date_peroid')" number v-model="txtExpiredPeroid" @keyPressEnter="onClick('search')" />
        <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="setDatePeroid" />
      </v-row>
    </v-col>
    <v-col md="4">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('search')" />
        <BaseButton icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onClick('add')" />
        <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick('delete')" />
        <BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onClick('undelete')" />
        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick('save')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView column-resizing-mode="widget" ref="grdS" :setting="true" :multiselect="true" :height="heightGrdS" :header="headerGrdS" sel_procedure="LG_SEL_9620071_1_NOCACHE" :filter_paras="[this.itemGrpItem, this.txtItem]" upd_procedure="LG_UPD_9620071_1" :update_paras="paraUpdGrdS">
    </BaseGridView>
  </v-row>

  <confirmDialog ref="confirmDialog01" @onConfirm="onConfirm"></confirmDialog>

  <freeItemDialog ref="freeItemDialog01" @callBackData="receiveDataFID01"></freeItemDialog>
</v-container>
</template>

<script>
import confirmDialog from "@/components/dialog/ConfirmDialog";
import freeItemDialog from "@/components/dialog/FreeItemDialog";

export default {
  layout: "default",
  middleware: "user",

  components: {
    confirmDialog,
    freeItemDialog,
  },
  data: () => ({
    lstTypeDateExpired: [{
        CODE: "NOE",
        NAME: "No Expire",
      },
      {
        CODE: "DAY",
        NAME: "Day",
      },
      {
        CODE: "MON",
        NAME: "Month",
      },
      {
        CODE: "YEA",
        NAME: "Year",
      },
    ],
    paraUpdGrdS: [
      "PK",
      "TLG_IT_ITEM_PK",
      "STOCK_IN_INSP_YN",
      "STOCK_IN_INSP_FR",
      "STOCK_IN_INSP_TO",
      "EXPIRE_DATE_YN",
      "EXPIRE_DATE_TYPE",
      "EXPIRE_DATE_PERIOD",
      "EXPIRE_DATE_FR",
      "EXPIRE_DATE_TO",
    ],
    txtItem: "",
    itemGrpItem: "",
    lstGrpItem: [],
    itemSTItem: "",
    lstSTItem: [],
    chkStockIn: "N",
    chkExpired: "N",
    txtExpiredPeroid: null,
    headerGrdS: [],
  }),
  async created() {
    await this.getDataList();
    await this.initHeader();
  },

  watch: {},

  mounted() {},
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdS() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.8;
      }
    },
  },
  methods: {
    receiveDataFID01(data) {
      data.forEach(ee1 => {
        const randPK = Math.random() * 1000000;
        let insertRow = {};
        insertRow.PK = randPK;
        insertRow.SEQ = "";
        insertRow.GRP_NM = ee1.ITEMGRP_NAME;
        insertRow.TLG_IT_ITEM_PK = ee1.TLG_IT_ITEM_PK;
        insertRow.ITEM_CODE = ee1.ITEM_CODE;
        insertRow.ITEM_NAME = ee1.ITEM_NAME;
        insertRow.STOCK_IN_INSP_YN = "N";
        insertRow.STOCK_IN_INSP_FR = "";
        insertRow.STOCK_IN_INSP_TO = "";
        insertRow.EXPIRE_DATE_YN = "N";
        insertRow.EXPIRE_DATE_TYPE = "NOE";
        insertRow.EXPIRE_DATE_PERIOD = "";
        insertRow.EXPIRE_DATE_FR = "";
        insertRow.EXPIRE_DATE_TO = "";
        this.$refs.grdS.addRowStruct(insertRow);
      });

    },
    onConfirm() {
      this.$refs.grdS.saveData();
      this.chkStockIn = "N";
      this.chkExpired = "N";
      this.txtExpiredPeroid = null;
    },
    async getDataList() {
      this.lstGrpItem = await this._getItemGroup(this.user.TCO_COMPANY_PK);
      const dso = {
        type: "list",
        selpro: "SYS_GET_STITEM_GROUP",
        para: [this.user.TCO_COMPANY_PK],
      };
      const resSTItem = await this._dsoCall(dso, "select", false);
      if (resSTItem) {
        this.lstSTItem = resSTItem;
      }
    },
    setDatePeroid() {
      this.$refs.grdS.setValueColumn(
        "EXPIRE_DATE_PERIOD",
        this.txtExpiredPeroid,
        true
      );
    },
    setExpired() {
      this.$refs.grdS.setValueColumn("EXPIRE_DATE_YN", this.chkExpired, true);
    },
    setStockIn() {
      this.$refs.grdS.setValueColumn("STOCK_IN_INSP_YN", this.chkStockIn, true);
    },
    onClick(obj) {
      switch (obj) {
        case "search":
          this.$refs.grdS.loadData();
          break;
        case "add":
          this.$refs.freeItemDialog01.dialogIsShow = true;
          break;
        case "delete":
          this.$refs.grdS.deleteRows();
          break;
        case "undelete":
          this.$refs.grdS.unDeleteRows();
          break;
        case "save":
          this.$refs.confirmDialog01.showConfirm(
            this.$t("do_you_want_to_save?")
          );
          break;
      }
    },
    initHeader() {
      this.headerGrdS = [{
          dataField: "PK",
          caption: this.$t("PK"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "SEQ",
          caption: this.$t("seq"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "GRP_NM",
          caption: this.$t("grp_nm"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "TLG_IT_ITEM_PK",
          caption: this.$t("tlg_it_item_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "STOCK_IN_INSP_YN",
          caption: this.$t("stock_in_insp_yn"),
          width: 120,
          allowEditing: true,
          hidden: false,
          dataType: "checkbox",
        },
        {
          dataField: "STOCK_IN_INSP_FR",
          caption: this.$t("stock_in_insp_fr"),
          width: 80,
          allowEditing: true,
          hidden: false,
          dataType: "date",
        },
        {
          dataField: "STOCK_IN_INSP_TO",
          caption: this.$t("stock_in_insp_to"),
          width: 80,
          allowEditing: true,
          hidden: false,
          dataType: "date",
        },
        {
          dataField: "EXPIRE_DATE_YN",
          caption: this.$t("expire_date_yn"),
          width: 120,
          allowEditing: true,
          hidden: false,
          dataType: "checkbox",
        },
        {
          dataField: "EXPIRE_DATE_TYPE",
          caption: this.$t("expire_date_type"),
          width: 120,
          allowEditing: true,
          hidden: false,
          lookup: {
            dataSource: this.lstTypeDateExpired,
            displayExpr: "NAME",
            valueExpr: "CODE",
          },
        },
        {
          dataField: "EXPIRE_DATE_PERIOD",
          caption: this.$t("expire_date_period"),
          width: 80,
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "EXPIRE_DATE_FR",
          caption: this.$t("expire_date_fr"),
          width: 120,
          allowEditing: true,
          hidden: false,
          dataType: "date",
        },
        {
          dataField: "EXPIRE_DATE_TO",
          caption: this.$t("expire_date_to"),
          width: 120,
          allowEditing: true,
          hidden: false,
          dataType: "date",
        },
      ];
    },
  },
};
</script>
