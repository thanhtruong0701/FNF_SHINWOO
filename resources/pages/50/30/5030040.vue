<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
    <!-- col left -->
    <v-col md="3">
      <v-row dense>
        <v-col md="4">
          <BaseDatePicker :label="$t('from_date')" v-model="txtFromDate" start />
        </v-col>
        <v-col md="1">~</v-col>
        <v-col md="4">
          <BaseDatePicker :label="$t('to_date')" v-model="txtToDate" default />
        </v-col>
        <v-col md="3" style="text-align: right">
          <v-row justify="end" class="mr-1">
            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('search')" />
          </v-row>
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="12">
          <BaseSelect :label="$t('company')" v-model="itemCompany" :lstData="lstCompany" item-text="TEXT" item-value="PK" @change="onChangeCompany()" />
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="12">
          <BaseSelect :label="$t('warehouse')" v-model="itemWH" :lstData="lstWH" item-text="TEXT" item-value="PK" :text_all="$t('all')" />
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="9">
          <BaseInput :label="$t('no')" v-model="txtNo" @keyPressEnter="onClick('search')" />
        </v-col>
        <v-col md="3">
          <BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="chkUser" />
        </v-col>
      </v-row>
      <v-row dense>
        <v-col cols="12">
          <DataGridView column-resizing-mode="widget" ref="grdSearch" sel_procedure="LG_SEL_5030040_NOCACHE" select_mode="Single" :auto_load="false" :max_height="heightGridLeft" :filter_paras="[ txtNo, txtFromDate, txtToDate, user.EMPLOYEE_PK, chkUser, itemWH, itemCompany, user.PK, ]" @cellClick="onCellClickGridLeft" :header="headerGrdS" />
        </v-col>
      </v-row>
    </v-col>
    <!-- col right -->
    <v-col md="9">
      <v-row dense>
        <v-col md="2">
          <BaseInput :label="$t('slip_no')" readonly v-model="txtSlipNo" />
        </v-col>
        <v-col md="2">
          <BaseDatePicker :label="$t('slip_date')" v-model="txtDate" default />
        </v-col>
        <v-col md="2" align="center">
          <b style="color: red">{{ txtStatus }}</b>
        </v-col>
        <v-col md="6" style="text-align: right">
          <v-row justify="end" class="mr-1">
            <BaseButton icon_type="add_new" :btn_text="$t('new')" @onclick="onClick('add')" v-show="!isPopYN" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('delete')" v-show="!isPopYN" />
            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('save')" v-show="!isPopYN" />
            <BaseButton icon_type="submit" :btn_text="$t('submit')" @onclick="onClick('submit')" v-show="!isPopYN" />
            <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClick('print')" v-show="!isPopYN" />
          </v-row>
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="6">
          <BaseInput :label="$t('ref_no')" v-model="txtRefNo" />
        </v-col>
        <v-col md="6">
          <BaseInput :label="$t('charger_name')" v-model="txtChargerName" readonly />
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="6">
          <BaseSelect :label="$t('line')" v-model="itemLine" :lstData="lstLine" item-text="LINE_NAME" item-value="PK" />
        </v-col>
        <v-col md="6">
          <BaseInput :label="$t('partner')" v-model="txtPartnerName" readonly>
            <!-- <template v-slot:append>
              <BaseButton icon_type="find" onlyIcon @onclick="onClick('partner')" />
              <BaseButton icon_type="clear" onlyIcon @onclick="txtPartnerName = '', txtPartnerPK = ''" />
            </template> -->
          </BaseInput>
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="6">
          <BaseSelect :label="$t('warehouse')" v-model="itemWH2" :lstData="lstWH2" item-text="TEXT" item-value="PK" />
        </v-col>
        <v-col md="6">
          <BaseInput :label="$t('pl')" v-model="txtPLName" readonly>
            <template v-slot:append>
              <BaseButton icon_type="find" onlyIcon @onclick="onClick('pl')" />
              <BaseButton icon_type="clear" onlyIcon @onclick="(txtPLName = ''), (txtPLPK = '')" />
            </template>
          </BaseInput>
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="6">
          <BaseSelect :label="$t('req_type')" v-model="itemReqType" :lstData="lstReqType" item-text="CODE_NM" item-value="CODE" :icon="true" @iconclick="onClick('req_type')" />
        </v-col>
        <v-col md="6">
          <BaseInput :label="$t('requester')" v-model="txtRequesterName" readonly>
            <template v-slot:append>
              <BaseButton icon_type="find" onlyIcon @onclick="onClick('requester')" />
              <BaseButton icon_type="clear" onlyIcon @onclick="
                    (txtRequesterName = ''), (txtRequesterPK = '')
                  " />
            </template>
          </BaseInput>
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="12">
          <BaseInput :label="$t('remark')" v-model="txtDescription" />
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="1">
          <BaseButton btn_type="icon" :icon_type="isShowCols ? 'eye_off' : 'eye_on'" :btn_text="isShowCols ? $t('hide_cols') : $t('show_cols')" :disabled="isProcessing" @onclick="onShowCols" />
        </v-col>
        <v-col md="6"> </v-col>
        <v-col md="5">
          <div class="d-flex justify-center">
            <BaseButton :btn_text="$t('stock')" @onclick="onClick('stock')" v-show="!isPopYN" />
            <BaseButton :btn_text="$t('item')" @onclick="onClick('item')" v-show="!isPopYN" />
            <BaseButton icon_type="delete" btn_text="delete" :disabled="isProcessing" @onclick="onClick('deleteMD')" v-show="!isPopYN" />
            <BaseButton icon_type="undelete" btn_text="undelete" :disabled="isProcessing" @onclick="onClick('undeleteMD')" v-show="!isPopYN" />
            <BaseButton icon_type="save" btn_text="save" :disabled="isProcessing" @onclick="onClick('saveMD')" v-show="!isPopYN" />
            <BaseButton icon_type="select" btn_text="select" :disabled="isProcessing" @onclick="onClick('selectMD')" v-show="isPopYN" />
          </div>
        </v-col>
      </v-row>
      <v-row dense>
        <v-col cols="12">
          <DataGridView column-resizing-mode="widget" ref="grdMD" sel_procedure="LG_SEL_5030040_2_NOCACHE" upd_procedure="LG_UPD_5030040_2" select_mode="Multiple" :auto_load="false" :max_height="heightGridRight" :filter_paras="[txtMasterPK]" :update_paras="paraGrdMD" :header="headerGrdMD" @cellDblClick="onDblClickGrdMD" />
        </v-col>
      </v-row>
    </v-col>
  </v-row>

  <!-- popup -->
  <dialogConfirm ref="dialogConfirmDelete" @onConfirm="onClick('agree_confirm_delete')">
  </dialogConfirm>
  <dialogConfirm ref="dialogConfirmSubmit" @onConfirm="onClick('agree_confirm_submit')">
  </dialogConfirm>
  <dialogConfirm ref="dialogConfirmSaveNew" @onConfirm="onClick('agree_confirm_new')" @onDisConfirm="onClick('disagree_confirm_new')">
  </dialogConfirm>
  <dialogLogistic ref="dialogLogistic" :txtTypePK="'LGIN0309'">
  </dialogLogistic>
  <dialogRequester ref="dialogRequester" @callBackData="receiveData01">
  </dialogRequester>
  <dialogRequester ref="dialogPartner" @callBackData="receiveData02">
  </dialogRequester>
  <dialogBusinessPLCenter ref="dialogPL" @callBackData="receiveData03">
  </dialogBusinessPLCenter>
  <currentstockdialog ref="refCurrentStockDialog" @callBackData="callBackCurrentStock"></currentstockdialog>
  <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></free-item-dialog>
  <POLogisticDialog ref="refPOLogisticDialog" @callBackData="callBackPOLogistic">
  </POLogisticDialog>
  <GetUOMDialog ref="getUOMDialog" @returnData="returnDataUOM">
  </GetUOMDialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
</v-container>
</template>

<script>
import moment from "moment";
import dialogConfirm from "@/components/dialog/ConfirmDialog";
import dialogLogistic from "@/pages/50/30/5030040_5";
import dialogBusinessPLCenter from "@/pages/50/30/5030040_4";
import dialogRequester from "@/pages/50/30/5030040_6";
import currentstockdialog from "@/components/dialog/CurrentStockDialog";
import FreeItemDialog from "@/components/dialog/FreeItemDialog";
import POLogisticDialog from "@/components/dialog/POLogisticDialog";
import GetUOMDialog from "@/components/dialog/GetUOMDialog";
import AlertDialog from '@/components/dialog/AlertDialog';

export default {
  // form tham khảo 4025000, 5070010, 8040070, 8050050
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {
    dialogConfirm,
    dialogLogistic,
    dialogRequester,
    dialogBusinessPLCenter,
    currentstockdialog,
    FreeItemDialog,
    POLogisticDialog,
    GetUOMDialog,
    AlertDialog,
  },

  data: () => ({
    txtPartnerPK:'',
    typeSite:"",
    isPopYN: false,
    txtFromDate: "",
    txtToDate: "",
    lstCompany: [],
    itemCompany: "",
    itemWH: "",
    lstWH: [],
    itemWH2: "",
    lstWH2: [],
    txtNo: "",
    chkUser: "N",
    headerGrdS: [],
    txtMasterPK: 0,
    txtSlipNo: "",
    txtDate: "",
    txtStatus: "",
    txtRefNo: "",
    txtChargerName: "",
    itemLine: "",
    lstLine: [],
    txtPartnerName: "",
    txtPLName: "",
    itemReqType: "",
    lstReqType: [],
    txtRequesterName: "",
    txtDescription: "",
    txtRequesterPK: 0,
    txtChargerPK: 0,
    txtPLPK: 0,
    txtArraySOPK: "",
    txtCompanyPK: 0,
    chkNew: false,
    isShowCols: false,
    paraGrdMD: [
      "PK",
      "TLG_ST_OUTGO_REQ_M_PK",
      "SEQ",
      "REF_NO",
      "ST_ITEM_PK",
      "ST_ITEM_CODE",
      "ST_ITEM_NAME",
      "ITEM_PK",
      "ITEM_CODE",
      "ITEM_NAME",
      "REQ_QTY",
      "REQ_UOM",
      "REF_QTY",
      "REF_QTY_2",
      "REF_UOM",
      "LOT_NO",
      "PO_NO",
      "GRADE",
      "DESCRIPTION",
      "REF_TABLE_PK",
      "REF_TABLE_NAME",
      "TLG_SA_SALEORDER_M_PK",
      "EXPIRE_DATE_1",
      "FREE_QTY_01",
      "FREE_QTY_02",
      "FREE_QTY_03",
      "FREE_CODE_01",
      "FREE_CODE_02",
      "FREE_CODE_03",
      "FREE_DATE_01",
      "FREE_DATE_02",
      "FREE_DATE_03",
    ],
    headerGrdMD: [],
    rowSel: {},
  }),

  async created() {
    await this.getDataList()
    this.initHeader()
    this.initHeaderMD()
    this.onClick('add',1)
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

  watch: {
    chkUser(val) {
      this.$refs.grdSearch.Clear();
      this.$refs.grdSearch.loadData();
    },
    isShowCols(val) {
      this.initHeaderMD();
    },
  },

  mounted() {
    if (this._hasValue(this.paras)) {
      this.isPopYN = this.paras[0];
    }
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGridLeft() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.4;
      } else {
        return this.windowHeight * 0.715;
      }
    },
    heightGridRight() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.4;
      } else {
        return this.windowHeight * 0.6;
      }
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"],
      };
    },
  },

  methods: {
    //====================================================
    onSelectData() {
      let arrRowSelected = this.$refs.grdMD.getSelectRowsData();

      if (arrRowSelected.length == 0) {
        this.$refs.alertDialog.showAlert( "warning", "warning", this.$t("please_select_item_first")
        );
        return;
      } else {
        this.callBackData(arrRowSelected);
      }
    },
    callBackData(_data) {
      this.$emit("callBackData", _data);
      this.$refs.grdSearch.Clear();
      this.$refs.grdMD.Clear();
    },
    onShowCols() {
      this.isShowCols = !this.isShowCols;
    },
    returnDataUOM(data) {
      // data.UOM_CODE <=> row.REQ_UOM
      this.$refs.grdMD.setCellValue(
        "REQ_UOM",
        data.UOM_CODE,
        this.rowSel.PK,
        "PK"
      );
    },
    callBackPOLogistic(data) {
      // data.PO_NO <=> row.PO_NO
      // data.PK <=> row.TLG_SA_SALEORDER_M_PK
      this.$refs.grdMD.setCellValue("PO_NO", data.PO_NO, this.rowSel.PK, "PK");
      this.$refs.grdMD.setCellValue(
        "TLG_SA_SALEORDER_M_PK",
        data.PK,
        this.rowSel.PK,
        "PK"
      );
    },
    onDblClickGrdMD(row) {
      this.rowSel = row.data;
      if (row.column.dataField == "PO_NO") {
        this.$refs.refPOLogisticDialog.dialogIsShow = true;
      }
      if (row.column.dataField == "REQ_UOM") {
        this.$refs.getUOMDialog.dialogIsShow = true;
      }
    },
    callBackFreeItem(data) {
      if (data.length > 0) {
        data.forEach((ee1) => {
          const randPK = parseInt(Math.random() * 10000);
          let insertRow = {
            PK: randPK,
            TLG_ST_OUTGO_REQ_M_PK: this.txtMasterPK,
            SEQ: this.$refs.grdMD.getDataSource().length + 1,
            REF_NO: "",
            ST_ITEM_PK: "",
            ST_ITEM_CODE: "",
            ST_ITEM_NAME: "",
            ITEM_PK: ee1.TLG_IT_ITEM_PK,
            ITEM_CODE: ee1.ITEM_CODE,
            ITEM_NAME: ee1.ITEM_NAME,
            REQ_UOM: ee1.UOM,
            REQ_QTY: 0,
            REF_UOM: ee1.REF_UOM,
            REF_QTY: ee1.REF_QTY,
            REF_QTY_2: 0,
            LOT_NO: ee1.LOT_NO,
            PO_NO: ee1.PO_NO,
            GRADE: ee1.GRADE,
            DESCRIPTION: "",
            REF_TABLE_PK: "",
            REF_TABLE_NAME: "",
            TLG_SA_SALEORDER_M_PK: "",
            EXPIRE_DATE_1: "",
            FREE_QTY_01: "",
            FREE_QTY_02: "",
            FREE_QTY_03: "",
            FREE_CODE_01: "",
            FREE_CODE_02: "",
            FREE_CODE_03: "",
            FREE_DATE_01: "",
            FREE_DATE_02: "",
            FREE_DATE_03: "",
          };
          this.$refs.grdMD.addRowStruct(insertRow);
        });
      }
    },
    callBackCurrentStock(data) {
      if (data.length > 0) {
        data.forEach((ee1) => {
          const randPK = parseInt(Math.random() * 10000);
          let insertRow = {
            PK: randPK,
            TLG_ST_OUTGO_REQ_M_PK: this.txtMasterPK,
            SEQ: this.$refs.grdMD.getDataSource().length + 1,
            REF_NO: "",
            ST_ITEM_PK: "",
            ST_ITEM_CODE: "",
            ST_ITEM_NAME: "",
            ITEM_PK: ee1.TLG_IT_ITEM_PK,
            ITEM_CODE: ee1.ITEM_CODE,
            ITEM_NAME: ee1.ITEM_NAME,
            REQ_UOM: ee1.UOM,
            REQ_QTY: ee1.STOCK_QTY,
            REF_QTY_2: 0,
            REF_UOM: ee1.REF_UOM,
            REF_QTY: ee1.REF_QTY,
            LOT_NO: ee1.LOT_NO,
            PO_NO: ee1.PO_NO,
            GRADE: ee1.GRADE,
            DESCRIPTION: "",
            REF_TABLE_PK: "",
            REF_TABLE_NAME: "",
            TLG_SA_SALEORDER_M_PK: ee1.TLG_SA_SALEORDER_M_PK,
            EXPIRE_DATE_1: "",
            FREE_QTY_01: "",
            FREE_QTY_02: "",
            FREE_QTY_03: "",
            FREE_CODE_01: "",
            FREE_CODE_02: "",
            FREE_CODE_03: "",
            FREE_DATE_01: "",
            FREE_DATE_02: "",
            FREE_DATE_03: "",
          };
          this.$refs.grdMD.addRowStruct(insertRow);
        });
      }
    },
    receiveData03(data) {
      this.txtPLPK = data[0].PK;
      this.txtPLName = data[0].PL_CD + " - " + data[0].PL_NM;
    },
    receiveData02(data) {
    //   this.txtPartnerName = data[0].FULL_NAME;
    //   this.txtPartnerPK = data[0].PK;
    },
    receiveData01(data) {
      this.txtRequesterPK = data[0].PK;
      this.txtRequesterName = data[0].FULL_NAME;
    },
    async onCellClickGridLeft(row) {
      if (this.chkNew) {
        this.$refs.dialogConfirmSaveNew.showConfirm(
          this.$t("do_you_want_to_save?")
        );
      } else {
        this.txtMasterPK = row.data.PK;
        const dsoInfoMaster = {
          type: "list",
          selpro: "LG_SEL_5030040_1_NOCACHE",
          para: [this.txtMasterPK],
        };
        const resIM = await this._dsoCall(dsoInfoMaster, "select", false);
        if (resIM.length > 0) {
          const obj = resIM[0];
          this.txtSlipNo = obj.SLIP_NO;
          this.txtDate = obj.REQ_DATE;
          this.txtStatus = obj.STATUS;
          this.txtRefNo = obj.REF_NO;
          this.txtChargerPK = obj.CHARGER_EMP_PK;
          this.txtChargerName = obj.CHARGER;
          this.itemLine = obj.TLG_PB_LINE_PK;
          this.txtPartnerPK = obj.BUSPARNER_PK;
          this.txtPartnerName = obj.PARTNER_NAME;
          this.itemWH2 = obj.OUT_WH_PK;
          this.txtPLPK = obj.TLG_CO_COST_CENTER_PK;
          this.txtPLName = obj.PL_NAME;
          this.itemReqType = obj.REQ_TYPE;
          this.txtRequesterPK = obj.REQ_EMP_PK;
          this.txtRequesterName = obj.REQUESTER;
          this.txtDescription = obj.DESCRIPTION;
          this.txtArraySOPK = obj.ARRAY_SO_PK;
          this.txtCompanyPK = obj.TCO_COMPANY_PK;
          this.$refs.grdMD.loadData();
        }
      }
    },
    async onChangeCompany() {
      this.lstWH = await this._getWarehouseLG( "", this.user.PK, "FROM_WH", "", this.itemCompany );
      this.lstWH2 = this.lstWH;
    },
    async onClick(action, def = 0) {
      switch (action) {
        case "search":
          this.$refs.grdSearch.loadData();
          break;
        case "add":
          if(def!=1) this.chkNew = true;
          this.txtMasterPK = 0;
          this.txtSlipNo = "***New REQ***";
          this.txtChargerPK = this.user.THR_ABEMP_PK;
          this.txtChargerName = this.user.USER_NAME;
          this.txtDate = this._CurrentDate("");     
          this.itemLine = "";
          this.txtPartnerName = "";
          this.txtPartnerPK = "";
          this.itemWH2 = this.lstWH2.length > 0 ?  this.lstWH2[0].PK : ""; 
          this.txtRequesterPK = "";
          this.txtRequesterName = "";
          this.txtDescription = "";
          this.txtStatus = "";
          this.txtRefNo = "";
          this.txtArraySOPK = "";
          this.itemReqType = "";
          this.txtCompanyPK = this.itemCompany;
          this.$refs.grdMD.Clear();
          break;
        case "delete":
          if (this.txtMasterPK != 0) {
            this.$refs.dialogConfirmDelete.showConfirm(
              this.$t("do_you_want_to_delete?")
            );
          }
          break;
        case "agree_confirm_delete":
          const dsoIMDelete = {
            type: "process",
            updpro: "LG_UPD_5030040_1",
            para: [ "d", this.txtMasterPK, this.txtSlipNo, this.txtChargerPK, this.txtChargerName, this.txtDate, this.itemLine, this.txtPartnerName, this.itemWH2, this.txtRequesterPK, this.txtRequesterName, this.txtDescription, this.txtStatus, this.txtPLPK, this.txtPLName, this.txtRefNo, this.txtArraySOPK, this.itemReqType, this.txtCompanyPK, ],
          };
          await this._dsoCall(dsoIMDelete, "process", false);
          this.onClick("add")
          this.onClick('search')
          break;
        case "save":
          let dsoIMUpdate = {
            type: "control",
            selpro: "LG_SEL_5030040_1_NOCACHE",
            para: [this.txtMasterPK],
            updpro: "LG_UPD_5030040_1",
            elname: [ "_rowstatus", "PK", "SLIP_NO", "CHARGER_EMP_PK", "CHARGER", "REQ_DATE", "TLG_PB_LINE_PK","PARTNER_NAME", "OUT_WH_PK", "REQ_EMP_PK", "REQUESTER", "DESCRIPTION", "STATUS", "TLG_CO_COST_CENTER_PK", "PL_NAME", "REF_NO", "ARRAY_SO_PK", "REQ_TYPE", "TCO_COMPANY_PK", ],
            data: {
              _rowstatus: this.txtMasterPK == 0 ? "i": "u",
              PK: this.txtMasterPK,
              SLIP_NO: this.txtSlipNo,
              CHARGER_EMP_PK: this.txtChargerPK,
              CHARGER: this.txtChargerName,
              REQ_DATE: this.txtDate,
              TLG_PB_LINE_PK: this.itemLine,
              PARTNER_NAME: this.txtPartnerName,
              // BUSPARNER_PK: this.txtPartnerPK,
              OUT_WH_PK: this.itemWH2,
              REQ_EMP_PK: this.txtRequesterPK,
              REQUESTER: this.txtRequesterName,
              DESCRIPTION: this.txtDescription,
              STATUS: this.txtStatus,
              TLG_CO_COST_CENTER_PK: this.txtPLPK,
              PL_NAME: this.txtPLName,
              REF_NO: this.txtRefNo,
              ARRAY_SO_PK: this.txtArraySOPK,
              REQ_TYPE: this.itemReqType,
              TCO_COMPANY_PK: this.txtCompanyPK,
            },
          };
          if (this.chkNew || this.txtMasterPK == 0) {
            dsoIMUpdate.data._rowstatus = "i";
          }
          let resIM = await this._dsoCall(dsoIMUpdate, "update", false);
          if (resIM) {
            const obj = resIM;
            this.txtMasterPK = obj.PK;
            this.txtSlipNo = obj.SLIP_NO;
            this.txtDate = obj.REQ_DATE;
            this.txtStatus = obj.STATUS;
            this.txtRefNo = obj.REF_NO;
            this.txtChargerPK = obj.CHARGER_EMP_PK;
            this.txtChargerName = obj.CHARGER;
            this.itemLine = obj.TLG_PB_LINE_PK;
            this.txtPartnerPK = obj.BUSPARNER_PK;
            this.txtPartnerName = obj.PARTNER_NAME;
            this.itemWH2 = obj.OUT_WH_PK;
            this.txtPLPK = obj.TLG_CO_COST_CENTER_PK;
            this.txtPLName = obj.PL_NAME;
            this.itemReqType = obj.REQ_TYPE;
            this.txtRequesterPK = obj.REQ_EMP_PK;
            this.txtRequesterName = obj.REQUESTER;
            this.txtDescription = obj.DESCRIPTION;
            this.txtArraySOPK = obj.ARRAY_SO_PK;
            this.txtCompanyPK = obj.TCO_COMPANY_PK;
            this.$refs.grdMD.loadData();
          }
          this.chkNew = false;
          this.onClick('search')
          break;
        case "submit":
          if (this.txtMasterPK != 0) {
            let arrDetail = this.$refs.grdMD.getDataSource()
            if(arrDetail.length>0){
              this.$refs.dialogConfirmSubmit.showConfirm(this.$t("do_you_want_to_submit?"));
            }else{
              this.showNotification("warning", "detail_is_empty_do_not_submit!");
            }
          }
          break;
        case "agree_confirm_submit":
          const dsoIMSub = {
            type: "process",
            updpro: "LG_PRO_5030040",
            para: [this.txtMasterPK],
          };
          await this._dsoCall(dsoIMSub, "process", false);
          const dsoInfoMaster = {
            type: "list",
            selpro: "LG_SEL_5030040_1_NOCACHE",
            para: [this.txtMasterPK],
          };
          const resSub = await this._dsoCall(dsoInfoMaster, "select", false);
          if (resSub.length > 0) {
            const obj = resSub[0];
            this.txtSlipNo = obj.SLIP_NO;
            this.txtDate = obj.REQ_DATE;
            this.txtStatus = obj.STATUS;
            this.txtRefNo = obj.REF_NO;
            this.txtChargerPK = obj.CHARGER_EMP_PK;
            this.txtChargerName = obj.CHARGER;
            this.itemLine = obj.TLG_PB_LINE_PK;
            this.txtPartnerPK = obj.BUSPARNER_PK;
            this.txtPartnerName = obj.PARTNER_NAME;
            this.itemWH2 = obj.OUT_WH_PK;
            this.txtPLPK = obj.TLG_CO_COST_CENTER_PK;
            this.txtPLName = obj.PL_NAME;
            this.itemReqType = obj.REQ_TYPE;
            this.txtRequesterPK = obj.REQ_EMP_PK;
            this.txtRequesterName = obj.REQUESTER;
            this.txtDescription = obj.DESCRIPTION;
            this.txtArraySOPK = obj.ARRAY_SO_PK;
            this.txtCompanyPK = obj.TCO_COMPANY_PK;
          }
          this.onClick('search')
          break;
        case "agree_confirm_new":
          this.onClick("save");
          break;
        case "disagree_confirm_new":
          this.chkNew = false;
          this.txtMasterPK = 0;
          this.txtSlipNo = "";
          this.txtChargerPK = "";
          this.txtChargerName = "";
          this.txtDate = "";
          this.itemLine = "";
          this.txtPartnerName = "";
          this.itemWH2 = "";
          this.txtRequesterPK = "";
          this.txtRequesterName = "";
          this.txtDescription = "";
          this.txtStatus = "";
          this.txtPLPK = "";
          this.txtPLName = "";
          this.txtRefNo = "";
          this.txtArraySOPK = "";
          this.itemReqType = "";
          this.txtCompanyPK = "";
          this.$refs.grdMD.Clear();
          break;
        case "print":
          this.onReport();
          break;
        case "req_type":
          this.$refs.dialogLogistic.dialogIsShow = true;
          break;
        case "pl":
          this.$refs.dialogPL.dialogIsShow = true;
          break;
        case "requester":
          this.$refs.dialogRequester.dialogIsShow = true;
          break;
        case "partner":
          this.$refs.dialogPartner.dialogIsShow = true;
          break;
        case "stock":
          if (this.txtMasterPK != 0) {
            this.$refs.refCurrentStockDialog.dialogIsShow = true;
            this.$refs.refCurrentStockDialog.gw_Wh.value = this.itemWH2;
            this.$refs.refCurrentStockDialog.gw_Wh.disabled = true;
            this.$refs.refCurrentStockDialog.gw_StockDate.disabled = true;
            this.$refs.refCurrentStockDialog.dataGrid2 = [];
            this.$refs.refCurrentStockDialog.dataGrid1 = [];
          } else {
            this.showNotification("warning", "please_choose_one_item");
          }
          break;
        case "item":
          if (this.txtMasterPK != 0) {
            this.$refs.refFreeItemDialog.dialogIsShow = true;
            this.$refs.refFreeItemDialog.dataGrid1 = [];
            this.$refs.refFreeItemDialog.dataGrid2 = [];
          } else {
            this.showNotification("warning", "please_choose_one_item");
          }
          break;
        case "st_item":
          let insertRow3 = {
            PK: "",
            TLG_ST_OUTGO_REQ_M_PK: "",
            SEQ: "",
            REF_NO: "",
            ST_ITEM_PK: "",
            ST_ITEM_CODE: "",
            ST_ITEM_NAME: "",
            ITEM_PK: "",
            ITEM_CODE: "",
            ITEM_NAME: "",
            REQ_QTY: "",
            REQ_UOM: "",
            REF_QTY: "",
            REF_UOM: "",
            LOT_NO: "",
            PO_NO: "",
            GRADE: "",
            DESCRIPTION: "",
            REF_TABLE_PK: "",
            REF_TABLE_NAME: "",
            TLG_SA_SALEORDER_M_PK: "",
          };
          this.$refs.grdMD.addRowStruct(insertRow3);
          break;
        case "deleteMD":
          this.$refs.grdMD.deleteRows();
          break;
        case "undeleteMD":
          this.$refs.grdMD.unDeleteRows();
          break;
        case "saveMD":
          this.$refs.grdMD.saveData();
          break;
        case "selectMD":
          this.onSelectData();
          break;
      }
    },
    async onReport() {
      if (this.txtMasterPK != 0) {
        let excel = [{
          sheet: 1,
          insertRange: [
            { range: "A13:I13", proc: "LG_PRT_5030040_D_TOTAL", params: [this.txtMasterPK], },
            { range: "A4:I8", proc: "LG_PRT_5030040_M", params: [this.txtMasterPK], },
            { range: "C1:H3", proc: "LG_RPT_BASIC_INFO2_NODEJS", params: [this.user.USER_ID, this.itemCompany], },
          ],
          insertRows: [{ startRow: 12, proc: "LG_PRT_5030040_D", params: [this.txtMasterPK], }, ],
        }, ];
        let template1 = "rpt_5030040_01_OTM.xlsx"
        
        if(this.typeSite=="SAMBU") template1 = "rpt_5030040_01_SAMBU.xlsx"
        const res = await this.$axios.$get("/dso/makereport", {
          responseType: "blob",
          params: {
            template: "report/50/30/"+template1,
            excel: JSON.stringify(excel),
            convert: "xlsx",
          },
        });
        if (res) {
          setTimeout(() => {
            this._ExcelSaveAs(res, "Stock Out Request "+ moment(new Date()).format("DD-MM-YYYY_HH-mm-ss") +".xlsx");
          }, 1000);
        } else {
          this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
        }
      } else {
        this.showNotification( "warning", this.$t("please_choose_one_item"), "", 4000 );
      }
    },

    async getDataList() {
      this.lstCompany = await this._getCompanyByUser2(this.user.PK);
      this.lstWH = await this._getWarehouseLG( "", this.user.PK, "FROM_WH", "", this.itemCompany );
      this.lstWH2 = this.lstWH;
      const dsoLine = {
        type: "list",
        selpro: "LG_SEL_CPN_U_L_NC",
        para: [this.itemCompany, this.user.PK],
      };
      const resLine = await this._dsoCall(dsoLine, "select", false);
      if (resLine.length > 0) {
        this.lstLine = resLine;
      }
      const resReqType = await this._getDataList(
        "LG_SEL_5030040_SELBOX",
        ["1"]
      );
      if (resReqType.length > 0) {
        this.lstReqType = resReqType;
      }
    },

    initHeaderMD() {
      this.headerGrdMD = [
        { dataField: "PK", caption: this.$t("pk"), width: 120, allowEditing: false, hidden: true, visible: false, }, 
        { dataField: "TLG_ST_OUTGO_REQ_M_PK", caption: this.$t("tlg_st_outgo_req_m_pk"), width: 120, allowEditing: false, hidden: true, visible: false, }, 
        { dataField: "SEQ", caption: this.$t("seq"), width: 120, allowEditing: true, hidden: false, }, 
        { dataField: "REF_NO", caption: this.$t("ref_no"), width: 120, allowEditing: true, hidden: false, }, 
        { dataField: "ST_ITEM_PK", caption: this.$t("st_item_pk"), width: 120, allowEditing: false, hidden: true, visible: false, }, 
        { dataField: "ST_ITEM_CODE", caption: this.$t("st_code"), width: 120, allowEditing: false, visible: this.isShowCols, }, 
        { dataField: "ST_ITEM_NAME", caption: this.$t("st_name"), width: 120, allowEditing: false, visible: this.isShowCols, }, 
        { dataField: "ITEM_PK", caption: this.$t("item_pk"), width: 120, allowEditing: false, hidden: true, visible: false, }, 
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), width: 120, allowEditing: false, hidden: false, }, 
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), width: 120, allowEditing: false, hidden: false, }, 
        { dataField: "EXPIRE_DATE_1", caption: this.$t("expire_date_1"), allowEditing: true, dataType: "date", visible: this.cwCommonParam.SHOW_EXPIRE_DATE == "Y", }, 
        { dataField: "REQ_QTY", caption: this.$t("req_qty"), width: 120, allowEditing: true, hidden: false, }, 
        { dataField: "REQ_UOM", caption: this.$t("uom"), width: 120, allowEditing: true, hidden: false, }, 
        { dataField: "REF_QTY", caption: this.$t("ref_qty"), width: 120, allowEditing: true, hidden: false, }, 
        { dataField: "REF_QTY_2", caption: this.$t("ref_qty_2"), width: 120, allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY_2 == "Y", }, 
        { dataField: "REF_UOM", caption: this.$t("uom"), width: 120, allowEditing: false, hidden: false, }, 
        { dataField: "LOT_NO", caption: this.$t("lot_no"), width: 120, allowEditing: true, hidden: false, }, 
        { dataField: "PO_NO", caption: this.$t("po_no"), width: 120, allowEditing: true, hidden: false, }, 
        { dataField: "GRADE", caption: this.$t("grade"), width: 120, allowEditing: true, hidden: false, }, 
        { dataField: "DESCRIPTION", caption: this.$t("remark"), width: 120, allowEditing: true, hidden: false, }, 
        { dataField: "REF_TABLE_PK", caption: this.$t("ref_table_pk"), width: 120, allowEditing: false, hidden: true, visible: false, }, 
        { dataField: "REF_TABLE_NAME", caption: this.$t("ref_table_name"), width: 120, allowEditing: false, hidden: true, }, 
        { dataField: "TLG_SA_SALEORDER_M_PK", caption: this.$t("tlg_sa_saleorder_m_pk"), width: 120, allowEditing: false, hidden: true, visible: false, }, 
        { dataField: "FREE_QTY_01", caption: this.cwCommonParam.COL1_CAP, allowEditing: true, dataType: this.cwCommonParam.COL1_TYPE, formatFloat: this.cwCommonParam.COL1_NUMBER, visible: this.cwCommonParam.COL1_SHOW == "Y", }, 
        { dataField: "FREE_QTY_02", caption: this.cwCommonParam.COL2_CAP, allowEditing: true, dataType: this.cwCommonParam.COL2_TYPE, formatFloat: this.cwCommonParam.COL2_NUMBER, visible: this.cwCommonParam.COL2_SHOW == "Y", }, 
        { dataField: "FREE_QTY_03", caption: this.cwCommonParam.COL3_CAP, allowEditing: true, dataType: this.cwCommonParam.COL3_TYPE, formatFloat: this.cwCommonParam.COL3_NUMBER, visible: this.cwCommonParam.COL3_SHOW == "Y", }, 
        { dataField: "FREE_CODE_01", caption: this.cwCommonParam.COL4_CAP, allowEditing: true, dataType: this.cwCommonParam.COL4_TYPE, visible: this.cwCommonParam.COL4_SHOW == "Y", }, 
        { dataField: "FREE_CODE_02", caption: this.cwCommonParam.COL5_CAP, allowEditing: true, dataType: this.cwCommonParam.COL5_TYPE, visible: this.cwCommonParam.COL5_SHOW == "Y", }, 
        { dataField: "FREE_CODE_03", caption: this.cwCommonParam.COL6_CAP, allowEditing: true, dataType: this.cwCommonParam.COL6_TYPE, visible: this.cwCommonParam.COL6_SHOW == "Y", }, 
        { dataField: "FREE_DATE_01", caption: this.cwCommonParam.COL7_CAP, allowEditing: true, dataType: this.cwCommonParam.COL7_TYPE, visible: this.cwCommonParam.COL7_SHOW == "Y", }, 
        { dataField: "FREE_DATE_02", caption: this.cwCommonParam.COL8_CAP, allowEditing: true, dataType: this.cwCommonParam.COL8_TYPE, visible: this.cwCommonParam.COL8_SHOW == "Y", }, 
        { dataField: "FREE_DATE_03", caption: this.cwCommonParam.COL9_CAP, allowEditing: true, dataType: this.cwCommonParam.COL9_TYPE, visible: this.cwCommonParam.COL9_SHOW == "Y", },
      ];
    },
    initHeader() {
      this.headerGrdS = [
        { dataField: "PK", caption: this.$t("pk"), allowEditing: false, visible: false, }, 
        { dataField: "REQ_DATE", caption: this.$t("req_date"), allowEditing: false, }, 
        { dataField: "VOUCHER_NO", caption: this.$t("voucher_no"), allowEditing: false, }, 
        { dataField: "COMPANY_NAME", caption: this.$t("company"), allowEditing: false, },
      ];
    },
  },
};
</script>

<style>
</style>
