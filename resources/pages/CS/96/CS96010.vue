<template>
	<v-container fluid class="pa-2" v-resize="onResize">
		<v-row dense>
			<v-col md="2">
          <BaseInput :label="$t('file_name')" v-model="modelSearch.P_TITLE" @keyPressEnter="onClick01('search')" />
    	</v-col>
			<v-col md="2">
          <BaseInput :label="$t('corporation_code')" v-model="modelSearch.P_CORP_FG" @keyPressEnter="onClick01('search')" />
    	</v-col>
			<v-col md="1">
          <BaseInput :label="$t('vendor_code')" v-model="modelSearch.P_VEN_CD" @keyPressEnter="onClick01('search')" />
    	</v-col>
			<v-col md="1">
          <BaseInput :label="$t('vendor_name')" v-model="modelSearch.P_VEN_NM" @keyPressEnter="onClick01('search')" />
    	</v-col>
			<v-col md="1">
				<BaseDatePicker :label="$t('from_date')" v-model="modelSearch.P_FR_CRT_DT" start />
    	</v-col>
			<v-col md="1">
				<BaseDatePicker :label="$t('to_date')" v-model="modelSearch.P_TO_CRT_DT" today />
    	</v-col>
			<v-col md="1">
          <BaseSelect item-value="CODE" item-text="NAME" :label="$t('process_yn')" :lstData="lstProYN" v-model="modelSearch.P_PROCESS_YN" :text_all="$t('all')" disableSearch />
        </v-col>
			<v-col md="1">
				<BaseSelect item-value="CODE" item-text="NAME" :label="$t('process_status')" :lstData="lstProSTT" v-model="modelSearch.P_PROCESS_STT" disableSearch />
    	</v-col>
			<v-col md="2">
				<div class="d-flex justify-center">
					<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search')" />
					<BaseButton icon_type="process" :btn_text="$t('get_interface_data')" :disabled="isProcessing" @onclick="onClick01('get_data')" />
				</div>
			</v-col>
		</v-row>
		<v-row dense>
			<BaseGridView column-resizing-mode="widget" ref="grdSearch" :setting="true" :height="heightGrdSearch" :header="headerGrdSearch" sel_procedure="LG_SEL_CS96010_1_NOCACHE" :filter_paras="filterPara1" :autocheckbox='false' :selectionmode="'singlecell'" />
		</v-row>
	</v-container>
</template>

<script>
export default {

	data: () => ({
		lstProYN:[
			{CODE: "Y", NAME: "Yes"},
			{CODE: "N", NAME: "No"},
		],
		lstProSTT:[
			{CODE: "2", NAME: "All"},
			{CODE: "0", NAME: "= 0"},
			{CODE: "1", NAME: "khác 0"}
		],
		modelSearch:{
			P_TITLE:"",
			P_CORP_FG:"",
			P_VEN_CD:"",
			P_VEN_NM:"",
			P_PROCESS_YN:"",
			P_PROCESS_STT:"",
			P_FR_CRT_DT:"",
			P_TO_CRT_DT:"",
		},
    headerGrdSearch: [],
  }),
	computed: {
		filterPara1(){
			return [this.modelSearch.P_TITLE, this.modelSearch.P_CORP_FG,this.modelSearch.P_VEN_CD,this.modelSearch.P_VEN_NM, this.modelSearch.P_PROCESS_YN, this.modelSearch.P_PROCESS_STT, this.modelSearch.P_FR_CRT_DT, this.modelSearch.P_TO_CRT_DT,]
		},
		user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdSearch() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.8;
      }
    },
	},
	created() {
		this.initHeader()
	},
	methods: {
		initHeader(){
			// TITLE, ROWNUM_, CORP_FG, VEN_CD, VEN_NM, ZIP, ADDR, FAX_NO, DUTY_INF, REP_TEL_NO, TRD_TYP_FG, FLD_SP, CRT_DT, FILE_NAME_, EXEC_KEY, PROCESS_YN, PROCESS_DATE, PROCESS_STATUS, PROCESS_NOTE
			this.headerGrdSearch = [ 
				{ dataField: "TITLE", caption: this.$t("data_map_name"),  allowEditing: false, }, 
				{ dataField: "ROWNUM_", caption: this.$t("line_no"),  allowEditing: false, dataType: "number", formatFloat: 0, }, 
				{ dataField: "CORP_FG", caption: this.$t("corporation_code"),  allowEditing: false, }, 
				{ dataField: "VEN_CD", caption: this.$t("vendor_code"),  allowEditing: false, }, 
				{ dataField: "VEN_NM", caption: this.$t("vendor_name"),  allowEditing: false, }, 
				{ dataField: "ZIP", caption: this.$t("zip_code"),  allowEditing: false, }, 
				{ dataField: "ADDR", caption: this.$t("address"),  allowEditing: false, }, 
				{ dataField: "FAX_NO", caption: this.$t("fax"),  allowEditing: false, }, 
				{ dataField: "DUTY_INF", caption: this.$t("person_in_charge"),  allowEditing: false, }, 
				{ dataField: "REP_TEL_NO", caption: this.$t("telephone_number"),  allowEditing: false, }, 
				{ dataField: "TRD_TYP_FG", caption: this.$t("trading_type"),  allowEditing: false, }, 
				{ dataField: "FLD_SP", caption: this.$t("field seperator"),  allowEditing: false, }, 
				{ dataField: "CRT_DT", caption: this.$t("crt_dt"),  allowEditing: false, }, 
				{ dataField: "FILE_NAME_", caption: this.$t("file_name_"),  allowEditing: false, }, 				
				{ dataField: "PROCESS_YN", caption: this.$t("process_yn"),  allowEditing: false,hidden: false, dataType: "checkbox", }, 
				{ dataField: "PROCESS_DATE", caption: this.$t("process_date"),  allowEditing: false,hidden: false, dataType: "date", }, 
				{ dataField: "PROCESS_STATUS", caption: this.$t("process_status"),  allowEditing: false,hidden: false, }, 
				{ dataField: "PROCESS_NOTE", caption: this.$t("process_note"),  allowEditing: false,hidden: false, }, 
				
			]
		},
		async onProcessData(){
			const dso1 = { type: 'process', updpro: 'LGL_GMD_INF_FORM', para: ['VENDOR'], }
			const res1 = await this._dsoCall(dso1, 'process', false)
			if(res1){
				if(res1[0].RTN_MSG =='COMPLETE'){
					this.showNotification("success", this.$t("process_completed"), '');
					this.$refs.grdSearch.loadData();
				}
			}
		},
		onClick01(val){
			switch (val) {
				case 'search':
					this.$refs.grdSearch.loadData()
					break;
				case 'get_data':
					this.onProcessData()
					break;
				default:
					break;
}
		},
	},
}
</script>

<style>

</style>