<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
  <!--===[B][layout]===-->
  <v-row no-gutters>
    <v-col class="pa-1" cols="12">
      <v-row dense class="pl-5 pt-5 pr-2">
        <!-- col left Search -->
        <v-col cols="4">
          <v-row dense>
            <v-col cols="7">
              <BaseSelect :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-text="TEXT" item-value="PK" />
            </v-col>
            <v-col cols="5">
              <div class="d-flex">
                <BaseButton icon_type="process" :btn_text="title_nm" @onclick="onClick('PROCESS_REQ')" :disabled="isProcessing" />
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('grdSearch')" :disabled="isProcessing" />
              </div>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col cols="4">
              <BaseInput :label="$t('slip_no')" v-model="txtInspectionNo" />
            </v-col>
            <v-col cols="4">
              <BaseDatePicker start :label="$t('from')" v-model="dtFrom" />
            </v-col>
            <v-col cols="4">
              <BaseDatePicker default :label="$t('to')" v-model="dtTo" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col cols="4">
              <BaseSelect :label="$t('item_group')" v-model="selItemGroup" :lstData="cboItemGroup" item-text="CODEDESC" item-value="CODEKEY" />
            </v-col>
            <v-col cols="8">
              <BaseInput :label="$t('item')" v-model="txtItemInfo" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col cols="2">
              <BaseSelect :label="$t('result_yn')" v-model="selResultYn" :lstData="cboResultYn" item-text="CODEDESC" item-value="CODEKEY" />
            </v-col>
            <v-col cols="10">
              <BaseInput :label="$t('Supplier')" v-model="txtSupplierInfo" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col cols="12" class="pt-2">
              <DataGridView ref="grdSearch" :editable="false" @cellClick="onGrdCellClick" :max_height="grdInitHeight-30" :header="grdInitHeader" :sel_procedure="grdProcSel" :filter_paras="grdSelParas" />
            </v-col>
          </v-row>
        </v-col>
        <!-- col right Master + Detail -->
        <v-col cols="8">
          <v-row dense class="pa-2">
            <v-spacer></v-spacer>
            <div class="d-flex">
              <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('SAVE')" :disabled="isProcessing||Number(mstData.PK)==0||mstData.STATUS != '1'" />
              <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="onClick('CONFIRM')" :disabled="isProcessing||Number(mstData.PK)==0||mstData.STATUS != '1'" />
              <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="onClick('UNCONFIRM')" :disabled="isProcessing||Number(mstData.PK)==0||mstData.STATUS != '2'" />
              <!-- <BaseButton icon_type="close" :btn_text="$t('close')" @onclick="onClick('CLOSE')" :disabled="isProcessing||Number(mstData.PK)==0||mstData.STATUS != '2'" /> -->
              <!-- <BaseButton icon_type="cancel" :btn_text="$t('unclose')" @onclick="onClick('UNCLOSE')" :disabled="isProcessing||Number(mstData.PK)==0||mstData.STATUS != '3'" /> -->
            </div>
          </v-row>
          <v-row dense>
            <v-col cols="3">
              <BaseInput :label="$t('insp_no')" v-model="mstData.INSPECT_NO" readonly />
            </v-col>
            <v-col cols="2">
              <BaseDatePicker :label="$t('insp_dt')" v-model="mstData.INSPECT_DT" />
            </v-col>
            <v-col cols="2">
              <BaseTimePicker :label="$t('insp_time')" v-model="mstData.INSPECT_TIME" />
            </v-col>
            <v-col cols="2">
              <BaseInput :label="$t('status')" v-model="mstData.STATUS_NM" readonly />
            </v-col>
            <v-col cols="2">
              <BaseSelect :label="$t('final_result')" v-model="mstData.FINAL_RESULT" :lstData="cboFinalResult" item-text="NAME" item-value="CODE" disabledSearch />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col cols="2">
              <BaseDatePicker :label="$t('req_insp_dt')" v-model="mstData.REQ_DATE" readonly />
            </v-col>
            <v-col cols="3">
              <BaseInput :label="$t('req_insp_no')" v-model="mstData.REQ_NO" readonly />
            </v-col>
            <v-col cols="2">
              <BaseInput :label="$t('req_dept')" v-model="txtTest" readonly />
            </v-col>
            <v-col cols="5" v-show="formType == 'STOCK_IN_INSPECT'">
              <BaseInput :label="$t('supplier')" v-model="mstData.CUSTOMER_NM" readonly />
            </v-col>
          </v-row>
          <v-row dense v-show="formType == 'STOCK_IN_INSPECT'">
            <v-col cols="2">
              <BaseDatePicker :label="$t('stock_in_dt')" v-model="mstData.INCOME_DT" readonly />
            </v-col>
            <v-col cols="3">
              <BaseInput :label="$t('stock_in_no')" v-model="mstData.INCOME_NO" readonly />
            </v-col>
            <v-col cols="3">
              <BaseSelect :label="$t('income_wh')" v-model="mstData.TLG_IN_WAREHOUSE_PK_INCOME" :lstData="cboWH" item-text="NAME" item-value="CODE" readonly />
            </v-col>
            <v-col cols="3">
              <BaseInput :label="$t('requester')" v-model="mstData.INSPECTOR_NM" readonly />
            </v-col>
          </v-row>
          <v-row dense v-show="formType == 'PROD_WI_INSPECT'">
            <v-col cols="2">
              <BaseDatePicker :label="$t('prod_wi_dt')" v-model="mstData.PROD_WI_DT" readonly />
            </v-col>
            <v-col cols="3">
              <BaseInput :label="$t('prod_wi_no')" v-model="mstData.PROD_WI_NO" readonly />
            </v-col>
            <v-col cols="3">
              <BaseSelect :label="$t('line')" v-model="mstData.TLG_PB_LINE_PK" :lstData="cboWH" item-text="NAME" item-value="CODE" readonly />
            </v-col>
            <v-col cols="3">
              <BaseInput :label="$t('requester')" v-model="mstData.INSPECTOR_NM" readonly />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col cols="3">
              <BaseInput :label="$t('lot_no')" v-model="mstData.LOTNO" readonly />
            </v-col>
            <v-col cols="3">
              <BaseInput :label="$t('req_qty')" v-model="mstData.INS_QTY" readonly />
            </v-col>
            <v-col cols="2">
              <BaseInput :label="$t('uom')" v-model="mstData.UOM" readonly />
            </v-col>
            <v-col cols="2">
              <BaseInput :label="$t('pass_qty')" v-model="mstData.PASS_QTY" />
            </v-col>
            <v-col cols="2">
              <BaseInput :label="$t('fail_qty')" v-model="mstData.FAILD_QTY" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col cols="6">
              <BaseInput :label="$t('item')" v-model="mstData.ITEM" readonly />
            </v-col>
            <v-col cols="6">
              <BaseInput :label="$t('remark')" v-model="mstData.REMARK" />
            </v-col>
          </v-row>
          <v-row dense class="pa-2">
            <v-spacer></v-spacer>
            <div class="d-flex">
              <BaseButton icon_type="add" :btn_text="$t('add')" @onclick="onClick('ADD')" :disabled="isProcessing||Number(mstData.PK)==0||mstData.STATUS != '1'" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('DELETE')" :disabled="isProcessing||Number(mstData.PK)==0||mstData.STATUS != '1'" />
            </div>
          </v-row>
          <v-row dense>
            <v-col cols="12" class="pt-2">
              <DataGridView ref="grdDetail" :editable="true" :max_height="grdInitHeight-130" @cellClick="onGrdDetailCellClick" :header="grdDInitHeader" :sel_procedure="grdDProcSel" :filter_paras="grdDSelParas" :upd_procedure="grdDProcUpd" :update_paras="grdDUpdParas" @row-updated="rowUpdated" @onRowPrepared="onRowPrepared" @onCellPrepared="onCellPrepared" />
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-col>
  </v-row>
  <!--===[E][layout]===-->
  <!--===[B][include component tag]===-->
  <!-- <confirm-dialog ref="dlgConfirm" @onConfirm="onrtnConfirm"></confirm-dialog> -->
  <!--===[E][include component tag]===-->
</v-container>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===--> 

<script>
/*===[B][import components address]==================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
/*===[E][import components address]==================*/
export default {

  /*===[B][components]===================*/
  components: {
    ConfirmDialog,
  },
  /*===[B][data]=========================*/
  data: () =>
    ({
      formType: "STOCK_IN_INSPECT",
      actClick: '',
      actGrid: '',
      getToday: '',
      selCompany: "",
      cboCompany: [],
      txtInspectionNo: "",
      dtFrom: "",
      dtTo: "",
      selItemGroup: "",
      cboItemGroup: [],
      txtItemInfo: "",
      txtSupplierInfo: "",
      rowSelData: {},
      rowData: {},
      txtTest: "",
      selResultYn: "",
      mstParamSave: [],
      mstParam: [],
      mstData: {},
      cboWH: [],
      cboInspectUom: [],
      cboInspectMethod: [],
      cboInspectContent: [],
      cboDataType: [],
      cboInspectType: [],
      cboLine: [],
    }),
  /*===[B][created]======================*/
  async created() {
    if (window.location.search != '') {
      const _paramslst = window.location.search.split('=');
      const _formType = _paramslst[1];
      this.formType = _formType;
      /*
      STOCK_IN_INSPECT     PROD_WI_INSPECT
      */
    }
    this._getCompany();
    this.selCompany = this.user.TCO_COMPANY_PK;
    this.initMstPara();
    this.initMstData();
    this.initCtlGrid();
  },
  /*===[B][watch]========================*/
  watch: {
    selCompany(val) {
      if (val) {
        this.LG_LST_FREEITEM_DIALOG();
      }
    },
  },
  /*===[B][computed]======================*/
  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    title_nm() {
      let _title_nm = this.$t('process_req');
      return _title_nm;
    },
    cboFinalResult() {
      let _cboFinalResult = [{ NAME: '', CODE: '' }, { NAME: this.$t('pass'), CODE: 'PASS' }, { NAME: this.$t('failed'), CODE: 'FAILED' }];
      return _cboFinalResult;
    },
    cboResultYn() {
      let _cboResultYn = [{ CODEDESC: this.$t('all'), CODEKEY: '' }, { CODEDESC: this.$t('yes'), CODEKEY: 'Y' }, { CODEDESC: this.$t('no'), CODEKEY: 'N' }];
      return _cboResultYn;
    },
    cboPassFaidlYn() {
      let _cboResultYn = [{ NAME: '', CODE: '' }, { NAME: this.$t('yes'), CODE: 'Y' }, { NAME: this.$t('no'), CODE: 'N' }];
      return _cboResultYn;
    },
    grdInitHeight() {
      return this._calculateHeight(this.formContainerHeight, 75)
    },
    grdProcSel() {
      const _grdProcSel = 'LG_SEL_9700010_01_NOCACHE';
      return _grdProcSel;
    },
    grdSelParas() {
      const _grdSelParas = [this.formType, this.selCompany, this.dtFrom, this.dtTo, this.selItemGroup, this.txtItemInfo, this.txtSupplierInfo, this.txtInspectionNo, this.selResultYn];
      return _grdSelParas;
    },
    grdInitHeader() {
      const _grdInitDHeader = [
        { dataField: "SEQ", caption: this.$t("no"), width: "30", dataType: "number", formatFloat: 0, editable: false, }, 
        { dataField: "STATUS_NM", caption: this.$t("status"), width: "80", editable: false,}, 
        { dataField: "REQ_DATE", caption: this.$t("req_dt"), width: "auto", dataType: "date", editable: false, }, 
        { dataField: "REQ_NO", caption: this.$t("req_no"), width: "auto", editable: false, }, 
        { dataField: "ITEM", caption: this.$t("item"), width: "auto", editable: false, }, 
        { dataField: "TLG_IT_ITEMGRP_PK", caption: this.$t("item_group"), width: "auto", editable: false, lookup: { dataSource: this.cboItemGroup, displayExpr: 'CODEDESC', valueExpr: 'CODEKEY' }, }, 
        { dataField: "LOT_NO", caption: this.$t("lot_no"), width: "auto", editable: false, }, 
        { dataField: "PARTNER_NAME", caption: this.$t("partner_name"), width: "auto", editable: false, hidden: this.formType == 'STOCK_IN_INSPECT' ? true : false }, 
        { dataField: "TLG_PB_LINE_PK", caption: this.$t("line"), width: "auto", lookup: { dataSource: this.cboLine, displayExpr: 'NAME', valueExpr: 'CODE' }, editable: false, }
      ];
      return _grdInitDHeader;
    },
    grdDProcSel() {
      const _grdDProcSel = 'LG_SEL_9700010_04_DETAIL';
      return _grdDProcSel;
    },
    grdDSelParas() {
      const _grdDSelParas = [this.mstData.PK];
      return _grdDSelParas;
    },
    grdDProcUpd() {
      let _grdDProcUpd = "LG_UPD_9700010_04_DETAIL";
      return _grdDProcUpd;
    },
    grdDUpdParas() {
      let _grdDUpdParas = ['PK', 'TLG_INSPECTION_ENTRY_M_PK', 'INS_TYPE_PK', 'MIN_VALUE', 'MAX_VALUE', 'TLG_PROPERTY_SPEC_PK_METHOD', 'TLG_PROPERTY_SPEC_PK_UOM', 'TLG_PROPERTY_SPEC_PK_CONTENT', 'SEQ', 'DATA_TYPE', 'REMARK', 'INSPECT_RESULT', 'INSPECT_TIME', 'SPECIAL_PASS', 'PASS_YN', 'INS_MASTER_PK'];
      return _grdDUpdParas;
    },
    grdDInitHeader() {
      const _grdDInitHeader = [
        { dataField: "SEQ", caption: this.$t("no"), width: "30", dataType: "number", formatFloat: 0, editable: false, fixed: true }, 
        { dataField: "TLG_PROPERTY_SPEC_PK_CONTENT", caption: this.$t("inspect_content"), width: "auto", lookup: { dataSource: this.cboInspectContent, displayExpr: 'SPEC_NM', valueExpr: 'PK' }, editable: false, fixed: true }, 
        { dataField: "INS_TYPE_PK", caption: this.$t("type_name"), width: "auto", lookup: { dataSource: this.cboInspectType, displayExpr: 'TYPE_NM', valueExpr: 'PK' }, editable: false, fixed: true }, 
        { dataField: "TLG_PROPERTY_SPEC_PK_METHOD", caption: this.$t("inspect_method"), width: "auto", lookup: { dataSource: this.cboInspectMethod, displayExpr: 'SPEC_NM', valueExpr: 'PK' }, editable: false, fixed: true }, 
        { dataField: "DATA_TYPE", caption: this.$t("data_type"), width: "auto", editable: false, lookup: { dataSource: this.cboDataType, displayExpr: 'METHOD_NM', valueExpr: 'PK' }, }, 
        { dataField: "MIN_VALUE", caption: this.$t("MIN"), width: "auto", editable: false, }, 
        { dataField: "MAX_VALUE", caption: this.$t("MAX"), width: "auto", editable: false, }, 
        { dataField: "TLG_PROPERTY_SPEC_PK_UOM", caption: this.$t("UOM"), width: "auto", lookup: { dataSource: this.cboInspectUom, displayExpr: 'SPEC_NM', valueExpr: 'PK' }, editable: false, }, 
        { dataField: "INSPECT_RESULT", caption: this.$t("inspect_result"), width: "auto", editable: true, }, 
        { dataField: "PASS_YN", caption: this.$t("pass_yn"), width: "auto", lookup: { dataSource: this.cboPassFaidlYn, displayExpr: 'NAME', valueExpr: 'CODE' }, editable: true, }, 
        { dataField: "SPECIAL_PASS", caption: this.$t("special_pass"), width: "auto", lookup: { dataSource: this.cboPassFaidlYn, displayExpr: 'NAME', valueExpr: 'CODE' }, editable: true, }, 
        { dataField: "INSPECT_TIME", caption: this.$t("inspect_time"), width: "auto", editable: true, }, 
        { dataField: "REMARK", caption: this.$t("remark"), width: "auto", editable: true, }
      ];
      return _grdDInitHeader;
    },
  },
  /*===[B][mounted]======================*/
  mounted() {},
  /*===[B][methods]======================*/
  methods: {
    saveDataGrdDetail() {
      let dataSource = this.$refs.grdDetail.getDataSource();
      let check = false;
      dataSource.forEach(item => {
        if (item.INSPECT_TIME != null) {
          if (item.INSPECT_TIME.length == 4) {
            let hours = item.INSPECT_TIME.slice(0, 2)
            let minutes = item.INSPECT_TIME.slice(2, 4)
            if (parseInt(hours) >= 0 && parseInt(hours) <= 23 && parseInt(minutes) <= 59 && parseInt(minutes) >= 0) {
              row.data.INSPECT_TIME = `${hours}:${minutes}`
            } else {
              check = true;
            }
          } else {
            if (item.INSPECT_TIME.length != 5 && item.INSPECT_TIME.length != 0) {
              check = true;
            }
          }
        }
      });
      if (check) {
        this.showNotification("warning", this.$t("please_input_format_HHMM"), this.$t("please_input_format_HHMM_at_column_INSPECT_TIME"), 3000)
      } else {
        this.$refs.grdDetail.saveData();
        setTimeout(() => {
          this.loadDataGrdD()
        }, 1500);
      }
    },
    async loadDataGrdD() {
      const dsoGrdD = {
        type: "list",
        selpro: "LG_SEL_9700010_04_DETAIL",
        para: [this.mstData.PK]
      };
      let resGrdD = await this._dsoCall(dsoGrdD, "select", false);
      if (resGrdD != null && resGrdD != undefined && resGrdD.length > 0) {
        resGrdD.forEach(ee1 => {
          ee1.MIN_VALUE = ee1.MIN_VALUE == null ? "" : Math.round(ee1.MIN_VALUE * 100000) / 100000
          ee1.MAX_VALUE = ee1.MAX_VALUE == null ? "" : Math.round(ee1.MAX_VALUE * 100000) / 100000
        });
        this.$refs.grdDetail.setDataSource(resGrdD);
      }
    },
    onCellPrepared(ee1) {
      if(ee1.rowType == "data" && ee1.column.dataField=="INSPECT_RESULT" && ee1.data.PASS_YN == "N"){
        ee1.cellElement.style.color = "#ff7700"
      }
    },
    onRowPrepared(e) {
      // if (e.rowType == "data") {
        // if (e.data.PASS_YN == "N") {
          // e.rowElement.style.backgroundColor = "#ff7700";
        // }
      // }
    },
    rowUpdated(row, colName) {
      const item = row.data
      switch (colName) {
        case "INSPECT_RESULT":
          const findNum = this.cboDataType.filter(item => item.INPUT_TYPE == "NUM")
          if (item.DATA_TYPE == findNum[0].PK) {
            const min = isNaN(item.MIN_VALUE) ? 0 : parseFloat(item.MIN_VALUE)
            const max = isNaN(item.MAX_VALUE) ? 0 : parseFloat(item.MAX_VALUE)
            const val = isNaN(item.INSPECT_RESULT) ? 0 : parseFloat(item.INSPECT_RESULT)
            if (val <= max && val >= min) {
              row.data.PASS_YN = 'Y'
            } else {
              row.data.PASS_YN = 'N'
            }
          }
          let hours = (new Date().getHours()).toString();
          if (hours.length == 1) {
            hours = `0${hours}`
          }
          let minutes = (new Date().getMinutes()).toString();
          if (minutes.length == 1) {
            minutes = `0${minutes}`
          }
          const time = `${hours}:${minutes}`
          row.data.INSPECT_TIME = time
          break;
        case "INSPECT_TIME":
          if (item.INSPECT_TIME.length == 4) {
            let hours = item.INSPECT_TIME.slice(0, 2)
            let minutes = item.INSPECT_TIME.slice(2, 4)
            if (parseInt(hours) >= 0 && parseInt(hours) <= 23 && parseInt(minutes) <= 59 && parseInt(minutes) >= 0) {
              row.data.INSPECT_TIME = `${hours}:${minutes}`
            } else {
              this.showNotification("warning", this.$t("please_input_format_HHMM"), "", 3000)
            }
          } else {
            if (item.INSPECT_TIME.length != 5 && item.INSPECT_TIME.length != 0) {
              this.showNotification("warning", this.$t("please_input_format_HHMM"), "", 3000)
            }
          }
          break;

        default:
          break;
      }
      // if (colName == "INSPECT_RESULT") {
      //   const findNum = this.cboDataType.filter(item => item.INPUT_TYPE == "NUM")
      //   if (item.DATA_TYPE == findNum[0].PK) {
      //     const min = isNaN(item.MIN_VALUE) ? 0 : parseFloat(item.MIN_VALUE)
      //     const max = isNaN(item.MAX_VALUE) ? 0 : parseFloat(item.MAX_VALUE)
      //     const val = isNaN(item.INSPECT_RESULT) ? 0 : parseFloat(item.INSPECT_RESULT)
      //     if (val <= max && val >= min) {
      //       row.data.PASS_YN = 'Y'
      //     } else {
      //       row.data.PASS_YN = 'N'
      //     }
      //   }
      //   let hours = (new Date().getHours()).toString();
      //   if (hours.length == 1) {
      //     hours = `0${hours}`
      //   }
      //   let minutes = (new Date().getMinutes()).toString();
      //   if (minutes.length == 1) {
      //     minutes = `0${minutes}`
      //   }
      //   const time = `${hours}:${minutes}`
      //   row.data.INSPECT_TIME = time
      // }
      // if (colName == "INSPECT_TIME") {
      //   if (item.INSPECT_TIME.length == 4) {
      //     let hours = item.INSPECT_TIME.slice(0, 2)
      //     let minutes = item.INSPECT_TIME.slice(2, 4)
      //     if (parseInt(hours) >= 0 && parseInt(hours) <= 23 && parseInt(minutes) <= 59 && parseInt(minutes) >= 0) {
      //       row.data.INSPECT_TIME = `${hours}:${minutes}`
      //     } else {
      //       this.showNotification("warning", this.$t("please_input_format_HHMM"), "", 3000)
      //     }
      //   } else {
      //     if (item.INSPECT_TIME.length != 5 && item.INSPECT_TIME.length != 0) {
      //       this.showNotification("warning", this.$t("please_input_format_HHMM"), "", 3000)
      //     }
      //   }
      // }
    },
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
    initMstPara() {
      this.mstParam = ['_rowstatus', 'PK', 'INSPECT_NO', 'INSPECT_TIME', 'INSPECT_DT', 'TLG_INSPECT_REQ_M_PK', 'ITEM_PK', 'CUSTOMER_PK',
        'INSPECTOR_PK', 'LOTNO', 'STATUS', 'CRT_BY', 'CRT_DT', 'MOD_BY', 'MOD_DT', 'REMARK', 'INCOME_DT', 'LOT_QTY', 'LOTNO_SUPPLIER', 'INCOME_NO',
        'REQ_NO', 'REQ_DATE', 'TLG_IN_WAREHOUSE_PK_INCOME', 'TLG_IN_WAREHOUSE_PK_TRANS', 'LINE_GROUP_PK', 'CHECKED_PK', 'APPROVE_PK', 'CUSTOMER_NM',
        'ITEM', 'PASS_QTY', 'FAILD_QTY', 'INSPECTOR_NM', 'UOM', 'TLG_PB_LINE_PK', 'PROD_WI_NO', 'PROD_WI_DT', 'FORM_TYPE'
      ];
      this.mstParamSave = ['_rowstatus', 'PK', 'INSPECT_TIME', 'INSPECT_DT', 'CUSTOMER_PK', 'INSPECTOR_PK', 'STATUS', 'REMARK', 'LOTNO_SUPPLIER',
        'TLG_IN_WAREHOUSE_PK_INCOME', 'TLG_IN_WAREHOUSE_PK_TRANS', 'LINE_GROUP_PK', 'TLG_PB_LINE_PK', 'CHECKED_PK', 'APPROVE_PK', 'FINAL_RESULT', 'PASS_QTY', 'FAILD_QTY'
      ];
    },
    initMstData() {
      this.mstData = {
        _rowstatus: 'u',
        PK: "0",
        INSPECT_NO: "",
        INSPECT_TIME: "",
        INSPECT_DT: this._formatDateToSave(new Date()),
        TLG_INSPECT_REQ_M_PK: "",
        ITEM_PK: "",
        CUSTOMER_PK: "",
        INSPECTOR_PK: "",
        LOTNO: "",
        STATUS: "",
        CRT_BY: "",
        CRT_DT: "",
        MOD_BY: "",
        MOD_DT: "",
        REMARK: "",
        INCOME_DT: "",
        LOT_QTY: "",
        LOTNO_SUPPLIER: "",
        INCOME_NO: "",
        REQ_NO: "",
        REQ_DATE: "",
        TLG_IN_WAREHOUSE_PK_INCOME: "",
        TLG_IN_WAREHOUSE_PK_TRANS: "",
        LINE_GROUP_PK: "",
        CHECKED_PK: "",
        APPROVE_PK: "",
        CUSTOMER_NM: "",
        ITEM: "",
        PASS_QTY: "0",
        FAILD_QTY: "0",
        INSPECTOR_NM: '[' + this.user.USER_ID + '] ' + this.user.USER_NAME,
        UOM: "",
        TLG_PB_LINE_PK: "",
        PROD_WI_NO: "",
        PROD_WI_DT: "",
        FORM_TYPE: this.formType,
        FINAL_RESULT: ''
      };
    },
    async LG_LST_FREEITEM_DIALOG() {
      const dso = {
        type: 'list',
        selpro: 'LG_LST_FREEITEM_DIALOG',
        para: ["ITEMGRP", this.selCompany, this.user.PK, '']
      }
      this.cboItemGroup = await this._dsoCall(dso, 'select', false);
      this.cboItemGroup.unshift({
        CODEKEY: "",
        CODEDESC: "All"
      });
      if (this.cboItemGroup.length > 0) {
        this.selItemGroup = this.cboItemGroup[0].CODEKEY;
      }
      const dso1 = {
        type: "list",
        selpro: "SYS_SEL_LIST_WHTYPE_2",
        para: [this.user.PK],
      };
      const result1 = await await this._dsoCall(dso1, "select", false);
      if (result1) {

        this.cboWH = result1;
        this.cboWH.unshift({
          CODE: "",
          NAME: ""
        });
      }
    },
    async initCtlGrid() {
      const _dsoInspectType = {
        type: "list",
        selpro: "LG_9620061_GET_INSP_TYPE_1",
        para: ['']
      };
      const _rtnInspectType = await this._dsoCall(_dsoInspectType, "select", false);
      if (_rtnInspectType) {
        this.cboInspectType = _rtnInspectType;
      }
      const _dsoDataType = {
        type: "list",
        selpro: "LG_SEL_9620040_DATATYPE",
        para: [""],
      };
      const _rtnDataType = await this._dsoCall(_dsoDataType, "select", false);
      if (_rtnDataType) {
        this.cboDataType = _rtnDataType;
      }
      const _dsoInspectContent = {
        type: "list",
        selpro: "LG_SEL_9620010_D",
        para: ['7']
      };
      const _rtnInspectContent = await this._dsoCall(_dsoInspectContent, "select", false);
      if (_rtnInspectContent) {
        this.cboInspectContent = _rtnInspectContent;
      }
      const _dsoInspectMethod = {
        type: "list",
        selpro: "LG_SEL_9620010_D",
        para: ['9']
      };
      const _rtnInspectMethod = await this._dsoCall(_dsoInspectMethod, "select", false);
      if (_rtnInspectMethod) {
        this.cboInspectMethod = _rtnInspectMethod;
      }

      const _dsoInspectUom = {
        type: "list",
        selpro: "LG_SEL_9620010_D",
        para: ['10']
      };
      const _rtnInspectUom = await this._dsoCall(_dsoInspectUom, "select", false);
      if (_rtnInspectUom) {
        this.cboInspectUom = _rtnInspectUom;
      }

      const _dsoLine = {
        type: "list",
        selpro: "LG_SEL_4070100_COMM_LINE",
        para: [this.selCompany, this.user.PK]
      };
      const _rtnLine = await this._dsoCall(_dsoLine, "select", false);
      if (_rtnLine) {
        this.cboLine = _rtnLine;
      } else {
        this.cboLine = [];
      }
    },
    /*===[B][event click]==============*/
    async onClick(_action, _obj = "") {
      this.actClick = _action;
      switch (_action) {
        case 'grdSearch':
          this.$refs.grdSearch.loadData();
          break;
        case 'PROCESS_REQ':
          const _dsoProcessReq = {
            type: "process",
            updpro: "LG_PRO_9700000_INSPECT_REQ",
            para: [this.formType, this.selCompany, this.dtFrom, this.dtTo],
          };
          let _rtnProcessReq = await this._dsoCall(_dsoProcessReq, "process", false);
          if (_rtnProcessReq) {
            this.onClick('grdSearch');
          }
          break;
        case 'PROCESS_INS':
          const _dsoProcessIns = {
            type: "process",
            updpro: "LG_SEL_9700010_02_NOCACHE",
            para: [this.formType, this.rowSelData.TLG_INSPECT_REQ_M_PK, this.rowSelData.TLG_INSPECTION_ENTRY_M_PK],
          };
          let _rtnProcessIns = await this._dsoCall(_dsoProcessIns, "process", false);
          if (_rtnProcessIns) {
            this.mstData.PK = _rtnProcessIns[0].PK;
            this.onClick('MASTER');
            this.onClick('grdSearch');
          }
          break;
        case 'MASTER':
          const _dsoMaster = {
            type: "control",
            selpro: "LG_SEL_9700010_03_MST",
            para: [this.mstData.PK],
          };
          let _rtnMaster = await this._dsoCall(_dsoMaster, "select", false);
          if (_rtnMaster) {
            this.mstData = {
              ..._rtnMaster
            };
            this.onClick('grdDetail');
          }
          break;
        case 'grdDetail':
          this.loadDataGrdD();
          break;
        case 'SAVE':

          if (Number(this.mstData.PK) > 0) {
            this.mstData._rowstatus = 'u';
          } else {
            this.showNotification("info", this.$t("pls_save_first"), "", 1000);
            return;
          }
          let _dsoMasterSave = {
            type: "control",
            selpro: "LG_SEL_9700010_03_MST",
            updpro: "LG_UPD_9700010_03_MST",
            para: [this.mstData.PK],
            elname: this.mstParamSave,
            data: this.mstData
          };
          let _rtnMasterSave = await this._dsoCall(_dsoMasterSave, "update", false);
          if (_rtnMasterSave) {
            this.mstData = {
              ..._rtnMasterSave
            };
            this.saveDataGrdDetail();

            if (_obj != '') {
              this.showNotification("info", this.$t(_obj), "", 500);
            }
          }
          break;
        case 'CONFIRM':
          this.mstData.STATUS = '2';
          this.onClick('SAVE', 'confirm_success');
          break;
        case 'UNCONFIRM':
          this.mstData.STATUS = '3';
          this.onClick('SAVE', 'cancel_success');
          break;
        case 'CLOSE':
          this.mstData.STATUS = '3';
          this.onClick('SAVE', 'close_success');
          break;
        case 'UNCLOSE':
          this.mstData.STATUS = '2';
          this.onClick('SAVE', 'unclose_success');
          break;
        case 'ADD':
          if (Number(this.rowData.PK) == 0) {
            this.showNotification("info", this.$t("pls_select_one_inspect_to_add_new"), "", 1000);
            return;
          }
          let seq = 1;
          const count = Number(this.$refs.grdDetail.getDataSource().filter(e => e.INS_MASTER_PK == this.rowData.INS_MASTER_PK).length);
          this.$refs.grdDetail.addRowStruct({
            TLG_INSPECTION_ENTRY_M_PK: this.rowData.TLG_INSPECTION_ENTRY_M_PK,
            INS_TYPE_PK: this.rowData.INS_TYPE_PK,
            MIN_VALUE: this.rowData.MIN_VALUE,
            MAX_VALUE: this.rowData.MAX_VALUE,
            TLG_PROPERTY_SPEC_PK_METHOD: this.rowData.TLG_PROPERTY_SPEC_PK_METHOD,
            TLG_PROPERTY_SPEC_PK_UOM: this.rowData.TLG_PROPERTY_SPEC_PK_UOM,
            TLG_PROPERTY_SPEC_PK_CONTENT: this.rowData.TLG_PROPERTY_SPEC_PK_CONTENT,
            SEQ: count + 1,
            DATA_TYPE: this.rowData.DATA_TYPE,
            REMARK: '',
            INSPECT_RESULT: '',
            INSPECT_TIME: '',
            SPECIAL_PASS: '',
            PASS_YN: '',
            INS_MASTER_PK: this.rowData.INS_MASTER_PK
          });
          this.rowData = {
            PK: 0
          };
          break;
        case 'DELETE':
          this.$refs.grdDetail.deleteRows();
          this.$refs.grdDetail.saveData();
          setTimeout(() => {
            this.loadDataGrdD()
          }, 1500);
          break;
      }
    },
    /*[cell click][grd]*/
    onGrdCellClick(row) {
      this.rowSelData = {};
      if (row.data.TLG_INSPECT_REQ_M_PK && row.data.TLG_INSPECT_REQ_M_PK != undefined) {
        this.rowSelData = row.data;
        this.onClick('PROCESS_INS');
      }
    },
    onGrdDetailCellClick(row) {
      this.rowData = {
        PK: 0
      };
      if (row.data.PK && row.data.PK != undefined) {
        this.rowData = row.data;
      }
    },
    /*===[B]][event grid]==============*/
  }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 9700010]
[crate][vng-154/dvg 2022.07.25] 
*********************Modify info********************** 

****************************************************** 
=====================================================================-->
