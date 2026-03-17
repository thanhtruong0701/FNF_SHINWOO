<template>
	<v-dialog id="bank-dialog" max-width="600" v-model="dialogIsShow" transition="dialog-top-transition" persistent>
		<v-card>
			<v-card-title class="headline primary-gradient white--text py-2">
				<span>{{ $t("view_file_imported") }}</span>
				<v-spacer></v-spacer>
				<v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
			</v-card-title>
			<v-container fluid class="pa-2" v-resize="onResize">
				<v-row dense>
					<DataGridView column-resizing-mode="widget" ref="grdSearch" :header="headerGrdSearch" :filterRow="true" select_mode="Single" :auto_load="false" :max_height="heightgrdSearch" sel_procedure="CW_SEL_CS40011_40_1_NOCACHE" upd_procedure="" @cellDblClick="onDblClickCell" :filter_paras="[DO_HIS_M_PK]" />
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
			DO_HIS_M_PK:0,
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
					{ dataField: "CRT_BY", caption: this.$t("crt_by"), width: 120, allowEditing: false, }, 
					{ dataField: "CRT_DT", caption: this.$t("crt_dt"), width: 120, allowEditing: false, dataType: "date", }, 
					{ dataField: "FILE_NAME", caption: this.$t("file_name"), width: 120, allowEditing: false, }, 
					{ dataField: "EXEC_KEY", caption: this.$t("exec_key"), width: 120, allowEditing: false, visible:false }, 
				]
			},
		},
	};
	</script>
	
	<style>
	</style>
	