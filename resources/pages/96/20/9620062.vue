<template>
<v-container fluid class="px-0 pt-0">
  <v-row dense>
    <v-col md="3">
      <BaseInput :label="$t('business_partner')" v-model="txtPartnerName" readonly>
        <template v-slot:append>
          <BaseButton icon_type="find" onlyIcon @onclick="onShowPartner()" />
          <BaseButton icon_type="clear" onlyIcon @onclick="(txtPartnerPK = ''), (txtPartnerName = '')" />
        </template>
      </BaseInput>
    </v-col>
    <v-col md="3">
      <BaseInput :label="$t('item')" v-model="txtItemName" readonly>
        <template v-slot:append>
          <BaseButton icon_type="find" onlyIcon @onclick="onShowItem()" />
          <BaseButton icon_type="clear" onlyIcon @onclick="(txtItemPK = ''), (txtItemName = ''), (txtItemCode = '')" />
        </template>
      </BaseInput>
    </v-col>
    <v-col md="2">
      <BaseSelect item-value="PK" item-text="TYPE_NM" :label="$t('inspection_type')" :lstData="lstInsType01" v-model="itemInsType01" :text_all="$t('all')" />
    </v-col>
    <v-col md="2">
      <v-btn icon tile :color="currentTheme" @click="onSearch">
        <v-icon>mdi-magnify</v-icon>
      </v-btn>
      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onShowDialogAdd">
        <v-icon>mdi-plus-thick</v-icon>
      </v-btn>
      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onShowCopyBusiness">
        <v-icon>mdi-content-copy</v-icon>
      </v-btn>
      <v-btn icon tile color="error" :disabled="isProcessing" @click="onDelete">
        <v-icon>mdi-delete</v-icon>
      </v-btn>
      <v-btn icon tile color="cyan" :disabled="isProcessing" @click="onUnDelete">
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
        <DataGridView column-resizing-mode="widget" ref="grdS" :header="headerGrdS" select_mode="Multiple" :auto_load="false" :max_height="heightGrdS" sel_procedure="LG_SEL_9620062_1_NOCACHE" upd_procedure="LG_UPD_9620062" :filter_paras="filterParaGrdS" :update_paras="paraUpdGrdS" />
      </v-card>
    </v-col>
  </v-row>

  <confirmDialog ref="confirmDialog" @onConfirm="saveGrid"></confirmDialog>
  <businessPartnerDialog ref="businessPartnerDialog01" @callBackData="receiveData01"></businessPartnerDialog>
  <freeItemDialog ref="freeItemDialog01" @callBackData="receiveDataFID01"></freeItemDialog>
  <dialogAddBusPartnerInsp ref="refAddBusPartnerInsp" :objSend01="objSend01" @callBackData="receiveData02"></dialogAddBusPartnerInsp>
  <dialogCopyInspPartner ref="refCopyInspPartner" :objSend01="objSend01" @callBackData="receiveData03"></dialogCopyInspPartner>
</v-container>
</template>

<script>
import confirmDialog from "@/components/dialog/ConfirmDialog";
import freeItemDialog from "@/components/dialog/KpxFreeItemDialog";
import businessPartnerDialog from "@/components/dialog/PartnerDialog";
import dialogAddBusPartnerInsp from "@/pages/96/20/9620062_popup_1";
import dialogCopyInspPartner from "@/pages/96/20/9620062_popup_2";

export default {
  layout: "default",
  middleware: "user",

  components: {
    freeItemDialog,
    confirmDialog,
    businessPartnerDialog,
    dialogAddBusPartnerInsp,
    dialogCopyInspPartner,
  },

  data: () => ({
    objSend01: {
      TCO_BUSPARTNER_PK: null,
      PARTNER_NAME:null,
      TLG_IT_ITEM_PK: null,
      ITEM_CODE:null,
      ITEM_NAME:null,
      INS_TYPE_PK:null,
      lstInsType01: []
    },
    // txtFromDate:"",
    // txtToDate: "",
    txtPartnerPK: null,
    txtPartnerName: "",
    lstInsType01: [],
    lstInputType02: [],
    itemInsType01: "",
    lstInsType02: [],
    txtItemPK: "",
    txtItemName: "",
    txtItemCode: "",
    headerGrdS: [],
    paraUpdGrdS: [
      "INS_MASTER_PK",
      "TCO_BUSPARTNER_PK",
      "MIN",
      "MAX",
      "REFERENCE",
      "ACTIVE_YN",
      "APPLY_DATE_FR",
      "APPLY_DATE_TO"
    ],
  }),

  computed: {
    filterParaGrdS(){
      return [this.txtPartnerPK, this.txtItemPK, this.itemInsType01
      // , this.txtFromDate, this.txtToDate
    ]
    },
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

  watch: {
  },

  methods: {
    onShowCopyBusiness(){
      this.objSend01 = {
        TCO_BUSPARTNER_PK: this.txtPartnerPK,
        PARTNER_NAME: this.txtPartnerName,
        TLG_IT_ITEM_PK: this.txtItemPK,
        ITEM_CODE: this.txtItemCode,
        ITEM_NAME: this.txtItemName,
        INS_TYPE_PK: this.itemInsType01,
        lstInsType01: this.lstInsType01
      }
      this.$refs.refCopyInspPartner.dialogIsShow = true
    },
    onShowDialogAdd(){
      this.objSend01 = {
        TCO_BUSPARTNER_PK: this.txtPartnerPK,
        PARTNER_NAME: this.txtPartnerName,
        TLG_IT_ITEM_PK: this.txtItemPK,
        ITEM_CODE: this.txtItemCode,
        ITEM_NAME: this.txtItemName,
        INS_TYPE_PK: this.itemInsType01,
        lstInsType01: this.lstInsType01
      }
      this.$refs.refAddBusPartnerInsp.dialogIsShow = true
    },
    async loadDataGrdS() {
      const dsoGrdS = {
        type: "list",
        selpro: "LG_SEL_9620062_1_NOCACHE",
        para: [this.txtPartnerPK, this.txtItemPK, this.itemInsType01
            // , this.txtFromDate, this.txtToDate
          ]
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
    receiveData03(data) {

    },
    receiveData02(data) {
      if (data.length > 0) {
        data.forEach(ee1 => {
          this.$refs.grdS.addRowStruct({
            _rowstatus: "u",
            PK: "",
            INS_MASTER_PK: ee1.PK,
            SEQ: "",
            PARTNER_NAME: ee1.PARTNER_NAME,
            ITEM_CODE: ee1.ITEM_CODE,
            TCO_BUSPARTNER_PK: ee1.TCO_BUSPARTNER_PK,
            TLG_IT_ITEM_PK: ee1.TLG_IT_ITEM_PK,
            INS_TYPE_PK: ee1.INS_TYPE_PK,
            INS_TYPE_NM: ee1.INS_TYPE_NM,
            TLG_PROPERTY_SPEC_PK_METHOD: ee1.TLG_PROPERTY_SPEC_PK_METHOD,
            SPEC_NM_METHOD: ee1.SPEC_NM_METHOD,
            TLG_PROPERTY_SPEC_PK_UOM: ee1.TLG_PROPERTY_SPEC_PK_UOM,
            SPEC_NM_UOM: ee1.SPEC_NM_UOM,
            TLG_PROPERTY_SPEC_PK_CONTENT: ee1.TLG_PROPERTY_SPEC_PK_CONTENT,
            SPEC_NM_CONTENT: ee1.SPEC_NM_CONTENT,
            DATA_TYPE: ee1.DATA_TYPE,
            REFERENCE: ee1.REFERENCE,
            MIN: ee1.MIN,
            MAX: ee1.MAX,
            ACTIVE_YN: ee1.ACTIVE_YN,
            APPLY_DATE_FR: ee1.APPLY_DATE_FR,
            APPLY_DATE_TO: ee1.APPLY_DATE_TO,
          })
        });
      }
    },
    receiveData01(data) {
      this.txtPartnerPK = data.PK;
      this.txtPartnerName = data.PARTNER_NAME;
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
        this.lstInsType01 = resInsType02;
      }
      const dsoInputType02 = {
        type: "list",
        selpro: "LG_SEL_9620040_DATATYPE",
        para: [""],
      };
      const resInputType02 = await this._dsoCall(dsoInputType02,"select",false);
      if (resInputType02 != null && resInputType02.length > 0) {
        this.lstInputType02 = resInputType02;
      }
    },

    receiveDataFID01(data) {
      this.txtItemPK = data[0].TLG_IT_ITEM_PK;
      this.txtItemCode = data[0].ITEM_CODE;
      this.txtItemName = data[0].ITEM_NAME;
    },
    onDelete(){
      this.$refs.grdS.deleteRows()
    },
    onUnDelete(){
      this.$refs.grdS.unDeleteRows()
    },
    onShowPartner() {
      this.$refs.businessPartnerDialog01.dialogIsShow = true;
    },
    onShowItem() {
      this.$refs.freeItemDialog01.dialogIsShow = true;
    },
    onSearch() {
      // this.$refs.grdS.loadData();
      this.loadDataGrdS()
    },
    async saveGrid() {
      this.$refs.grdS.saveData();
    },

    confirmSave() {
      if (this.txtPartnerPK != null) {
        this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_save?"));
      } else {
        this.showNotification("warning", this.$t("please_choose_business_partner"), "", 3000)
      }
    },

    initHeader() {
      this.headerGrdS = [
      { dataField: "INS_MASTER_PK", caption: this.$t("ins_master_pk"), width: 120, allowEditing: false, visible: false, }, 
      { dataField: "SEQ", caption: this.$t("seq"), width: 60, allowEditing: false, visible: true, }, 
      { dataField: "PARTNER_NAME", caption: this.$t("business_partner"), width: "auto", allowEditing: false, visible: true, }, 
      { dataField: "ITEM_CODE", caption: this.$t("item_code"), width: "auto", allowEditing: false, visible: true, }, 
      { dataField: "TCO_BUSPARTNER_PK", caption: this.$t("tco_buspartner_pk"), width: 120, allowEditing: false, visible: false, }, 
      { dataField: "TLG_IT_ITEM_PK", caption: this.$t("tlg_it_item_pk"), width: 120, allowEditing: false, visible: false, }, 
      { dataField: "INS_TYPE_PK", caption: this.$t("ins_type"), width: "auto", allowEditing: false, visible: false, lookup: { dataSource: this.lstInsType02, displayExpr: "TYPE_NM", valueExpr: "PK", }, }, 
      { dataField: "INS_TYPE_NM", caption: this.$t("ins_type_name"), width: "auto", allowEditing: false, visible: true,  }, 
      { dataField: "TLG_PROPERTY_SPEC_PK_METHOD", caption: this.$t("method"), width: "auto", allowEditing: false, visible: false, }, 
      { dataField: "SPEC_NM_METHOD", caption: this.$t("method"), width: "auto", allowEditing: false, visible: true,  }, 
      { dataField: "TLG_PROPERTY_SPEC_PK_UOM", caption: this.$t("uom"), width: "auto", allowEditing: false, visible: false, }, 
      { dataField: "SPEC_NM_UOM", caption: this.$t("uom"), width: "auto", allowEditing: false, visible: true, }, 
      { dataField: "TLG_PROPERTY_SPEC_PK_CONTENT", caption: this.$t("content"), width: "auto", allowEditing: false, visible: false, }, 
      { dataField: "SPEC_NM_CONTENT", caption: this.$t("content"), width: "auto", allowEditing: false, visible: true, }, 
      { dataField: "DATA_TYPE", caption: this.$t("data_type"), width: 120, allowEditing: false, visible: true, lookup: { dataSource: this.lstInputType02, displayExpr: "METHOD_NM", valueExpr: "PK", }, },
      { dataField: "REFERENCE", caption: this.$t("appearance_specification"), width: "auto", allowEditing: true, visible: true, }, 
      { dataField: "MIN", caption: this.$t("min"), width: 120, allowEditing: true, visible: true, alignment: "right" }, 
      { dataField: "MAX", caption: this.$t("max"), width: 120, allowEditing: true, visible: true, alignment: "right" }, 
      { dataField: "ACTIVE_YN", caption: this.$t("active_yn"), width: 120, allowEditing: true, visible: true, dataType: "checkbox",}, 
      { dataField: "APPLY_DATE_FR", caption: this.$t("apply_date_fr"), width: 120, allowEditing: true, visible: true, dataType: "date", }, 
      { dataField: "APPLY_DATE_TO", caption: this.$t("apply_date_to"), width: 120, allowEditing: true, visible: true, dataType: "date", },
      ];
    },
  },
};
</script>
