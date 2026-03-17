<template>
<v-dialog id="bank-dialog" max-width="800" v-model="dialogIsShow" transition="dialog-top-transition" persistent>
  <v-card>
    <v-card-title class="headline primary-gradient white--text py-2">
      <span>{{ $t("popup_emp_name") }}</span>
      <v-spacer></v-spacer>
      <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
    </v-card-title>
    <v-container fluid class="pa-2" v-resize="onResize">
      <v-row dense>
        <v-col offset-md="7" md="5">
					<div class="d-flex justify-end">
						<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search')" />
						<BaseButton icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onClick01('add')" />
						<BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick01('delete')" />
						<BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onClick01('undelete')" />
						<BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick01('save')" />
					</div>
				</v-col>
      </v-row>
      <v-row dense>
        <BaseGridView column-resizing-mode="widget" ref="grdDetail" :height="heightGrdTab1" :header="headerGrdTab1" sel_procedure="LG_SEL_4075010_2" :filter_paras="[objSend.WORK_DT,objSend.WORK_SHIFT,objSend.LINE_PK,objSend.WP_PK,objSend.ITEM_PK]" upd_procedure="LG_UPD_4075010_2" :update_paras="['PK','PROD_DATE','WORK_SHIFT','TLG_PB_LINE_PK','TLG_PB_WORK_PROCESS_PK','TLG_IT_ITEM_PK','SEQ','CHARGER_PK','EMP_ID','FULL_NAME','DESCRIPTION',]" selectionmode="multiplerows" :autocheckbox='false' @cellDblClick="onDblClickCell" />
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
				this.onProcess01()
			}
    },
  },
	created() {
		this.initHeader();
	},
  methods: {
		async onProcess01(){
			const dso1 = { type: "process", updpro: "LG_PRO_4075010_2", para: [this.objSend.WORK_DT,this.objSend.WORK_SHIFT,this.objSend.LINE_PK,this.objSend.WP_PK,this.objSend.ITEM_PK,] }
			const result1 = await this._dsoCall(dso1, "process", false)
			if(result1){
				setTimeout(() => {
					this.$refs.grdDetail.loadData()
				}, 1000);
			}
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
			if (objData) {
				let seq01 = this.$refs.grdDetail.getDataSource().length
				objData.forEach(item => {
					let insertRow = {};
					insertRow.PK = null;
					insertRow.PROD_DATE = this.objSend.WORK_DT;
					insertRow.WORK_SHIFT = this.objSend.WORK_SHIFT;
					insertRow.TLG_PB_LINE_PK = this.objSend.LINE_PK;
					insertRow.TLG_PB_WORK_PROCESS_PK = this.objSend.WP_PK;
					insertRow.TLG_IT_ITEM_PK = this.objSend.ITEM_PK;
					insertRow.SEQ = seq01+1;
					insertRow.CHARGER_PK = item.PK;
					insertRow.EMP_ID = item.EMP_ID;
					insertRow.FULL_NAME = item.FULL_NAME;
					insertRow.DESCRIPTION = "";
					insertRow._rowstatus = "i";
					this.$refs.grdDetail.addRow(insertRow);
					seq01++
				});
			}
		},  
		onDblClickCell(){
			// let data = this.$refs.grdDetail.getSelectedRows()
			// if(data){
			// 	if(data.length>0){
			// 		this.$emit("callBackData",data[0])
			// 		this.dialogIsShow = false
			// 		this.$refs.grdDetail.Clear()
			// 	}
			// }
		},

    initHeader() {
      this.headerGrdTab1 = [
        { dataField: "PK", caption: this.$t("pk"), width: 120, allowEditing: false, hidden: true,}, 
        { dataField: "PROD_DATE", caption: this.$t("prod_date"), width: 120, allowEditing: false, dataType: "date"}, 
        { dataField: "WORK_SHIFT", caption: this.$t("work_shift"), width: 120, allowEditing: false, hidden: true,}, 
        { dataField: "TLG_PB_LINE_PK", caption: this.$t("tlg_pb_line_pk"), width: 120, allowEditing: false,hidden: true, }, 
        { dataField: "TLG_PB_WORK_PROCESS_PK", caption: this.$t("tlg_pb_work_process_pk"), width: 120, allowEditing: false, hidden: true,}, 
        { dataField: "TLG_IT_ITEM_PK", caption: this.$t("tlg_it_item_pk"), width: 120, allowEditing: false, dataType: "date",hidden: true,}, 
        { dataField: "SEQ", caption: this.$t("seq"), width: 120, allowEditing: true,}, 
        { dataField: "CHARGER_PK", caption: this.$t("charger_pk"), width: 120, allowEditing: false,hidden: true,}, 
        { dataField: "EMP_ID", caption: this.$t("emp_id"), width: 120, allowEditing: false,}, 
        { dataField: "FULL_NAME", caption: this.$t("full_name"), width: 120, allowEditing: false,}, 
        { dataField: "DESCRIPTION", caption: this.$t("description"), width: 120, allowEditing: true,}, 
      ]
    },
  },

}
</script>

<style>

</style>
