<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-card class="margin10">
    <v-row dense>
      <v-col md="2" offset-md="1">
        <BaseDatePicker :label="$t('req_dt_fr')" v-model="txtReqDateFrom" start />
      </v-col>
      ~
      <v-col md="2">
        <BaseDatePicker :label="$t('req_dt_to')" v-model="txtReqDateTo" today />
      </v-col>
      <v-col md="2">
        <BaseInput :label="$t('lot_no')" v-model="txtLotNo03" @keyPressEnter="onClick('search')" />
      </v-col>
      <v-col md="1">
        <div class="d-flex justify-center">
          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('search')" />
        </div>
      </v-col>
    </v-row>
  </v-card>
  <v-card class="margin10">
    <v-row dense>
      <v-col md="2" offset-md="1">
        <BaseDatePicker :label="$t('req_dt')" v-model="txtReqDt" today />
      </v-col>
      <v-col md="2">
        <BaseInput :label="$t('insp_type')" v-model="txtInspType" @keyPressEnter="onClick('save')" readonly />
      </v-col>
      <v-col md="2">
        <BaseInput :label="$t('customer')" v-model="txtCustomerName" @dblClick="$refs.dialogCustomer.dialogIsShow = true" readonly>
          <template v-slot:append>
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-icon v-on="on" :color="currentTheme" @click="$refs.dialogCustomer.dialogIsShow = true">mdi-window-restore</v-icon>
              </template>
            </v-tooltip>
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-icon v-on="on" :color="currentTheme" @click="(txtCustomerName = ''), (txtCustomerPK = '')">mdi-eraser</v-icon>
              </template>
            </v-tooltip>
          </template>
        </BaseInput>
      </v-col>
      <v-col md="4">
        <div class="d-flex justify-center">
          <BaseButton icon_type="add" :btn_text="$t('new')" :disabled="isProcessing" @onclick="onClick('new')" />
          <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing||objMaster.STATUS==2" @onclick="onClick('save')" />
          <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="isProcessing||objMaster.STATUS==2" @onclick="onClick('confirm')" />
          <BaseButton icon_type="update" :btn_text="$t('update')" :disabled="isProcessing||objMaster.STATUS==2" @onclick="onClick('update')" />
          <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick('delete')" />
        </div>
      </v-col>
    </v-row>
    <v-row dense>
      <v-col md="2" offset-md="1">
        <BaseInput :label="$t('item_code')" v-model="txtItemCode" @dblClick="$refs.dialogItem.dialogIsShow = true" readonly>
          <template v-slot:append>
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-icon v-on="on" :color="currentTheme" @click="$refs.dialogItem.dialogIsShow = true">mdi-window-restore</v-icon>
              </template>
            </v-tooltip>
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-icon v-on="on" :color="currentTheme" @click="
                      (txtItemName = ''), (txtItemPK = ''), (txtItemCode = '')
                    ">mdi-eraser</v-icon>
              </template>
            </v-tooltip>
          </template>
        </BaseInput>
      </v-col>
      <v-col md="2">
        <BaseInput :label="$t('item_name')" v-model="txtItemName" @dblClick="$refs.dialogItem.dialogIsShow = true" readonly>
          <template v-slot:append>
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-icon v-on="on" :color="currentTheme" @click="$refs.dialogItem.dialogIsShow = true">mdi-window-restore</v-icon>
              </template>
            </v-tooltip>
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-icon v-on="on" :color="currentTheme" @click="
                      (txtItemName = ''), (txtItemPK = ''), (txtItemCode = '')
                    ">mdi-eraser</v-icon>
              </template>
            </v-tooltip>
          </template>
        </BaseInput>
      </v-col>
      <v-col md="1">
        <BaseInput :label="$t('quantity')" v-model="txtQuantity" @keyPressEnter="onClick('save')" number />
      </v-col>
      <v-col md="1">
        <BaseInput :label="$t('uom')" v-model="txtUOM" @keyPressEnter="onClick('save')" readonly />
      </v-col>
    </v-row>
    <v-row dense>
      <v-col md="2" offset-md="1">
        <BaseSelect item-value="CODE" item-text="NAME" :label="$t('shipment_type')" :lstData="lstShipmType" v-model="itemShipmType" disableSearch />
      </v-col>
      <v-col md="1">
        <BaseInput :label="$t('lot_no')" v-model="txtLotNo01" @keyPressEnter="onClick('save')" readonly />
      </v-col>
      <v-col md="1">
        <BaseInput :label="$t('seq_lot_no')" v-model="txtLotNo02" @keyPressEnter="onClick('save')" number />
      </v-col>
      <v-col md="2">
        <BaseInput :label="$t('requester')" v-model="txtRequesterName" @dblClick="$refs.dialogRequester.dialogIsShow = true" readonly>
          <template v-slot:append>
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-icon v-on="on" :color="currentTheme" @click="$refs.dialogRequester.dialogIsShow = true">mdi-window-restore</v-icon>
              </template>
            </v-tooltip>
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-icon v-on="on" :color="currentTheme" @click="(txtRequesterName = ''), (txtRequesterPK = '')">mdi-eraser</v-icon>
              </template>
            </v-tooltip>
          </template>
        </BaseInput>
      </v-col>
      <v-col md="2">
        <BaseInput :label="$t('req_department')" v-model="txtReqDept" @keyPressEnter="onClick('save')" />
      </v-col>
    </v-row>
  </v-card>
  <v-card class="margin10">
    <v-row dense>
      <BaseGridView column-resizing-mode="widget" ref="grdD" :setting="true" :multiselect="true" :height="heightGrdD" :header="headerGrdD" sel_procedure="LG_SEL_9700090_1_NOCACHE" :filter_paras="filterParaGrdD" upd_procedure="LG_UPD_9700090_1" :update_paras="updParaGrdD" :selectionmode="'checkbox'" :autocheckbox="false" @cellDblClick="onDblClickCell" @cellClick="onClickCell" />
    </v-row>
  </v-card>

  <dialogPartner ref="dialogCustomer" @callBackData="receiveDialogCustomer" />
  <dialogEmployee ref="dialogRequester" @callBackData="receiveDialogRequester" />
  <dialogItem ref="dialogItem" @callBackData="receiveDialogItem" />
  <dialogConfirm ref="dialogConfirm01" @onConfirm="onConfirm01" :dialogInfo="[$t('do_you_want_confirm')]" />
  <dialogConfirm ref="dialogConfirm02" @onConfirm="onConfirm02" :dialogInfo="[$t('do_you_want_delete'),'warning']" />
</v-container>
</template>

<script>
import dialogPartner from "@/components/dialog/PartnerDialog";
import dialogEmployee from "@/components/dialog/EmployeeDialog";
import dialogItem from "@/pages/97/00/9700090_POP_1";
import dialogConfirm from '@/components/dialog/ConfirmDialog';

export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {
    dialogEmployee,
    dialogItem,
    dialogConfirm,
    dialogPartner
  },

  data: () => ({
    params: [
      "_rowstatus",
      "PK",
      "REQ_DT",
      "TLG_IT_ITEM_PK",
      "LOT_NO",
      "LOT_NO_INCOM_D",
      "REQ_QTY",
      "SHIP_TYPE",
      "CUSTOMER_PK",
      "REQUESTER_PK",
      "REQ_DEPT",
      "STATUS",
    ],
    objMaster: {
      _rowstatus: "",
      PK: 0,
      REQ_DT: "",
      TLG_IT_ITEM_PK: 0,
      LOT_NO: "",
      LOT_NO_INCOM_D: "",
      REQ_QTY: 0,
      SHIP_TYPE: 1,
      CUSTOMER_PK: 0,
      REQUESTER_PK: 0,
      REQ_DEPT: "",
      STATUS: 1,
    },
    txtDeliveryPK: 0,
    txtReqDateFrom: "",
    txtReqDateTo: "",
    txtReqDt: "",
    txtInspType: "Shipment inspection",
    txtCustomerName: "",
    txtCustomerPK: "",
    txtItemName: "",
    txtItemCode: "",
    txtItemPK: "",
    txtQuantity: "",
    itemShipmType: "",
    lstShipmType: [{
        CODE: 1,
        NAME: "Tank Rorry",
      },
      {
        CODE: 2,
        NAME: "Drum",
      },
    ],
    txtUOM: "",
    txtLotNo01: "",
    txtLotNo02: "",
    txtLotNo03: "",
    txtLotNoIncomD: "",
    txtRequesterName: "",
    txtRequesterPK: "",
    headerGrdD: [],
    txtStatus: "",
    txtReqDept: "",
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
  }),

  created() {
    this.getDataList();
    this.initHeader();
  },

  watch: {
    itemShipmType(val) {
      this.createdLotNo1();
    },
  },

  mounted() {
    this.txtRequesterName = this.user.USER_NAME;
    this.txtRequesterPK = this.user.THR_ABEMP_PK;
    this.createdLotNo1();
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdD() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.4;
      } else {
        return this.windowHeight * 0.65;
      }
    },
    filterParaGrdD() {
      return [this.txtReqDateFrom, this.txtReqDateTo, this.txtLotNo03];
    },
    updParaGrdD() {
      return [
        "PK",
        "REQ_DT",
        "TLG_IT_ITEM_PK",
        "LOT_NO",
        "REQ_QTY",
        "SHIP_TYPE",
        "CUSTOMER_PK",
        "REQUESTER_PK",
        "REQ_DEPT",
        "STATUS",
      ];
    },
  },

  methods: {
    onNew(type) {
      const yearYY = new Date().getUTCFullYear().toString()
      const month =
        (new Date().getMonth() + 1).toString().length == 1 ?
        "0" + (new Date().getMonth() + 1).toString() :
        (new Date().getMonth() + 1).toString();
      const date =
        new Date().getDate().toString().length == 1 ?
        "0" + new Date().getDate().toString() :
        new Date().getDate().toString();
      this.txtReqDt = yearYY + month + date
      this.txtCustomerName = ""
      this.txtCustomerPK = ""
      this.txtItemName = ""
      this.txtItemCode = ""
      this.txtItemPK = ""
      this.txtQuantity = ""
      this.txtUOM = ""
      this.itemShipmType = 1
      this.txtLotNo02 = 1
      this.txtReqDept = ''
      type == 1 ? this.objMaster._rowstatus = "i" : this.objMaster._rowstatus = ""
      this.objMaster.PK = 0
      this.objMaster.STATUS = 1
    },
    createdLotNo1() {
      const yearYY = new Date().getUTCFullYear().toString()
      const month =
        (new Date().getMonth() + 1).toString().length == 1 ?
        "0" + (new Date().getMonth() + 1).toString() :
        (new Date().getMonth() + 1).toString();
      const date =
        new Date().getDate().toString().length == 1 ?
        "0" + new Date().getDate().toString() :
        new Date().getDate().toString();
      if (this.itemShipmType == 1) {
        this.txtLotNo01 = yearYY + month + "T" + date
      } else {
        this.txtLotNo01 = yearYY + month + "4" + date
      }
    },
    receiveDialogRequester(data) {
      this.txtRequesterName = data.FULL_NAME;
      this.txtRequesterPK = data.PK;
    },
    receiveDialogItem(data) {
      if (data.length > 0) {
        this.txtItemName = data[0].ITEM_NAME
        this.txtItemCode = data[0].ITEM_CODE
        this.txtItemPK = data[0].TLG_IT_ITEM_PK
        this.txtUOM = data[0].UOM
        this.txtLotNoIncomD = data[0].LOT_NO
      }
    },
    receiveDialogCustomer(data) {
      this.txtCustomerName = data.PARTNER_NAME
      this.txtCustomerPK = data.PK
    },
    onDblClickCell() {},
    onClickCell(obj) {
      this.objMaster._rowstatus = 'u'
      this.objMaster.PK = obj.data.PK
      this.objMaster.STATUS = obj.data.STATUS
      this.txtReqDt = obj.data.REQ_DT
      this.txtItemPK = obj.data.TLG_IT_ITEM_PK
      this.txtItemCode = obj.data.ITEM_CODE
      this.txtItemName = obj.data.ITEM_NAME
      this.txtQuantity = obj.data.REQ_QTY
      this.itemShipmType = obj.data.SHIP_TYPE
      this.txtCustomerPK = obj.data.CUSTOMER_PK
      this.txtCustomerName = obj.data.CUSTOMER_NM
      this.txtRequesterPK = obj.data.REQUESTER_PK
      this.txtRequesterName = obj.data.REQUESTER_NM
      this.txtReqDept = obj.data.REQ_DEPT
      this.txtUOM = obj.data.UOM
      this.txtLotNoIncomD = obj.data.LOT_NO_INCOM_D
    },
    onUpdate() {
      if (this.objMaster.PK != 0) {
        this.objMaster._rowstatus = "u"
        this.objMaster.STATUS = 1
        this.onSave()
      } else {
        this.showNotification("warning", this.$t("please_choose_item_to_update"), "", 3000)
      }
    },
    async onSave() {
      let check = true
      if (this.objMaster._rowstatus == "") {
        this.showNotification("warning", this.$t("click_new_first"), "", 3000)
        check = false
      } else
      if (this.txtCustomerPK == 0) {
        this.showNotification("warning", this.$t("please_choose_customer"), "", 3000)
        check = false
      } else
      if (this.txtRequesterPK == 0) {
        this.showNotification("warning", this.$t("please_choose_requester"), "", 3000)
        check = false
      } else
      if (this.txtItemPK == 0) {
        this.showNotification("warning", this.$t("please_choose_item"), "", 3000)
        check = false
      } else
      if (this.txtQuantity == "" || this.txtQuantity <= 0) {
        this.showNotification("warning", this.$t("please_input_quantity"), "", 3000)
        check = false
      }
      if (check) {
        this.objMaster.REQ_DT = this.txtReqDt
        this.objMaster.TLG_IT_ITEM_PK = this.txtItemPK
        this.objMaster.REQ_QTY = this.txtQuantity
        this.objMaster.SHIP_TYPE = this.itemShipmType
        this.objMaster.CUSTOMER_PK = this.txtCustomerPK
        this.objMaster.REQUESTER_PK = this.txtRequesterPK
        this.objMaster.REQ_DEPT = this.txtReqDept
        this.objMaster.LOT_NO = this.txtLotNo01 + this.txtLotNo02
        this.objMaster.LOT_NO_INCOM_D = this.txtLotNoIncomD
        const dso = {
          type: "control",
          selpro: "LG_SEL_9700090_2_NOCACHE",
          updpro: "LG_UPD_9700090_1",
          para: [this.objMaster.PK],
          elname: this.params, // type array, an item is string datafield.
          data: this.objMaster, // type array/obj, an item is obj
        }
        const result = await this._dsoCall(dso, "update", true)
        this.$refs.grdD.loadData()
        this.onNew(0)
      }
    },
    checkConfirm() {
      let _data = this.$refs.grdD.getSelectedRows()
      let check = true
      if (_data.length > 0) {
        _data.forEach(item => {
          if (item.STATUS != 1) {
            check = false
          } else {
            this.$refs.grdD.setCellValue("_rowstatus", "u", item.PK, "PK")
            this.$refs.grdD.setCellValue("STATUS", 2, item.PK, "PK")
          }
        });
        if (check) {
          // this.showNotification("success", this.$t("complete"), "", 3000)
          this.$refs.grdD.ClearSel()
          this.$refs.grdD.saveData()
          this.$refs.grdD.loadData()
        } else {
          this.showNotification("warning", this.$t("confirm_result_cancel_can_not_confirm"), "", 3000)
        }
      } else {
        if (this.objMaster.STATUS == 1 && this.objMaster.PK != 0) {
          this.objMaster._rowstatus = 'u'
          this.objMaster.STATUS = 2
          this.onSave()
          this.$refs.grdD.loadData()
          this.onNew(0)
        } else {
          this.showNotification("warning", this.$t("please_choose_item_to_confirm"), "", 3000)
        }
      }
    },
    checkDel() {
      let _data = this.$refs.grdD.getSelectedRows()
      let check = true
      if (_data.length > 0) {
        _data.forEach(item => {
          if (item.STATUS != 1) {
            check = false
          } else {
            this.$refs.grdD.setCellValue("_rowstatus", "d", item.PK, "PK")
            this.$refs.grdD.setCellValue("STATUS", 1, item.PK, "PK")
          }
        });
        if (check) {
          // this.showNotification("success", this.$t("complete"), "", 3000)
          this.$refs.grdD.ClearSel()
          this.$refs.grdD.saveData()
        } else {
          this.showNotification("warning", this.$t("confirm_can_not_delete"), "", 3000)
        }
      } else {
        if (this.objMaster.STATUS == 1 && this.objMaster.PK != 0) {
          this.objMaster._rowstatus = "d"
          this.onSave()
          this.$refs.grdD.loadData()
        } else {
          this.showNotification("warning", this.$t("please_choose_item_to_delete"), "", 3000)
        }
      }

    },
    onConfirm01() {
      this.checkConfirm()
    },
    onConfirm02() {
      this.checkDel()
    },
    onClick(action) {
      switch (action) {
        case "search":
          this.onNew(0)
          this.$refs.grdD.ClearSel()
          this.$refs.grdD.loadData()
          break
        case "new":
          this.onNew(1)
          break
        case "save":
          this.onSave()
          break
        case "confirm":
          this.$refs.dialogConfirm01.dialogIsShow = true
          break
        case "update":
          this.onUpdate()
          break
        case "delete":
          this.$refs.dialogConfirm02.dialogIsShow = true
          break
        case "cancel":
          this.objMaster._rowstatus = "u"
          this.onSave()
          break
      }
    },
    async getDataList() {},
    initHeader() {
      this.headerGrdD = [{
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
          dataField: "REQ_DT",
          caption: this.$t("req_dt"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        { // cột này k cần thiết, chả qua là hiện trên form để phân biệt các form khác thôi.
          dataField: "INSP_TYPE",
          caption: this.$t("insp_type"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_nm"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "TLG_IT_ITEM_PK",
          caption: this.$t("item_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "LOT_NO",
          caption: this.$t("lot_no"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "REQ_QTY",
          caption: this.$t("req_qty"),
          width: 120,
          allowEditing: false,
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
          dataField: "CUSTOMER_PK",
          caption: this.$t("customer_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "CUSTOMER_NM",
          caption: this.$t("customer"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "REQUESTER_PK",
          caption: this.$t("requester_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "REQUESTER_NM",
          caption: this.$t("requester"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "REQ_DEPT",
          caption: this.$t("req_department"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
      ];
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
.margin10{
  margin: 10px 0px 10px 0px;
  padding: 5px 0px 5px 0px;
}
</style>
