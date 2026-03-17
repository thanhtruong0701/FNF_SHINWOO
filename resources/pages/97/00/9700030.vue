<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="2">
      <BaseSelect item-value="CODEKEY" item-text="CODEDESC" :label="$t('item_group')" :lstData="lstItemGroup" v-model="itemItemGroup" :text_all="$t('all')" disableSearch />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('item_name')" v-model="txtItemName" @keyPressEnter="onClick('search')" />
    </v-col>
    <v-col md="1">
      <BaseInput :label="$t('lot_no')" v-model="txtLotNo" @keyPressEnter="onClick('search')" />
    </v-col>
    <v-col md="1">
      <BaseInput :label="$t('requester')" v-model="txtRequester" @keyPressEnter="onClick('search')" readonly />
    </v-col>
    <v-col md="1">
      <BaseDatePicker :label="$t('expired_date_from')" v-model="txtFromDate" />
    </v-col>
    <v-col md="1">
      <BaseDatePicker :label="$t('expired_date_to')" v-model="txtToDate" />
    </v-col>
     <v-col md="4">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('search')" />
        <BaseButton icon_type="add" :btn_text="$t('new')" :disabled="isProcessing" @onclick="onClick('new')" />
        <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick('delete')" />
        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick('save')" />
        <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="isProcessing" @onclick="onClick('confirm')" />
        <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="isProcessing" @onclick="onClick('cancel')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView column-resizing-mode="widget" ref="grdD" :setting="true" :multiselect="true" :height="heightGrdD" :header="headerGrdD" sel_procedure="LG_SEL_9700030_1_NOCACHE" upd_procedure="LG_UPD_9700030_1" :filter_paras="filterParaGrdM" :update_paras="updParaGrdM" :selectionmode="'checkbox'" @cellDblClick="onDbClGrD" :autocheckbox='false' />
  </v-row>

  <dialogGetItemExpired ref="dialogGetItemExpired" @callBackData="receiveDialogGetItemExp" />

  <dialogEmployee ref="dialogEmployee" @callBackData="receiveDialogEmp" />

  <dialogConfirm ref="dialogConfirm01" @onConfirm="onConfirm01" :dialogInfo="[$t('do_you_want_confirm')]" />
  <dialogConfirm ref="dialogConfirm02" @onConfirm="onConfirm02" :dialogInfo="[$t('do_you_want_cancel'),'warning']" />
</v-container>
</template>

<script>
import dialogGetItemExpired from '@/pages/97/00/9700030_POP_1'
import dialogEmployee from '@/components/dialog/EmployeeDialog'
import dialogConfirm from '@/components/dialog/ConfirmDialog'

export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {
    dialogGetItemExpired,
    dialogEmployee,
    dialogConfirm
  },

  data: () => ({
    txtPK: '',
    itemItemGroup: '',
    lstItemGroup: [],
    txtItemName: '',
    txtLotNo: '',
    txtRequester: '',
    txtFromDate: '',
    txtToDate: '',
    headerGrdD: [],
    itemStatus: 1,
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
    ]
  }),

  created() {
    this.getDataList()
    this.initHeader()
    this.txtRequester = this.user.USER_NAME
  },

  watch: {},

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    heightGrdD() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.4
      } else {
        return this.windowHeight * 0.8
      }
    },
    filterParaGrdM() {
      return [this.itemItemGroup, this.txtItemName, this.txtLotNo, this.user.THR_ABEMP_PK, this.txtFromDate, this.txtToDate]
    },
    updParaGrdM() {
      return ["PK", "TLG_IT_ITEM_PK", "STATUS", "LOT_NO", "INSP_QTY", "EXPIRED_DATE", "INCOMING_DATE", "REQ_DT", "REQ_NO", "REQUESTER_PK", "REMARK"]
    }
  },

  methods: {
    onConfirm01() {
      this.onConfirmGrdD()
    },
    onConfirm02() {
      this.onCancelGrdD()
    },
    receiveDialogEmp(data) {
      this.$refs.grdD.setCellValue("REQUESTER", data.FULL_NAME, this.txtPK, "PK")
      this.$refs.grdD.setCellValue("REQUESTER_PK", data.PK, this.txtPK, "PK")
    },
    onDbClGrD(obj) {
      if (obj.column.datafield == "REQUESTER") {
        this.txtPK = obj.data.PK
        this.$refs.dialogEmployee.dialogIsShow = true;
      }
    },
    receiveDialogGetItemExp(data) {
      if (data.length > 0) {
        let index = 1
        const year = new Date().getFullYear().toString()
        const yearYY = new Date().getFullYear().toString().slice(2, 4)
        const monthMM = (new Date().getMonth() + 1).toString().length == 1 ? "0" + (new Date().getMonth() + 1).toString() : (new Date().getMonth() + 1).toString()
        const dateDD = new Date().getDate().toString().length == 1 ? "0" + new Date().getDate().toString() : new Date().getDate().toString()
        data.forEach(ee1 => {
          const randPK = (parseInt(Math.random() * 10000000000)).toString() + "9700030"
          const obj = {
            PK: randPK,
            STATUS: 0,
            TLG_IT_ITEM_PK: ee1.TLG_IT_ITEM_PK,
            ITEM_CODE: ee1.ITEM_CODE,
            ITEM_NAME: ee1.ITEM_NAME,
            WH_NAME: ee1.WH_NAME,
            LOT_NO: ee1.LOT_NO,
            INSP_QTY: ee1.INSP_QTY,
            UOM: ee1.UOM,
            EXPIRED_DATE: ee1.EXPIRE_DATE,
            INCOMING_DATE: ee1.INCOMING_DATE,
            REQ_DT: year + monthMM + dateDD,
            REQ_NO: yearYY + monthMM + dateDD + index.toString(),
            REQUESTER: this.user.USER_NAME,
            REQUESTER_PK: this.user.THR_ABEMP_PK,
            REMARK: '',
          }
          this.$refs.grdD.addRowStruct(obj)
          index++
        });
      }
    },
    onDeleteGrdD() {
      let _data = this.$refs.grdD.getSelectedRows()
      let check = true
      if (_data.length > 0) {
        _data.forEach(item => {
          if (item.STATUS != 1) {
            check = false
          } else {
            this.$refs.grdD.setCellValue("_rowstatus", "d", item.PK, "PK")
          }
        });
      } else {
        this.showNotification("warning", this.$t("please_choose_item_to_delete"), "", 3000)
      }
      if (check) {
        if (_data.length > 0) {
          _data.forEach(ee1 => {
            this.$refs.grdD.setCellValue("_rowstatus", "d", ee1.PK, "PK")
          });
          this.$refs.grdD.ClearSel()
        } else {
          this.showNotification("warning", this.$t("please_choose_item_to_delete"), "", 3000)
        }
      } else {
        this.showNotification("warning", this.$t("confirm_result_cancel_can_not_delete"), "", 3000)
        this.$refs.grdD.ClearSel()
      }
    },
    onCancelGrdD() {
      let _data = this.$refs.grdD.getSelectedRows()
      if (_data.length > 0) {
        let check = true
        _data.forEach(ee1 => {
          if (ee1.STATUS == 3) {
            check = false
          }
        });
        if (check) {
          _data.forEach(ee1 => {
            if (ee1.STATUS != 3) {
              this.$refs.grdD.setCellValue("STATUS", 4, ee1.PK, "PK")
            }
          });
          setTimeout(() => {
            this.$refs.grdD.ClearSel()
            this.$refs.grdD.saveData()
          }, 10);
        } else {
          this.showNotification("warning", this.$t("result_can_not_cancel"), "", 3000)
          this.$refs.grdD.ClearSel()
        }
      } else {
        this.showNotification("warning", this.$t("please_choose_item_to_cancel"), "", 3000)
      }
    },
    onConfirmGrdD() {
      let _data = this.$refs.grdD.getSelectedRows()
      if (_data.length > 0) {
        let check = true
        _data.forEach(ee1 => {
          if (ee1.STATUS == 3 || ee1.STATUS == 4) {
            check = false
          }
        });
        if (check) {
          _data.forEach(ee1 => {
            if (ee1.STATUS == 1) {
              this.$refs.grdD.setCellValue("STATUS", 2, ee1.PK, "PK")
            }
          });
          setTimeout(() => {
            this.$refs.grdD.ClearSel()
            this.$refs.grdD.saveData()
          }, 10);
        } else {
          this.showNotification("warning", this.$t("result_cancel_can_not_confirm"), "", 3000)
          this.$refs.grdD.ClearSel()
        }
      } else {
        this.showNotification("warning", this.$t("please_choose_item_to_confirm"), "", 3000)
      }
    },
    onSave() {
      let arr01 = this.$refs.grdD.getDataSource()
      let check = true
      arr01.forEach(item => {
        if (item._rowstatus == 'u' && item.STATUS != 1) {
          item._rowstatus = ''
          check = false
        }
      });
      if (check) {
        this.$refs.grdD.saveData()
      } else {
        this.showNotification("warning", this.$t("confirm_result_cancel_can_not_modify"), "", 3000)
        this.$refs.grdD.setDataSource(arr01)
        this.$refs.grdD.ClearSel()
      }
    },
    onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdD.ClearSel()
          this.$refs.grdD.loadData();
          break;
        case "new":
          this.$refs.grdD.ClearSel()
          this.$refs.dialogGetItemExpired.dialogIsShow = true;
          break;
        case "delete":
          this.onDeleteGrdD()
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
      this.lstItemGroup = await this._getItemGroup(this.user.TCO_COMPANY_PK);
    },
    initHeader() {
      this.headerGrdD = [{
          dataField: "PK",
          caption: this.$t("pk"),
          width: 1,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "STATUS",
          caption: this.$t("status"),
          width: 120,
          allowEditing: false,
          hidden: false,
          lookup: {
            dataSource: this.lstStatus,
            displayExpr: "NAME",
            valueExpr: "CODE",
          },
        },
        {
          dataField: "TLG_IT_ITEM_PK",
          caption: this.$t("item_pk"),
          width: 1,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "WH_NAME",
          caption: this.$t("wh_name"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "LOT_NO",
          caption: this.$t("lot_no"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "INSP_QTY",
          caption: this.$t("insp_qty"),
          width: 120,
          allowEditing: true,
          hidden: false,

        },
        {
          dataField: "UOM",
          caption: this.$t("uom"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "EXPIRED_DATE",
          caption: this.$t("expired_date"),
          width: 120,
          allowEditing: false,
          hidden: false,
          dataType: "date",
        },
        {
          dataField: "INCOMING_DATE",
          caption: this.$t("incoming_date"),
          width: 120,
          allowEditing: false,
          hidden: false,
          dataType: "date",
        },
        {
          dataField: "REQ_DT",
          caption: this.$t("req_date"),
          width: 120,
          allowEditing: true,
          hidden: false,
          dataType: "date",
        },
        {
          dataField: "REQ_NO",
          caption: this.$t("req_no"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "REQUESTER",
          caption: this.$t("requester"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "REQUESTER_PK",
          caption: this.$t("requester_pk"),
          width: 1,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "REMARK",
          caption: this.$t("remark"),
          width: 120,
          allowEditing: true,
          hidden: false,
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
</style>
