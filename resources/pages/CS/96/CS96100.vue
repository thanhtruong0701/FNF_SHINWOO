<template>
	<v-container fluid class="pa-2" v-resize="onResize">
		<v-row dense>
			<v-col md="2">
          <BaseInput :label="$t('stro_dy')" v-model="modelSearch.P_STRO_DY" @keyPressEnter="onClick01('search')" />
    	</v-col>
			<v-col md="2">
          <BaseInput :label="$t('fwd_slip_no')" v-model="modelSearch.P_FWD_SLIP_NO" @keyPressEnter="onClick01('search')" />
    	</v-col>
			<v-col md="1">
          <BaseInput :label="$t('llcr_load_no')" v-model="modelSearch.P_LLCR_LOAD_NO" @keyPressEnter="onClick01('search')" />
    	</v-col>
			<v-col md="1">
          <BaseInput :label="$t('stri_cfm_dy')" v-model="modelSearch.P_STRI_CFM_DY" @keyPressEnter="onClick01('search')" />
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
			<BaseGridView column-resizing-mode="widget" ref="grdSearch" :setting="true" :height="heightGrdSearch" :header="headerGrdSearch" sel_procedure="LG_SEL_CS96100_1_NOCACHE" :filter_paras="filterPara1" :autocheckbox='false' :selectionmode="'singlecell'" />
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
			P_STRO_DY:"",
			P_FWD_SLIP_NO:"",
			P_LLCR_LOAD_NO:"",
			P_STRI_CFM_DY:"",
			P_PROCESS_YN:"",
			P_PROCESS_STT:"",
			P_FR_CRT_DT:"",
			P_TO_CRT_DT:"",
		},
    headerGrdSearch: [],
  }),
	computed: {
		filterPara1(){
			return [this.modelSearch.P_STRO_DY, this.modelSearch.P_FWD_SLIP_NO,this.modelSearch.P_LLCR_LOAD_NO,this.modelSearch.P_STRI_CFM_DY, this.modelSearch.P_PROCESS_YN, this.modelSearch.P_PROCESS_STT,this.modelSearch.P_FR_CRT_DT, this.modelSearch.P_TO_CRT_DT,]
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
			// STRO_DY, FWD_SLIP_NO, TRANSF_NO, STRI_CFM_DY, STRI_CFM_FG
			this.headerGrdSearch = [ 
				{ dataField: "TITLE", caption: this.$t("data_map_name"),  allowEditing: false, }, 
				{ dataField: "ROWNUM_", caption: this.$t("rownum"),  allowEditing: false, dataType: "number", formatFloat: 0, }, 
				{ dataField: "STRO_DY", caption: this.$t("stro_dy"),  allowEditing: false, }, 
				{ dataField: "FWD_SLIP_NO", caption: this.$t("fwd_slip_no"),  allowEditing: false, }, 
				{ dataField: "LLCR_LOAD_NO", caption: this.$t("llcr_load_no"),  allowEditing: false, }, 
				{ dataField: "STRI_CFM_DY", caption: this.$t("stri_cfm_dy"),  allowEditing: false, }, 
				{ dataField: "STRI_CFM_FG", caption: this.$t("stri_cfm_fg"),  allowEditing: false, }, 
				{ dataField: "FLD_SP", caption: this.$t("field seperator"),  allowEditing: false, }, 
				
				{ dataField: "TRANSF_NO", caption: this.$t("transf_no"),  allowEditing: false, hidden: true,}, 
				{ dataField: "CRT_DT", caption: this.$t("crt_dt"),  allowEditing: false,hidden: false, }, 
				{ dataField: "FILE_NAME_", caption: this.$t("file_name_"),  allowEditing: false,hidden: true, }, 
				{ dataField: "EXEC_KEY", caption: this.$t("exec_key"),  allowEditing: false,hidden: true, }, 
				{ dataField: "PROCESS_YN", caption: this.$t("process_yn"),  allowEditing: false,hidden: false, dataType: "checkbox", }, 
				{ dataField: "PROCESS_DATE", caption: this.$t("process_date"),  allowEditing: false,hidden: false, dataType: "date", }, 
				{ dataField: "PROCESS_STATUS", caption: this.$t("process_status"),  allowEditing: false,hidden: false, }, 
				{ dataField: "PROCESS_NOTE", caption: this.$t("process_note"),  allowEditing: false,hidden: false, }, 
				{ dataField: "PK", caption: this.$t("pk"),  allowEditing: false,hidden: true, }, 
			]
		},
		async onProcessData(){
			const dso1 = { type: 'process', updpro: 'LGL_GMD_INF_FORM', para: ['STRCFM'], }
			const res1 = await this._dsoCall(dso1, 'process', false)
			if(res1){
				if(res1[0].RTN_MSG =='COMPLETE'){
					this.showNotification("success", this.$t("process_completed"), '');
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