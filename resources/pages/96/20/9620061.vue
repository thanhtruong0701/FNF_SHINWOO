<template>
<v-container fluid class="px-0 pt-0">
  <v-row dense>
    <v-col md="3">
      <BaseInput :label="$t('item')" v-model="txtItemName" readonly>
        <template v-slot:append>
          <BaseButton icon_type="find" onlyIcon @onclick="onShowItem()" />
          <BaseButton icon_type="clear" onlyIcon @onclick="
                (txtItemPK = ''), (txtItemName = ''), (txtItemCode = '')
              " />
        </template>
      </BaseInput>
    </v-col>
    <v-col md="2">
      <BaseSelect item-value="PK" item-text="TYPE_NM" :label="$t('inspection_type')" :lstData="lstInputType01" v-model="itemInputType01" :text_all="$t('all')" />
    </v-col>
    <v-col md="1">
      <BaseDatePicker :label="$t('date')" v-model="txtCurrDate" />
    </v-col>
    <v-col md="3">
      <v-btn icon tile :color="currentTheme" @click="onSearch">
        <v-icon>mdi-magnify</v-icon>
      </v-btn>
      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onAdd">
        <v-icon>mdi-plus-thick</v-icon>
      </v-btn>
      <v-btn icon tile color="error" :disabled="isProcessing" @click="onDelete">
        <v-icon>mdi-delete</v-icon>
      </v-btn>
      <v-btn icon tile color="currentTheme" :disabled="isProcessing" @click="onUnDelete">
        <v-icon>mdi-refresh</v-icon>
      </v-btn>
      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="confirmSave">
        <v-icon>mdi-content-save</v-icon>
      </v-btn>
    </v-col>
  </v-row>

  <v-row align="center" justify="center">
    <v-col cols="12" class="py-0">
      <v-card outlined tile v-resize="onResize">
        <DataGridView column-resizing-mode="widget" ref="grdS" :header="headerGrdS" select_mode="Single" :auto_load="false" :max_height="heightGrdS" sel_procedure="" :filter_paras="[]" @row-updated="rowUpdated" />
      </v-card>
    </v-col>
  </v-row>

  <freeItemDialog ref="freeItemDialog01" @callBackData="receiveDataFID01"></freeItemDialog>
  <freeItemDialog ref="freeItemDialog02" @callBackData="receiveDataFID02"></freeItemDialog>
  <confirmDialog ref="confirmDialog" @onConfirm="saveGrid"></confirmDialog>
</v-container>
</template>

<script>
import confirmDialog from "@/components/dialog/ConfirmDialog";
import freeItemDialog from "@/components/dialog/KpxFreeItemDialog";

export default {
  layout: "default",
  middleware: "user",

  components: {
    freeItemDialog,
    confirmDialog,
  },

  data: () => ({
    txtCurrDate: "",
    lstContent: [],
    lstMethod: [],
    lstUOM: [],
    lstInputType01: [],
    lstInputType02: [],
    itemInputType01: "",
    lstInsType02: [],
    txtItemPK: "",
    txtItemName: "",
    txtItemCode: "",
    headerGrdS: [],
    paraUpdGrdS: [
      "PK",
      "TLG_IT_ITEM_PK",
      "INS_TYPE_PK",
      "TLG_PROPERTY_SPEC_PK_METHOD",
      "TLG_PROPERTY_SPEC_PK_UOM",
      "TLG_PROPERTY_SPEC_PK_CONTENT",
      "ACTIVE_YN",
      "APPLY_DATE_FR",
      "APPLY_DATE_TO",
      "DATA_TYPE",
      "MIN",
      "MAX",
      "REFERENCE",
      "SEQ",
    ],
  }),

  computed: {
    heightGrdS() {
      return this.windowHeight * 0.78;
    },
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {},

  methods: {
    rowUpdated(row, colName) {
      if (colName == "MIN" || colName == "MAX") {
        const item = row.data
        // const regex = new RegExp(/^\d*\.?\d*$/);
        const regex = new RegExp(/^[+-]?\d*\.?\d*$/);
        if (item.MIN == null || item.MAX == null || item.MIN.toString().length == 0 || item.MAX.toString().length == 0) {
          this.showNotification("warning", this.$t("please_input_only_number_at_min_max"), "", 3000)
        }
        if (!regex.test(item.MIN) || !regex.test(item.MAX)) {
          this.showNotification("warning", this.$t("please_input_only_number_at_min_max"), "", 3000)
        }
      }
    },
    async saveDataGrdS() {
      const dsoGrdS = {
        type: "grid",
        updpro: "LG_UPD_9620061",
        elname: [
          "_rowstatus",
          "PK",
          "TLG_IT_ITEM_PK",
          "INS_TYPE_PK",
          "TLG_PROPERTY_SPEC_PK_METHOD",
          "TLG_PROPERTY_SPEC_PK_UOM",
          "TLG_PROPERTY_SPEC_PK_CONTENT",
          "ACTIVE_YN",
          "APPLY_DATE_FR",
          "APPLY_DATE_TO",
          "DATA_TYPE",
          "MIN",
          "MAX",
          "REFERENCE",
          "SEQ",
        ],
        data: this.$refs.grdS.getDataSource(),
      };
      const result = await this._dsoCall(dsoGrdS, "update", true);
    },
    async loadDataGrdS() {
      const dsoGrdS = {
        type: "list",
        selpro: "LG_SEL_9620061_NOCACHE",
        para: [this.txtItemPK, this.itemInputType01, this.txtCurrDate]
      };
      let resGrdS = await this._dsoCall(dsoGrdS, "select", false);
      if (resGrdS != null && resGrdS != undefined && resGrdS.length > 0) {
        resGrdS.forEach(ee1 => {
          ee1.MIN = ee1.MIN == null ? "" : Math.round(ee1.MIN * 100000) / 100000
          ee1.MAX = ee1.MAX == null ? "" : Math.round(ee1.MAX * 100000) / 100000
        });
        this.$refs.grdS.setDataSource(resGrdS);
      } else {
        this.$refs.grdS.setDataSource(resGrdS);
      }
    },
    onDelete() {
      this.$refs.grdS.deleteRows();
    },
    onUnDelete() {
      this.$refs.grdS.unDeleteRows();
    },
    onAdd() {
      this.$refs.freeItemDialog02.dialogIsShow = true;
    },
    async getDataList() {
      const dsoInsType02 = {
        type: "list",
        selpro: "LG_9620061_GET_INSP_TYPE_1",
        para: [""],
      };
      const resInsType02 = await this._dsoCall(dsoInsType02, "select", false);
      if (resInsType02 != null && resInsType02.length > 0) {
        this.lstInsType02 = resInsType02;
        this.lstInputType01 = resInsType02;
      }
      const dsoContent = {
        type: "list",
        selpro: "LG_SEL_9620010_D",
        para: ["7"],
      };
      const resContent = await this._dsoCall(dsoContent, "select", false);
      if (resContent != null && resContent.length > 0) {
        this.lstContent = resContent;
      }
      const dsoMethod = {
        type: "list",
        selpro: "LG_SEL_9620010_D",
        para: ["9"],
      };
      const resMethod = await this._dsoCall(dsoMethod, "select", false);
      if (resMethod != null && resMethod.length > 0) {
        this.lstMethod = resMethod;
      }
      const dsoUOM = {
        type: "list",
        selpro: "LG_SEL_9620010_D",
        para: ["10"],
      };
      const resUOM = await this._dsoCall(dsoUOM, "select", false);
      if (resUOM != null && resUOM.length > 0) {
        this.lstUOM = resUOM;
      }
      const dsoInputType02 = {
        type: "list",
        selpro: "LG_SEL_9620040_DATATYPE",
        para: [""],
      };
      const resInputType02 = await this._dsoCall(
        dsoInputType02,
        "select",
        false
      );
      if (resInputType02 != null && resInputType02.length > 0) {
        this.lstInputType02 = resInputType02;
      }
    },

    receiveDataFID02(data) {
      data.forEach((ee1) => {
        const randPK = parseInt(Math.random() * 100000000000);
        this.$refs.grdS.addRowStruct({
          PK: randPK,
          INS_TYPE_PK: this.lstInsType02[0].PK,
          ACTIVE_YN: "Y",
          MIN: "",
          MAX: "",
          ITEM_CODE: ee1.ITEM_CODE,
          TLG_IT_ITEM_PK: ee1.TLG_IT_ITEM_PK,
          TLG_PROPERTY_SPEC_PK_METHOD: "",
          TLG_PROPERTY_SPEC_PK_UOM: "",
          TLG_PROPERTY_SPEC_PK_CONTENT: "",
          SEQ: this.$refs.grdS.getDataSource().length + 1,
          APPLY_DATE_TO: "",
          APPLY_DATE_FR: "",
          DATA_TYPE: this.lstInputType02[0].PK,
        });
      });
    },
    receiveDataFID01(data) {
      this.txtItemPK = data[0].TLG_IT_ITEM_PK;
      this.txtItemCode = data[0].ITEM_CODE;
      this.txtItemName = data[0].ITEM_NAME;
    },

    onShowItem() {
      this.$refs.freeItemDialog01.dialogIsShow = true;
    },
    onSearch() {
      this.loadDataGrdS();
    },
    async saveGrid() {
      let dataSource = this.$refs.grdS.getDataSource();
      let check = false;
      // const regex = new RegExp(/^\d*\.?\d*$/);
      const regex = new RegExp(/^[+-]?\d*\.?\d*$/);
      dataSource.forEach(item => {
        if (item.DATA_TYPE == 88) {
          if (item.MIN == null || item.MAX == null || item.MIN.toString().length == 0 || item.MAX.toString().length == 0) {
            check = true;
          }
          if (!regex.test(item.MIN) || !regex.test(item.MAX)) {
            check = true;
          }
        }
      });
      if (check) {
        this.showNotification("warning", this.$t("please_input_only_number_at_min_max"), "", 3000)
      } else {
        this.saveDataGrdS();
        setTimeout(() => {
          this.loadDataGrdS();
        }, 2000);
      }
    },

    confirmSave() {
      this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_save?"));
    },

    initHeader() {
      this.headerGrdS = [
      { dataField: "PK", caption: this.$t("pk"), width: 120, allowEditing: false, visible: false, }, 
      { dataField: "SEQ", caption: this.$t("seq"), width: 60, allowEditing: false, visible: true, }, 
      { dataField: "ITEM_CODE", caption: this.$t("item_code"), width: "auto", allowEditing: false, visible: true, }, 
      { dataField: "TLG_IT_ITEM_PK", caption: this.$t("tlg_it_item_pk"), width: 120, allowEditing: false, visible: false, }, 
      { dataField: "INS_TYPE_PK", caption: this.$t("ins_type"), width: "auto", allowEditing: true, visible: true, lookup: { dataSource: this.lstInsType02, displayExpr: "TYPE_NM", valueExpr: "PK", }, }, 
      { dataField: "TLG_PROPERTY_SPEC_PK_METHOD", caption: this.$t("method"), width: "auto", allowEditing: true, visible: true, lookup: { dataSource: this.lstMethod, displayExpr: "SPEC_NM", valueExpr: "PK", }, }, 
      { dataField: "TLG_PROPERTY_SPEC_PK_UOM", caption: this.$t("uom"), width: "auto", allowEditing: true, visible: true, lookup: { dataSource: this.lstUOM, displayExpr: "SPEC_NM", valueExpr: "PK", }, }, 
      { dataField: "TLG_PROPERTY_SPEC_PK_CONTENT", caption: this.$t("content"), width: "auto", allowEditing: true, visible: true, lookup: { dataSource: this.lstContent, displayExpr: "SPEC_NM", valueExpr: "PK", }, }, 
      { dataField: "DATA_TYPE", caption: this.$t("data_type"), width: 120, allowEditing: true, visible: true, lookup: { dataSource: this.lstInputType02, displayExpr: "METHOD_NM", valueExpr: "PK", }, }, 
      { dataField: "REFERENCE", caption: this.$t("appearance_specification"), width: 240, allowEditing: true, visible: true, }, 
      { dataField: "MIN", caption: this.$t("min"), width: 120, allowEditing: true, visible: true, alignment: "right" }, 
      { dataField: "MAX", caption: this.$t("max"), width: 120, allowEditing: true, visible: true, alignment: "right" }, 
      { dataField: "ACTIVE_YN", caption: this.$t("active_yn"), width: 120, allowEditing: false, visible: true, dataType: "checkbox", }, 
      { dataField: "APPLY_DATE_FR", caption: this.$t("apply_date_fr"), width: 120, allowEditing: true, visible: true, dataType: "date", }, 
      { dataField: "APPLY_DATE_TO", caption: this.$t("apply_date_to"), width: 120, allowEditing: true, visible: true, dataType: "date", },
      ];
    },
  },
};
</script>
