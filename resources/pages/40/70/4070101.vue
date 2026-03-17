<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row no-gutters>
      <!--right panel-->
      <v-col class="pa-1" cols="12">
        <v-row dense>
          <v-col cols="12">
            <v-card>
              <v-row dense class="pl-5 pt-2 pr-2">
                <v-col cols="2">
                  <BaseCardLabel :title="$t('today')" @click="onClick('dbTopBar')">
                    <template v-slot:append>
                      <DatePicker :isClearable="true" :defaultType="'today'" :isDisabled="true" :inputValue="getToday"
                        @returnValue="getToday = $event"></DatePicker>
                    </template>
                  </BaseCardLabel>
                </v-col>
                <v-col cols="2">
                  <BaseCardLabel :title="$t('wi')" :value='arrTopBar.WI' />
                </v-col>
                <v-col cols="2">
                  <BaseCardLabel :title="$t('wi_result')" :value='arrTopBar.WI_RESULT' />
                </v-col>
                <v-col cols="2">
                  <BaseCardLabel :title="$t('wi_close')" :value='arrTopBar.WI_CLOSE' />
                </v-col>
                <v-col cols="2">
                  <BaseCardLabel :title="$t('result_slip')" :value='arrTopBar.RESULT_SLIP' />
                </v-col>
                <v-col cols="2">
                  <BaseCardLabel :title="$t('prod_income_slip')" :value='arrTopBar.PROD_IN_SLIP' />
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>

        <v-row dense class="pl-5 pt-5 pr-2">
          <v-col cols="4" class="container__half">
            <v-row dense>
              <v-col cols="7">
                <BaseSelect :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-text="TEXT"
                  item-value="PK" />
              </v-col>
              <v-col cols="5">
                <div class="d-flex">
                  <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('grdSel')"
                    :disabled="isProcessing" />
                  <BaseButton icon_type="set" :btn_text="$t('load_result')" @onclick="onClick('PROCESS')"
                    :disabled="isProcessing" />
                </div>
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="4">
                <BaseInput :label="$t('wi_no')" v-model="txtWiNo" @keyPressEnter="onClick('grdSel')"/>
              </v-col>
              <v-col cols="4">
                <BaseDatePicker start :label="$t('wi_from')" v-model="dtWiFrom" />
              </v-col>
              <v-col cols="4">
                <BaseDatePicker default :label="$t('wi_to')" v-model="dtWiTo" />
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="6">
                <BaseInput :label="$t('order_no')" v-model="txtPoNo" @keyPressEnter="onClick('grdSel')"/>
              </v-col>
              <v-col cols="6">
                <BaseInput :label="$t('item')" v-model="txtItem" @keyPressEnter="onClick('grdSel')"/>
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="12" class="pt-2">
                <DataGridView ref="grdData" :allowEditing="false" :filterRow="true" :max_height="grdInitHeight - 50"
                  :header="grdInitHeader" @cellClick="onGrdCellClick" :sel_procedure="grdProcSel"
                  :filter_paras="grdSelParas" />
              </v-col>
            </v-row>
          </v-col>
          <v-col cols="8" class="container__half">
            <v-row dense class="pa-2">
              <v-col cols="2">
                <BaseSelect item-value="CODE" item-text="NAME" :label="$t('line')" :lstData="cboLineSet"
                  v-model="selected_set_line"></BaseSelect>
              </v-col>
              <v-col cols="1">
                <v-row justify="begin">
                  <BaseButton icon_type="set" onlyIcon @onclick="onSetLine('LINE')" />
                </v-row>
              </v-col>
              <v-col cols="9">
                <v-row dense class="pa-2">
                  <v-spacer></v-spacer>
                  <div class="d-flex">
                    <!-- onClick('grdProdConfirm','CONFIRM') -->
                    <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="onClick('grdProdConfirmDlg')"
                      :disabled="isProcessing" />
                    <BaseButton icon_type="cancel" :btn_text="$t('cancel')"
                      @onclick="onClick('grdProdCancel', 'CANCEL')" :disabled="isProcessing" />
                    <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('grdProdSave')"
                      :disabled="isProcessing || l_info_wi == 'Y'" />
                    <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('grdProdDelete')"
                      :disabled="isProcessing || l_info_wi == 'Y'" />
                    <BaseButton icon_type="save" :v-if="user.USER_ID == 'vng-154' || user.USER_ID == 'vng-284'"
                      :btn_text="$t('save')" @onclick="onClick('grdProdSave')" :disabled="isProcessing" />
                    <BaseButton icon_type="copy" :btn_text="$t('copy_wi_item')" @onclick="onClick('grdD2DataCopy')"
                      :disabled="isProcessing" />
                  </div>
                </v-row>
              </v-col>
            </v-row>
            <v-row no-gutters>
              <v-col cols="12">
                <div>
                  <v-btn x-small class="blue lighten-4" dark> {{ $t('production_result') }}</v-btn>
                </div>
              </v-col>
            </v-row>
            <v-row no-gutters>
              <v-col cols="12">
                <DataGridView ref="grdD2Data" @onCellPrepared="onCellPrepared" @cellClick="onGrdD2CellClick"
                  @cellDblClick="onCellDblClickGrd2" :filterRow="false" :max_height="grdInitHeight / 2 - 50"
                  :header="grdInitD2Header" :sel_procedure="grdProcD2Sel" :filter_paras="grdSelD2Paras"
                  :upd_procedure="grdProcD2Upd" :update_paras="grdUpdD2Paras" @row-updated="checkUpdatedGrdD2Data"
                  @setDataSource="onSetDataSourceGrdD2Data" />
              </v-col>
            </v-row>
            <v-row no-gutters class="pt-1">
              <v-col cols="12">
                <BaseTabs>
                  <BaseTab eager :name="$t('consumption_line_result')">
                    <v-row no-gutters>
                      <v-col md="12" class="d-flex justify-end">
                        <BaseButton icon_type="add" :btn_text="$t('addnew')" @onclick="onClick('POP_D2ADD')"
                          :disabled="isProcessing || l_info_wi == 'Y'" />
                        <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('POP_D2DEL')"
                          :disabled="isProcessing || l_info_wi == 'Y'" />
                      </v-col>
                    </v-row>
                    <v-row no-gutters>
                      <v-col md="12">
                        <DataGridView ref="grdD3Data" @onCellPrepared="onCellPrepared_BOM"
                          @cellDblClick="onGrdD3CellClick" :header="grdInitD3Header"
                          :max_height="grdInitHeight / 2 - 50" :allowEditing="true" :sel_procedure='grdProcD3Sel'
                          :filter_paras="grdSelD3Paras" :upd_procedure="grdProcD3Upd" :update_paras="grdUpdD3Paras"
                          @row-updated="checkUpdatedItem" @callSaveResult="onCallSaveResult" />
                      </v-col>
                    </v-row>
                  </BaseTab>
                  <BaseTab eager :name="$t('none_work_log')">
                    <v-row no-gutters>
                      <v-col md="3">
                        <BaseInput :label="$t('total_time')" v-model="totalTime" readonly />
                      </v-col>
                      <v-col md="9" class="d-flex justify-end">
                        <BaseButton icon_type="add" @onclick="onClick('addNW')" :disabled="isProcessing" />
                        <BaseButton icon_type="delete" @onclick="onClick('deleteNW')" :disabled="isProcessing" />
                        <BaseButton icon_type="save" @onclick="onClick('saveNW')" :disabled="isProcessing" />
                      </v-col>
                    </v-row>
                    <v-row no-gutters>
                      <v-col md="12" class="py-0">
                        <BaseGridView ref="grdNW" selectionmode="multiplerows" :max_height="grdInitHeight / 2 - 50"
                          @onAfterLoadData="onAfterLoadDataNW" @row-updated="cellEndEditNW" :header="grdInitNWHeader"
                          sel_procedure="LG_SEL_4070101_NW" upd_procedure="LG_UPD_4070101_NW"
                          :filter_paras="[TLG_PRO_DAILY_INPUT_PK]"
                          :update_paras="['PK', 'TLG_PB_LINE_PK', 'TLG_PB_WORK_PROCESS_PK', 'TLG_IT_ITEM_PK', 'TLG_MA_MOLD_PK', 'TLG_WI_PLAN_PK', 'TLG_PRO_DAILY_INPUT_PK', 'FR_DT', 'FR_TIME', 'TO_DT', 'TO_TIME', 'TOTAL_TIME', 'NONE_WORK_TIME', 'NONE_WORK_REASON', 'DESCRIPTION']" />
                      </v-col>
                    </v-row>
                  </BaseTab>
                </BaseTabs>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <v-dialog max-width="1000" v-model="dlgStockInLot" persistent>
      <v-card light :width="1000">
        <v-card-title class="headline primary-gradient white--text py-1 px-1">
          <span>{{ $t("bom_maping_stock_in_lot_no") }}</span>
          <v-spacer></v-spacer>
          <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick"
            :btn_text="$t('close')" @onclick="dlgStockInLot = false" />
        </v-card-title>
        <v-card-text>
          <v-row no-gutters class="pa-2">
            <v-spacer></v-spacer>
            <div class="d-flex">
              <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('SEARCH_LOT')"
                :disabled="isProcessing" />

              <BaseButton icon_type="select" :btn_text="$t('select')" @onclick="onClick('SELECT_LOT')"
                :disabled="isProcessing" />
            </div>
          </v-row>
          <v-row no-gutters>
            <v-col cols="12">
              <DataGridView ref="grdDetail" :allowEditing="false" :filterRow="true" :max_height="300"
                :header="grdStockInBomLot" sel_procedure="LG_SEL_4060100_BOM_LOT" :filter_paras="[txtBomItemPk]" />
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
    </v-dialog>
    <!--===[E][layout]===-->
    <!--===[B][include component tag]===-->
    <confirm-dialog ref="dlgConfirm" @onConfirm="onrtnConfirm"></confirm-dialog>
    <!-- <free-item-dialog ref="dlgItemPop" @callBackData="callBackFreeItem" /> -->
    <FreeItemDialog ref="freeIDialog" @callBackData="callBackFreeItem" />
    <dialog-mold ref="refDialogMold" @callBackData="callBackMold"></dialog-mold>
    <dialog-none-work-time ref="refNoneWorkTime" @callBackData="callBackNonTime"></dialog-none-work-time>
    <dialog-map-user ref="refMapUser" @callBackData="callBackMapUser"></dialog-map-user>
    <dialog-act-cavity ref="refDialogActCavity" @callBackData="callBackActCavity"></dialog-act-cavity>
    <GwLoading :visible="showLoading" />
    <!--===[E][include component tag]===-->
  </v-container>
</template>

<style>
.container__half {
  flex: 1;
}
</style>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import FreeItemDialog from '@/components/dialog/FreeItemDialog'
import DialogMold from "@/components/part/40/70/4070050_pop02";
import DialogNoneWorkTime from "@/components/part/40/70/4070050_pop03";
import DialogMapUser from "@/components/part/40/70/4070050_pop04";
import DialogActCavity from "@/components/part/40/70/4070050_pop05";
import moment from "moment";
export default {
  components: {
    ConfirmDialog,
    FreeItemDialog,
    DialogMold,
    DialogNoneWorkTime,
    DialogMapUser,
    DialogActCavity
  },
  data: () =>
  ({
    showLoading: false,
    typeSite: "OT MOTOR",
    objQtyGrdD3: {},
    actClick: '',
    actGrid: '',
    getToday: '',
    selCompany: "",
    cboCompany: [],
    selBizPlace: "",
    cboBizPlace: [],
    txtWiNo: "",
    dtWiFrom: "",
    dtWiTo: "",
    txtPoNo: "",
    txtItem: "",
    dlgModify: false,
    arrTopBar: {},
    rowDataWi: {},
    cboLine: [],
    cboWiShift: [],
    cellDblClickGrdDetail: [],
    cboLine2: [],
    chk_TLG_PB_WORK_PROCESS_PK: '',
    l_tlg_it_item_pk: "",
    l_tlg_routin_wi: "",
    itemWP: "",
    lstWP: [],
    itemST: "",
    lstST: [],
    dlgStockInLot: false,
    l_pk: null,
    txtBomItemPk: null,
    l_info_wi: 'N',
    cboLineSet: [],
    selected_set_line: '',
    chk_WI_TLG_PB_LINE_GROUP_PK: '',
    TLG_PRO_DAILY_INPUT_PK: '',
    totalTime: '',
  }),
  async created() {
    this.arrTopBar = {
      WI: '0',
      WI_RESULT: '0',
      WI_CLOSE: '0',
      RESULT_SLIP: '0',
      PROD_IN_SLIP: '0'
    }
    this._getCompany();
    this.selCompany = this.user.TCO_COMPANY_PK;
    this.onGetLine();
    let lstCommoncode = await this._getCommonCode2(['LGPC0020'], this.user.TCO_COMPANY_PK);
    if (lstCommoncode.length == 0 || lstCommoncode == null) {
      console.info("Please check common code data. Cannot get common code.");
      return;
    }
    this.cboWiShift = lstCommoncode[0];

    this.initDataList();
    // console.clear();
  },
  watch: {
    selCompany(val) {
      if (val) {
        this._getBizPlace();
        this.onClick('dbTopBar');
      }
    },
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    grdInitHeight() {
      return this._calculateHeight(this.formContainerHeight, 75)
    },
    grdProcSel() {
      const _grdProcSel = 'LG_SEL_4070101_01_NOCACHE';
      return _grdProcSel;
    },
    grdSelParas() {
      const _grdSelParas = [this.selCompany, this.selBizPlace, this.txtWiNo, this.dtWiFrom, this.dtWiTo, this.txtPoNo, this.txtItem];
      return _grdSelParas;
    },
    grdInitHeader() {
      const _grdInitDHeader = [
				{ dataField: "SEQ", caption: this.$t("no"), width: "auto", dataType: "number", formatFloat: 0, allowEditing: false, width: "50", },
				{ dataField: "PROD_INCOME_YN", caption: this.$t("confirm"), width: "auto", allowEditing: false, width: "50" },
				{ dataField: "RESULT_YN", caption: this.$t("result"), width: "auto", allowEditing: false, width: "50" },
				{ dataField: "LOT_NO", caption: this.$t("lot_no"), width: "auto", allowEditing: false, width: "50" },
				{ dataField: "WI_NO", caption: this.$t("wi_no"), width: "auto", allowEditing: false, width: "50" },
				{ dataField: "WI_DATE", caption: this.$t("wi_date"), width: "auto", dataType: "date", allowEditing: false, width: "50" },
				{ dataField: "PROD_ITEM_CD_NM", caption: this.$t("prod_item_cd_nm"), width: "auto", allowEditing: false },
				{ dataField: "UOM", caption: this.$t("uom"), width: "auto", allowEditing: false },
				{ dataField: "WI_QTY", caption: this.$t("wi_qty"), width: "auto", dataType: "number", formatFloat: 0, allowEditing: false },
				{ dataField: "WI_START_DT", caption: this.$t("wi_start_dt"), width: "auto", dataType: "date", allowEditing: false },
				{ dataField: "WI_END_DT", caption: this.$t("wi_end_dt"), width: "auto", dataType: "date", allowEditing: false },
				{ dataField: "PERSON_CHARGE", caption: this.$t("person_charge"), width: "auto", allowEditing: false },
				{ dataField: "CONTENT", caption: this.$t("content"), width: "auto", allowEditing: false },
				{ dataField: "SPECIALTY_REMARK", caption: this.$t("specialty_remark"), width: "auto", allowEditing: false } 
			];
      return _grdInitDHeader;
    },
    grdProcD2Sel() {
      const _grdProcD2Sel = 'LG_SEL_4070101_PROD_RESULT_01';
      return _grdProcD2Sel;
    },
    grdProcD2Upd() {
      const _grdProcD2Upd = 'LG_UPD_4070101_PROD_RESULT_01';
      return _grdProcD2Upd;
    },
    grdUpdD2Paras() {
      const _grdUpdD2Paras = ["PK", "WORK_DT", "WORK_SHIFT", "WP_NM", "TLG_PB_LINE_PK", "TLG_IT_ITEM_PK", "ITEM_CODE", "ITEM_NAME", "GOOD_QTY", "NG_QTY", "EMP_NAME", "MACHINE_CT", "TOTAL_CT", "MACHINE_STD_TIME", "TOTAL_STD_TIME", "WORK_TIME", "NONE_WORK_TIME", "TLG_MA_MOLD_PK", "MOLD_CODE", "ACT_CAVITY", "ATT2", "ATT3", "ATT4", "ATT5", "OPERATING_RATE", "PERFORMANCE_OEE", "OK_QTY_RATE", "ATT1", "WI_NO", "LOT_NO", "TLG_WI_PLAN_PK", "REF_TABLE_NAME", "REF_TABLE_PK", "TLG_SA_SALEORDER_D_PK", "TLG_WI_MASTER_M_V3_PK", "TLG_WI_MASTER_D_V3_PK", "TLG_PRO_DAILY_INPUT_PK", "WP_PK", "TLG_PB_PROCESS_PK", "CHARGER_NM",
        "CLE_DATE_FROM", "CLE_TIME_FROM", "CLE_DATE_TO", "CLE_TIME_TO", "CLE_TIME_TOTAL", "REP_DATE_FROM", "REP_TIME_FROM", "REP_DATE_TO", "REP_TIME_TO", "REP_TIME_TOTAL",
        "RUN_DATE_FROM", "RUN_TIME_FROM", "RUN_DATE_TO", "RUN_TIME_TO", "RUN_TIME_TOTAL",
        "CAVITY_QTY", "SHOT_QTY", "WI_TLG_PB_LINE_GROUP_PK", "REMARK"];
      return _grdUpdD2Paras;
    },
    grdSelD2Paras() {
      const _grdSelD2Paras = [this.rowDataWi.PK];
      return _grdSelD2Paras;
    },
    grdInitD2Header() {
      let _grdInitD2Header = [
				{ dataField: "WI_NO", caption: this.$t('wi_no'), dataType: "string", allowEditing: "false", width: "100", fixed: true },
				{ dataField: "LOT_NO", caption: this.$t('lot_no'), dataType: "string", allowEditing: "false", width: "100", fixed: true },
				{ dataField: "WORK_DT", caption: this.$t('work_date'), dataType: "date", allowEditing: "false", width: "80" },
				{ dataField: "WORK_SHIFT", caption: this.$t('work_shift'), width: "80", lookup: { dataSource: this.cboWiShift, displayExpr: 'NAME', valueExpr: 'CODE' }, },
				{ dataField: "WP_NM", caption: this.$t('wp_nm'), dataType: "string", allowEditing: "false", width: "120" },
				{ dataField: "WI_LINE_GROUP_NAME", caption: this.$t('line_group'), dataType: "string", allowEditing: "false", width: "120" },
				{ dataField: "TLG_PB_LINE_PK", caption: this.$t('line_nm'), width: "150", lookup: { dataSource: this.cboLine2, displayExpr: 'NAME', valueExpr: 'CODE' }, },
				{ dataField: "ITEM_CODE", caption: this.$t('item_code'), dataType: "string", allowEditing: "false", width: "120" },
				{ dataField: "ITEM_NAME", caption: this.$t('item_name'), dataType: "string", allowEditing: "false", width: "150" },
				{ dataField: "GOOD_QTY", caption: this.$t('good_qty'), dataType: "number", formatFloat: "0", allowEditing: "true", width: "80", summaryType: "sum" },
				{ dataField: "NG_QTY", caption: this.$t('ng_qty'), dataType: "number", formatFloat: "0", allowEditing: "true", width: "80", summaryType: "sum" },
				{ dataField: "CAVITY_QTY", caption: this.$t('cavity'), dataType: "number", formatFloat: "0", allowEditing: "true", width: "80", summaryType: "sum" },
				{ dataField: "SHOT_QTY", caption: this.$t('shot_qty'), dataType: "number", formatFloat: "0", allowEditing: "true", width: "80", summaryType: "sum" },
				{ dataField: "TOTAL_ACTUAL_CONSUMPTION", caption: this.$t('total_actual_consumption'), dataType: "number", formatFloat: "5", allowEditing: "false", width: "80", summaryType: "sum" },
				{ dataField: "LOSS_QTY", caption: this.$t('loss_qty'), dataType: "number", formatFloat: "5", allowEditing: "false", width: "80", summaryType: "sum" },
				{ dataField: "LOSS_PERCENT", caption: this.$t('loss_percent'), dataType: "number", formatFloat: "2", allowEditing: "false", width: "80" },
				{ dataField: "EMP_NAME", caption: this.$t('emp_name'), dataType: "string", allowEditing: "false", width: "150" },
      {
        caption: this.$t('cleaning_time'),
        alignment: 'center',
        columns: [
          { dataField: 'CLE_DATE_FROM', caption: this.$t('date_from'), allowEditing: true, dataType: 'date', width: 90 },
          { dataField: 'CLE_TIME_FROM', caption: this.$t('time_from'), allowEditing: true, dataType: 'time', width: 70 },
          { dataField: 'CLE_DATE_TO', caption: this.$t('date_to'), allowEditing: true, dataType: 'date', width: 90 },
          { dataField: 'CLE_TIME_TO', caption: this.$t('time_to'), allowEditing: true, dataType: 'time', width: 70 },
          { dataField: 'CLE_TIME_TOTAL', caption: this.$t('total_time'), allowEditing: false, formatFloat: '0', width: 70 },
        ]
      },
      {
        caption: this.$t('repair_time'),
        alignment: 'center',
        columns: [
          { dataField: 'REP_DATE_FROM', caption: this.$t('date_from'), allowEditing: true, dataType: 'date', width: 90 },
          { dataField: 'REP_TIME_FROM', caption: this.$t('time_from'), allowEditing: true, dataType: 'time', width: 70 },
          { dataField: 'REP_DATE_TO', caption: this.$t('date_to'), allowEditing: true, dataType: 'date', width: 90 },
          { dataField: 'REP_TIME_TO', caption: this.$t('time_to'), allowEditing: true, dataType: 'time', width: 70 },
          { dataField: 'REP_TIME_TOTAL', caption: this.$t('total_time'), allowEditing: false, formatFloat: '0', width: 70 },
        ]
      },
      {
        caption: this.$t('run_time'),
        alignment: 'center',
        columns: [
          { dataField: 'RUN_DATE_FROM', caption: this.$t('date_from'), allowEditing: true, dataType: 'date', width: 90 },
          { dataField: 'RUN_TIME_FROM', caption: this.$t('time_from'), allowEditing: true, dataType: 'time', width: 70 },
          { dataField: 'RUN_DATE_TO', caption: this.$t('date_to'), allowEditing: true, dataType: 'date', width: 90 },
          { dataField: 'RUN_TIME_TO', caption: this.$t('time_to'), allowEditing: true, dataType: 'time', width: 70 },
          { dataField: 'RUN_TIME_TOTAL', caption: this.$t('total_time'), allowEditing: false, formatFloat: '0', width: 70 },
        ]
      },
      { dataField: "MACHINE_STD_TIME", caption: this.$t('machine_std_time'), dataType: "number", formatFloat: "2", allowEditing: "true", width: "80" },
			{ dataField: "TOTAL_STD_TIME", caption: this.$t('total_std_time'), dataType: "number", formatFloat: "2", allowEditing: "true", width: "80" },
			{ dataField: "NONE_WORK_TIME", caption: this.$t('none_work_time'), dataType: "number", formatFloat: "2", allowEditing: "false", width: "80" },
			{ dataField: "OPERATING_RATE", caption: this.$t('openrating_rate'), dataType: "string", allowEditing: "false", width: "80" },
			{ dataField: "PERFORMANCE_OEE", caption: this.$t('performance_oef'), dataType: "string", allowEditing: "false", width: "80" },
			{ dataField: "OK_QTY_RATE", caption: this.$t('ok_qty_rate'), dataType: "string", allowEditing: "false", width: "80" },
			{ dataField: "CHARGER_NM", caption: this.$t('charger_nm'), dataType: "string", allowEditing: "false", width: "120" },
			{ dataField: "SLIP_INCOME", caption: this.$t('slip_income'), dataType: "string", allowEditing: "false", width: "120" },
			{ dataField: "REMARK", caption: this.$t('remark'), dataType: "string", allowEditing: "true", width: "120" } ]
      return _grdInitD2Header;
    },
    grdProcD3Sel() {
      const _grdProcD3Sel = 'LG_SEL_4070101_POP_D3_01';
      return _grdProcD3Sel;
    },
    grdProcD3Upd() {
      const _grdProcD3Upd = 'LG_UPD_4070101_POP_D3_01';
      return _grdProcD3Upd;
    },
    grdUpdD3Paras() {
      const _grdUpdD3Paras = [
        "SEQ", "PK", "PARENT_PK", "CHILD_PK", "ITEM_CODE", "ITEM_NAME", "CUST_ITEM_CODE", "CUST_ITEM_NAME", "CHILD_UOM", "LOT_QTY", "NET_QTY", "PROD_QTY", "NEED_QTY", "LOSS_RATE", "CONS_QTY", "ACTUAL_CONS_QTY", "CHILD_REF_UOM", "NEED_REF_QTY", "DESCRIPTION", "P_C", "TLG_PB_WORK_PROCESS_PK", "SOURCE_TYPE", "APPLY_FROM", "APPLY_TO", "BOM_UOM", "BOM_LEAF_YN", "REF_UOM", "REF_SEQ", "CHILD_MAIN_YN", "TLG_ST_INCOME_D_PK", "LOT_NO", "TLG_WI_PLAN_PK", "TLG_ROUTING_WI_PK"
      ];
      return _grdUpdD3Paras;
    },
    grdSelD3Paras() {
      const _grdSelD3Paras = [this.rowDataWi.PK, this.l_tlg_routin_wi];
      return _grdSelD3Paras;
    },
    grdInitD3Header() {
      let headerMaterial = [
				{ dataField: "SEQ", caption: this.$t("seq"), },
				{ dataField: "ITEM_CODE", caption: this.$t("item_code"), width: "120", },
				{ dataField: "ITEM_NAME", caption: this.$t("item_name"), width: "120", },
				{ dataField: "CUST_ITEM_CODE", caption: this.$t("cust_item_code"), visible: false, },
				{ dataField: "CUST_ITEM_NAME", caption: this.$t("cust_item_name"), visible: false, },
				{ dataField: "LOT_NO", caption: this.$t("lot_no"), allowEditing: false },
				{ dataField: "LOT_QTY", caption: this.$t("lot_qty"), formatFloat: 2, dataType: "number", summaryType: "sum" },
				{ dataField: "ACTUAL_CONS_QTY", caption: this.$t("actual_cons_qty"), allowEditing: true, formatFloat: 6, dataType: "number", summaryType: "sum" },
				{ dataField: "NET_QTY", caption: this.$t("net_weight"), formatFloat: 6, dataType: "number", summaryType: "sum" },
				{ dataField: "PROD_QTY", caption: this.$t("prod_qty"), formatFloat: 6, dataType: "number", summaryType: "sum" },
				{ dataField: "NEED_QTY", caption: this.$t("need_qty"), formatFloat: 6, allowEditing: false, dataType: "number", summaryType: "sum" },
				{ dataField: "LOSS_RATE", caption: this.$t("loss_rate"), formatFloat: 1, dataType: "number", },
				{ dataField: "CONS_QTY", caption: this.$t("cons_qty"), allowEditing: false, formatFloat: 6, dataType: "number", summaryType: "sum" },
				{ dataField: "REMARK", caption: this.$t("remark"), },
				{ dataField: "SLIP_OUT", caption: this.$t("slip_out"), },
      {
        dataField: "TLG_PB_WORK_PROCESS_PK", caption: this.$t("input_wp"), allowEditing: false,
        lookup: {
          dataSource: this.lstWP,
          displayExpr: "WP_NAME",
          valueExpr: "PK",
        },
      },
      {
        dataField: "SOURCING_TYPE", caption: this.$t("sourcing_type"), allowEditing: false,
        lookup: {
          dataSource: this.lstST,
          displayExpr: "NAME",
          valueExpr: "CODE",
        },
      },
      { dataField: "MAIN", caption: this.$t("main"), }, ];
      return headerMaterial;
    },

    grdInitNWHeader() {
      let headerInitNW = [ 
				{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
				{ dataField: 'FR_DT', caption: this.$t('start_date'), dataType: "date", format: this.curLang.DATE_FORMAT, allowEditing: true },
				{ dataField: 'FR_TIME', caption: this.$t('start_time'), dataType: "time", allowEditing: true },
				{ dataField: 'TO_DT', caption: this.$t('end_date'), dataType: "date", format: this.curLang.DATE_FORMAT, allowEditing: true },
				{ dataField: 'TO_TIME', caption: this.$t('end_time'), dataType: "time", allowEditing: true, },
				{ dataField: 'TOTAL_TIME', caption: this.$t('total_time'), allowEditing: false, },
				{ dataField: 'NONE_WORK_REASON', caption: this.$t('none_work_reason'), allowEditing: true, },
				{ dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true, }, ];
      return headerInitNW;
    },

    grdStockInBomLot() {
      let _grdStockInBomLot = [
				{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
				{ dataField: 'REF_NO', caption: this.$t('ref_no'), allowEditing: true },
				{ dataField: 'IN_ITEM_CODE', caption: this.$t('in_item_code'), allowEditing: false },
				{ dataField: 'IN_ITEM_NAME', caption: this.$t('in_item_name'), allowEditing: false },
				{ dataField: 'ITEM_BC', caption: this.$t('item_bc'), allowEditing: false, formatFloat: 0 },
				{ dataField: 'REQ_QTY', caption: this.$t('req_qty'), allowEditing: true, formatFloat: 2, },
				{ dataField: 'REQ_UOM', caption: this.$t('uom'), allowEditing: true, },
				{ dataField: 'IN_QTY', caption: this.$t('in_qty'), allowEditing: true, formatFloat: this.typeSite == "KPX" ? 2 : null, width: "80" },
				{ dataField: 'IN_UOM', caption: this.$t('uom'), allowEditing: false },
				{ dataField: 'REF_QTY', caption: this.$t('ref_qty'), allowEditing: true, formatFloat: 0, },
				{ dataField: 'REF_UOM', caption: this.$t('ref_uom'), allowEditing: false, },
				{ dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: true },
				{ dataField: 'PO_NO', caption: this.$t('po_no'), allowEditing: false },
				{ dataField: 'LOC_NAME', caption: this.$t('loc_name'), allowEditing: false } ];
      return _grdStockInBomLot;
    }
  },
  async mounted() {
    const dso = {
      type: "list",
      selpro: "LG_RPT_BASIC_INFO_3",
      para: [this.user.USER_ID, this.user.TCO_COMPANY_PK],
    };
    const result = await this._dsoCall(dso, "select", false);
    if (result.length > 0) {
      if (result[0].PARTNER_NAME.indexOf('LOTTE GLOBAL LOGISTICS') == 13) {
        this.typeSite = "LGL"
      };
      if (result[0].PARTNER_NAME.indexOf('KPX') == 0) {
        this.typeSite = "KPX"
      };
      if (result[0].PARTNER_NAME.indexOf('OT MOTOR') == 0) {
        this.typeSite = "OT MOTOR"
      };
      if (result[0].PARTNER_NAME.indexOf('ILSHIN') > -1) {
        this.typeSite = "ILSHIN"
      };
      if (result[0].PARTNER_NAME.indexOf('WEBCASH GENUWIN') > -1) {
        this.typeSite = "WEBCASH"
      };
      if (result[0].PARTNER_NAME.indexOf('SAMBU') == 13) {
        this.typeSite = "SAMBU"
      };
    }
  },
  methods: {
    async _getCompany() {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: [this.user.PK]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.cboCompany = result;
      }
    },
    async _getBizPlace() {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_BIZ_PLACE",
        para: [this.selCompany],
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.cboBizPlace = result;
      }
    },

    async initDataList() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_LST_4025000",
        para: ["WP"],
      };
      const res1 = await this._dsoCall(dso, "select", false);
      if (res1.length > 0) {
        this.lstWP = res1;
        // this.itemWP = this.lstWP[0].PK;
      }
      const res2 = await this._getCommonCode2(["LGPC0210"]);
      if (res2[0].length > 0) {
        this.lstST = res2[0];
        // this.itemST = this.lstST[0].CODE;
      }
    },
    async onrtnConfirm() {
      await this.onClick('grdProdConfirm', 'CONFIRM');
    },
    sleep(ms) {
      return new Promise(resolve => setTimeout(resolve, ms));
    },
    onCallSaveResult() {
      // tam //
      // this.showLoading = false;
      // this.$refs.dlgConfirm.showConfirm(this.$t("do_you_want_confirm"));
    },
    onSetLine(obj) {
      if (obj == 'LINE') {
        //let arrIdx = this.set_line_list.findIndex( e => e.PK == this.selected_set_line );                                         
        //let line_id = this.set_line_list[arrIdx]["NAME"];                                                                      
        this.$refs.grdD2Data.setCellSelected("TLG_PB_LINE_PK", this.selected_set_line);
        //this.$refs.grdD2Data.onSet("TLG_PB_LINE_PK", );
        //this.$refs.grdProcResultEntry.onSet("LINE_ID",line_id);
      }
    },
    /*===[B][event click]==============*/
    async onClick(_action, _obj = "") {
      this.actClick = _action;
      switch (_action) {
        case 'dbTopBar':
          this.OnTopBar();
          break;
        case 'grdSel':
          this.$refs.grdData.loadData();
          break;
        case 'PROCESS':
          const _dsoConfirm = {
            type: "process",
            updpro: "LG_PRO_4070101_LOAD_RESULT_01",
            para: [this.rowDataWi.PK],
          };
          // console.log('[vng-154/dvg] > file: 4060100.vue > line 870 > onGetMWiPlan > this.mstData.PK', this.mstData.PK);
          let _rtnConfirm = await this._dsoCall(_dsoConfirm, "process", false);
          if (_rtnConfirm) {
            this.l_info_wi = _rtnConfirm[0].PROD_INCOME_YN;
            // console.log('[vng-154/dvg] > file: 4070101.vue > line 858 > onClick > this.l_info_wi', this.l_info_wi);
            this.OnTopBar()
            this.$refs.grdD2Data.loadData();
            this.$refs.grdD3Data.loadData();
          }
          break;
        case 'grdD2DataCopy':
          var datas = this.$refs.grdD2Data.getSelectRowsData();
          if (datas.length) {
            var data = datas[0];
            this.$refs.grdD2Data.addRowStruct({
              PK: data.PK,
              WORK_DT: moment(new Date()).format("YYYYMMDD"),
              WORK_SHIFT: data.WORK_SHIFT,
              WP_NM: data.WP_NM,
              TLG_PB_LINE_PK: data.TLG_PB_LINE_PK,
              TLG_IT_ITEM_PK: data.TLG_IT_ITEM_PK,
              ITEM_CODE: data.ITEM_CODE,
              ITEM_NAME: data.ITEM_NAME,
              MACHINE_CT: data.MACHINE_CT,
              TOTAL_CT: data.TOTAL_CT,
              WORK_TIME: data.WORK_TIME,
              TLG_MA_MOLD_PK: data.TLG_MA_MOLD_PK,
              MOLD_CODE: data.MOLD_CODE,
              ACT_CAVITY: data.ACT_CAVITY,
              ATT2: data.ATT2,
              ATT3: data.ATT3,
              ATT4: data.ATT4,
              ATT5: data.ATT5,
              ATT1: data.ATT1,
              WI_NO: data.WI_NO,
              LOT_NO: data.LOT_NO,
              TLG_WI_PLAN_PK: data.TLG_WI_PLAN_PK,
              REF_TABLE_NAME: data.REF_TABLE_NAME,
              REF_TABLE_PK: data.REF_TABLE_PK,
              TLG_SA_SALEORDER_D_PK: data.TLG_SA_SALEORDER_D_PK,
              TLG_WI_MASTER_M_V3_PK: data.TLG_WI_MASTER_M_V3_PK,
              TLG_WI_MASTER_D_V3_PK: data.TLG_WI_MASTER_D_V3_PK,
              TLG_PRO_DAILY_INPUT_PK: data.TLG_PRO_DAILY_INPUT_PK,
              WP_PK: data.WP_PK,
              TLG_PB_PROCESS_PK: data.TLG_PB_PROCESS_PK,
              TLG_PB_WORK_PROCESS_PK: data.TLG_PB_WORK_PROCESS_PK,
              WI_TLG_PB_LINE_GROUP_PK: data.WI_TLG_PB_LINE_GROUP_PK,
              WI_LINE_GROUP_NAME: data.WI_LINE_GROUP_NAME
            });
          }
          break;
        case 'grdProdSave':
        case 'grdProdDelete':
          // alert()
          const _dsoConfirmn = {
            type: "process",
            updpro: "LG_PRO_4070101_PROD_INCOME_CHK",
            para: [this.rowDataWi.PK],
          };
          // console.log('[vng-154/dvg] > file: 4060100.vue > line 870 > onGetMWiPlan > this.mstData.PK', this.mstData.PK);
          let _rtnConfirmn = await this._dsoCall(_dsoConfirmn, "process", false);
          if (_rtnConfirmn) {
            switch (_action) {
              case 'grdProdSave':
                this.$refs.grdD2Data.saveData();
                this.$refs.grdD3Data.saveData();
                break;
              case 'grdProdDelete':
                this.$refs.grdD3Data.getDataSource().forEach(e => {
                  e._rowstatus = 'D';
                });
                this.$refs.grdD2Data.getDataSource().forEach(e => {
                  e._rowstatus = 'D';
                });
                this.$refs.grdD2Data.saveData();
                this.$refs.grdD3Data.saveData();
                this.OnTopBar();
                this.$refs.grdData.loadData();
                // this.$refs.grdD3Data.loadData();
                break;
            }
          }

          break;
        case 'grdProdConfirmDlg':
          this.showLoading = true
          // item.GOOD_QTY, item.NG_QTY  
          this.$refs.grdD2Data.getDataSource().forEach(e => {
            this.objQtyGrdD3.GOOD_QTY = Number(e.GOOD_QTY)
            this.objQtyGrdD3.NG_QTY = Number(e.NG_QTY)
          });
          this.reloadConsQtyGrdD3()
          // this.sleep(3000)
          setTimeout(() => {
            // đợi reloadConsQtyGrdD3 chạy xong thì lưu detail
            this.$refs.grdD3Data.saveData()
          }, 200)
          setTimeout(() => {
            this.showLoading = false
            this.$refs.dlgConfirm.showConfirm(this.$t("do_you_want_confirm"));
          }, 3000)
          break;
        case 'grdProdConfirm':
        case 'grdProdCancel':
          const _dsoConfirm1 = {
            type: "process",
            updpro: "LG_PRO_4070101_PROD_INCOME",
            para: [_obj, this.rowDataWi.PK],
          };
          // console.log('[vng-154/dvg] > file: 4060100.vue > line 870 > onGetMWiPlan > this.mstData.PK', this.mstData.PK);
          let _rtnConfirm1 = await this._dsoCall(_dsoConfirm1, "process", true);
          if (_rtnConfirm1) {
            this.l_info_wi = _rtnConfirm1[0].PROD_INCOME_YN;
            // console.log('[vng-154/dvg] > file: 4070101.vue > line 908 > onClick > this.l_info_wi', this.l_info_wi);
            this.OnTopBar();
            // this.$refs.grdD2Data.loadData();
            // this.$refs.grdD3Data.loadData();
          }
          break;
        case 'POP_D2ADD':
          this.$refs.freeIDialog.dialogIsShow = true;
          break;
        case 'POP_D2DEL':
          this.$refs.grdD3Data.deleteRows();
          this.$refs.grdD3Data.saveData();
          break;
        case 'SELECT_LOT':
          this.$refs.grdDetail.getSelectRowsData().forEach(item => {
            this.$refs.grdD3Data.setCellValue('LOT_NO', item.LOT_NO, this.l_pk)
            this.$refs.grdD3Data.setCellValue('TLG_ST_INCOME_D_PK', item.TLG_ST_INCOME_D_PK, this.l_pk)
          });
          // console.log('[vng-154/dvg] > file: 4060100.vue > line 1345 > this.$refs.grdDetail.getSelectRowsData > this.$refs.grdDetail.getSelectRowsData()', this.$refs.grdDetail.getSelectRowsData());
          setTimeout(() => {
            this.$refs.grdDetail.setDataSource([]);
            this.dlgStockInLot = false;
          }, 500);
          break;
        case 'SEARCH_LOT':
          this.$refs.grdDetail.loadData();
          break;
        case 'addNW':
          if (this.$refs.grdD2Data.getSelectRowsData().length) {
            var data = this.$refs.grdD2Data.getSelectRowsData()[0];
            this.$refs.grdNW.addRowStruct({
              SEQ: this.$refs.grdNW.getDataSource().length + 1,
              TLG_PRO_DAILY_INPUT_PK: data.PK,
              TLG_PB_LINE_PK: data.TLG_PB_LINE_PK,
              TLG_PB_WORK_PROCESS_PK: data.TLG_PB_WORK_PROCESS_PK,
              TLG_IT_ITEM_PK: data.TLG_IT_ITEM_PK,
              TLG_MA_MOLD_PK: data.TLG_MA_MOLD_PK,
              TLG_WI_PLAN_PK: data.TLG_WI_PLAN_PK,
            });
          }else{
						this.showNotification("warning","please_select_one_production_result!")
					}
          break;
        case 'deleteNW':
          this.$refs.grdNW.deleteRows();
          break;
        case 'saveNW':
          this.$refs.grdNW.saveData();
          break;
        case 'loadNW':
          this.TLG_PRO_DAILY_INPUT_PK = this.$refs.grdD2Data.getSelectRowsData()[0].PK;
          this.$refs.grdNW.loadData();
          break;
      }
    },
    async onGetLineGroup() {
      // const _dsoLineGroup = {
      //     type: "list",
      //     selpro: "LG_SEL_4060100_COMM_LINE_GROUP",
      //     para: [this.mstData.TCO_COMPANY_PK, this.user.PK]
      // };
      // const _rtnLineGroup = await this._dsoCall(_dsoLineGroup, "select", false);
      // if (_rtnLineGroup) {
      //     this.cboLineGroup = _rtnLineGroup;
      // } else {
      //     this.cboLineGroup = [];
      // }
    },
    onAfterLoadDataNW(data) {
      var minutes = data.reduce((n, { NONE_WORK_TIME }) => n + NONE_WORK_TIME, 0);
      this.totalTime = String(Math.floor(minutes / 60)).padStart(2, "0") + ":" + String(minutes % 60).padStart(2, "0");
    },
    cellEndEditNW({ datafield, row }) {
      switch (datafield) {
        case "FR_DT":
        case "FR_TIME":
        case "TO_DT":
        case "TO_TIME":
          if (row.FR_DT && row.FR_TIME && row.TO_DT && row.TO_TIME) {
            var frDate = row.FR_DT.replaceAll("-", "");
            var toDate = row.TO_DT.replaceAll("-", "");
            var frTime = row.FR_TIME;
            var toTime = row.TO_TIME;

            var dateFR = new Date(frDate.substring(0, 4), frDate.substring(4, 6) - 1, frDate.substring(6, 8), frTime.substring(0, 2), frTime.substring(3, 5));
            var dateTO = new Date(toDate.substring(0, 4), toDate.substring(4, 6) - 1, toDate.substring(6, 8), toTime.substring(0, 2), toTime.substring(3, 5));
            var minutes = Math.floor(Math.abs(dateTO - dateFR) / 60000) + 1;
            this.$refs.grdNW.setCellValue("TOTAL_TIME", String(Math.floor(minutes / 60)).padStart(2, "0") + ":" + String(minutes % 60).padStart(2, "0"), row.PK)
            this.$refs.grdNW.setCellValue("NONE_WORK_TIME", minutes, row.PK)
          }
          else {
            this.$refs.grdNW.setCellValue("TOTAL_TIME", null, row.PK)
            this.$refs.grdNW.setCellValue("NONE_WORK_TIME", null, row.PK)
          }
          break;
      }
    },
    async onGetLine() {
      const _dsoLine = {
        type: "list",
        selpro: "LG_SEL_4070101_COMM_LINE",
        para: [this.selCompany, this.user.PK]
      };
      const _rtnLine = await this._dsoCall(_dsoLine, "select", false);
      if (_rtnLine) {
        this.cboLine = _rtnLine;
      } else {
        this.cboLine = [];
      }
      this.cboLine2 = {
        ...this.cboLine
      };
    },
    async onGetWProcess() {
      // const _dsoWProcess = {
      //     type: "list",
      //     selpro: "LG_SEL_4060100_COMM_W_PROCESS",
      //     para: [this.mstData.TCO_COMPANY_PK, this.user.PK, this.mstData.TLG_PB_LINE_PK]
      // };
      // const _rtnWProcess = await this._dsoCall(_dsoWProcess, "select", false);
      // if (_rtnWProcess) {
      //     this.cboWProcess = _rtnWProcess;
      // } else {
      //     this.cboWProcess = [];
      // }
    },
    async OnTopBar() {
      let _sp = "LG_SEL_4060100_DASHBOARD_01";
      let _param = [this.selCompany, this.getToday];
      const dso = {
        type: 'control',
        selpro: _sp,
        para: _param
      }
      const result = await this._dsoCall(dso, 'select', false)
      if (result) {
        this.arrTopBar = result;
      }
    },
    /*[cell click][grd]*/
    onGrdCellClick(row) {
      if (row.data.PK && row.data.PK != undefined) {
        this.rowDataWi = row.data;
        this.$refs.grdD2Data.setDataSource([]);
        this.$refs.grdD3Data.setDataSource([]);
      }
      this.onClick('PROCESS')
    },
    onGrdD2CellClick(row) {
      this.onClick("loadNW");
      if (row) {
        console.log(row);
        if (this.chk_TLG_PB_WORK_PROCESS_PK == row.data.TLG_PB_WORK_PROCESS_PK && this.chk_WI_TLG_PB_LINE_GROUP_PK == row.data.WI_TLG_PB_LINE_GROUP_PK) {
          return;
        }
        this.cboLineSet = [];
        this.chk_TLG_PB_WORK_PROCESS_PK = row.data.TLG_PB_WORK_PROCESS_PK;
        this.chk_WI_TLG_PB_LINE_GROUP_PK = row.data.WI_TLG_PB_LINE_GROUP_PK;
        this.cboLine.forEach(item => {
          if (item.TLG_PB_WORK_PROCESS_PK == row.data.TLG_PB_WORK_PROCESS_PK && item.TLG_PB_LINE_GROUP_PK == row.data.WI_TLG_PB_LINE_GROUP_PK) {
            this.cboLineSet.push({
              CODE: item.CODE,
              NAME: item.NAME,
              LINE_ID: item.LINE_ID,
              TLG_PB_WORK_PROCESS_PK: item.TLG_PB_WORK_PROCESS_PK
            })
          }
        });
        if (this.cboLineSet.length > 0) {
          this.selected_set_line = this.cboLineSet[0].CODE;
        }
        /*
                        // console.log('[vng-154/dvg] > file: 4070101.vue > line 685 > onGrdD2CellClick > this.cboLine', this.cboLine);
                        // console.log('[vng-154dvg] > file: 4070101.vue > line 675 > onGrdCellClick > this.cboLine2', this.cboLine2);
                        if (this.chk_TLG_PB_WORK_PROCESS_PK == row.data.TLG_PB_WORK_PROCESS_PK) {
                            return;
                        }
                        this.cboLine2 = [];
                        this.chk_TLG_PB_WORK_PROCESS_PK = row.data.TLG_PB_WORK_PROCESS_PK;
                        this.cboLine.forEach(item => {
                            // console.log('[vng-154/dvg] > file: 4070101.vue > line 685 > onGrdD2CellClick > row.data.TLG_PB_WORK_PROCESS_PK', row.data.TLG_PB_WORK_PROCESS_PK);
                            // console.log('[vng-154/dvg] > file: 4070101.vue > line 685 > onGrdD2CellClick > item.TLG_PB_WORK_PROCESS_PK', item.TLG_PB_WORK_PROCESS_PK);
                            if (item.TLG_PB_WORK_PROCESS_PK == row.data.TLG_PB_WORK_PROCESS_PK) {
                                this.cboLine2.push({
                                    CODE: item.CODE,
                                    NAME: item.NAME,
                                    LINE_ID: item.LINE_ID,
                                    TLG_PB_WORK_PROCESS_PK: item.TLG_PB_WORK_PROCESS_PK
                                })
                            }
                            // console.log('[vng-154/dvg] > file: 4070101.vue > line 682 > onGrdD2CellClick > this.cboLine2', this.cboLine2);
                        });
                        // console.log('[vng-154/dvg] > file: 4070101.vue > line 685 > onGrdD2CellClick > this.cboLine', this.cboLine);
                        //  TLG_PB_WORK_PROCESS_PK
                                        */
      }
    },

    onCellDblClickGrd2(_event) {
      switch (_event.column.dataField) {
        case "MOLD_CODE":
          this.$refs.refDialogMold.dataGrid1 = [];
          this.$refs.refDialogMold.gw_item_pk = _event.data.TLG_IT_ITEM_PK;
          this.$refs.refDialogMold.dialogIsShow = true;
          this.cellDblClickGrdDetail = _event;
          break;
        case "ACT_CAVITY":
          if (_event.data.TLG_MA_MOLD_PK) {
            this.$refs.refDialogActCavity.dataGrid1 = [];
            this.$refs.refDialogActCavity.gw_item_pk = _event.data.TLG_MA_MOLD_PK;
            this.$refs.refDialogActCavity.gw_Item_Code.value = _event.data.MOLD_CODE;
            this.$refs.refDialogActCavity.dialogIsShow = true;
            this.cellDblClickGrdDetail = _event;
          } else {
            this.showNotification("warning", "Information", "Pls select Mold first!");
          }
          break;
        case "NONE_WORK_TIME":
          if (_event.data.PK) {
            this.$refs.refNoneWorkTime.dataGrid1 = [];
            this.$refs.refNoneWorkTime.dialogDate = _event.data.WORK_DT;
            this.$refs.refNoneWorkTime.dialogShift = _event.data.WORK_SHIFT;
            this.$refs.refNoneWorkTime.dialogLinePK = _event.data.TLG_PB_LINE_PK;
            this.$refs.refNoneWorkTime.dialogWProcessPK = _event.data.WP_PK;
            this.$refs.refNoneWorkTime.dialogItemPK = _event.data.TLG_IT_ITEM_PK;
            this.$refs.refNoneWorkTime.dialogDailyInputPK = _event.data.PK;
            this.$refs.refNoneWorkTime.dialogIsShow = true;
            this.cellDblClickGrdDetail = _event;
          } else {
            this.showNotification("warning", "Information", "Pls save data first!");
          }

          break;
        case "EMP_NAME":
          if (_event.data.PK) {
            this.$refs.refMapUser.dataGrid1 = [];
            this.$refs.refMapUser.dialogIsShow = true;
            this.$refs.refMapUser.dialogDate = _event.data.WORK_DT;
            this.$refs.refMapUser.dialogShift = _event.data.WORK_SHIFT;
            this.$refs.refMapUser.dialogLinePK = _event.data.TLG_PB_LINE_PK;
            this.$refs.refMapUser.dialogWProcessPK = _event.data.WP_PK;
            this.$refs.refMapUser.dialogItemPK = _event.data.TLG_IT_ITEM_PK;
            this.$refs.refMapUser.dialogDailyInputPK = _event.data.PK;
            this.cellDblClickGrdDetail = _event;
          } else {
            this.showNotification("warning", "Information", "Pls save data first!");
          }

          break;
      }
    },
    callBackMold(objData) {
      if (objData) {
        this.$refs.grdD2Data.setCellValue(this.cellDblClickGrdDetail.rowIndex, "TLG_MA_MOLD_PK", objData.TLG_MA_MOLD_PK);
        this.$refs.grdD2Data.setCellValue(this.cellDblClickGrdDetail.rowIndex, "MOLD_CODE", objData.MOLD_CODE);
        this.$refs.grdD2Data.setCellValue(this.cellDblClickGrdDetail.rowIndex, "_rowstatus", "U");
      }
    },
    callBackActCavity(objData) {
      if (objData) {
        this.$refs.grdD2Data.setCellValue(this.cellDblClickGrdDetail.rowIndex, "ACT_CAVITY", objData.CAVITY_CODE);
        this.$refs.grdD2Data.setCellValue(this.cellDblClickGrdDetail.rowIndex, "_rowstatus", "U");
      }
    },

    callBackMapUser(objData) { },
    callBackNonTime(objData) {

    },
    callBackFreeItem(data) {
      if (data) {
        data.forEach((row) => {
          this.$refs.grdD3Data.addRowStruct({
            PARENT_PK: this.rowDataWi.TLG_IT_ITEM_PK,
            CHILD_PK: row.TLG_IT_ITEM_PK,
            SEQ: (this.$refs.grdD3Data.getDataSource().length + 1) * 10,
            ITEM_CODE: row.ITEM_CODE,
            ITEM_NAME: row.ITEM_NAME,
            CHILD_UOM: row.UOM,
            LOT_QTY: 1,
            BOM_LEAF_YN: row.BOM_LEAF_YN,
            REF_UOM: row.REF_UOM,
            TLG_WI_PLAN_PK: this.rowDataWi.PK,
            TLG_ROUTING_WI_PK: this.$refs.grdD2Data.getDataSource().length > 0 ? this.$refs.grdD2Data.getDataSource()[0].PK : 0,
            TLG_PB_WORK_PROCESS_PK: (Number(this.chk_TLG_PB_WORK_PROCESS_PK) == 0 ? (this.$refs.grdD3Data.getDataSource().length > 0 ? this.$refs.grdD3Data.getDataSource()[0].TLG_PB_WORK_PROCESS_PK : '') : this.chk_TLG_PB_WORK_PROCESS_PK)
          });
        });
      }
    },
    reloadConsQtyGrdD3() {
      let arrDataGrdD2 = this.$refs.grdD3Data.getDataSource();
      arrDataGrdD2.forEach(ee1 => {
        let obj = {
          data: ee1
        }
        this.checkUpdatedItem(obj, "");
        ee1._rowstatus = 'u';
      });
      this.$refs.grdD3Data.setDataSource(arrDataGrdD2);
    },

    onSetDataSourceGrdD2Data() {
      this.cboLine2 = [];
      this.cboLineSet = [];
      var lstData = this.$refs.grdD2Data.getDataSource();
      for (let i = 0; i < this.$refs.grdD2Data.getDataSource().length; i++) {
        this.cboLine.forEach(item => {
          if (item.TLG_PB_WORK_PROCESS_PK == this.$refs.grdD2Data.getDataSource()[i].TLG_PB_WORK_PROCESS_PK) {
            this.cboLine2.push({
              CODE: item.CODE,
              NAME: item.NAME,
              LINE_ID: item.LINE_ID,
              TLG_PB_WORK_PROCESS_PK: item.TLG_PB_WORK_PROCESS_PK
            })
          }
        });
      }

    },

    checkUpdatedGrdD2Data(e, colName) {
      let item = e.data;
      if (colName == "GOOD_QTY" || colName == "NG_QTY") {
        this.objQtyGrdD3.GOOD_QTY = item.GOOD_QTY
        this.objQtyGrdD3.NG_QTY = item.NG_QTY
        if (item.GOOD_QTY == null) {
          this.objQtyGrdD3.GOOD_QTY = 0
        }
        if (item.NG_QTY == null) {
          this.objQtyGrdD3.NG_QTY = 0
        }
        this.reloadConsQtyGrdD3();
      }
      if (colName == "CLE_DATE_FROM" || colName == "CLE_TIME_FROM" || colName == "CLE_DATE_TO" || colName == "CLE_TIME_TO") {
        if (this._hasValue(item.CLE_DATE_FROM) && this._hasValue(item.CLE_TIME_FROM) && this._hasValue(item.CLE_DATE_TO) && this._hasValue(item.CLE_TIME_TO)) {
          let from_dt = new Date(item.CLE_DATE_FROM.substring(0, 4) + '-' + item.CLE_DATE_FROM.substring(4, 6) + '-' + item.CLE_DATE_FROM.substring(6, 8) + 'T' + item.CLE_TIME_FROM);
          let to_dt = new Date(item.CLE_DATE_TO.substring(0, 4) + '-' + item.CLE_DATE_TO.substring(4, 6) + '-' + item.CLE_DATE_TO.substring(6, 8) + 'T' + item.CLE_TIME_TO);
          let diffTime = Math.abs(to_dt - from_dt);
          let qty = diffTime / (1000 * 60);
          item.CLE_TIME_TOTAL = qty.toFixed(0);
        }
      }
      if (colName == "REP_DATE_FROM" || colName == "REP_TIME_FROM" || colName == "REP_DATE_TO" || colName == "REP_TIME_TO") {
        if (this._hasValue(item.REP_DATE_FROM) && this._hasValue(item.REP_TIME_FROM) && this._hasValue(item.REP_DATE_TO) && this._hasValue(item.REP_TIME_TO)) {
          let from_dt = new Date(item.REP_DATE_FROM.substring(0, 4) + '-' + item.REP_DATE_FROM.substring(4, 6) + '-' + item.REP_DATE_FROM.substring(6, 8) + 'T' + item.REP_TIME_FROM);
          let to_dt = new Date(item.REP_DATE_TO.substring(0, 4) + '-' + item.REP_DATE_TO.substring(4, 6) + '-' + item.REP_DATE_TO.substring(6, 8) + 'T' + item.REP_TIME_TO);
          let diffTime = Math.abs(to_dt - from_dt);
          let qty = diffTime / (1000 * 60);
          item.REP_TIME_TOTAL = qty.toFixed(0);
        }
      }
      if (colName == "RUN_DATE_FROM" || colName == "RUN_TIME_FROM" || colName == "RUN_DATE_TO" || colName == "RUN_TIME_TO") {
        if (this._hasValue(item.RUN_DATE_FROM) && this._hasValue(item.RUN_TIME_FROM) && this._hasValue(item.RUN_DATE_TO) && this._hasValue(item.RUN_TIME_TO)) {
          let from_dt = new Date(item.RUN_DATE_FROM.substring(0, 4) + '-' + item.RUN_DATE_FROM.substring(4, 6) + '-' + item.RUN_DATE_FROM.substring(6, 8) + 'T' + item.RUN_TIME_FROM);
          let to_dt = new Date(item.RUN_DATE_TO.substring(0, 4) + '-' + item.RUN_DATE_TO.substring(4, 6) + '-' + item.RUN_DATE_TO.substring(6, 8) + 'T' + item.RUN_TIME_TO);
          let diffTime = Math.abs(to_dt - from_dt);
          let qty = diffTime / (1000 * 60);
          item.RUN_TIME_TOTAL = qty.toFixed(0);
        }
      }
    },
    checkUpdatedItem(item, colName) {
      // item.data.LOT_QTY, item.data.NET_QTY, item.data.BY_PROD_QTY, item.data.LOSS_RATE, item.data.NEED_QTY, item.data.CONS_QTY
      if (
        isNaN(item.data.NET_QTY) ||
        item.data.NET_QTY == null ||
        item.data.NET_QTY.length == 0
      ) {
        item.data.NET_QTY = 0;
        item._rowstatus = 'u';
      }
      if (
        isNaN(item.data.PROD_QTY) ||
        item.data.PROD_QTY == null ||
        item.data.PROD_QTY.length == 0
      ) {
        item.data.PROD_QTY = 0;
        item._rowstatus = 'u';
      }
      if (
        isNaN(item.data.LOSS_RATE) ||
        item.data.LOSS_RATE == null ||
        item.data.LOSS_RATE.length == 0
      ) {
        item.data.LOSS_RATE = 0;
        item._rowstatus = 'u';
      }
      item.data.NEED_QTY =
        parseFloat(item.data.NET_QTY) + parseFloat(item.data.PROD_QTY);
      item._rowstatus = 'u';
      //   item.data.CONS_QTY =
      //     parseFloat(item.data.NEED_QTY) +
      //     (parseFloat(item.data.NEED_QTY) * parseFloat(item.data.LOSS_RATE)) /
      //     100;
      if (this.objQtyGrdD3 != null) {
        item.data.CONS_QTY = parseFloat(item.data.NEED_QTY) * ((parseFloat(this.objQtyGrdD3.GOOD_QTY) + parseFloat(this.objQtyGrdD3.NG_QTY)) / 1000);
        item._rowstatus = 'u';
      }
      if (isNaN(item.data.CONS_QTY)) {
        item.data.CONS_QTY = 0;
        item._rowstatus = 'u';
      }
      // update total
      // setTimeout(() => {
      //     let totalNeedQty = 0;
      //     let totalConsQty = 0;
      //     const arr = this.$refs.grdMaterial.getDataSource();
      //     arr.forEach((ee1) => {
      //         totalNeedQty += parseFloat(ee1.NEED_QTY);
      //         totalConsQty += parseFloat(ee1.CONS_QTY);
      //     });
      //     this.txtTotalNeedQty = totalNeedQty.toFixed(4);
      //     this.txtTotalConsQty = totalConsQty.toFixed(4);
      // }, 100);
    },
    onGrdD3CellClick(_event) {
      // console.log('[vng-154/dvg] > file: 4060100.vue > line 1445 > onGrdD2CellClick > row', row);
      if (_event.data != undefined) {
        switch (_event.column.dataField) {
          case "LOT_NO":
            this.l_pk = _event.data.PK;
            this.txtBomItemPk = _event.data.CHILD_PK;
            this.dlgStockInLot = true;
            break;
        }

      }
    },
    onCellPrepared(e) {
      // console.log('vng-154-dvg^_^: > file: 6030016.vue > line 1018 > e', e);
      if (e.rowType == "data") {
        if (e.column.dataField == "GOOD_QTY" || e.column.dataField == "NG_QTY") {
          e.cellElement.style.backgroundColor = "yellow";
        }
      }
    },
    onCellPrepared_BOM(e) {
      // console.log('vng-154-dvg^_^: > file: 6030016.vue > line 1018 > e', e);
      if (e.rowType == "data") {
        if (e.column.dataField == "ACTUAL_CONS_QTY") {
          e.cellElement.style.backgroundColor = "yellow";
        }
      }
    },
  }
};
</script>