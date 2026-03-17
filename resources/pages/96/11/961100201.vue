<template>
  <DefaultLayout ref="masterLayout" :title-detail="$t('Asset Entry')" @onHideDetail="$refs.grdMaster.loadData()">
    <template v-slot:masterAction>
      <v-row :disabled="isProcessing">
        <v-spacer></v-spacer>
        <BaseButton icon_type="add_new" :btn_text="$t('add_new')" @onclick="masterData.PK = ''" />
        <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onControl('delete')" />

        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onControl('update')" />

        <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="onClickReport()" />
      </v-row>
    </template>

    <template v-slot:masterFillter>
      <v-row :disabled="isProcessing">
        <Col16Layout>
          <BaseInput v-model="masterData.ITEM_CODE" :label="$t('item_code')" readonly>
          </BaseInput>
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="masterData.ITEM_NAME" :label="$t('item')" @click="linkFunction" readonly>
            <template v-slot:append>
              <BaseButton icon_type="find" onlyIcon @onclick="linkFunction" v-show="!(masterData.PK > 0)" />
            </template>
          </BaseInput>
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="masterData.ASSET_CODE" :label="$t('asset_code')" readonly>
          </BaseInput>
        </Col16Layout>
        <Col16Layout>
          <BaseInput v-model="masterData.ASSET_NAME" :label="$t('asset')">
          </BaseInput>
        </Col16Layout>
        <Col16Layout>
          <BaseSelect :label="$t('type')" v-model="masterData.TLG_MA_ASSET_TYPE_PK" :lstData="lstAssetType"
            item-text="NAME" item-value="CODE" :text_all="$t('-')" />
        </Col16Layout>
        <Col16Layout>
          <BaseSelect :label="$t('label')" v-model="masterData.LABEL_YN" :lstData="lstLabelYN" item-text="NAME"
            item-value="CODE" :text_all="$t('-')" />
        </Col16Layout>
      </v-row>
    </template>

    <template v-slot:masterBody>
      <BaseTabs>
        <BaseTab :name="$t('basic_info')">
          <v-row :disabled="isProcessing">
            <Col26Layout>
              <BaseInput v-model="masterData.ASSET_AMOUNT" :label="$t('asset_amt')" number>
              </BaseInput>
            </Col26Layout>
            <Col26Layout>
              <BaseInput v-model="masterData.DOC_AMOUNT" :label="$t('doc_amount')" number>
              </BaseInput>
            </Col26Layout>
            <Col16Layout>
              <BaseSelect :label="$t('ccy')" v-model="masterData.CCY" :lstData="lstCCY" item-text="NAME"
                item-value="CODE" :text_all="$t('-')" />
            </Col16Layout>
            <Col16Layout>
              <BaseInput v-model="masterData.EX_RATE" :label="$t('doc_amount')" number>
              </BaseInput>
            </Col16Layout>
            <Col26Layout>
              <BaseDatePicker v-model="masterData.BUY_DATE" :label="$t('buy_date')" />
            </Col26Layout>
            <Col26Layout>
              <BaseDatePicker v-model="masterData.START_DATE" :label="$t('start_date')" />
            </Col26Layout>
            <Col26Layout>
              <BaseDatePicker v-model="masterData.END_DATE" :label="$t('end_date')" />
            </Col26Layout>
          </v-row>
          <v-row :disabled="isProcessing">
            <Col36Layout>
              <BaseInput v-model="masterData.INNIT_TAC_ABPL_NM" :label="$t('start_project')" @click="linkProject"
                readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="linkProject" />
                </template>
              </BaseInput>
            </Col36Layout>
            <Col36Layout>
              <BaseInput v-model="masterData.INNIT_LOCATION_NM" :label="$t('start_location')" @click="linkLocation"
                readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="linkLocation" />
                </template>
              </BaseInput>
            </Col36Layout>
            <Col36Layout>
              <BaseInput v-model="masterData.INNIT_TLG_PO_DEPT_NM" :label="$t('start_dept')" @click="linkDept" readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="linkDept" />
                </template>
              </BaseInput>
            </Col36Layout>
            <Col36Layout>
              <BaseInput v-model="masterData.INNIT_CHARGER_NM" :label="$t('start_charger')" @click="linkCharger"
                readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="linkCharger" />
                </template>
              </BaseInput>
            </Col36Layout>
          </v-row>

          <v-row :disabled="isProcessing">
            <Col36Layout>
              <BaseInput v-model="masterData.TAC_ABPL_NM" :label="$t('cur_project')" readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="linkProject" />
                </template>
              </BaseInput>
            </Col36Layout>
            <Col36Layout>
              <BaseInput v-model="masterData.LOCATION_NM" :label="$t('cur_location')" readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="linkLocation" />
                </template>
              </BaseInput>
            </Col36Layout>
            <Col36Layout>
              <BaseInput v-model="masterData.TLG_PO_DEPT_NM" :label="$t('cur_dept')" readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="linkDept" />
                </template>
              </BaseInput>
            </Col36Layout>
            <Col36Layout>
              <BaseInput v-model="masterData.CHARGER_NM" :label="$t('cur_charger')" readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="linkCurCharger" />
                </template>
              </BaseInput>
            </Col36Layout>
          </v-row>

          <v-row :disabled="isProcessing">
            <v-col>
              <BaseInput v-model="masterData.DESCRIPTION" :label="$t('DESCRIPTION')" />
            </v-col>
          </v-row>
          <v-row :disabled="isProcessing">
            <v-spacer></v-spacer>

            <BaseButton icon_type="add_new" :btn_text="$t('part')" @onclick="tab1addPart" />

            <BaseButton icon_type="add_new" :btn_text="$t('add_new')" @onclick="$refs.grdTab1.addRow()" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="$refs.grdTab1.deleteRows()" />
          </v-row>
          <v-row :disabled="isProcessing">
            <v-col>
              <DataGridView ref="grdTab1" :header="[
    { dataField: 'SEQ', caption: $t('SEQ'), },
    { dataField: 'PART_CODE', caption: $t('PART_CODE'), },
    { dataField: 'PART_NAME', caption: $t('PART_NAME'), },
    { dataField: 'UOM', caption: $t('UOM'), lookup: { valueExpr: 'CODE', displayExpr: 'NAME', dataSource: lstUOM, }, },
    { dataField: 'NAME_1', caption: $t('NAME_1'), },
    { dataField: 'NAME_2', caption: $t('NAME_2'), },
    { dataField: 'QTY', caption: $t('QTY'), },
    { dataField: 'TR_AMT', caption: $t('TR_AMT'), },
    { dataField: 'CCY', caption: $t('CCY'), },
    { dataField: 'EX_RATE', caption: $t('EX_RATE'), },
    { dataField: 'ITEM_AMOUNT', caption: $t('ITEM_AMOUNT'), },
    { dataField: 'REMARK', caption: $t('REMARK'), },
    { dataField: 'PK', caption: $t('PK'), visible: false, },
    { dataField: 'TLG_MA_ASSET_PK', caption: $t('PK'), visible: false, },
    { dataField: 'PARENT_PK', caption: $t('PK'), visible: false, },
  ]" sel_procedure="lg_sel_961100201_2_NOCACHE" :filter_paras="[masterData.PK]" upd_procedure="LG_UPD_961100201_2"
                :update_paras="[
    'PK', 'TLG_MA_ASSET_PK', 'SEQ', 'PART_CODE', 'PART_NAME', 'UOM', 'NAME_1', 'NAME_2', 'QTY', 'TR_AMT', 'CCY', 'EX_RATE', 'ITEM_AMOUNT', 'REMARK', 'PARENT_PK'
  ]" :max_height="150" @is_process="isProcessing = $event" />
            </v-col>
          </v-row>
        </BaseTab>
        <BaseTab :name="$t('other_info')">
          <v-row>
            <Col16Layout>
              <BaseInput v-model="masterData.ACC_SLIP_NO" :label="$t('acc_slip_no')"></BaseInput>
            </Col16Layout>
            <Col16Layout>
              <BaseDatePicker v-model="masterData.ACC_SLIP_DATE" :label="$t('acc_slip_dt')"></BaseDatePicker>
            </Col16Layout>

            <Col16Layout>
              <BaseInput v-model="masterData.DOC_NO" :label="$t('declare_no')"></BaseInput>
            </Col16Layout>
            <Col16Layout>
              <BaseDatePicker v-model="masterData.DOC_DATE" :label="$t('declare_dt')"></BaseDatePicker>
            </Col16Layout>

            <Col16Layout>
              <BaseInput v-model="masterData.INVOICE_NO" :label="$t('invoice_no')"></BaseInput>
            </Col16Layout>
            <Col16Layout>
              <BaseDatePicker v-model="masterData.INVOICE_DATE" :label="$t('invoice_dt')"></BaseDatePicker>
            </Col16Layout>
            <Col16Layout>
              <BaseInput v-model="masterData.UOM" :label="$t('uom')" readonly></BaseInput>
            </Col16Layout>
            <Col16Layout>
              <BaseSelect :label="$t('po_type')" v-model="masterData.PO_TYPE" :lstData="lstPoType" item-text="NAME"
                item-value="CODE" :text_all="$t('-')" />
            </Col16Layout>
            <Col16Layout>
              <v-checkbox v-model="masterData.PMS_YN" :label="$t('pms_yn')" true-value="Y" false-value="N"
                hide-details></v-checkbox>
            </Col16Layout>
            <Col16Layout>
              <v-checkbox v-model="masterData.DEPR_SD_YN" :label="$t('depr_yn')" true-value="Y" false-value="N"
                hide-details></v-checkbox>
            </Col16Layout>
          </v-row>
          <v-row>
            <Col16Layout>
              <BaseDatePicker v-model="masterData.DEPR_DT" :label="$t('depreciation_dt')"></BaseDatePicker>
            </Col16Layout>
            <Col16Layout>
              <BaseSelect :label="$t('depr_mothod')" v-model="masterData.DEPR_METHOD" :lstData="lstMethod"
                item-text="NAME" item-value="CODE" :text_all="$t('-')" />
            </Col16Layout>
            <Col16Layout>
              <BaseInput v-model="masterData.LIFE_MONTHS" :label="$t('life_months')" number></BaseInput>
            </Col16Layout>
            <Col16Layout>
              <BaseInput v-model="masterData.BEGIN_DEPR_AMT" :label="$t('begin_depre_accum')" number></BaseInput>
            </Col16Layout>
            <Col16Layout>
              <BaseInput v-model="masterData.BEGIN_DEPR_MONTHS" :label="$t('begin_depre_month')" number></BaseInput>
            </Col16Layout>
            <Col16Layout>
              <BaseDatePicker v-model="masterData.DEPR_SYS_DT" :label="$t('start_dt')"></BaseDatePicker>
            </Col16Layout>
          </v-row>
          <v-row>
            <Col14Layout>
              <BaseInput v-model="masterData.EXP_ACC_NM1" :label="$t('exp_acc_1')" @click="linkExpAcc(1)" readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="linkExpAcc(1)" />
                </template>
              </BaseInput>
            </Col14Layout>
            <Col14Layout>
              <BaseInput v-model="masterData.EXP_ACC_NM2" :label="$t('exp_acc_2')" @click="linkExpAcc(2)" readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="linkExpAcc(2)" />
                </template>
              </BaseInput>
            </Col14Layout>
            <Col14Layout>
              <BaseInput v-model="masterData.EXP_ACC_NM3" :label="$t('exp_acc_3')" @click="linkExpAcc(3)" readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="linkExpAcc(3)" />
                </template>
              </BaseInput>
            </Col14Layout>
            <Col14Layout>
              <BaseInput v-model="masterData.EXP_ACC_NM4" :label="$t('exp_acc_4')" @click="linkExpAcc(4)" readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="linkExpAcc(4)" />
                </template>
              </BaseInput>
            </Col14Layout>
            <Col14Layout>
              <BaseInput v-model="masterData.ASSET_ACC_NM" :label="$t('asset_acc')" @click="linkExpAcc(5)" readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="linkExpAcc(5)" />
                </template>
              </BaseInput>
            </Col14Layout>
            <Col14Layout>
              <BaseInput v-model="masterData.DEPR_ACC_NM" :label="$t('depr_Acc ')" @click="linkExpAcc(6)" readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="linkExpAcc(6)" />
                </template>
              </BaseInput>
            </Col14Layout>
            <Col14Layout>
              <BaseInput v-model="masterData.F_NAME_01" :label="$t('f_name_01 ')">
              </BaseInput>
            </Col14Layout>
            <Col14Layout>
              <BaseInput v-model="masterData.F_NAME_02" :label="$t('f_name_02 ')">
              </BaseInput>
            </Col14Layout>
            <Col14Layout>
              <BaseInput v-model="masterData.SUPPLIER_NAME" :label="$t('supplier')" @click="linkSupplier(7)" readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="linkSupplier(7)" />
                </template>
              </BaseInput>
            </Col14Layout>
            <Col14Layout>
              <BaseInput v-model="masterData.BRAND" :label="$t('brand')">
              </BaseInput>
            </Col14Layout>
            <Col14Layout>
              <BaseInput v-model="masterData.ASSET_MODEL" :label="$t('model')">
              </BaseInput>
            </Col14Layout>
            <Col14Layout>
              <BaseInput v-model="masterData.ASSET_SERIAL_NUMBER" :label="$t('s_n')">
              </BaseInput>
            </Col14Layout>
            <Col14Layout>
              <BaseInput v-model="masterData.PARTNER_NAME" :label="$t('warr_partner')" @click="linkSupplier(8)"
                readonly>
                <template v-slot:append>
                  <BaseButton icon_type="find" onlyIcon @onclick="linkSupplier(8)" />
                </template>
              </BaseInput>
            </Col14Layout>
            <Col14Layout>
              <BaseDatePicker v-model="masterData.WARRANTY_FR_DT" :label="$t('warranty_from_dt')"></BaseDatePicker>
            </Col14Layout>
            <Col14Layout>
              <BaseDatePicker v-model="masterData.WARRANTY_TO_DT" :label="$t('warranty_to_dt')"></BaseDatePicker>
            </Col14Layout>
            <Col14Layout>
              <BaseDatePicker v-model="masterData.ASSET_CHECKING_DATE" :label="$t('check_dt')"></BaseDatePicker>
            </Col14Layout>
            <Col14Layout>
              <BaseSelect :label="$t('category')" v-model="masterData.DEPR_METHOD" :lstData="lstCategory"
                item-text="NAME" item-value="CODE" :text_all="$t('-')" />
            </Col14Layout>
            <Col24Layout>
              <BaseInput v-model="masterData.ASSET_DES" :label="$t('remark')" />
            </Col24Layout>
          </v-row>
        </BaseTab>
        <BaseTab :name="$t('maintance_shedue')">
          <v-row :disabled="isProcessing">
            <v-spacer></v-spacer>
            <BaseButton icon_type="add_new" :btn_text="$t('add_new')" @onclick="masterAddNew" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="$refs.grdTab3.deleteRows()" />
          </v-row>
          <v-row :disabled="isProcessing">
            <v-col>
              <DataGridView ref="grdTab3" :header="[
    { dataField: 'PROCESS_ID', caption: $t('process_id'), },
    { dataField: 'PROCESS_NAME', caption: $t('process_name'), },
    { dataField: 'LAST_DATE', caption: $t('last_date'), dataType: 'date', },
    { dataField: 'NEXT_DATE', caption: $t('last_date'), dataType: 'date', },
    { dataField: 'USE_YN', caption: $t('USE'), dataType: 'checkbox', },
    { dataField: 'M_TYPE', caption: $t('M_TYPE'), },
    { dataField: 'M_VALUE', caption: $t('M_VALUE'), },
    { dataField: 'PK', caption: $t('PK'), visible: false, },
    { dataField: 'TLG_MA_ASSET_PK', caption: $t('PK'), visible: false, },
    { dataField: 'TLG_MA_PROCESS_PK', caption: $t('PK'), visible: false, },
  ]" sel_procedure="lg_sel_961100201_3_NOCACHE" :filter_paras="[masterData.PK]" upd_procedure="LG_UPD_961100201_3"
                :update_paras="[
    'PK', 'TLG_MA_ASSET_PK', 'TLG_MA_PROCESS_PK', 'LAST_DATE', 'NEXT_DATE', 'USE_YN', 'M_TYPE', 'M_VALUE'
  ]" :max_height="150" @is_process="isProcessing = $event" />
            </v-col>
          </v-row>
        </BaseTab>
        <BaseTab :name="$t('mapping')">
          <!-- <v-row :disabled="isProcessing">
          <v-spacer></v-spacer>
          <BaseButton icon_type="add_new" :btn_text="$t('add_new')" @onclick="tab4AddNew" />
          <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="$refs.grdTab4.deleteRows()" />
        </v-row> -->
          <v-row :disabled="isProcessing">
            <v-col>
              <DataGridView ref="grdTab4" :header="[
    { dataField: 'NO', caption: $t('no'), },
    { dataField: 'TRANSACTION', caption: $t('transaction'), },
    { dataField: 'MONTH', caption: $t('MONTH'), },
    { dataField: 'AUTO_UPDATE_YN', caption: $t('auto_update'), },
    { dataField: 'REMARK', caption: $t('REMARK'), },
    { dataField: 'PK', caption: $t('PK'), visible: false, },
    { dataField: 'TLG_MA_ASSET_PK', caption: $t('PK'), visible: false, },
  ]" sel_procedure="lg_sel_961100201_4_NOCACHE" :filter_paras="[masterData.PK]" upd_procedure="LG_UPD_961100201_4"
                :update_paras="[
    'PK', 'TLG_MA_ASSET_PK', 'NO', 'TRANSACTION', 'AUTO_UPDATE_YN', 'REMARK', 'M_TYPE', 'M_VALUE'
  ]" :max_height="150" @is_process="isProcessing = $event" />
            </v-col>
          </v-row>
        </BaseTab>
        <BaseTab :name="$t('depreciation_history')">
          <v-row :disabled="isProcessing">
            <v-col>
              <DataGridView ref="grdTab5" :header="[
    { dataField: 'MONTH', caption: $t('MONTH'), allowEditing: false, },
    { dataField: 'DAYS', caption: $t('DAYS'), allowEditing: false, },
    { dataField: 'ORIGINAL_AMT_VND', caption: $t('ORIGINAL_AMT_VND'), allowEditing: false, },
    { dataField: 'ORIGINAL_AMT_USD', caption: $t('ORIGINAL_AMT_USD'), allowEditing: false, },
    { dataField: 'MONTHS_OF_LIFE', caption: $t('MONTHS_OF_LIFE'), allowEditing: false, },
    { dataField: 'MONTHLY_DEPR_VND', caption: $t('MONTHLY_DEPR_VND'), allowEditing: false, },
    { dataField: 'MONTHLY_DEPR_USD', caption: $t('MONTHLY_DEPR_USD'), allowEditing: false, },
    { dataField: 'DAILY_VND', caption: $t('DAILY_VND'), allowEditing: false, },
    { dataField: 'DAILY_USD', caption: $t('DAILY_USD'), allowEditing: false, },
    { dataField: 'DEPR_AMT_VND', caption: $t('DEPR_AMT_VND'), allowEditing: false, },
    { dataField: 'DEPR_AMT_USD', caption: $t('DEPR_AMT_USD'), allowEditing: false, },
    { dataField: 'INCREASE_VND', caption: $t('INCREASE_VND'), allowEditing: false, },
    { dataField: 'INCREASE_USD', caption: $t('INCREASE_USD'), allowEditing: false, },
    { dataField: 'DECREASE_VND', caption: $t('DECREASE_VND'), allowEditing: false, },
    { dataField: 'DECREASE_USD', caption: $t('DECREASE_USD'), allowEditing: false, },
    { dataField: 'DEPR_ACCUM_VND', caption: $t('DEPR_ACCUM_VND'), allowEditing: false, },
    { dataField: 'DEPR_ACCUM_USD', caption: $t('DEPR_ACCUM_USD'), allowEditing: false, },
    { dataField: 'REMAIN_VND', caption: $t('REMAIN_VND'), allowEditing: false, },
    { dataField: 'REMAIN_USD', caption: $t('REMAIN_USD'), allowEditing: false, },
    { dataField: 'LOCATION', caption: $t('LOCATION'), allowEditing: false, },
    { dataField: 'PROJECT', caption: $t('PROJECT'), allowEditing: false, },
    { dataField: 'DEPARTMENT', caption: $t('DEPARTMENT'), allowEditing: false, },
    { dataField: 'CHARGER', caption: $t('CHARGER_SUPPLIER'), allowEditing: false, },
    { dataField: 'REMARK', caption: $t('REMARK'), allowEditing: false, },
    { dataField: 'PK', caption: $t('PK'), visible: false, },
    { dataField: 'TLG_MA_ASSET_PK', caption: $t('PK'), visible: false, },
  ]" sel_procedure="lg_sel_961100201_5_NOCACHE" :filter_paras="[masterData.PK]" :max_height="150"
                @is_process="isProcessing = $event" />
            </v-col>
          </v-row>
        </BaseTab>
      </BaseTabs>
    </template>

    <DynamicDialog ref="refDynamicDialog" :companyPK="user.TCO_COMPANY_PK" :header="dynamicHeader"
      :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure"
      :moreParas="moreParas" :dialogKey="dialogKey" :autoSearch="autoSearch" @returnData="callBackDynamicDialog"
      :multiSelectMode="multiSelectMode"></DynamicDialog>
  </DefaultLayout>
</template>

<script>
import DefaultLayout from "@/components/control/DefaultLayout";
import Col14Layout from "@/components/control/Col14Layout";
import Col24Layout from "@/components/control/Col24Layout";
import Col16Layout from "@/components/control/Col16Layout";
import Col26Layout from "@/components/control/Col26Layout";
import Col36Layout from "@/components/control/Col36Layout";
import AlertDialog from "@/components/dialog/AlertDialog";
import BaseTabs from "@/components/control/BaseTabs";
import BaseTab from "@/components/control/BaseTab";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";

export default {
  layout: "default",
  middleware: "user",
  components: {
    DefaultLayout,
    Col14Layout,
    Col24Layout,
    Col16Layout,
    Col26Layout,
    Col36Layout,
    AlertDialog,
    BaseTabs,
    BaseTab,
    ConfirmDialog,
    DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
  },

  props: ["value"],

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  watch: {
    value(val) {
      if (this.isProcessing == true) {
        return;
      }

      if (val != this.masterData.PK) {
        if (this.loadInfo != true) {
          this.tempPK = val;
          return;
        }
        this.masterData.PK = val;
      }
    },
    "masterData.PK"(val) {
      this.onControl();
      if (val != this.value) {
        //this.$emit("input", this.masterData.PK);
      }
    },
  },

  mounted() {
    this.loadDataInfo();
  },

  data: () => ({
    tempPK: "",
    loadInfo: false,

    masterData: {
      _rowstatus: "",
      PK: "",
      ASSET_NAME: "",
      ASSET_CODE: "",
      TLG_IT_ITEM_PK: "",
      ITEM_CODE: "",
      ITEM_NAME: "",
      ASSET_AMOUNT: "",
      DOC_AMOUNT: "",
      CCY: "",
      EX_RATE: "",
      BUY_DATE: "",
      START_DATE: "",
      END_DATE: "",
      INNIT_TAC_ABPL_PK: "",
      INNIT_TAC_ABPL_NM: "",
      INNIT_LOCATION_CODE: "",
      INNIT_LOCATION_NM: "",
      INNIT_TLG_PO_DEPT_PK: "",
      INNIT_TLG_PO_DEPT_NM: "",
      INNIT_CHARGER_PK: "",
      INNIT_CHARGER_NM: "",

      TAC_ABPL_PK: "",
      TAC_ABPL_NM: "",
      LOCATION_CODE: "",
      LOCATION_NM: "",
      TLG_PO_DEPT_PK: "",
      TLG_PO_DEPT_NM: "",
      CHARGER_PK: "",
      CHARGER_NM: "",
      DESCRIPTION: "",

      ACC_SLIP_NO: "",
      ACC_SLIP_DATE: "",
      DOC_NO: "",
      DOC_DATE: "",

      INVOICE_NO: "",
      INVOICE_DATE: "",
      PO_TYPE: "",
      UOM: "",
      PMS_YN: "N",
      DEPR_SD_YN: "N",

      DEPR_DT: "",
      DEPR_METHOD: "",
      LIFE_MONTHS: "",
      BEGIN_DEPR_AMT: "",
      BEGIN_DEPR_MONTHS: "",
      DEPR_SYS_DT: "",

      EXP_ACC_CODE1: "",
      EXP_ACC_NM1: "",
      EXP_ACC_CODE2: "",
      EXP_ACC_NM2: "",
      EXP_ACC_CODE3: "",
      EXP_ACC_NM3: "",
      EXP_ACC_CODE4: "",
      EXP_ACC_NM4: "",
      ASSET_ACC_NM: "",
      ASSET_ACC_CODE: "",
      DEPR_ACC_NM: "",
      DEPR_ACC_CODE: "",
      F_NAME_01: "",
      F_NAME_02: "",

      SUPPLIER_PK: "",
      SUPPLIER_ID: "",
      SUPPLIER_NAME: "",

      BRAND: "",
      ASSET_MODEL: "",
      ASSET_SERIAL_NUMBER: "",

      PARTNER_PK: "",
      PARTNER_ID: "",
      PARTNER_NAME: "",

      WARRANTY_FR_DT: "",
      WARRANTY_TO_DT: "",
      ASSET_CHECKING_DATE: "",
      ASSET_CATEGORY: "",
      ASSET_DES: "",
      TLG_MA_ASSET_TYPE_PK: "",
      LABEL_YN: "N",
    },

    lstAssetType: [],
    lstCCY: [],
    lstTACABPL: [],
    lstLocation: [],
    lstPoType: [],
    lstMethod: [],
    lstCategory: [],

    lstUOM: [],

    labelYN: null,
    lstLabelYN: [],

    dynamicHeader: [],
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
    procedure: "",
    multiSelectMode: false,
    moreParas: null,
    dialogKey: -1,
    multiSelectMode: false,
    autoSearch: true,
  }),

  methods: {
    async loadDataInfo() {
      //load info
      this.loadListUOM();
      this.getListCodes();
      this.loadInfo = true;
      this.masterData.PK = this.tempPK;
    },

    async loadListUOM() {
      this.isProcessing = true;
      let param = [this.fCompanyPK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_961100201_UOM",
        para: param,
      };
      this.lstUOM = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2(
        ["CURENCY", "LGPR1050", "LGPO2001", "ASSETCAT", "DEPRMETHOD"],
        this.user.TCO_COMPANY_PK
      );
      this.lstCCY = lstCommoncode[0];
      this.lstAssetType = lstCommoncode[1];
      this.lstPoType = lstCommoncode[2];
      this.lstCategory = lstCommoncode[3];
      this.lstMethod = lstCommoncode[4];
    },

    linkProject() {
      this.dynamicHeader = [{
        dataField: "CODE",
        caption: this.$t("code", "common"),
      },
      {
        dataField: "NAME",
        caption: this.$t("name", "common"),
      },
      ];

      this.dialogTitle = this.$t("project");
      this.codeLabel = this.$t("code");
      this.nameLabel = "name";
      this.procedure = "sp_sel_cost_center";
      this.moreParas = [];
      this.autoSearch = true;
      this.dialogKey = 16;
      this.multiSelectMode = false;
      this.$refs.refDynamicDialog.dialogIsShow = true;
    },

    linkLocation() {

    },

    linkCharger() {
      this.dynamicHeader = [{
        dataField: "CODE",
        caption: this.$t("charger_code", "common"),
      },
      {
        dataField: "NAME",
        caption: this.$t("charger_name", "common"),
      },
      ];

      this.dialogTitle = this.$t("charger");
      this.codeLabel = this.$t("company");
      this.nameLabel = "";
      this.procedure = "LG_SEL_961100201_EMP";
      this.moreParas = [];
      this.autoSearch = true;
      this.dialogKey = 12;
      this.multiSelectMode = false;
      this.$refs.refDynamicDialog.dialogIsShow = true;
    },

    linkCurCharger() {
      this.dynamicHeader = [{
        dataField: "CODE",
        caption: this.$t("charger_code", "common"),
      },
      {
        dataField: "NAME",
        caption: this.$t("charger_name", "common"),
      },
      ];

      this.dialogTitle = this.$t("charger");
      this.codeLabel = this.$t("company");
      this.nameLabel = "";
      this.procedure = "LG_SEL_961100201_EMP";
      this.moreParas = [];
      this.autoSearch = true;
      this.dialogKey = 17;
      this.multiSelectMode = false;
      this.$refs.refDynamicDialog.dialogIsShow = true;
    },

    linkDept() {
      this.dynamicHeader = [{
        dataField: "CODE",
        caption: this.$t("depr_code", "common"),
      },
      {
        dataField: "NAME",
        caption: this.$t("depr_name", "common"),
      },
      ];

      this.dialogTitle = this.$t("depr");
      this.codeLabel = this.$t("company");
      this.nameLabel = "";
      this.procedure = "LG_SEL_961100201_DEPR";
      this.moreParas = [];
      this.autoSearch = true;
      this.dialogKey = 11;
      this.multiSelectMode = false;
      this.$refs.refDynamicDialog.dialogIsShow = true;
    },

    linkSupplier(key) {
      this.dynamicHeader = [{
        dataField: "CODE",
        caption: this.$t("supplier_id", "common"),
      },
      {
        dataField: "NAME",
        caption: this.$t("supplier_name", "common"),
      },
      ];

      this.dialogTitle = this.$t("supplier");
      this.codeLabel = this.$t("supplier_group");
      this.nameLabel = "";
      this.procedure = "LG_SEL_961100201_PARTNET";
      this.moreParas = [];
      this.autoSearch = true;
      this.dialogKey = key;
      this.multiSelectMode = false;
      this.$refs.refDynamicDialog.dialogIsShow = true;
    },

    linkExpAcc(key) {
      this.dynamicHeader = [{
        dataField: "CODE",
        caption: this.$t("code", "common"),
      },
      {
        dataField: "NAME",
        caption: this.$t("name", "common"),
      },
      ];

      this.dialogTitle = this.$t("Exp_ACC") + key;
      this.codeLabel = this.$t("item group");
      this.nameLabel = "";
      this.procedure = "LG_SEL_961100201_EX_ACC";
      this.moreParas = [];
      this.autoSearch = true;
      this.dialogKey = key;
      this.multiSelectMode = false;
      this.$refs.refDynamicDialog.dialogIsShow = true;
    },

    linkFunction() {
      this.dynamicHeader = [{
        dataField: "CODE",
        caption: this.$t("code", "common"),
      },
      {
        dataField: "NAME",
        caption: this.$t("name", "common"),
      },
      ];

      this.dialogTitle = this.$t("item group asset");
      this.codeLabel = this.$t("item group");
      this.nameLabel = "";
      this.procedure = "lg_sel_item_dialog";
      this.moreParas = [null, 90];
      this.autoSearch = true;
      this.dialogKey = -1;
      this.multiSelectMode = false;
      this.$refs.refDynamicDialog.dialogIsShow = true;
    },

    tab1addPart() {
      this.dynamicHeader = [{
        dataField: "ASSET_CODE",
        caption: this.$t("asset_code"),
      },
      {
        dataField: "ASSET_NAME",
        caption: this.$t("asset_name"),
      },
      {
        dataField: "CCY",
        caption: this.$t("CCY"),
      },
      {
        dataField: "ASSET_AMOUNT",
        caption: this.$t("ASSET_AMOUNT"),
      },
      {
        dataField: "DESCRIPTION",
        caption: this.$t("DESCRIPTION"),
      },
      ];

      this.dialogTitle = this.$t("asset");
      this.codeLabel = this.$t("asset_code");
      this.nameLabel = this.$t("asset_name");
      this.procedure = "lg_sel_961100201_ASSET_NOCACHE";
      this.moreParas = [];
      this.autoSearch = true;
      this.dialogKey = 13;
      this.multiSelectMode = true;
      this.$refs.refDynamicDialog.dialogIsShow = true;
    },

    masterAddNew() {
      this.dynamicHeader = [{
        dataField: "SEQ",
        caption: this.$t("SEQ"),
      },
      {
        dataField: "PROCESS_TYPE",
        caption: this.$t("PROCESS_TYPE"),
      },
      {
        dataField: "PROCESS_ID",
        caption: this.$t("PROCESS_ID"),
      },

      {
        dataField: "PROCESS_NAME",
        caption: this.$t("PROCESS_NAME"),
      },
      {
        dataField: "ST_AMOUNT",
        caption: this.$t("ST_AMOUNT"),
      },
      {
        dataField: "DESCRIPTION",
        caption: this.$t("DESCRIPTION"),
      },
      ];

      this.dialogTitle = this.$t("process");
      this.codeLabel = this.$t("process_id");
      this.nameLabel = this.$t("process_name");
      this.procedure = "lg_sel_961100201_PROC_NOCACHE";
      this.moreParas = [];
      this.autoSearch = true;
      this.dialogKey = 14;
      this.multiSelectMode = false;
      this.$refs.refDynamicDialog.dialogIsShow = true;
    },

    tab4AddNew() {
      // this.dynamicHeader = [
      //   {
      //     dataField: "SEQ",
      //     caption: this.$t("SEQ"),
      //   },
      //   {
      //     dataField: "PROCESS_TYPE",
      //     caption: this.$t("PROCESS_TYPE"),
      //   },
      //   {
      //     dataField: "PROCESS_ID",
      //     caption: this.$t("PROCESS_ID"),
      //   },
      //   {
      //     dataField: "PROCESS_NAME",
      //     caption: this.$t("PROCESS_NAME"),
      //   },
      //   {
      //     dataField: "ST_AMOUNT",
      //     caption: this.$t("ST_AMOUNT"),
      //   },
      //   {
      //     dataField: "DESCRIPTION",
      //     caption: this.$t("DESCRIPTION"),
      //   },
      // ];
      // this.dialogTitle = this.$t("mapping");
      // this.codeLabel = this.$t("mapping_id");
      // this.nameLabel = this.$t("mapping_name");
      // this.procedure = "";
      // this.moreParas = [];
      // this.autoSearch = true;
      // this.dialogKey = 15;
      // this.multiSelectMode = false;
      // this.$refs.refDynamicDialog.dialogIsShow = true;
    },

    callBackDynamicDialog(item, key) {
      switch (key) {
        case -1:
          this.masterData.ITEM_NAME = item.NAME;
          this.masterData.TLG_IT_ITEM_PK = item.PK;
          this.masterData.ITEM_CODE = item.CODE;
          break;
        case 1:
          this.masterData.EXP_ACC_CODE1 = item.CODE;
          this.masterData.EXP_ACC_NM1 = item.CODE + " * " + item.NAME;
          break;
        case 2:
          this.masterData.EXP_ACC_CODE2 = item.CODE;
          this.masterData.EXP_ACC_NM2 = item.CODE + " * " + item.NAME;
          break;
        case 3:
          this.masterData.EXP_ACC_CODE3 = item.CODE;
          this.masterData.EXP_ACC_NM3 = item.CODE + " * " + item.NAME;
          break;
        case 4:
          this.masterData.EXP_ACC_CODE4 = item.CODE;
          this.masterData.EXP_ACC_NM4 = item.CODE + " * " + item.NAME;
          break;
        case 5:
          this.masterData.ASSET_ACC_CODE = item.CODE;
          this.masterData.ASSET_ACC_NM = item.CODE + " * " + item.NAME;
          break;
        case 6:
          this.masterData.DEPR_ACC_CODE = item.CODE;
          this.masterData.DEPR_ACC_NM = item.CODE + " * " + item.NAME;
          break;
        case 7:
          this.masterData.SUPPLIER_PK = item.PK;
          this.masterData.SUPPLIER_ID = item.CODE;
          this.masterData.SUPPLIER_NAME = item.CODE + " * " + item.NAME;
          break;
        case 8:
          this.masterData.PARTNER_PK = item.PK;
          this.masterData.PARTNER_ID = item.CODE;
          this.masterData.PARTNER_NAME = item.CODE + " * " + item.NAME;
          break;

        case 11:
          this.masterData.INNIT_TLG_PO_DEPT_PK = item.PK;
          this.masterData.INNIT_TLG_PO_DEPT_NM = item.CODE + " * " + item.NAME;
          break;
        case 12:
          this.masterData.INNIT_CHARGER_PK = item.PK;
          this.masterData.INNIT_CHARGER_NM = item.CODE + " * " + item.NAME;
          break;

        case 13:
          var sefl = this;
          item.forEach((e) => {
            this.$refs.grdTab1.addRowStruct({
              SEQ: sefl.$refs.grdTab1.getDataSource().length + 1,
              PART_CODE: e.ASSET_CODE,
              PART_NAME: e.ASSET_NAME,
              TR_AMT: e.ASSET_AMOUNT,
              CCY: e.CCY,
              REMARK: e.DESCRIPTION,
              TLG_MA_ASSET_PK: e.PK,
              PK: "",
            });
          });

          break;

        case 14:
          var sefl = this;
          try {
            this.$refs.grdTab3.addRowStruct({
              PROCESS_ID: item.PROCESS_ID,
              PROCESS_NAME: item.PROCESS_NAME,
              M_TYPE: item.PROCESS_TYPE,
              TLG_MA_PROCESS_PK: item.PK,
              PK: "",
            });
          } catch (err) { }

          break;
        case 16:
          this.masterData.INNIT_TAC_ABPL_PK = item.PK;
          this.masterData.INNIT_TAC_ABPL_NM = item.CODE + " * " + item.NAME;
          break;

        case 17:
          this.masterData.CHARGER_PK = item.PK;
          this.masterData.CHARGER_NM = item.CODE + " * " + item.NAME;
          break;
        default:
        // code block
      }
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
        selpro: "LG_SEL_961100201_1_NOCACHE",
        updpro: "LG_UPD_961100201_1",
        para: [this.masterData.PK],
        elname: [
          "_rowstatus", "PK", "ASSET_NAME", "ASSET_CODE", "TLG_IT_ITEM_PK", "ITEM_CODE", "ITEM_NAME", "ASSET_AMOUNT", "DOC_AMOUNT", "CCY", "EX_RATE", "BUY_DATE", "START_DATE", "END_DATE", "INNIT_TAC_ABPL_PK", "INNIT_TAC_ABPL_NM", "INNIT_LOCATION_CODE", "INNIT_LOCATION_NM", "INNIT_TLG_PO_DEPT_PK", "INNIT_TLG_PO_DEPT_NM", "INNIT_CHARGER_PK", "INNIT_CHARGER_NM", "TAC_ABPL_PK", "TAC_ABPL_NM", "LOCATION_CODE", "LOCATION_NM", "TLG_PO_DEPT_PK", "TLG_PO_DEPT_NM", "CHARGER_PK", "CHARGER_NM", "DESCRIPTION", "ACC_SLIP_NO", "ACC_SLIP_DATE", "DOC_NO", "DOC_DATE", "INVOICE_NO", "INVOICE_DATE", "PO_TYPE", "UOM", "PMS_YN", "DEPR_SD_YN", "DEPR_DT", "DEPR_METHOD", "LIFE_MONTHS", "BEGIN_DEPR_AMT", "BEGIN_DEPR_MONTHS", "DEPR_SYS_DT", "EXP_ACC_CODE1", "EXP_ACC_NM1", "EXP_ACC_CODE2", "EXP_ACC_NM2", "EXP_ACC_CODE3", "EXP_ACC_NM3", "EXP_ACC_CODE4", "EXP_ACC_NM4", "ASSET_ACC_NM", "ASSET_ACC_CODE", "DEPR_ACC_NM", "DEPR_ACC_CODE", "F_NAME_01", "F_NAME_02", "SUPPLIER_PK", "SUPPLIER_ID", "SUPPLIER_NAME", "BRAND", "ASSET_MODEL", "ASSET_SERIAL_NUMBER", "PARTNER_PK", "PARTNER_ID", "PARTNER_NAME", "WARRANTY_FR_DT", "WARRANTY_TO_DT", "ASSET_CHECKING_DATE", "ASSET_CATEGORY", "ASSET_DES", "TLG_MA_ASSET_TYPE_PK", "LABEL_YN"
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
          this.$refs.grdTab1.loadData();
          this.$refs.grdTab3.loadData();
          this.$refs.grdTab4.loadData();
          this.$refs.grdTab5.loadData();
        } else if (type === "update") {
          //update parent pk  all row
          let newPK = this.masterData.PK;
          this.$refs.grdTab1.setValueColumnIfNull("PARENT_PK", newPK);
          this.$refs.grdTab1.saveData();
          this.$refs.grdTab3.setValueColumnIfNull("TLG_MA_ASSET_PK", newPK);
          this.$refs.grdTab3.saveData();
          this.$refs.grdTab4.setValueColumnIfNull("TLG_MA_ASSET_PK", newPK);
          this.$refs.grdTab4.saveData();
        } else if (type === "delete") {
          //update status   all row
          //this.$refs.grdStorage.saveData()
          this.masterData.PK = "";
          this.$refs.grdTab1.Clear();
          this.$refs.grdTab3.Clear();
          this.$refs.grdTab4.Clear();
          this.$refs.grdTab5.Clear();
        }
      }
    },

    async onClickReport() {
      let p_param = [this.masterData.PK];
      let doc = {};
      let report_path = "report/96/11/961100201_label_sticker.docx";
      let report_extension = ".docx";
      let report_name = "961100201_label_sticker_" + this.user.USER_ID + ".docx";

      doc = {
        KEY: "",
        proc: "lg_sel_961100201_1_NOCACHE",
        params: p_param,

      };

      if (!report_path) {
        this.showNotification("danger", this.$t("please_select_report"), "", 4000);
        return;
      }

      this.isProcessing = true;
      let res = null;
      if (report_extension === ".xlsx") {
        res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, excel: JSON.stringify(excel) } });
      } else {
        res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, doc: JSON.stringify(doc), reporttype: "word" } });
      }
      //console.log("report:" + report_name + "- result: " + res)
      if (res && res.size > 0) {
        this._ExcelSaveAs(res, report_name);
      } else {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
      this.isProcessing = false;
    },

  },
};
</script>

<style></style>
