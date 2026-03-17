<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-dialog id="outgoing_instruction" max-width="1500" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t("outgoing_instruction_entry") }}
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-text class="pa-0">
        <v-container>
          <v-card class="pa-2 pt-0" v-show="true">
            <v-row :disabled="isProcessing">
              <v-spacer></v-spacer>
              <v-col cols="2" class="text-right" style="color: red; padding: 0px 0px 0px 0px">
                <Label>{{ masterData.SLIP_STATUS }}</Label>
              </v-col>
              <v-spacer></v-spacer>
              <BaseButton icon_type="process" :btn_text="$t('send_inf')" :disabled="isProcessing" @onclick="onSendInf" v-show="false" />
              <BaseButton icon_type="process" :btn_text="$t('del_inf')" :disabled="isProcessing" @onclick="onDelInf" v-show="false"  />
              <BaseButton icon_type="process" :btn_text="$t('receive_result')" :disabled="isProcessing" @onclick="onReceiveResult" v-show="false"  />
              <BaseButton icon_type="add_new" :btn_text="$t('new')" @onclick="detailAddNew" />
              <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="detailSave" v-show="masterData.STATUS != 3" />
              <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="detailComfirm" v-show="masterData.STATUS != 3" />
              <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="detailCancel" v-show="masterData.STATUS == 3" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="detailDelete" v-show="masterData.STATUS != 3" />
              <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="onPrint(2)" />

              <BaseButton icon_type="process" :btn_text="$t('make_dr')" :disabled="!(masterData.STATUS == '3' && !_hasValue(masterData.LIST_DR_NO))" @onclick="makeDR" />
              <BaseButton icon_type="view" :btn_text="$t('view_dr')" :disabled="!_hasValue(masterData.LIST_DR_NO)" @onclick="onViewDR" />

              <BaseInput :label="$t('list_dr_no')" readonly v-model="masterData.LIST_DR_NO" />
              <BaseDatePicker :label="$t('dr_date')" v-model="masterData.DR_DATE" />
            </v-row>

            <v-row class="pt-2">
              <Col26Layout class="pt-0">
                <BaseSelect :label="$t('company')" v-model="masterData.TCO_COMPANY_PK" :lstData="lstCompany" item-text="TEXT" item-value="PK" disableSearch />
              </Col26Layout>
              <Col16Layout class="pt-0">
                <BaseSelect :label="$t('biz_center')" v-model="masterData.TCO_BUSPLACE_PK" :lstData="lstBiz2" item-text="TEXT" item-value="PK" disableSearch />
              </Col16Layout>
              <Col16Layout class="pt-0">
                <BaseInput v-model="masterData.DI_NO" :label="$t('di_no')" readonly />
              </Col16Layout>
              <Col16Layout class="pt-0">
                <BaseDatePicker v-model="masterData.DI_DATE" :label="$t('di_date')" default />
              </Col16Layout>
              <Col16Layout class="pt-0">
                <BaseInput v-model="masterData.DO_NO" :label="$t('do_no')" @click="showDONO" readonly>
                  <template v-slot:append>
                    <BaseButton icon_type="find" onlyIcon @onclick="showDONO" />
                  </template>
                </BaseInput>
              </Col16Layout>
              <Col26Layout class="pt-0">
                <BaseInput v-model="masterData.CONSIGNOR" :label="$t('consignor')" readonly />
              </Col26Layout>
              <Col16Layout class="pt-0">
                <BaseSelect :label="$t('partner_type')" v-model="masterData.PARTNER_TYPE" :lstData="lstPartnerType" item-text="NAME" item-value="CODE" />
              </Col16Layout>

              <Col16Layout class="pt-0">
                <BaseSelect :label="$t('storage_type_star')" v-model="masterData.STORAGE_TYPE" :lstData="lstStorageType" item-text="NAME" item-value="CODE" />
              </Col16Layout>
              <Col16Layout class="pt-0">
                <BaseSelect :label="$t('outgoing_status')" v-model="masterData.OUT_STATUS" :lstData="lstStatus" item-text="NAME" item-value="CODE" />
              </Col16Layout>
              <Col16Layout class="pt-0">
                <BaseInput v-model="masterData.TRUCT_CONTAINER_NO" :label="$t('truck_or_container')" readonly />
              </Col16Layout>
              <Col26Layout class="pt-0">
                <BaseInput v-model="masterData.ADDR1" :label="$t('address')" readonly />
              </Col26Layout>

              <Col16Layout class="pt-0">
                <BaseInput v-model="masterData.CONSIG_PIC" :label="$t('consignor_pic')" readonly />
              </Col16Layout>
              <Col16Layout class="pt-0">
                <BaseInput v-model="masterData.CONTACT_NO" :label="$t('contact_no')" readonly />
              </Col16Layout>
              <Col26Layout class="pt-0">
                <BaseInput v-model="masterData.DESCRIPTION" :label="$t('remark')" readonly />
              </Col26Layout>
              <Col36Layout class="pt-0">
                <BaseInput v-model="masterData.INSPECTOR_NAME" :label="$t('inspector')" @click="onShowEmpMap" readonly>
                  <template v-slot:append>
                    <BaseButton icon_type="find" onlyIcon @onclick="onShowEmpMap" />
                  </template>
                </BaseInput>
              </Col36Layout>
            </v-row>

            <v-row class="pt-0">
              <v-col class="pt-0">
                <DataGridView ref="grdDetail1" :header="header1" :filter_paras="[masterData.PK]" sel_procedure="CW_SEL_CS40031_POP01_2_NOCACHE" upd_procedure="CW_UPD_CS40031_POP01_2" :update_paras="[ 'SEQ', 'RO_NO', 'GRP_NM', 'ITEM_CODE', 'ITEM_NAME', 'UOM', 'WEIGHT_UNIT', 'QTY', 'TOTAL_WEIGHT', 'BL_NO', 'ORIGIN', 'CT_NO', 'BAL', 'LOT_NO', 'EXPIRE_DATE', 'MANU_DATE', 'P_SIZE', 'DESCRIPTION', 'TLG_DO_DI_M_PK', 'TLG_DO_M_HIS_PK', 'TLG_DO_M_PK', 'DOD_SEQ', 'TLG_IT_ITEM_PK', 'PK', 'TLG_DO_D_PK', ]" :max_height="this.windowHeight * 0.28" @is_process="isProcessing = $event" @cellDblClickData="detailrCellDblClickData" @cellClickData="detailrCellClickData" @setDataSource="setDataSourced" />
              </v-col>
            </v-row>
            <v-row class="pt-0">
              <v-col class="pt-0">
                <v-row class="pt-0">
                  <Col16Layout class="pt-0">
                    <BaseInput v-model="slocation" :label="$t('location')" @keyPressEnter="searcgMapping" />
                  </Col16Layout>
                  <Col16Layout class="pt-0">
                    <BaseInput v-model="spalletno" :label="$t('pallet_no')" @keyPressEnter="searcgMapping" />
                  </Col16Layout>
                  <Col16Layout class="pt-0">
                    <BaseInput v-model="slotno" :label="$t('lot_no')" @keyPressEnter="searcgMapping" />
                  </Col16Layout>
                  <v-spacer></v-spacer>
                  <Col26Layout class="pt-0">
                    <v-row class="pt-0">
                      <v-spacer></v-spacer>
                      <BaseButton icon_type="new" :btn_text="$t('devide_pallet')" @onclick="onShowDevidePallet" />
                      <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="searcgMapping" />
                      <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="saveMapping" />
                      <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="delMapping" />
                    </v-row>
                  </Col26Layout>
                </v-row>
              </v-col>
            </v-row>
            <v-row class="pt-0">
              <v-col class="pt-0">
                <DataGridView ref="grdDetail2" :header="header2" sel_procedure="CW_SEL_CS40031_POP01_3" upd_procedure="CW_UPD_CS40031_POP01_3" :update_paras="[ 'SEQ', 'PALLET_NO', 'WEIGHT_UNIT', 'QTY', 'TLG_IN_STORAGE_PK', 'TLG_WMS_LOCATION_PK', 'TLG_DO_DI_D_PK', 'TLG_DO_DI_M_PK', 'PK', ]" :max_height="this.windowHeight * 0.22" :filter_paras="[masterData.PK, detailData.PK]" @is_process="isProcessing = $event" @row-updated="onCheckUpdatedGrdDtl2" select_mode="MultipleHideBox" @setDataSource="setDataSourcedMapping" />
              </v-col>
            </v-row>

            <!-- MORE OPTION -->
            <Modal ref="doNo" width="1200px" :title="$t('do_no')" @close="donoClose">
              <template v-slot:header> </template>

              <template v-slot:body>
                <v-row>
                  <v-col cols="6">
                    <v-card>
                      <v-card-text>
                        <v-row>
                          <Col36Layout>
                            <BaseSelect :label="$t('company')" v-model="doCompany" :lstData="lstCompany" item-text="TEXT" item-value="PK" />
                          </Col36Layout>
                          <Col36Layout>
                            <BaseSelect :label="$t('biz_center')" v-model="doBizCenter" :lstData="lstBiz3" item-text="TEXT" item-value="PK" />
                          </Col36Layout>

                          <Col36Layout>
                            <BaseInput v-model="doNo" :label="$t('do_no')" @keyPressEnter="searcDoNo" />
                          </Col36Layout>

                          <Col36Layout>
                            <BaseDatePicker :label="$t('do_date_from')" v-model="doDateForm" />
                          </Col36Layout>
                          <Col36Layout>
                            <BaseDatePicker :label="$t('do_date_to')" v-model="doDateTo" />
                          </Col36Layout>
                          <Col36Layout>
                            <BaseInput v-model="doConsignor" :label="$t('consignor')" @keyPressEnter="searcDoNo" />
                          </Col36Layout>
                        </v-row>

                        <v-row justify="end" style="margin-top: 10px">
                          <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="searcDoNo" />
                        </v-row>

                        <v-row style="margin-top: 20px">
                          <v-col>
                            <DataGridView ref="grdDoNo" :header="header3" sel_procedure="CW_SEL_CS40031_POP01_01_1" :filter_paras="[ doCompany, doBizCenter, doNo, doDateForm, doDateTo, doConsignor, ]" :max_height="300" @cellDblClickData="doNOCellDblClickData" @is_process="isProcessing = $event" />
                          </v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </v-col>
                  <v-col cols="6">
                    <v-row style="margin-top: 20px">
                      <v-col>
                        <DataGridView ref="grdDoNoDetail" :header="header4" sel_procedure="CW_SEL_CS40031_POP01_01_2" :filter_paras="[doNoData.TLG_DO_M_PK]" :max_height="600" select_mode="Multiple" @is_process="isProcessing = $event" />
                      </v-col>
                    </v-row>
                  </v-col>
                </v-row>
              </template>
            </Modal>

            <Modal ref="location" width="1300" :title="$t('location')" type="YesNo" @close="locationClose">
              <template v-slot:body>
                <v-row>
                  <v-col cols="3">
                    <BaseSelect :label="$t('storage_type')" v-model="locatoinStorageType" :lstData="lstStorageType" item-text="NAME" item-value="CODE" readonly />
                  </v-col>
                  <v-col cols="3">
                    <BaseInput v-model="locatoinStorageName" :label="$t('storage_name')" @keyPressEnter="$refs.grdLocation.loadData()" />
                  </v-col>
                  <v-col cols="3">
                    <BaseInput v-model="consignorBarcode" :label="$t('cons_pallet_no')" @keyPressEnter="$refs.grdLocation.loadData()" />
                  </v-col>
                  <v-col cols="3">
                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdLocation.loadData()" />
                  </v-col>
                </v-row>
                <v-row>
                  <v-col cols="6" class="pt-0">
                    <BaseInput v-model="locatoinLocID" :label="$t('location_id')" @keyPressEnter="$refs.grdLocation.loadData()" />
                  </v-col>
                  <v-col md="3" class="pt-0">
                    <BaseSelect :label="$t('grade')" v-model="locatoGrade" :lstData="lstGrade" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
                  </v-col>
                  <v-col md="3" class="pt-0">
                    <BaseSelect :label="$t('pallet_type')" v-model="locatoPltType" :lstData="lstPalletType" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
                  </v-col>
                </v-row>
                <v-row style="margin-top: 20px">
                  <v-col>
                    <DataGridView ref="grdLocation" :header="header5" sel_procedure="LG_SEL_LOCATION_OUT_NOCACHE" :filter_paras="[ locatoinStorageType, locatoinStorageName, loationDODIPK, locatoinLocID, locatoGrade, locatoPltType, consignorBarcode ]" :max_height="400" @is_process="isProcessing = $event" select_mode="Multiple" />
                  </v-col>
                </v-row>
              </template>
            </Modal>

            <AlertDialog ref="alertDialog" />
            <ConfirmDialog ref="confirmDialog" :dialogInfo="[$t('do_you_want_delete')]" @onConfirm="onDelete()" />
            <ConfirmDialog ref="confirmDialog4" :dialogInfo="[$t('do_you_want_delete')]" @onConfirm="onDeleteMapping()" />
            <ConfirmDialog ref="confirmDialog2" :dialogInfo="[$t('do_you_want_confirm_this_slip')]" @onConfirm="onCONFIRM()" />
            <ConfirmDialog ref="confirmDialog3" :dialogInfo="[$t('do_you_want_cancel_this_slip')]" @onConfirm="onCANCEL()" />
            <ConfirmDialog ref="confirmDialog5" :dialogInfo="[$t('do_you_want_make_dr_slip')]" @onConfirm="onMakeDR()" />
            <ConfirmDialog ref="confirmDialogSaveMaster" :dialogInfo="[$t('do_you_want_save_data')]" @onConfirm="onSaveMaster()" />
            <ConfirmDialog ref="confirmDialogSaveDetail" :dialogInfo="[$t('do_you_want_save_detail')]" @onConfirm="onSaveDetail()" />

            <view-r-r-dialog ref="refViewDRDialog" @callBackData="callBackDataPop03" />
          </v-card>
        </v-container>
      </v-card-text>
    </v-card>
  </v-dialog>
  <c-w-emp-map ref="refCWEmpMapDialog" @callBackData="callBackData" />
  <devidepallet ref="refDevidePallet" @callBackData="callBackData" />
</v-container>
</template>

<script>
import DefaultLayout from "@/components/control/DefaultLayout";
import Col16Layout from "@/components/control/Col16Layout";
import Col26Layout from "@/components/control/Col26Layout";
import Col36Layout from "@/components/control/Col36Layout";
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import CWEmpMap from "@/components/dialog/CWEmployeeMapp";
import devidepallet from "@/pages/CS/40/CS40031_POP02";
import ViewRRDialog from "@/pages/CS/40/CS40031_POP03";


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
    CWEmpMap,
    devidepallet,
    ViewRRDialog
  },

  data: () => ({
    header1: [],
    header2: [],
    header3: [],
    header4: [],
    header5: [],
    isRefresh: 0,
    dialogIsShow: false,

    lstCompany: [],
    lstBiz: [],
    lstStatus: [],
    lstOrigin: [],
    lstPartnerType: [],
    lstOutGoingType: [],
    lstStorageType: [],
    //lstStatus: [],

    fCompanyPK: "",
    fBizCenterPK: null,

    lstBiz2: [],
    masterData: {
      _rowstatus: "",
      PK: "",
      TCO_COMPANY_PK: "",
      TAC_ABPL_PK: "",
      SLIP_STATUS: "",
      DI_NO: "",
      DI_DATE: "",
      DO_NO: "",
      CONSIGNOR: "",
      PARTNER_TYPE: "",
      STORAGE_TYPE: "",
      OUT_STATUS: "",
      ADDR1: "",
      TRUCT_CONTAINER_NO: "",
      CONSIG_PIC: "",
      CONTACT_NO: "",
      DESCRIPTION: "",
      TLG_DO_M_PK: "",
      TLG_DO_M_HIS_PK: "",
      STATUS: "",
      INSPECTOR_NAME: "",
    },

    detailData: {
      _rowstatus: "",
      PK: "",
    },

    lstPartnerType: [],
    lstOrigin: [],
    lstStatusType: [],
    lstPalletType: [],
    lstGrade: [],

    showDetailMapping: true, // TEST LAYOUT
    slocation: null,
    spalletno: null,
    slotno: null,

    lstBiz3: [],
    doCompany: null,
    doBizCenter: null,
    doNo: null,
    doDateForm: null,
    doDateTo: null,
    doConsignor: null,

    locatoinStorageType: null,
    locatoinStorageName: null,
    locatoinLocID: null,
    loationDODIPK: null,
    locatoGrade: null,
    locatoPltType: null,
    consignorBarcode: null,

    doNoData: {
      PK: 0,
    },

    reloadGrdDtl1: false,

    f_num1: 0,
    f_num3: 0,
    f_num2: 0,
  }),
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      };
    },
  },
  watch: {
    "masterData.TCO_COMPANY_PK"(val) {
      this.loadBizCenterDetail();
    },
    doCompany(val) {
      this.loadBizCenterDo();
    },

    dialogIsShow(val) {
      if (val) {
        this.isRefresh = 0;
        if (!this._hasValue(this.masterData.PK)) {
          this.detailAddNew();
        } else {
          this.$nextTick(() => {
            this.onControl();
          });
        }
      } else {
        this.masterData.PK = "";
        //this.$refs.grdDetail01.Clear();
        this.$emit("callBackData", this.isRefresh);
      }
    },
  },

  mounted() {
    this.loadCommentCode();
    this.f_num1 = this.cwCommonParam.CW_F_NUM1;
    this.f_num2 = this.cwCommonParam.CW_F_NUM2;
    this.f_num3 = this.cwCommonParam.CW_F_NUM3;
  },
  methods: {
    initHeader(){
      this.header1 = [
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, },
        { dataField: 'RO_NO', caption: this.$t('ro_no'), allowEditing: false, },
        { dataField: 'GRP_NM', caption: this.$t('category'), allowEditing: false, },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },
        { dataField: 'UOM', caption: this.$t('uom'), allowEditing: false, },
        { dataField: 'WEIGHT_UNIT', caption: this.$t('weight_unit'), allowEditing: false, formatFloat: this.f_num1, },
        { dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.f_num2, },
        { dataField: 'TOTAL_WEIGHT', caption: this.$t('total_weight'), allowEditing: false, formatFloat: this.f_num3, },
        { dataField: 'BL_NO', caption: this.$t('bl_no'), allowEditing: false, },
        { dataField: 'ORIGIN', caption: this.$t('origin'), allowEditing: false, lookup: { dataSource: this.lstOrigin, displayExpr: 'NAME', valueExpr: 'CODE', }, },
        { dataField: 'CT_NO', caption: this.$t('ct_no'), },
        { dataField: 'BAL', caption: this.$t('balance'), allowEditing: false, },
        { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false, },
        { dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'MANU_DATE', caption: this.$t('manu_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'P_SIZE', caption: this.$t('p_size'), allowEditing: false, },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true, },
        { dataField: 'TLG_DO_DI_M_PK', caption: this.$t('tlg_do_di_m_pk'), visible: false, },
        { dataField: 'TLG_DO_M_HIS_PK', caption: this.$t('tlg_do_m_his_pk'), visible: false, },
        { dataField: 'TLG_DO_M_PK', caption: this.$t('tlg_do_m_pk'), visible: false, },
        { dataField: 'TLG_DO_D_PK', caption: this.$t('tlg_do_d_pk'), visible: false, },
        { dataField: 'DOD_SEQ', caption: this.$t('dod_seq'), visible: false, },
        { dataField: 'TLG_DO_DI_D_PK', caption: this.$t('tlg_do_di_d_pk'), visible: false, }, ]
      this.header2 = [
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: true, },
        { dataField: 'AUTO_BAL_YN', caption: this.$t('need_devide_pallet'), allowEditing: false, },
        { dataField: 'CATEROGY', caption: this.$t('category'), allowEditing: false, },
        { dataField: 'LOCATION', caption: this.$t('location'), allowEditing: false, },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },
        { dataField: 'QTY', caption: this.$t('qty'), allowEditing: true, formatFloat: this.f_num2, },
        { dataField: 'P_SIZE', caption: this.$t('p_size'), allowEditing: false, },
        { dataField: 'MANU_DATE', caption: this.$t('manu_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: false, dataType: 'date', },

        { dataField: 'PALLET_NO', caption: this.$t('pallet_no'), allowEditing: false, },
        { dataField: 'REF_BARCODE', caption: this.$t('ori_pallet_no'), allowEditing: false },
				{ dataField: 'CONS_BARCODE', caption: this.$t('cons_pallet_no'), allowEditing: false, visible: false },
        { dataField: 'UOM', caption: this.$t('uom'), allowEditing: false, },
        { dataField: 'WEIGHT_UNIT', caption: this.$t('weight_unit'), allowEditing: false, formatFloat: this.f_num1, },
        { dataField: 'TOTAL_WEIGHT', caption: this.$t('total_weight'), allowEditing: false, formatFloat: this.f_num3, },
        { dataField: 'PACKING_WEIGHT', caption: this.$t('packing_weight'), allowEditing: false, formatFloat: this.f_num3, },
        { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false, },
        { dataField: 'GRADE', caption: this.$t('grade'), allowEditing: false, },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true},
        { dataField: 'INF_RESULT', caption: this.$t('inf_result'), allowEditing: false, },
        { dataField: 'SYNC_WCS_YN', caption: this.$t('sync_wms_yn'), allowEditing: false, },
        { dataField: 'SYNC_WCS_DATE', caption: this.$t('sync_wms_date'), allowEditing: false, },
        { dataField: 'TLG_DO_DI_M_PK', caption: this.$t('tlg_do_di_m_pk'), visible: false, },
        { dataField: 'TLG_IT_ITEM_PK', caption: this.$t('tlg_it_item_pk'), visible: false, },
        { dataField: 'TLG_RO_M_PK', caption: this.$t('tlg_ro_m_pk'), visible: false, },
        { dataField: 'TLG_RO_D_PK', caption: this.$t('tlg_ro_d_pk'), visible: false, },
        { dataField: 'TLG_WMS_LOCATION_PK', caption: this.$t('tlg_wms_location_pk'), visible: false, },
        { dataField: 'TLG_IN_STORAGE_PK', caption: this.$t('tlg_in_storage_pk'), visible: false, },
        { dataField: 'TLG_DO_M_HIS_PK', caption: this.$t('tlg_do_m_his_pk'), visible: false, },
        { dataField: 'TLG_DO_M_PK', caption: this.$t('tlg_do_m_pk'), visible: false, },
        { dataField: 'TLG_DO_DI_D_PK', caption: this.$t('tlg_do_di_d_pk'), visible: false, },
        { dataField: 'DOD_SEQ', caption: this.$t('dod_seq'), visible: false, },
        { dataField: 'PK', caption: this.$t('pk'), visible: false, }, 
				{ dataField: 'DIVIDE_NO', caption: this.$t('divide_no'), allowEditing: false }]
      this.header3 = [
        { dataField: 'TCO_COMPANY_PK', caption: this.$t('tco_company_pk'), visible: false, },
        { dataField: 'TAC_ABPL_PK', caption: this.$t('tac_abpl_pk'), visible: false, },
        { dataField: 'DO_NO', caption: this.$t('do_no'), allowEditing: false, },
        { dataField: 'BL_NO', caption: this.$t('bl_no'), allowEditing: false, },
        { dataField: 'DO_DATE', caption: this.$t('do_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'OUT_PLAN_DATE', caption: this.$t('out_plan_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'PARTNER_TYPE', caption: this.$t('partner_type'), allowEditing: false, visible: false, lookup: { dataSource: this.lstPartnerType, displayExpr: 'NAME', valueExpr: 'CODE', }, },
        { dataField: 'ORIGIN', caption: this.$t('origin'), allowEditing: false, },
        { dataField: 'PARTNER_NAME', caption: this.$t('partner_name'), allowEditing: false, },
        { dataField: 'TRUCT_CONTAINER_NO', caption: this.$t('truct_container_no'), allowEditing: false, },
        { dataField: 'CARTON_QTY', caption: this.$t('carton_qty'), allowEditing: false, },
        { dataField: 'ADDR1', caption: this.$t('addr1'), allowEditing: false, },
        { dataField: 'CONSIG_PIC', caption: this.$t('consig_pic'), allowEditing: false, },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: false, },
        { dataField: 'CONTACT_NO', caption: this.$t('contact_no'), allowEditing: false, },
        { dataField: 'TLG_DO_M_PK', caption: this.$t('tlg_do_m_pk'), allowEditing: true, visible: false, }, ]
      this.header4 = [
        { dataField: 'PK', caption: this.$t('pk'), visible: false, },
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, },
        { dataField: 'GRP_NM', caption: this.$t('grp_nm'), allowEditing: false, },
        { dataField: 'DO_NO', caption: this.$t('do_no'), allowEditing: false, },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },
        { dataField: 'UOM', caption: this.$t('uom'), allowEditing: false, },
        { dataField: 'WEIGHT_UNIT', caption: this.$t('weight_unit'), allowEditing: false, formatFloat: this.f_num1, },
        { dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.f_num2, },
        { dataField: 'TOTAL_WEIGHT', caption: this.$t('total_weight'), allowEditing: false, formatFloat: this.f_num3, },
        { dataField: 'BAL', caption: this.$t('bal'), allowEditing: false, },
        { dataField: 'BL_NO', caption: this.$t('bl_no'), allowEditing: false, },
        { dataField: 'ORIGIN', caption: this.$t('origin'), allowEditing: false, lookup: { dataSource: this.lstOrigin, displayExpr: 'NAME', valueExpr: 'CODE', }, },
        { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false, },
        { dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'MANU_DATE', caption: this.$t('manu_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'P_SIZE', caption: this.$t('p_size'), allowEditing: false, },
        { dataField: 'P_SIZE', caption: this.$t('p_size'), allowEditing: false, },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: false, },
        { dataField: 'TLG_DO_DI_M_PK', caption: this.$t('tlg_do_di_m_pk'), visible: false, },
        { dataField: 'TLG_DO_M_HIS_PK', caption: this.$t('tlg_do_m_his_pk'), visible: false, },
        { dataField: 'TLG_DO_M_PK', caption: this.$t('tlg_do_m_pk'), visible: false, },
        { dataField: 'DOD_SEQ', caption: this.$t('dod_seq'), visible: false, },
        { dataField: 'TLG_IT_ITEM_PK', caption: this.$t('tlg_it_item_pk'), visible: false, }, ]
      this.header5 = [
        { dataField: 'LOCATION_ID', caption: this.$t('location_id'), allowEditing: false, },
        { dataField: 'PALLET_NO', caption: this.$t('pallet_no'), allowEditing: false, },
        { dataField: 'CONS_BARCODE', caption: this.$t('cons_pallet_no'), allowEditing: false },
        { dataField: 'WEIGHT_UNIT', caption: this.$t('weight_unit'), allowEditing: false, formatFloat: this.f_num1, },
        { dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.f_num2, },
        { dataField: 'TOTAL_WEIGHT', caption: this.$t('total_weight'), allowEditing: false, formatFloat: this.f_num3, },
        { dataField: 'GRADE', caption: this.$t('grade'), allowEditing: false, },
        { dataField: 'PLT_TYPE', caption: this.$t('pallet_type'), allowEditing: false, },
        { dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'DESCRIPTION', caption: this.$t('PALLET_DESCRIPTION'), allowEditing: false, },
        { dataField: 'STORAGE_TYPE_NM', caption: this.$t('storage_type_nm'), allowEditing: false, },
        { dataField: 'STRG_ID', caption: this.$t('strg_id'), allowEditing: false, },
        { dataField: 'STRG_NAME', caption: this.$t('strg_name'), allowEditing: false, },
        { dataField: 'STORAGE_TYPE', caption: this.$t('storage_type'), allowEditing: false, },
        { dataField: 'INCOMING_DATE', caption: this.$t('incoming_date'), allowEditing: false, },
        { dataField: 'TLG_IN_STORAGE_PK', caption: this.$t('tlg_in_storage_pk'), allowEditing: false, visible: false, },
        { dataField: 'LOCATION_PK', caption: this.$t('location_pk'), allowEditing: false, visible: false, }, ]
    },
    onShowDevidePallet() {
      this.$refs.refDevidePallet.dialogIsShow = true;
    },

    onShowEmpMap() {
      if (!this._hasValue(this.masterData.PK)) {
        return;
      }
      this.$refs.refCWEmpMapDialog.NOTES =
        this.$t("di_no") + this.masterData.DI_NO;
      this.$refs.refCWEmpMapDialog.TABLE_NAME = "TLG_DO_DI_M";
      this.$refs.refCWEmpMapDialog.TABLE_PK = this.masterData.PK;
      this.$refs.refCWEmpMapDialog.dialogIsShow = true;
    },

    callBackData(obj) {
      if (obj == 1) {
        this.isRefresh = 1;
        this.onControl();
      }
    },

    onCheckUpdatedGrdDtl2(e, colName) {
      this.InputProcessGrdDtl2(e.data, colName);
    },
    InputProcessGrdDtl2(item, col) {
      if (col == "QTY") {
        item.TOTAL_WEIGHT = Number(item.QTY) * Number(item.WEIGHT_UNIT);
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
      this.fCompanyPK = this.user.TCO_COMPANY_PK;
      if (!this.fCompanyPK) {
        if (this.lstCompany.length > 0) {
          this.fCompanyPK = this.lstCompany[0].PK;
        }
      }
      this.doCompany = this.fCompanyPK;
      let lstCommoncode = await this._getCommonCode2( [ "CODC0010", "LGCM0210", "CS0002", "CS0001", "CS0004", "LGIN0220", "CS0022", "CS0023", ],
        this.user.TCO_COMPANY_PK
      );
      this.lstPartnerType = lstCommoncode[0];
      this.lstOrigin = lstCommoncode[1];
      this.lstIncomingType = lstCommoncode[2];
      this.lstStatus = lstCommoncode[3];
      //this.lstStatus = lstCommoncode[4];
      this.lstStorageType = lstCommoncode[5];
      this.lstGrade = lstCommoncode[6];
      this.lstPalletType = lstCommoncode[7];
      this.initHeader()
    },

    async loadBizCenterDetail() {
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

    async loadBizCenterDo() {
      this.isProcessing = true;
      let param = [this.masterData.TCO_COMPANY_PK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz3 = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    hideMasterLayoutDetail(val) {
      // TODO CLEAR DETAIL

      this.masterData._rowstatus = "";
      this.masterData.PK = "";
      //this.masterData.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
      //this.masterData.TCO_BUSPLACE_PK = "";
      this.masterData.SLIP_STATUS = "";
      this.masterData.DI_NO = "";
      this.masterData.DI_DATE = this._CurrentDate('');
      this.masterData.DO_NO = "";
      this.masterData.CONSIGNOR = "";
      //this.masterData.PARTNER_TYPE = "";
      //this.masterData.STORAGE_TYPE = "";
      this.masterData.OUT_STATUS = "";
      this.masterData.ADDR1 = "";
      this.masterData.TRUCT_CONTAINER_NO = "";
      this.masterData.CONSIG_PIC = "";
      this.masterData.CONTACT_NO = "";
      this.masterData.DESCRIPTION = "";
      this.masterData.TLG_DO_M_PK = "";
      this.masterData.TLG_DO_M_HIS_PK = "";
      this.masterData.STATUS = "";
      this.masterData.INSPECTOR_NAME = "";
      this.masterData.LIST_DR_NO = "";
      this.masterData.DR_DATE = "";

      try {
        this.$refs.grdDetail1.Clear();
        this.$refs.grdDetail2.Clear();
      } catch (error) {
        // expected output: ReferenceError: nonExistentFunction is not defined
        // Note - error messages will vary depending on browser
      }

      try {
        this.masterSearch();
      } catch (error) {}
    },

    masterSearch() {
      this.$refs.grdMaster.loadData();
    },
    masterAddNew() {
      this.hideMasterLayoutDetail();
      this.$refs.masterLayout.showDetail();
    },

    masterCellDblClickData(data) {
      //TODO set PK
      if (this.$refs.grdMaster.getSelectRowsData().length > 0) {
        let row = this.$refs.grdMaster.getSelectRowsData()[0];
        this.masterData.PK = row.PK;
        this.$refs.masterLayout.showDetail();

        this.$nextTick(() => {
          this.onControl();
        });
      }
    },

    async onControl(type = "select") {
      await this._clearCache("N");

      if (type == "update") {
        if (this.masterData.PK) {
          this.masterData._rowstatus = "UPDATE";
        } else {
          this.masterData._rowstatus = "INSERT";
        }
        this.isRefresh = 1;
      }

      if (type == "delete") {
        this.masterData._rowstatus = "DELETE";
        this.isRefresh = 1;
      }

      const dso = {
        type: "control",
        selpro: "CW_SEL_CS40031_POP01_1",
        updpro: " CW_UPD_CS40031_POP01_1",
        para: [this.masterData.PK],
        elname: [
          "_rowstatus",
          "PK",
          "TCO_COMPANY_PK",
          "TCO_BUSPLACE_PK",
          "SLIP_STATUS",
          "DI_NO",
          "DI_DATE",
          "DO_NO",
          "CONSIGNOR",
          "PARTNER_TYPE",
          "STORAGE_TYPE",
          "OUT_STATUS",
          "ADDR1",
          "TRUCT_CONTAINER_NO",
          "CONSIG_PIC",
          "CONTACT_NO",
          "DESCRIPTION",
          "TLG_DO_M_PK",
          "TLG_DO_M_HIS_PK",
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

        this.detailData = {
          PK: "",
        };

        if (type === "select") {
          this.$refs.grdDetail1.loadData();
          this.$refs.grdDetail2.loadData();
        } else if (type === "update") {
          //update parent pk  all row
          let newPK = this.masterData.PK;
          this.$refs.grdDetail1.setValueColumnIfNull("TLG_DO_DI_M_PK", newPK);
          this.$refs.grdDetail1.saveData();
        } else if (type === "delete") {
          //update status   all row
          //this.$refs.grdStorage.saveData()
          this.detailAddNew();
          // this.masterData.PK = "";
          // this.$refs.grdDetail1.Clear();
          // this.$refs.masterLayout.hideDetail();
        }
      }
    },

    makeDR() {
      if (!this._hasValue(this.masterData.PK)) {
        return;
      }
      this.$refs.confirmDialog5.dialogIsShow = true;
    },

    async onMakeDR() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS40031_DR_01",
        para: [this.masterData.PK, this.masterData.DR_DATE]
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result) {
        var color_msg = result[0].STATUSCODE == 'Y' ? "warning" : "success";
        this.showNotification(color_msg, this.$t(result[0].ERROR_ID) + ": " + result[0].ERROR_NAME, "", 5000);
        if ( result[0].STATUSCODE == 'N')
        {
          this.onControl();
        }
      }      
      //this.onUpdMaster("select");
    },

    onViewDR() {
      if (!this._hasValue(this.masterData.PK)) {
        return;
      }
      if (!this._hasValue(this.masterData.LIST_DR_NO)) {
        return;
      }
      this.$refs.refViewDRDialog.P_MASTER_PK = this.masterData.PK;
      this.$refs.refViewDRDialog.isApprove = (this.masterData.STATUS == 3);
      this.$refs.refViewDRDialog.dialogIsShow = true;
    },

    callBackDataPop03(obj) {
      if (obj == 1) {
        //this.isRefresh = 1;
        this.onControl();

      }
    },

    onPrint(obj) {
      if (obj == 1) {
        let selectRows3 = this.$refs.grdMaster.getSelectRowsData().length;
        if (selectRows3 == 0) {
          this.showNotification(
            "danger",
            this.$t("pls_choose_one_detail_first"),
            ""
          );
          return;
        }
        this.onReport(
          this.$refs.grdMaster.getSelectRowsData()[0].PK,
          this.$refs.grdMaster.getSelectRowsData()[0].TCO_BUSPLACE_PK
        );
        this.onReport2(
          this.$refs.grdMaster.getSelectRowsData()[0].PK,
          this.$refs.grdMaster.getSelectRowsData()[0].TCO_BUSPLACE_PK
        );
      } else if (obj == 2) {
        if (!this._hasValue(this.masterData.PK)) {
          return;
        }
        this.onReport(this.masterData.PK, this.masterData.TCO_BUSPLACE_PK);
        // this.onReport2(this.masterData.PK, this.masterData.TCO_BUSPLACE_PK);
      }
      //TODO Print
    },

    async onReport(PK, TCO_BUSPLACE_PK) {
      let p_param = [PK];
      let report_no = this.fReports;
      let report_path = "";
      let report_name = "";
      let excel = [];
      let report_name_ext = "pdf";
      console.log(this.fReports);
      switch (report_no) {
        case "01": {
          //KẾ HOẠCH XUẤT HÀNG
          report_path = "report/CS/40/rpt_CS40031_01.xlsx";
          report_name = "rpt_CS40031_01." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{
                  range: "A1:AC3",
                  proc: "CW_RPT_BUSPLACE_INFO",
                  params: [TCO_BUSPLACE_PK],
                }, //header
                {
                  range: "A4:AC30",
                  proc: "CW_RPT_CS40031_01_1",
                  params: [...p_param],
                }, //master
              ],
              insertRows: [{
                startRow: 24,
                proc: "CW_RPT_CS40031_01_2_NOCACHE",
                params: [...p_param],
                stringColumns: ["ITEM_CODE", "ITEM_NAME"],
                subStyle: {
                  font: {
                    bold: true,
                    size: 16
                  }
                },
              }, ],
            },
          ];

          break;
        }

        case "02": {
          // lệnh xuất kho
          report_path = "report/CS/40/rpt_CS40031_02.xlsx";
          report_name = "rpt_CS40031_02." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{
                  range: "A1:T3",
                  proc: "CW_RPT_BUSPLACE_INFO",
                  params: [TCO_BUSPLACE_PK],
                }, //header
                {
                  range: "A4:T23",
                  proc: "CW_RPT_CS40031_01_1",
                  params: [...p_param],
                }, //master
              ],
              insertRows: [{
                startRow: 16,
                proc: "CW_RPT_CS40031_02_2_NOCACHE",
                params: [...p_param],
                stringColumns: ["ITEM_CODE", "ITEM_NAME"],
                subStyle: {
                  font: {
                    bold: true,
                    size: 14
                  }
                },
              }, ],
            },
          ];

          break;
        }

        default:
          report_path = "";
          break;
      }

      if (!report_path) {
        this.showNotification(
          "danger",
          this.$t("please_select_report"),
          "",
          4000
        );
        return;
      }

      const res = await this.$axios.$get("/dso/makereport", {
        responseType: "blob",
        params: {
          template: report_path,
          excel: JSON.stringify(excel),
          convert: report_name_ext,
        },
      });
      if (res) {
        this._ExcelSaveAs(res, report_name);
      } else {
        this.showNotification(
          "danger",
          this.$t("fail_to_export_report"),
          "",
          4000
        );
      }
    },

    async onReport2(PK, TCO_BUSPLACE_PK) {
      let p_param = [PK];
      let report_no = "02";
      let report_path = "";
      let report_name = "";
      let excel = [];
      let report_name_ext = "pdf";

      switch (report_no) {
        case "02": {
          report_path = "report/CS/40/rpt_CS40031_02.xlsx";
          report_name = "rpt_CS40031_02." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{
                  range: "A1:T3",
                  proc: "CW_RPT_BUSPLACE_INFO",
                  params: [TCO_BUSPLACE_PK],
                }, //header
                {
                  range: "A4:T23",
                  proc: "CW_RPT_CS40031_01_1",
                  params: [...p_param],
                }, //master
              ],
              insertRows: [{
                startRow: 16,
                proc: "CW_RPT_CS40031_02_2_NOCACHE",
                params: [...p_param],
                stringColumns: ["ITEM_CODE", "ITEM_NAME"],
                subStyle: {
                  font: {
                    bold: true,
                    size: 14
                  }
                },
              }, ],
            },
          ];

          break;
        }

        default:
          report_path = "";
          break;
      }

      if (!report_path) {
        this.showNotification(
          "danger",
          this.$t("please_select_report"),
          "",
          4000
        );
        return;
      }

      const res = await this.$axios.$get("/dso/makereport", {
        responseType: "blob",
        params: {
          template: report_path,
          excel: JSON.stringify(excel),
          convert: report_name_ext,
        },
      });
      if (res) {
        this._ExcelSaveAs(res, report_name);
      } else {
        this.showNotification(
          "danger",
          this.$t("fail_to_export_report"),
          "",
          4000
        );
      }
    },

    async onSendInf() {
      const dso = {
        type: "process",
        updpro: "WCS_DI_SYNC ",
        para: [this.masterData.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        //this.isRefresh = 1;
        //this.onControlRI();
      }
    },
    async onDelInf() {
      const dso = {
        type: "process",
        updpro: "WCS_DI_SYNC_DEL",
        para: [this.masterData.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        //this.isRefresh = 1;
        //this.onControlRI();
      }
    },
    async onReceiveResult() {
      const dso = {
        type: "process",
        updpro: "WCS_DR_SYNC_RCV ",
        para: [this.masterData.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        //this.isRefresh = 1;
        //this.onControlRI();
      }
    },

    detailAddNew() {
      this.hideMasterLayoutDetail();
    },
    onSaveMaster() {
      this.onControl("update");
    },
    detailSave() {
      if (this.masterData.DI_DATE) {
        this.$refs.confirmDialogSaveMaster.dialogIsShow = true;       
      } else {
        this.$refs.alertDialog.showAlert(
          "warning",
          "warning",
          this.$t("pls_input_di_date")
        );
      }
    },
    onDelete() {
      this.onControl("delete");
    },

    detailComfirm() {
      this.$refs.confirmDialog2.dialogIsShow = true;
    },
    async onCONFIRM() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS40031_CONFIRM",
        para: ["CONFIRM", this.masterData.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.isRefresh = 1;
        this.onControl();
      }
    },
    detailCancel() {
      this.$refs.confirmDialog3.dialogIsShow = true;
    },

    async onCANCEL() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS40031_CONFIRM",
        para: ["CANCEL", this.masterData.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.isRefresh = 1;
        this.onControl();
      }
    },
    detailDelete() {
      this.$refs.confirmDialog.dialogIsShow = true;
    },
    onDelete() {
      this.onControl("delete");
    },
    detailPrint() {
      //TODO Print
    },
    detailrCellDblClickData(data) {
      if (this._hasValue(data.PK)) {
        this.detailData = data;
        this.loationDODIPK = data.PK;
        this.locatoinStorageType = this.masterData.STORAGE_TYPE;

        this.$refs.location.show();
      } else {
        this.$refs.alertDialog.showAlert(
          "warning",
          "warning",
          this.$t("save_before_continue")
        );
      }
    },
    detailrCellClickData(data) {
      this.detailData = data;
      this.locatoinStorageType = this.masterData.STORAGE_TYPE;
      this.searcgMapping();
    },
    setDataSourced() {
      if (this.reloadGrdDtl1 == true) {
        this.reloadGrdDtl1 = false;
        this.$refs.grdDetail2.reFresh();
      }
    },
    showDONO() {
      this.$refs.doNo.show();
    },
    searcDoNo() {
      this.$refs.grdDoNo.loadData();
    },
    doNOCellDblClickData(data) {
      this.doNoData = data;
      this.loationDODIPK = this.detailData.PK;
      this.$refs.grdDoNoDetail.loadData();
    },

    donoClose(val) {
      if (val) {
        if (this.$refs.grdDoNoDetail.getSelectRowsData().length > 0) {
          let allowAdd = false;
          if (this.masterData.DO_NO != "") {
            if (this.masterData.DO_NO == this.doNoData.DO_NO) {
              allowAdd = true;
            } else {
              allowAdd = false;
            }
          } else {
            allowAdd = true;
          }
          if (allowAdd) {
            let self = this;
            let mesg = "";
            let count = 0;
            this.$refs.grdDoNoDetail.getSelectRowsData().forEach((entry) => {
              let idx = self.$refs.grdDetail1
                .getDataSource()
                .findIndex((d) => d["TLG_DO_D_PK"] == entry.TLG_DO_D_PK);
              if (idx >= 0) {
                count = count + 1;
                mesg = mesg + " - " + entry.ITEM_NAME;
              } else {
                self.$refs.grdDetail1.addRowStruct({
                  SEQ: self.$refs.grdDetail1.getDataSource().length + 1,
                  DO_NO: entry.DO_NO,
                  GRP_NM: entry.GRP_NM,
                  ITEM_CODE: entry.ITEM_CODE,
                  ITEM_NAME: entry.ITEM_NAME,
                  UOM: entry.UOM,
                  WEIGHT_UNIT: entry.WEIGHT_UNIT,
                  QTY: entry.QTY,
                  TOTAL_WEIGHT: entry.TOTAL_WEIGHT,
                  BL_NO: entry.BL_NO,
                  ORIGIN: entry.ORIGIN,
                  CT_NO: "",
                  BAL: entry.BAL,
                  LOT_NO: entry.LOT_NO,
                  EXPIRE_DATE: entry.EXPIRE_DATE,
                  MANU_DATE: entry.MANU_DATE,
                  P_SIZE: entry.P_SIZE,
                  DESCRIPTION: entry.DESCRIPTION,
                  TLG_DO_DI_M_PK: entry.TLG_DO_DI_M_PK,
                  TLG_DO_M_HIS_PK: entry.TLG_DO_M_HIS_PK,
                  TLG_DO_M_PK: entry.TLG_DO_M_PK,
                  DOD_SEQ: entry.DOD_SEQ,
                  TLG_IT_ITEM_PK: entry.TLG_IT_ITEM_PK,
                  PK: "",
                  TLG_DO_D_PK: entry.TLG_DO_D_PK,
                });
              }
            });
            this.masterData.TCO_COMPANY_PK = this.doNoData.TCO_COMPANY_PK;
            this.masterData.TCO_BUSPLACE_PK = this.doNoData.TCO_BUSPLACE_PK;
            // this.masterData.DI_NO   = ''
            // this.masterData.DI_DATE   = ''
            this.masterData.DO_NO = this.doNoData.DO_NO;
            this.masterData.CONSIGNOR = this.doNoData.PARTNER_NAME;
            this.masterData.PARTNER_TYPE = this.doNoData.PARTNER_TYPE;
            this.masterData.INCOME_PLAN_DATE = this.doNoData.INCOME_PLAN_DATE;
            this.masterData.PARTNER_TYPE = this.doNoData.PARTNER_TYPE;
            this.masterData.STORAGE_TYPE = this.doNoData.STORAGE_TYPE;
            this.masterData.OUT_STATUS = "";
            this.masterData.ADDR1 = this.doNoData.ADDR1;
            this.masterData.TRUCT_CONTAINER_NO =
              this.doNoData.TRUCT_CONTAINER_NO;
            this.masterData.CONSIG_PIC = this.doNoData.CONSIG_PIC_NAME;
            //this.masterData.STATUS            = ''
            this.masterData.CONTACT_NO = this.doNoData.CONTACT_NO;
            this.masterData.DESCRIPTION = this.doNoData.DESCRIPTION;
            this.masterData.TLG_DO_M_PK = this.doNoData.TLG_DO_M_PK;
            this.masterData.TLG_DO_M_HIS_PK = this.doNoData.TLG_DO_M_HIS_PK;

            this.$refs.grdDoNoDetail.Clear();
            if (count > 0) {
              this.$refs.alertDialog.showAlert(
                "warning",
                "warning",
                this.$t("can_not_add_item") + " : (" + count + ") " + mesg
              );
            }
          } else {
            this.$refs.alertDialog.showAlert(
              "warning",
              "warning",
              this.$t("save_before_continue")
            );
          }
        }
      }
    },
    locationClose(val) {
      if (val) {
        if (this.$refs.grdLocation.getSelectRowsData().length > 0) {
          let self = this;
          let mesg = "";
          let count = 0;

          this.$refs.grdLocation.getSelectRowsData().forEach((entry) => {
            let idx = self.$refs.grdDetail2
              .getDataSource()
              .findIndex((d) => d["PALLET_NO"] == entry.PALLET_NO);
            if (idx >= 0) {
              count = count + 1;
              mesg = mesg + " - " + entry.PALLET_NO;
            } else {
              self.$refs.grdDetail2.addRowStruct({
                SEQ: self.$refs.grdDetail2.getDataSource().length + 1,
                CATEROGY: entry.STRG_NAME,
                LOCATION: entry.LOCATION_ID,

                PALLET_NO: entry.PALLET_NO,
                ITEM_CODE: self.detailData.ITEM_CODE,
                ITEM_NAME: self.detailData.ITEM_NAME,
                UOM: self.detailData.UOM,
                WEIGHT_UNIT: entry.WEIGHT_UNIT,
                QTY: entry.QTY,
                TOTAL_WEIGHT: entry.TOTAL_WEIGHT,
                LOT_NO: self.detailData.LOT_NO,
                EXPIRE_DATE: entry.EXPIRE_DATE,
                MANU_DATE: self.detailData.MANU_DATE,
                P_SIZE: self.detailData.P_SIZE,
                DESCRIPTION: self.detailData.DESCRIPTION,
                TLG_DO_DI_M_PK: self.masterData.PK,
                TLG_DO_DI_D_PK: self.detailData.PK,
                TLG_IN_STORAGE_PK: entry.TLG_IN_STORAGE_PK,
                PK: "",

                TLG_WMS_LOCATION_PK: entry.LOCATION_PK,
              });
            }
          });

          //     this.$refs.grdRIMapping.addRowStruct({

          // });
        }
      }
      this.$refs.grdLocation.Clear();
    },

    searcgMapping() {
      this.$refs.grdDetail2.loadData();
    },
    saveMapping() {
      this.$refs.confirmDialogSaveDetail.dialogIsShow = true;     
    },

    onSaveDetail() {
      this.reloadGrdDtl1 = true;
      this.$refs.grdDetail2.saveData();
    },
    

    setDataSourcedMapping() {
      if (this.reloadGrdDtl1 == true) {
        //this.reloadGrdDtl1 = false;
        // this.reloadGrdDtl1Mapping = false;
        //this.$refs.grdDetail2.reFresh();
        this.$refs.grdDetail1.loadData();
      }
    },

    delMapping() {
      this.$refs.grdDetail2.deleteRows();
    },

    onDeleteMapping() {},
  },
};
</script>
