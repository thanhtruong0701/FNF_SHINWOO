<template>
<v-container fluid class="px-0 pt-0">
  <v-row no-gutters>
    <v-col cols="12">
      <v-card class="pa-1" outlined tile>
        <v-container fluid class="py-0">
          <v-row align="center" justify="space-between">
            <v-col md="4">
              <BaseInput v-model="P_ROUTING" :label="$t('routing')" @keyPressEnter="onClickButton('searchGrd1')" />
            </v-col>

            <v-col md="8" class="text-right">
              <v-row justify="end" class="mr-1">
                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('searchGrd1')" />
                <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" @onclick="onClickButton('addNew1')" />
                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave1')" />
                <BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onClickButton('btnUnDelete1')" />
                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDelete1')" />
              </v-row>
            </v-col>
          </v-row>
        </v-container>
      </v-card>
    </v-col>
  </v-row>
  <v-row align="center" justify="center">
    <v-col cols="12" class="py-0">
      <v-card outlined tile v-resize="onResize">
        <DataGridView column-resizing-mode="widget" ref="grdDetail01" sel_procedure="LG_SEL_4005010_0_NOCACHE" upd_procedure="LG_UPD_4005010_0" select_mode="MultipleHideBox" :auto_load="false" :max_height="limitHeightGrd1" @cellClick="onCellCickGrdDetail01" :filter_paras="[ this.P_ROUTING ]" :update_paras="[ 'PK', 'SEQ', 'ROUTING_ID', 'ROUTING_NAME', 'ACTIVE', 'FR_DATE', 'TO_DATE', 'DESCRIPTION', 'ROUTING_GROUP', 'SUM_LOSS_RATE' ]" :header="headerUp" />
      </v-card>
    </v-col>
  </v-row>
  <v-row no-gutters>
    <v-col cols="12">
      <v-card outlined tile>
        <v-container fluid class="py-0">
          <v-row align="center" justify="space-between">
            <v-col md="12">
              <v-row justify="end" class="mr-1">
                <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" @onclick="onClickButton('addNew2')" />
                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave2')" />
                <BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onClickButton('btnUnDelete2')" />
                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDelete2')" />
              </v-row>

            </v-col>
          </v-row>
        </v-container>
      </v-card>
    </v-col>
  </v-row>
  <v-row align="center" justify="center">
    <v-col cols="12" class="py-0">
      <v-card outlined tile>
        <DataGridView column-resizing-mode="widget" ref="grdDetail02" sel_procedure="LG_SEL_4005010_1_NOCACHE" upd_procedure="LG_UPD_4005010_1" select_mode="MultipleHideBox" :auto_load="false" :max_height="limitHeightGrd2" :filter_paras="[ this.P_TLG_ROUTING_M_PK ]" :update_paras="[ 'PK', 'TLG_ROUTING_M_PK', 'WP_SEQ', 'TLG_PB_WORK_PROCESS_PK', 'ACTIVE', 'ST_CYCLE_TIME', 'FULL_CAVITY', 'INV_YN', 'RESULT_YN', 'LOSS_RATE', 'DESCRIPTION', 'ATT1_NUM', 'ATT2_NUM', 'ATT3_NUM', 'ATT1_CHAR', 'ATT2_CHAR', 'ATT3_CHAR' ]" :header="headerDown" />
      </v-card>
    </v-col>
  </v-row>
  <confirmdialog ref="confirmDialogAll" @onConfirm="onClickButton('btnAgreeCF')"></confirmdialog>
  <alertdialog ref="alertDialog"> </alertdialog>
</v-container>
</template>

<script>
import alertdialog from "@/components/dialog/AlertDialog";
import confirmdialog from "@/components/dialog/ConfirmDialog";

export default {
  layout: "default",
  middleware: "user",
  components: {
    confirmdialog,
    alertdialog
  },
  data: () => ({
    headerUp: [],
    headerDown: [],
    mCompany: "",
    lstRoutingGroup: [],
    lstWorkProcess: [],
    P_ROUTING: '',
    P_TLG_ROUTING_M_PK: '',

    objClick: ''

  }),
  async created() {
    await this.getCommonCode();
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
    //this.LG_LST_4005010( ["COMPANY",""]);
  },
  methods: {
    initHeader(){
      this.headerUp = [
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
        { dataField: 'ROUTING_ID', caption: this.$t('routing_id'), allowEditing: true },
        { dataField: 'ROUTING_NAME', caption: this.$t('routing_name'), allowEditing: true },
        { dataField: 'ACTIVE', caption: this.$t('use_yn'), allowEditing: true, dataType: 'checkbox' },
        { dataField: 'FR_DATE', caption: this.$t('fr_date'), allowEditing: true, dataType: 'date' },
        { dataField: 'TO_DATE', caption: this.$t('to_date'), allowEditing: true, dataType: 'date' },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true },
        {
          dataField: 'ROUTING_GROUP', caption: this.$t('routing_group'), allowEditing: true,
          lookup: { dataSource: this.lstRoutingGroup, displayExpr: 'NAME', valueExpr: 'CODE' }
        },
        { dataField: 'SUM_LOSS_RATE', caption: this.$t('sum_loss_rate'), allowEditing: false, formatFloat: 6 }
      ]
      this.headerDown = [
        { dataField: 'PK', caption: 'PK', allowEditing: false, visible: false },
        { dataField: 'TLG_ROUTING_M_PK', caption: 'TLG_ROUTING_M_PK', allowEditing: false, visible: false },
        { dataField: 'WP_SEQ', caption: this.$t('seq'), allowEditing: true },
        {
          dataField: 'TLG_PB_WORK_PROCESS_PK', caption: 'TLG_PB_WORK_PROCESS_PK', allowEditing: true,
          lookup: { dataSource: this.lstWorkProcess, displayExpr: 'NAME', valueExpr: 'PK' }
        },
        { dataField: 'ACTIVE', caption: this.$t('use_yn'), allowEditing: true, dataType: 'checkbox' },
        { dataField: 'ST_CYCLE_TIME', caption: this.$t('st_cycle_time'), allowEditing: true },
        { dataField: 'FULL_CAVITY', caption: this.$t('full_cavity'), allowEditing: true },
        { dataField: 'INV_YN', caption: this.$t('inv_yn'), allowEditing: true, dataType: 'checkbox' },
        { dataField: 'RESULT_YN', caption: this.$t('result_yn'), allowEditing: true, dataType: 'checkbox' },
        { dataField: 'LOSS_RATE', caption: this.$t('loss_rate'), allowEditing: true, formatFloat: 6 },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true },
        { dataField: 'ATT1_NUM', caption: this.$t('att1_num'), allowEditing: true, visible: false },
        { dataField: 'ATT2_NUM', caption: this.$t('att2_num'), allowEditing: true, visible: false },
        { dataField: 'ATT3_NUM', caption: this.$t('att3_num'), allowEditing: true, visible: false },
        { dataField: 'ATT1_CHAR', caption: this.$t('att1_char'), allowEditing: true, visible: false },
        { dataField: 'ATT2_CHAR', caption: this.$t('att2_char'), allowEditing: true, visible: false },
        { dataField: 'ATT3_CHAR', caption: this.$t('att3_char'), allowEditing: true, visible: false },
      ]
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
      if (obj != 'btnAgreeCF') {
        this.objClick = obj;
      }

      switch (obj) {
        case "searchGrd1":
          this.$refs.grdDetail01.loadData();
          break;
        case "addNew1":
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail01.getDataSource().length + 1;
          insertRow.ACTIVE = 'Y';

          this.$refs.grdDetail01.addRowStruct(insertRow);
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
        case "addNew2":
          if (this.$refs.grdDetail01.getDataSource().length > 0 && this._hasValue(this.P_TLG_ROUTING_M_PK)) {
            let insertRow2 = {};
            insertRow2.PK = this._uniqueID();
            insertRow2.TLG_ROUTING_M_PK = this.P_TLG_ROUTING_M_PK;
            insertRow2.WP_SEQ = this.$refs.grdDetail02.getDataSource().length + 1;
            insertRow2.ACTIVE = 'Y';
            this.$refs.grdDetail02.addRowStruct(insertRow2);
          }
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

        case "btnAgreeCF":
          switch (this.objClick) {
            case "btnSave1":
              this.$refs.grdDetail01.saveData();
              break;

            case "btnSave2":
              this.$refs.grdDetail02.saveData();
              break;

          }

          break;
      }
    },
    async getCommonCode() {
      this.lstRoutingGroup = await this._getCommonCode('LGPC0309', this.mCompany);
      // this.$refs.grdDetail01.reRender() ; 
      this.lstWorkProcess = await this._execSQL("select w.pk, w.wp_id || ' * ' || w.wp_name name from tlg_pb_work_process w where w.del_if = 0 and w.wi_yn = 'Y' order by w.tlg_pb_process_pk, w.wp_id");
      this.initHeader()
    },

  },
}
</script>
