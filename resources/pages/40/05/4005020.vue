<template>
<v-container fluid class="px-0 pt-0">
  <v-row class="pt-1" dense>
    <v-col :md="4" class="clsLeft">
      <v-card class="pa-1" outlined tile :height="windowHeight * 0.87">
        <v-row align="center" justify="space-between">
          <v-col md="12" class="pt-0">
            <BaseInput v-model="modelSearch.P_ROUTING" :label="$t('routing')" />
          </v-col>
          <v-col md="12" class="pt-0">
            <BaseSelect :label="$t('item_group')" v-model="modelSearch.P_TCO_ITEMGRP_PK" :lstData="lstItemGroup" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="12" class="pt-0">
            <BaseInput v-model="modelSearch.P_ITEM" :label="$t('item')" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseCheckbox :label="$t('map_yn')" true-value="Y" false-value="N" v-model="modelSearch.P_MAP_YN" />
          </v-col>
          <v-col md="8" class="text-right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('searchGrd0')" />
            </v-row>
          </v-col>
        </v-row>
        <v-row align="center" justify="center">
          <v-col cols="12" class="py-0">
            <v-card outlined tile>
              <DataGridView column-resizing-mode="widget" ref="grdDetail00" sel_procedure="LG_SEL_4005020_0_NOCACHE" upd_procedure="" select_mode="MultipleHideBox" :auto_load="false" :max_height="windowHeight * 0.6" @cellClick="onCellCickGrdDetail00" :filter_paras="[ modelSearch.P_ROUTING, modelSearch.P_TCO_ITEMGRP_PK, modelSearch.P_ITEM, modelSearch.P_MAP_YN ]" :update_paras="[ 'PK' ]" :header="headerLeft" />
            </v-card>
          </v-col>
        </v-row>
      </v-card>
    </v-col>
    <v-col :md="8" class="clsRight">
      <v-card class="pa-1" outlined tile :height="windowHeight * 0.87">
        <v-row align="center" justify="space-between">
          <v-col md="2">
            <BaseInput v-model="P_ROUTING" :label="$t('rounting')" @keyPressEnter="onClickButton('searchGrd1')" />
          </v-col>

          <v-col md="10" class="text-right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="process" :btn_text="$t('loading_new_routing')" :disabled="isProcessing" @onclick="onClickButton('btnLoadingNewRouting')" />
              <BaseButton icon_type="copy" :btn_text="$t('copy')" :disabled="isProcessing" @onclick="onClickButton('btnCopyGrd1')" />
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('searchGrd1')" />
              <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" @onclick="onClickButton('addNew1')" />
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave1')" />
              <BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onClickButton('btnUnDelete1')" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDelete1')" />
            </v-row>
          </v-col>
        </v-row>

        <v-row align="center" justify="center">
          <v-col cols="12" class="py-0">
            <v-card outlined tile v-resize="onResize">
              <DataGridView column-resizing-mode="widget" ref="grdDetail01" sel_procedure="LG_SEL_4005020_1_NOCACHE" upd_procedure="LG_UPD_4005020_1" select_mode="MultipleHideBox" :auto_load="false" :max_height="limitHeightGrd1" @cellClick="onCellCickGrdDetail01" @setDataSource="onAfterLoadGrid(1)" :filter_paras="[ P_ITEM_PK, P_ROUTING ]" :update_paras="[ 'PK', 'TLG_ROUTING_M_PK', 'TLG_IT_ITEM_PK', 'SEQ', 'ROUTING_ID', 'ROUTING_NAME', 'USE_YN', 'APPLY_FROM_DT', 'APPLY_TO_DT', 'DESCRIPTION' ]" :header="headerRightUp" />
            </v-card>
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between">
          <v-col md="2" class="pt-0">
            <BaseInput v-model="P_SEARCH" :label="$t('work_process')" />
          </v-col>
          <v-col md="10" class="pt-0">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('searchGrd2')" />
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave2')" />
            </v-row>

          </v-col>
        </v-row>

        <v-row align="center" justify="center">
          <v-col cols="12" class="py-0">
            <v-card outlined tile>
              <DataGridView column-resizing-mode="widget" ref="grdDetail02" sel_procedure="LG_SEL_4005020_2_NOCACHE" upd_procedure="LG_UPD_4005020_2" select_mode="MultipleHideBox" :auto_load="false" :max_height="limitHeightGrd2" :filter_paras="[ P_TLG_ROUTING_M_PK, P_SEARCH ]" :update_paras="[ 'PK', 'TLG_ROUTING_ITEM_M_PK', 'WP_SEQ', 'WP_NAME', 'ACTIVE', 'ST_CYCLE_TIME', 'ST_WORK_TIME', 'SS_TIME_UOM', 'FULL_CAVITY', 'INV_YN', 'RESULT_YN', 'ITEM_CREATION', 'LOSS_RATE', 'QUANTITY', 'ATT1_NUM', 'ATT2_NUM', 'ATT3_NUM', 'ATT1_CHAR', 'ATT2_CHAR', 'ATT3_CHAR', 'ITEM_VIRTUAL' ]" :header="headerRightDown" />
            </v-card>
          </v-col>
        </v-row>
      </v-card>
    </v-col>
  </v-row>
  <confirmdialog ref="confirmDialogAll" @onConfirm="onClickButton('btnAgreeCF')" @onDisConfirm="onClickButton('btnDisAgreeCF')"></confirmdialog>
  <alertdialog ref="alertDialog"> </alertdialog>
  <routingdialog ref="refRoutingDialog" @callBackData="onCallBackData"></routingdialog>
</v-container>
</template>

<script>
import alertdialog from "@/components/dialog/AlertDialog";
import confirmdialog from "@/components/dialog/ConfirmDialog";
import routingdialog from "@/components/dialog/RoutingDialog";

export default {
  layout: "default",
  middleware: "user",
  components: {
    confirmdialog,
    alertdialog,
    routingdialog
  },
  data: () => ({
    headerLeft: [],
    headerRightUp: [],
    headerRightDown: [],
    mCompany: "",
    lstRoutingGroup: [],
    lstWorkProcess: [],
    lstItemGroup: [],
    P_ITEM_PK: '',
    P_ROUTING: '',
    P_TLG_ROUTING_M_PK: '',
    P_SEARCH: '',

    P_ITEM_PK_COPY: '',
    P_TLG_ROUTING_M_PK_COPY: '',
    flag_copy: '',

    modelSearch: {
      P_ROUTING: '',
      P_TCO_ITEMGRP_PK: '',
      P_ITEM: '',
      P_MAP_YN: 'N'
    },

    objClick: ''

  }),
  async created() {
    this.getCommonCode();
    this.initHeader()
  },
  watch: {

  },
  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    limitHeightGrd1() {
      return this.windowHeight / 3
    },
    limitHeightGrd2() {
      return this.windowHeight / 3
    }
  },
  mounted() {
    /*TODO: */
    //this.LG_LST_4005020( ["COMPANY",""]);

  },
  methods: {
    initHeader(){
      this.headerLeft = [
        { dataField: 'PK', caption: 'PK', allowEditing: false, visible: false },
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: true },
        { dataField: 'ITEM_CODE', caption: this.$t('ITEM_CODE'), allowEditing: false },
        { dataField: 'ITEM_NAME', caption: this.$t('ITEM_NAME'), allowEditing: false },
        { dataField: 'UOM', caption: this.$t('UOM'), allowEditing: false },
        { dataField: 'TLG_IT_ITEM_PK', caption: 'TLG_IT_ITEM_PK', allowEditing: false, visible: false }
      ]
      this.headerRightUp = [
        { dataField: 'PK', caption: 'PK', allowEditing: false, visible: false },
        { dataField: 'TLG_ROUTING_M_PK', caption: 'TLG_ROUTING_M_PK', allowEditing: false, visible: false },
        { dataField: 'TLG_IT_ITEM_PK', caption: 'TLG_IT_ITEM_PK', allowEditing: false, visible: false },
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
        { dataField: 'ROUTING_ID', caption: this.$t('routing_id'), allowEditing: false },
        { dataField: 'ROUTING_NAME', caption: this.$t('routing_name'), allowEditing: false },
        { dataField: 'USE_YN', caption: this.$t('use_yn'), allowEditing: true, dataType: 'checkbox' },
        { dataField: 'APPLY_FROM_DT', caption: this.$t('apply_from_dt'), allowEditing: true, dataType: 'date' },
        { dataField: 'APPLY_TO_DT', caption: this.$t('apply_to_dt'), allowEditing: true, dataType: 'date' },
        { dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: true },
      ]
      this.headerRightDown = [
        { dataField: 'PK', caption: 'PK', allowEditing: false, visible: false },
        { dataField: 'TLG_ROUTING_ITEM_M_PK', caption: 'TLG_ROUTING_ITEM_M_PK', allowEditing: false, visible: false },
        { dataField: 'WP_SEQ', caption: this.$t('seq'), allowEditing: false },
        { dataField: 'WP_NAME', caption: this.$t('wp_name'), allowEditing: false },
        { dataField: 'ACTIVE', caption: this.$t('use_yn'), allowEditing: false, dataType: 'checkbox' },
        { dataField: 'ST_CYCLE_TIME', caption: this.$t('st_cycle_time'), allowEditing: true, formatFloat: 2 },
        { dataField: 'ST_WORK_TIME', caption: this.$t('st_work_time'), allowEditing: true, formatFloat: 2 },
        { dataField: 'SS_TIME_UOM', caption: this.$t('ss_time_uom'), allowEditing: true },
        //{dataField: 'FULL_CAVITY',caption: this.$t('full_cavity'), allowEditing: true },
        { dataField: 'INV_YN', caption: this.$t('inv_yn'), allowEditing: true, dataType: 'checkbox' },
        { dataField: 'RESULT_YN', caption: this.$t('result_yn'), allowEditing: true, dataType: 'checkbox' },
        { dataField: 'ITEM_CREATION', caption: this.$t('item_creation'), allowEditing: true, dataType: 'checkbox' },
        { dataField: 'LOSS_RATE', caption: this.$t('loss_rate'), allowEditing: true, formatFloat: 6 },
        { dataField: 'QUANTITY', caption: this.$t('quantity'), allowEditing: true, formatFloat: 6 },
        { dataField: 'ATT1_NUM', caption: this.$t('att1_num'), allowEditing: true, visible: false },
        { dataField: 'ATT2_NUM', caption: this.$t('att2_num'), allowEditing: true, visible: false },
        { dataField: 'ATT3_NUM', caption: this.$t('att3_num'), allowEditing: true, visible: false },
        { dataField: 'ATT1_CHAR', caption: this.$t('att1_char'), allowEditing: true, visible: false },
        { dataField: 'ATT2_CHAR', caption: this.$t('att2_char'), allowEditing: true, visible: false },
        { dataField: 'ATT3_CHAR', caption: this.$t('att3_char'), allowEditing: true, visible: false },
        { dataField: 'ITEM_VIRTUAL', caption: this.$t('item_virtual'), allowEditing: false },
        ]
    },
    onAfterLoadGrid(id) {
      if (id == 1) {
        //this.txtRows = this.$refs.refGrdFinishGood.getDataSource().length;
        //let total_qty = 0;
        if (this.$refs.grdDetail01.getDataSource().length > 0) {
          this.P_TLG_ROUTING_M_PK = this.$refs.grdDetail01.getDataSource()[0].PK;
          this.$refs.grdDetail02.loadData();
        }

      }
    },

    onCellCickGrdDetail00(_event) {
      if (this.flag_copy == "Y") {
        this.objClick = "COPY";
        this.P_ITEM_PK_COPY = _event.data.PK;
        this.P_ITEM_PK = _event.data.PK;
        this.$refs.confirmDialogAll.showConfirm(this.$t("are_you_sure_to_paste_for_this_item"));
      } else {
        this.P_ITEM_PK = _event.data.PK;
        if (this._hasValue(this.P_ITEM_PK)) {
          this.$refs.grdDetail01.loadData();
        }
      }

    },

    onCellCickGrdDetail01(_event) {

      this.P_TLG_ROUTING_M_PK = _event.data.PK;
      if (this._hasValue(this.P_TLG_ROUTING_M_PK)) {
        if (_event.data._rowstatus == 'i') {
          this.$refs.grdDetail02.Clear();
          return;
        }
        this.$refs.grdDetail02.loadData();
      }
    },

    onClickButton(obj) {
      if (obj != 'btnAgreeCF' && obj != 'btnDisAgreeCF') {
        this.objClick = obj;
      }

      switch (obj) {
        case "searchGrd0":
          this.$refs.grdDetail00.loadData();
          break;
        case "searchGrd1":

          this.$refs.grdDetail01.loadData();
          break;
        case "searchGrd2":
          this.$refs.grdDetail02.loadData();
          break;
        case "addNew1":
          this.$refs.refRoutingDialog.dialogIsShow = true;
          // let insertRow = {};
          // insertRow.PK = this._uniqueID();
          // insertRow.SEQ = this.$refs.grdDetail01.getDataSource().length + 1 ;
          // insertRow.ACTIVE = 'Y' ;
          // this.$refs.grdDetail01.addRowStruct(insertRow);
          break;
        case "btnSave1":
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_save"));

          break;
        case "btnDelete1":
          this.$refs.grdDetail01.deleteRows();
          break;
        case "btnUnDelete1":
          this.$refs.grdDetail01.unDeleteRows();
          break;
        case "searchGrd2":
          this.$refs.grdDetail02.loadData();
          break;
        case "btnSave2":
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnDelete2":
          this.$refs.grdDetail02.deleteRows();
          break;
        case "btnUnDelete2":
          this.$refs.grdDetail02.unDeleteRows();
          break;

        case "btnLoadingNewRouting":
          if (!this._hasValue(this.P_TLG_ROUTING_M_PK)) {
            this.$refs.alertDialog.showAlert("warning", "Error", "please_select_routing");
            return;
          } else {
            this.$refs.confirmDialogAll.showConfirm(this.$t("are_you_sure_to_load_new_routing_automatically"));
          }
          break;
        case "btnCopyGrd1":
          this.flag_copy = "";
          if (this.$refs.grdDetail01.getSelectRowsData().length > 0) {
            this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_to_copy_this_routing_if_yes_select_item_on_left_grid_to_paste"));
          }
          break;

        case "btnAgreeCF":
          switch (this.objClick) {
            case "btnSave1":
              this.$refs.grdDetail01.saveData();
              break;

            case "btnSave2":
              this.$refs.grdDetail02.saveData();
              break;
            case "btnLoadingNewRouting":
              this.OnAutoLoad();
              break;
            case "btnCopyGrd1":
              this.P_TLG_ROUTING_M_PK_COPY = this.$refs.grdDetail01.getSelectRowsData()[0].PK;
              this.flag_copy = "Y";
              break;
            case "COPY":
              this.OnCopy();
              break;

          }
          break;
        case "btnDisAgreeCF":
          switch (this.objClick) {
            case "COPY":
              this.flag_copy = "";
              this.P_TLG_ROUTING_M_PK_COPY = "";
              this.P_ITEM_PK_COPY = "";
              if (this._hasValue(this.P_ITEM_PK)) {
                this.$refs.grdDetail01.loadData();
              }
              break;

          }
          break;
      }
    },

    /*NOTE: */
    async OnAutoLoad(action) {
      const dso = {
        type: "process",
        updpro: "LG_PRO_4005020_AUTO",
        para: [this.P_TLG_ROUTING_M_PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t(row[0].RTN_MESS));
        this.$refs.grdDetail01.loadData();
      }
    },

    /*NOTE: */
    async OnCopy(action) {
      const dso = {
        type: "process",
        updpro: "LG_PRO_4005020_COPY",
        para: [this.P_TLG_ROUTING_M_PK_COPY, this.P_ITEM_PK_COPY],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t(row[0].RTN_MESS));
        this.flag_copy = "";
        this.P_TLG_ROUTING_M_PK_COPY = "";
        this.P_ITEM_PK_COPY = "";
        if (this._hasValue(this.P_ITEM_PK)) {
          this.$refs.grdDetail01.loadData();
        }
      }
    },

    onCallBackData(objData) {
      if (objData) {

        objData.forEach(item => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail01.getDataSource().length + 1;
          insertRow.TLG_ROUTING_M_PK = item.PK;
          insertRow.TLG_IT_ITEM_PK = this.P_ITEM_PK;
          insertRow.ROUTING_ID = item.ROUTING_ID;
          insertRow.ROUTING_NAME = item.ROUTING_NAME;
          insertRow.USE_YN = 'Y';
          insertRow.APPLY_FROM_DT = item.FR_DATE;
          insertRow.APPLY_TO_DT = item.TO_DATE;
          insertRow.DESCRIPTION = item.DESCRIPTION;

          this.$refs.grdDetail01.addRowStruct(insertRow);

        });
      }

    },

    async getCommonCode() {
      this.lstRoutingGroup = await this._getCommonCode('LGPC0309', this.mCompany);
      // this.$refs.grdDetail01.reRender() ; 
      this.lstItemGroup = await this._execSQL("select pk, grp_cd || ' * ' || grp_nm text from tlg_it_itemgrp where del_if = 0 and use_yn = 'Y' order by grp_cd");
      this.lstItemGroup.unshift({
        PK: '',
        TEXT: ''
      });
      this.lstWorkProcess = await this._execSQL("select w.pk, w.wp_id || ' * ' || w.wp_name name from tlg_pb_work_process w where w.del_if = 0 and w.wi_yn = 'Y' order by w.tlg_pb_process_pk, w.wp_id");
    },

  },
}
</script>
