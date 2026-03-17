<template>
	<v-container fluid class="pa-2" v-resize="onResize">
			<BaseTabs @tabchanged="onChangeTab" ref="tabs">
          <BaseTab :name="$t('tab_1')">
            <v-row dense>
							<v-col md="2">
									<BaseInput :label="$t('order_slip_no')" v-model="modelSearch1.P_LLCR_ARR_NO" @keyPressEnter="onClick01('search1')" />
							</v-col>
							<v-col md="1">
									<BaseInput :label="$t('center_code')" v-model="modelSearch1.P_CTR_CD" @keyPressEnter="onClick01('search1')" />
							</v-col>
							<v-col md="1">
									<BaseInput :label="$t('ven_cd')" v-model="modelSearch1.P_VEN_CD" @keyPressEnter="onClick01('search1')" />
							</v-col>
							<v-col md="1">
								<BaseDatePicker :label="$t('from_date')" v-model="modelSearch1.P_FR_CRT_DT" start />
							</v-col>
							<v-col md="1">
								<BaseDatePicker :label="$t('to_date')" v-model="modelSearch1.P_TO_CRT_DT" today />
							</v-col>
							<v-col md="2">
								<BaseSelect :label="$t('biz_center')" v-model="modelSearch1.P_BUSPLACE_PK" :lstData="lstBiz" item-text="TEXT" item-value="PK" disableSearch :text_all="$t('all')" />
							</v-col>
							<v-col md="1">
									<BaseSelect item-value="CODE" item-text="NAME" :label="$t('process_yn')" :lstData="lstProYN" v-model="modelSearch1.P_PROCESS_YN" :text_all="$t('all')" disableSearch />
								</v-col>
							<v-col md="1">
								<BaseSelect item-value="CODE" item-text="NAME" :label="$t('process_status')" :lstData="lstProSTT" v-model="modelSearch1.P_PROCESS_STT" disableSearch />
							</v-col>
							<v-col md="2">
								<div class="d-flex justify-center">
									<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search1')" />
									<BaseButton icon_type="process" :btn_text="$t('get_interface_data')" :disabled="isProcessing" @onclick="onClick01('get_data')" />
								</div>
							</v-col>
						</v-row>
						<v-row dense>
							<BaseGridView column-resizing-mode="widget" ref="grdSearch" :setting="true" :height="heightGridSearch" :header="headerGridSearch" sel_procedure="LG_SEL_CS96070_1_NOCACHE" :filter_paras="filterPara1"  :selectionmode="'singlecell'"  :autocheckbox='false' @cellClick="onClickCell1" />
						</v-row>
						<v-row dense>
							<BaseGridView column-resizing-mode="widget" ref="grdDetail" :setting="true" :height="heightGridSearch" :header="headerGridDetail" sel_procedure="LG_SEL_CS96070_2_NOCACHE" :filter_paras="filterPara2" :autocheckbox='false' :selectionmode="'singlecell'" :showstatusbar="true" :showaggregates="true" />
						</v-row>
          </BaseTab>
          <!-- <BaseTab :name="$t('tab_2')">
						<v-row dense>
							<v-col md="2">
									<BaseInput :label="$t('order_fg')" v-model="modelSearch2.P_ORD_FG" @keyPressEnter="onClick01('search2')" />
							</v-col>
							<v-col md="2">
									<BaseInput :label="$t('center_code')" v-model="modelSearch2.P_CTR_CD" @keyPressEnter="onClick01('search2')" />
							</v-col>
							<v-col md="2">
									<BaseInput :label="$t('vendor_code')" v-model="modelSearch2.P_VEN_CD" @keyPressEnter="onClick01('search2')" />
							</v-col>
							<v-col md="1">
									<BaseSelect item-value="CODE" item-text="NAME" :label="$t('process_yn')" :lstData="lstProYN" v-model="modelSearch2.P_PROCESS_YN" :text_all="$t('all')" disableSearch />
								</v-col>
							<v-col md="1">
								<BaseSelect item-value="CODE" item-text="NAME" :label="$t('process_status')" :lstData="lstProSTT" v-model="modelSearch2.P_PROCESS_STT" disableSearch />
							</v-col>
							<v-col md="2">
								<div class="d-flex justify-center">
									<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search2')" />
									<BaseButton icon_type="process" :btn_text="$t('get_interface_data')" :disabled="isProcessing" @onclick="onClick01('get_data')" />
								</div>
							</v-col>
						</v-row>
						<v-row dense>
							<BaseGridView column-resizing-mode="widget" ref="grdFull" :setting="true" :height="heightGridFull" :header="headerGridFull" sel_procedure="LG_SEL_CS96070_3_NOCACHE" :filter_paras="filterPara3" :selectionmode="'singlerow'" :autocheckbox='false' @cellClick="onClickCell1" />
						</v-row>
          </BaseTab> -->
        </BaseTabs>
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
		modelSearch2:{
			P_ORD_FG:"",
			P_CTR_CD:"",
			P_VEN_CD:"",
			P_PROCESS_YN:"",
			P_PROCESS_STT:"",
			P_FR_CRT_DT:"",
			P_TO_CRT_DT:"",
			P_BUSPLACE_PK:null,
		},
		modelSearch1:{
			P_LLCR_ARR_NO:"",
			P_CTR_CD:"",
			P_VEN_CD:"",
			P_PROCESS_YN:"",
			P_PROCESS_STT:"",
			P_FR_CRT_DT:"",
			P_TO_CRT_DT:"",
			P_BUSPLACE_PK:null,
		},
		obj1: {
			LLCR_ARR_NO: null,
		},
    headerGridFull: [],
    headerGridDetail: [],
    headerGridSearch: [],
  }),
	computed: {
		filterPara2(){
			return [this.obj1.LLCR_ARR_NO]
		},
		filterPara3(){
			return [this.modelSearch2.P_ORD_FG, this.modelSearch2.P_CTR_CD,this.modelSearch2.P_VEN_CD, this.modelSearch2.P_PROCESS_YN, this.modelSearch2.P_PROCESS_STT]
		},
		filterPara1(){
			return [this.modelSearch1.P_LLCR_ARR_NO, this.modelSearch1.P_CTR_CD,this.modelSearch1.P_VEN_CD, this.modelSearch1.P_PROCESS_YN, this.modelSearch1.P_PROCESS_STT,this.modelSearch1.P_FR_CRT_DT, this.modelSearch1.P_TO_CRT_DT,this.modelSearch1.P_BUSPLACE_PK,]
		},
		user() {
      return this.$store.getters["auth/user"];
    },
    heightGridSearch() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.4;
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
		onChangeTab(){},
		onClickCell1(row){
			this.obj1.LLCR_ARR_NO = row.data.PK
			this.$refs.grdDetail.loadData()
		},
		initHeader(){
			// this.headerGridFull = [
			// 	{ dataField: "TITLE", caption: this.$t("data_map_name"),  allowEditing: false, }, 
			// 	{ dataField: "DEFAULT_3", caption: this.$t("default_3"),  allowEditing: false, }, 
			// 	{ dataField: "CTR_CD", caption: this.$t("ctr_cd"),  allowEditing: false, }, 
			// 	{ dataField: "VEN_CD", caption: this.$t("ven_cd"),  allowEditing: false, }, 
			// 	{ dataField: "CTR_ARR_DY", caption: this.$t("ctr_arr_dy"),  allowEditing: false, }, 
			// 	{ dataField: "ROUTE_FG", caption: this.$t("route_fg"),  allowEditing: false, }, 
			// 	{ dataField: "ORD_FG", caption: this.$t("ord_fg"),  allowEditing: false, }, 

			// 	{ dataField: "ORD_SLIP_NO_WITH_REG_SEQ", caption: this.$t("ord_slip_no_with_reg_seq"),  allowEditing: false, }, 
			// 	{ dataField: "ORD_SLIP_NO", caption: this.$t("ord_slip_no"),  allowEditing: false, }, 
			// 	{ dataField: "REG_VSEQ", caption: this.$t("reg_vseq"),  allowEditing: false, }, 
			// 	{ dataField: "CORP_WITH_PROD_CD", caption: this.$t("corp_with_prod_cd"),  allowEditing: false, }, 
			// 	{ dataField: "ORD_QTY", caption: this.$t("ord_qty"),  allowEditing: false, }, 
			// 	{ dataField: "CENTER_CODE", caption: this.$t("center_code"),  allowEditing: false, }, 
			// 	{ dataField: "ORD_IPSU", caption: this.$t("ord_ipsu"),  allowEditing: false, }, 
			// 	{ dataField: "ORD_UNIT_NM", caption: this.$t("ord_unit_nm"),  allowEditing: false, }, 
			// 	{ dataField: "DEFAULT_NULL1", caption: this.$t("default_null1"),  allowEditing: false, }, 
			// 	{ dataField: "DEFAULT_NULL2", caption: this.$t("default_null2"),  allowEditing: false, }, 
			// 	{ dataField: "DEFAULT_NULL3", caption: this.$t("default_null3"),  allowEditing: false, }, 
			// 	{ dataField: "BUY_PRC", caption: this.$t("buy_prc"),  allowEditing: false, }, 
			// 	{ dataField: "FLD_SP", caption: this.$t("field seperator"),  allowEditing: false, }, 
			// 	{ dataField: "CRT_DT", caption: this.$t("crt_dt"),  allowEditing: false,hidden: true, }, 
			// 	{ dataField: "FILE_NAME_", caption: this.$t("file_name_"),  allowEditing: false,hidden: true, }, 
			// 	{ dataField: "EXEC_KEY", caption: this.$t("exec_key"),  allowEditing: false,hidden: true, }, 
			// 	{ dataField: "PROCESS_YN", caption: this.$t("process_yn"),  allowEditing: false,hidden: false, dataType: "checkbox", }, 
			// 	{ dataField: "PROCESS_DATE", caption: this.$t("process_date"),  allowEditing: false,hidden: false, dataType: "date", }, 
			// 	{ dataField: "PROCESS_STATUS", caption: this.$t("process_status"),  allowEditing: false,hidden: false, }, 
			// 	{ dataField: "PROCESS_NOTE", caption: this.$t("process_note"),  allowEditing: false,hidden: false, }, 
			// ]
			// TITLE, LLCR_ARR_NO, LLCR_SEQ, PROD_CD, ARR_QTY, ORD_IPSU, ORD_UNIT, FLD_SP, CRT_BY, EXEC_KEY, PROCESS_YN, PROCESS_DATE, PROCESS_STATUS, PROCESS_NOTE, PK, RJT_QTY, RJT_REASON
			this.headerGridDetail = [
				{ dataField: "TITLE", caption: this.$t("data_map_name"),  allowEditing: false, }, 
				{ dataField: "LLCR_ARR_NO", caption: this.$t("llcr_arr_no"),  allowEditing: false, }, 
				{ dataField: "LLCR_SEQ", caption: this.$t("llcr_seq"),  allowEditing: false,dataType: "number", formatFloat: 0, }, 
				{ dataField: "PROD_CD", caption: this.$t("prod_cd"),  allowEditing: false, }, 
				{ dataField: "ARR_QTY", caption: this.$t("arr_qty"),  allowEditing: false,dataType: "number", formatFloat: 2, summaryType: 'sum',}, 
				{ dataField: "ORD_IPSU", caption: this.$t("ord_ipsu"),  allowEditing: false, dataType: "number", formatFloat: 0, summaryType: 'sum',}, 
				{ dataField: "RJT_QTY", caption: this.$t("rjt_qty"),  allowEditing: false, dataType: "number", formatFloat: 2,summaryType: 'sum',}, 
				{ dataField: "RJT_REASON", caption: this.$t("rjt_reason"),  allowEditing: false, }, 
				{ dataField: "ORD_UNIT", caption: this.$t("ord_unit"),  allowEditing: false, }, 
				{ dataField: "FLD_SP", caption: this.$t("field seperator"),  allowEditing: false, }, 
				{ dataField: "CRT_DT", caption: this.$t("crt_dt"),  allowEditing: false,hidden: true, }, 
				{ dataField: "FILE_NAME_", caption: this.$t("file_name_"),  allowEditing: false,hidden: true, }, 
				{ dataField: "EXEC_KEY", caption: this.$t("exec_key"),  allowEditing: false,hidden: true, }, 
				{ dataField: "PROCESS_YN", caption: this.$t("process_yn"),  allowEditing: false,hidden: false, dataType: "checkbox", }, 
				{ dataField: "PROCESS_DATE", caption: this.$t("process_date"),  allowEditing: false,hidden: false, dataType: "date", }, 
				{ dataField: "PROCESS_STATUS", caption: this.$t("process_status"),  allowEditing: false,hidden: true, }, 
				{ dataField: "PROCESS_NOTE", caption: this.$t("process_note"),  allowEditing: false,hidden: true, }, 
				{ dataField: "PK", caption: this.$t("pk"),  allowEditing: false,hidden: true, }, 
				{ dataField: "CHECK_YN", caption: this.$t("check_yn"),  allowEditing: false}, 
				{ dataField: "PROC_TYP", caption: this.$t("check_proc_typ"),  allowEditing: false}, 
				{ dataField: "PROC_CMT", caption: this.$t("check_proc_cmt"),  allowEditing: false}, 

			]
			// ORD_SLIP_NO, DATE_TIME_STAMP, CHG_SLIP_FG, BATCH_NO, PK, TLG_RO_RESULT_M_PK, TLG_RO_M_PK
			this.headerGridSearch = [ 
				{ dataField: "TITLE", caption: this.$t("data_map_name"),  allowEditing: false, }, 
				{ dataField: "LLCR_ARR_NO", caption: this.$t("llcr_arr_no"),  allowEditing: false, }, 
				{ dataField: "CTR_CD", caption: this.$t("ctr_cd"),  allowEditing: false, }, 
				{ dataField: "ORD_SLIP_NO", caption: this.$t("ord_slip_no"),  allowEditing: false, }, 
				{ dataField: "SUM_ARR_QTY", caption: this.$t("sum_arr_qty"),  allowEditing: false,dataType: "number", formatFloat: 2,}, 
				{ dataField: "DATE_TIME_STAMP", caption: this.$t("date_time_stamp"),  allowEditing: false, }, 
				{ dataField: "RECEIPT_ID_TYPE", caption: this.$t("receipt_id_type"),  allowEditing: false,}, 
				{ dataField: "CHG_SLIP_FG", caption: this.$t("chg_slip_fg"),  allowEditing: false, }, 
				{ dataField: "BATCH_NO", caption: this.$t("batch_no"),  allowEditing: false,  }, 
				{ dataField: "VEN_CD", caption: this.$t("ven_cd"),  allowEditing: false, }, 
				{ dataField: "FLD_SP", caption: this.$t("field seperator"),  allowEditing: false, }, 
				{ dataField: "CRT_DT", caption: this.$t("crt_dt"),  allowEditing: false, }, 
				{ dataField: "FILE_NAME_", caption: this.$t("file_name_"),  allowEditing: false, }, 				
				{ dataField: "EXEC_KEY", caption: this.$t("exec_key"),  allowEditing: false,hidden: true, }, 
				{ dataField: "PROCESS_YN", caption: this.$t("process_yn"),  allowEditing: false,hidden: false, dataType: "checkbox", }, 
				{ dataField: "PROCESS_DATE", caption: this.$t("process_date"),  allowEditing: false,hidden: false, dataType: "date", }, 
				{ dataField: "PROCESS_STATUS", caption: this.$t("process_status"),  allowEditing: false,hidden: true, }, 
				{ dataField: "PROCESS_NOTE", caption: this.$t("process_note"),  allowEditing: false,hidden: true, }, 
				{ dataField: "PK", caption: this.$t("pk"),  allowEditing: false,hidden: true, }, 
				{ dataField: "TLG_RO_RESULT_M_PK", caption: this.$t("tlg_ro_result_m_pk"),  allowEditing: false,hidden: true, }, 
				{ dataField: "TLG_RO_M_PK", caption: this.$t("tlg_ro_m_pk"),  allowEditing: false,hidden: true, }, 
				{ dataField: "RO_REQ_NO", caption: this.$t("ro_req_no"),  allowEditing: false, }, 
				{ dataField: "RO_NO", caption: this.$t("ro_no"),  allowEditing: false, },
				{ dataField: "RESULT_NO", caption: this.$t("result_no"),  allowEditing: false, },
				
			]
		},
		async onProcessData(){
			const dso1 = { type: 'process', updpro: 'LGL_GMD_INF_FORM', para: ['RECVW'], }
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
				case 'search2':
					this.$refs.grdFull.loadData()
					break;
				case 'search1':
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