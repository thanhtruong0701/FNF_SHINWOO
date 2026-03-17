<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
	<v-row no-gutters>
		<v-col :md="cols_left" class="clsLeft pa-0" v-show="this.isShowLeft">
			<v-card class="pa-2 pt-0">
				<v-row align="center" justify="space-between" class="pt-2">
					<v-col md="4" class="pt-0">
						<BaseDatePicker :label="$t('from_date')" v-model="modelSearch.P_FROM_DT" start />
					</v-col>
					<v-col md="1" class="pt-0">~</v-col>
					<v-col md="4" class="pt-0">
						<BaseDatePicker :label="$t('from_date')" v-model="modelSearch.P_TO_DT" default />
					</v-col>
					<v-col md="3" class="pt-0" style="text-align: right">
						<v-row justify="end" class="mr-1">
							<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearchLeft" />
						</v-row>
					</v-col>
				</v-row>
				<v-row align="center" justify="space-between">
					<v-col md="12" class="pt-0">
						<BaseSelect :label="$t('company')" v-model="modelSearch.P_TCO_COMPANY_PK" :lstData="dataList.lstCompany" item-text="TEXT" item-value="PK" @change="onChangeField('lstCompanySearch')" :readonly="isPopYN" />
					</v-col>
				</v-row>
				<v-row align="center" justify="space-between">
					<v-col md="9" class="pt-0">
						<BaseInput :label="$t('slip_no_search')" v-model="modelSearch.P_SEARCH_NO" />
					</v-col>
					<v-col md="3" class="pt-0"> </v-col>
				</v-row>
				<v-row align="center" justify="space-between">
					<v-col md="9" class="pt-0">
						<BaseSelect :label="$t('status')" v-model="modelSearch.P_STATUS" :lstData="dataList.lstStatus" item-text="NAME" item-value="CODE" :readonly="isPopYN" />
					</v-col>
					<v-col md="3" class="pt-0">
						<BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="modelSearch.P_EMP_YN" />
					</v-col>
				</v-row>
				<v-row>
					<v-col cols="12">
						<DataGridView column-resizing-mode="widget" ref="grdSearch" sel_procedure="LG_SEL_5030011_NOCACHE" select_mode="Single" :auto_load="false" :max_height="heightGridLeft" :filter_paras="filterPara1" @onSelectionChanged="onSelectionChangedLeft" @cellClick="OncellClickGridLeft" :header="headerListMaster01" />
					</v-col>
				</v-row>
			</v-card>
		</v-col>
		<v-col :md="cols_right1" class="pa-0">
			<v-card class="pa-2 pt-0">
				<v-row align="center" justify="space-between" class="pt-2">
					<v-col md="3" class="pt-0">
						<BaseInput :label="$t('slip_no')" readonly v-model="modelMaster.SLIP_NO" />
					</v-col>
					<v-col md="2" class="pt-0">
						<BaseDatePicker :label="$t('slip_date')" v-model="modelMaster.SLIP_DT" today />
					</v-col>
					<v-col class="pt-0" md="2" align="center">
						<b style="color:red; ">{{this.modelMaster.STATUS}}</b>
					</v-col>
					<v-col md="5" class="pt-0" style="text-align: right">
						<v-row justify="end" class="mr-1">
							<BaseButton icon_type="excel" :btn_text="$t('report')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnReport')" />
							<BaseButton icon_type="submit" :btn_text="$t('submit')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnSubmit')" />
							<BaseButton icon_type="add_new" :btn_text="$t('btn_new')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnAddNew')" />
							<BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnDelete')" />
							<BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnSaveMaster')" />

						</v-row>
					</v-col>
				</v-row>

				<v-row align="center" justify="space-between">
					<v-col md="6" class="pt-0">
						<BaseInput :label="$t('charger_nm')" readonly v-model="modelMaster.CHARGER_NM" />
					</v-col>
					<v-col md="6" class="pt-0">
					</v-col>
				</v-row>

				<v-row align="center" justify="space-between">
					<v-col md="6" class="pt-0">
						<BaseInput :label="$t('pl_id')" v-model="modelMaster.PL_NM" readonly>
							<template v-slot:append>
								<BaseButton v-show="!isPopYN" icon_type="find" onlyIcon @onclick="DLG_POP('PL_UNIT')" />
								<BaseButton v-show="!isPopYN" icon_type="clear" onlyIcon @onclick="(modelMaster.TLG_CO_COST_CENTER_PK = ''), (modelMaster.CENTER_ID = ''), (modelMaster.PL_NM = '')" />
							</template>
						</BaseInput>
					</v-col>
					<v-col md="6" class="pt-0">
						<BaseSelect :label="$t('warehouse')" v-model="modelMaster.IN_WH_PK" :lstData="dataList.lstWareHouse" item-text="TEXT" item-value="PK" />
					</v-col>
				</v-row>

				<v-row align="center" justify="space-between">
					<v-col md="6" class="pt-0">
						<BaseInput :label="$t('supplier')" v-model="modelMaster.SUPPLIER_NM" readonly>
							<template v-slot:append>
								<BaseButton v-show="!isPopYN" icon_type="find" onlyIcon @onclick="onClickLabel('SUPPLIER')" />
								<BaseButton v-show="!isPopYN" icon_type="clear" onlyIcon @onclick="onClearPartner" />
							</template>
						</BaseInput>
					</v-col>
					<v-col cols="6" class="pt-0">
						<BaseInput :label="$t('ref_no')" v-model="modelMaster.REF_NO" />
					</v-col>
				</v-row>

				<v-row align="center" justify="space-between">
					<v-col md="12" class="pt-0">
						<BaseInput :label="$t('remark')" v-model="modelMaster.DESCRIPTION" />
					</v-col>
				</v-row>

				<v-row align="center" class="pa-0">
					<v-col :cols="cols_left2" class="pt-0">
						<v-row align="center">
							<v-col md="2" class="pt-0" align="left">
								<v-row class="mr-1 justify-center">
									<BaseButton btn_type="icon" :icon_type="isShowLeft ? 'left' : 'right'" :btn_text="isShowLeft ?  $t('collapse') : $t('expand')" :disabled="isProcessing" @onclick="onShowLeft" />
									&nbsp;&nbsp;&nbsp;
									<BaseButton btn_type="icon" :icon_type="isShowHideCols ? 'eye_on' : 'eye_off'" :btn_text="isShowHideCols ? $t('hide_cols') : $t('show_cols')" :disabled="isProcessing" @onclick="onShowHideCols" />
								</v-row>
							</v-col>
							<v-col md="1" class="pt-0">
								<BaseInput :label="$t('items')" v-model="modelOthers.ITEMS" number="0" readonly />
							</v-col>
							<v-col md="2" class="pt-0">
								<BaseInput :label="$t('total_qty')" v-model="modelOthers.REQ_QTY_01" :number="formatNumber.REQ_QTY_01" readonly />
							</v-col>
							<v-col md="2" class="pt-0">
								<BaseInput :label="$t('total_amount')" v-model="modelOthers.TOTAL_AMT" :number="formatNumber.F_TOTAL_AMT" readonly />
							</v-col>
							<v-col md="2" class="pt-0">
								<v-row justify="begin" class="mr-1">
									<BaseButton icon_type="process" :btn_text="$t('cal_amt')" v-show="!isPopYN" :disabled="isProcessing" @onclick="onClickButton('btnCalAmt')" />
								</v-row>
							</v-col>
							<v-col md="2" class="pt-2">
								<BaseCheckbox :label="$t('auto_cal')" true-value="Y" false-value="N" v-model="modelOthers.AUTO_CAL" />
							</v-col>
							<v-col md="1" class="pt-0" align="right">
								<v-row justify="begin" class="mr-1">
									<BaseButton btn_type="icon" :icon_type="isShowRight ? 'right' : 'left'" :btn_text="isShowRight ?  $t('expand') : $t('collapse')" :disabled="isProcessing" @onclick="onShowRight" />
								</v-row>
							</v-col>
						</v-row>
						<v-row align="center">
							<v-col offset-md="4" md="8" class="pt-2" style="text-align: right">
								<v-row class="mr-1 justify-end">
									<BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing" @onclick="onClickButton('print2')" />
									<BaseButton icon_type="new" :btn_text="$t('add_po')" v-show="!isPopYN" :disabled="isPopYN ||isProcessing" @onclick="onClickButton('btnAddPO')" />
									<BaseButton icon_type="new" :btn_text="$t('add_freeitem')" v-show="!isPopYN" :disabled="isPopYN ||isProcessing" @onclick="onClickButton('btnFreeItem')" />
									<BaseButton icon_type="delete" :btn_text="$t('delete')" v-show="!isPopYN" :disabled="isPopYN ||isProcessing" @onclick="onClickButton('btnDeleteDetail')" />
									<BaseButton icon_type="select" :btn_text="$t('fill_to_select')" v-show="isPopYN" @onclick="onClickButton('btnSelectData')" />
								</v-row>
							</v-col>
						</v-row>
						<v-row align="center" justify="space-between">
							<DataGridView column-resizing-mode="widget" ref="grdDetail" sel_procedure="LG_SEL_5030011_2_NOCACHE" upd_procedure="lg_upd_5030011_2" :select_mode="isPopYN ? 'Multiple' : 'MultipleHideBox'" :auto_load="false" :max_height="heightGrid_detail" @row-updated="onCheckUpdated" @setDataSource="setDataSource" @cellDblClick="onCellDbClick" @cellClick="OncellClickGridRight" :filter_paras="filterPara2" :update_paras="[ 'PK','TLG_ST_INCOME_REQ_M_PK','SEQ','REF_NO','ST_ITEM_PK','ST_ITEM_CODE','ST_ITEM_NAME','ITEM_PK','ITEM_CODE','ITEM_NAME' ,'REQ_QTY_01','REQ_UOM_01','UNIT_PRICE','AMOUNT','VAT_RATE','VAT_AMOUNT','TOTAL_AMT','LOT_NO','DESCRIPTION' ,'REF_TABLE_NAME','REF_TABLE_PK','TLG_PO_PO_D_PK','TLG_PO_PR_D_PK','SO_NO','AC_NM','TAC_ABACCTCODE_PK','PL_NM','TAC_ABPL_PK','TLG_SA_SALEORDER_M_PK','TAC_ABBUDGET_PK','BUDGET_NM' ,'REF_QTY','REF_UOM','REF_QTY_2','REF_UOM_2' , 'EXPIRE_DATE_1', 'FREE_QTY_01', 'FREE_QTY_02', 'FREE_QTY_03', 'FREE_CODE_01', 'FREE_CODE_02', 'FREE_CODE_03', 'FREE_DATE_01', 'FREE_DATE_02', 'FREE_DATE_03' ]" :header="headerListDetail01"
									/>
						</v-row>
					</v-col>
					<v-col :cols="cols_right2" class="pt-0" v-show="this.isShowRight">
						<v-row no-gutters class="py-1">
							<v-col md="4" class="px-2 py-1">
								<BaseInput :label="$t('lot_no')" v-model="txtLotNo" />
							</v-col>
							<v-col md="4" class="px-2 py-1">
								<BaseInput :label="$t('print_qty')" v-model="txtPrintQty" number="0" />
							</v-col>
							<v-col md="4" class="px-2 py-1">
								<BaseInput :label="$t('bc_qty')" v-model="txtBCQty" number="0" />
							</v-col>
						</v-row>
						<v-row align="center" justify="space-between" no-gutters>
							<v-col md="12" class="px-2 py-1" align="right">
								<v-row justify="end" class="mr-1">
									<BaseButton icon_type="process" :btn_text="$t('generate')" :disabled="isProcessing" @onclick="onClickButton('generate')" />
									<BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('delete')" />
									<BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('save')" />
									<BaseButton icon_type="view" :btn_text="$t('view')" :disabled="isProcessing" @onclick="onClickButton('view')" />
								</v-row>
							</v-col>
						</v-row>
						<v-row align="center" justify="space-between" no-gutters>
							<v-col md="8" :class="`px-2 py-1 ${txtClass1}`" align="left">
								Total BC Qty: {{ this.txtTotalBcQty1.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) }}
							</v-col>
							<v-col md="4" class="px-2 py-1" align="right">
								<v-row justify="end" class="mr-1">
									<BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing" @onclick="onClickButton('print')" />
								</v-row>
							</v-col>
						</v-row>
						<v-row align="center" justify="space-between" no-gutters>
							<v-col md="12" class="py-1">
								<DataGridView column-resizing-mode="widget" ref="grdDetail02" sel_procedure="LG_SEL_5030011_3_NOCACHE" :auto_load="false" :max_height="heightGrdDetail02" :filter_paras="filterBC" :header="headerBC" upd_procedure="LG_UPD_5030011_3" :update_paras="paraGrdDetail2" :select_mode="'Multiple'" @onAfterLoadData="onAfterLoadData1" />
							</v-col>
						</v-row>
					</v-col>
				</v-row>
			</v-card>
		</v-col>
	</v-row>
	<free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></free-item-dialog>
	<cost-center-dialog ref="refPLCenter" :companyPK="user.P_TCO_COMPANY_PK" @returnData="callBackPLCenter"> </cost-center-dialog>
	<logistic-code-dialog ref="refLogisticCode" @callBackData="callBackLogisticCode"></logistic-code-dialog>
	<budget-dialog ref="refbudget" :companyPK="user.TCO_COMPANY_PK" @returnData="mappingBudget"></budget-dialog>
	<confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
	<alert-dialog ref="alertDialog"></alert-dialog>

	<partner-dialog ref="partnerDialog" @callBackData="mappingPartner" />
	<dynamic-dialog ref="dlg_pop" :selectedCompany="modelSearch.P_TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG"></dynamic-dialog>
	<po-dialog ref="refPODialog" @callBackData="callBackPO"></po-dialog>
	<account-dialog ref="accountDialog" :multiSelectMode="multiSelectMode" @returnAccountInfo="mappingAccount"></account-dialog>
	<warehouse-location-dialog ref="refWHLoc" @callBackData="callBackLocation"></warehouse-location-dialog>

	<v-sheet id="printHTML" ref="printHTML" class="d-none">
		<body style="margin: 0px; padding: 0px; font-family: Microsoft Sans serif;">
			<div>
				<table border="0" cellspacing="0" cellspadding="0" style="height: 100%; width: 100%; /*margin-bottom:18px*/" v-for="(page, idx) in printPerPage" :key="idx">
					<tbody>
						<tr no-gutters valign="top" v-for="(items ,index) in page" :key="index">
							<td v-for="(item ,index2) in items" :key="index2">
								<table border="0" cellspacing="0" cellspadding="0" style="height: 3in; width: 2in; table-layout: fixed;">
									<tbody>
										<colgroup>
											<col span="1" style="width: 0.2in;">
											<col span="1" style="width: 0.2in;">
											<col span="1" style="width: 0.2in;">
											<col span="1" style="width: 0.2in;">
											<col span="1" style="width: 0.2in;">
											<col span="1" style="width: 0.2in;">
											<col span="1" style="width: 0.2in;">
											<col span="1" style="width: 0.2in;">
											<col span="1" style="width: 0.2in;">
											<col span="1" style="width: 0.2in;">
										</colgroup>
										<tr>
											<td colspan="10" rowspan="1" style="font-size: 16px; text-align: center; width: 2in; height: 0.3in;">
												<div>
													{{item.ITEM_CODE}}
												</div>
											</td>
										</tr>
										<tr>
											<td colspan="10" rowspan="1" style="font-size: 16px; text-align: center; width: 2in; height: 0.7in; font-weight: bold;">
												<div>
													{{item.ITEM_NAME}}
												</div>
											</td>
										</tr>
										<tr>
											<td colspan="10" rowspan="1" style="text-align: center; width: 2in; height: 1.0in;">
												<div>
													<BaseQRCode height="80" width="80" :value="item.ITEM_BC" />
												</div>
											</td>
										</tr>
										<tr>
											<td colspan="10" rowspan="1" style="font-size: 12px; text-align: center; width: 2in; height: 0.1in;">
												<div>
													{{item.ITEM_BC}}
												</div>
											</td>
										</tr>
										<tr>
											<td colspan="10" rowspan="1" style="font-size: 14px; text-align: center; width: 2in; height: 0.3in;">
												<div>
													{{item.LOT_NO}}
												</div>
											</td>
										</tr>
										<tr>
											<td colspan="10" rowspan="1" style="font-size: 20px; text-align: center; width: 2in; height: 0.3in; font-weight: bold;">
												<div>
													{{item.QTY}}
												</div>
											</td>
										</tr>
										<tr>
											<td colspan="10" rowspan="1" style="font-size: 12px; text-align: center; width: 2in; height: 0.1in;">
												<div>
													{{item.CRT_DATE}}
												</div>
											</td>
										</tr>
									</tbody>
								</table>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
		</body>
	</v-sheet>

	<!-- <v-sheet id="printHTML2" ref="printHTML2" class="d-none">
		<body style="margin: 0px; padding: 0px; font-family: Microsoft Sans serif;">
			<div>
				<table border="0" cellspacing="0" cellspadding="0" :style="`${page.length === 2 ? 'height: 66.66%' : 'height: 100%'} ; width: 100%;`" v-for="(page, idx) in printPerPage2" :key="idx">
					<tbody>
						<tr no-gutters valign="top" v-for="(items ,index) in page" :key="index">
							<td v-for="(item ,index2) in items" :key="index2">
								<table border="0" cellspacing="0" cellspadding="0" style="height: 2in; width: 2in; table-layout: fixed; /*border: 1px solid black;*/">
									<tbody>
										<tr>
											<td colspan="10" rowspan="1" style="font-size: 20px; text-align: left; width: 2in; height: 0.3in; font-weight: bold; padding: 10px 10px 0px 10px;">
												<div>
													{{item.ITEM_CODE}}
												</div>
											</td>
										</tr>
										<tr valign="top">
											<td colspan="10" rowspan="1" style="font-size: 14px; text-align: left; width: 2in; height: 0.8in; padding: 10px 10px 0px 10px;">
												<div style="font-weight: bold;">
													{{item.ITEM_LNAME}}
												</div>
											</td>
										</tr>
										<tr>
											<td colspan="5" rowspan="1" style="text-align: center; width: 1in; height: 0.9in;">
												<div>
													<BaseQRCode height="75" width="75" :value="item.ITEM_BC" />
												</div>
											</td>
											<td colspan="5" rowspan="1">
												<div style="font-size: 12px; text-align: center; width: 86px; font-weight: bold;">Tồn an toàn</div>
												<div style="width: 80px; height: 40px; border: 3px solid black;"></div>
											</td>
										</tr>
									</tbody>
								</table>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
		</body>
	</v-sheet> -->

	<v-sheet id="printHTML2" ref="printHTML2" class="d-none">
		<body style="margin: 0px; padding: 0px; font-family: Microsoft Sans serif;">
			<div>
				<table border="0" cellspacing="0" cellspadding="0" style="height: 100%; width: 100%;" v-for="(page, idx) in printPerPage2" :key="idx">
					<tbody>
						<tr no-gutters valign="top" v-for="(items ,index) in page" :key="index">
							<td v-for="(item ,index2) in items" :key="index2">
								<table border="0" cellspacing="0" cellspadding="0" style="height: 20mm; width: 65mm; table-layout: fixed;">
									<tbody>
										<tr>
											<td colspan="1" rowspan="3" style="text-align: center; height: 18mm; width: 18mm">
												<div>
													<BaseQRCode height="100%" width="100%" :value="item.ITEM_BC" />
												</div>
											</td>
											<td style="text-align: left; height: 5mm; width: 40mm; border-bottom: 1px solid black;">
												<div style="font-weight: bold;">
													{{item.ITEM_CODE}}
												</div>
											</td>
										</tr>
										<tr>
											<td style="text-align: left; height: 15; width: 40mm; vertical-align: baseline;">
												<div style="font-size: small;">
													{{item.ITEM_LNAME}}
												</div>
											</td>
										</tr>
									</tbody>
								</table>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
		</body>
	</v-sheet>
</v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import CostCenterDialog from "@/components/dialog/CostCenterDialog";
import LogisticCodeDialog from "@/components/dialog/LogisticCodeDialog";
import WarehouseLocationDialog from "@/components/dialog/WarehouseLocationDialog";
import FreeItemDialog from "@/components/dialog/FreeItemDialog";

import PartnerDialog from "@/components/dialog/PartnerDialog";
import DynamicDialog from "@/components/dialog/DynamicDialog";
import BudgetDialog from "@/components/dialog/BudgetDialog";
import AccountDialog from "@/components/dialog/AccountDialog";

import PoDialog from '@/components/part/50/30/5030020_PO1'

import NumberControl from '@/components/control/NumberControl.vue';

export default {
	layout: "default",
	middleware: "user",
	props: ["paras"],

	components: {
		"partner-dialog": PartnerDialog,
		"billto-dialog": PartnerDialog,
		"delito-dialog": PartnerDialog,
		"shipto-dialog": PartnerDialog,
		"budget-dialog": BudgetDialog,
		'number-control': NumberControl,
		'account-dialog': AccountDialog,
		DynamicDialog,
		ConfirmDialog,
		AlertDialog,
		FreeItemDialog,
		CostCenterDialog,
		LogisticCodeDialog,
		WarehouseLocationDialog,
		PoDialog
	},
	data: () => ({
		txtClass1:'colorText1',
		headerBC:[],
		txtTotalBcQty1:0,
		txtTotalBcQty2:0,
		typeSite: "",
		paraGrdDetail2: [
			"PK",
			"ITEM_BC",
			"BC_QTY",
			"BC_SEQ",
			"LOT_NO",
			"YYYYMMDD",
		],
		txtLotNo: '',
		txtSTIncomeReqPK: '',
		txtBCQty: 1,
		txtPrintQty: 0,
		multiSelectMode: true,
		selectedBudget: {},
		headerGrid: [],
		dataList: {
			lstCompany: [],
			lstWareHouse: [],
			lstWareHouseSearch: [],
			lstCurrency: [],
			lstStatus: [],
		},
		SEARCH_STATUS: "",
		modelSearch: {
			P_FROM_DT: "",
			P_TO_DT: "",
			P_TCO_COMPANY_PK: "",
			P_IN_WH_PK: "",
			P_PARTNER: "",
			P_SEARCH_NO: "",
			P_EMP_YN: "N",
			P_STATUS: ""
		},
		modelMaster: {
			_rowstatus: "",
			PK: "",
			SLIP_NO: "",
			CHARGER_EMP_PK: "",
			CHARGER_NM: "",
			SLIP_DT: "",
			SUPPLIER_PK: "",
			SUPPLIER_NM: "",
			IN_WH_PK: "",
			REQ_EMP_PK: "",
			REQ_EMP_NM: "",
			DESCRIPTION: "",
			STATUS: "",
			TLG_CO_COST_CENTER_PK: "",
			PL_NM: "",
			REF_NO: "",
			TCO_COMPANY_PK: ""
		},
		formatNumber: {
			CCY: "",
			F_REQ_QTY: 0,
			F_REQ_QTY_01: 0,
			F_UNIT_PRICE: 0,
			F_ITEM_AMT: 0,
			F_TAX_RATE: 0,
			F_TAX_AMT: 0,
			F_TOTAL_AMT: 0,
			F_REF_QTY: 0,

			M_REQ_QTY: "",
			M_REQ_QTY_01: "",
			M_UNIT_PRICE: "",
			M_ITEM_AMT: "",
			M_TAX_RATE: "",
			M_TAX_AMT: "",
			M_TOTAL_AMT: "",
			M_REF_QTY: "",

			AUTO_CAL: 'Y'
		},
		modelOthers: {
			ITEMS: 0,
			REQ_QTY_01: 0,
			AUTO_CAL: 'Y',
			TOTAL_AMT: 0
		},
		selectedRowsData: [],
		objClick: "",
		isShowRight: false,
		isShowLeft: true,
		cols_right1: 9,
		cols_left: 3,
		cols_right2: 0,
		cols_left2: 12,
		isPopYN: false,
		isShowHideCols: false,
		dynamicHeader: [],
		codeLabel: "",
		nameLabel: "",
		dialogTitle: "",
		procedure: "",
		moreParas: null,
		autoSearch: false,
		action_dlg: "",
		cellDblClickgrdDetail: {},
		printHTMLList: [],
		printHTMLList2: [],

		headerListMaster01: [],
		headerListDetail01: [],

		rowstatus: "",
	}),
	created() {
		this.onBodyInit();
		
	},
	watch: {
		isShowRight(val) {
			if (val) {
				this.cols_right2 = 4;
				this.cols_left2 = 8;
			} else {
				this.cols_right2 = 0;
				this.cols_left2 = 12;
			}
		},
		isShowLeft(val) {
			if (val) {
				this.cols_right1 = 9;
				this.cols_left = 3;
			} else {
				this.cols_right1 = 12;
				this.cols_left = 0;
			}
		},
		"modelMaster.CCY"(val) {
			this.DSO_SEL_5030020_FORMAT_02("select");
		},
		selectedBudget(value) {
			let tmp = JSON.parse(value);
			this.modelMaster.TAC_ABBUDGET_PK = tmp.PK;
			// console.log("watch");
		}
	},
	async mounted() {
		if (this._hasValue(this.paras)) {
			this.isPopYN = this.paras[0];
			this.modelSearch.P_TCO_COMPANY_PK = this.paras[1];
		}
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
	computed: {
		filterPara1(){return [ this.modelSearch.P_SEARCH_NO, this.modelSearch.P_FROM_DT, this.modelSearch.P_TO_DT, this.user.THR_ABEMP_PK, this.modelSearch.P_EMP_YN, this.modelSearch.P_STATUS, this.modelSearch.P_TCO_COMPANY_PK, this.user.PK ]},
		filterPara2(){return [this.modelMaster.PK]},
		filterBC(){
			return [this.txtSTIncomeReqPK]
		},
		user() {
			return this.$store.getters["auth/user"];
		},
		heightGridLeft() {
			return this.windowHeight * 0.66;
		},
		heightGrid_detail() {
			return this.windowHeight * 0.53;
		},
		heightGrdDetail02() {
			return this.windowHeight * 0.53;
		},
		cwCommonParam() {
			return {
				...this.$store.getters["auth/cwCommonParam"]
			}
		},
		printPerPage() {
			// console.log(this.printHTMLList)
			let tmp = this._chunkArray(this.printHTMLList, 4);
			let itemPerRow = 2;

			let itemReturn = [];
			for (let i = 0; i < tmp.length; i++) {
				let itemsPerPage = tmp[i];
				let _itemPerPageTmp = [];
				for (let j = 0; j < itemsPerPage.length; j += itemPerRow) {
					let _itemPerRow = itemsPerPage.filter((q, idx) => idx >= j && idx < j + itemPerRow);
					_itemPerPageTmp.push(_itemPerRow);
				}
				itemReturn.push(_itemPerPageTmp);
			}
			return itemReturn;
		},
		printPerPage2() {
			let tmp = this._chunkArray(this.printHTMLList2, 1);
			let itemPerRow = 1;

			let itemReturn = [];
			for (let i = 0; i < tmp.length; i++) {
				let itemsPerPage = tmp[i];
				let _itemPerPageTmp = [];
				for (let j = 0; j < itemsPerPage.length; j += itemPerRow) {
					let _itemPerRow = itemsPerPage.filter((q, idx) => idx >= j && idx < j + itemPerRow);
					_itemPerPageTmp.push(_itemPerRow);
				}
				console.log(_itemPerPageTmp);
				itemReturn.push(_itemPerPageTmp);
			}

			return itemReturn;
		},
		printHTMLContent() {
			if (this.printPerPage.length) {
				return this.$refs.printHTML.$el.innerHTML;
			}
		},
		printHTMLContent2() {
			if (this.printPerPage2.length) {
				return this.$refs.printHTML2.$el.innerHTML;
			}
		}
	},
	methods: {
		// New funtions
		async onBodyInit() {
			this.dataList.lstStatus = [{ CODE: "", NAME: this.$t("all") }, { CODE: "1", NAME: this.$t("save") }, { CODE: "4", NAME: this.$t("submit") }];
			this.DSO_SEL_5030020_FORMAT_01("select");
			this.dataList.lstCompany = await this._getCompanyByUser2(this.user.PK);

			let lstCommoncode = await this._getCommonCode2(['LGCM0100'], this.user.TCO_COMPANY_PK);
			this.dataList.lstCurrency = lstCommoncode[0];
			this.initHeaderList();
			this.onAddNew_Master();
		},

		initHeaderList() {
			this.headerBC = [
				{dataField: 'PK', caption: this.$t('pk'), allowEditing: false, visible: false }, 
				{dataField: 'ITEM_BC',caption: 'item_bc', allowEditing: false, width: 100  }, 
				{dataField: 'BC_QTY',caption: this.$t('bc_qty'), allowEditing: false, formatFloat:'0',width: 100 }, 
				{dataField: 'BC_SEQ',caption: this.$t('bc_req') , allowEditing: false,  width: 100 }, 
				{dataField: 'LOT_NO',caption: this.$t('lot_no') , allowEditing: false,  width: 100 },
				{dataField: 'YYYYMMDD',caption: this.$t('date'), allowEditing: false,  width: 100, type: 'date' },
				{dataField: 'STATUS',caption: this.$t('status'), allowEditing: false,  width: 100 },
			]
			this.headerListMaster01 = [
				{ dataField: "PK", caption: "_pk", allowEditing: false, visible: false },
				{ dataField: "REQ_DATE", caption: this.$t("slip_date"), allowEditing: false, dataType: "date", format: this.curLang.DATE_FORMAT },
				{ dataField: "SLIP_NO", caption: this.$t("Voucher No"), allowEditing: false, },
				{ dataField: "REF_NO", caption: this.$t("ref_no"), allowEditing: false, },
				{ dataField: "COMPANY_NAME", caption: this.$t("company"), allowEditing: false, }
			];
			this.headerListDetail01=[  
				{dataField: "SEQ",caption: this.$t("seq"),allowEditing: true},
				{dataField: "REF_NO",caption: this.$t("ref_no"),allowEditing: true},   
				{dataField: "ST_ITEM_CODE",caption: this.$t("st_item_code"),allowEditing: false,visible: this.isShowHideCols},   
				{dataField: "ST_ITEM_NAME",caption: this.$t("st_item_name"),allowEditing: false,visible: this.isShowHideCols},  
				{dataField: "ITEM_CODE",caption: this.$t("item_code"),allowEditing: false },   
				{dataField: "ITEM_NAME",caption: this.$t("item_name"),allowEditing: false },   

				{dataField: "EXPIRE_DATE_1",caption: this.$t("expire_date_1"), allowEditing: true, dataType: "date",  visible: this.cwCommonParam.SHOW_EXPIRE_DATE == "Y" },

				{dataField: "REQ_QTY_01",caption: this.$t("req_qty"),allowEditing: true,formatFloat: 2},            
				{dataField: "REQ_UOM_01",caption: this.$t("uom"),allowEditing: false}, 
				{dataField: "REF_QTY",caption: this.$t("ref_qty"), allowEditing: true,  formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY == "Y" },  
				{dataField: "REF_UOM",caption: this.$t("ref_uom"), allowEditing: false,  visible: this.cwCommonParam.SHOW_REF_QTY == "Y"  }, 
				{dataField: "REF_QTY_2",caption: this.$t("ref_qty_2"), allowEditing: true,  formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY_2 == "Y"  },  
				{dataField: "REF_UOM_2",caption: this.$t("ref_uom_2"), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY_2 == "Y" }, 
				{dataField: "UNIT_PRICE",caption: this.$t("unit_price"),allowEditing: true,formatFloat: 4},    
				{dataField: "AMOUNT",caption: this.$t("amount"),allowEditing: false,formatFloat: 2},    
				{dataField: "VAT_RATE",caption: this.$t("vat_rate"),allowEditing: true,formatFloat: 0},
				{dataField: "VAT_AMOUNT",caption: this.$t("vat_amount"),allowEditing: false,formatFloat: 2},    
				{dataField: "TOTAL_AMT",caption: this.$t("TOTAL_AMT"),allowEditing: false,formatFloat: 2}, 
				{dataField: "LOT_NO",caption: this.$t("lot_no"),allowEditing: false }, 
				{dataField: "DESCRIPTION",caption: this.$t("description"),allowEditing: true }, 
				{dataField: "SO_NO",caption: this.$t("po_no"),allowEditing: false },
				{dataField: "AC_NM",caption: this.$t("acc_name"),allowEditing: false }, 
				{dataField: "PL_NM",caption: this.$t("cost_center"),allowEditing: false }, 
				{dataField: "BUDGET_NM",caption: this.$t("budget"),allowEditing: false },

				{dataField: "FREE_QTY_01",caption:   this.cwCommonParam.COL1_CAP, allowEditing: true, dataType: this.cwCommonParam.COL1_TYPE, formatFloat: this.cwCommonParam.COL1_NUMBER, visible: this.cwCommonParam.COL1_SHOW == "Y" },
				{dataField: "FREE_QTY_02",caption:   this.cwCommonParam.COL2_CAP, allowEditing: true, dataType: this.cwCommonParam.COL2_TYPE, formatFloat: this.cwCommonParam.COL2_NUMBER, visible: this.cwCommonParam.COL2_SHOW == "Y"  },
				{dataField: "FREE_QTY_03",caption:   this.cwCommonParam.COL3_CAP, allowEditing: true, dataType: this.cwCommonParam.COL3_TYPE, formatFloat: this.cwCommonParam.COL3_NUMBER, visible: this.cwCommonParam.COL3_SHOW == "Y"   },
				{dataField: "FREE_CODE_01",caption:  this.cwCommonParam.COL4_CAP, allowEditing: true, dataType: this.cwCommonParam.COL4_TYPE, visible: this.cwCommonParam.COL4_SHOW == "Y"},
				{dataField: "FREE_CODE_02",caption:  this.cwCommonParam.COL5_CAP, allowEditing: true, dataType: this.cwCommonParam.COL5_TYPE, visible: this.cwCommonParam.COL5_SHOW == "Y"},
				{dataField: "FREE_CODE_03",caption:  this.cwCommonParam.COL6_CAP, allowEditing: true, dataType: this.cwCommonParam.COL6_TYPE, visible: this.cwCommonParam.COL6_SHOW == "Y"},
				{dataField: "FREE_DATE_01",caption:  this.cwCommonParam.COL7_CAP, allowEditing: true, dataType: this.cwCommonParam.COL7_TYPE, visible: this.cwCommonParam.COL7_SHOW == "Y"},
				{dataField: "FREE_DATE_02",caption:  this.cwCommonParam.COL8_CAP, allowEditing: true, dataType: this.cwCommonParam.COL8_TYPE, visible: this.cwCommonParam.COL8_SHOW == "Y"},
				{dataField: "FREE_DATE_03",caption:  this.cwCommonParam.COL9_CAP, allowEditing: true, dataType: this.cwCommonParam.COL9_TYPE, visible: this.cwCommonParam.COL9_SHOW == "Y"},
			]
		},
		initHeaderList2() {
			this.headerListDetail01=[
				{dataField: "SEQ",caption: this.$t("seq"),allowEditing: true},
				{dataField: "REF_NO",caption: this.$t("ref_no"),allowEditing: true},
				{dataField: "ST_ITEM_CODE",caption: this.$t("st_item_code"),allowEditing: false,visible: this.isShowHideCols},
				{dataField: "ST_ITEM_NAME",caption: this.$t("st_item_name"),allowEditing: false,visible: this.isShowHideCols},
				{dataField: "ITEM_CODE",caption: this.$t("item_code"),allowEditing: false },
				{dataField: "ITEM_NAME",caption: this.$t("item_name"),allowEditing: false },
				{dataField: "EXPIRE_DATE_1",caption: this.$t("expire_date_1"), allowEditing: true, dataType: "date",  visible: this.cwCommonParam.SHOW_EXPIRE_DATE == "Y" },
				{dataField: "REQ_QTY_01",caption: this.$t("req_qty"),allowEditing: true,formatFloat: 2},
				{dataField: "REQ_UOM_01",caption: this.$t("uom"),allowEditing: false}, 
				{dataField: "REF_QTY",caption: this.$t("ref_qty"), allowEditing: true,  formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY == "Y" },  
				{dataField: "REF_UOM",caption: this.$t("ref_uom"), allowEditing: false,  visible: this.cwCommonParam.SHOW_REF_QTY == "Y"  }, 
				{dataField: "REF_QTY_2",caption: this.$t("ref_qty_2"), allowEditing: true,  formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY_2 == "Y"  },  
				{dataField: "REF_UOM_2",caption: this.$t("ref_uom_2"), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY_2 == "Y" }, 
				{dataField: "UNIT_PRICE",caption: this.$t("unit_price"),allowEditing: true,formatFloat: 4},
				{dataField: "AMOUNT",caption: this.$t("amount"),allowEditing: false,formatFloat: 2},
				{dataField: "VAT_RATE",caption: this.$t("vat_rate"),allowEditing: true,formatFloat: 0},
				{dataField: "VAT_AMOUNT",caption: this.$t("vat_amount"),allowEditing: false,formatFloat: 2},
				{dataField: "TOTAL_AMT",caption: this.$t("TOTAL_AMT"),allowEditing: false,formatFloat: 2}, 
				{dataField: "LOT_NO",caption: this.$t("lot_no"),allowEditing: false }, 
				{dataField: "DESCRIPTION",caption: this.$t("description"),allowEditing: true }, 
				{dataField: "SO_NO",caption: this.$t("po_no"),allowEditing: false },
				{dataField: "AC_NM",caption: this.$t("acc_name"),allowEditing: false }, 
				{dataField: "PL_NM",caption: this.$t("cost_center"),allowEditing: false }, 
				{dataField: "BUDGET_NM",caption: this.$t("budget"),allowEditing: false },
				{dataField: "FREE_QTY_01",caption:   this.cwCommonParam.COL1_CAP, allowEditing: true, dataType: this.cwCommonParam.COL1_TYPE, formatFloat: this.cwCommonParam.COL1_NUMBER, visible: this.cwCommonParam.COL1_SHOW == "Y" },
				{dataField: "FREE_QTY_02",caption:   this.cwCommonParam.COL2_CAP, allowEditing: true, dataType: this.cwCommonParam.COL2_TYPE, formatFloat: this.cwCommonParam.COL2_NUMBER, visible: this.cwCommonParam.COL2_SHOW == "Y"  },
				{dataField: "FREE_QTY_03",caption:   this.cwCommonParam.COL3_CAP, allowEditing: true, dataType: this.cwCommonParam.COL3_TYPE, formatFloat: this.cwCommonParam.COL3_NUMBER, visible: this.cwCommonParam.COL3_SHOW == "Y"   },
				{dataField: "FREE_CODE_01",caption:  this.cwCommonParam.COL4_CAP, allowEditing: true, dataType: this.cwCommonParam.COL4_TYPE, visible: this.cwCommonParam.COL4_SHOW == "Y"},
				{dataField: "FREE_CODE_02",caption:  this.cwCommonParam.COL5_CAP, allowEditing: true, dataType: this.cwCommonParam.COL5_TYPE, visible: this.cwCommonParam.COL5_SHOW == "Y"},
				{dataField: "FREE_CODE_03",caption:  this.cwCommonParam.COL6_CAP, allowEditing: true, dataType: this.cwCommonParam.COL6_TYPE, visible: this.cwCommonParam.COL6_SHOW == "Y"},
				{dataField: "FREE_DATE_01",caption:  this.cwCommonParam.COL7_CAP, allowEditing: true, dataType: this.cwCommonParam.COL7_TYPE, visible: this.cwCommonParam.COL7_SHOW == "Y"},
				{dataField: "FREE_DATE_02",caption:  this.cwCommonParam.COL8_CAP, allowEditing: true, dataType: this.cwCommonParam.COL8_TYPE, visible: this.cwCommonParam.COL8_SHOW == "Y"},
				{dataField: "FREE_DATE_03",caption:  this.cwCommonParam.COL9_CAP, allowEditing: true, dataType: this.cwCommonParam.COL9_TYPE, visible: this.cwCommonParam.COL9_SHOW == "Y"},
			]
		},
		async getWH() {
			this.dataList.lstWareHouse = await this._getWarehouseLG("", this.user.PK, "FROM_WH", "", this.modelSearch.P_TCO_COMPANY_PK);
		},

		onChangeField(obj) {
			switch (obj) {
				case 'lstCompanySearch':
					this.getWH();
					this.onAddNew_Master();
					break;
			}
		},

		onShowHideCols() {
			this.isShowHideCols = !this.isShowHideCols;
			this.initHeaderList2();
			this.$refs.grdDetail.reRender();
		},
		onSearchLeft() {
			this.$refs.grdSearch.loadData();
			this.txtSTIncomeReqPK = ""
		},
		//==================================================================================
		onShowRight() {
			this.isShowRight = !this.isShowRight;
		},
		onShowLeft() {
			this.isShowLeft = !this.isShowLeft;
		},

		onAfterLoadData1(data) {
			if(data){
				if(data.length>0){
					let totalBCQty1 = 0
					data.forEach(ee1 => {
						totalBCQty1+=Number(ee1.BC_QTY)
					});
					this.txtTotalBcQty1 = totalBCQty1
					if(this.txtTotalBcQty1 == this.txtTotalBcQty2){
						this.txtClass1 = 'colorText1'
					}else{
						this.txtClass1 = 'colorText2'
					}
				}
			}
		},
		OncellClickGridRight(e) {
			if (this.txtSTIncomeReqPK != e.data.PK) {
				this.txtSTIncomeReqPK = e.data.PK;
				this.txtLotNo = e.data.LOT_NO;
				this.txtPrintQty = e.data.REQ_QTY_01;
				this.rowstatus = e.data._rowstatus;
				this.txtTotalBcQty2 = e.data.REQ_QTY_01
				this.$refs.grdDetail02.Clear();
				if (e.data._rowstatus != 'i')
				{
					this.$refs.grdDetail02.loadData();
				}
				
			}
		},
		OncellClickGridLeft(e) {
			this.modelMaster.PK = e.data.PK;
			this.onUpdMaster("select");
			//this.$refs.grdDetail.loadData();
		},

		onSelectionChangedLeft(e) {
			this.selectedRowsData = e.selectedRowsData;
			this.currentSelectedRowKeys = e.currentSelectedRowKeys;
		},

		onCellDbClick(_event) {
			this.cellDblClickgrdDetail = _event;
			this.multiSelectMode = false;
			switch (_event.column.dataField) {
				case "ACCOUNT_NAME":
					this.objClick = "ACCOUNT_NAME";
					this.$refs.accountDialog.dialogIsShow = true;
					break;
				case "PL_NM":
					this.objClick = "grdDetail_Cell_PL_NM";
					this.DLG_POP('PL_UNIT');
					break;
				case "BUDGET_NM":
					this.objClick = "grdDetail_Cell_BUDGET_NM";
					this.$refs.refbudget.dialogIsShow = true;
					break;
				case 'LOC_NAME':
					this.$refs.refWHLoc.dialogIsShow = true;
					this.$refs.refWHLoc.gw_WarehousePK.value = this.modelMaster.IN_WH_PK;
					this.objClick = 'GrdDetail_Cell_WHLOC_IN';
					break;
				case "ITEM_NAME":
					break;
			}
		},

		onClickLabel(obj) {
			if (this.isPopYN) {
				return;
			}
			switch (obj) {
				case "SUPPLIER":
					this.$refs.partnerDialog.dialogIsShow = true;
					break;
			}
		},

		mappingPartner(item) {
			if (item) {
				this.modelMaster.SUPPLIER_PK = item.PK;
				this.modelMaster.SUPPLIER_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
			}
		},

		onClearPartner() {
			this.modelMaster.SUPPLIER_PK = "";
			this.modelMaster.SUPPLIER_NM = "";
		},

		mappingBudget(item) {
			if (item) {
				this.$refs.grdDetail.setCellValue("TAC_ABBUDGET_PK", item.PK, this.cellDblClickgrdDetail.data.PK);
				this.$refs.grdDetail.setCellValue("BUDGET_NM", item.NAME, this.cellDblClickgrdDetail.data.PK);
			}
		},

		mappingAccount(item) {
			if (item) {
				this.$refs.grdDetail.setCellValue("TAC_ABACCTCODE_PK", item.PK, this.cellDblClickgrdDetail.data.PK);
				this.$refs.grdDetail.setCellValue("ACCOUNT_NAME", item.AC_NM, this.cellDblClickgrdDetail.data.PK);
			}
		},

		DLG_POP(obj) {
			var header = [{
					dataField: "AC_CODE",
					caption: this.$t("code"),
					width: 200
				},
				{
					dataField: "AC_CD",
					caption: this.$t("ac_code"),
					width: 200
				},
				{
					dataField: "ACC_NM",
					caption: this.$t("acc_nm")
				}
			];
			this.action_dlg = obj;
			this.dialogTitle = this.$t("account");
			this.codeLabel = this.$t("ac_cd");
			this.nameLabel = this.$t("acc_name");
			this.dynamicHeader = header;
			this.procedure = "AC_SEL_GROUP_CODE";
			this.moreParas = null;
			switch (obj) {
				case "CHARGER":
					this.header = [{
							dataField: "ORG_NM",
							caption: this.$t("organization_name")
						},
						{
							dataField: "CODE",
							caption: this.$t("employee_id")
						},
						{
							dataField: "NAME",
							caption: this.$t("charger_nm")
						},
						{
							dataField: "FULL_FNAME",
							caption: this.$t("full_fname")
						},
						{
							dataField: "JOIN_DT",
							caption: this.$t("join_date")
						},
						{
							dataField: "PL_NM",
							caption: this.$t("pl_name")
						}
					];
					this.dialogTitle = this.$t("employee_list");
					this.codeLabel = this.$t("employee_id");
					this.nameLabel = this.$t("employee_name");
					this.dynamicHeader = this.header;
					this.procedure = "ac_sel_employee_adv";
					break;
				case "PL_UNIT":
					this.header = [{
							dataField: "PL_CD",
							caption: this.$t("pl_code"),
							width: 200
						},
						{
							dataField: "PL_NM",
							caption: this.$t("pl_nm")
						},
						{
							dataField: "PLC_CD",
							caption: this.$t("plc_cd"),
							width: 200
						},
						{
							dataField: "PLC_NM",
							caption: this.$t("plc_nm")
						}
					];
					this.dialogTitle = this.$t("pl_center");
					this.codeLabel = this.$t("pl_code");
					this.nameLabel = this.$t("pl_name");
					this.dynamicHeader = this.header;
					this.procedure = "AC_SEL_PL_COMM_POPUP";
					this.moreParas = ["PL"];
					break;

			}
			this.autoSearch = true;
			this.$refs.dlg_pop.dialogIsShow = true;
		},

		CallBack_DLG(item) {
			switch (this.action_dlg) {
				case "CHARGER":
					this.modelMaster.CHARGER = item.CODE + " - " + item.NAME;
					break;
				case "PL_UNIT":
					if (this.objClick == "grdDetail_Cell_PL_NM") {
						this.objClick = "";
						//this.$refs.grdDetail.setCellSelected("TAC_ABPL_PK",item.PL_PK);
						//this.$refs.grdDetail.setCellSelected("PL_NM",item.PL_NM);
						this.$refs.grdDetail.setCellValue("TAC_ABPL_PK", item.PL_PK, this.cellDblClickgrdDetail.data.PK);
						this.$refs.grdDetail.setCellValue("PL_NM", item.PL_NM, this.cellDblClickgrdDetail.data.PK);
					} else {
						this.modelMaster.TLG_CO_COST_CENTER_PK = item.PL_PK;
						this.modelMaster.PL_NM = item.PL_CD + ' - ' + item.PL_NM;
					}
					break;
			}
		},

		onAddNew_Master() {
			this.modelMaster.PK = "";
			this.modelMaster.SLIP_NO = "***New P/O***";
			this.modelMaster.CHARGER_EMP_PK = this.user.THR_ABEMP_PK;
			this.modelMaster.CHARGER_NM = this.user.USER_NAME;
			this.modelMaster.SLIP_DT = this._CurrentDate("");
			this.modelMaster.SUPPLIER_PK = "";
			this.modelMaster.SUPPLIER_NM = "";
			this.modelMaster.IN_WH_PK = this.dataList.lstWareHouse.length > 0 ? this.dataList.lstWareHouse[0].PK : "";
			this.modelMaster.REQ_EMP_PK = "";
			this.modelMaster.REQ_EMP_NM = "";
			this.modelMaster.DESCRIPTION = "";
			this.modelMaster.STATUS = "NEW";
			this.modelMaster.TLG_CO_COST_CENTER_PK = "";
			this.modelMaster.PL_NM = "";
			this.modelMaster.REF_NO = "";
			this.modelMaster.TCO_COMPANY_PK = this.modelSearch.TCO_COMPANY_PK;

			setTimeout(() => {
				this.$refs.grdDetail.Clear();
			}, 10);
		},

		async onUpdMaster(p_action) {
			let v_masterPK = this.modelMaster.PK;
			this.modelMaster._rowstatus = p_action.toString().toUpperCase();
			const dso = {
				type: "control",
				selpro: "LG_SEL_5030011_1_NOCACHE",
				updpro: "LG_UPD_5030011_1",
				para: [this.modelMaster.PK],
				elname: [ "_rowstatus", "PK", "SLIP_NO", "CHARGER_EMP_PK", "CHARGER_NM", "SLIP_DT", "SUPPLIER_PK", "SUPPLIER_NM", "IN_WH_PK", "REQ_EMP_PK", "REQ_EMP_NM", "DESCRIPTION", "STATUS", "TLG_CO_COST_CENTER_PK", "PL_NM", "REF_NO", "TCO_COMPANY_PK" ],
				data: this.modelMaster,
			};
			let rows = await this._dsoCall(dso, p_action, false);
			if (rows) {
				if (p_action == "delete") {
					this.onAddNew_Master();
					let index_grid_left = this.$refs.grdSearch.getDataSource().map(function (e) {
						return e.PK;
					}).indexOf(v_masterPK);
					if (index_grid_left > -1) {
						this.$refs.grdSearch.getDataSource().splice(index_grid_left, 1);
					}
				} else {
					this.modelMaster = {
						...rows
					};
					if (p_action == 'update' || p_action == 'insert') {
						for (let i = 0; i < this.$refs.grdDetail.getDataSource().length; i++) {
							this.$refs.grdDetail.getDataSource()[i].TLG_ST_INCOME_REQ_M_PK = this.modelMaster.PK;
						}
						this.$refs.grdDetail.saveData();
					} else if (p_action == "select") {

						let idx = this.dataList.lstWareHouse.findIndex(x => x.PK === this.modelMaster.TAC_ABBUDGET_PK);
						if (idx >= 0) {
							this.selectedBudget = this.dataList.lstWareHouse[idx].MODEL;
						}
						//this.$refs.grdDetail.loadData();
						this.onSearchGridDetail();

					}
				}
			}
		},

		async DSO_SEL_5030020_FORMAT_01(action = 'select') {
			const dso = {
				type: 'control',
				selpro: 'LG_SEL_5030020_FORMAT_01',
				para: [this.modelMaster.CCY],
			}
			let row = await this._dsoCall(dso, "select", false);
			if (row) {
				if (!this._hasValue(this.modelMaster.PK)) {
					this.modelMaster.CCY = row.CCY;
					this.modelOthers.AUTO_CAL = row.AUTO_CAL;
				}
				this.formatNumber.CCY = row.CCY;
				this.formatNumber.F_REQ_QTY = row.F_REQ_QTY;
				this.formatNumber.F_REQ_QTY_01 = row.F_REQ_QTY_01;
				this.formatNumber.F_UNIT_PRICE = row.F_UNIT_PRICE;
				this.formatNumber.F_ITEM_AMT = row.F_ITEM_AMT;
				this.formatNumber.F_TAX_RATE = row.F_TAX_RATE;
				this.formatNumber.F_TAX_AMT = row.F_TAX_AMT;
				this.formatNumber.F_TOTAL_AMT = row.F_TOTAL_AMT;
				this.formatNumber.F_REF_QTY = row.F_REF_QTY;

				this.formatNumber.M_REQ_QTY = row.M_REQ_QTY;
				this.formatNumber.M_REQ_QTY_01 = row.M_REQ_QTY_01;
				this.formatNumber.M_UNIT_PRICE = row.M_UNIT_PRICE;
				this.formatNumber.M_ITEM_AMT = row.M_ITEM_AMT;
				this.formatNumber.M_TAX_RATE = row.M_TAX_RATE;
				this.formatNumber.M_TAX_AMT = row.M_TAX_AMT;
				this.formatNumber.M_TOTAL_AMT = row.M_TOTAL_AMT;
				this.formatNumber.M_REF_QTY = row.M_REF_QTY;
			}
		},

		async DSO_SEL_5030020_FORMAT_02(action = 'select') {
			const dso = {
				type: 'control',
				selpro: 'LG_SEL_5030020_FORMAT_01',
				para: [this.modelMaster.CCY],
			}
			let row = await this._dsoCall(dso, "select", false);
			if (row) {
				this.formatNumber.F_REQ_QTY = row.F_REQ_QTY;
				this.formatNumber.F_REQ_QTY_01 = row.F_REQ_QTY_01;
				this.formatNumber.F_UNIT_PRICE = row.F_UNIT_PRICE;
				this.formatNumber.F_ITEM_AMT = row.F_ITEM_AMT;
				this.formatNumber.F_TAX_RATE = row.F_TAX_RATE;
				this.formatNumber.F_TAX_AMT = row.F_TAX_AMT;
				this.formatNumber.F_TOTAL_AMT = row.F_TOTAL_AMT;
				this.formatNumber.F_REF_QTY = row.F_REF_QTY;

				this.formatNumber.M_REQ_QTY = row.M_REQ_QTY;
				this.formatNumber.M_REQ_QTY_01 = row.M_REQ_QTY_01;
				this.formatNumber.M_UNIT_PRICE = row.M_UNIT_PRICE;
				this.formatNumber.M_ITEM_AMT = row.M_ITEM_AMT;
				this.formatNumber.M_TAX_RATE = row.M_TAX_RATE;
				this.formatNumber.M_TAX_AMT = row.M_TAX_AMT;
				this.formatNumber.M_TOTAL_AMT = row.M_TOTAL_AMT;
				this.formatNumber.M_REF_QTY = row.M_REF_QTY;
				this.initHeaderList2();
				this.$refs.grdDetail.reRender();
			}
		},

		/*NOTE: */
		async onSubmit(action) {
			const dso = {
				type: "process",
				updpro: "LG_PRO_5030011_1",
				para: [this.modelMaster.PK],
			};
			let row = await this._dsoCall(dso, action, false);
			if (row) {
				this.showNotification("success", "Information", this.$t("success"));
				this.onUpdMaster("select");
			}
		},

		/* ---------------------*/
		onSearchGridDetail() {
			this.$refs.grdDetail02.Clear();
			this.$refs.grdDetail.loadData();
		},
		/* ---------------------*/
		onSaveGridDetail() {
			this.$refs.grdDetail.saveData()
		},
		/* ---------------------*/
		onDeleteGridDetail() {
			this.$refs.grdDetail.deleteRows()
		},
		/* ---------------------*/
		setDataSource(e) {
			//console.log("bon", e.data)
			this.modelOthers.ITEMS = Number(this.$refs.grdDetail.getDataSource().length);
			this.TotalQty();
		},
		onCheckUpdated(e, colName) {
			this.InputProcess(e.data, colName);
			// if (!e.cancel) {
			//   if (e.data._rowstatus !=="i") {
			//     e.data._rowstatus = "u";
			//   }     
		},

		InputProcess(item, col) {
			var dPOAmount = 0,
				dVATAmount = 0,
				dOthersExp = 0,
				dTotalAmount = 0;
			if (this.modelOthers.AUTO_CAL == 'Y') {
				if (col == "REQ_QTY_01" || col == "UNIT_PRICE") {
					dPOAmount = Number(item.REQ_QTY_01) * Number(item.UNIT_PRICE);
					dVATAmount = dPOAmount * Number(item.VAT_RATE) / 100;
					dTotalAmount = dPOAmount + dVATAmount;

					item.AMOUNT = dPOAmount;
					item.VAT_AMOUNT = dVATAmount;
					item.TOTAL_AMT = dTotalAmount;
				} else if (col == "AMOUNT" || col == "VAT_RATE") {
					dPOAmount = Number(item.AMOUNT);
					dVATAmount = dPOAmount * Number(item.VAT_RATE) / 100;
					dTotalAmount = dPOAmount + dVATAmount;

					item.VAT_AMOUNT = dVATAmount;
					item.TOTAL_AMT = dTotalAmount;
				} else if (col == "VAT_AMOUNT") {
					dTotalAmount = Number(item.AMOUNT) + Number(item.VAT_AMOUNT);
					item.TOTAL_AMT = dTotalAmount;
				}

				this.TotalAmount();
			} else {

			}
		},

		InputProcess2(item) {
			var dPOAmount = 0,
				dVATAmount = 0,
				dTotalAmount = 0;
			if (this.modelOthers.AUTO_CAL == 'Y') {
				dPOAmount = Number(item.REQ_QTY_01) * Number(item.UNIT_PRICE);
				dVATAmount = dPOAmount * Number(item.VAT_RATE) / 100;
				dTotalAmount = dPOAmount + dVATAmount;

				item.AMOUNT = dPOAmount;
				item.VAT_AMOUNT = dVATAmount;
				item.TOTAL_AMT = dTotalAmount;
				// this.TotalAmount();                         
			}
		},
		TotalAmount() {
			//---------CALCULATE AMOUNT---------------- 
			var sumPOAmount = 0,
				sumVATAmount = 0,
				sumTotalAmount = 0;
			this.dataGrid2 = this.$refs.grdDetail.getDataSource();
			for (var i = 0; i < this.dataGrid2.length; i++) {
				sumPOAmount = sumPOAmount + Number(this.dataGrid2[i].AMOUNT);
				sumVATAmount = sumVATAmount + Number(this.dataGrid2[i].VAT_AMOUNT);
				sumTotalAmount = sumTotalAmount + Number(this.dataGrid2[i].TOTAL_AMT);
			}

			this.modelMaster.AMOUNT = sumPOAmount;
			this.modelMaster.VAT_AMOUNT = sumVATAmount;
			this.modelMaster.TOTAL_AMT = sumTotalAmount;
		},

		TotalQty() {
			//---------CALCULATE AMOUNT---------------- 
			var sumPOQty = 0;
			let totalAmt1 = 0;
			this.dataGrid2 = this.$refs.grdDetail.getDataSource();
			for (var i = 0; i < this.dataGrid2.length; i++) {
				sumPOQty = sumPOQty + Number(this.dataGrid2[i].REQ_QTY_01);
				totalAmt1 += Number(this.dataGrid2[i].TOTAL_AMT);
			}
			this.modelOthers.REQ_QTY_01 = sumPOQty;
			this.modelOthers.TOTAL_AMT = totalAmt1;
		},

		OnProcess(pos) {
			switch (pos) {
				case 'Submit':
					this.onSubmit("SUBMIT");;
					break;
				case 'Cancel':
					this.onSubmit("CANCEL");;
					break;
				case 'CAL-AMOUNT':
					for (var i = 0; i < this.$refs.grdDetail.getDataSource().length; i++) {
						this.InputProcess(this.$refs.grdDetail.getDataSource()[i]);
						//console.log("bonhv",this.$refs.grdDetail.getDataSource()[i]);

					}
					break;
			}
		},

		GetDateTimeCurrent() {
			var date = new Date();
			var hours = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
			var minutes = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
			var HoursMinutes = hours + ":" + minutes;

			return HoursMinutes;
		},
		// -------------------------------------------

		async onClickButton(obj) {
			switch (obj) {
				case "generate":
					if(this._hasValue(this.txtSTIncomeReqPK) && this.rowstatus != 'i')
					{          
						const dsoGen = {
							type: 'process',
							updpro: 'LG_PRO_5030011_3',
							para: [this.txtSTIncomeReqPK, this.txtPrintQty, this.txtBCQty, this.txtLotNo]
						}
						const result = await this._dsoCall(dsoGen, 'process', false)
						if (result) {
							this.showNotification("success", this.$t('generate_success', 3000))
							this.$refs.grdDetail02.loadData();
						}
					}
					else{
						this.$refs.alertDialog.showAlert("warning", "Error", "pls_save_detail_first");
					}
					break;
				case "delete":
					this.$refs.grdDetail02.deleteRows();
					break;
				case "save":
					this.$refs.grdDetail02.saveData();
					break;
				case "view":
					this.onPreview();
					break;
				case "print":
					this.objClick = "btnPrint";
					if (this.$refs.grdDetail02.getSelectRowsData().length == 0) {
						this.$refs.alertDialog.showAlert("warning", "Error", "pls_choose_one_detail_to_print");
						return;
					} else {
						this.onPrint();
						//this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_print_label"));
					}
					break;

				case "print2":
					this.objClick = "btnPrint";
					if (this.$refs.grdDetail.dataList.length == 0) {
						this.$refs.alertDialog.showAlert("warning", "Error", "pls_choose_one_detail_to_print");
						return;
					} else {
						this.onPrint2();
					}
					break;

				case "btnCalAmt":
					this.objClick = "btnCalAmt";
					this.$refs.confirmDialog.showConfirm(
						this.$t("do_you_want_to_auto_calculate_amount ")
					);
				case "btnSearch":
					break;
				case "btnAddNew":
					this.onAddNew_Master();
					this.modelMaster._rowstatus = "INSERT";
					break;
				case "btnSaveMaster":
					this.objClick = "btnSaveMaster";
					this.$refs.confirmDialog.showConfirm(
						this.$t("do_you_want_save")
					);
					break;
				case "btnDelete":
					this.objClick = "btnDelete";
					this.$refs.confirmDialog.showConfirm(
						this.$t("do_you_want_delete"),
						"warning"
					);
					break;
				case "btnReport":
					this.objClick = "btnReport";
					if (!this.modelMaster.PK) {
						this.$refs.alertDialog.showAlert("warning", "Error", "pls_choose_one_detail_to_print");
						return;
					} else {
						this.onReport("xlsx");
					}
					break;
				case "btnSubmit":
					this.objClick = "btnSubmit";
					this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit"), "warning");
					break;
				case "btnCancel":
					this.objClick = "btnCancel";
					this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"), "warning");
					break;
				case "btnPrint":
					this.objClick = "btnPrint";
					this.report("xlsx");
					break;
				case "btnDeleteDetail":
					this.objClick = "btnDeleteDetail";
					this.$refs.confirmDialog.showConfirm(
						this.$t("do_you_want_delete"),
						"warning"
					);
					break;
				case "btnFreeItem":
					this.$refs.refFreeItemDialog.dialogIsShow = true;
					this.$refs.refFreeItemDialog.dataGrid1 = [];
					this.$refs.refFreeItemDialog.dataGrid2 = [];
					break;
				case "btnAddPO":
					this.$refs.refPODialog.dialogIsShow = true;
					this.$refs.refPODialog.dataGrid1 = [];
					this.$refs.refPODialog.dataGrid2 = [];
					break;
				case "btnSaveDetail":
					this.objClick = "btnSaveDetail";
					this.$refs.confirmDialog.showConfirm(
						this.$t("do_you_want_save")
					);
					break;
				case 'btnSelectData':
					this.onSelectData();
					break;
				case "btnAgreeCF":
					if (this.objClick == "btnCalAmt") {
						this.OnProcess('CAL-AMOUNT');
					} else if (this.objClick == "btnSaveMaster" || this.objClick == "btnDelete") {
						let action = "";
						if (this.objClick == "btnSaveMaster") {

							if (this.modelMaster.PK == "") {
								this.modelMaster._rowstatus = "INSERT";
								action = "insert";
							} else {
								this.modelMaster._rowstatus = "UPDATE";
								action = "update";
							}
						} else {
							this.modelMaster._rowstatus = "DELETE";
							action = "delete";
						}
						this.onUpdMaster(action);
					} else if (this.objClick == "btnSaveDetail") {
						/*
							if(this.modelMaster.PK != ""){
								//this.DSO_LG_5040075_1();
								this.DSO_LG_5040075_2();
							}else{
								this.objClick = "btnSaveMaster";
								this.onClickButton('btnAgreeCF');
							}
							*/
						this.objClick = "btnSaveMaster";
						this.onClickButton("btnAgreeCF");
						//this.DSO_LG_5040075_2();
					} else if (this.objClick == "btnSubmit") {
						this.OnProcess('Submit');
					} else if (this.objClick == "btnCancel") {
						this.OnProcess('Cancel');
					} else if (this.objClick == "btnDeleteDetail") {
						this.onDeleteGridDetail();
					}
					break;
			}
		},

		async onPreview() {
			let lstPK = "";
			let arrRowSelected = this.$refs.grdDetail02.getSelectRowsData();
			for (let i = 0; i < arrRowSelected.length; i++) {
				lstPK += arrRowSelected[i].PK + (i < (arrRowSelected.length - 1) ? "," : "");
			}
			const dso1 = {
				type: "list",
				selpro: "LG_RPT_5030011_NOCACHE", //MES_RPT_MEPD020_02_NOCACHE
				para: [lstPK]
			};
			const res = await this._dsoCall(dso1, "select", false);
			this.printHTMLList = res ? [...res] : [];
			this.$nextTick(() => {
				var cont = window.open('', '', 'height=500, width=500');
				cont.document.write('<html>');
				cont.document.write('<body>');
				cont.document.write(this.printHTMLContent);
				cont.document.write('</body></html>');
				cont.document.close();
			})
		},

		async onReport(type) {
			let report = "rpt_5030011";
			try{
				this._ExcelSaveAs(await this.$axios.$get('/dso/makereport', {responseType: "blob", params: {
					template: "report/50/30/" + report + ".xlsx",
					excel: JSON.stringify([{
						sheet: 1,
						insertRange: [
							{range: "A1:I3", proc: "LG_RPT_BASIC_INFO_3", params: [this.user.USER_ID, this.user.TCO_COMPANY_PK], imageColumns: ["PIC"]},//sambu
							{range: "A4:I13", proc: "LG_RPT_5030011_M", params: [this.modelMaster.PK]},
						],
						insertRows: [
							{startRow: 12, proc: "LG_RPT_5030011_D", params: [this.modelMaster.PK]},
						],
					}]),convert: type}}), "stock_in_req_" + this.modelMaster.SLIP_NO +"_"+parseInt(Math.random()*10) + "." + type);
			} catch (e) {
				console.log('1 ', e);
				
				this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
			}
		},

		async onPrint() {
			let lstPK = "";
			let arrRowSelected = this.$refs.grdDetail02.getSelectRowsData();
			for (let i = 0; i < arrRowSelected.length; i++) {
				lstPK += arrRowSelected[i].PK + (i < (arrRowSelected.length - 1) ? "," : "");
			}
			// alert(lstPK)
			//console.log(lstPK);      
			const dso1 = {
				type: "list",
				selpro: "LG_RPT_5030011_NOCACHE", //MES_RPT_MEPD020_02_NOCACHE
				para: [lstPK]
			};
			//this.printHTMLList =[];
			const res = await this._dsoCall(dso1, "select", false);
			this.printHTMLList = res ? [...res] : [];
			//console.log(this.printPerPage)
			var cont = null;
			this.$nextTick(() => {
				//console.log(this.printHTMLContent);
				cont = window.open('', '', 'height=500, width=500');
				cont.document.write('<html>');
				cont.document.write('<body>');
				cont.document.write(this.printHTMLContent);
				cont.document.write('</body></html>');
				cont.document.close();
			})
			await new Promise((resolve) => {
				setTimeout(resolve, 1000)
			});
			if (cont) {
				cont.print();
				cont.window.close();
			}
		},

		async onPrint2() {
			let lstPK = "";
			let arrRowSelected = this.$refs.grdDetail.dataList;
			for (let i = 0; i < arrRowSelected.length; i++) {
				lstPK += arrRowSelected[i].ITEM_PK + (i < (arrRowSelected.length - 1) ? "," : "");
			}
			// alert(lstPK)
			//console.log(lstPK);      
			const dso1 = {
				type: "list",
				selpro: "LG_RPT_5030011_2_NOCACHE", //
				para: [lstPK]
			};
			//this.printHTMLList2 =[];
			const res = await this._dsoCall(dso1, "select", false);
			this.printHTMLList2 = res ? [...res] : [];
			//console.log(this.printPerPage2)
			var cont = null;
			this.$nextTick(() => {
				//console.log(this.printHTMLContent);
				cont = window.open('', '', 'height=500, width=500');
				cont.document.write('<html>');
				cont.document.write('<body>');
				cont.document.write(this.printHTMLContent2);
				cont.document.write('</body></html>');
				cont.document.close();
			})
			await new Promise((resolve) => {
				setTimeout(resolve, 1000)
			});
			if (cont) {
				cont.print();
				cont.window.close();
			}
		},

		callBackLogisticCode(objData) {},

		callBackPO(objData) {
			if (objData) {
				objData.forEach(item => {
					let insertRow = {};
					insertRow.PK = this._uniqueID();
					insertRow.TLG_ST_INCOME_REQ_M_PK = this.modelMaster.PK;
					insertRow.SEQ = (this.$refs.grdDetail.getDataSource().length + 1);
					insertRow.REF_NO = item.PO_NO;

					insertRow.ITEM_PK = item.PO_ITEM_PK;
					insertRow.ITEM_CODE = item.ITEM_CODE;
					insertRow.ITEM_NAME = item.ITEM_NAME;
					insertRow.REQ_UOM_01 = item.PO_UOM;
					insertRow.UNIT_PRICE = item.UNIT_PRICE;
					
					insertRow.REQ_QTY_01 = item.BAL_QTY;
					insertRow.AMOUNT = 0;
					insertRow.VAT_RATE = 0;
					insertRow.VAT_AMOUNT = 0;
					insertRow.TOTAL_AMT = 0;
					
					if(this.typeSite=="OT MOTOR"){
						insertRow.REQ_QTY_01 = item.PO_QTY;
						insertRow.AMOUNT = item.PO_AMT;
						insertRow.VAT_RATE = item.VAT_RATE;
						insertRow.VAT_AMOUNT = item.VAT_AMOUNT;
						insertRow.TOTAL_AMT = item.TOTAL_AMT;
					}
					

					insertRow.REF_TABLE_NAME = 'TLG_PO_PO_D';
					insertRow.REF_TABLE_PK = item.TLG_PO_PO_D_PK;
					insertRow.TLG_PO_PO_D_PK = item.TLG_PO_PO_D_PK;

					insertRow.ACCOUNT_NAME = item.AC_NM;
					insertRow.TAC_ABACCTCODE_PK = item.TAC_ABACCTCODE_PK;
					insertRow.PL_NM = item.PL_NM;
					insertRow.TAC_ABPL_PK = item.TAC_ABPL_PK;
					insertRow.BUDGET_NM = item.BUDGET_NM;
					insertRow.TAC_ABBUDGET_PK = item.TAC_ABBUDGET_PK;

					insertRow.REF_QTY = 0;
					insertRow.REF_QTY_2 = 0;
					insertRow.REF_UOM = item.REF_UOM;
					insertRow.REF_UOM_2 = item.REF_UOM_2;

					insertRow._rowstatus = "i";

					this.InputProcess2(insertRow);

					this.$refs.grdDetail.addRowStruct(insertRow);

					//----------------
					if (this._hasValue(item.SUPPLIER_PK) && item.SUPPLIER_PK != this.modelMaster.SUPPLIER_PK && !this._hasValue(this.modelMaster.SUPPLIER_PK)) {
						this.modelMaster.SUPPLIER_PK = item.SUPPLIER_PK;
						this.modelMaster.SUPPLIER_NM = item.PARTNER_NAME;
					}

					//----------------
					if (this.modelMaster.REF_NO != item.REF_NO && this._hasValue(item.REF_NO)) {
						if (!this._hasValue(this.modelMaster.REF_NO)) {
							this.modelMaster.REF_NO = item.REF_NO;
						} else {
							this.modelMaster.REF_NO = this.modelMaster.REF_NO + ',' + item.REF_NO;
						}
					}

				});
				this.TotalAmount();
			}
		},

		//===============================
		callBackFreeItem(objData) {
			if (objData) {
				objData.forEach((item) => {
					let insertRow = {};

					// insertRow.PK = this._uniqueID();
					insertRow.PK = Math.random() * 1000000000;
					insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
					insertRow.ITEM_CODE = item.ITEM_CODE;
					insertRow.ITEM_NAME = item.ITEM_NAME;
					insertRow.REQ_UOM_01 = item.UOM;
					insertRow.UNIT_PRICE = item.SALE_PRICE;

					insertRow.REQ_QTY_01 = 0;
					insertRow.AMOUNT = 0;
					insertRow.VAT_RATE = 0;
					insertRow.VAT_AMOUNT = 0;
					insertRow.TOTAL_AMT = 0;

					insertRow.ITEM_PK = item.TLG_IT_ITEM_PK;

					insertRow.TLG_ST_INCOME_REQ_M_PK = this.modelMaster.PK;

					insertRow.REF_QTY = 0;
					insertRow.REF_QTY_2 = 0;
					insertRow.REF_UOM = item.REF_UOM;
					insertRow.REF_UOM_2 = item.REF_UOM_2;

					insertRow._rowstatus = "i";
					this.$refs.grdDetail.addRowStruct(insertRow);

				});
			}
		},

		callBackPLCenter(objData) {
			if (objData) {
				switch (this.objClick) {
					case "OUT_PL":
						this.modelMaster.OUT_PL_PK = objData.PK;
						this.modelMaster.OUT_PL = objData.CODE + " * " + objData.NAME;
						break;
					case "IN_PL":
						this.modelMaster.IN_PL_PK = objData.PK;
						this.modelMaster.IN_PL = objData.CODE + " * " + objData.NAME;
						break;
				}
			}
		},

		callBackLocation(item) {
			if (item) {
				this.$refs.grdDetail.setCellValue("TLG_IN_WHLOC_PK", item.TLG_IN_WHLOC_PK, this.cellDblClickgrdDetail.data.PK);
				this.$refs.grdDetail.setCellValue("LOC_NAME", item.LOC_NAME, this.cellDblClickgrdDetail.data.PK);
			}
		},

		hasValue(value) {
			if (typeof value == "number") return true;
			else if (value == null || value == undefined || value == "null")
				return false;

			if (typeof value == "object") {
				for (var i = 0; i < value.length; i++) {
					if (value[i] == null || value[i] == undefined || value[i] == "null") {
						return false;
					}
				}
			} else if (typeof value == "string") {
				if (value == null || value == undefined || value == "null") {
					return false;
				}
			}
			return true;
		},

		onSelectData() {
			let arrRowSelected = this.$refs.grdDetail.getSelectRowsData();
			if (arrRowSelected.length == 0) {
				this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_item_first"));
				return;
			} else {
				this.callBackData(arrRowSelected);
			}
		},
		callBackData(_data) {
			this.$emit("callBackData", _data);
			//this.dialogIsShow = false;
		},

		async report(type) {
			let report = "rpt_5030020";
			try {
				this._ExcelSaveAs(await this.$axios.$get('/dso/makereport', {
					responseType: "blob",
					params: {
						template: "report/50/30/" + report + ".xlsx",
						excel: JSON.stringify([{
							sheet: 1,
							insertRange: [{
								range: "A1:I15",
								proc: "LG_RPT_5030020_M",
								params: [this.modelMaster.PK],
								dateColumns: ["SLIP_DT"]
							}],
							insertRows: [{
								startRow: 12,
								proc: "LG_RPT_5030020_D",
								params: [this.modelMaster.PK]
							}]
						}]),
						convert: type
					}
				}), report + "." + type);
			} catch (e) {
				this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
			}
		},

	},
};
</script>

<style scoped>
.colorText2{
	color: orange;
}
.colorText1{
	color: green;
}
.btn {
	min-width: 100px;
	min-height: 30px;
	max-width: 100px;
	max-height: 30px;
}
</style>
