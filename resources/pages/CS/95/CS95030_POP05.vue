<template>
	<v-dialog id="delivery_request_dialog" max-width="1200" v-model="dialogIsShow" transition="dialog-top-transition" persistent>
		<v-card>
			<v-card-title class="headline primary-gradient white--text py-2">
				<span>{{ $t("delivery_request_infor") }}</span>
				<v-spacer></v-spacer>
				<v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
			</v-card-title>
			<v-container fluid class="pa-2" v-resize="onResize">
				<v-row class="pt-0" align="center" justify="space-between">
					<v-col md="4" class="pt-0">
						<BaseInput v-model="fSLIP_NO" :label="$t('slip_no')" @keyPressEnter="masterSearch()" />
					</v-col>
					<v-col md="2" class="pt-0">
						<BaseDatePicker :label="$t('slip_date_from')" v-model="fSLIP_DATE_FROM" default />
					</v-col>
					<v-col md="2" class="pt-0">
						<BaseDatePicker :label="$t('slip_date_to')" v-model="fSLIP_DATE_TO" default />
					</v-col>
					<v-col md="4" class="pt-0">
						<BaseInput v-model="fREMARK" :label="$t('remark')" @keyPressEnter="masterSearch()" />
					</v-col>
				</v-row>
				<v-row class="pt-0" align="center" justify="space-between">
					<v-col md="4" class="pt-0">
						<BaseInput v-model="fORD_NO_STR_CD" :label="$t('ord_no_str_code')" @keyPressEnter="masterSearch()" />
					</v-col>
					<v-col md="4" class="pt-0" align="right" justify="space-between">
						<BaseInput v-model="fORD_SLIP_NO" :label="$t('ord_slip_no')" @keyPressEnter="masterSearch()" />
					</v-col>
					<v-col md="2" class="pt-0" align="right" justify="space-between">
						<BaseInput v-model="fVEN_CD" :label="$t('ven_code')" @keyPressEnter="masterSearch()" />
					</v-col>
					<v-col md="2" class="pt-0">
						<BaseSelect :label="$t('interface_yn')" v-model="fINF_YN" :lstData="lstYesNo" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
					</v-col>
				</v-row>
				<v-row class="pt-0" align="center" justify="space-between">
					<v-col md="4" class="pt-0">
						<BaseInput v-model="fSTORE" :label="$t('store')" @keyPressEnter="masterSearch()" />
					</v-col>
					<v-col md="4" class="pt-0" align="right" justify="space-between">
						<BaseInput v-model="fITEM_SEARCH" :label="$t('item')" @keyPressEnter="masterSearch()" />
					</v-col>
	
					<v-col md="2" class="pt-0">
						<BaseSelect :label="$t('DELI_STATUS')" v-model="fDELI_STATUS" :lstData="lstDeliStatus" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
					</v-col>
	
					<v-col md="2">
						<div class="d-flex justify-end">
							<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search')" />
						</div>
					</v-col>
				</v-row>
				<v-row dense>
					<DataGridView column-resizing-mode="widget" ref="grdSearch" :header="headerGrdSearch" :filterRow="true" select_mode="Single" :auto_load="false" :max_height="heightgrdSearch" sel_procedure="CW_SEL_CS95030_POP05_1_NOCACHE" upd_procedure="" @cellDblClick="onDblClickCell" :filter_paras="[ fCOMPANY_PK, fBIZCENTER_PK, fSLIP_NO, fSLIP_DATE_FROM, fSLIP_DATE_TO, fDELI_STATUS, fREMARK, fSTORE, fITEM_SEARCH, fORD_NO_STR_CD, fORD_SLIP_NO, fVEN_CD, fINF_YN, ]" />
				</v-row>
			</v-container>
		</v-card>
	</v-dialog>
	</template>
	
	<script>
	import moment from "moment";
	
	export default {
		layout: "default",
		middleware: "user",
		props: {
			callBackData: {
				type: Array,
				default: () => {
					return []
				},
			},
		},
	
		components: {},
	
		data: () => ({
			lstDeliStatus:[],
			lstYesNo:[],
			P_TCO_BUSPARTNER_PK:null,
			P_CONSIGNOR_NM:null,
			P_STORE_NAME:null,
			headerGrdSearch: [],
			dialogIsShow: false,

			fCOMPANY_PK: null,
			fBIZCENTER_PK: null,
			fSLIP_DATE_FROM: null,
			fSLIP_DATE_TO: null,
			fSLIP_NO: null,
			fCONSIGNOR: null,
			fDRIVE_NAME: null,
			fTO_LOCATION: null,
			fRO_NO_DETAIL: null,
			fTRUCK_NO: null,
			fREMARK: null,
			fStatus: null,
			fSLIP_STATUS: null,
			fDELI_STATUS: null,
			
			P_TRUCK_GROUP: null,

			fSTORE: null,
			
			fORD_NO_STR_CD: null,
			fORD_SLIP_NO: null,
			fVEN_CD: null,
			fINF_YN: null,
			
			fITEM_SEARCH: null,
			fRO_NO: null,

		}),
	
		async created() {
			this.lstYesNo = [{CODE: 'Y', NAME: this.$t('yes')},{CODE: 'N', NAME: this.$t('no')}];  
			await this.getDataList();
			this.initHeader();
		},
	
		watch: {
			dialogIsShow(val) {
				if (val) {
					// bi loi delay nen phai setimeout, code chay nhanh nen chua kip load ref cua popup.
					setTimeout(() => {
						this.$refs.grdSearch.loadData();
					}, 10);
				}
			},
		},
	
		mounted() {
		},
	
		computed: {
			user() {
				return this.$store.getters["auth/user"];
			},
			heightgrdSearch() {
				if (this.windowHeight <= 768) {
					return this.windowHeight * 0.38;
				} else {
					return this.windowHeight * 0.6;
				}
			},
		},
	
		methods: {
			masterSearch(){
				this.$refs.grdSearch.loadData();
			},
			onDblClickCell(row) {
				let _data = [row.data];
				this.$emit("callBackData", _data);
				this.dialogIsShow = false;				
			},
			onClick01(action) {
				switch (action) {
					case "search":
						this.$refs.grdSearch.loadData();
						break;
				}
			},
		
			async getDataList() {},
			initHeader() {
				this.headerGrdSearch = [ 
				{ dataField: "SEQ", caption: this.$t("no"), width: 50, allowEditing: false, },
				{ dataField: "SLIP_DATE", caption: this.$t("slip_date"), width: 80, allowEditing: false, dataType: 'date' },
				{ dataField: "SLIP_NO", caption: this.$t("slip_no"), width: 120, allowEditing: false, },
				{ dataField: "DELI_STATUS", caption: this.$t("deli_status"), width: 80, allowEditing: false, },
				{ dataField: "QTY", caption: this.$t("qty"), width: 80, allowEditing: false,  formatFloat: this.f_num2, summaryType: 'sum'},
				{ dataField: "DELI_QTY", caption: this.$t("deli_qty"), width: 80, allowEditing: false,  formatFloat: this.f_num2, summaryType: 'sum'},
				{ dataField: "BAL_QTY", caption: this.$t("bal_qty"), width: 80, allowEditing: false,  formatFloat: this.f_num2, summaryType: 'sum'},
				{ dataField: "ORD_NO_STR_CD", caption: this.$t("ord_no_str_code"), width: 80, allowEditing: false, },		
				{ dataField: "ORD_SLIP_NO", caption: this.$t("ord_slip_no"), width: 80, allowEditing: false, },		
				{ dataField: "STR_CD", caption: this.$t("store_code"), width: 80, allowEditing: false, },
				{ dataField: "VEN_CD", caption: this.$t("ven_code"), width: 80, allowEditing: false, },
				{ dataField: "DESCRIPTION", caption: this.$t("remark"), width: 80, allowEditing: false, },				
				{ dataField: "CRT_BY", caption: this.$t("create_by"), width: 100, allowEditing: false, },	
				{ dataField: "LIST_STORE_ID", caption: this.$t("list_store_id"), width: 120, allowEditing: false},			
				{ dataField: "PK", caption: this.$t("pk"), width: 120, allowEditing: false, visible: false,},
				]
			},
			
              
		},
	};
	</script>
	
	<style>
	</style>
	