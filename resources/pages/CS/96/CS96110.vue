<template>
	<v-container fluid class="pa-2" v-resize="onResize">
		<v-row dense>
			<v-col md="1">
          <BaseInput :label="$t('ctr_cd')" v-model="modelSearch.P_CTR_CD" @keyPressEnter="onClick01('search')" />
    	</v-col>
			<v-col md="1">
          <BaseInput :label="$t('llc_prod_cd')" v-model="modelSearch.P_LLC_PROD_CD" @keyPressEnter="onClick01('search')" />
    	</v-col>
			<v-col md="1">
          <BaseInput :label="$t('claim_slip_no')" v-model="modelSearch.P_CLAIM_SLIP_NO" @keyPressEnter="onClick01('search')" />
    	</v-col>
			<v-col md="1">
          <BaseInput :label="$t('stk_adj_fg')" v-model="modelSearch.P_STK_ADJ_FG" @keyPressEnter="onClick01('search')" />
    	</v-col>
			<v-col md="1">
				<BaseDatePicker :label="$t('from_date')" v-model="modelSearch.P_FR_CRT_DT" start />
			</v-col>
			<v-col md="1">
				<BaseDatePicker :label="$t('to_date')" v-model="modelSearch.P_TO_CRT_DT" today />
			</v-col>
			<v-col md="2">
				<BaseSelect :label="$t('biz_center')" v-model="modelSearch.P_BUSPLACE_PK" :lstData="lstBiz" item-text="TEXT" item-value="PK" disableSearch :text_all="$t('all')" />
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
			<BaseGridView column-resizing-mode="widget" ref="grdSearch" :setting="true" :height="heightGrdSearch" :header="headerGrdSearch" sel_procedure="LG_SEL_CS96110_1_NOCACHE" :filter_paras="filterPara1" :autocheckbox='false' :selectionmode="'singlecell'" :showstatusbar="true" :showaggregates="true" />
		</v-row>
	</v-container>
</template>

<script>
export default {

	data: () => ({
		lstBiz: [],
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
			P_CTR_CD:"",
			P_LLC_PROD_CD:"",
			P_CLAIM_SLIP_NO:"",
			P_STK_ADJ_FG:"",
			P_PROCESS_YN:"",
			P_PROCESS_STT:"",
			P_FR_CRT_DT:"",
			P_TO_CRT_DT:"",
			P_BUSPLACE_PK:null,
		},
    headerGrdSearch: [],
  }),
	computed: {
		filterPara1(){
			return [this.modelSearch.P_CTR_CD, this.modelSearch.P_LLC_PROD_CD,this.modelSearch.P_CLAIM_SLIP_NO,this.modelSearch.P_STK_ADJ_FG, this.modelSearch.P_PROCESS_YN, this.modelSearch.P_PROCESS_STT,this.modelSearch.P_FR_CRT_DT, this.modelSearch.P_TO_CRT_DT,this.modelSearch.P_BUSPLACE_PK,]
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
		this.loadBizCenter()
	},
	methods: {
		async loadBizCenter() {
			this.isProcessing = true;
			const dso = {
			type: "grid",
			selpro: "LG_SEL_WMS_BIZ",
			para: [this.user.TCO_COMPANY_PK],
			};
			this.lstBiz = await this._dsoCall(dso, "select", false);
			this.isProcessing = false;
		},
		initHeader(){
			// TRANSACT_TYP, STK_ADJ_FG, CTR_CD, LLC_PROD_CD, ADJ_QTY, ORD_UNIT_NM, AF_ADJ_QTY, BF_ADJ_QTY, CLAIM_SLIP_NO, PROC_FG
			this.headerGrdSearch = [ 
				{ dataField: "TITLE", caption: this.$t("data_map_name"),  allowEditing: false, }, 
				{ dataField: "TRANSACT_TYP", caption: this.$t("transact_typ"),  allowEditing: false, }, 
				{ dataField: "STK_ADJ_FG", caption: this.$t("stk_adj_fg"),  allowEditing: false, }, 
				{ dataField: "CTR_CD", caption: this.$t("ctr_cd"),  allowEditing: false, }, 
				{ dataField: "LLC_PROD_CD", caption: this.$t("llc_prod_cd"),  allowEditing: false, }, 
				{ dataField: "ADJ_QTY", caption: this.$t("adj_qty"),  allowEditing: false, dataType: "number", formatFloat: 2,summaryType: 'sum',}, 
				{ dataField: "ORD_UNIT_NM", caption: this.$t("ord_unit_nm"),  allowEditing: false, }, 
				{ dataField: "AF_ADJ_QTY", caption: this.$t("af_adj_qty"),  allowEditing: false,dataType: "number", formatFloat: 2, summaryType: 'sum',},
				{ dataField: "BF_ADJ_QTY", caption: this.$t("bf_adj_qty"),  allowEditing: false,dataType: "number", formatFloat: 2, summaryType: 'sum',},
				{ dataField: "CLAIM_SLIP_NO", caption: this.$t("claim_slip_no"),  allowEditing: false, },
				{ dataField: "PROC_FG", caption: this.$t("proc_fg"),  allowEditing: false, },
				{ dataField: "FLD_SP", caption: this.$t("field seperator"),  allowEditing: false, }, 		
				{ dataField: "CRT_DT", caption: this.$t("crt_dt"),  allowEditing: false, }, 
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
			const dso1 = { type: 'process', updpro: 'LGL_GMD_INF_FORM', para: ['INVX'], }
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