<template>
	<v-container fluid class="pa-2" v-resize="onResize">
		<v-row dense>
			<v-col md="2">
          <BaseInput :label="$t('file_name')" v-model="modelSearch.P_TITLE" @keyPressEnter="onClick01('search')" />
    	</v-col>
			<v-col md="2">
          <BaseInput :label="$t('corporate_product_code')" v-model="modelSearch.P_CORP_PROD_CD" @keyPressEnter="onClick01('search')" />
    	</v-col>
			<v-col md="1">
					<BaseInput :label="$t('sale_cd')" v-model="modelSearch.P_SHORT_NM" @keyPressEnter="onClick01('search')" />
			</v-col>
			<v-col md="1">
          <BaseInput :label="$t('corporate_fg')" v-model="modelSearch.P_CORP_FG" @keyPressEnter="onClick01('search')" />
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
			<BaseGridView column-resizing-mode="widget" ref="grdSearch" :setting="true" :height="heightGrdSearch" :header="headerGrdSearch" sel_procedure="LG_SEL_CS96020_1_NOCACHE" :filter_paras="filterPara1" :autocheckbox='false' :selectionmode="'singlecell'" />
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
			P_CORP_PROD_CD:"",
			P_CORP_FG:"",
			P_SHORT_NM:"",
			P_PROCESS_YN:"",
			P_PROCESS_STT:"",
			P_FR_CRT_DT:"",
			P_TO_CRT_DT:"",
		},
    headerGrdSearch: [],
  }),
	computed: {
		filterPara1(){
			return [this.modelSearch.P_TITLE, this.modelSearch.P_CORP_PROD_CD,this.modelSearch.P_CORP_FG,this.modelSearch.P_SHORT_NM, this.modelSearch.P_PROCESS_YN, this.modelSearch.P_PROCESS_STT, this.modelSearch.P_FR_CRT_DT, this.modelSearch.P_TO_CRT_DT,]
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
			// ROWNUM_, CORP_PROD_CD, CORP_FG, SHORT_NM, L1_CD, L4_CD, VEN_CD, STATIC_BLANK1, STATIC_BLANK2, STATIC_100, STATIC_Y1, ORD_IPSU1, STATIC_BLANK3, STATIC_DEFAULT1, STATIC_DEFAULT2, STATIC_CHAR_1, STATIC_CHAR_2, ORD_UNIT, SRCMK_CD, HEIGHT, LENGTH_, WIDTH, STATIC_DEFAULT3, STATIC_Y2, STATIC_N1, STATIC_NUM0_1, STATIC_NUM0_2, STATIC_NUM0_3, STATIC_NUM0_4, ORD_IPSU2, TRD_TYP_FG, PROD_PAT_FG, DEAL_STOP_FG, DEL_STOP_FG, FLD_SP
			this.headerGrdSearch = [ 
				{ dataField: "TITLE", caption: this.$t("data_map_name"),  allowEditing: false, }, 
				{ dataField: "ROWNUM_", caption: this.$t("rownum"),  allowEditing: false, dataType: "number", formatFloat: 0, }, 
				{ dataField: "CORP_PROD_CD", caption: this.$t("corp_prod_cd"),  allowEditing: false, }, 
				{ dataField: "SRCMK_CD", caption: this.$t("sale_cd"),  allowEditing: false, width:250 }, 
				{ dataField: "CORP_FG", caption: this.$t("corp_fg"),  allowEditing: false, }, 
				{ dataField: "SHORT_NM", caption: this.$t("short_nm"),  allowEditing: false, }, 
				{ dataField: "L1_CD", caption: this.$t("l1_cd"),  allowEditing: false, }, 
				{ dataField: "L4_CD", caption: this.$t("l4_cd"),  allowEditing: false, }, 
				{ dataField: "VEN_CD", caption: this.$t("ven_cd"),  allowEditing: false, }, 
				{ dataField: "STATIC_BLANK1", caption: this.$t("static_blank1"),  allowEditing: false, }, 
				{ dataField: "STATIC_BLANK2", caption: this.$t("static_blank2"),  allowEditing: false, }, 
				{ dataField: "STATIC_100", caption: this.$t("static_100"),  allowEditing: false, }, 
				{ dataField: "STATIC_Y1", caption: this.$t("static_y1"),  allowEditing: false, }, 
				{ dataField: "ORD_IPSU1", caption: this.$t("ord_ipsu1"),  allowEditing: false, dataType: "number", formatFloat: 0, }, 
				{ dataField: "STATIC_BLANK3", caption: this.$t("static_blank3"),  allowEditing: false, }, 
				{ dataField: "STATIC_DEFAULT1", caption: this.$t("static_default1"),  allowEditing: false, }, 
				{ dataField: "STATIC_DEFAULT2", caption: this.$t("static_default2"),  allowEditing: false, }, 
				{ dataField: "STATIC_CHAR_1", caption: this.$t("static_char_1"),  allowEditing: false, }, 
				{ dataField: "STATIC_CHAR_2", caption: this.$t("static_char_2"),  allowEditing: false, }, 
				{ dataField: "ORD_UNIT", caption: this.$t("ord_unit"),  allowEditing: false, }, 
				{ dataField: "HEIGHT", caption: this.$t("height"),  allowEditing: false, dataType: "number", formatFloat: 0, }, 
				{ dataField: "LENGTH_", caption: this.$t("length"),  allowEditing: false,dataType: "number", formatFloat: 0,  }, 
				{ dataField: "WIDTH", caption: this.$t("width"),  allowEditing: false, dataType: "number", formatFloat: 0, }, 
				{ dataField: "STATIC_DEFAULT3", caption: this.$t("static_default3"),  allowEditing: false, }, 
				{ dataField: "STATIC_Y2", caption: this.$t("static_y2"),  allowEditing: false, }, 
				{ dataField: "STATIC_N1", caption: this.$t("static_n1"),  allowEditing: false, }, 
				{ dataField: "STATIC_NUM0_1", caption: this.$t("static_num0_1"),  allowEditing: false, dataType: "number", formatFloat: 0, }, 
				{ dataField: "STATIC_NUM0_2", caption: this.$t("static_num0_2"),  allowEditing: false, dataType: "number", formatFloat: 0, }, 
				{ dataField: "STATIC_NUM0_3", caption: this.$t("static_num0_3"),  allowEditing: false, dataType: "number", formatFloat: 0, }, 
				{ dataField: "STATIC_NUM0_4", caption: this.$t("static_num0_4"),  allowEditing: false, dataType: "number", formatFloat: 0, }, 
				{ dataField: "ORD_IPSU2", caption: this.$t("ord_ipsu2"),  allowEditing: false, dataType: "number", formatFloat: 0, }, 
				{ dataField: "TRD_TYP_FG", caption: this.$t("trd_typ_fg"),  allowEditing: false, }, 
				{ dataField: "PROD_PAT_FG", caption: this.$t("prod_pat_fg"),  allowEditing: false, }, 
				{ dataField: "TEMP_FG", caption: this.$t("temp_fg"),  allowEditing: false, }, 
				{ dataField: "TEMP_NM", caption: this.$t("temp_nm"),  allowEditing: false, }, 
				{ dataField: "DEAL_STOP_FG", caption: this.$t("deal_stop_fg"),  allowEditing: false, }, 
				{ dataField: "DEL_STOP_FG", caption: this.$t("del_stop_fg"),  allowEditing: false, }, 
				{ dataField: "FLD_SP", caption: this.$t("fld_sp"),  allowEditing: false, }, 				
				{ dataField: "CRT_DT", caption: this.$t("crt_dt"),  allowEditing: false, }, 
				{ dataField: "FILE_NAME_", caption: this.$t("file_name_"),  allowEditing: false, }, 
				{ dataField: "EXEC_KEY", caption: this.$t("exec_key"),  allowEditing: false,hidden: true, }, 
				{ dataField: "PROCESS_YN", caption: this.$t("process_yn"),  allowEditing: false,hidden: false, dataType: "checkbox", }, 
				{ dataField: "PROCESS_DATE", caption: this.$t("process_date"),  allowEditing: false,hidden: false, dataType: "date", }, 
				{ dataField: "PROCESS_STATUS", caption: this.$t("process_status"),  allowEditing: false,hidden: false, }, 
				{ dataField: "PROCESS_NOTE", caption: this.$t("process_note"),  allowEditing: false,hidden: false, }, 
				
			]
		},
		async onProcessData(){
			const dso1 = { type: 'process', updpro: 'LGL_GMD_INF_FORM', para: ['PRODUCT'], }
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