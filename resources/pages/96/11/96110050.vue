<template>
  <v-card>
    <v-card-text>
      <v-row>
        <v-col cols="12" md="12" lg="4" :column="$vuetify.breakpoint.mdAndDown">
          <v-row>
            <v-col cols="12">
              <BaseSelect :label="$t('group')" v-model="fGroupPK" :lstData="lstGroup" item-text="TEXT" item-value="PK" :text_all="$t('all')" />
            </v-col>
            <v-col cols="12">
              <BaseInput v-model="fasset" :label="$t('asset')" />
            </v-col>
            <v-col cols="12">
              <BaseSelect :label="$t('status')" v-model="fStatus" :lstData="lstStatus" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
            </v-col>
            <v-col cols="12">
              <BaseInput v-model="fReqNo" :label="$t('req_no')" />
            </v-col>
            <v-col cols="6">
              <BaseDatePicker v-model="fReqDateFrom" :label="$t('req_date_from')" />
            </v-col>
            <v-col cols="6">
              <BaseDatePicker v-model="fReqDateTo" :label="$t('req_date_to')" />
            </v-col>
          </v-row>
          <v-row>
            <v-spacer></v-spacer>
            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdMaster.loadData()" />
          </v-row>
          <v-row>
            <v-col cols="12">
              <DataGridView
                ref="grdMaster"
                :header="[
                   {
                    dataField: 'STATUS_NM',
                    caption: $t('STATUS_NM'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'REQ_NO',
                    caption: $t('req_no'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'ASSET_CODE',
                    caption: $t('asset_code'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'ASSET_NAME',
                    caption: $t('asset_name'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'UOM',
                    caption: $t('uom'),
                    allowEditing: false,
                  },
                  
                  {
                    dataField: 'PK',
                    caption: $t('pk'),
                    allowEditing: false,
                    visible: false,
                  },
                ]"
                sel_procedure="lg_sel_96110040_NOCACHE"
                :filter_paras="[
                  fGroupPK,
                  fasset,
                  fStatus,
                  fReqNo,
                  fReqDateFrom,
                  fReqDateTo,
                ]"
                :per_height="70"
                @is_process="isProcessing = $event"
                @cellDblClickData="masterCellDblClickData"
              />
            </v-col>
          </v-row>
        </v-col>
        <v-col cols="12" md="12" lg="8">
          <v-row>
            <v-spacer></v-spacer>
            {{ reqEntry.STATUS_NM }}
            <v-spacer></v-spacer>

            <BaseButton icon_type="confirm" :btn_text="$t('submit')" @onclick="onApprove" />
            <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="onCancel" />
          </v-row>
          <v-row>
            <Col26Layout>
              <BaseInput v-model="reqEntry.REQ_NO" :label="$t('req_no')" readonly />
            </Col26Layout>
            <Col26Layout>
              <BaseDatePicker v-model="reqEntry.REQ_DATE" :label="$t('req_date')" />
            </Col26Layout>
            <Col26Layout>
              <BaseTimePicker v-model="reqEntry.REQ_TIME" :label="$t('req_time')" />
            </Col26Layout>
            <Col26Layout>
              <BaseInput v-model="reqEntry.ASSET_NAME" :label="$t('asset_name')" readonly></BaseInput>
            </Col26Layout>
            <Col26Layout>
              <BaseSelect :label="$t('req_type')" v-model="reqEntry.REQ_TYPE" :lstData="lstReqType" item-text="CODE" item-value="TEXT" :text_all="$t('-')" />
            </Col26Layout>
            <Col26Layout>
              <BaseInput v-model="reqEntry.PROCESS_NM" :label="$t('process')" readonly></BaseInput>
            </Col26Layout>
            <Col26Layout>
              <BaseInput v-model="reqEntry.REQ_EMP_NM" :label="$t('req_employee')" readonly></BaseInput>
            </Col26Layout>
            <Col46Layout>
              <BaseInput v-model="reqEntry.DESCRIPTION" :label="$t('description')" />
            </Col46Layout>
          </v-row>
          <v-row>
            <v-col cols="6">
              <DataGridView
                ref="grdEntry1"
                :header="[
                  {
                    dataField: 'SEQ',
                    caption: $t('seq'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'MA_TASK_NAME',
                    caption: $t('task_name'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'MA_TASK_TYPE',
                    caption: $t('task_type'),
                    allowEditing: false,
                  },
                 
                  {
                    dataField: 'PK',
                    caption: $t('pk'),
                    allowEditing: false,
                    visible: false,
                  },
                ]"
                sel_procedure="lg_sel_96110040_2_NOCACHE"
                :filter_paras="[
                  reqEntry.PK,
                ]"
                upd_procedure="LG_UPD_96110040_2"
                :update_paras="[
                  'PK',
                ]"
                :per_height="30"
                @is_process="isProcessing = $event"
              />
            </v-col>
            <v-col cols="6">
              <DataGridView
                ref="grdEntry2"
                :header="[
                  {
                    dataField: 'SEQ',
                    caption: $t('seq'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'ITEM_CODE',
                    caption: $t('item_code'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'ITEM_NAME',
                    caption: $t('item_name'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'QTY',
                    caption: $t('qty'),
                    allowEditing: false,
                    dataType: 'number'
                  },
                   {
                    dataField: 'REMARK',
                    caption: $t('remark'),
                    allowEditing: false,
                  },
                 
                  {
                    dataField: 'PK',
                    caption: $t('pk'),
                    allowEditing: false,
                    visible: false,
                  },
                ]"
                sel_procedure="lg_sel_96110040_3_NOCACHE"
                :filter_paras="[
                  reqEntry.PK,
                ]"
                upd_procedure="LG_UPD_96110040_3"
                :update_paras="[
                  'PK',
                ]"
                :per_height="30"
                @is_process="isProcessing = $event"
              />
            </v-col>
          </v-row>
          <v-row>
            <Col26Layout>
              <BaseDatePicker v-model="reqEntry.MA_DATE" :label="$t('ma_date')" />
            </Col26Layout>
            <Col26Layout>
              <BaseTimePicker v-model="reqEntry.MA_TIME" :label="$t('end_time')" />
            </Col26Layout>
            <Col26Layout>
              <BaseInput v-model="reqEntry.EMP_NM" :label="$t('charger')" readonly></BaseInput>
            </Col26Layout>
            <Col26Layout>
              <BaseInput v-model="reqEntry.MA_AMOUNT" :label="$t('amount')" readonly></BaseInput>
            </Col26Layout>
            <Col46Layout>
              <BaseInput v-model="reqEntry.MA_DESCRIPTION" :label="$t('description')" />
            </Col46Layout>
          </v-row>

          <DataGridView
            ref="grdEntry3"
            :header="[
          {
          dataField: 'SEQ',
          caption: $t('seq'),
          allowEditing: false,
          },
          {
          dataField: 'ITEM_CODE',
          caption: $t('item_code'),
          allowEditing: false,
          },
          {
          dataField: 'ITEM_NAME',
          caption: $t('item_name'),
          allowEditing: false,
          },
          {
          dataField: 'QTY',
          caption: $t('qty'),
          allowEditing: false,
          dataType: 'number'
          },
          {
          dataField: 'REMARK',
          caption: $t('remark'),
          allowEditing: false,
          },
          {
          dataField: 'PK',
          caption: $t('pk'),
          allowEditing: false,
          visible: false,
          },
          {
          dataField: 'TLG_IT_ITEM_PK',
          caption: $t('TLG_IT_ITEM_PK'),
          allowEditing: false,
          visible: false,
          },
          {
          dataField: 'TLG_MA_REQ_M_PK',
          caption: $t('TLG_MA_REQ_M_PK'),
          allowEditing: false,
          visible: false,
          },
          ]"
            sel_procedure="lg_sel_96110040_4_NOCACHE"
            :filter_paras="[
          reqEntry.PK,
          ]"
            upd_procedure="LG_UPD_96110040_4"
            :update_paras="[
          'PK',
          'TLG_IT_ITEM_PK',
          'TLG_MA_REQ_M_PK',
          'SEQ',
          'QTY',
          'REMARK'
          ]"
            :per_height="30"
            @is_process="isProcessing = $event"
          />
        </v-col>
      </v-row>
    </v-card-text>
    <DynamicDialog
      ref="refDynamicDialog"
      :companyPK="user.TCO_COMPANY_PK"
      :header="dynamicHeader"
      :codeLabel="codeLabel"
      :nameLabel="nameLabel"
      :listLabel="listLabel"
      :listData="listData"
      :dialogTitle="dialogTitle"
      :procedure="procedure"
      :moreParas="moreParas"
      :dialogKey="dialogKey"
      :autoSearch="autoSearch"
      @returnData="callBackDynamicDialog"
      :multiSelectMode="multiSelectMode"
    ></DynamicDialog>

    <user-dialog ref="userDialog" @returnUserInfo="handleReturnData"></user-dialog>
  </v-card>
</template>

<script>
import Col16Layout from "@/components/control/Col16Layout";
import Col26Layout from "@/components/control/Col26Layout";
import Col36Layout from "@/components/control/Col36Layout";
import Col46Layout from "@/components/control/Col46Layout";
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import Modal from "@/components/control/Modal";

export default {
  layout: "default",
  middleware: "user",
  components: {
    //DefaultLayout,
    Col16Layout,
    Col26Layout,
    Col36Layout,
    Col46Layout,
    AlertDialog,
    ConfirmDialog,
    Modal,
    DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
    UserDialog: () => import("@/components/dialog/UserDialog"),
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  data: () => ({
    fGroupPK: null,
    fasset: null,
    fStatus: null,
    fReqNo: null,
    fReqDateFrom: null,
    fReqDateTo: null,

    lstGroup: [],
    lstStatus: [],
    lstReqType: [],

    reqEntry: {
      _rowstatus: "",
      PK: "",
      STATUS_NM: "-",
      REQ_NO: "",
      REQ_DATE: "",
      REQ_TIME: "",
      ASSET_NAME: "",
      ASSET_PK: "",
      REQ_TYPE: "",
      PROCESS_NM: "",
      PROCESS_PK: "",
      PROCESS_TYPE: "",
      REQ_EMP_NM: "",
      REQ_EMP_PK: "",
      DESCRIPTION: "",
      EMP_NM: "",
      EMP_PK: "",
      MA_DATE: "",
      MA_TIME: "",
      MA_AMOUNT: 0,
      MA_DESCRIPTION: "",
    },

    dynamicHeader: [],
    codeLabel: "",
    nameLabel: "",
    listLabel: "",
    listData: [],
    dialogTitle: "",
    procedure: "",
    multiSelectMode: false,
    moreParas: null,
    dialogKey: -1,
    multiSelectMode: false,
    autoSearch: true,

    empKey: 1,
  }),

  mounted() {
    this.loadDataInfo();
  },

  methods: {
    async loadDataInfo() {
      //load info
      this.loadLists();
      this.getListCodes();
    },

    async loadLists() {
      this.isProcessing = true;
      let param = [this.fCompanyPK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_96110040_ITEMGRP",
        para: param,
      };
      this.lstGroup = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2(
        ["LGPC1140", "SLIP_A_STT"],
        this.user.TCO_COMPANY_PK
      );
      this.lstReqType = lstCommoncode[0];
      this.lstStatus = lstCommoncode[1];
      //   this.lstPoType = lstCommoncode[2];
      //   this.lstCategory = lstCommoncode[3];
      //   this.lstMethod = lstCommoncode[4];
    },
    masterCellDblClickData(data) {
      this.reqEntry.PK = data.MA_REQ_M_PK;
      this.onControl();
    },

    async onApprove() {
      const dso = {
        type: "process",
        updpro: "lg_pro_96110040",
        para: ["APPROVE", this.reqEntry.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.onControl();
      }
    },

    async onCancel() {
      const dso = {
        type: "process",
        updpro: "lg_pro_96110040",
        para: ["CANCEL", this.reqEntry.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.onControl();
      }
    },

    async onControl(type = "select") {
      if (type == "update") {
        if (this.reqEntry.PK) {
          this.reqEntry._rowstatus = "UPDATE";
        } else {
          this.reqEntry._rowstatus = "INSERT";
        }
      }

      if (type == "delete") {
        this.reqEntry._rowstatus = "DELETE";
      }

      const dso = {
        type: "control",
        selpro: "lg_sel_96110040_1_NOCACHE",
        updpro: "lg_upd_96110040_1",
        para: [this.reqEntry.PK],
        elname: [
          "_rowstatus",
          "PK",
          "STATUS_NM",
          "REQ_NO",
          "REQ_DATE",
          "REQ_TIME",
          "ASSET_NAME",
          "ASSET_PK",
          "REQ_TYPE",
          "PROCESS_NM",
          "PROCESS_PK",
          "PROCESS_TYPE",
          "REQ_EMP_NM",
          "REQ_EMP_PK",
          "DESCRIPTION",
          "EMP_NM",
          "EMP_PK",
          "MA_DATE",
          "MA_TIME",
          "MA_AMOUNT",
          "MA_DESCRIPTION",
        ],
        data: this.reqEntry,
      };
      //"update"
      let row = await this._dsoCall(
        dso,
        type == "select" ? "select" : "update",
        false
      );
      if (row) {
        // let oldPK =

        this.reqEntry = {
          ...row,
        };

        if (type === "select") {
          this.$refs.grdEntry1.loadData();
          this.$refs.grdEntry2.loadData();
          this.$refs.grdEntry3.loadData();
        } else if (type === "update") {
          //update parent pk  all row

          let newPK = this.masterData.PK;
          this.$refs.grdEntry3.setValueColumnIfNull("TLG_MA_REQ_M_PK", newPK);
          this.$refs.grdEntry1.saveData();

          this.$refs.grdEntry2.saveData();

          this.$refs.grdEntry3.saveData();

          this.$refs.grdMaster.loadData();
        } else if (type === "delete") {
          //update status   all row
          //this.$refs.grdStorage.saveData()
          this.reqEntry.PK = "";
          this.$refs.grdEntry1.Clear();
          this.$refs.grdEntry2.Clear();
          this.$refs.grdEntry3.Clear();

          this.$refs.grdMaster.loadData();
        }
      }
    },
  },
};
</script>

<style>
</style>