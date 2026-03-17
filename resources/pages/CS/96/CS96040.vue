<template>
	<v-container fluid class="pa-2" v-resize="onResize">
			<BaseTabs @tabchanged="onChangeTab" ref="tabs">
          <BaseTab :name="$t('tab_1')">
            <v-row dense>
							<v-col md="2">
									<BaseInput :label="$t('order_slip_no')" v-model="modelSearch1.P_ORD_FG" @keyPressEnter="onClick01('search1')" />
							</v-col>
							<v-col md="1">
									<BaseInput :label="$t('center_code')" v-model="modelSearch1.P_CTR_CD" @keyPressEnter="onClick01('search1')" />
							</v-col>
							<v-col md="1">
									<BaseInput :label="$t('vendor_code')" v-model="modelSearch1.P_VEN_CD" @keyPressEnter="onClick01('search1')" />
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
							<BaseGridView column-resizing-mode="widget" ref="grdSearch" :setting="true" :height="heightGridSearch" :header="headerGridSearch" sel_procedure="LG_SEL_CS96040_1_NOCACHE" :filter_paras="filterPara1" :selectionmode="'singlecell'" :autocheckbox='false' @cellClick="onClickCell1" />
						</v-row>
						<v-row dense>
							<BaseGridView column-resizing-mode="widget" ref="grdDetail" :setting="true" :height="heightGridSearch" :header="headerGridDetail" sel_procedure="LG_SEL_CS96040_2_NOCACHE" :filter_paras="filterPara2" :autocheckbox='false' :selectionmode="'singlecell'" :showstatusbar="true" :showaggregates="true" />
						</v-row>
          </BaseTab>
          <BaseTab :name="$t('tab_2')">
						<v-row dense>
							<v-col md="2">
									<BaseInput :label="$t('ord_slip_no')" v-model="modelSearch2.P_ORD_FG" @keyPressEnter="onClick01('search2')" />
							</v-col>
							<v-col md="1">
									<BaseInput :label="$t('center_code')" v-model="modelSearch2.P_CTR_CD" @keyPressEnter="onClick01('search2')" />
							</v-col>
							<v-col md="1">
									<BaseInput :label="$t('vendor_code')" v-model="modelSearch2.P_VEN_CD" @keyPressEnter="onClick01('search2')" />
							</v-col>
							<v-col md="1">
								<BaseDatePicker :label="$t('from_date')" v-model="modelSearch2.P_FR_CRT_DT" start />
							</v-col>
							<v-col md="1">
								<BaseDatePicker :label="$t('to_date')" v-model="modelSearch2.P_TO_CRT_DT" today />
							</v-col>
							<v-col md="2">
								<BaseSelect :label="$t('biz_center')" v-model="modelSearch2.P_BUSPLACE_PK" :lstData="lstBiz" item-text="TEXT" item-value="PK" disableSearch :text_all="$t('all')" />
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
							<BaseGridView column-resizing-mode="widget" ref="grdFull" :setting="true" :height="heightGridFull" :header="headerGridFull" sel_procedure="LG_SEL_CS96040_3_NOCACHE" :filter_paras="filterPara3" :selectionmode="'singlerow'" :autocheckbox='false' @cellClick="onClickCell1"  :showstatusbar="true" :showaggregates="true" />
						</v-row>
          </BaseTab>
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
			P_ORD_FG:"",
			P_CTR_CD:"",
			P_VEN_CD:"",
			P_PROCESS_YN:"",
			P_PROCESS_STT:"",
			P_FR_CRT_DT:"",
			P_TO_CRT_DT:"",
			P_BUSPLACE_PK:null,
		},
		obj1: {
			ORD_SLIP_NO: null,
		},
    headerGridFull: [],
    headerGridDetail: [],
    headerGridSearch: [],
  }),
	computed: {
		filterPara2(){
			return [this.obj1.ORD_SLIP_NO]
		},
		filterPara3(){
			return [this.modelSearch2.P_ORD_FG, this.modelSearch2.P_CTR_CD,this.modelSearch2.P_VEN_CD, this.modelSearch2.P_PROCESS_YN, this.modelSearch2.P_PROCESS_STT,this.modelSearch2.P_FR_CRT_DT, this.modelSearch2.P_TO_CRT_DT, this.modelSearch2.P_BUSPLACE_PK,]
		},
		filterPara1(){
			return [this.modelSearch1.P_ORD_FG, this.modelSearch1.P_CTR_CD,this.modelSearch1.P_VEN_CD, this.modelSearch1.P_PROCESS_YN, this.modelSearch1.P_PROCESS_STT,this.modelSearch1.P_FR_CRT_DT, this.modelSearch1.P_TO_CRT_DT, this.modelSearch1.P_BUSPLACE_PK,]
		},
		user() {
      return this.$store.getters["auth/user"];
    },
    heightGridFull() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.8;
      }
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
			this.obj1.ORD_SLIP_NO = row.data.ORD_SLIP_NO
			this.$refs.grdDetail.loadData()
		},
		initHeader(){
			this.headerGridFull = [
				{ dataField: "TITLE", caption: this.$t("data_map_name"),  allowEditing: false, }, 
				{ dataField: "DEFAULT_3", caption: this.$t("default_3"),  allowEditing: false, }, 
				{ dataField: "CTR_CD", caption: this.$t("ctr_cd"),  allowEditing: false, }, 
				{ dataField: "VEN_CD", caption: this.$t("ven_cd"),  allowEditing: false, }, 
				{ dataField: "CTR_ARR_DY", caption: this.$t("ctr_arr_dy"),  allowEditing: false, }, 
				{ dataField: "ROUTE_FG", caption: this.$t("route_fg"),  allowEditing: false, }, 
				{ dataField: "ORD_FG", caption: this.$t("ord_fg"),  allowEditing: false, }, 

				{ dataField: "ORD_SLIP_NO_WITH_REG_SEQ", caption: this.$t("ord_slip_no_with_reg_seq"),  allowEditing: false, }, 
				{ dataField: "ORD_SLIP_NO", caption: this.$t("ord_slip_no"),  allowEditing: false, }, 
				{ dataField: "REG_VSEQ", caption: this.$t("reg_vseq"),  allowEditing: false, }, 
				{ dataField: "CORP_WITH_PROD_CD", caption: this.$t("corp_with_prod_cd"),  allowEditing: false, }, 
				{ dataField: "ORD_QTY", caption: this.$t("ord_qty"),  allowEditing: false, dataType: "number", formatFloat: 2, summaryType: 'sum',}, 
				{ dataField: "ASN_QTY", caption: this.$t("asn_qty"),  allowEditing: false, dataType: "number", formatFloat: 2, summaryType: 'sum',}, 
				{ dataField: "CENTER_CODE", caption: this.$t("center_code"),  allowEditing: false, }, 
				{ dataField: "ORD_IPSU", caption: this.$t("ord_ipsu"),  allowEditing: false, }, 
				{ dataField: "ORD_UNIT_NM", caption: this.$t("ord_unit_nm"),  allowEditing: false, }, 
				{ dataField: "DEFAULT_NULL1", caption: this.$t("default_null1"),  allowEditing: false, }, 
				{ dataField: "DEFAULT_NULL2", caption: this.$t("default_null2"),  allowEditing: false, }, 
				{ dataField: "DEFAULT_NULL3", caption: this.$t("default_null3"),  allowEditing: false, }, 
				{ dataField: "BUY_PRC", caption: this.$t("buy_prc"),  allowEditing: false, }, 
				{ dataField: "FLD_SP", caption: this.$t("field seperator"),  allowEditing: false, }, 
				{ dataField: "CRT_DT", caption: this.$t("crt_dt"),  allowEditing: false, }, 
				{ dataField: "FILE_NAME_", caption: this.$t("file_name_"),  allowEditing: false,}, 
				{ dataField: "EXEC_KEY", caption: this.$t("exec_key"),  allowEditing: false,hidden: true, }, 
				{ dataField: "PROCESS_YN", caption: this.$t("process_yn"),  allowEditing: false,hidden: false, dataType: "checkbox", }, 
				{ dataField: "PROCESS_DATE", caption: this.$t("process_date"),  allowEditing: false,hidden: false, dataType: "date", }, 
				{ dataField: "PROCESS_STATUS", caption: this.$t("process_status"),  allowEditing: false, }, 
				{ dataField: "PROCESS_NOTE", caption: this.$t("process_note"),  allowEditing: false, }, 
				{ dataField: "RO_REQ_NO", caption: this.$t("ro_req_no"),  allowEditing: false, }, 
				{ dataField: "RO_NO", caption: this.$t("ro_no"),  allowEditing: false, },
			]
			// TITLE, ORD_SLIP_NO_WITH_REG_SEQ, ORD_SLIP_NO, REG_VSEQ, CORP_WITH_PROD_CD, ORD_QTY, CENTER_CODE, ORD_IPSU, ORD_UNIT_NM, DEFAULT_NULL1, DEFAULT_NULL2, DEFAULT_NULL3, BUY_PRC, 
			this.headerGridDetail = [
				{ dataField: "TITLE", caption: this.$t("data_map_name"),  allowEditing: false, }, 
				{ dataField: "ORD_SLIP_NO_WITH_REG_SEQ", caption: this.$t("ord_slip_no_with_reg_seq"),  allowEditing: false, }, 
				{ dataField: "ORD_SLIP_NO", caption: this.$t("ord_slip_no"),  allowEditing: false, }, 
				{ dataField: "REG_VSEQ", caption: this.$t("reg_vseq"),  allowEditing: false, }, 
				{ dataField: "ORD_SLIP_NO1", caption: this.$t("ord_slip_no"),  allowEditing: false, }, 
				{ dataField: "CORP_WITH_PROD_CD", caption: this.$t("corp_with_prod_cd"),  allowEditing: false, }, 
				{ dataField: "ITEM_NAME", caption: this.$t("prod_name"),  allowEditing: false, }, 
				{ dataField: "ORD_QTY", caption: this.$t("ord_qty"),  allowEditing: false, dataType: "number", formatFloat: 2, summaryType: 'sum',}, 
				{ dataField: "ASN_QTY", caption: this.$t("asn_qty"),  allowEditing: false, dataType: "number", formatFloat: 2, summaryType: 'sum',}, 
				{ dataField: "CENTER_CODE", caption: this.$t("center_code"),  allowEditing: false, }, 
				{ dataField: "ORD_IPSU", caption: this.$t("ord_ipsu"),  allowEditing: false, dataType: "number", formatFloat: 0, }, 
				{ dataField: "ORD_UNIT_NM", caption: this.$t("ord_unit_nm"),  allowEditing: false, }, 
				{ dataField: "DEFAULT_NULL1", caption: this.$t("default_null1"),  allowEditing: false, }, 
				{ dataField: "DEFAULT_NULL2", caption: this.$t("default_null2"),  allowEditing: false, }, 
				{ dataField: "DEFAULT_NULL3", caption: this.$t("default_null3"),  allowEditing: false, }, 
				{ dataField: "BUY_PRC", caption: this.$t("buy_prc"),  allowEditing: false, dataType: "number", formatFloat: 2,}, 
				{ dataField: "FLD_SP", caption: this.$t("field seperator"),  allowEditing: false, }, 
				{ dataField: "CRT_DT", caption: this.$t("crt_dt"),  allowEditing: false,hidden: true, }, 
				{ dataField: "FILE_NAME_", caption: this.$t("file_name_"),  allowEditing: false,hidden: true, }, 
				{ dataField: "EXEC_KEY", caption: this.$t("exec_key"),  allowEditing: false,hidden: true, }, 
				{ dataField: "PROCESS_YN", caption: this.$t("process_yn"),  allowEditing: false,hidden: false, dataType: "checkbox", }, 
				{ dataField: "PROCESS_DATE", caption: this.$t("process_date"),  allowEditing: false,hidden: false, dataType: "date", }, 
				{ dataField: "PROCESS_STATUS", caption: this.$t("process_status"),  allowEditing: false,hidden: false, }, 
				{ dataField: "PROCESS_NOTE", caption: this.$t("process_note"),  allowEditing: false,hidden: false, }, 
			]
			// ORD_SLIP_NO, DEFAULT_3, CTR_CD, VEN_CD, CTR_ARR_DY, ROUTE_FG, ORD_FG
			this.headerGridSearch = [ 
				{ dataField: "TITLE", caption: this.$t("data_map_name"),  allowEditing: false, }, 
				{ dataField: "ORD_SLIP_NO", caption: this.$t("ord_slip_no"),  allowEditing: false, }, 
				{ dataField: "ORD_SLIP_NO1", caption: this.$t("ord_slip_no"),  allowEditing: false, }, 
				{ dataField: "DEFAULT_3", caption: this.$t("default_3"),  allowEditing: false, }, 
				{ dataField: "CTR_CD", caption: this.$t("ctr_cd"),  allowEditing: false, }, 
				{ dataField: "SUM_ORD_QTY", caption: this.$t("sum_ord_qty"),  allowEditing: false, dataType: "number", formatFloat: 2,}, 
				{ dataField: "VEN_CD", caption: this.$t("ven_cd"),  allowEditing: false, }, 
				{ dataField: "CTR_ARR_DY", caption: this.$t("ctr_arr_dy"),  allowEditing: false, }, 
				{ dataField: "ROUTE_FG", caption: this.$t("route_fg"),  allowEditing: false, }, 
				{ dataField: "ROUTE_FG2", caption: this.$t("route_fg"),  allowEditing: false, }, 
				{ dataField: "ORD_FG", caption: this.$t("ord_fg"),  allowEditing: false, }, 
				{ dataField: "FLD_SP", caption: this.$t("field seperator"),  allowEditing: false, }, 				
				{ dataField: "EXEC_KEY", caption: this.$t("exec_key"),  allowEditing: false,hidden: true, }, 
				{ dataField: "PROCESS_YN", caption: this.$t("process_yn"),  allowEditing: false,hidden: false, dataType: "checkbox", }, 
				{ dataField: "PROCESS_DATE", caption: this.$t("process_date"),  allowEditing: false,hidden: false, dataType: "date", }, 
				{ dataField: "PROCESS_STATUS", caption: this.$t("process_status"),  allowEditing: false,hidden: false, }, 
				{ dataField: "PROCESS_NOTE", caption: this.$t("process_note"),  allowEditing: false,hidden: false, }, 
				{ dataField: "RO_REQ_NO", caption: this.$t("ro_req_no"),  allowEditing: false, }, 
				{ dataField: "RO_NO", caption: this.$t("ro_no"),  allowEditing: false, },
				{ dataField: "CRT_DT", caption: this.$t("crt_dt"),  allowEditing: false, }, 
				{ dataField: "FILE_NAME_", caption: this.$t("file_name_"),  allowEditing: false, }, 
			]
		},
		async onProcessData(){
			const dso1 = { type: 'process', updpro: 'LGL_GMD_INF_FORM', para: ['RECV'], }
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