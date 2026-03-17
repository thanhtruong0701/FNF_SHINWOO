<template>
	<v-dialog id="bank-dialog" max-width="1000" v-model="dialogIsShow" transition="dialog-top-transition" persistent>
		<v-card>
			<v-card-title class="headline primary-gradient white--text py-2">
				<span>{{ $t("view_di_pick_qty") }}</span>
				<v-spacer></v-spacer>
				<v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
			</v-card-title>
			<v-container fluid class="pa-2" v-resize="onResize">	
				<v-row dense>
				<v-col md="4" class="pt-0">
				<v-text-field v-model="P_PALLET_NO" :label="$t('pallet_no')" clearable dense hide-details @keypress.enter="onClickButton('btnSearch')" />
				</v-col>
				<v-col md="4" class="pt-0">             
				</v-col>
				<v-col md="4" class="pt-0" align="left">
				<v-btn icon tile dark :color="currentTheme" @click="onClickButton('btnSearch')" :title="$t('btn_search')" :loading="isProcessing">
					<v-icon>mdi-magnify</v-icon>
				</v-btn>
				</v-col>
				</v-row>
				<v-row dense>
					<DataGridView column-resizing-mode="widget" ref="grdSearch" :header="headerGrdSearch" :filterRow="true" select_mode="Single" :auto_load="false" :max_height="heightgrdSearch" sel_procedure="CW_SEL_CS80061_POP01_01" upd_procedure="" :filter_paras="[P_PALLET_NO]" />
				</v-row>
			</v-container>
		</v-card>
	</v-dialog>
	</template>
	
	<script>
	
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
			P_TCO_COMPANY_PK:"",
			P_TCO_BUSPLACE_PK:"",
			P_TLG_RO_D_PK:"",
			P_LOC_ID:"",
			P_PALLET_NO:"",
			headerGrdSearch: [],
			dialogIsShow: false,
		}),
	
		async created() {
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
			onClickButton(action) {
				switch (action) {
					case "search":
						this.$refs.grdSearch.loadData();
						break;
				}
			},
		
			async getDataList() {},
			initHeader() {
				this.headerGrdSearch = [ 
					{ dataField: "PALLET_NO", caption: this.$t("pallet_no"), width: 120, allowEditing: false, }, 					
					{ dataField: "DI_NO", caption: this.$t("di_no"), width: 120, allowEditing: false, }, 
					{ dataField: "DI_DATE", caption: this.$t("di_date"), width: 120, allowEditing: false, dataType: "date", }, 				
					{ dataField: "ITEM_CODE", caption: this.$t("item_code"), width: 120, allowEditing: false, }, 
					{ dataField: "ITEM_NAME", caption: this.$t("item_name"), width: 120, allowEditing: false, }, 
					{ dataField: "WEIGHT_UNIT", caption: this.$t("weight_unit"), width: 120, allowEditing: false, dataType: "number", formatFloat: 4,}, 
					{ dataField: "QTY", caption: this.$t("stock_qty"), width: 120, allowEditing: false, dataType: "number", formatFloat: 0,}, 
					{ dataField: "DI_QTY", caption: this.$t("pick_qty"), width: 120, allowEditing: false, dataType: "number", formatFloat: 0,}, 
					{ dataField: "DI_TOTAL_WEIGHT", caption: this.$t("pick_total_weight"), width: 120, allowEditing: false, dataType: "number", formatFloat: 4,}					
				]
			},
		},
	};
	</script>
	
	<style>
	</style>
	