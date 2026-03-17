<template>
<v-container fluid class="px-0 pt-0">
  <v-row dense>
    <v-col md="3">
      <BaseInput :label="$t('item')" v-model="txtItemName" readonly>
        <template v-slot:append>
          <BaseButton icon_type="find" onlyIcon @onclick="onShowItem" />
          <BaseButton icon_type="clear" onlyIcon @onclick="(txtItemPK = ''), (txtItemName = ''), (txtItemCode = '') " />
        </template>
      </BaseInput>
    </v-col>
    <v-col md="2">
      <BaseSelect item-value="PK" item-text="TYPE_NM" :label="$t('inspection_type')" :lstData="lstInputType01" v-model="itemInputType01" :text_all="$t('all')" />
    </v-col>
    <v-col md="1">
      <BaseDatePicker :label="$t('date')" v-model="txtCurrDate" />
    </v-col>
    <v-col md="1" class="pt-2">
      <BaseCheckbox :label="$t('active_yn')" true-value="Y" false-value="N" v-model="chkActive" />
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
      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="saveGrid">
        <v-icon>mdi-content-save</v-icon>
      </v-btn>
    </v-col>
  </v-row>

  <v-row align="center" justify="center">
    <v-col cols="12" class="py-0">
      <v-card outlined tile v-resize="onResize">
        <DataGridView column-resizing-mode="widget" ref="grdS" :header="headerGrdS" select_mode="Single" :auto_load="false" :max_height="heightGrdS" sel_procedure="" :filter_paras="[]" @row-updated="rowUpdated" @cellDblClick="onCellDbClick01" />
      </v-card>
    </v-col>
  </v-row>

  <DynamicDialog ref="refDynamicDialog" :companyPK="user.TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" :listLabel="listLabel" :listData="listData" :selectedListData="selectedListData" @returnData="receiveDataFID02" :dialogKey="dialogKey" :multiSelectMode="multiSelectMode"></DynamicDialog>

	<upload-files-dialog ref="refUploadFile" :obj="objSend1" />
	<upload-files-dialog ref="refUploadFil2" :obj="objSend2" />
</v-container>
</template>

<script>
import UploadFilesDialog from "@/components/dialog/upload-files-dialog";
import confirmDialog from "@/components/dialog/ConfirmDialog";

export default {
  layout: "default",
  middleware: "user",

  components: {
    DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
    UploadFilesDialog,
    confirmDialog,
  },

  data: () => ({
		objSend2:{
			tableName: "INS_MASTER_ASSET",
			selPro:"LG_SEL_9620060_2_1",
			updPro1:"LG_UPD_9620060_2_1",
			updPro2:"LG_UPD_9620060_2_2"
		},
		objSend1:{
			tableName: "INS_MASTER_ASSET",
			selPro:"LG_SEL_9620060_1_1",
			updPro1:"LG_UPD_9620060_1_1",
			updPro2:"LG_UPD_9620060_1_2"
		},
    chkActive:'Y',
    lstInsMethod: [],
    lstCycle: [],
    selectedListData: null,
		
    multiSelectMode: false,
    dialogKey: 0,
    listData: [],
    listLabel: "",
    moreParas: null,
    autoSearch: false,
    procedure: "",
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
    dynamicHeader: [],

    txtCurrDate: "",
    lstStandard: [],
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
    refreshData01(data) {
      this.loadDataGrdS()
    },
    onCellDbClick01(item) {
      if (item.column.dataField == "ATTACH_FILE") {
        if (item.data.PK == null) {
          this.showNotification("warning", this.$t("please_save_first"), "", 3000)
          return;
        }
        this.$refs.refUploadFile.dataGrid1 = [];
        this.$refs.refUploadFile.P_MASTER_PK = item.data.PK;
        this.$refs.refUploadFile.isApprove = false;
        this.$refs.refUploadFile.dialogIsShow = true;
      }
      if (item.column.dataField == "ATTACH_FILE2") {
        if (item.data.PK == null) {
          this.showNotification("warning", this.$t("please_save_first"), "", 3000)
          return;
        }
        this.$refs.refUploadFil2.dataGrid1 = [];
        this.$refs.refUploadFil2.P_MASTER_PK = item.data.PK;
        this.$refs.refUploadFil2.isApprove = false;
        this.$refs.refUploadFil2.dialogIsShow = true;
      }
    },
    async rowUpdated(row, colName) {
      let item = row.data
      switch (colName) {
        case "DECIMAL_LIMIT":
          if (item.DECIMAL_LIMIT > 0) {
            row.data.DECIMAL_LIMIT = parseInt(item.DECIMAL_LIMIT)
          } else {
            row.data.DECIMAL_LIMIT = null
          }
          break;
        case "POINT_NM":
          const dso = {
            type: "list",
            selpro: "LG_SEL_9620030_1_NOCACHE",
            para: [item.POINT_NM]
          };
          const result = await this._dsoCall(dso, "select", false);
          if (result.length > 0) {
            this.$refs.grdS.setCellValue("SPEC_CONTENTS_PK", result[0].SPEC_CONTENTS_PK, item.PK);
            this.$refs.grdS.setCellValue("SPEC_STANDARD_PK", result[0].SPEC_STANDARD_PK, item.PK);
            this.$refs.grdS.setCellValue("SPEC_METHOD_PK", result[0].SPEC_METHOD_PK, item.PK);
            this.$refs.grdS.setCellValue("SPEC_UNIT_PK", result[0].SPEC_UNIT_PK, item.PK);
          }
          break;

        default:
          break;
      }
    },
    async saveDataGrdS() {
      let data1 = this.$refs.grdS.getDataSource()
      data1.forEach(ee1 => {
        if(ee1.PK < 0) ee1.PK = null
      });
      const dsoGrdS = {
        type: "grid",
        updpro: "LG_UPD_9620060",
        // PK, SEQ, ITEM_CODE, TLG_IT_ITEM_PK, SPEC_METHOD_PK, SPEC_UNIT_PK, SPEC_CONTENTS_PK, SPEC_STANDARD_PK, INS_POINT_PK, CYCLE_CODE, INS_METHOD_PK, MIN, UCL, LCL, MAX, ACTIVE_YN, APPLY_DATE_FR, APPLY_DATE_TO, ATTACH_FILE, GRAPH, INS_OBJ_PK_LOCALE, INS_OBJ_PK_LOCATION, MAINTENANCE_POINT, POINT_NM
        elname: [
          "_rowstatus", "PK", "SEQ", "ITEM_CODE", "TLG_IT_ITEM_PK", "SPEC_METHOD_PK", "SPEC_UNIT_PK", "SPEC_CONTENTS_PK", "SPEC_STANDARD_PK", "INS_POINT_PK", "CYCLE_CODE", "INS_METHOD_PK", "MIN", "UCL", "LCL", "MAX", "DECIMAL_LIMIT", "ACTIVE_YN", "APPLY_DATE_FR", "APPLY_DATE_TO", "ATTACH_FILE", "GRAPH","INS_OBJ_PK_LOCALE","INS_OBJ_PK_LOCATION","MAINTENANCE_POINT","POINT_NM","NUM_OF_POINT"
        ],
        data: data1,
      };
      const result = await this._dsoCall(dsoGrdS, "update", true);
      if(result) {
        this.loadDataGrdS();
      }
    },
    async loadDataGrdS() {
      const dsoGrdS = {
        type: "list",
        selpro: "LG_SEL_9620060_NOCACHE",
        para: [this.txtItemPK, this.itemInputType01, this.txtCurrDate, this.chkActive]
      };
      let resGrdS = await this._dsoCall(dsoGrdS, "select", false);
      if (resGrdS != null && resGrdS != undefined && resGrdS.length > 0) {
        resGrdS.forEach(ee1 => {
          ee1.MIN = ee1.MIN == null ? "" : Math.round(ee1.MIN * 100000) / 100000
          ee1.UCL = ee1.UCL == null ? "" : Math.round(ee1.UCL * 100000) / 100000
          ee1.LCL = ee1.LCL == null ? "" : Math.round(ee1.LCL * 100000) / 100000
          ee1.MAX = ee1.MAX == null ? "" : Math.round(ee1.MAX * 100000) / 100000
          ee1.DECIMAL_LIMIT = ee1.DECIMAL_LIMIT == null ? "" : Math.round(ee1.DECIMAL_LIMIT * 100000) / 100000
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
      this.dynamicHeader = [{ dataField: "CODE", caption: this.$t("item code", "common"), }, { dataField: "NAME", caption: this.$t("item name", "common"), }, ];
      this.dialogTitle = this.$t("item group asset");
      this.codeLabel = this.$t("item code");
      this.nameLabel = "item name";
      this.procedure = "lg_sel_item_dialog_1";
      this.autoSearch = true;
      this.moreParas = null
      this.listLabel = "item_group"
      this.listData = [{ PK: null, TEXT: "ALL" }, { PK: 1, TEXT: "Prod" }, { PK: 2, TEXT: "Semi Prod" }, { PK: 3, TEXT: "Asset" }, ]
      this.dialogKey = 1
      this.multiSelectMode = true
      this.$refs.refDynamicDialog.dialogIsShow = true;
    },
    async getDataList() {
      const dsoInsType02 = {
        type: "list",
        selpro: "LG_9620060_GET_INSP_TYPE_1",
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
      const dsoStandard = {
        type: "list",
        selpro: "LG_SEL_9620010_D",
        para: ["8"],
      };
      const resStandard = await this._dsoCall(dsoStandard, "select", false);
      if (resStandard != null && resStandard.length > 0) {
        this.lstStandard = resStandard;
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
      const resInputType02 = await this._dsoCall(dsoInputType02, "select", false);
      if (resInputType02 != null && resInputType02.length > 0) {
        this.lstInputType02 = resInputType02;
      }
      const dsoCycle = {
        type: 'list',
        selpro: 'LG_SEL_9620060_CYCLE'
      }
      const resCycle = await this._dsoCall(dsoCycle, 'select', false)
      if (resCycle.length > 0) {
        this.lstCycle = resCycle
      }
      const dsoInsMethod = {
        type: 'list',
        selpro: 'LG_SEL_9620060_METHOD'
      }
      const resInsMethod = await this._dsoCall(dsoInsMethod, 'select', false)
      if (resInsMethod.length > 0) {
        this.lstInsMethod = resInsMethod
      }
    },

    receiveDataFID02(data, key) {
      switch (key) {
        case 1:
          if (data.length > 0) {
            data.forEach((ee1) => {
              this.$refs.grdS.addRowStruct({
                // PK, SEQ, ITEM_CODE, TLG_IT_ITEM_PK, INS_TYPE_PK, SPEC_METHOD_PK, SPEC_UNIT_PK, SPEC_CONTENTS_PK, SPEC_STANDARD_PK, INS_POINT_PK, INS_OBJ_PK, CYCLE_CODE, INS_METHOD_PK, MIN, UCL, LCL, MAX, ACTIVE_YN, APPLY_DATE_FR, APPLY_DATE_TO, ATTACH_FILE, GRAPH
                PK: parseInt(Math.random()*1000000*-1),
                SEQ: this.$refs.grdS.getDataSource().length + 1,
                ITEM_CODE: ee1.CODE,
                ITEM_NAME: ee1.NAME,
                TLG_IT_ITEM_PK: ee1.PK,
                INS_TYPE_PK: null,
                SPEC_METHOD_PK: this.lstMethod[0].PK,
                SPEC_UNIT_PK: 1634,
                SPEC_CONTENTS_PK: this.lstContent[0].PK,
                SPEC_STANDARD_PK: this.lstStandard[0].PK,
                INS_POINT_PK: null,
                CYCLE_CODE: this.lstCycle[1].PK,
                INS_METHOD_PK: this.lstInsMethod[0].PK,
                MIN: null,
                UCL: null,
                LCL: null,
                MAX: null,
                DECIMAL: null,
                ACTIVE_YN: "Y",
                APPLY_DATE_FR: "",
                APPLY_DATE_TO: "",
                ATTACH_FILE: "",
                GRAPH: "N",
                INS_OBJ_PK_LOCALE:168,
                INS_OBJ_PK_LOCATION:175,
                MAINTENANCE_POINT:'By Cavity',
                POINT_NM:null
              });
            });
          }
          break;
        case 2:
          this.txtItemPK = data.PK
          this.txtItemCode = data.CODE
          this.txtItemName = data.NAME
          break;

        default:
          break;
      }

    },
    onShowItem() {
      this.dynamicHeader = [{ dataField: "CODE", caption: this.$t("item code", "common"), }, { dataField: "NAME", caption: this.$t("item name", "common"), }, ];
      this.dialogTitle = this.$t("item group asset");
      this.codeLabel = this.$t("item code");
      this.nameLabel = "item name";
      this.procedure = "lg_sel_item_dialog_1";
      this.autoSearch = true;
      this.moreParas = null
      this.listLabel = "item_group"
      this.listData = [{ PK: null, TEXT: "ALL" }, { PK: 1, TEXT: "Prod" }, { PK: 2, TEXT: "Semi Prod" }, { PK: 3, TEXT: "Asset" }, ]
      this.dialogKey = 2
      this.multiSelectMode = false
      this.$refs.refDynamicDialog.dialogIsShow = true;
    },
    onSearch() {
      this.loadDataGrdS();
    },
    async saveGrid() {
      let dataSource = this.$refs.grdS.getDataSource();
      let check = false;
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
        
      }
    },

    confirmSave() {
      this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_save?"));
    },

    initHeader() {
      this.headerGrdS = [
        { dataField: "PK", caption: this.$t("pk"), width: 120, allowEditing: false, visible: false, }, 
        { dataField: "SEQ", caption: this.$t("seq"), width: 60, allowEditing: true, visible: true, }, 
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), width: "auto", allowEditing: false, visible: true, }, 
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), width: "auto", allowEditing: false, visible: true, }, 
        { dataField: "TLG_IT_ITEM_PK", caption: this.$t("tlg_it_item_pk"), width: 120, allowEditing: false, visible: false, }, 
        { dataField: "INS_POINT_PK", caption: this.$t("ins_point"), width: 120, allowEditing: false, visible: false, }, 
        { dataField: "INS_OBJ_PK_LOCALE", caption: this.$t("ins_obj_pk_locale"), width: 120, allowEditing: false, visible: false, }, 
        { dataField: "LOCALE_NM", caption: this.$t("locale_nm"), width: 120, allowEditing: false, visible: true, }, 
        { dataField: "INS_OBJ_PK_LOCATION", caption: this.$t("ins_obj_pk_location"), width: 120, allowEditing: false, visible: false, }, 
        { dataField: "LOCATION_NM", caption: this.$t("location_nm"), width: 120, allowEditing: false, visible: true, }, 
        { dataField: "MAINTENANCE_POINT", caption: this.$t("maintenance_point"), width: 120, allowEditing: false, visible: true, }, 
        { dataField: "POINT_NM", caption: this.$t("item_no"), width: 120, allowEditing: true, visible: true, }, 
        { dataField: "NUM_OF_POINT", caption: this.$t("number_of_point"), width: 120, allowEditing: true, visible: true, alignment: "right" }, 
        { dataField: "SPEC_CONTENTS_PK", caption: this.$t("spec_contents"), width: "auto", allowEditing: true, visible: true, lookup: { dataSource: this.lstContent, displayExpr: "SPEC_NM", valueExpr: "PK", }, }, 
        { dataField: "SPEC_STANDARD_PK", caption: this.$t("spec_standard"), width: 120, allowEditing: true, visible: true, lookup: { dataSource: this.lstStandard, displayExpr: "SPEC_NM", valueExpr: "PK", }, }, 
        { dataField: "SPEC_METHOD_PK", caption: this.$t("spec_method"), width: "auto", allowEditing: true, visible: true, lookup: { dataSource: this.lstMethod, displayExpr: "SPEC_NM", valueExpr: "PK", }, }, 
        { dataField: "SPEC_UNIT_PK", caption: this.$t("spec_unit"), width: "auto", allowEditing: true, visible: true, lookup: { dataSource: this.lstUOM, displayExpr: "SPEC_NM", valueExpr: "PK", }, }, 
        { dataField: "CYCLE_CODE", caption: this.$t("cycle"), width: 120, allowEditing: true, visible: true, lookup: { dataSource: this.lstCycle, displayExpr: "INS_NM", valueExpr: "PK", }, }, 
        { dataField: "INS_METHOD_PK", caption: this.$t("input_type"), width: 120, allowEditing: true, visible: true, lookup: { dataSource: this.lstInsMethod, displayExpr: "METHOD_NM", valueExpr: "PK", }, }, 
        { dataField: "MAX", caption: this.$t("usl"), width: 120, allowEditing: true, visible: true, alignment: "right" }, 
        { dataField: "UCL", caption: this.$t("ucl"), width: 120, allowEditing: true, visible: true, alignment: "right" }, 
        { dataField: "LCL", caption: this.$t("lcl"), width: 120, allowEditing: true, visible: true, alignment: "right" }, 
        { dataField: "MIN", caption: this.$t("lsl"), width: 120, allowEditing: true, visible: true, alignment: "right" }, 
        { dataField: "DECIMAL_LIMIT", caption: this.$t("decimal"), width: 120, allowEditing: true, visible: true, alignment: "right" }, 
        { dataField: "ACTIVE_YN", caption: this.$t("active_yn"), width: 120, allowEditing: false, visible: true, dataType: "checkbox", }, 
        { dataField: "APPLY_DATE_FR", caption: this.$t("apply_date_fr"), width: 120, allowEditing: true, visible: true, dataType: "date", }, 
        { dataField: "APPLY_DATE_TO", caption: this.$t("apply_date_to"), width: 120, allowEditing: true, visible: true, dataType: "date", }, 
        { dataField: "ATTACH_FILE", caption: this.$t("attach_file"), width: 120, allowEditing: false, visible: true, }, 
        { dataField: "ATTACH_FILE2", caption: this.$t("attach_file_tong_the"), width: 120, allowEditing: false, visible: true, }, 
        { dataField: "GRAPH", caption: this.$t("graph"), width: 120, allowEditing: true, visible: true, dataType: "checkbox", },
      ];
    },
  },
};
</script>
