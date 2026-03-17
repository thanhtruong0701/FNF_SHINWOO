<template>
	<v-dialog id="store_infor_dialog" max-width="800" v-model="dialogIsShow" transition="dialog-top-transition" persistent>
		<v-card>
			<v-card-title class="headline primary-gradient white--text py-2">
				<span>{{ $t("store_infor") }}</span>
				<v-spacer></v-spacer>
				<v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
			</v-card-title>
			<v-container fluid class="pa-2" v-resize="onResize">
				<v-row dense>
					<v-col md="6">
						<BaseInput :label="$t('consignor')" v-model="P_CONSIGNOR_NM" @keyPressEnter="onClick01('search')" :readOnly = !(this._hasValue(P_TCO_BUSPARTNER_PK))  />
					</v-col>	
					<v-col md="4">
						<BaseInput :label="$t('store')" v-model="P_STORE_NAME" @keyPressEnter="onClick01('search')" />
					</v-col>
					<v-col md="2">
						<div class="d-flex justify-end">
							<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search')" />					
						</div>
					</v-col>									
				</v-row>
				<v-row dense>
					<DataGridView column-resizing-mode="widget" ref="grdSearch" 
					:header="headerGrdSearch" :filterRow="true" 
					select_mode="Single" 
					:auto_load="false" 
					:max_height="heightgrdSearch" 
					sel_procedure="CW_SEL_CS95030_POP03_1_NOCACHE" 
					upd_procedure="" @cellDblClick="onDblClickCell" :filter_paras="[P_TCO_BUSPARTNER_PK,P_CONSIGNOR_NM,P_STORE_NAME]" />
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
			P_TCO_BUSPARTNER_PK:null,
			P_CONSIGNOR_NM:null,
			P_STORE_NAME:null,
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
				{ dataField: "SEQ", caption: this.$t("no"), width: 40, allowEditing: false, },
				{ dataField: "CONSIGNOR", caption: this.$t("consignor"), width: 120, allowEditing: false, },
				{ dataField: "STORE_ID", caption: this.$t("store_code"), width: 80, allowEditing: false, },
				{ dataField: "STORE_NAME", caption: this.$t("store_name"), width: 180, allowEditing: false, },
				{ dataField: "STORE_LNAME", caption: this.$t("store_lname"), width: 180, allowEditing: false, },
				{ dataField: "STORE_FNAME", caption: this.$t("store_fname"), width: 180, allowEditing: false, },
				{ dataField: "ADDRESS", caption: this.$t("address"), width: 180, allowEditing: false, },
				{ dataField: "CONTACT_INFO", caption: this.$t("contact_info"), width: 120, allowEditing: false, },				
				{ dataField: "USE_YN", caption: this.$t("use_yn"), width: 120, allowEditing: false, dataType: "checkbox",},			
				{ dataField: "DESCRIPTION", caption: this.$t("remark"), width: 120, allowEditing: false, },
				{ dataField: "TCO_BUSPARTNER_PK", caption: this.$t("tco_buspartner_pk"), width: 120, allowEditing: false, visible: false,},
				{ dataField: "PK", caption: this.$t("pk"), width: 120, allowEditing: false, visible: false,},
				]
			},
		},
	};
	</script>
	
	<style>
	</style>
	