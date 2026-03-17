<template>
<v-dialog id="bank-dialog" max-width="800" v-model="dialogIsShow" transition="dialog-top-transition" persistent>
  <v-card>
    <v-card-title class="headline primary-gradient white--text py-2">
      <span>{{ $t("popup_none_time") }}</span>
      <v-spacer></v-spacer>
      <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
    </v-card-title>
    <v-container fluid class="pa-2" v-resize="onResize">
      <v-row dense>
        <v-col offset-md="7" md="5">
					<div class="d-flex justify-end">
						<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search')" />
						<BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick01('delete')" />
						<BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onClick01('undelete')" />
						<BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick01('save')" />
					</div>
				</v-col>
      </v-row>
      <v-row dense>
        <BaseGridView column-resizing-mode="widget" ref="grdDetail" :height="heightGrdTab1" :header="headerGrdTab1" sel_procedure="lg_sel_4075010_3" :filter_paras="[objSend.DETAIL_PK]" upd_procedure="lg_upd_4075010_3" :update_paras="['PK','FR_DT','WORK_SHIFT','TLG_PB_LINE_PK','TLG_PB_WORK_PROCESS_PK','TLG_IT_ITEM_PK','SEQ','NONE_WORK_TYPE','NONE_WORK_TIME','DESCRIPTION','TLG_PRO_DAILY_INPUT_PK']" selectionmode="singlecell" :autocheckbox='false' @cellDblClick="onDblClickCell" />
      </v-row>
    </v-container>
  </v-card>
	<employee-dialog ref="refEmployeeDialog" @callBackData="callBackMapEmp"></employee-dialog>
</v-dialog>
</template>

<script>
import EmployeeDialog from "@/components/dialog/EmployeeDialog";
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
	
	components: {EmployeeDialog},
	
  data: () => ({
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
				case "add":
					this.$refs.refEmployeeDialog.multiSelectMode = true
					this.$refs.refEmployeeDialog.dialogIsShow = true
					break;
				case "delete":
					this.$refs.grdDetail.deleteRows()
					break;
				case "undelete":
					this.$refs.grdDetail.unDeleteRows()
					break;
				case "save":
					this.$refs.grdDetail.saveData()
					break;
				default:
					break;
			}
		},
		callBackMapEmp(objData) {
		},  
		onDblClickCell(){
		},

    initHeader() {
      this.headerGrdTab1 = [
        { dataField: "PK", caption: this.$t("pk"), width: 120, allowEditing: false, hidden: true,}, 
        { dataField: "FR_DT", caption: this.$t("fr_dt"), width: 120, allowEditing: false, dataType: "date",hidden: true,}, 
        { dataField: "WORK_SHIFT", caption: this.$t("work_shift"), width: 120, allowEditing: false, hidden: true,}, 
        { dataField: "TLG_PB_LINE_PK", caption: this.$t("tlg_pb_line_pk"), width: 120, allowEditing: false,hidden: true, }, 
        { dataField: "TLG_PB_WORK_PROCESS_PK", caption: this.$t("tlg_pb_work_process_pk"), width: 120, allowEditing: false, hidden: true,}, 
        { dataField: "TLG_IT_ITEM_PK", caption: this.$t("tlg_it_item_pk"), width: 120, allowEditing: false, dataType: "date",hidden: true,}, 
        { dataField: "SEQ", caption: this.$t("seq"), width: 120, allowEditing: true,}, 
        { dataField: "NONE_WORK_TYPE", caption: this.$t("none_type"), width: 120, allowEditing: false,lookup: { dataSource: this.lstNoneType, displayExpr: "NAME", valueExpr: "CODE", },}, 
        { dataField: "NONE_WORK_TIME", caption: this.$t("none_time"), width: 120, allowEditing: true,formatFloat: 2, dataType: "number",}, 
        { dataField: "DESCRIPTION", caption: this.$t("remark"), width: 120, allowEditing: true,}, 
        { dataField: "TLG_PRO_DAILY_INPUT_PK", caption: this.$t("description"), width: 120, allowEditing: true,hidden: true,}, 
      ]
    },
  },

}
</script>

<style>

</style>
