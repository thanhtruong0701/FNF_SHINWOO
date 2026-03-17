<!--
vng-201: PQH 
2020-07-06: Dialog for get data current stock
-->
<template>
<div>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="view-DI-dialog" max-width="1200" v-model="dialogIsShow">
      <v-card>
        <v-card-title class="headline primary-gradient white--text py-2">
          <span>{{ $t("view_di") }}</span>
          <v-spacer></v-spacer>
          <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
        </v-card-title>
        <v-card-text class="pa-0">
          <v-container>
            <v-row class="pt-2" align="center" justify="space-between">
              <v-col md="6" class="pt-0">
                <BaseInput v-model="DI_NO" :label="$t('di_no')" readonly />
              </v-col>
              <v-col md="6" class="pt-0">
                <v-row class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch" />
                  <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="STATUS == '3' || !_hasValue(TLG_DO_DI_M_PK)" @onclick="onClickButton('btnSubmit')" />
                  <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="STATUS != '3'" @onclick="onClickButton('btnCancel')" />
                  <BaseButton icon_type="update" :btn_text="$t('update')" :disabled="!_hasValue(TLG_DO_DI_M_PK)" @onclick="updateDI" />
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="STATUS == '3'" @onclick="onClickButton('btnDelete')" />
                </v-row>
              </v-col>
            </v-row>
            <v-row class="pt-2" align="center" justify="space-between">
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdMaster" sel_procedure="CW_SEL_CS40011_POP03_01_NOCACHE" :filter_paras="[this.P_MASTER_PK]" :max_height="limitHeightGrd1" @cellDblClickData="masterCellDblClickData" @cellClickData="masterCellClickData" @setDataSource="onAfterLoadGrid(1)" :header="header1" />
              </v-col>
            </v-row>

            <v-row class="pt-2" align="center" justify="space-between">
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail1" :filter_paras="[this.TLG_DO_DI_M_PK]" sel_procedure="CW_SEL_CS40011_POP03_02_NOCACHE" upd_procedure="" :update_paras="[
                                ]" :max_height="limitHeightGrd1" @cellDblClickData="detailrCellDblClickData" @cellClickData="detailrCellClickData" :header="header2" />
              </v-col>
            </v-row>

            <v-row class="pt-2" align="center" justify="space-between">
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail2" :filter_paras="[this.TLG_DO_DI_M_PK, this.TLG_DO_DI_D_PK]" sel_procedure="CW_SEL_CS40011_POP03_03_NOCACHE" upd_procedure="" :update_paras="[
                                ]" :max_height="limitHeightGrd1" select_mode="MultipleHideBox" :header="header3" />
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>
      </v-card>
    </v-dialog>
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <formdientry ref="refDIEntry" @callBackData="callBackData" />
  </v-container>
</div>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import formdientry from "@/pages/CS/40/CS40031_POP01";
export default {
  name: 'free-item-dialog',
  components: {
    ConfirmDialog,
    formdientry
  },
  data: () => ({
    header1: [],
    header2: [],
    header3: [],
    dialogIsShow: false,
    P_MASTER_PK: "",
    fileSave: null,
    txtFile: [],
    isApprove: false,
    lstStorageType: [],
    lstOrigin: [],
    TLG_DO_DI_M_PK: "",
    TLG_DO_DI_D_PK: "",
    STATUS: "",
    DI_NO: "",

    objClick: "",
    isRefresh: 0,
  }),
  watch: {
    dialogIsShow(val) {
      if (val === false) {
        this.$refs.grdMaster.Clear();
        this.$refs.grdDetail1.Clear();
        this.$refs.grdDetail2.Clear();
        this.TLG_DO_DI_M_PK = "";
        this.TLG_DO_DI_D_PK = "";
        this.STATUS = "";
        this.DI_NO = "";
        this.$emit("callBackData", this.isRefresh);
      } else {
        try {
          this.isRefresh = 0;
          this.onSearch();
        } catch (e) {
          this.$nextTick(() => {
            this.onSearch();
          });
        }
      }
    },
  },
  mounted() {

  },
  computed: {
    limitHeightGrd1() {
      return this.windowHeight * 0.2
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    }
  },
  created() {
    this.initHeader()
  },
  methods: {
    initHeader(){
      this.header1 = [
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
        { dataField: 'DO_AUTO_YN', caption: this.$t('maked_auto'), allowEditing: false },
        { dataField: 'SLIP_STATUS', caption: this.$t('slip_status'), allowEditing: false, },
        { dataField: 'DI_NO', caption: this.$t('di_no'), allowEditing: false, },
        { dataField: 'DI_DATE', caption: this.$t('di_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'DO_NO', caption: this.$t('do_no'), allowEditing: false, },
        { dataField: 'DO_DATE', caption: this.$t('do_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'RO_NO', caption: this.$t('ro_no'), allowEditing: false, },
        { dataField: 'RO_DATE', caption: this.$t('ro_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'PARTNER_ID', caption: this.$t('partner_id'), allowEditing: false, },
        { dataField: 'PARTNER_NAME', caption: this.$t('partner_name'), allowEditing: false, },
        { dataField: 'OUTGOING_TYPE', caption: this.$t('outgoing_type'), allowEditing: false, lookup: { dataSource: this.lstStorageType, displayExpr: 'NAME', valueExpr: 'CODE', }, },
        { dataField: 'BL_NO', caption: this.$t('bl_no'), allowEditing: false, },
        { dataField: 'CARTON_QTY', caption: this.$t('carton_qty'), allowEditing: false, },
        { dataField: 'ORIGIN', caption: this.$t('origin'), allowEditing: false, lookup: { dataSource: this.lstOrigin, displayExpr: 'NAME', valueExpr: 'CODE', }, },
        { dataField: 'ITEM_COUNT', caption: this.$t('item_count'), allowEditing: false, },
        { dataField: 'UNIT', caption: this.$t('unit'), allowEditing: false, },
        { dataField: 'W_COUNT', caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
        { dataField: 'P_COUNT', caption: this.$t('p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, },
        { dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, },
        { dataField: 'PK', caption: this.$t('pk'), allowEditing: false, visible: false, },
      ]
      this.header2 = [
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, },
        { dataField: 'RO_NO', caption: this.$t('ro_no'), allowEditing: false, },
        { dataField: 'GRP_NM', caption: this.$t('category'), allowEditing: false, },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },
        { dataField: 'UOM', caption: this.$t('uom'), allowEditing: false, },
        { dataField: 'WEIGHT_UNIT', caption: this.$t('weight_unit'), allowEditing: false, formatFloat: 1, },
        { dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, },
        { dataField: 'TOTAL_WEIGHT', caption: this.$t('total_weight'), allowEditing: false, formatFloat: 1, },
        { dataField: 'BL_NO', caption: this.$t('bl_no'), allowEditing: false, },
        { dataField: 'ORIGIN', caption: this.$t('origin'), allowEditing: false, lookup: { dataSource: this.lstOrigin, displayExpr: 'NAME', valueExpr: 'CODE', }, },
        { dataField: 'CT_NO', caption: this.$t('ct_no'), },
        { dataField: 'BAL', caption: this.$t('balance'), allowEditing: false, },
        { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false, },
        { dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'MANU_DATE', caption: this.$t('manu_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'P_SIZE', caption: this.$t('p_size'), allowEditing: false, },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true, },
        { dataField: 'TLG_DO_DI_M_PK', caption: this.$t('tlg_do_di_m_pk'), visible: false, },
        { dataField: 'TLG_DO_M_HIS_PK', caption: this.$t('tlg_do_m_his_pk'), visible: false, },
        { dataField: 'TLG_DO_M_PK', caption: this.$t('tlg_do_m_pk'), visible: false, },
        { dataField: 'TLG_DO_D_PK', caption: this.$t('tlg_do_d_pk'), visible: false, },
        { dataField: 'DOD_SEQ', caption: this.$t('dod_seq'), visible: false, },
        { dataField: 'TLG_DO_DI_D_PK', caption: this.$t('tlg_do_di_d_pk'), visible: false, },
      ]
      this.header3 = [
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: true, },
        { dataField: 'CATEROGY', caption: this.$t('category'), allowEditing: false, },
        { dataField: 'LOCATION', caption: this.$t('location'), allowEditing: false, },
        { dataField: 'PALLET_NO', caption: this.$t('pallet_no'), allowEditing: false, },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },
        { dataField: 'UOM', caption: this.$t('uom'), allowEditing: false, },
        { dataField: 'WEIGHT_UNIT', caption: this.$t('weight_unit'), allowEditing: false, formatFloat: 1, },
        { dataField: 'QTY', caption: this.$t('qty'), allowEditing: true, },
        { dataField: 'TOTAL_WEIGHT', caption: this.$t('total_weight'), allowEditing: false, formatFloat: 1, },
        { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false, },
        { dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'MANU_DATE', caption: this.$t('manu_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'P_SIZE', caption: this.$t('p_size'), allowEditing: false, },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true, },
        { dataField: 'DOD_SEQ', caption: this.$t('dod_seq'), visible: false, }
      ]
    },
    callBackData(obj) {
      if (obj == 1) {
        this.isRefresh = 1;
        this.onSearch();
      }
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSubmit":
          this.objClick = "btnSubmit";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_confirm"));
          break;
        case "btnCancel":
          this.objClick = "btnCancel";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"), "warning");
          break;
        case "btnDelete":
          this.objClick = "btnDelete";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"), "warning");
          break;

        case "btnAgreeCF":
          switch (this.objClick) {
            case "btnDelete":
              this.isRefresh = 1;
              this.onProcess("DELETE");
              break;
            case "btnSubmit":
              this.onProcess("CONFIRM");
              break;
            case "btnCancel":
              this.onProcess("CANCEL");
              break;

          }

          break;
      }
    },

    async onProcess(action) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS40011_POP03_01",
        para: [action, this.TLG_DO_DI_M_PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.isRefresh = 1;
        this.showNotification("success", "Information", this.$t("success"));
        this.onSearch();
      }
    },

    onAfterLoadGrid(id) {
      let itemsCount = this.$refs.grdMaster.getDataSource().length;
      if (itemsCount > 0) {
        this.TLG_DO_DI_M_PK = this.$refs.grdMaster.getDataSource()[0].PK;
        this.TLG_DO_DI_D_PK = "";
        this.DI_NO = this.$refs.grdMaster.getDataSource()[0].DI_NO;
        this.STATUS = this.$refs.grdMaster.getDataSource()[0].STATUS;
        this.$refs.grdDetail1.loadData();
        this.$refs.grdDetail2.loadData();
      } else {
        this.$refs.grdDetail1.Clear();
        this.$refs.grdDetail2.Clear();
      }
    },
    updateDI(PK) {
      this.$refs.refDIEntry.masterData.PK = this._hasValue(PK) ? PK : this.TLG_DO_DI_M_PK;
      this.$refs.refDIEntry.dialogIsShow = true;
    },
    masterCellDblClickData(data) {
      this.updateDI(data.PK);
    },
    masterCellClickData(data) {
      this.onSelectMaster(data);
    },
    onSelectMaster(data) {
      if (this._hasValue(data.PK)) {
        this.TLG_DO_DI_M_PK = data.PK;
        this.TLG_DO_DI_D_PK = "";
        this.DI_NO = data.DI_NO;
        this.STATUS = data.STATUS;
        this.$refs.grdDetail1.loadData();
        this.$refs.grdDetail2.loadData();
      }
    },

    detailrCellDblClickData(data) {
      if (this._hasValue(data.PK)) {
        this.TLG_DO_DI_D_PK = data.PK;
        this.$refs.grdDetail2.loadData();
      }
    },
    detailrCellClickData(data) {
      if (this._hasValue(data.PK)) {
        this.TLG_DO_DI_D_PK = data.PK;
        this.$refs.grdDetail2.loadData();
      }
    },

    onSearch() {
      this.$refs.grdMaster.loadData();
    },

    callBackData(_data) {
      this.$emit("callBackData", _data);
      //this.dialogIsShow = false;
    },

  }
}
</script>
