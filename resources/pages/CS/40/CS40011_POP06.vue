<template>
	<div>
		<v-dialog id="truck_req_dialog" max-width="1600" v-model="dialogIsShow">
			<v-card>
				<v-card-title class="headline primary-gradient white--text py-2">
					<span>{{ $t("truck_req_dialog") }}</span>
					<v-spacer></v-spacer>
					<v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
				</v-card-title>
				<v-card-text class="pa-0">
					<v-container>
						<v-row dense>
							<v-col md="4">
								<v-row dense>
									<v-col md="4" >
										<BaseInput v-model="modelSearch.REQ_SLIP_NO" :label="$t('request_no')"  readonly />
									</v-col>
									<v-col md="4" >
										<BaseDatePicker :label="$t('request_date')" v-model="modelSearch.REQ_SLIP_DATE" readonly />
									</v-col>
									
									<v-col md="4">
										<div class="d-flex justify-center">
											<BaseButton icon_type="find" :btn_text="$t('get_req')" :disabled="isProcessing" @onclick="onShowReq" />
										</div>
									</v-col>
								</v-row>
								<v-row dense>
									<v-col md="4">
										<BaseInput :label="$t('ord_slip_no')" v-model="modelSearch.REQ_ORD_SLIP_NO" readonly />	
									</v-col>
									<v-col md="4">
										<BaseInput :label="$t('store_code')" v-model="modelSearch.REQ_STR_CD" readonly />								
									</v-col>
									<v-col md="4">
										<BaseInput :label="$t('vendor_code')" v-model="modelSearch.REQ_VEN_CD" readonly />								
									</v-col>									
								</v-row>
								<v-row dense>
									<v-col md="12" >
										<DataGridView column-resizing-mode="widget" ref="grdSearch1" :header="header3" select_mode="Single" :auto_load="false" :max_height="heightGrdSearch1" sel_procedure="CW_SEL_CS40011_POP06_1_NOCACHE" @cellClick="OnCellClickSearch" :filter_paras="[modelSearch.P_TLG_WMS_TD_REQ_M_PK]" @onAfterLoadData="onAfterLoadData" />
									</v-col>
								</v-row>
							</v-col>
							<v-col md="8">
								<v-row class="pt-1" align="center" >
									<v-col md="3" >
										<BaseInput :label="$t('ro_no')" v-model="modelSearch.P_RO_NO" @keyPressEnter="onClickButton('btnSearch')" />
									</v-col>
									<v-col md="3" >
										<BaseInput :label="$t('lot_no')" v-model="modelSearch.P_LOT_NO" @keyPressEnter="onClickButton('btnSearch')" readonly />
									</v-col>
									<!-- <v-col cols="3" >
										<BaseSelect item-value="CODE" item-text="NAME" :label="$t('p_storage_type')" :lstData="dataList.lstStorageType" :v-model="modelSearch.P_STORAGE_TYPE" disableSearch />
									</v-col> -->
									<v-col cols="3" >
										<BaseSelect item-value="CODE" item-text="NAME" :label="$t('p_fefo_fifo')" :lstData="dataList.lstFifo" :v-model="modelSearch.P_FIFO" disableSearch />
									</v-col>
									<v-col md="3" align="left">
										<v-btn icon tile dark :color="currentTheme" @click="onClickButton('btnSearch')" :title="$t('btn_search')" :loading="isProcessing">
											<v-icon>mdi-magnify</v-icon>
										</v-btn>
									</v-col>
								</v-row>
								<v-row class="pt-1" align="center" >
									<v-col md="3" >
										<BaseInput :label="$t('item')" v-model="modelSearch.P_ITEM_SEARCH" @keyPressEnter="onClickButton('btnSearch')" v-show="chkNull1" />
										<BaseInput :label="$t('item')" v-model="modelSearch.P_ITEM_SEARCH" @keyPressEnter="onClickButton('btnSearch')" readonly v-show="!chkNull1" />
									</v-col>
									<v-col md="3" >
										<BaseDatePicker :label="$t('expired_date')" v-model="modelSearch.P_EXP_DATE" readonly/>
									</v-col>
									<v-col md="2" class="pt-0">
											<div class="d-flex justify-center">
												<BaseButton icon_type="view" :btn_text="$t('view_detail')" :disabled="isProcessing" @onclick="onClick01('view_detail')" />
											</div>
									</v-col>
									<v-col md="2" align="right"> </v-col>
									<v-col md="4">
									</v-col>
								</v-row>
								<v-row dense align="start" justify="center">
									<v-col cols="12" >
										<DataGridView column-resizing-mode="widget" ref="grdFreeItemSearch" sel_procedure="CW_SEL_CS40011_POP06_2_NOCACHE" upd_procedure="" @setDataSource="onAfterLoad" select_mode="Multiple" @cellDblClick="onRowDblClickGrd1" :auto_load="false" :max_height="limitHeightGrd1" :filter_paras="[ modelSearch.P_TCO_COMPANY_PK, modelSearch.P_TCO_BUSPLACE_PK, modelSearch.P_TCO_BUSPARTNER_PK, modelSearch.P_ITEMGRP_PK, modelSearch.P_RO_NO, modelSearch.P_ITEM_SEARCH, modelSearch.P_LOT_NO, modelSearch.P_EXP_DATE, modelSearch.P_STORAGE_TYPE , modelSearch.P_FIFO, modelSearch.P_ITEM_PK, modelSearch.P_TLG_WMS_TD_REQ_M_PK  ]" :update_paras="[ 'PK' ]" :header="header1" />
									</v-col>
								</v-row>
								<v-row dense align="start" justify="center">
									<v-col md="2" >
										QTY CURRENT: {{ this.txtQty1.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) }}
									</v-col>
									<v-col md="3" >
										DO QTY: {{ this.txtQty2.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) }}
									</v-col>
									<v-col md="2" >
										POP SELECT QTY: {{ this.txtQty3.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) }}
									</v-col>
									<v-col md="3" >
										BALANCE QTY: {{ this.txtQty4.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) }}
									</v-col>
									<v-col md="2"  align="right">
										<v-btn icon tile dark color="warning" @click="onClickButton('btnSelectItemStock')" :title="$t('btn_select')">
											<v-icon>mdi-hand</v-icon>
										</v-btn>
										<v-btn icon tile dark color="error" @click="onClickButton('btnRemoveItemStock')" :title="$t('btn_remove')">
											<v-icon>mdi-delete</v-icon>
										</v-btn>
										<v-btn icon tile dark color="success" @click="onClickButton('btnGetItemStock')" :title="$t('btn_get')">
											<v-icon>mdi-check</v-icon>
										</v-btn>
									</v-col>
								</v-row>
								<v-row dense align="start" justify="center">
									<v-col cols="12" >
										<DataGridView column-resizing-mode="widget" ref="grdFreeItemSelect" select_mode="MultipleHideBox" @cellDblClick="onRowDblClickGrd2" :auto_load="false" :max_height="limitHeightGrd2" sel_procedure="empty" :filter_paras="[ ]" :update_paras="[ 'PK' ]" :header="header2" />
									</v-col>
								</v-row>
							</v-col>
						</v-row>
						
					</v-container>
				</v-card-text>
			</v-card>
		</v-dialog>
	
		<alert-dialog ref="alertDialog"></alert-dialog>
		<GetReqDialog ref="refGetReqDialog" @callBackData="callBackStoreData"></GetReqDialog>
		<POPViewDetail1 ref="refPOPViewDetail1"></POPViewDetail1>
	</div>
	</template>
	
	<script>
	import AlertDialog from '@/components/dialog/AlertDialog'
	import GetReqDialog from '@/pages/CS/40/CS40011_POP07';
	import POPViewDetail1 from '@/pages/CS/40/CS40011_POP05'
	export default {
		name: 'pre_imp_do_dialog',
		components: {
			GetReqDialog,
			POPViewDetail1,
			AlertDialog
		},
		data: () => ({
			chkNull1: true,
			txtPK1:0,
			txtPK2:0,
			txtQty1:0,
			txtQty2:0,
			txtQty3:0,
			txtQty4:0,
			POP_DATA:{
				DO_PK: 0,
				PK: 0,
			},
			itemName: "",
			imp_execkey1: "",
			imp_execkey2: null,
			impEndCol: 5,
			imp_store_prod: "CW_PRO_CS40011_POP00_IMP_3",
			imp_template_file: "report/CS/40/rpt_CS40011_imp_02_v2.xlsx",
			header1: [],
			header2: [],
			header3: [],
			dialogIsShow: false,
			dataList: {
				lstItemGrp: [],
				lstStorageType: [],
				lstFifo: [
					{ CODE: 1, NAME: 'FEFO' },
					{ CODE: 2, NAME: 'FIFO' }
				]
			},
	
			modelSearch: {
				P_TCO_COMPANY_PK: "",
				P_TCO_BUSPLACE_PK: "",
				P_TCO_BUSPARTNER_PK: "",
				P_ITEMGRP_PK: "",
				P_CONSIGNOR: "",
				P_RO_NO: "",
				P_ITEM_SEARCH: "",
				P_LOT_NO: "",
				P_EXP_DATE: "",
				P_STORAGE_TYPE: 'MAN',
				P_FIFO: 2,
				P_ITEM_PK: null,

				REQ_SLIP_NO: "",
				REQ_SLIP_DATE: "",
				REQ_TOTAL_QTY: "0",
				REQ_ORD_SLIP_NO: "",
				REQ_STR_CD: "",
				REQ_VEN_CD: "",
				P_TLG_WMS_TD_REQ_M_PK: null,
				P_TLG_WMS_TD_STORE_PK: null,
			},
	
			dataGrid1: [],
			dataGrid2: []
		}),
		watch: {
			txtQty1(val) {
				this.onCalculateTxtQty4()
			},
			txtQty2(val) {
				this.onCalculateTxtQty4()
			},
			txtQty3(val) {
				this.onCalculateTxtQty4()
			},
			dialogIsShow(val) {
				if (val === false) {
					this.$refs.grdFreeItemSearch.Clear();
					this.$refs.grdFreeItemSelect.Clear();
					this.$refs.grdSearch1.Clear();
					this.txtQty1 = 0
					this.txtQty2 = 0
					this.txtQty3 = 0
					this.txtQty4 = 0
				} else {
					if (this.dataList.lstItemGrp.length == 0) {
						this.LG_LST_FREEITEM_DIALOG(["ITEMGRP", this.P_TCO_COMPANY_PK, this.user.PK, '']);
					}
					this.dataGrid1 = [];
					this.dataGrid2 = [];
				}
			},
		},
		mounted() {
	
		},
		computed: {
			impAddParam() {
				return [this.imp_execkey1, this.POP_DATA.PK]
			},
			user() {
				return this.$store.getters["auth/user"]
			},
			heightGrdSearch1() {
				return 600
			},
			limitHeightGrd1() {
				return 300
			},
			limitHeightGrd2() {
				return 300
			},
			cwCommonParam() {
				return {
					...this.$store.getters["auth/cwCommonParam"]
				}
			}
		},
		created() {
			this.initHeader()
			this.imp_execkey1 = this._uniqueID();
		},
		methods: {
			async onClick01(obj){
				switch (obj) {
					case 'view_detail':
						let obj = this.$refs.grdFreeItemSearch.getSelectRowsData();
						if(obj){
							if(obj.length>0){
								this.$refs.refPOPViewDetail1.P_TCO_COMPANY_PK = this.modelSearch.P_TCO_COMPANY_PK
								this.$refs.refPOPViewDetail1.P_TCO_BUSPLACE_PK = this.modelSearch.P_TCO_BUSPLACE_PK
								this.$refs.refPOPViewDetail1.P_TLG_RO_D_PK = obj[0].TLG_RO_D_PK
								this.$refs.refPOPViewDetail1.P_LOC_ID = ""
								this.$refs.refPOPViewDetail1.P_PALLET_NO = ""
								this.$refs.refPOPViewDetail1.dialogIsShow = true
							}else{
							this.showNotification("warning", "please_choose_one_row", this.$t("warning"));
						}
						}else{
							this.showNotification("warning", "please_choose_one_row", this.$t("warning"));
						}
						break;
					case 'search':
						const dso1 = { type: "list", selpro: "LG_SEL_CS40011_POP06_NOCACHE", para: [this.imp_execkey2, this.itemName] };
						const res1 = await this._dsoCall(dso1, "select", false);
						if(res1){
							if(res1.length>0){
								this.$refs.grdSearch1.setDataSource(res1)
							}
						}
						break;
				
					default:
						break;
				}
			},
			// async onClick01(data) {
			// 	const dso1 = { type: "list", selpro: "LG_SEL_CS40011_POP06_NOCACHE", para: [this.imp_execkey2, this.itemName] };
			// 	const res1 = await this._dsoCall(dso1, "select", false);
			// 	if(res1){
			// 		if(res1.length>0){
			// 			this.$refs.grdSearch1.setDataSource(res1)
			// 		}
			// 	}
			// },

			onShowReq() {      
			this.objClick = 'REQ'
            this.$refs.refGetReqDialog.fCOMPANY_PK = this.modelSearch.P_TCO_COMPANY_PK;
            this.$refs.refGetReqDialog.fBIZCENTER_PK = this.modelSearch.P_TCO_BUSPLACE_PK;        
            this.$refs.refGetReqDialog.dialogIsShow = true;                                              
			},

			callBackStoreData(item) {
				if (item) {
					if (this.objClick == 'REQ')                                       
						{			
							this.modelSearch.REQ_SLIP_NO = item[0].SLIP_NO;
							this.modelSearch.REQ_SLIP_DATE = item[0].SLIP_DATE;
							this.modelSearch.REQ_ORD_SLIP_NO = item[0].ORD_SLIP_NO;
							this.modelSearch.REQ_STR_CD = item[0].STR_CD;
							this.modelSearch.REQ_VEN_CD = item[0].VEN_CD;
							this.modelSearch.P_TLG_WMS_TD_REQ_M_PK = item[0].PK;
							this.$refs.grdSearch1.loadData();
						}
					}
			},


			onReceive01(data) {
				let obj = data[0]
				this.imp_execkey1 = obj.EXEC_KEY
				this.imp_execkey2 = obj.EXEC_KEY
				this.$refs.grdSearch1.loadData()
			},
		
			convertdate(value) {
					if (value) {
							const d = moment(value, "DD/MM/YYYY");
							const newval = d.format("YYYYMMDD");
							return newval;
					}
					else {
							return '00000000';
					}
					
			},
			onUpdateData(){
				this.$refs.grdSearch1.setCellValue("DO_QTY",this.txtQty2,this.txtPK1,"PK")
				this.$refs.grdSearch1.setCellValue("POP_SELECT_QTY",this.txtQty3,this.txtPK1,"PK")
				this.$refs.grdSearch1.setCellValue("BAL_QTY",this.txtQty4,this.txtPK1,"PK")
			},
			onCalculateTxtQty4(){
				let chk1 = this.txtQty4
				this.txtQty4 = Number(this.txtQty1) - Number(this.txtQty2) - Number(this.txtQty3)
				if(chk1!==this.txtQty4) this.onUpdateData()
			},
			OnCellClickSearch(row){
				let obj = row.data
				this.modelSearch.P_ITEM_SEARCH = obj.ITEM_CODE
				this.modelSearch.P_LOT_NO = obj.SERIAL_NO_LOT_NO
				this.modelSearch.P_EXP_DATE = this.convertdate(obj.EXPIRE_DATE)
				this.modelSearch.P_ITEM_PK = obj.TLG_IT_ITEM_PK
				this.txtQty1 = Number(obj.QTY)
				this.txtQty2 = Number(obj.DO_QTY)
				this.txtQty3 = 0
				this.txtQty4 = 0
				this.txtPK1 = Number(obj.PK)
				this.txtPK2 = Number(obj.TLG_WMS_TD_REQ_M_PK)
				if(obj.TLG_IT_ITEM_PK) this.chkNull1 = false
				else this.chkNull1 = true
				this.onClickButton('btnSearch')
			},
			onAfterLoadData(){
				this.imp_execkey1 = this._uniqueID();
			},
			async onAfterImport(fileName){
				const dso1 = { type: 'process', updpro: 'CW_PRO_CS40011_POP06_2', para: [fileName, this.POP_DATA.PK, this.imp_execkey1], }
				const res1 = await this._dsoCall(dso1, 'process', false)
				if(res1){
					if(res1.length>0){
						this.$refs.grdSearch1.loadData();
					}
				}
			},
			initHeader(){
				this.header1 = [
					{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, formatFloat: '0' },
					{ dataField: 'RO_NO', caption: this.$t('ro_no'), allowEditing: false },
					{ dataField: 'RO_DATE', caption: this.$t('ro_date'), allowEditing: false, dataType: 'date' },
					{ dataField: 'CATEROGY', caption: this.$t('category'), allowEditing: false },
					{ dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
					{ dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
					{ dataField: 'UOM', caption: this.$t('unit'), allowEditing: false },
					{ dataField: 'W_COUNT', caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
					{ dataField: 'STOCK_QTY', caption: this.$t('stock_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },
					{ dataField: 'BOOK_QTY', caption: this.$t('book_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },
					{ dataField: 'P_COUNT', caption: this.$t('count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },
					{ dataField: 'QTY', caption: this.$t('qty_kg'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, summaryType: 'sum' },
					{ dataField: 'P_SIZE', caption: this.$t('p_size'), allowEditing: false },
					{ dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false },
					{ dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: false, dataType: 'date' },
					{ dataField: 'MANUFACT_DATE', caption: this.$t('manu_date'), allowEditing: false, dataType: 'date' },
					{ dataField: 'TRUCK_NO_D', caption: this.$t('truck_cont_no'), allowEditing: false },
					{ dataField: 'CONS_ORDER_NO', caption: this.$t('cons_order_no'), allowEditing: false },
					{ dataField: 'CONS_ITEM_STATUS', caption: this.$t('cons_item_status'), allowEditing: false },
					{ dataField: 'TEMP', caption: this.$t('temp'), allowEditing: false },
				]
				this.header2 = [
					{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, formatFloat: '0' },
					{ dataField: 'RO_NO', caption: this.$t('ro_no'), allowEditing: false },
					{ dataField: 'RO_DATE', caption: this.$t('ro_date'), allowEditing: false, dataType: 'date' },
					{ dataField: 'CATEROGY', caption: this.$t('category'), allowEditing: false },
					{ dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
					{ dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
					{ dataField: 'UOM', caption: this.$t('unit'), allowEditing: false },
					{ dataField: 'W_COUNT', caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
					{ dataField: 'P_COUNT', caption: this.$t('count'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },
					{ dataField: 'QTY', caption: this.$t('qty_kg'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, summaryType: 'sum' },
					{ dataField: 'P_SIZE', caption: this.$t('p_size'), allowEditing: false },
					{ dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false },
					{ dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: false, dataType: 'date' },
					{ dataField: 'MANUFACT_DATE', caption: this.$t('manu_date'), allowEditing: false, dataType: 'date' },
					{ dataField: 'TRUCK_NO_D', caption: this.$t('truck_cont_no'), allowEditing: false },
					{ dataField: 'CONS_ORDER_NO', caption: this.$t('cons_order_no'), allowEditing: false },
					{ dataField: 'CONS_ITEM_STATUS', caption: this.$t('cons_item_status'), allowEditing: false },
					{ dataField: 'TLG_DO_D_IMP_1_PK', caption: this.$t('tlg_do_d_imp_1_pk'), allowEditing: false },
					{ dataField: 'TLG_WMS_TD_REQ_D_PK', caption: this.$t('tlg_wms_td_req_d_pk'), allowEditing: false },
					{ dataField: 'TLG_WMS_TD_REQ_M_PK', caption: this.$t('tlg_wms_td_req_m_pk'), allowEditing: false },
					{ dataField: 'TEMP', caption: this.$t('temp'), allowEditing: false },
				]
				this.header3 = [
					{ dataField: 'PK', caption: this.$t('pk'), visible: false, },
					{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, },       
					{ dataField: 'STORE_ID', caption: this.$t('store_id'), allowEditing: false, visible: true},            
					{ dataField: 'STORE_NAME', caption: this.$t('store_name'), allowEditing: false, visible: true},            
					{ dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, width: 80 },
					{ dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, width: 100 },  
					{ dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.f_num2, summaryType: 'sum', width: 60,  },      
					{ dataField: 'DO_QTY', caption: this.$t('do_qty'), allowEditing: false, formatFloat: this.f_num2, summaryType: 'sum', width: 60, }, 
					{ dataField: 'POP_SELECT_QTY', caption: this.$t('pop_select_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' }, 
					{ dataField: 'BAL_QTY', caption: this.$t('bal_qty'), allowEditing: false, formatFloat: this.f_num2, summaryType: 'sum', width: 60,  },      										
					{ dataField: 'TLG_WMS_TD_REQ_M_PK', caption: this.$t('tlg_wms_td_req_m_pk'), visible: false, },        
					{ dataField: 'TLG_WMS_TD_STORE_PK', caption: 'tlg_wms_td_store_pk', visible: false, },   
					{ dataField: 'TLG_IT_ITEM_PK', caption: this.$t('tlg_it_item_pk'), visible: false, },
				]
			},
			onAfterLoad() {
	
			},
			onClickButton(obj) {
				switch (obj) {
					case 'btnSearch':
						this.$refs.grdFreeItemSearch.loadData();
						break;
					case 'btnSelectItemStock':
						var arrRowSelected = this.$refs.grdFreeItemSearch.getSelectRowsData();
						for (var i = 0; i < arrRowSelected.length; i++) {
							this.onAddGrd1(arrRowSelected[i]);
						}
						break;
					case 'btnGetItemStock':
						this.callBackData(this.$refs.grdFreeItemSelect.getDataSource());
						break;
					case 'btnRemoveItemStock':
						this.$refs.grdFreeItemSelect.deleteRows();
						break;
				}
			},
			onRowDblClickGrd1(_even) {
				this.onAddGrd1(_even.data);
			},
	
			onAddGrd1(entry) {
				let idx = this.$refs.grdFreeItemSelect.getDataSource().findIndex((d) => d["PK"] == entry.PK);
				if (idx >= 0) {
					this.$refs.alertDialog.showAlert("warning", "warning", this.$t("duplicate_data"));
				} else {
					let obj = {
						PK: entry.PK,
						SEQ: this.$refs.grdFreeItemSelect.getDataSource().length + 1,
						RO_NO: entry.RO_NO,
						RO_DATE: entry.RO_DATE,
						CATEROGY: entry.CATEROGY,
						ITEM_CODE: entry.ITEM_CODE,
						ITEM_NAME: entry.ITEM_NAME,
						UOM: entry.UOM,
						W_COUNT: entry.W_COUNT,
						P_COUNT: entry.P_COUNT>this.txtQty1?this.txtQty1:entry.P_COUNT,
						QTY: entry.QTY,
						P_SIZE: entry.P_SIZE,
						LOT_NO: entry.LOT_NO,
						EXPIRE_DATE: entry.EXPIRE_DATE,
						MANUFACT_DATE: entry.MANUFACT_DATE,
						TLG_IT_ITEM_PK: entry.TLG_IT_ITEM_PK,
						TLG_RO_M_PK: entry.TLG_RO_M_PK,
						TLG_RO_D_PK: entry.TLG_RO_D_PK,
						TRUCK_NO_D: entry.TRUCK_NO_D,
						CONS_ORDER_NO: entry.CONS_ORDER_NO,
						CONS_ITEM_STATUS: entry.CONS_ITEM_STATUS,
						TLG_DO_D_IMP_1_PK: this.txtPK1,
						TLG_WMS_TD_REQ_D_PK: this.txtPK1,
						TLG_WMS_TD_REQ_M_PK: this.txtPK2,
						TEMP: entry.TEMP
					}
					let arr1 = this.$refs.grdSearch1.getDataSource()
					let findItem1 = arr1.findIndex(ee1 => ee1.TLG_IT_ITEM_PK == entry.TLG_IT_ITEM_PK)
					let qty1 = 0
					if(findItem1>-1) {
						obj.TLG_DO_D_IMP_1_PK = arr1[findItem1].PK
						qty1=arr1[findItem1].QTY
					}
					let arr2 = this.$refs.grdFreeItemSelect.getDataSource()
					let qty2 = 0
					if(arr2) {
						if(arr2.length>0) {
							arr2.forEach(ee1 => {
								if(ee1.TLG_IT_ITEM_PK == entry.TLG_IT_ITEM_PK){
									qty2+=ee1.P_COUNT
								}
							});
						}
					}
					if(this.modelSearch.P_ITEM_PK && qty2 > 0) {
						let qty3 = Number(qty1)-Number(qty2)
						if(qty3<0) qty3 = 0 
						obj.P_COUNT = qty3
						if(obj.P_COUNT > 0) {
							this.txtQty3 += Number(obj.P_COUNT>this.txtQty1?this.txtQty1:obj.P_COUNT)
							this.$refs.grdFreeItemSelect.addRowStruct(obj);
						}else{
							this.showNotification("warning","đã đủ số lượng chọn, không thể chọn thêm!")
						}
					} else {
						if(obj.P_COUNT > 0){
							this.txtQty3 += Number(obj.P_COUNT)
							this.$refs.grdFreeItemSelect.addRowStruct(obj);
						}else{
							this.showNotification("warning","đã đủ số lượng chọn, không thể chọn thêm!")
						}
					}
				}
			},
	
			onRowDblClickGrd2(_event) {
				this.$refs.grdFreeItemSelect.deleteRows();
				setTimeout(() => {
					let arr1 = this.$refs.grdFreeItemSelect.getDataSource()
					this.txtQty3 = 0
					if(arr1.length>0){
						arr1.forEach(ee1 => {
							this.txtQty3 += Number(ee1.QTY)
						});
					}
				}, 250);
				
			},
			getPositionRow(_Grid, _data) {
				var rowIdx = -1;
				if (_Grid == "GRID_SEARCH") {
					rowIdx = this.$refs.grdFreeItemSearch.instance.getRowIndexByKey(_data);
				} else if (_Grid == "GRID_SELECTED") {
					rowIdx = this.$refs.grdFreeItemSelect.instance.getRowIndexByKey(_data);
				}
				return rowIdx;
			},
			objRowSelected(rowData) {
				let rowSelected = {};
				let lstColumn = Object.keys(rowData);
				for (let i = 0; i < lstColumn.length; i++) {
					rowSelected[lstColumn[i]] = rowData[lstColumn[i]];
				}
				return rowSelected;
			},
			isExists_old(rowSelected) {
				let rowIdx = this.getPositionRow('GRID_SELECTED', rowSelected);
				if (rowIdx != -1) {
					this.$refs.alertDialog.showAlert("error", "Error", "DUPLICATE_DATA");
					return true;
				}
				return false;
			},
			setColorRow(isMarked, idx) {
				if (isMarked) {
					this.$refs.grdFreeItemSearch.instance.getRowElement(idx)[0].style.backgroundColor = "#ff5252";
				} else {
					this.$refs.grdFreeItemSearch.instance.getRowElement(idx)[0].style.backgroundColor = "";
				}
			},
	
			hasValueContain(value) {
				if (!this._hasValue(value)) {
					return "";
				}
				return value;
			},
			callBackData(_data) {
				this.$emit("callBackData", _data);
				this.dialogIsShow = false;
				//this.dataGrid1 = [];
				//this.dataGrid2 = [];
			},
			async LG_LST_FREEITEM_DIALOG(_param) {
				const dso = {
					type: 'list',
					selpro: 'LG_LST_FREEITEM_DIALOG',
					para: _param
				}
				switch (_param[0]) {
					case 'ITEMGRP':
						this.dataList.lstItemGrp = await this._dsoCall(dso, 'select', false);
						this.dataList.lstItemGrp.unshift({ CODEKEY: "", CODEDESC: "All" });
						if (this.dataList.lstItemGrp.length > 0) {
							this.gw_ItemGrp_PK.value = this.dataList.lstItemGrp[0].CODEKEY;
						}
						break;
				}
			},
		}
	}
	</script>
	