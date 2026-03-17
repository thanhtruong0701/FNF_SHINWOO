<template>
<v-dialog id="bank-dialog" max-width="800" v-model="dialogIsShow" transition="dialog-top-transition" persistent>
  <v-card>
    <v-card-title class="headline primary-gradient white--text py-2">
      <span>{{ $t("popup_get_mold") }}</span>
      <v-spacer></v-spacer>
      <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
    </v-card-title>
    <v-container fluid class="pa-2" v-resize="onResize">
      <v-row dense>
				<v-col md="3">
					<BaseSelect item-value="PK" item-text="TEXT" :label="$t('mold_grp')" :lstData="lstMoldGrp" v-model="itemMoldGrp" :text_all="$t('all')" disableSearch />
				</v-col>
				<v-col md="3">
					<BaseInput :label="$t('item_mold')" v-model="txtItemMold" @keyPressEnter="onClick01('search')" />
				</v-col>
        <v-col offset-md="1" md="5">
					<div class="d-flex justify-end">
						<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search')" />
						<BaseButton icon_type="select" :btn_text="$t('select')" :disabled="isProcessing" @onclick="onClick01('select')" />
						<BaseButton icon_type="unselect" :btn_text="$t('unselect')" :disabled="isProcessing" @onclick="onClick01('unselect')" />
					</div>
				</v-col>
      </v-row>
      <v-row dense>
        <BaseGridView column-resizing-mode="widget" ref="grdDetail" :height="heightGrdTab1" :header="headerGrdTab1" sel_procedure="LG_SEL_4075010_4" :filter_paras="[itemMoldGrp, txtItemMold, objSend.ITEM_PK]" upd_procedure="LG_UPD_4075010_4" :update_paras="['PK']" selectionmode="singlerow" :autocheckbox='false' @cellDblClick="onDblClickCell" />
      </v-row>
    </v-container>
  </v-card>
</v-dialog>
</template>

<script>
export default {
	layout: "default",
	middleware: "user",
	props: {
		objSend: {
			type: Object,
			default: () => {
				return {}
			},
		},
	},
	
	components: {},
	
  data: () => ({
		lstMoldGrp: [],
		itemMoldGrp: "",
		txtItemMold: "",
		lstNoneType:[],
		headerGrdTab1:[],
    dialogIsShow: false,
  }),
	computed: {
		user() {
			return this.$store.getters["auth/user"];
		},
		heightGrdTab1() {
			if (this.windowHeight <= 768) {
				return this.windowHeight * 0.38;
			} else {
				return this.windowHeight * 0.4;
			}
		},
	},
  watch: {
    dialogIsShow(val) {
      if (!val) {
				this.$refs.grdDetail.Clear()
      }else{
				setTimeout(() => {
					this.$refs.grdDetail.loadData()
				}, 1000);
			}
    },
  },
	created() {
		this.getDataList()
	},
  methods: {
		async getDataList() {
			this.lstNoneType = await this.onGetCommonCode('LGPC0301')
			const dso = { type: "list", selpro: "LG_PRO_4075010_4", para: [this.objSend.ITEM_PK] };
			const result = await this._dsoCall(dso, "select", false);
			this.lstMoldGrp = result
			this.initHeader();
		},
		async onGetCommonCode(code) {
			const dso = { type: "list", selpro: "LG_GET_COMMONCODE", para: [code] };
			const result = await this._dsoCall(dso, "select", false);
			return result
		},
		onClick01(action){
			switch (action) {
				case "search":
					this.$refs.grdDetail.loadData()
					break;
				case "select":
					this.onSelectMold()
					break;
				case "unselect":
					this.onUnSelMold()
					break;
				default:
					break;
			}
		},
		onUnSelMold(){
			this.$emit("callBackData",{ MOLD_CODE: null, PK: null, })
			this.dialogIsShow = false
			this.$refs.grdDetail.Clear()
		},
		onSelectMold(){
			let obj = this.$refs.grdDetail.getSelectedRows()
			if(obj.length>0){
				this.$emit("callBackData",obj[0])
				this.dialogIsShow = false
				this.$refs.grdDetail.Clear()
			}else{
				this.showNotification("warning", this.$t("no_row_selected"), '');
			}
		},
		onDblClickCell(){
			let obj = this.$refs.grdDetail.getSelectedRows()
			if(obj.length>0){
				this.$emit("callBackData",obj[0])
				this.dialogIsShow = false
				this.$refs.grdDetail.Clear()
			}else{
				this.showNotification("warning", this.$t("no_row_selected"), '');
			}
		},

    initHeader() {
      this.headerGrdTab1 = [
        { dataField: "PK", caption: this.$t("pk"), width: 120, allowEditing: false, hidden: true,}, 
        { dataField: "MOLD_CODE", caption: this.$t("item_code"), width: 120, allowEditing: false, }, 
        { dataField: "MOLD_NAME", caption: this.$t("item_name"), width: 120, allowEditing: false,}, 
        { dataField: "TLG_IT_ITEMGRP_PK", caption: this.$t("seq"), width: 120, allowEditing: true,hidden: true,}, 
        { dataField: "IT_GRP", caption: this.$t("item_group"), width: 120, allowEditing: false,}, 
        { dataField: "UOM", caption: this.$t("uom"), width: 120, allowEditing: true,}, 
        { dataField: "NULL", caption: this.$t("qty"), width: 120, allowEditing: true,hidden: true,}, 
        { dataField: "UNIT_PRICE", caption: this.$t("description"), width: 120, allowEditing: true,hidden: true,}, 
        { dataField: "DESCRIPTION", caption: this.$t("remark"), width: 120, allowEditing: true,}, 
      ]
    },
  },

}
</script>

<style>

</style>
