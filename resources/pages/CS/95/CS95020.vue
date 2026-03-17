<template>
		<v-container fluid class="pa-2" v-resize="onResize">
			<v-row dense>
				<v-col md="2">
					<BaseInput :label="$t('store')" v-model="txtStore1" @keyPressEnter="onClick01('search1')" />
				</v-col>
				<v-col md="2">
					<BaseInput :label="$t('consignor_search')" v-model="txtConsignor1" @keyPressEnter="onClick01('search1')" />
				</v-col>
				<v-col md="2">
					<BaseSelect :label="$t('biz_center_search')" v-model="txtBusplace1" :lstData="cbo_Biz" item-text="TEXT" item-value="PK" disableSearch />
				</v-col>
				<v-col md="1">
					<BaseCheckbox :label="$t('use_yn')" true-value="Y" false-value="N" v-model="chkUseYN" />
				</v-col>
				<v-col md="3">
					<div class="d-flex justify-end">
						<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search1')" />
						<BaseButton icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onClick01('add1')" />
						<BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick01('save1')" />
						<BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick01('del1')" />
					</div>
				</v-col>
			</v-row>
			<v-row dense>
				<v-col md="2">
					<BaseInput v-model="txtSetConsignorName" :label="$t('consignor_set')" @dblClick="onClick01('consignor')" readonly>
						<template v-slot:append>
							<BaseButton icon_type="popup" onlyIcon :disabled="false" @onclick="onClick01('consignor')" />
							<BaseButton icon_type="set" onlyIcon :disabled="false" @onclick="onClick01('set2')" />
						</template>
					</BaseInput>
				</v-col>
				<v-col md="2">
						<BaseSelect :label="$t('biz_center_set')" v-model="txtBusplace2PK" :lstData="cbo_Biz" item-text="TEXT" item-value="PK" disableSearch />
				</v-col>
				<v-col md="1">
						<BaseButton icon_type="set" onlyIcon :disabled="false" @onclick="onClick01('set1')" />
				</v-col>
			</v-row>
			<v-row dense>
				<DataGridView column-resizing-mode="widget" ref="grdSearch1" :header="headerGrdSearch1" select_mode="Multiple" :auto_load="false" :max_height="heightGrdSearch1" sel_procedure="LG_SEL_CS95020_NOCACHE" upd_procedure="LG_UPD_CS95020" @cellClick="onCellClick1" :filter_paras="filterPara1" :update_paras="['PK','STORE_ID','STORE_NAME','STORE_LNAME','STORE_FNAME','ADDRESS','CONTACT_INFO','STORE_TYPE','APPLY_FR_DT','APPLY_TO_DT','DESCRIPTION','TCO_BUSPARTNER_PK','USE_YN','TCO_BUSPLACE_PK']" />
			</v-row>
    <partner-dialog ref="partnerDialog" @callBackData="onReceiveData2"></partner-dialog>
		</v-container>
</template>

<script>
import PartnerDialog from '@/components/dialog/CWPartnerDialog';
export default {
	layout: "default",
  middleware: "user",
	components: {
    'partner-dialog': PartnerDialog,
	},
	data: () => ({
		sel_Biz: "",
		cbo_Biz: [],
		chkUseYN:"Y",
		txtConsignor1:"",
		txtBusplace1:"",
		txtBusplace2PK:"",
		txtBusplace3Name:"",
		txtSetConsignorName :"",
		txtSetConsignorPK :null,
		txtSetItemGroup :"",
		txtStore1:"",
		headerGrdSearch1:[],
  }),
	async created() {
		this.getBizCenter()
    this.initHeader();
  },
	computed: {
		filterPara1(){
			return [ this.txtStore1, this.txtConsignor1 , this.chkUseYN, this.txtBusplace1 ]
		},
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdSearch1() {
			if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.80;
      }
    },
  },
	methods: {
		async getBizCenter() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: [22134],
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.cbo_Biz = result;
      }
    },
		onReceiveData2(obj){
			this.txtSetConsignorName = `${obj.PARTNER_ID} - ${obj.PARTNER_NAME}`
			this.txtSetConsignorPK = obj.PK
		},
		onSet1(){
			let idx1 = this.cbo_Biz.findIndex(item => item.PK == this.txtBusplace2PK)
			let name1 = null
			if(idx1 >=0) name1 = this.cbo_Biz[idx1].TEXT
			let arr1 = this.$refs.grdSearch1.getSelectRowsData()
			if(arr1.length>0){
				arr1.forEach(ee1 => {
					this.$refs.grdSearch1.setCellValue("TCO_BUSPLACE_NM",name1,ee1.UNIQUEID,"UNIQUEID")
					this.$refs.grdSearch1.setCellValue("TCO_BUSPLACE_PK",this.txtBusplace2PK,ee1.UNIQUEID,"UNIQUEID")
				});
			}
		},
		onSet2(){
			let arr1 = this.$refs.grdSearch1.getSelectRowsData()
			if(arr1.length>0){
				arr1.forEach(ee1 => {
					this.$refs.grdSearch1.setCellValue("CONSIGNOR",this.txtSetConsignorName,ee1.UNIQUEID,"UNIQUEID")
					this.$refs.grdSearch1.setCellValue("TCO_BUSPARTNER_PK",this.txtSetConsignorPK,ee1.UNIQUEID,"UNIQUEID")
				});
			}
		},
		onClick01(obj){
			switch (obj) {
				case 'del1':
					this.$refs.grdSearch1.deleteRows()
					break;
				case 'save1':
					this.$refs.grdSearch1.saveData()
					break;
				case 'add1':
					if(!this.txtSetConsignorPK) {
						this.showNotification("warning", this.$t("please_choose_consignor"), '');
						break;
					}
					let obj = {
						SEQ:null,
						STORE_ID:null,
						STORE_NAME:null,
						STORE_LNAME:null,
						STORE_FNAME:null,
						ADDRESS:null,
						CONTACT_INFO:null,
						STORE_TYPE:null,
						USE_YN:null,
						APPLY_FR_DT:null,
						APPLY_TO_DT:null,
						UPDATE_BY:null,
						DESCRIPTION:null,
						CONSIGNOR:this.txtSetConsignorName,
						TCO_BUSPARTNER_PK:this.txtSetConsignorPK,
						PK:null,
					}
					this.$refs.grdSearch1.addRowStruct(obj)
					break;
				case 'set1':
					this.onSet1()
					break;
				case 'set2':
					this.onSet2()
					break;
				case 'search1':
					this.$refs.grdSearch1.loadData()
					break;
				case 'consignor':
          this.$refs.partnerDialog.dialogIsShow = true;
					break;
			
				default:
					break;
			}
		},
		initHeader(){
			this.headerGrdSearch1 = [
				{ dataField: "SEQ", caption: this.$t("no"), width: 40, allowEditing: false, },
				{ dataField: "CONSIGNOR", caption: this.$t("consignor"), width: 120, allowEditing: false, },
				{ dataField: "TCO_BUSPLACE_NM", caption: this.$t("biz_center_name"), width: 120, allowEditing: false,},
				{ dataField: "STORE_ID", caption: this.$t("store_code"), width: 80, allowEditing: true, },
				{ dataField: "STORE_NAME", caption: this.$t("store_name"), width: 180, allowEditing: true, },
				{ dataField: "STORE_LNAME", caption: this.$t("store_lname"), width: 180, allowEditing: true, },
				{ dataField: "STORE_FNAME", caption: this.$t("store_fname"), width: 180, allowEditing: true, },
				{ dataField: "ADDRESS", caption: this.$t("address"), width: 180, allowEditing: true, },
				{ dataField: "CONTACT_INFO", caption: this.$t("contact_info"), width: 120, allowEditing: true, },
				{ dataField: "STORE_TYPE", caption: this.$t("store_type"), width: 120, allowEditing: true, },
				{ dataField: "USE_YN", caption: this.$t("use_yn"), width: 120, allowEditing: true, dataType: "checkbox",},
				{ dataField: "AREA", caption: this.$t("area"), width: 120, allowEditing: true, },
				{ dataField: "PHONE", caption: this.$t("phone"), width: 120, allowEditing: true, },
				{ dataField: "BRAND", caption: this.$t("brand"), width: 120, allowEditing: true, },
				// { dataField: "APPLY_FR_DT", caption: this.$t("apply_fr_dt"), width: 120, allowEditing: true, dataType: "date",},
				// { dataField: "APPLY_TO_DT", caption: this.$t("apply_to_dt"), width: 120, allowEditing: true, dataType: "date",},
				{ dataField: "UPDATE_BY", caption: this.$t("update_by"), width: 120, allowEditing: false, },
				{ dataField: "DESCRIPTION", caption: this.$t("remark"), width: 120, allowEditing: true, },
				{ dataField: "TCO_BUSPLACE_PK", caption: this.$t("tco_busplace_pk"), width: 120, allowEditing: false,visible: false,},
				{ dataField: "TCO_BUSPARTNER_PK", caption: this.$t("tco_buspartner_pk"), width: 120, allowEditing: false, visible: false,},
				{ dataField: "PK", caption: this.$t("pk"), width: 120, allowEditing: false, visible: false,},
			]
		},
	},
}
</script>

<style>

</style>