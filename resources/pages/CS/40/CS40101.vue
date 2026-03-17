<template>
  <DefaultLayout ref="masterLayout" :title-detail="$t('di')" @onHideDetail="$refs.grdMaster.loadData()">
    <template v-slot:masterAction>
      <v-row :disabled="isProcessing">
        <v-spacer></v-spacer>
        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdMaster.loadData()" />
        <BaseButton icon_type="add_new" :btn_text="$t('add_new')" @onclick="masterAddNew" />
        <BaseButton icon_type="update" :btn_text="$t('update')" @onclick="masterUpdate" />
        <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="onPrint(1)" />
        <BaseButton
                    icon_type="print"
                    :btn_text="$t('print_pallet')"
                    :disabled="isProcessing"
                    @onclick="onPrintPallet"
                  />
      </v-row>
    </template>
    <template v-slot:masterFillter>
      <v-row :disabled="isProcessing">
        <Col26Layout>
          <BaseSelect :label="$t('company')" v-model="fCompanyPK" :lstData="lstCompany" item-text="TEXT" item-value="PK" />
        </Col26Layout>
        <Col16Layout>
          <BaseSelect :label="$t('biz_center')" v-model="fBizCenterPK" :lstData="lstBiz" item-text="TEXT" item-value="PK" />
        </Col16Layout>

        <Col16Layout>
          <BaseDatePicker v-model="fSLIP_DATE_FROM" :label="$t('slip_date_from')" default />
        </Col16Layout>
        <Col16Layout>
          <BaseDatePicker v-model="fSLIP_DATE_TO" :label="$t('slip_date_to')" default />
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="fSLIP_NO" :label="$t('slip_no')"  @keyPressEnter="$refs.grdMaster.loadData()" />
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="fConsignor" :label="$t('consignor')" @keyPressEnter="$refs.grdMaster.loadData()" />
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="fLOCATION" :label="$t('location')" @keyPressEnter="$refs.grdMaster.loadData()" />
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="fPALLET_NO" :label="$t('pallet_no')" @keyPressEnter="$refs.grdMaster.loadData()" />
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="fITEM" :label="$t('item')" @keyPressEnter="$refs.grdMaster.loadData()" />
        </Col16Layout>

        <Col16Layout>
          <BaseSelect :label="$t('slip_status')" v-model="fSTATUS" :lstData="lstStatus" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
        </Col16Layout>
        <Col16Layout>
          <BaseSelect
                                        :label="$t('storage_type')"
                                        v-model="lstStorageTypeM"
                                        :lstData="lstStorageType"
                                        item-text="NAME"
                                        item-value="CODE"
                                        readonly
                                      />    
        </Col16Layout>
      </v-row>
    </template>
    <template v-slot:masterBody="{ DataLayout }">
      <DataGridView
        ref="grdMaster"
        :header="[
          {
            dataField: 'SLIP_DATE2',
            caption: $t('slip_date'),
            allowEditing: true,
            allowMerge: true,
          },
          {
            dataField: 'SLIP_NO',
            caption: $t('slip_no'),
            allowMerge: true,
          },
          {
            dataField: 'STATUS_NM',
            caption: $t('slip_status'),
            allowEditing: false,
            allowMerge: true,
          },
          {
            dataField: 'RO_NO',
            caption: $t('ro_no'),
            allowEditing: false,
            allowMerge: true,
          },
          {
            dataField: 'STORAGE_TYPE_NM',
            caption: $t('storage_type_nm'),
            allowEditing: false,
            allowMerge: true,
          },
          {
            dataField: 'STRG_NAME',
            caption: $t('strg_name'),
            allowEditing: false,
            allowMerge: true,
          },
          {
            dataField: 'LOCATION_ID',
            caption: $t('location_id'),
            allowEditing: false,
            allowMerge: true,
          },
          {
            dataField: 'GRP_NM',
            caption: $t('category'),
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
            dataField: 'DETAIL_TYPE',
            caption: $t('detail_type'),
            allowEditing: false,
          },

          {
            dataField: 'PALLET_NO',
            caption: $t('pallet_no'),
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
            dataField: 'EXPIRE_DATE2',
            caption: $t('expire_date'),
            allowEditing: false,

          },
          {
            dataField: 'MANUFACT_DATE2',
            caption: $t('manufact_date'),
            allowEditing: false,
 
          },

          {
            dataField: 'DESCRIPTION',
            caption: $t('description'),
          },
          {
            dataField: 'CRT_DT',
            caption: $t('crt_dt'),
          },
          {
            dataField: 'PK',
            caption: $t('pk'),
            allowEditing: false,
            visible: false,
          },
        ]"
        sel_procedure="CW_SEL_CS40101_2_NOCACHE"
        :filter_paras="[
          fCompanyPK,
          fBizCenterPK,
          fSLIP_DATE_FROM,
          fSLIP_DATE_TO,
          fSLIP_NO,
          fConsignor,
          fLOCATION,
          fPALLET_NO,
          fITEM,
          fSTATUS,
        ]"
        :per_height="77"
        @is_process="isProcessing = $event"
        @cellDblClickData="masterCellDblClickData"
        @cellClick="OncellClickGridLeft"
      />
    </template>

    <template v-slot:detailAction>
      <v-row :disabled="isProcessing">
        <v-spacer></v-spacer>
        <v-col cols="2" class="text-right" style="color: red; padding: 0px 0px 0px 0px">
          <Label>{{ masterData.STATUS_NM }}</Label>
        </v-col>

        <v-spacer></v-spacer>
        <BaseButton icon_type="add_new" :btn_text="$t('new')" @onclick="detailAddNew" />
        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="ondetailSave" v-show="masterData.STATUS != 3" />
        <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="detailComfirm" v-show="masterData.STATUS != 3" />
        <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="detailCancel" v-show="masterData.STATUS == 3" />
        <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="detailDelete" v-show="masterData.STATUS != 3" />
        <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="onPrint(2)" />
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
            :readonly="isNoAllowEdit"
          />
        </Col26Layout>
        <Col16Layout>
          <BaseSelect
            :label="$t('biz_center')"
            v-model="masterData.TCO_BUSPLACE_PK"
            :lstData="lstBiz2"
            item-text="TEXT"
            item-value="PK"
            :readonly="isNoAllowEdit"
          />
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="masterData.SLIP_NO" :label="$t('slip_no')" readonly />
        </Col16Layout>
        <Col16Layout>
          <BaseDatePicker v-model="masterData.SLIP_DATE" :label="$t('slip_date_star')" default />
        </Col16Layout>

        <Col16Layout>
          <BaseSelect :label="$t('storage_type')" v-model="masterData.STORAGE_TYPE" :lstData="lstStorageType" item-text="NAME" item-value="CODE" readonly />
        </Col16Layout>
      </v-row>

      <v-row :disabled="isProcessing">
        <v-spacer></v-spacer>
        <BaseButton icon_type="find" :btn_text="$t('stock')" @onclick="showStock" v-show="!isNoAllowEdit" />
      </v-row>
    </template>

    <template v-slot:detailData="{ DataLayout }">
      <v-row>
        <v-col>
          <DataGridView
            ref="grdDetail1"
            :header="[
              {
                dataField: 'STORAGE_TYPE_NM',
                caption: $t('storage_type_nm'),
                allowEditing: false,
              },
              {
                dataField: 'STRG_NAME',
                caption: $t('strg_name'),
                allowEditing: false,
              },
              {
                dataField: 'LOCATION_ID',
                caption: $t('location_id'),
                allowEditing: false,
              },

              {
                dataField: 'PALLET_NO',
                caption: $t('pallet_no'),
                allowEditing: false,
              },
              {
                dataField: 'CONS_BARCODE',
                caption: $t('cons_pallet_no'),
                allowEditing: false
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
                dataField: 'GRP_NM',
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
                dataField: 'DESCRIPTION',
                caption: $t('description'),
              },
              {
                dataField: 'PK',
                caption: $t('pk'),
                visible: false,
              },
            ]"
            :filter_paras="[masterData.PK]"
            sel_procedure="CW_SEL_CS40101_4_OUT_NOCACHE"
            upd_procedure="CW_UPD_CS40101_4_OUT"
            :update_paras="[
              'TLG_PR_PROD_SPLIT_M_PK',

              'PK',
              'PALLET_NO',
              'QTY',
              'DESCRIPTION',
            ]"
            :max_height="DataLayout.windowHeight * 0.1"
            @is_process="isProcessing = $event"
            @setDataSource="checkAllowEdit"
          />
        </v-col>
      </v-row>

      <v-row :disabled="isProcessing">
        <v-spacer></v-spacer>
        <BaseButton icon_type="add_new" :btn_text="$t('new')" @onclick="palletsAddNew" v-show="masterData.STATUS != 3" />

        <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="palletsDelete" v-show="masterData.STATUS != 3" />
      </v-row>
      <v-row>
        <v-col>
          <DataGridView
            ref="grdDetail2"
            :header="[
              {
                dataField: 'STORAGE_TYPE_NM',
                caption: $t('storage_type_nm'),
                allowEditing: false,
              },
              {
                dataField: 'STRG_NAME',
                caption: $t('strg_name'),
                allowEditing: false,
              },
              {
                dataField: 'LOCATION_ID',
                caption: $t('location_id'),
                allowEditing: false,
              },

              {
                dataField: 'PALLET_NO',
                caption: $t('pallet_no'),
                allowEditing: false,
              },
              {
                dataField: 'CONS_BARCODE',
                caption: $t('cons_pallet_no'),
                allowEditing: false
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
                allowEditing: true,
                formatFloat: f_num2,
              },
              {
                dataField: 'TOTAL_WEIGHT',
                caption: $t('total_weight'),
                allowEditing: false,
                formatFloat: f_num3,                
                calculateCellValue: function (rowData) {
                  //  try {
                  return rowData.WEIGHT_UNIT * rowData.QTY;
                  // } catch (err) {}

                  // return rowData.TOTAL_WEIGHT;
                },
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
                dataField: 'GRP_NM',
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
                dataField: 'DESCRIPTION',
                caption: $t('description'),
              },
              {
                dataField: 'PK',
                caption: $t('pk'),
                visible: false,
              },
            ]"
            :filter_paras="[masterData.PK]"
            sel_procedure="CW_SEL_CS40101_4_IN_NOCACHE"
            upd_procedure="CW_UPD_CS40101_4_IN"
            :update_paras="[
              'TLG_PR_PROD_SPLIT_M_PK',

              'PK',
              'PARENT_PALLET_NO',
              'QTY',
              'DESCRIPTION',
            ]"
            :max_height="DataLayout.windowHeight * 0.2"
            @is_process="isProcessing = $event"
          />
        </v-col>
      </v-row>
    </template>

    <Modal ref="stock" width="1200px" :title="$t('stock')" @close="stockClose" mode="No">
      <template v-slot:body>
        <v-row>
          <v-col>
            <v-row>
              <v-spacer></v-spacer>
              <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdStock.loadData()" />
            </v-row>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="3">
            <BaseSelect
              :label="$t('storage_type')"
              v-model="masterData.STORAGE_TYPE"
              :lstData="lstStorageType"
              item-text="NAME"
              item-value="CODE"
              readonly
            />
          </v-col>
          <v-col cols="3">
            <BaseInput v-model="stockStorageName" :label="$t('storage_name')" />
          </v-col>
          <v-col cols="3">
            <BaseInput v-model="stockLocID" :label="$t('loc_id')" />
          </v-col>
          <v-col cols="3">
            <BaseInput v-model="palletNo" :label="$t('pallet_no')" />
          </v-col>
        </v-row>
        <v-row style="margin-top: 20px">
          <v-col>
            <DataGridView
              ref="grdStock"
              :header="[
                {
                  dataField: 'STORAGE_TYPE_NM',
                  caption: $t('storage_type_nm'),
                  allowEditing: false,
                },
                {
                  dataField: 'STRG_NAME',
                  caption: $t('strg_name'),
                  allowEditing: false,
                },
                {
                  dataField: 'LOCATION_ID',
                  caption: $t('location_id'),
                  allowEditing: false,
                },

                {
                  dataField: 'PALLET_NO',
                  caption: $t('pallet_no'),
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
                  dataField: 'GRP_NM',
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
                  formatFloat: f_num2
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
                {
                  dataField: 'PK',
                  caption: $t('pk'),
                  visible: false,
                },
              ]"
              sel_procedure="CW_SEL_CS40101_5_NOCACHE"
              :filter_paras="[
                masterData.TCO_COMPANY_PK,
                masterData.TCO_BUSPLACE_PK,
                masterData.STORAGE_TYPE,
                stockStorageName,
                stockLocID,
                palletNo,
              ]"
              :max_height="300"
              @is_process="isProcessing = $event"
              @cellDblClickData="palletCellDblClickData"
            />
          </v-col>
        </v-row>
      </template>
    </Modal>

    <AlertDialog ref="alertDialog" />
    <ConfirmDialog ref="confirmDialog" :dialogInfo="[$t('do_you_want_delete')]" @onConfirm="onDelete()" />
    <ConfirmDialog ref="confirmDialog3" :dialogInfo="[$t('do_you_want_confirm')]" @onConfirm="onCONFIRM()" />
    <ConfirmDialog ref="confirmDialog4" :dialogInfo="[$t('do_you_want_cancel')]" @onConfirm="onCANCEL()" />
  </DefaultLayout>
</template>
<script>
import DefaultLayout from "@/components/control/DefaultLayout";
import Col16Layout from "@/components/control/Col16Layout";
import Col26Layout from "@/components/control/Col26Layout";
import Col36Layout from "@/components/control/Col36Layout";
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
    AlertDialog,
    ConfirmDialog,
  },

  data: () => ({
    lstCompany: [],
    lstBiz: [],
    lstBiz2: [],
    fCompanyPK: null,
    fBizCenterPK: null,
    fSLIP_DATE_FROM: null,
    fSLIP_DATE_TO: null,
    fSLIP_NO: null,
    fConsignor: null,
    fLOCATION: null,
    fPALLET_NO: null,
    fITEM: null,
    fSTATUS: null,

    lstStatus: [],
    lstStorageType: [],
    lstOrigin: [],
    lstStorageTypeM: "MAN",

    masterData: {
      _rowstatus: "",
      PK: "",
      TCO_COMPANY_PK: "",
      TCO_BUSPLACE_PK: "",
      SLIP_NO: "",
      SLIP_DATE: "",
      STATUS: "",
      STATUS_NM: "",
      STORAGE_TYPE: "MAN",
      RO_NO: "",
      TLG_IN_STORAGE_PK: "",
      TLG_WMS_LOCATION_PK: "",
      TLG_IT_ITEM_PK: "",
      DESCRIPTION: "",
      txtMasterPK:"",
      txtPalletNo:""
    },

    stockStorageName: "",
    stockLocID: "",
    palletNo: "",
    isNoAllowEdit: false,

    f_num1: 0,
    f_num3: 0,
    f_num2: 0,
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    cwCommonParam() {
      return { ...this.$store.getters["auth/cwCommonParam"] };
    },
  },

  mounted() {
    this.bodyInnit();
    this.f_num1 = this.cwCommonParam.CW_F_NUM1;
    this.f_num2 = this.cwCommonParam.CW_F_NUM2;
    this.f_num3 = this.cwCommonParam.CW_F_NUM3;
  },

  watch: {
    pCompanyPK(value) {
      this.loadBizCenter();
    },
    "masterData.TCO_COMPANY_PK"(val) {
      this.loadBizCenter2();
    },
  },
  methods: {
    async bodyInnit() {
      this.isProcessing = true;
      let param = [this.user.PK];
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;

      if (this.lstCompany.length > 0) {
        this.pCompany = this.lstCompany[0].PK;
        this.loadBizCenter();
        this.lstBiz2 = [...this.lstBiz];
      }

      this.getListCodes();
    },

    async loadBizCenter() {
      this.isProcessing = true;
      let param = [this.pCompany];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    async loadBizCenter2() {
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

    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2(
        ["CS0004", "LGIN0220"],
        this.user.TCO_COMPANY_PK
      );
      this.lstStatus = lstCommoncode[0];
      this.lstStorageType = lstCommoncode[1];
    },

    searchMain() {},

    masterSearch() {},
    masterAddNew() {
      this.onClearMasterData();
      this.$refs.masterLayout.showDetail();
    },
    masterUpdate() {
      if (this.$refs.grdMaster.getSelectRowsData().length > 0) {
        let row = this.$refs.grdMaster.getSelectRowsData()[0];

        this.masterCellDblClickData(row);
      }
    },
    masterCellDblClickData(data) {
      this.onClearMasterData();

      this.masterData.PK = data.PK;

      this.$refs.masterLayout.showDetail();

      this.$nextTick(() => {
        this.onControl();
      });
      this.checkAllowEdit();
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
        selpro: "CW_SEL_CS40101_3_NOCACHE",
        updpro: " CW_UPD_CS40101_3",
        para: [this.masterData.PK],
        elname: [
          "_rowstatus",
          "PK",
          "TCO_COMPANY_PK",
          "TCO_BUSPLACE_PK",
          "SLIP_NO",
          "SLIP_DATE",
          "STATUS",
          "STATUS_NM",
          "STORAGE_TYPE",
          "RO_NO",
          "TLG_IN_STORAGE_PK",
          "TLG_WMS_LOCATION_PK",
          "TLG_IT_ITEM_PK",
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
          this.$refs.grdDetail2.loadData();
        } else if (type === "update") {
          //update parent pk  all row
          let newPK = this.masterData.PK;
          this.$refs.grdDetail1.setValueColumnIfNull(
            "TLG_PR_PROD_SPLIT_M_PK",
            newPK
          );
          this.$refs.grdDetail2.setValueColumnIfNull(
            "TLG_PR_PROD_SPLIT_M_PK",
            newPK
          );
          this.$refs.grdDetail1.saveData();
          this.$refs.grdDetail2.saveData();
        } else if (type === "delete") {
          this.onClearMasterData();
        }
      }
    },
    onPrint(val) {},

    onClearMasterData() {
      try {
        this.masterData._rowstatus = "";
        this.masterData.PK = "";
        this.masterData.SLIP_NO = "";
        this.masterData.STATUS = "";
        this.masterData.STATUS_NM = "";
        this.masterData.RO_NO = "";
        this.masterData.TLG_IN_STORAGE_PK = "";
        this.masterData.TLG_WMS_LOCATION_PK = "";
        this.masterData.TLG_IT_ITEM_PK = "";
        this.masterData.DESCRIPTION = "";

        this.$refs.grdDetail1.Clear();
        this.$refs.grdDetail2.Clear();
        this.isNoAllowEdit = false;
      } catch (error) {}
    },

    detailAddNew() {
      this.onClearMasterData();
    },
    ondetailSave() {
      let me = this;
      this.masterData.STATUS_NM = "saving....";
      setTimeout(function () {
        me.detailSave();
      }, 1000);
    },

    detailSave() {
      let maxQty = 0;

      this.$refs.grdDetail1.getDataSource().forEach((row1) => {
        maxQty += row1.QTY;
      });

      let sumQty = 0;
      this.$refs.grdDetail2.getDataSource().forEach((row2) => {
        if (row2._rowstatus !== "d") {
          sumQty += row2.QTY;
        }
      });

      if (sumQty == maxQty) {
        // SAVE MASTER/ SAVE DETAIL 1 / SAVE DETAIL 2
        this.onControl("update");
      } else {
        if (sumQty > maxQty) {
          this.$refs.alertDialog.showAlert(
            "warning",
            "warning",
            this.$t("sum_qty_new_pallet") +
              " : " +
              sumQty +
              "  " +
              this.$t("qty_old_pallet") +
              " : " +
              maxQty
          );
        } else {
          this.palletsAddNew(true);
          this.onControl("update");
        }

        return;
      }
    },
    detailComfirm() {
      this.$refs.confirmDialog3.dialogIsShow = true;
    },
    detailCancel() {
      this.$refs.confirmDialog4.dialogIsShow = true;
    },
    detailDelete() {
      this.$refs.confirmDialog.dialogIsShow = true;
    },

    async onCONFIRM() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS40101_CONFIRM",
        para: ["CONFIRM", this.masterData.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success", "success", "", 5000);
        this.onControl();
      }
    },

    async onCANCEL() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS40101_CONFIRM",
        para: ["CANCEL", this.masterData.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.onControl();
      }
    },

    onDelete() {
      this.onControl("delete");
    },

    showStock() {
      this.checkAllowEdit();

      if (this.isNoAllowEdit != true) {
        this.$refs.stock.show();
        this.$nextTick(() => {
          try {
            this.$refs.grdStock.Clear();
          } catch (error) {}
        });
      }
    },
    palletCellDblClickData(data) {
      this.$refs.stock.hide();
      this.stockClose(true);
    },
    stockClose(val) {
      if (val == true) {
        if (this.$refs.grdStock.getSelectRowsData().length > 0) {
          let self = this;
          let mesg = "";
          let count = 0;

          this.$refs.grdStock.getSelectRowsData().forEach((entry) => {
            let idx = self.$refs.grdDetail1
              .getDataSource()
              .findIndex((d) => d["PALLET_NO"] == entry.PALLET_NO);
            if (idx >= 0) {
              count = count + 1;
              mesg = mesg + " - " + entry.PALLET_NO;
            } else {
              this.masterData.STATUS = 0;
              this.masterData.STATUS_NM = this.$t("creating...");
              this.masterData.RO_NO = entry.RO_NO;
              this.masterData.TLG_IN_STORAGE_PK = entry.TLG_IN_STORAGE_PK;
              this.masterData.TLG_WMS_LOCATION_PK = entry.TLG_WMS_LOCATION_PK;
              this.masterData.TLG_IT_ITEM_PK = entry.TLG_IT_ITEM_PK;
              //this.masterData.DESCRIPTION

              entry._rowstatus = "i";
              self.$refs.grdDetail1.addRowStruct(entry);
            }
          });
          this.itemsCount = self.$refs.grdDetail1.getDataSource().length;
          this.stockStorageName = "";
          this.stockLocID = "";
          this.palletNo = "";
          this.$refs.grdStock.Clear();
          if (count > 0) {
            this.$refs.alertDialog.showAlert(
              "warning",
              "warning",
              this.$t("can_not_add_item") + " : (" + count + ") " + mesg
            );
          }
        }

        this.checkAllowEdit();
      }
    },

    checkAllowEdit() {
      try {
        if (this.$refs.grdDetail1.getDataSource().length > 0) {
          this.isNoAllowEdit = true;
        } else {
          this.isNoAllowEdit = false;
        }
      } catch {
        this.isNoAllowEdit = false;
      }
    },

    palletsAddNew(endrow = false) {
      let maxQty = 0;
      let rowTem = null;
      this.$refs.grdDetail1.getDataSource().forEach((row1) => {
        maxQty += row1.QTY;
        rowTem = Object.assign({}, row1);
      });

      let sumQty = 0;
      this.$refs.grdDetail2.getDataSource().forEach((row2) => {
        if (row2._rowstatus !== "d") {
          sumQty += row2.QTY;
        }
      });

      if (maxQty > sumQty) {
        if (rowTem != null) {
          //rowTem.PARENT_PALLET_NO = _.cloneDeep(rowTem.PALLET_NO);
          rowTem.PARENT_PALLET_NO = rowTem.PALLET_NO;
          rowTem.PALLET_NO = "";
          rowTem.PK = this.$refs.grdDetail2.getDataSource().length + 1;
          rowTem.QTY = endrow == true ? maxQty - sumQty : 1;
          rowTem.TOTAL_WEIGHT = rowTem.WEIGHT_UNIT;
          rowTem._rowstatus = "i";
          delete rowTem.UNIQUEID;
          this.$refs.grdDetail2.addRowStruct(rowTem);
        }
      }
    },
    palletsDelete() {
      this.$refs.grdDetail2.deleteRows();
    },
    async onPrintPallet() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS40101_1_NOCACHE",
        para: [this.txtMasterPK,this.lstStorageTypeM,this.txtPalletNo],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success","Information",this.$t("success"));
      }
    },
     OncellClickGridLeft(e) {
      this.txtMasterPK = e.data.PK;
      this.txtPalletNo = e.data.PALLET_NO;
      
    },
  },
};
</script>