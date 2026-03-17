<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <!-- left -->
    <v-col md="4">
      <v-row dense>
        <v-col md="6">
          <BaseDatePicker :label="$t('insp_req_dt_fr')" v-model="txtReqDateFrS" start />
        </v-col>
        <v-col md="6">
          <BaseDatePicker :label="$t('insp_req_dt_to')" v-model="txtReqDateToS" today />
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="6">
          <BaseSelect item-value="CODEKEY" item-text="CODEDESC" :label="$t('item_group')" :lstData="lstItemGroupS" v-model="itemItemGroupS" :text_all="$t('all')" disableSearch />
        </v-col>
        <v-col md="6">
          <BaseInput :label="$t('insp_req_no')" v-model="txtReqNoS" @keyPressEnter="onClickA('search')" />
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="6">
          <BaseInput :label="$t('item_name')" v-model="txtItemNameS" @keyPressEnter="onClickA('search')" />
        </v-col>
        <v-col md="6">
          <BaseInput :label="$t('lot_no')" v-model="txtLotNoS" @keyPressEnter="onClickA('search')" />
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="6">
          <BaseSelect item-value="CODE" item-text="NAME" :label="$t('confirm')" :lstData="lstConfirmS" v-model="itemConfirmS" :text_all="$t('all')" disableSearch />
        </v-col>
        <v-col md="6">
          <div class="d-flex justify-end">
            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickA('search')" />
          </div>
        </v-col>
      </v-row>
      <v-row dense>
        <BaseGridView column-resizing-mode="widget" ref="grdS" :setting="true" :multiselect="true" :height="heightGrdS" :header="headerGrdS" sel_procedure="LG_SEL_9700040_1_NOCACHE" :filter_paras="filterParaGrdS" @cellClick="onClickCell" :selectionmode="'singlerow'" />
      </v-row>
    </v-col>

    <!-- right -->
    <v-col md="8">
      <v-row dense>
        <v-col md="2">
          <BaseDatePicker :label="$t('insp_result_date')" v-model="txtInspResultDateD" today />
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('insp_result_no')" v-model="txtInspResultNoD" />
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('insp_final_result')" v-model="txtInspFinalResultD" />
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="2">
          <BaseInput :label="$t('insp_req_date')" v-model="txtInspReqDateD" readonly />
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('insp_req_no')" v-model="txtInspReqNoD" readonly />
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('request_organization')" v-model="txtRequestOrganizationD" readonly />
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('requester')" v-model="txtRequesterNameD" readonly />
        </v-col>
        <v-col md="2" align="center">
          <b style="color:red; ">{{this.txtStatusNameM}}</b>
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="2">
          <BaseInput :label="$t('item_code')" v-model="txtItemCodeD" readonly />
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('item _name')" v-model="txtItemNameD" readonly />
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('lot_no')" v-model="txtLotNoD" readonly />
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('insp_uom')" v-model="txtInpsUOMD" readonly />
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('insp_qty')" v-model="txtInpsQtyD" number readonly />
        </v-col>
        <v-col md="1">
          <BaseInput :label="$t('pass_qty')" v-model="txtPassQtyD" number />
        </v-col>
        <v-col md="1">
          <BaseInput :label="$t('fail_qty')" v-model="txtFailQtyD" number />
        </v-col>
      </v-row>
      <v-row dense>
        <v-col md="2">
          <BaseDatePicker :label="$t('original_expired_date')" v-model="txtOriginalExpiredDateD" readonly />
        </v-col>
        <v-col md="1">
          <BaseSelect item-value="CODE" item-text="NAME" :label="$t('type')" :lstData="lstExtendDateTypeD" v-model="itemExtendDateTypeD" disableSearch />
        </v-col>
        <v-col md="1">
          <BaseInput :label="$t('extend_date')" v-model="txtExtendDateNumD" number />
        </v-col>
        <v-col md="2">
          <BaseDatePicker :label="$t('extend_from')" v-model="txtExtendFromD" today />
        </v-col>
        <v-col md="2">
          <BaseDatePicker :label="$t('new_expired_date')" v-model="txtNewExpiredDateD" readonly />
        </v-col>
        <v-col offset-md="1" md="3">
          <div class="d-flex justify-center">
            <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing||txtStatusM==2||txtStatusM==3||txtStatusM==4" @onclick="onClickA('save')" />
            <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="isProcessing||txtStatusM==2||txtStatusM==3||txtStatusM==4" @onclick="onClickA('confirm')" />
            <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="isProcessing||txtStatusM==3||txtStatusM==4" @onclick="onClickA('cancel')" />
          </div>
        </v-col>
      </v-row>
      <v-row dense class="margin10">
        <DataGridView column-resizing-mode="widget" ref="grdD" :setting="true" :multiselect="true" :max_height="heightGrdD" :header="headerGrdD" sel_procedure="LG_SEL_9700040_3_NOCACHE" :filter_paras="filterParaGrdD" upd_procedure="LG_UPD_9700040_2" :update_paras="updParaGrdD" @row-updated="rowUpdatedGrdD" @onRowPrepared="onRowPrepared" @onCellPrepared="onCellPrepared" />
      </v-row>
    </v-col>
  </v-row>

  <dialogConfirm ref="dialogConfirm01" @onConfirm="onConfirm01" :dialogInfo="[$t('do_you_want_confirm')]" />
  <dialogConfirm ref="dialogConfirm02" @onConfirm="onConfirm02" :dialogInfo="[$t('do_you_want_cancel'), 'warning']" />
</v-container>
</template>

<script>
import dialogConfirm from '@/components/dialog/ConfirmDialog';

export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {
    dialogConfirm
  },

  data: () => ({
    cboDataType: [],
    txtNumSeq: 1,
    txtPK: null,
    txtExpireInspMPK: null,
    txtStatusNameM: '',
    txtStatusM: 0,
    lstInputType02: [],
    paramsM: [
      "_rowstatus",
      "PK",
      "TLG_EXPIRE_INSP_REQ_M_PK",
      "TLG_EXPIRE_INSP_REQ_D_PK",
      "RESULT_DT",
      "RESULT_NO",
      "RESULT_FINAL",
      "REQ_ORGANIZATION",
      "PASS_QTY",
      "FAIL_QTY",
      "EXPIRED_DT_NEW",
      "STATUS",
    ],
    dataM: {
      _rowstatus: '',
      PK: null,
      TLG_EXPIRE_INSP_REQ_M_PK: null,
      TLG_EXPIRE_INSP_REQ_D_PK: null,
      RESULT_DT: '',
      RESULT_NO: '',
      RESULT_FINAL: '',
      REQ_ORGANIZATION: '',
      PASS_QTY: 0,
      FAIL_QTY: 0,
      EXPIRED_DT_NEW: '',
      STATUS: 1,
    },
    txtExpireInspReqDPK: '',
    txtInspResultDateD: "",
    txtInspResultNoD: "",
    txtInspFinalResultD: "",
    txtInspReqDateD: "",
    txtInspReqNoD: "",
    txtRequestOrganizationD: "",
    txtRequesterNameD: "",
    txtItemCodeD: "",
    txtItemNameD: "",
    txtLotNoD: "",
    txtInpsUOMD: "",
    txtInpsQtyD: "",
    txtPassQtyD: "",
    txtFailQtyD: "",
    txtOriginalExpiredDateD: "",
    itemExtendDateTypeD: "",
    lstExtendDateTypeD: [{
        CODE: 1,
        NAME: "DAY",
      },
      {
        CODE: 2,
        NAME: "WEEK",
      },
      {
        CODE: 3,
        NAME: "MONTH",
      },
    ],
    txtExtendDateNumD: 0,
    txtExtendFromD: "",
    txtNewExpiredDateD: "",
    //
    lstStatus: [{
        CODE: 0,
        NAME: 'NEW',
      },
      {
        CODE: 1,
        NAME: 'SAVED',
      },
      {
        CODE: 2,
        NAME: 'CONFIRM',
      },
      {
        CODE: 3,
        NAME: 'RESULT',
      },
      {
        CODE: 4,
        NAME: 'CANCEL',
      },
    ],
    txtReqDateFrS: "",
    txtReqDateToS: "",
    txtReqNoS: "",
    itemItemGroupS: "",
    lstItemGroupS: [],
    txtItemNameS: "",
    txtLotNoS: "",
    itemConfirmS: "",
    lstConfirmS: [{
        CODE: "Y",
        NAME: "YES"
      },
      {
        CODE: "N",
        NAME: "NO"
      },
    ],
    headerGrdD: [],
    headerGrdS: []
  }),

  async created() {
    await this.getDataList()
    this.initHeader()
    this.txtRequesterNameD = this.user.USER_NAME
    this.loadCompanyNameOfUser()
  },

  watch: {
    txtStatusM(val) {
      switch (val) {
        case 1:
          this.txtStatusNameM = 'SAVE'
          break;
        case 2:
          this.txtStatusNameM = 'CONFIRM'
          break;
        case 3:
          this.txtStatusNameM = 'RESULT'
          break;
        case 4:
          this.txtStatusNameM = 'CANCEL'
          break;
      }
    },
    txtExtendDateNumD(val) {
      this.updNewExpiredDate()
    },
    itemExtendDateTypeD(val) {
      this.updNewExpiredDate()
    },
    txtExtendFromD(val) {
      this.updNewExpiredDate()
    }
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    heightGrdS() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.4
      } else {
        return this.windowHeight * 0.72
      }
    },
    heightGrdD() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.4
      } else {
        return this.windowHeight * 0.705
      }
    },
    filterParaGrdS() {
      return [this.txtReqDateFrS, this.txtReqDateToS, this.itemItemGroupS, this.txtReqNoS, this.txtItemNameS, this.txtLotNoS, this.itemConfirmS]
    },
    filterParaGrdD() {
      return [this.txtItemPKD, this.txtExpireInspMPK]
    },
    updParaGrdD() {
      return ["PK", "TLG_EXPIRE_INSP_M_PK", "INS_MASTER_PK", "INSPECT_RESULT", "PASS_YN", "SPECIAL_PASS", "INSPECT_TIME", "REMARK"]
    }
  },

  methods: {
    onCellPrepared(ee1) {
      if(ee1.rowType == "data" && ee1.column.dataField=="INSPECT_RESULT" && ee1.data.PASS_YN == "N"){
        ee1.cellElement.style.color = "#ff7700"
      }
    },
    onRowPrepared(e) {
      // if (e.rowType == "data") {
      //   if (e.data.PASS_YN == "N") {
      //     if(e.column.dataField=="INSPECT_RESULT") e.cellElement.style.color = "#ff7700";
      //   }
      // }
    },
    saveDataGrdDetail() {
      let dataSource = this.$refs.grdD.getDataSource();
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
        this.$refs.grdD.saveData();
        setTimeout(() => {
          this.loadDataGrdD()
        }, 2000);
      }
    },
    rowUpdatedGrdD(row, colName) {
      const item = row.data
      if (colName == "INSPECT_RESULT") {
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
      }
      if (colName == "INSPECT_TIME") {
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
      }
    },
    onRun02() {
      const tmpDate01 = this.txtExtendFromD
      const year = tmpDate01.slice(0, 4).toString()
      const month = tmpDate01.slice(4, 6).toString()
      const date = tmpDate01.slice(6, 8).toString()
      let tmpDate02 = new Date(year + "-" + month + "-" + date)
      const tmpDate03 = tmpDate02.setMonth(tmpDate02.getMonth() + parseInt(this.txtExtendDateNumD))
      let newExpire = new Date(tmpDate03)
      const numYear = newExpire.getFullYear().toString()
      const numMonth = (newExpire.getMonth() + 1).toString().length == 1 ? "0" + (newExpire.getMonth() + 1).toString() : (newExpire.getMonth() + 1).toString()
      const numDate = newExpire.getDate().toString().length == 1 ? "0" + newExpire.getDate().toString() : newExpire.getDate().toString()
      this.txtNewExpiredDateD = numYear + numMonth + numDate
    },
    onRun01(type) {
      const tmpDate01 = this.txtExtendFromD
      const year = tmpDate01.slice(0, 4).toString()
      const month = tmpDate01.slice(4, 6).toString()
      const date = tmpDate01.slice(6, 8).toString()
      let tmpDate02 = new Date(year + "-" + month + "-" + date)
      let tmpDate03 = tmpDate02.setDate(tmpDate02.getDate() + parseInt(this.txtExtendDateNumD))
      if (type == 2) tmpDate03 = tmpDate02.setDate(tmpDate02.getDate() + (parseInt(this.txtExtendDateNumD) * 7))
      let newExpire = new Date(tmpDate03)
      const numYear = newExpire.getFullYear().toString()
      const numMonth = (newExpire.getMonth() + 1).toString().length == 1 ? "0" + (newExpire.getMonth() + 1).toString() : (newExpire.getMonth() + 1).toString()
      const numDate = newExpire.getDate().toString().length == 1 ? "0" + newExpire.getDate().toString() : newExpire.getDate().toString()
      this.txtNewExpiredDateD = numYear + numMonth + numDate
    },
    updNewExpiredDate() {
      switch (this.itemExtendDateTypeD) {
        case 1:
          this.onRun01(1)
          break;
        case 2:
          this.onRun01(2)
          break;
        case 3:
          this.onRun02()
          break;
      }
    },
    // this.user.TCO_COMPANY_PK
    async loadCompanyNameOfUser() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9700080_4_NOCACHE",
        para: [this.user.TCO_COMPANY_PK]
      };
      const result = await this._dsoCall(dso, "select", false);
      this.txtRequestOrganizationD = result[0].PARTNER_NAME
    },
    async loadDataGrdD() {
      const dsoGrdD = {
        type: "list",
        selpro: "LG_SEL_9700040_3_NOCACHE",
        para: [this.txtItemPKD, this.txtExpireInspMPK]
      };
      let resGrdD = await this._dsoCall(dsoGrdD, "select", false);
      if (resGrdD != null && resGrdD != undefined && resGrdD.length > 0) {
        resGrdD.forEach(ee1 => {
          ee1.MIN_VALUE = ee1.MIN_VALUE == null ? "" : Math.round(ee1.MIN_VALUE * 100000) / 100000
          ee1.MAX_VALUE = ee1.MAX_VALUE == null ? "" : Math.round(ee1.MAX_VALUE * 100000) / 100000
        });
        this.$refs.grdD.setDataSource(resGrdD);
      }

    },
    onConfirm01() {
      this.onConfirmM()
    },
    onConfirm02() {
      this.onCancelM()
    },
    onClickCell(obj) {
      // let arr = this.$refs.grdS.getDataSource()
      const year = new Date().getFullYear().toString()
      const yearYY = new Date().getFullYear().toString().slice(2, 4)
      const monthMM = (new Date().getMonth() + 1).toString().length == 1 ? "0" + (new Date().getMonth() + 1).toString() : (new Date().getMonth() + 1).toString()
      const dateDD = new Date().getDate().toString().length == 1 ? "0" + new Date().getDate().toString() : new Date().getDate().toString()
      const numberSeq = this.txtNumSeq.toString().length == 1 ? "00" + this.txtNumSeq.toString() : this.txtNumSeq.toString().length == 2 ? "0" + this.txtNumSeq.toString() : this.txtNumSeq.toString()
      const resultNo01 = "EX" + yearYY + monthMM + dateDD + numberSeq.toString()
      // let check = false
      // arr.forEach(ee1 => {
      //   if (ee1.RESULT_NO != null && ee1.RESULT_NO == resultNo01) {
      //     check = true
      //     this.numberSeq = this.numberSeq + 1
      //   }
      // });
      // if (check) this.onClickCell(obj)
      if (this.txtExpireInspReqDPK != obj.data.TLG_EXPIRE_INSP_REQ_D_PK) {
        this.txtExpireInspReqDPK = obj.data.TLG_EXPIRE_INSP_REQ_D_PK
        this.txtInspResultDateD = obj.data.RESULT_DT == null ? year + monthMM + dateDD : obj.data.RESULT_DT
        this.txtInspResultNoD = obj.data.RESULT_NO == null ? resultNo01 : obj.data.RESULT_NO
        this.txtInspFinalResultD = obj.data.RESULT_FINAL
        this.txtInspReqDateD = obj.data.REQ_DT
        this.txtInspReqNoD = obj.data.REQ_NO
        obj.data.REQ_ORGANIZATION == null ? this.loadCompanyNameOfUser() : obj.data.REQ_ORGANIZATION
        this.txtRequesterNameD = obj.data.FULL_NAME
        this.txtItemCodeD = obj.data.ITEM_CODE
        this.txtItemNameD = obj.data.ITEM_NAME
        this.txtLotNoD = obj.data.LOT_NO
        this.txtInpsUOMD = obj.data.UOM
        this.txtInpsQtyD = obj.data.INSP_QTY
        this.txtPassQtyD = obj.data.PASS_QTY
        this.txtFailQtyD = obj.data.FAIL_QTY
        this.txtOriginalExpiredDateD = obj.data.EXPIRED_DATE
        this.txtNewExpiredDateD = obj.data.EXPIRED_DT_NEW
        this.txtItemPKD = obj.data.TLG_IT_ITEM_PK
        this.txtPK = obj.data.PK
        this.txtExpireInspMPK = obj.data.PK
        this.txtStatusM = obj.data.STATUS
        this.itemExtendDateTypeD = 1
        this.txtExtendDateNumD = 0
        this.loadDataGrdD()
      }
    },
    async onDSOM() {
      if (this.txtPK == null) {
        this.dataM._rowstatus = 'i'
        this.dataM.PK = null
      } else {
        this.dataM._rowstatus = 'u'
        this.dataM.PK = this.txtPK
      }
      this.dataM.TLG_EXPIRE_INSP_REQ_D_PK = this.txtExpireInspReqDPK
      this.dataM.RESULT_DT = this.txtInspResultDateD
      this.dataM.RESULT_NO = this.txtInspResultNoD
      this.dataM.RESULT_FINAL = this.txtInspFinalResultD
      this.dataM.REQ_ORGANIZATION = this.txtRequestOrganizationD
      this.dataM.PASS_QTY = this.txtPassQtyD
      this.dataM.FAIL_QTY = this.txtFailQtyD
      this.dataM.EXPIRED_DT_NEW = this.txtNewExpiredDateD
      const dsoSave = {
        type: 'control',
        selpro: 'LG_SEL_9700040_2_NOCACHE',
        updpro: 'LG_UPD_9700040_1',
        para: [this.txtReqDateFrS, this.txtReqDateToS, this.itemItemGroupS, this.txtReqNoS, this.txtItemNameS, this.txtLotNoS, this.itemConfirmS],
        elname: this.paramsM,
        data: this.dataM
      }
      const resSave = await this._dsoCall(dsoSave, 'update', true)
      if (resSave) {
        this.$refs.grdS.loadData()
        this.txtExpireInspMPK = resSave.PK
        this.txtPK = resSave.PK
        let arr = this.$refs.grdD.getDataSource()
        arr.forEach(ee1 => {
          if (ee1.TLG_EXPIRE_INSP_M_PK == null) {
            this.$refs.grdD.setValueColumn("TLG_EXPIRE_INSP_M_PK", resSave.PK)
          }
        });
          this.saveDataGrdDetail()
          this.txtNumSeq = this.txtNumSeq + 1
      } else {
        this.showNotification("warning", "can_not_saving", "", 3000)
      }
    },
    onSave() {
      this.dataM.STATUS = 1
      this.onDSOM()
    },
    onConfirmM() {
      this.dataM.STATUS = 2
      this.onDSOM()
    },
    onCancelM() {
      this.dataM.STATUS = 4
      this.onDSOM()
    },
    onClickA(action) {
      switch (action) {
        case "search":
          this.txtExpireInspReqDPK = ''
          this.$refs.grdS.loadData()
          break;
        case "save":
          this.onSave()
          break;
        case "confirm":
          this.$refs.dialogConfirm01.dialogIsShow = true
          break;
        case "cancel":
          this.$refs.dialogConfirm02.dialogIsShow = true
          break;
      }
    },
    async getDataList() {
      this.lstItemGroupS = await this._getItemGroup(this.user.TCO_COMPANY_PK);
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
      const _dsoDataType = {
        type: "list",
        selpro: "LG_SEL_9620040_DATATYPE",
        para: [""],
      };
      const _rtnDataType = await this._dsoCall(_dsoDataType, "select", false);
      if (_rtnDataType) {
        this.cboDataType = _rtnDataType;
      }
    },
    initHeader() {
      this.headerGrdD = [{
          dataField: "PK",
          caption: this.$t("PK"),
          allowEditing: false,
          visible: false,
        },
        {
          dataField: "TYPE_NM",
          caption: this.$t("type_name"),
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "CONTENT",
          caption: this.$t("content"),
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "METHOD",
          caption: this.$t("method"),
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "DATA_TYPE",
          caption: this.$t("data_type"),
          width: 120,
          allowEditing: true,
          hidden: false,
          lookup: {
            dataSource: this.lstInputType02,
            displayExpr: "METHOD_NM",
            valueExpr: "PK",
          },
        },
        {
          dataField: "MIN_VALUE",
          caption: this.$t("min"),
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "MAX_VALUE",
          caption: this.$t("max"),
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "UOM",
          caption: this.$t("uom"),
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "REFERENCE",
          caption: this.$t("reference"),
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "INSPECT_RESULT",
          caption: this.$t("inspect_result"),
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "PASS_YN",
          caption: this.$t("pass_yn"),
          allowEditing: true,
          hidden: false,
          dataType: "checkbox",
        },
        {
          dataField: "SPECIAL_PASS",
          caption: this.$t("special_pass"),
          allowEditing: true,
          hidden: false,
          dataType: "checkbox",
        },
        {
          dataField: "INSPECT_TIME",
          caption: this.$t("inps_time"),
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "REMARK",
          caption: this.$t("remark"),
          allowEditing: true,
          hidden: false,
        },

        {
          dataField: "TLG_IT_ITEM_PK",
          caption: this.$t("item_pk"),
          allowEditing: false,
          visible: false,
        },
        {
          dataField: "INS_MASTER_PK",
          caption: this.$t("INS_MASTER_PK"),
          allowEditing: false,
          visible: false,
        },
        {
          dataField: "TLG_EXPIRE_INSP_M_PK",
          caption: this.$t("TLG_EXPIRE_INSP_M_PK"),
          allowEditing: false,
          visible: false,
        },
      ]
      this.headerGrdS = [{
          dataField: "TLG_EXPIRE_INSP_REQ_D_PK",
          caption: this.$t("TLG_EXPIRE_INSP_REQ_D_PK"),
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "STATUS",
          caption: this.$t("status"),
          allowEditing: false,
          hidden: false,
          lookup: {
            dataSource: this.lstStatus,
            displayExpr: "NAME",
            valueExpr: "CODE",
          },
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "GRP_NM",
          caption: this.$t("item_group"),
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "LOT_NO",
          caption: this.$t("lot_no"),
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "REQ_NO",
          caption: this.$t("req_no"),
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "REQ_DT",
          caption: this.$t("req_date"),
          allowEditing: false,
          hidden: false,
          dataType: "date",
        },
        {
          dataField: "UOM",
          caption: this.$t("uom"),
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "INSP_QTY",
          caption: this.$t("insp_qty"),
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "RESULT_DT",
          caption: this.$t("result_dt"),
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "RESULT_NO",
          caption: this.$t("result_no"),
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "RESULT_FINAL",
          caption: this.$t("result_final"),
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "REQ_ORGANIZATION",
          caption: this.$t("req_organization"),
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "FULL_NAME",
          caption: this.$t("full_name"),
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "PASS_QTY",
          caption: this.$t("pass_qty"),
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "FAIL_QTY",
          caption: this.$t("fail_qty"),
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "EXPIRED_DT_NEW",
          caption: this.$t("expired_dt_new"),
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "EXPIRED_DATE",
          caption: this.$t("EXPIRED_DATE"),
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "TLG_IT_ITEM_PK",
          caption: this.$t("TLG_IT_ITEM_PK"),
          allowEditing: false,
          hidden: true,
        },
      ]
      //  {
      //     dataField: "SEQ",
      //     caption: this.$t("seq"),
      //     dataType: "date",
      //     width: 120,
      //     allowEditing: false,
      //     hidden: true,
      //     lookup: {
      //       dataSource: this.lstST,
      //       displayExpr: "NAME",
      //       valueExpr: "CODE",
      //     },
      //     formatFloat: 2,
      //     dataType: "number",
      //   },
    },
  },
};
</script>

<style>
.margin10 {
  margin: 10px 0px 0px 0px;
}
</style>
