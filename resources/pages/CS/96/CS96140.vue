<template>
	<v-container fluid class="pa-2" v-resize="onResize">
		<v-row dense>
			<v-col md="2">
          <BaseInput :label="$t('ord_slip_no')" v-model="modelSearch.P_ORD_SLIP_NO" @keyPressEnter="onClick01('search')" />
    	</v-col>
			<v-col md="2">
          <BaseInput :label="$t('if_dy')" v-model="modelSearch.P_IF_DY" @keyPressEnter="onClick01('search')" />
    	</v-col>
			<v-col md="2">
          <BaseInput :label="$t('prod_cd')" v-model="modelSearch.P_PROD_CD" @keyPressEnter="onClick01('search')" />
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
			<BaseGridView column-resizing-mode="widget" ref="grdSearch" :setting="true" :height="heightGrdSearch" :header="headerGrdSearch" sel_procedure="LG_SEL_CS96140_1_NOCACHE" :filter_paras="filterPara1" :autocheckbox='false' :selectionmode="'singlecell'" />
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
			P_ORD_SLIP_NO:"",
			P_IF_DY:"",
			P_PROD_CD:"",
			P_PROCESS_YN:"",
			P_PROCESS_STT:"",
			P_FR_CRT_DT:"",
			P_TO_CRT_DT:"",
		},
    headerGrdSearch: [],
  }),
	computed: {
		filterPara1(){
			return [this.modelSearch.P_ORD_SLIP_NO, this.modelSearch.P_IF_DY,this.modelSearch.P_PROD_CD,this.modelSearch.P_PROCESS_YN, this.modelSearch.P_PROCESS_STT,this.modelSearch.P_FR_CRT_DT, this.modelSearch.P_TO_CRT_DT,]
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
			// TITLE, IF_DY, RCD_TYPE, CORP_FG, FILE_NM, ORD_SLIP_NO, ARR_SLIP_NO, FWD_SLIP_NO, PROD_CD, PROC_TYP, PROC_CMT, FLD_SP, CRT_DT, FILE_NAME_, EXEC_KEY, PROCESS_YN, PROCESS_DATE, PROCESS_STATUS, PROCESS_NOTE, PK
			this.headerGrdSearch = [ 
				{ dataField: "TITLE", caption: this.$t("data_map_name"),  allowEditing: false, }, 
				{ dataField: "IF_DY", caption: this.$t("if_dy"),  allowEditing: false, }, 
				{ dataField: "RCD_TYPE", caption: this.$t("rcd_type"),  allowEditing: false, }, 
				{ dataField: "CORP_FG", caption: this.$t("corp_fg"),  allowEditing: false, }, 
				{ dataField: "FILE_NM", caption: this.$t("file_nm"),  allowEditing: false, }, 
				{ dataField: "ORD_SLIP_NO", caption: this.$t("ord_slip_no"),  allowEditing: false, }, 
				{ dataField: "ARR_SLIP_NO", caption: this.$t("arr_slip_no"),  allowEditing: false, }, 
				{ dataField: "FWD_SLIP_NO", caption: this.$t("fwd_slip_no"),  allowEditing: false, },
				{ dataField: "PROD_CD", caption: this.$t("prod_cd"),  allowEditing: false, }, 
				{ dataField: "PROC_TYP", caption: this.$t("proc_typ"),  allowEditing: false, }, 
				{ dataField: "PROC_CMT", caption: this.$t("proc_cmt"),  allowEditing: false, }, 
				{ dataField: "FLD_SP", caption: this.$t("field seperator"),  allowEditing: false, }, 
				{ dataField: "CRT_DT", caption: this.$t("crt_dt"),  allowEditing: false,}, 
				{ dataField: "FILE_NAME_", caption: this.$t("file_name_"),  allowEditing: false,}, 
				{ dataField: "EXEC_KEY", caption: this.$t("exec_key"),  allowEditing: false,hidden: true, }, 
				{ dataField: "PROCESS_YN", caption: this.$t("process_yn"),  allowEditing: false,hidden: false, dataType: "checkbox", }, 
				{ dataField: "PROCESS_DATE", caption: this.$t("process_date"),  allowEditing: false,hidden: false, dataType: "date", }, 
				{ dataField: "PROCESS_STATUS", caption: this.$t("process_status"),  allowEditing: false,hidden: false, }, 
				{ dataField: "PROCESS_NOTE", caption: this.$t("process_note"),  allowEditing: false,hidden: false, }, 
				{ dataField: "PK", caption: this.$t("pk"),  allowEditing: false,hidden: true, }, 
				
			]
		},
		async onProcessData(){
			const dso1 = { type: 'process', updpro: 'LGL_GMD_INF_FORM', para: ['CHECK'], }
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