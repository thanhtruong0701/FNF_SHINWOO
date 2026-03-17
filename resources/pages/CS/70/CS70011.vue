<template>
	<DefaultLayout ref="masterLayout" :title-detail="$t('request')" @onHideDetail="hideMasterLayoutDetail">
	
		<template v-slot:dashboard>
			<v-row no-gutters>
				<v-col md="12" class="pa-2 py-0">
					<v-card class="pa-2 py-0 rounded" outlined tile>
						<v-row class="pt-1" align="center" justify="space-between">
							<v-col md="3" class="pt-2">
								<BaseCardLabel :title="$t('today')">
									<template v-slot:append>
										<BaseDatePicker v-model="dashboard.TODAY" default readonly>
										</BaseDatePicker>
									</template>
								</BaseCardLabel>
							</v-col>
							<v-col md="3" class="pt-2">
								<BaseCardLabel :title="$t('moving_request')" :value="dashboard.L_MOVE_REQ" />
							</v-col>
							<v-col md="3" class="pt-2">
								<BaseCardLabel :title="$t('moving_result_process')" :value="dashboard.L_MOVE_PROCESS" />
							</v-col>
							<v-col md="3" class="pt-2">
								<BaseCardLabel :title="$t('moving_completion')" :value="dashboard.L_MOVE_COMPLET" />
							</v-col>
						</v-row>
					</v-card>
				</v-col>
			</v-row>
	
		</template>
	
		<template v-slot:masterFillter>
			<v-row :disabled="isProcessing" no-gutters>
				<v-col md="12">
					<v-card class="pa-2 py-0 rounded" outlined tile>
						<v-row class="pt-1" align="center" justify="space-between">
							<v-col md="3" class="pt-2">
								<BaseSelect :label="$t('company')" v-model="fCompanyPK" :lstData="lstCompany" item-text="TEXT" item-value="PK" disableSearch />
							</v-col>
							<v-col md="3" class="pt-2">
								<BaseSelect :label="$t('biz_center')" v-model="fBizCenterPK" :lstData="lstBiz" item-text="TEXT" item-value="PK" disableSearch />
							</v-col>
							<v-col md="2" class="pt-2">
							</v-col>
							<v-col md="4" class="pt-3" align="right" justify="space-between">
								<v-row justify="end" class="mr-1">
									<v-spacer></v-spacer>
									<BaseButton icon_type="search" :btn_text="$t('search')" @onclick="masterSearch" />
									<BaseButton icon_type="add_new" :btn_text="$t('add_new')" @onclick="masterAddNew" />
									<BaseButton icon_type="update" :btn_text="$t('update')" @onclick="masterUpdate" />
									<BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="masterPrint('excel')" />
									<BaseButton icon_type="pdf" :btn_text="$t('pdf')" @onclick="masterPrint('pdf')" />
								</v-row>
							</v-col>
						</v-row>
						<v-row class="pt-0" align="center" justify="space-between">
							<v-col md="2" class="pt-0">
								<BaseDatePicker :label="$t('slip_date_from')" v-model="fSLIP_DATE_FROM" start />
							</v-col>
							<v-col md="2" class="pt-0">
								<BaseDatePicker :label="$t('slip_date_to')" v-model="fSLIP_DATE_TO" default />
							</v-col>
							<v-col md="2" class="pt-0">
								<BaseInput v-model="fSLIP_NO" :label="$t('slip_no')" @keyPressEnter="masterSearch" />
							</v-col>
							<v-col md="2" class="pt-0">
								<BaseInput v-model="fCONSIGNOR" :label="$t('consignor')" @keyPressEnter="masterSearch" />
							</v-col>
							<v-col md="2" class="pt-0">
								<BaseInput v-model="fFROM_LOCATION" :label="$t('from_location')" @keyPressEnter="masterSearch" />
							</v-col>
							<v-col md="2" class="pt-0">
								<BaseInput v-model="fTO_LOCATION" :label="$t('to_location')" @keyPressEnter="masterSearch" />
							</v-col>
						</v-row>
						<v-row class="pt-0" align="center" justify="space-between">
							<v-col md="2" class="pt-0">
								<BaseInput v-model="fRO_NO_DETAIL" :label="$t('ro_no_detail')" @keyPressEnter="masterSearch" />
							</v-col>
							<v-col md="2" class="pt-0">
								<BaseInput v-model="fITEM" :label="$t('item')" @keyPressEnter="masterSearch" />
							</v-col>
							<v-col md="2" class="pt-0">
								<BaseInput v-model="fREMARK" :label="$t('remark')" @keyPressEnter="masterSearch" />
							</v-col>
							<v-col md="2" class="pt-0">
								<BaseSelect :label="$t('Slip_Type')" v-model="fSlipType" :lstData="lstSlipType" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
							</v-col>
							<v-col md="2" class="pt-0">
								<BaseSelect :label="$t('status')" v-model="fStatus" :lstData="lstStatus" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
							</v-col>
							<v-col md="2" class="pt-0">
								<BaseSelect :label="$t('moving_status')" v-model="fMoveStatus" :lstData="lstMoveStatus" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
							</v-col>
						</v-row>
					</v-card>
					<v-row class="pt-1" align="center" justify="space-between">
						<v-col md="12" class="pt-0">
							<DataGridView ref="grdMaster" :header="header1" sel_procedure="CW_SEL_CS70011_2_NOCACHE" :filter_paras="filterPara1" :max_height="limitHeight" @is_process="isProcessing = $event" @cellDblClickData="masterCellDblClickData" />
						</v-col>
					</v-row>
				</v-col>
			</v-row>
		</template>
	
		<template v-slot:detailContent="{ DataLayout }">
			<v-row :disabled="isProcessing" no-gutters>
				<v-col md="12">
					<v-card class="pa-2 py-0 rounded" outlined tile>
						<v-row class="pt-1" align="center" justify="space-between">
							<v-col md="3" class="pt-2">
								<BaseSelect :label="$t('company')" v-model="masterData.TCO_COMPANY_PK" :lstData="lstCompany" item-text="TEXT" item-value="PK" disableSearch />
							</v-col>
							<v-col md="3" class="pt-2">
								<BaseSelect :label="$t('biz_center')" v-model="masterData.TAC_ABPL_PK" :lstData="lstBiz2" item-text="TEXT" item-value="PK" disableSearch />
							</v-col>
							<v-col cols="1" class="text-right" style="color: red; padding: 0px 0px 0px 0px">
								<Label>{{ masterData.STATUS }}</Label>
							</v-col>
							<v-col md="5" class="pt-2" align="right" justify="space-between">
								<v-row justify="end" class="mr-1">
									<v-spacer></v-spacer>
									<BaseButton icon_type="add_new" :btn_text="$t('new')" @onclick="detailAddNew" />
									<BaseButton icon_type="save" :btn_text="$t('save')" @onclick="detailSave" v-show="masterData.SLIP_STATUS != 3" />
									<BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="detailComfirm" v-show="masterData.SLIP_STATUS != 3" />
									<BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="detailCancel" v-show="masterData.SLIP_STATUS == 3" />
									<BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="detailDelete" v-show="masterData.SLIP_STATUS != 3" />
									<BaseButton icon_type="print" :btn_text="$t('print')" @onclick="detailPrint" />
								</v-row>
							</v-col>
						</v-row>
						<v-row class="pt-1" align="center" justify="space-between">
							<v-col md="3" class="pt-0">
								<BaseInput v-model="masterData.SLIP_NO" :label="$t('slip_no')" readonly />
							</v-col>
							<v-col md="3" class="pt-0">
								<BaseDatePicker v-model="masterData.MOV_PLAN_DATE" :label="$t('moving_plan_date_star')" />
							</v-col>
							<v-col md="3" class="pt-0">
								<BaseDatePicker v-model="masterData.SLIP_DATE" :label="$t('slip_date')" />
							</v-col>
							<v-col md="3" class="pt-0">
								<BaseSelect :label="$t('Slip_Type')" v-model="masterData.SLIP_TYPE" :lstData="lstSlipType" item-text="NAME" item-value="CODE" :readonly="itemsCount > 0" />
							</v-col>
						</v-row>
						<v-row class="pt-1" align="center" justify="space-between">
							<v-col md="3" class="pt-0">
								<BaseSelect :label="$t('slip_status')" v-model="masterData.SLIP_STATUS" :lstData="lstStatus" item-text="NAME" item-value="CODE" readonly />
							</v-col>
							<v-col md="3" class="pt-0">
								<BaseSelect :label="$t('moving_status')" v-model="masterData.MOVING_STATUS" :lstData="lstMoveStatus" item-text="NAME" item-value="CODE" readonly />
							</v-col>
							<v-col md="3" class="pt-0">
								<BaseInput v-model="masterData.DESCRIPTION" :label="$t('remark')" />
							</v-col>
							<v-col md="3" class="pt-0">
								<BaseSelect :label="$t('storage_type')" v-model="masterData.STORAGE_TYPE" :lstData="lstStorageType" item-text="NAME" item-value="CODE" readonly />
							</v-col>
						</v-row>
						<v-row class="pt-1" align="center" justify="space-between">
							<v-col md="8" class="pt-2">
							</v-col>
							<v-col md="4" class="pt-2" align="right" justify="space-between">
								<v-row justify="end" class="mr-1">
									<v-spacer></v-spacer>
									<BaseButton icon_type="find" :btn_text="$t('stock')" @onclick="showStock" />
									<BaseButton icon_type="set" :btn_text="$t('set_location')" @onclick="showToLocation" />
									<BaseButton icon_type="delete" :btn_text="$t('delete_detail')" @onclick="detailRowDelete" />
								</v-row>
							</v-col>
						</v-row>
						<v-row class="pt-1" align="center" justify="space-between">
							<v-col md="12" class="pt-0">
								<DataGridView ref="grdDetail1" :header="header2" :filter_paras="filterPara2" sel_procedure="CW_SEL_CS70011_4_NOCACHE" upd_procedure="CW_UPD_CS70011_4" :update_paras="[ 'SEQ', 'PK', 'TLG_MOV_LOCATION_M_PK', 'TLG_WMS_STOCK_CUR_D_PK', 'TLG_WMS_LOCATION_PK', 'TLG_IN_STORAGE_PK', 'EXPIRE_DATE', 'MANUFACT_DATE', 'DESCRIPTION', 'TO_LOCATION', 'TO_LOCATION_MOD','FROM_LOCATION','QTY','WEIGHT_UNIT']" :max_height="DataLayout.windowHeight * 0.5" @is_process="isProcessing = $event" select_mode="Multiple" @setDataSource="onAfterLoadGrid(1)" />
							</v-col>
						</v-row>
					</v-card>
				</v-col>
			</v-row>
	
		</template>
	
		<Modal ref="stock" width="1300px" :title="$t('stock')" @close="stockClose">
			<template v-slot:body>
				<v-row class="pt-1" align="center" justify="space-between">
					<v-col cols="6" class="pt-0">
						<BaseSelect :label="$t('storage_type')" v-model="masterData.STORAGE_TYPE" :lstData="lstStorageType" item-text="NAME" item-value="CODE" :readonly="isNoAllowEdit" />
					</v-col>
					<v-col cols="6" class="pt-0">
						<v-row>
							<v-spacer></v-spacer>
							<BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdStock.loadData()" />
						</v-row>
					</v-col>
				</v-row>
				<v-row class="pt-0" align="center" justify="space-between">
					<v-col cols="2" class="pt-0">
						<BaseInput v-model="stockStorageName" :label="$t('storage_name')" @keyPressEnter="$refs.grdStock.loadData()" />
					</v-col>
					<v-col cols="2" class="pt-0">
						<BaseInput v-model="stockLocID" :label="$t('loc_id')" @keyPressEnter="$refs.grdStock.loadData()" />
					</v-col>
					<v-col cols="2" class="pt-0">
						<BaseInput v-model="stockRONo" :label="$t('ro_no')" @keyPressEnter="$refs.grdStock.loadData()" />
					</v-col>
					<v-col cols="2" class="pt-0">
						<BaseInput v-model="stockItem" :label="$t('item')" @keyPressEnter="$refs.grdStock.loadData()" />
					</v-col>
					<v-col cols="2" class="pt-0">
						<BaseInput v-model="stockLotNo" :label="$t('lot_no')" @keyPressEnter="$refs.grdStock.loadData()" />
					</v-col>
					<v-col cols="2" class="pt-0">
						<BaseInput v-model="stockPalletNo" :label="$t('pallet_no')" @keyPressEnter="$refs.grdStock.loadData()" />
					</v-col>
				</v-row>
	
				<v-row class="pt-1" align="center" justify="space-between">
					<v-col md="12" class="pt-0">
						<DataGridView ref="grdStock" :header="header3" sel_procedure="CW_SEL_CS70011_5_NOCACHE" :filter_paras="filterPara3" :max_height="300" @is_process="isProcessing = $event" select_mode="Multiple" />
					</v-col>
				</v-row>
				<v-row class="pt-1" align="center" justify="space-between">
					<v-col md="8" class="pt-0">
					</v-col>
					<v-col md="4" class="pt-0" align="right">
						<v-row :disabled="isProcessing">
							<v-spacer></v-spacer>
							<BaseButton icon_type="set" :btn_text="$t('select')" @onclick="onClickButton('btnSelectItemStock')" />
							<BaseButton icon_type="delete" :btn_text="$t('remove')" @onclick="onClickButton('btnRemoveItemStock')" />
						</v-row>
	
					</v-col>
				</v-row>
				<v-row class="pt-1" align="center" justify="space-between">
					<v-col md="12" class="pt-0">
						<DataGridView ref="grdSelectStock" :header="header3" sel_procedure="" :filter_paras="filterPara4" :max_height="250" @is_process="isProcessing = $event" select_mode="Multiple" />
					</v-col>
				</v-row>
			</template>
		</Modal>
	
		<Modal ref="location" width="800px" :title="$t('location')">
			<template v-slot:body>
				<v-row>
					<v-col cols="6">
						<BaseSelect :label="$t('storage_type')" v-model="masterData.STORAGE_TYPE" :lstData="lstStorageType" item-text="NAME" item-value="CODE" readonly />
					</v-col>
					<v-col cols="3">
						<BaseSelect :label="$t('type')" v-model="locFilterPK" :lstData="lstLocFilter" item-text="NAME" item-value="CODE" disableSearch />
					</v-col>
					<v-col cols="3">
						<v-row>
							<BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdLocation.loadData()" />
						</v-row>
					</v-col>
				</v-row>
				<v-row>
					<v-col cols="6">
						<BaseInput v-model="locatoinStorageName" :label="$t('storage_name')" />
					</v-col>
					<v-col cols="6">
						<BaseInput v-model="locatoinLocID" :label="$t('loc_id')" />
					</v-col>
				</v-row>
				<v-row style="margin-top: 20px">
					<v-col>
						<DataGridView ref="grdLocation" :header="header4" sel_procedure="LG_SEL_COMM_LOCATION_2_V2" :filter_paras="filterPara5" :max_height="300" @is_process="isProcessing = $event" @cellDblClickData="locationCellDblClickData" />
					</v-col>
				</v-row>
			</template>
		</Modal>
	
		<AlertDialog ref="alertDialog" />
		<ConfirmDialog ref="confirmDialog" :dialogInfo="[$t('do_you_want_delete')]" @onConfirm="onDelete()" />
	
		<ConfirmDialog ref="confirmDialog2" :dialogInfo="[$t('do_you_want_confirm_this_slip')]" @onConfirm="onCONFIRM()" />
		<ConfirmDialog ref="confirmDialog3" :dialogInfo="[$t('do_you_want_cancel_this_slip')]" @onConfirm="onCANCEL()" />
		<ConfirmDialog ref="confirmDialogSave" :dialogInfo="[$t('do_you_want_save_data')]" @onConfirm="onSave()" />
	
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
    locFilterPK: null,
		lstLocFilter:[],
    header1: [],
    header2: [],
    header3: [],
    header4: [],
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
    lstSlipType: [],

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
      SLIP_STATUS: 1,
      MOVING_STATUS: null,
      TCO_COMPANY_PK: null,
      TAC_ABPL_PK: null,
      SLIP_NO: null,
      MOV_PLAN_DATE: null,
      SLIP_DATE: null,
      DESCRIPTION: null,
      STORAGE_TYPE: "MAN",
      SLIP_TYPE: null,
    },

    isNoAllowEdit: false,
    stockStorageName: null,
    stockLocID: null,

		stockRONo: null, stockItem: null, stockLotNo: null, stockPalletNo: null,

    locatoinLocID: null,

    itemsCount: 0,
    old_mdata: {},

    f_num1: 0,
    f_num3: 0,
    f_num2: 0,
  }),

  computed: {
		filterPara1(){ return [ this.fCompanyPK, this.fBizCenterPK, this.fSLIP_DATE_FROM, this.fSLIP_DATE_TO, this.fSLIP_NO, this.fCONSIGNOR, this.fFROM_LOCATION, this.fTO_LOCATION, this.fRO_NO_DETAIL, this.fITEM, this.fREMARK, this.fStatus, this.fMoveStatus, this.fSlipType, ]},
		filterPara2(){ return [this.masterData.PK]},
		filterPara3(){ return [ this.masterData.TCO_COMPANY_PK, this.masterData.TAC_ABPL_PK, this.masterData.STORAGE_TYPE, this.stockStorageName, this.stockLocID, this.stockRONo, this.stockItem, this.stockLotNo,this.stockPalletNo]},
		filterPara4(){ return [] },
		filterPara5(){ return [ this.masterData.TAC_ABPL_PK, this.masterData.STORAGE_TYPE, this.locatoinStorageName, this.locatoinLocID, this.masterData.SLIP_TYPE, this.locFilterPK ]},
    user() {
      return this.$store.getters["auth/user"];
    },
		limitHeight() {
      return this.windowHeight * 0.55;
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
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
    initHeader(){
      this.header1 = [
        { dataField: 'SLIP_NO', caption: this.$t('slip_no'), allowEditing: false, allowMerge: true, },
        { dataField: 'SLIP_TYPE', caption: this.$t('Slip_Type'), allowEditing: false, allowMerge: true, lookup: { dataSource: this.lstSlipType, displayExpr: 'NAME', valueExpr: 'CODE', }, },
        { dataField: 'SLIP_STATUS', caption: this.$t('slip_status'), allowEditing: false, allowMerge: true, lookup: { dataSource: this.lstStatus, displayExpr: 'NAME', valueExpr: 'CODE', }, },
        { dataField: 'MOVING_STATUS', caption: this.$t('moving_status'), allowEditing: false, allowMerge: true, },
        { dataField: 'CONSIGNOR', caption: this.$t('consignor'), allowEditing: false, allowMerge: true, },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, allowMerge: true, },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, allowMerge: true, },
        { dataField: 'UOM', caption: this.$t('uom'), allowEditing: false, allowMerge: true, },
        { dataField: 'FROM_LOCATION', caption: this.$t('from_location'), allowEditing: false, },
        { dataField: 'TO_LOCATION', caption: this.$t('to_location'), allowEditing: false, },
        { dataField: 'WEIGHT_UNIT', caption: this.$t('weight_unit'), allowEditing: false, formatFloat: this.f_num1, },
        { dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.f_num2, },
        { dataField: 'TOTAL_WEIGHT', caption: this.$t('total_weight'), allowEditing: false, formatFloat: this.f_num3, },
        { dataField: 'PK', caption: this.$t('pk'), visible: false, },
      ]
      this.header2 = [
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, },
        { dataField: 'SLIP_STATUS', caption: this.$t('slip_status'), allowEditing: false, lookup: { dataSource: this.lstStatus, displayExpr: 'NAME', valueExpr: 'CODE', }, },
        { dataField: 'MOVING_STATUS', caption: this.$t('moving_status'), allowEditing: false, lookup: { dataSource: this.lstMoveStatus, displayExpr: 'NAME', valueExpr: 'CODE', }, },
        { dataField: 'FROM_STORAGE', caption: this.$t('from_storage'), allowEditing: false, },
        { dataField: 'FROM_LOCATION', caption: this.$t('from_location'), allowEditing: false, },
        { dataField: 'TO_STORAGE', caption: this.$t('to_storage'), allowEditing: false, },
        { dataField: 'TO_LOCATION', caption: this.$t('to_location'), allowEditing: false, visible: false },
        { dataField: 'TO_LOCATION_MOD', caption: this.$t('to_location'), allowEditing: true, },
				{ dataField: 'REF_BARCODE', caption: this.$t('ref_barcode'), allowEditing: false, },
        { dataField: 'OLD_PALLET_ID', caption: this.$t('old_pallet_id'), allowEditing: false, },
        { dataField: 'NEW_PALLET_ID', caption: this.$t('new_pallet_id'), allowEditing: false, },
        { dataField: 'CONSIGNOR', caption: this.$t('consignor'), allowEditing: false, },
        { dataField: 'RO_NO', caption: this.$t('ro_no'), allowEditing: false, },
        { dataField: 'RO_DATE', caption: this.$t('ro_date'), dataType: 'date', },
        { dataField: 'CATEROGY', caption: this.$t('category'), allowEditing: false, },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },
        { dataField: 'WEIGHT_UNIT', caption: this.$t('weight_unit'), allowEditing: false, formatFloat: this.f_num1, },
        { dataField: 'QTY', caption: this.$t('move_qty'), allowEditing: true, formatFloat: this.f_num2, bgColor: '#FFFF00' },
        { dataField: 'BC_QTY', caption: this.$t('pallet_qty'), allowEditing: false, formatFloat: this.f_num2, },
        { dataField: 'TOTAL_WEIGHT', caption: this.$t('total_weight'), allowEditing: false, formatFloat: this.f_num3, },
        { dataField: 'P_SIZE', caption: this.$t('p_size'), allowEditing: false, },
        { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false, },
        { dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: true, dataType: 'date', bgColor: '#FFFF00' },
        { dataField: 'MANUFACT_DATE', caption: this.$t('manufact_date'), allowEditing: true, dataType: 'date', bgColor: '#FFFF00'},
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true, bgColor: '#FFFF00'},
        { dataField: 'DIVIDE_NO', caption: this.$t('divide_no'), allowEditing: false },
        { dataField: 'OLD_PALLET_NO_DIV', caption: this.$t('pallet_id_for_div'), allowEditing: false, },
        { dataField: 'PK', caption: this.$t('pk'), visible: false, },
        { dataField: 'TLG_MOV_LOCATION_M_PK', caption: this.$t('tlg_mov_location_m_pk'), visible: false, },
        { dataField: 'TLG_WMS_STOCK_CUR_D_PK', caption: this.$t('tlg_wms_stock_cur_d_pk'), visible: false, },
        { dataField: 'TLG_WMS_LOCATION_PK', caption: this.$t('tlg_wms_location_pk'), visible: false, },
        { dataField: 'TLG_IN_STORAGE_PK', caption: this.$t('tlg_in_storage_pk'), visible: false, },
      ]
      this.header3 = [
        { dataField: 'STORAGE_TYPE_NM', caption: this.$t('storage_type_nm'), allowEditing: false, },
        { dataField: 'STRG_NAME', caption: this.$t('strg_name'), allowEditing: false, },
        { dataField: 'LOCATION_ID', caption: this.$t('location_id'), allowEditing: false, },
        { dataField: 'PALLET_NO', caption: this.$t('pallet_no'), allowEditing: false, },
				{ dataField: 'REF_BARCODE', caption: this.$t('ref_barcode'), allowEditing: false, },
        { dataField: 'CONSIGNOR', caption: this.$t('consignor'), allowEditing: false, },
        { dataField: 'RO_NO', caption: this.$t('ro_no'), allowEditing: false, },
        { dataField: 'RO_DATE', caption: this.$t('ro_date'), dataType: 'date', },
        { dataField: 'CATEROGY', caption: this.$t('category'), allowEditing: false, },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },
        { dataField: 'WEIGHT_UNIT', caption: this.$t('weight_unit'), allowEditing: false, formatFloat: this.f_num1, },
        { dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.f_num2, },
        { dataField: 'TOTAL_WEIGHT', caption: this.$t('total_weight'), allowEditing: false, formatFloat: this.f_num3, },
        { dataField: 'P_SIZE', caption: this.$t('p_size'), allowEditing: false, },
        { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false, },
        { dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'MANUFACT_DATE', caption: this.$t('manufact_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), },
        { dataField: 'PK', caption: this.$t('pk'), visible: false, },
    ]
      this.header4 = [
        { dataField: 'LOCATION_ID', caption: this.$t('location_id'), allowEditing: false, },
        { dataField: 'LOC_STATUS', caption: this.$t('loc_status'), allowEditing: false, },
        { dataField: 'STORAGE_TYPE_NM', caption: this.$t('storage_type_nm'), allowEditing: false, },
        { dataField: 'STRG_ID', caption: this.$t('strg_id'), allowEditing: false, },
        { dataField: 'STRG_NAME', caption: this.$t('strg_name'), allowEditing: false, },
        { dataField: 'STORAGE_TYPE', caption: this.$t('storage_type'), allowEditing: false, },
        { dataField: 'INCOMING_PLAN_DATE', caption: this.$t('incoming_plan_date'), allowEditing: false, },
        { dataField: 'TLG_IN_STORAGE_PK', caption: this.$t('tlg_in_storage_pk'), allowEditing: false, },
        { dataField: 'LOCATION_PK', caption: this.$t('location_pk'), allowEditing: false, visible: false, },
      ]
    },

		onClickButton(obj) {
      switch (obj) {
        case 'btnSearch':
          this.$refs.grdStock.loadData();
          break;
        case 'btnSelectItemStock':
          var arrRowSelected = this.$refs.grdStock.getSelectRowsData();
          for (var i = 0; i < arrRowSelected.length; i++) {
            this.onAddGrd1(arrRowSelected[i]);
          }
          break;
        case 'btnGetItemStock':
          this.callBackData(this.$refs.grdSelectStock.getDataSource());
          break;
        case 'btnRemoveItemStock':
          this.$refs.grdSelectStock.deleteRows();
          break;
      }
    },  
		onAddGrd1(entry) {
      let idx = this.$refs.grdSelectStock.getDataSource().findIndex((d) => d["PK"] == entry.PK);
      if (idx >= 0) {
        this.$refs.alertDialog.showAlert("warning", "warning", this.$t("duplicate_data"));
      } else {
        this.$refs.grdSelectStock.addRowStruct({
          PK: entry.PK,        
          STORAGE_TYPE_NM: entry.STORAGE_TYPE_NM,
          STRG_NAME: entry.STRG_NAME,
          LOCATION_ID: entry.LOCATION_ID,
					PALLET_NO: entry.PALLET_NO,
					REF_BARCODE: entry.REF_BARCODE,
					CONSIGNOR: entry.CONSIGNOR,
					RO_NO: entry.RO_NO,
					RO_DATE: entry.RO_DATE,
					CATEROGY: entry.CATEROGY,
          ITEM_CODE: entry.ITEM_CODE,
          ITEM_NAME: entry.ITEM_NAME,         
          WEIGHT_UNIT: entry.WEIGHT_UNIT,          
          QTY: entry.QTY,
          BC_QTY: entry.QTY,
					TOTAL_WEIGHT: entry.TOTAL_WEIGHT,
          P_SIZE: entry.P_SIZE,
          LOT_NO: entry.LOT_NO,
          EXPIRE_DATE: entry.EXPIRE_DATE,
          MANUFACT_DATE: entry.MANUFACT_DATE,
          DESCRIPTION: entry.DESCRIPTION               
        });
      }
    },

    onAfterLoadGrid(id) {
      this.itemsCount = this.$refs.grdDetail1.getDataSource().length;
    },
    async dashboardLoad() {
      const dso = {
        type: "control",
        selpro: "CW_SEL_CS70011_1",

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
        ["CS0004", "CS0001", "LGIN0220", "CS0014","CS0024"],
        this.user.TCO_COMPANY_PK
      );

      this.lstStatus = lstCommoncode[0];
      this.lstMoveStatus = lstCommoncode[1];
      this.lstStorageType = lstCommoncode[2];
      this.lstSlipType = lstCommoncode[3];
      this.lstLocFilter = lstCommoncode[4];
      this.initHeader()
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
      this.itemsCount = 0;
      let old_COMPANY = this.masterData.TCO_COMPANY_PK;
      let old_SLIP_TYPE = this.masterData.SLIP_TYPE;
      let old_TAC_ABPL_PK = this.masterData.TAC_ABPL_PK;      
      let curDate = this._CurrentDate('');
      this.masterData = {
        _rowstatus: "",
        PK: null,
        STATUS: "",
        SLIP_STATUS: 1,
        MOVING_STATUS: null,
        TCO_COMPANY_PK: old_COMPANY,
        TAC_ABPL_PK: old_TAC_ABPL_PK,
        SLIP_NO: null,
        MOV_PLAN_DATE: curDate,
        SLIP_DATE: curDate,
        DESCRIPTION: null,
        STORAGE_TYPE: "MAN",
        SLIP_TYPE: old_SLIP_TYPE,
      };

      if (this.$refs.grdDetail1) {
        this.$refs.grdDetail1.Clear();
      }

      if (val) {
        this.masterSearch();
      }
    },
    detailPrint() {
      if (this._hasValue(this.masterData.PK)) {
        this.onReport(this.masterData.PK, this.masterData.TAC_ABPL_PK);
      }

    },
    masterPrint(type) {
      let selectRows = this.$refs.grdMaster.getSelectRowsData().length;
      if (selectRows == 0) {
        this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
        return;
      }
      this.onReport(this.$refs.grdMaster.getSelectRowsData()[0].PK, this.$refs.grdMaster.getSelectRowsData()[0].TCO_BUSPLACE_PK,type);
    },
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
    masterAddNew() {
      this.hideMasterLayoutDetail();
      this.$refs.masterLayout.showDetail();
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
        selpro: "CW_SEL_CS70011_3_NOCACHE",
        updpro: " CW_UPD_CS70011_3",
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
          "STORAGE_TYPE",
          "SLIP_TYPE",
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

    showStock() {
      try {
        if (this.$refs.grdDetail1.getDataSource().length > 0) {
          this.isNoAllowEdit = true;
        } else {
          this.isNoAllowEdit = false;
        }
      } catch {
        this.isNoAllowEdit = false;
      }
      
      this.$refs.stock.show();
    },

    detailAddNew() {
      this.hideMasterLayoutDetail();
    },
    detailSave() {
      this.$refs.confirmDialogSave.dialogIsShow = true;
      //this.onControl("update");
    },
    onSave()
    {
      this.onControl("update");
    },

    detailComfirm() {
      this.$refs.confirmDialog2.dialogIsShow = true;
    },
    async onCONFIRM() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS70011_CONFIRM",
        para: ["CONFIRM", this.masterData.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success", "success", "", 5000);
        this.onControl();
      }
    },
    detailCancel() {
      this.$refs.confirmDialog3.dialogIsShow = true;
    },

    async onCANCEL() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS70011_CONFIRM",
        para: ["CANCEL", this.masterData.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.onControl();
      }
    },
    detailDelete() {
      this.$refs.confirmDialog.dialogIsShow = true;
    },
    onDelete() {
      this.onControl("delete");
    },

    stockClose(val) {
      if (val == true) {
        if (this.$refs.grdSelectStock.getDataSource().length > 0) {
          let self = this;
          let mesg = "";
          let count = 0;

          this.$refs.grdSelectStock.getDataSource().forEach((entry) => {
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
								REF_BARCODE: entry.REF_BARCODE,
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
          this.itemsCount = self.$refs.grdDetail1.getDataSource().length;
          this.$refs.grdStock.Clear();
					this.$refs.grdSelectStock.Clear();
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
    showToLocation() {
      try {
        if (this.$refs.grdDetail1.getDataSource().length > 0) {
          this.isNoAllowEdit = true;
        } else {
          this.isNoAllowEdit = false;
        }
      } catch {
        this.isNoAllowEdit = false;
      }

      this.$refs.location.show();
    },
    locationCellDblClickData(data) {
      if (this.$refs.grdLocation.getSelectRowsData().length > 0) {
        let row = this.$refs.grdLocation.getSelectRowsData()[0];
        this.$refs.grdDetail1.setCellSelected("TO_STORAGE", row.STRG_NAME);
        this.$refs.grdDetail1.setCellSelected(
          "TLG_WMS_LOCATION_PK",
          row.LOCATION_PK
        );
        this.$refs.grdDetail1.setCellSelected("TO_LOCATION", row.LOCATION_ID);
        this.$refs.grdDetail1.setCellSelected(
          "TLG_IN_STORAGE_PK",
          row.TLG_IN_STORAGE_PK
        );
        this.$refs.grdDetail1.unSelectRows();
        this.$refs.location.hide();
      }
    },
    detailRowDelete() {
      this.$refs.grdDetail1.deleteRows();
    },

    async onReport(PK, TAC_ABPL_PK,type) {
      let p_param = [PK];
      let report_no = "01";
      let report_path = "";
      let report_name = "";
      let excel = [];

      switch (report_no) {
        case "01": {
          report_path = "report/CS/70/rpt_CS70011_01.xlsx";
          report_name = "rpt_CS70011_01."+type;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{ range: "A1:P3", proc: "CW_RPT_BUSPLACE_INFO", params: [TAC_ABPL_PK] }, //header
                { range: "A5:P17", proc: "CW_RPT_CS70011_01_1_NOCACHE", params: [...p_param] }, //master
              ],
              insertRows: [{ startRow: 15, proc: "CW_RPT_CS70011_01_2_NOCACHE", params: [...p_param], stringColumns: ["ITEM_CODE", "ITEM_NAME"], }],
            },
          ];

          break;
        }

        default:
          report_path = "";
          break;
      }

      if (!report_path) {
        this.showNotification( "danger", this.$t("please_select_report"), "", 4000 );
        return;
      }

      const res = await this.$axios.$get('/dso/makereport', {
        responseType: "blob",
        params: {
          template: report_path,
          excel: JSON.stringify(excel),
					convert:type
        }
      });
      if (res) {
        this._ExcelSaveAs(res, report_name);
      } else {

        this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
      }

    },

  },
};
</script>
