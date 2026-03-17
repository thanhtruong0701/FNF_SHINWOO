<template>
  <DefaultLayout
    ref="masterLayout"
    :title-detail="$t('request')"
    @onHideDetail="hideMasterLayoutDetail"
  >
    <template v-slot:dashboard>
      <Col14Layout>
        <BaseCardLabel :title="$t('today')">
          <template v-slot:append>
            <BaseDatePicker v-model="dashboard.TODAY" default readonly>
            </BaseDatePicker>
          </template>
        </BaseCardLabel>
      </Col14Layout>
      <Col14Layout>
        <BaseCardLabel
          :title="$t('moving_request')"
          :value="dashboard.L_MOVE_REQ"
        />
      </Col14Layout>
      <Col14Layout>
        <BaseCardLabel
          :title="$t('moving_result_process')"
          :value="dashboard.L_MOVE_PROCESS"
        />
      </Col14Layout>
      <Col14Layout>
        <BaseCardLabel
          :title="$t('moving_completion')"
          :value="dashboard.L_MOVE_COMPLET"
        />
      </Col14Layout>
    </template>

    <template v-slot:masterAction>
      <v-row :disabled="isProcessing">
        <v-spacer></v-spacer>
        <BaseButton
          icon_type="search"
          :btn_text="$t('search')"
          @onclick="masterSearch"
        />

        <BaseButton
          icon_type="update"
          :btn_text="$t('update')"
          @onclick="masterUpdate"
        />
        <BaseButton
          icon_type="print"
          :btn_text="$t('print')"
          @onclick="masterPrint"
        />
      </v-row>
    </template>

    <template v-slot:masterFillter>
      <v-row :disabled="isProcessing">
        <Col26Layout>
          <BaseSelect
            :label="$t('company')"
            v-model="fCompanyPK"
            :lstData="lstCompany"
            item-text="TEXT"
            item-value="PK"
						disableSearch
          />
        </Col26Layout>
        <Col16Layout>
          <BaseSelect
            :label="$t('biz_center')"
            v-model="fBizCenterPK"
            :lstData="lstBiz"
            item-text="TEXT"
            item-value="PK"
						disableSearch
          />
        </Col16Layout>
        <Col16Layout>
          <BaseDatePicker
            :label="$t('slip_date_from')"
            v-model="fSLIP_DATE_FROM"
            start
          />
        </Col16Layout>
        <Col16Layout>
          <BaseDatePicker
            :label="$t('slip_date_to')"
            v-model="fSLIP_DATE_TO"
            default
          />
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="fSLIP_NO" :label="$t('slip_no')" @keyPressEnter="masterSearch" />
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="fCONSIGNOR" :label="$t('consignor')" @keyPressEnter="masterSearch" />
        </Col16Layout>

        <Col16Layout>
          <BaseInput v-model="fFROM_LOCATION" :label="$t('from_location')" @keyPressEnter="masterSearch" />
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="fTO_LOCATION" :label="$t('to_location')" @keyPressEnter="masterSearch" />
        </Col16Layout>

        <Col16Layout>
          <BaseInput v-model="fRO_NO_DETAIL" :label="$t('ro_no_detail')" @keyPressEnter="masterSearch" />
        </Col16Layout>

        <Col16Layout>
          <BaseInput v-model="fITEM" :label="$t('item')" @keyPressEnter="masterSearch" />
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="fREMARK" :label="$t('remark')" @keyPressEnter="masterSearch" />
        </Col16Layout>
        <Col16Layout>
          <BaseSelect
            :label="$t('Slip_Type')"
            v-model="fSlipType"
            :lstData="lstSlipType"
            item-text="NAME"
            item-value="CODE"
            :text_all="$t('all')"
          />
        </Col16Layout>
        <Col16Layout>
          <BaseSelect
            :label="$t('status')"
            v-model="fStatus"
            :lstData="lstStatus"
            item-text="NAME"
            item-value="CODE"
            :text_all="$t('all')"
          />
        </Col16Layout>
        <Col16Layout>
          <BaseSelect
            :label="$t('moving_status')"
            v-model="fMoveStatus"
            :lstData="lstMoveStatus"
            item-text="NAME"
            item-value="CODE"
            :text_all="$t('all')"
          />
        </Col16Layout>
      </v-row>
    </template>
    <template v-slot:masterBody="{ DataLayout }">
      <DataGridView
        ref="grdMaster"
        :header="[
          {
            dataField: 'SLIP_NO',
            caption: $t('slip_no'),
            allowEditing: false,
            allowMerge: true,
          },
          {
            dataField: 'SLIP_TYPE',
            caption: $t('Slip_Type'),
            allowEditing: false,
            allowMerge: true,
            lookup: {
              dataSource: lstSlipType,
              displayExpr: 'NAME',
              valueExpr: 'CODE',
            },
          },
          {
            dataField: 'SLIP_STATUS',
            caption: $t('slip_status'),
            allowEditing: false,
            allowMerge: true,
            lookup: {
              dataSource: lstStatus,
              displayExpr: 'NAME',
              valueExpr: 'CODE',
            },
          },
          {
            dataField: 'MOVING_STATUS',
            caption: $t('moving_status'),
            allowEditing: false,
            allowMerge: true,
          },
          {
            dataField: 'CONSIGNOR',
            caption: $t('consignor'),
            allowEditing: false,
            allowMerge: true,
          },
          {
            dataField: 'ITEM_CODE',
            caption: $t('item_code'),
            allowEditing: false,
            allowMerge: true,
          },
          {
            dataField: 'ITEM_NAME',
            caption: $t('item_name'),
            allowEditing: false,
            allowMerge: true,
          },
          {
            dataField: 'UOM',
            caption: $t('uom'),
            allowEditing: false,
            allowMerge: true,
          },
          {
            dataField: 'FROM_LOCATION',
            caption: $t('from_location'),
            allowEditing: false,
          },
          {
            dataField: 'TO_LOCATION',
            caption: $t('to_location'),
            allowEditing: false,
          },
          {
            dataField: 'WEIGHT_UNIT',
            caption: $t('weight_unit'),
            allowEditing: false,
            formatFloat: f_num1,
          },
          {
            dataField: 'QTY',
            caption: $t('qty'),
            allowEditing: false,
            formatFloat: f_num2
          },
          {
            dataField: 'TOTAL_WEIGHT',
            caption: $t('total_weight'),
            allowEditing: false,
            formatFloat: f_num3,
          },
          {
            dataField: 'PK',
            caption: $t('pk'),
            visible: false,
          },
        ]"
        sel_procedure="CW_SEL_CS70031_2_NOCACHE"
        :filter_paras="[
          fCompanyPK,
          fBizCenterPK,
          fSLIP_DATE_FROM,
          fSLIP_DATE_TO,
          fSLIP_NO,
          fCONSIGNOR,
          fFROM_LOCATION,
          fTO_LOCATION,
          fRO_NO_DETAIL,
          fITEM,
          fREMARK,
          fStatus,
          fMoveStatus,
          fSlipType,
        ]"
        :max_height="DataLayout.masterBodyHeight"
        @is_process="isProcessing = $event"
        @cellDblClickData="masterCellDblClickData"
      />
    </template>

    <template v-slot:detailAction>
      <v-row :disabled="isProcessing">
        <v-spacer></v-spacer>
        <v-col
          cols="2"
          class="text-right"
          style="color: red; padding: 0px 0px 0px 0px"
        >
          <Label>{{ masterData.STATUS }}</Label>
        </v-col>
        <v-spacer></v-spacer>

        <BaseButton
          icon_type="approve"
          :btn_text="$t('approve_all')"
          @onclick="detailComfirm"
          v-show="allowProcess != -1"
        />

        <BaseButton
          icon_type="print"
          :btn_text="$t('print')"
          @onclick="detailPrint"
        />
      </v-row>
    </template>

    <template v-slot:detailContent="{ DataLayout }">
      <v-row :disabled="isProcessing">
        <Col26Layout>
          <BaseSelect
            :label="$t('company')"
            v-model="masterData.TCO_COMPANY_PK"
            :lstData="lstCompany"
            item-text="TEXT"
            item-value="PK"
            readonly
          />
        </Col26Layout>
        <Col16Layout>
          <BaseSelect
            :label="$t('biz_center')"
            v-model="masterData.TAC_ABPL_PK"
            :lstData="lstBiz2"
            item-text="TEXT"
            item-value="PK"
            readonly
          />
        </Col16Layout>
        <Col16Layout>
          <BaseInput
            v-model="masterData.SLIP_NO"
            :label="$t('slip_no')"
            readonly
          />
        </Col16Layout>
        <Col16Layout>
          <BaseDatePicker
            v-model="masterData.MOV_PLAN_DATE"
            :label="$t('moving_plan_date_star')"
            readonly
          />
        </Col16Layout>
        <Col16Layout>
          <BaseDatePicker
            v-model="masterData.SLIP_DATE"
            :label="$t('slip_date')"
            readonly
          />
        </Col16Layout>

        <Col16Layout>
          <BaseSelect
            :label="$t('Slip_Type')"
            v-model="masterData.SLIP_TYPE"
            :lstData="lstSlipType"
            item-text="NAME"
            item-value="CODE"
            readonly
          />
        </Col16Layout>

        <Col16Layout>
          <BaseSelect
            :label="$t('slip_status')"
            v-model="masterData.SLIP_STATUS"
            :lstData="lstStatus"
            item-text="NAME"
            item-value="CODE"
            readonly
          />
        </Col16Layout>

        <Col16Layout>
          <BaseSelect
            :label="$t('moving_status')"
            v-model="masterData.MOVING_STATUS"
            :lstData="lstMoveStatus"
            item-text="NAME"
            item-value="CODE"
            readonly
          />
        </Col16Layout>

        <Col26Layout>
          <BaseInput
            v-model="masterData.DESCRIPTION"
            :label="$t('remark')"
            readonly
          />
        </Col26Layout>
      </v-row>
      <v-row :disabled="isProcessing">
        <v-spacer></v-spacer>

        <BaseButton
          icon_type="done"
          :btn_text="$t('complete')"
          @onclick="doApprove"
          v-show="
            allowProcess != -1 &&
            (actionProcess == null || actionProcess == 'COMPLETE')
          "
        />

        <BaseButton
          icon_type="cancel"
          :btn_text="$t('cancel')"
          @onclick="doCancel"
          v-show="
            allowProcess != -1 &&
            (actionProcess == null || actionProcess == 'PROCESSING')
          "
        />
      </v-row>
    </template>

    <template v-slot:detailData="{ DataLayout }">
      <v-row>
        <v-col>
          <DataGridView
            ref="grdDetail1"
            :header="[
              {
                dataField: 'SEQ',
                caption: $t('seq'),
                allowEditing: false,
              },
              {
                dataField: 'SLIP_STATUS',
                caption: $t('slip_status'),
                allowEditing: false,
                lookup: {
                  dataSource: lstStatus,
                  displayExpr: 'NAME',
                  valueExpr: 'CODE',
                },
              },
              {
                dataField: 'MOVING_STATUS',
                caption: $t('moving_status'),

                lookup: {
                  dataSource: lstMoveStatus,
                  displayExpr: 'NAME',
                  valueExpr: 'CODE',
                },
              },
              {
                dataField: 'FROM_STORAGE',
                caption: $t('from_storage'),
                allowEditing: false,
              },
              {
                dataField: 'FROM_LOCATION',
                caption: $t('from_location'),
                allowEditing: false,
              },
              {
                dataField: 'TO_STORAGE',
                caption: $t('to_storage'),
                allowEditing: false,
              },
              {
                dataField: 'TO_LOCATION',
                caption: $t('to_location'),
                allowEditing: false,
              },
              { dataField: 'REF_BARCODE', caption: $t('ref_barcode'), allowEditing: false, },
              {
                dataField: 'OLD_PALLET_ID',
                caption: $t('old_pallet_id'),
                allowEditing: false,
              },
              {
                dataField: 'NEW_PALLET_ID',
                caption: $t('new_pallet_id'),
                allowEditing: false,
              },
              {
                dataField: 'CONSIGNOR',
                caption: $t('consignor'),
                allowEditing: false,
              },
              {
                dataField: 'RO_NO',
                caption: $t('ro_no'),
                allowEditing: false,
              },
              {
                dataField: 'RO_DATE',
                caption: $t('ro_date'),
                dataType: 'date',
              },
              {
                dataField: 'CATEROGY',
                caption: $t('category'),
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
                dataField: 'WEIGHT_UNIT',
                caption: $t('weight_unit'),
                allowEditing: false,
                formatFloat: f_num1,
              },
              {
                dataField: 'QTY',
                caption: $t('qty'),
                allowEditing: false,
                formatFloat: f_num2,
              },
              {
                dataField: 'TOTAL_WEIGHT',
                caption: $t('total_weight'),
                allowEditing: false,
                formatFloat: f_num3,
              },

              {
                dataField: 'P_SIZE',
                caption: $t('p_size'),
                allowEditing: false,
              },
              {
                dataField: 'LOT_NO',
                caption: $t('lot_no'),
                allowEditing: false,
              },
              {
                dataField: 'EXPIRE_DATE',
                caption: $t('expire_date'),
                allowEditing: false,
                dataType: 'date',
              },
              {
                dataField: 'MANUFACT_DATE',
                caption: $t('manufact_date'),
                allowEditing: false,
                dataType: 'date',
              },

              {
                dataField: 'DESCRIPTION',
                caption: $t('description'),
              },
              { dataField: 'DIVIDE_NO', caption: $t('divide_no'), allowEditing: false },
              { dataField: 'OLD_PALLET_NO_DIV', caption: $t('pallet_id_for_div'), allowEditing: false, },
              {
                dataField: 'PK',
                caption: $t('pk'),
                visible: false,
              },
              {
                dataField: 'TLG_MOV_LOCATION_M_PK',
                caption: $t('tlg_mov_location_m_pk'),
                visible: false,
              },
              {
                dataField: 'TLG_WMS_STOCK_CUR_D_PK',
                caption: $t('tlg_wms_stock_cur_d_pk'),
                visible: false,
              },
              {
                dataField: 'TLG_WMS_LOCATION_PK',
                caption: $t('tlg_wms_location_pk'),
                visible: false,
              },
              {
                dataField: 'TLG_IN_STORAGE_PK',
                caption: $t('tlg_in_storage_pk'),
                visible: false,
              },
            ]"
            :filter_paras="[masterData.PK]"
            sel_procedure="CW_SEL_CS70031_4_NOCACHE"
            upd_procedure="CW_UPD_CS70031_4"
            :update_paras="['PK', 'MOVING_STATUS']"
            :max_height="DataLayout.windowHeight * 0.4"
            @is_process="isProcessing = $event"
            select_mode="Multiple"
            @setDataSource="checkOnLoadData"
            @onSelectionDataChanged="checkSelectChange"
          />
        </v-col>
      </v-row>
    </template>

    <AlertDialog ref="alertDialog" />
    <ConfirmDialog
      ref="confirmDialog"
      :dialogInfo="[$t('do_you_want_delete')]"
      @onConfirm="onDelete()"
    />

    <ConfirmDialog
      ref="confirmDialog2"
      :dialogInfo="[$t('do_you_want_confirm_this_slip')]"
      @onConfirm="onCONFIRM()"
    />
    <ConfirmDialog
      ref="confirmDialog3"
      :dialogInfo="[$t('do_you_want_cancel_this_slip')]"
      @onConfirm="onCANCEL()"
    />
  </DefaultLayout>
</template>
<script>
import DefaultLayout from "@/components/control/DefaultLayout";
import Col16Layout from "@/components/control/Col16Layout";
import Col26Layout from "@/components/control/Col26Layout";
import Col36Layout from "@/components/control/Col36Layout";
import Col14Layout from "@/components/control/Col14Layout";
import Col24Layout from "@/components/control/Col24Layout";
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";

export default {
  layout: "default",
  middleware: "user",
  components: {
    DefaultLayout,
    Col16Layout,
    Col26Layout,
    Col36Layout,
    Col14Layout,
    Col24Layout,
    AlertDialog,
    ConfirmDialog,
  },
  data: () => ({
    dashboard: {
      TODAY: null,
      L_MOVE_REQ: null,
      L_MOVE_PROCESS: null,
      L_MOVE_COMPLET: null,
    },

    lstCompany: [],
    lstBiz: [],
    lstStatus: [],
    lstMoveStatus: [],

    lstStorageType: [],

    fCompanyPK: null,
    fBizCenterPK: null,
    fSLIP_DATE_FROM: null,
    fSLIP_DATE_TO: null,
    fSLIP_NO: null,
    fCONSIGNOR: null,
    fFROM_LOCATION: null,
    fTO_LOCATION: null,
    fRO_NO_DETAIL: null,
    fITEM: null,
    fREMARK: null,
    fStatus: null,
    fMoveStatus: null,
    fSlipType: null,

    lstBiz2: [],
    masterData: {
      _rowstatus: "",
      PK: null,
      STATUS: 3,
      SLIP_STATUS: null,
      MOVING_STATUS: null,
      TCO_COMPANY_PK: null,
      TAC_ABPL_PK: null,
      SLIP_NO: null,
      MOV_PLAN_DATE: null,
      SLIP_DATE: null,
      DESCRIPTION: null,
      SLIP_TYPE: null,
    },

    allowProcess: -1,
    actionProcess: null,

    f_num1: 0,
    f_num3: 0,
    f_num2: 0,

  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  mounted() {
    this.dashboardLoad();
    this.loadCommentCode();
    this.f_num1 = this.cwCommonParam.CW_F_NUM1;
    this.f_num2 = this.cwCommonParam.CW_F_NUM2;
    this.f_num3 = this.cwCommonParam.CW_F_NUM3;
  },

  watch: {
    fCompanyPK(val) {
      this.loadBizCenterSearch();
    },
    "masterData.TCO_COMPANY_PK"(val) {
      this.loadBizCenterMaster();
    },
  },

  methods: {
    async dashboardLoad() {
      const dso = {
        type: "control",
        selpro: "CW_SEL_CS70031_1",

        para: [this.dashboard.TODAY],
        elname: [
          "_rowstatus",
          "L_MOVE_REQ",
          "L_MOVE_PROCESS",
          "L_MOVE_COMPLET",
        ],
        data: this.dashboard,
      };
      //"update"
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.dashboard.L_MOVE_REQ = row.L_MOVE_REQ;
        this.dashboard.L_MOVE_PROCESS = row.L_MOVE_PROCESS;
        this.dashboard.L_MOVE_COMPLET = row.L_MOVE_COMPLET;
      }
    },

    async loadCommentCode() {
      this.isProcessing = true;
      let param = [this.user.PK];
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);

      let lstCommoncode = await this._getCommonCode2(
        ["CS0004", "CS0001", "LGIN0220", "CS0014"],
        this.user.TCO_COMPANY_PK
      );

      this.lstStatus = lstCommoncode[0];
      this.lstMoveStatus = lstCommoncode[1];
      this.lstStorageType = lstCommoncode[2];
      this.lstSlipType = lstCommoncode[3];
    },

    async loadBizCenterSearch() {
      this.isProcessing = true;
      let param = [this.fCompanyPK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    async loadBizCenterMaster() {
      this.isProcessing = true;
      let param = [this.masterData.TCO_COMPANY_PK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz2 = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    hideMasterLayoutDetail(val) {
      this.masterData = {
        _rowstatus: "",
        PK: null,
        STATUS: "",
        SLIP_STATUS: null,
        MOVING_STATUS: null,
        TCO_COMPANY_PK: null,
        TAC_ABPL_PK: null,
        SLIP_NO: null,
        MOV_PLAN_DATE: null,
        SLIP_DATE: null,
        DESCRIPTION: null,
      };

      if (this.$refs.grdDetail1) {
        this.$refs.grdDetail1.Clear();
      }

      if (val) {
        this.masterSearch();
      }
    },

    masterPrint() {},
    masterUpdate() {
      this.hideMasterLayoutDetail();

      if (this.$refs.grdMaster.getSelectRowsData().length > 0) {
        let row = this.$refs.grdMaster.getSelectRowsData()[0];

        this.masterData.PK = row.PK;

        this.$refs.masterLayout.showDetail();

        this.$nextTick(() => {
          this.onControl();
        });
      }
    },

    masterSearch() {
      this.$refs.grdMaster.loadData();
      this.dashboardLoad();
    },

    masterCellDblClickData(data) {
      this.masterUpdate();
    },

    async onControl(type = "select") {
      if (type == "update") {
        if (this.masterData.PK) {
          this.masterData._rowstatus = "UPDATE";
        } else {
          this.masterData._rowstatus = "INSERT";
        }
      }

      if (type == "delete") {
        this.masterData._rowstatus = "DELETE";
      }

      const dso = {
        type: "control",
        selpro: "CW_SEL_CS70031_3_NOCACHE",
        updpro: " CW_UPD_CS70031_3",
        para: [this.masterData.PK],
        elname: [
          "_rowstatus",
          "PK",
          "SLIP_STATUS",
          "MOVING_STATUS",
          "TCO_COMPANY_PK",
          "TAC_ABPL_PK",
          "SLIP_NO",
          "MOV_PLAN_DATE",
          "SLIP_DATE",
          "DESCRIPTION",
        ],
        data: this.masterData,
      };
      //"update"
      let row = await this._dsoCall(
        dso,
        type == "select" ? "select" : "update",
        false
      );
      if (row) {
        // let oldPK =

        this.masterData = {
          ...row,
        };

        if (type === "select") {
          this.$refs.grdDetail1.loadData();
        } else if (type === "update") {
          //update parent pk  all row
          let newPK = this.masterData.PK;
          this.$refs.grdDetail1.setValueColumnIfNull(
            "TLG_MOV_LOCATION_M_PK",
            newPK
          );
          this.$refs.grdDetail1.saveData();
        } else if (type === "delete") {
          //update status   all row
          //this.$refs.grdStorage.saveData()
          this.masterData.PK = "";
          this.$refs.grdDetail1.Clear();
          this.$refs.masterLayout.hideDetail();
        }
      }
    },

    detailComfirm() {
      this.$refs.confirmDialog2.dialogIsShow = true;
    },
    async onCONFIRM() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS70031_APPROVE_ALL",
        para: ["APPROVE", this.masterData.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.onControl();
      }
    },

    detailPrint() {},

    stockClose(val) {
      if (val == true) {
        if (this.$refs.grdStock.getSelectRowsData().length > 0) {
          let self = this;
          let mesg = "";
          let count = 0;

          this.$refs.grdStock.getSelectRowsData().forEach((entry) => {
            let idx = self.$refs.grdDetail1
              .getDataSource()
              .findIndex((d) => d["OLD_PALLET_ID"] == entry.PALLET_NO);
            if (idx >= 0) {
              count = count + 1;
              mesg = mesg + " - " + entry.PALLET_NO;
            } else {
              self.$refs.grdDetail1.addRowStruct({
                SEQ: self.$refs.grdDetail1.getDataSource().length + 1,
                FROM_STORAGE: entry.STRG_NAME,
                FROM_LOCATION: entry.LOCATION_ID,
                TO_STORAGE: "",
                TO_LOCATION: "",
                OLD_PALLET_ID: entry.PALLET_NO,
                NEW_PALLET_ID: "",
                CONSIGNOR: entry.CONSIGNOR,
                RO_NO: entry.RO_NO,
                RO_DATE: entry.RO_DATE,
                CATEROGY: entry.CATEROGY,
                ITEM_CODE: entry.ITEM_CODE,
                ITEM_NAME: entry.ITEM_NAME,
                WEIGHT_UNIT: entry.WEIGHT_UNIT,
                QTY: entry.QTY,
                TOTAL_WEIGHT: entry.TOTAL_WEIGHT,
                P_SIZE: entry.P_SIZE,
                LOT_NO: entry.LOT_NO,
                EXPIRE_DATE: entry.EXPIRE_DATE,
                MANUFACT_DATE: entry.MANUFACT_DATE,
                DESCRIPTION: entry.DESCRIPTION,
                TLG_WMS_STOCK_CUR_D_PK: entry.PK,
                TLG_MOV_LOCATION_M_PK: "",
                PK: "",
              });
            }
          });

          this.$refs.grdStock.Clear();
          if (count > 0) {
            this.$refs.alertDialog.showAlert(
              "warning",
              "warning",
              this.$t("can_not_add_item") + " : (" + count + ") " + mesg
            );
          }
        }
      }
    },

    checkOnLoadData() {
      let seft = this;
      var check = false;
      this.$refs.grdDetail1.getDataSource().forEach((x) => {
        if (x.MOVING_STATUS == "WAITING") {
          check = true;
        }
      });

      if (check == true) {
        this.allowProcess = -1;
      } else {
        this.allowProcess = 0;
      }
    },

    checkSelectChange(data) {
      if (data.length == 0) {
        this.actionProcess = null;
        return;
      }
      var value = null;
      var check = false;
      data.forEach((x) => {
        if (value == null) {
          value = x.MOVING_STATUS;
        } else {
          if (x.MOVING_STATUS != value) {
            check = true;
          }
        }
      });

      if (check != true) {
        if (value == "PROCESSING") {
          this.actionProcess = "COMPLETE";
        } else if (value == "COMPLETE") {
          this.actionProcess = "PROCESSING";
        } else {
          this.actionProcess = "NA";
        }
      } else {
        this.actionProcess = "NA";
      }
    },
    doApprove() {
      // this.$refs.grdDetail1.setCellSelected("MOVING_STATUS", "COMPLETE");
      // this.$refs.grdDetail1.saveData();
      this.onSaveDetail('COMPLETE');
    },
    doCancel() {
      // this.$refs.grdDetail1.setCellSelected("MOVING_STATUS", "PROCESSING");
      // this.$refs.grdDetail1.saveData();
      this.onSaveDetail('PROCESSING');
    },

    async onSaveDetail(status) {
      let strPK = "";
      var arrRowSelected =  this.$refs.grdDetail1.getSelectRowsData();
      for(var i = 0; i < arrRowSelected.length; i++){
        strPK += arrRowSelected[i].PK + (i<(arrRowSelected.length-1) ? "," : "");
      }

      if (this._hasValue(strPK))
      {
        const dso = {
          type: "process",
          updpro: "CW_PRO_CS70031_APPROVE_DETAIL",
          para: [status, strPK, this.masterData.PK],
        };
        const result = await this._dsoCall(dso, "process", false);
        if (result != undefined) {
          this.onControl();
        }
      }
      
    },

  },
};
</script>
