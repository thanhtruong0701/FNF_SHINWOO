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
					<v-col md="2">
          <BaseDatePicker :label="$t('from_date')" v-model="txtFromDate" start />
        </v-col>
					<v-col md="2">
          <BaseDatePicker :label="$t('to_date')" v-model="txtToDate" today />
        </v-col>
				<v-col md="4">
          <BaseInput :label="$t('file_name')" v-model="txtFileName" @keyPressEnter="onClick01('search')" />
        </v-col>
				<v-col md="2">
          <div class="d-flex justify-center">
            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search')" />
          </div>
        </v-col>
				</v-row>
				<v-row dense>
					<DataGridView column-resizing-mode="widget" ref="grdSearch" :header="headerGrdSearch" :filterRow="true" select_mode="Single" :auto_load="false" :max_height="heightgrdSearch" sel_procedure="CW_SEL_CS80131_10_NOCACHE" upd_procedure="" @cellDblClick="onDblClickCell" :filter_paras="[USER_ID,txtFromDate,txtToDate,txtFileName]" />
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
			txtFromDate:"",
			txtToDate:"",
			txtFileName:"",
			USER_ID:"",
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
					{ dataField: "TCO_BUSPARTNER_NM", caption: this.$t("consignor_name"), width: 120, allowEditing: false, }, 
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
	