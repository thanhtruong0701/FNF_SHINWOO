<template>
	<v-container fluid class="pa-2" v-resize="onResize">
		<v-row dense>
			<v-col md="2">
					<BaseSelect item-value="CODE" item-text="NAME" :label="$t('transaction_type')" :lstData="lstTransType" v-model="modelSearch.P_TRD_TYP_FG" disableSearch />
    	</v-col>
			<v-col md="2">
          <BaseInput :label="$t('ven_cd')" v-model="modelSearch.P_VEN_CD" @keyPressEnter="onClick01('search')" />
    	</v-col>
			<v-col md="2">
          <BaseInput :label="$t('ven_nm')" v-model="modelSearch.P_VEN_NM" @keyPressEnter="onClick01('search')" />
    	</v-col>
			<v-col md="2">
					<BaseSelect item-value="CODE" item-text="NAME" :label="$t('use_yn')" :lstData="lstUseYN" v-model="modelSearch.P_USE_YN" disableSearch :text_all="$t('all')"/>
    	</v-col>
			<v-col md="2">
				<BaseInput :label="$t('buspartner_name')" v-model="modelSearch.P_BUSPARTNER_NAME" @dblClick="onClick01('partner')" readonly>
					<template v-slot:append>
						<v-tooltip bottom>
							<template v-slot:activator="{ on }">
								<v-icon v-on="on" :color="currentTheme" @click="onClick01('partner')">mdi-window-restore</v-icon>
							</template>
						</v-tooltip>
						<v-tooltip bottom>
							<template v-slot:activator="{ on }">
								<v-icon v-on="on" :color="currentTheme" @click="onClick01('remove_partner')">mdi-eraser</v-icon>
							</template>
						</v-tooltip>
					</template>
				</BaseInput>
    	</v-col>
		</v-row>
		<v-row dense>
			<v-col offset-md="7" md="5">
				<div class="d-flex justify-center">
					<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search')" />
					<BaseButton icon_type="new" :btn_text="$t('new')" :disabled="isProcessing" @onclick="onClick01('new')" />
					<BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick01('save')" />
					<BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick01('delete')" />
					<BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onClick01('undelete')" />
				</div>
			</v-col>
		</v-row>
		<v-row dense>
			<BaseGridView column-resizing-mode="widget" ref="grdSearch" :setting="true" :height="heightGrdSearch" :header="headerGrdSearch" sel_procedure="LG_SEL_CS10150_1_NOCACHE" :filter_paras="filterPara1" :autocheckbox='false' upd_procedure="LG_UPD_CS10150_1" :update_paras="['PK', 'VEN_CD', 'VEN_NM', 'VEN_LNM', 'VEN_FNM', 'CORP_FG', 'ZIP', 'ADDR', 'FAX_NO', 'DUTY_INF', 'REP_TEL_NO', 'TRD_TYP_FG', 'FLD_SP', 'DESCRIPTION', 'TCO_BUSPARTNER_PK', 'USE_YN', 'SYNC_YN', 'SYNC_DATE', 'EXEC_KEY', 'SOURCE_FROM', 'INF_EXEC_KEY', 'GMD_INF_VENDOR_PK',]" />
		</v-row>
  <partner-dialog ref="delitoDialog" @callBackData="callBackData1" />
	</v-container>
</template>

<script>
import PartnerDialog from '@/components/dialog/CWPartnerDialog';
export default {

	data: () => ({
		txtBusPartnerName:"",
		lstTransType:[],
		itemTransType:"",
		lstUseYN:[
			{CODE: "Y", NAME: "Yes"},
			{CODE: "N", NAME: "No"},
		],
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
			P_TRD_TYP_FG:"",
			P_VEN_CD :"",
			P_VEN_NM :"",
			P_USE_YN :"",
			P_BUSPARTNER_PK :null,
			P_BUSPARTNER_NAME :""
		},
    headerGrdSearch: [],
  }),
	components:{
		PartnerDialog
	},
	computed: {
		filterPara1(){
			return [this.modelSearch.P_TRD_TYP_FG, this.modelSearch.P_VEN_CD,this.modelSearch.P_VEN_NM,this.modelSearch.P_USE_YN, this.modelSearch.P_BUSPARTNER_PK]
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
		this.getListCode()
	},
	methods: {
		async callBackData1(item){
			if (item) {
				this.modelSearch.P_BUSPARTNER_PK = item.PK;
				this.modelSearch.P_BUSPARTNER_NAME = item.PARTNER_ID + " - " + item.PARTNER_NAME;
      }
		},
		async getListCode(){
			let lstCommoncode = await this._getCommonCode2(['CS96002'], this.user.TCO_COMPANY_PK);
      this.lstTransType = lstCommoncode[0];
			this.initHeader()
		},
		initHeader(){
			// PK, DEL_IF, CRT_BY, CRT_DT, MOD_BY, MOD_DT, VEN_CD, VEN_NM, VEN_LNM, VEN_FNM, CORP_FG, ZIP, ADDR, FAX_NO, DUTY_INF, REP_TEL_NO, TRD_TYP_FG, FLD_SP, DESCRIPTION, TCO_BUSPARTNER_PK, USE_YN, SYNC_YN, SYNC_DATE, EXEC_KEY, SOURCE_FROM, INF_EXEC_KEY, GMD_INF_VENDOR_PK
			this.headerGrdSearch = [ 
				{ dataField: "PK", caption: this.$t("pk"),  allowEditing: false, visible:false}, 
				{ dataField: "CRT_BY", caption: this.$t("crt_by"),  allowEditing: false, visible:false}, 
				{ dataField: "CRT_DT", caption: this.$t("crt_dt"),  allowEditing: false, visible:false}, 
				{ dataField: "MOD_BY", caption: this.$t("mod_by"),  allowEditing: false, visible:false}, 
				{ dataField: "MOD_DT", caption: this.$t("mod_dt"),  allowEditing: false, visible:false}, 
				{ dataField: "BUSPARTNER_NAME", caption: this.$t("buspartner_name"),  allowEditing: false, }, 
				{ dataField: "VEN_CD", caption: this.$t("ven_cd"),  allowEditing: true, }, 
				{ dataField: "VEN_NM", caption: this.$t("ven_nm"),  allowEditing: true, }, 
				{ dataField: "VEN_LNM", caption: this.$t("ven_lnm"),  allowEditing: true, }, 
				{ dataField: "VEN_FNM", caption: this.$t("ven_fnm"),  allowEditing: true, }, 
				{ dataField: "CORP_FG", caption: this.$t("corp_fg"),  allowEditing: true, }, 
				{ dataField: "ZIP", caption: this.$t("zip"),  allowEditing: true, }, 
				{ dataField: "ADDR", caption: this.$t("addr"),  allowEditing: true, }, 
				{ dataField: "FAX_NO", caption: this.$t("fax_no"),  allowEditing: true, }, 
				{ dataField: "DUTY_INF", caption: this.$t("duty_inf"),  allowEditing: true, }, 
				{ dataField: "REP_TEL_NO", caption: this.$t("rep_tel_no"),  allowEditing: true, }, 
				{ dataField: "TRD_TYP_FG", caption: this.$t("transaction_type"),  allowEditing: true, lookup: { dataSource: this.lstTransType, displayExpr: "NAME", valueExpr: "CODE", },}, 
				{ dataField: "DESCRIPTION", caption: this.$t("description"),  allowEditing: true, }, 
				{ dataField: "USE_YN", caption: this.$t("use_yn"),  allowEditing: true, dataType: "checkbox", }, 
				{ dataField: "SYNC_YN", caption: this.$t("sync_yn"),  allowEditing: false, visible:false}, 
				{ dataField: "SYNC_DATE", caption: this.$t("sync_date"),  allowEditing: false, visible:false}, 
				{ dataField: "FLD_SP", caption: this.$t("fld_sp"),  allowEditing: false, visible:false}, 
				{ dataField: "EXEC_KEY", caption: this.$t("exec_key"),  allowEditing: false, visible:false }, 
				{ dataField: "SOURCE_FROM", caption: this.$t("source_from"),  allowEditing: false, visible:false}, 
				{ dataField: "INF_EXEC_KEY", caption: this.$t("inf_exec_key"),  allowEditing: false, visible:false}, 
				{ dataField: "TCO_BUSPARTNER_PK", caption: this.$t("tco_buspartner_pk"),  allowEditing: false, visible:false}, 
				{ dataField: "GMD_INF_VENDOR_PK", caption: this.$t("gmd_inf_vendor_pk"),  allowEditing: false, visible:false}, 
			]
		},
		onClick01(val){
			switch (val) {
				case 'search':
					this.$refs.grdSearch.loadData()
					break;
				case 'new':
					if(this.modelSearch.P_BUSPARTNER_PK == null) {
						this.showNotification("warning", this.$t("please_choose_buspartner"), '') 
						return
					}
					let obj1 = {
						PK: null, 
						VEN_CD: null, 
						VEN_NM: null, 
						VEN_LNM: null, 
						VEN_FNM: null, 
						CORP_FG: null, 
						ZIP: null, 
						ADDR: null, 
						FAX_NO: null, 
						DUTY_INF: null, 
						REP_TEL_NO: null, 
						TRD_TYP_FG: null, 
						FLD_SP: null, 
						DESCRIPTION: null, 
						TCO_BUSPARTNER_PK: this.modelSearch.P_BUSPARTNER_PK, 
						BUSPARTNER_NAME: this.modelSearch.P_BUSPARTNER_NAME, 
						USE_YN: 'Y', 
						SYNC_YN: null, 
						SYNC_DATE: null, 
						EXEC_KEY: null, 
						SOURCE_FROM: null, 
						INF_EXEC_KEY: null, 
						GMD_INF_VENDOR_PK: null, 
					}
					this.$refs.grdSearch.addRowStruct(obj1)
					break;
				case 'save':
					this.$refs.grdSearch.saveData()
					break;
				case 'delete':
					this.$refs.grdSearch.deleteRows()
					break;
				case 'undelete':
					this.$refs.grdSearch.unDeleteRows()
					break;
				case 'partner':
					this.$refs.delitoDialog.dialogIsShow = true;
					break;
				case 'remove_partner':
					this.modelSearch.P_BUSPARTNER_PK=null
					this.modelSearch.P_BUSPARTNER_NAME=""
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