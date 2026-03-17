<template>
			<v-container fluid class="pa-0" v-resize="onResize">
				<v-row dense>
					<v-col md="12">
					<BaseTabs @tabchanged="onChangeTab" ref="tabs">
						<BaseTab :name="$t('input_data')">
							<v-row dense>
								<v-col md="2">
									<BaseSelect item-value="PK" item-text="TEXT" :label="$t('factory')" :lstData="lstFactory1" v-model="itemFactory1" :text_all="$t('all')" disableSearch />
								</v-col>
								<v-col md="1">
									<BaseDatePicker :label="$t('date')" v-model="txtDate1" today />
								</v-col>
								<v-col md="1">
									<BaseSelect item-value="CODE" item-text="NAME" :label="$t('shift')" :lstData="lstShift1" v-model="itemShift1" :text_all="$t('all')" disableSearch />
								</v-col>
								<v-col md="1">
									<BaseSelect item-value="CODE" item-text="NAME" :label="$t('ord_type')" :lstData="lstOrdType1" v-model="itemOrdType1" :text_all="$t('all')" disableSearch />
								</v-col>
								<v-col offset-md="2" md="5">
									<div class="d-flex justify-end">
										<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search1')" />
										<BaseButton icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onClick01('add')" />
										<BaseButton icon_type="copy" :btn_text="$t('copy')" :disabled="isProcessing" @onclick="onClick01('copy')" />
										<BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick01('delete')" />
										<BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick01('save')" />
									</div>
								</v-col>
							</v-row>
							<v-row dense>
								<v-col md="2">
									<BaseSelect item-value="PK" item-text="TEXT" :label="$t('line')" :lstData="lstLine1" v-model="itemLine1" :text_all="$t('all')" />
								</v-col>
								<v-col md="2">
									<BaseSelect item-value="PK" item-text="TEXT" :label="$t('line')" :lstData="lstLine2" v-model="itemLine2" :text_all="$t('all')" />
								</v-col>
								<v-col md="2">
									<BaseSelect item-value="PK" item-text="TEXT" :label="$t('process')" :lstData="lstProcess1" v-model="itemProcess1" :text_all="$t('all')" disableSearch />
								</v-col>
								<v-col md="2">
									<BaseSelect item-value="PK" item-text="TEXT" :label="$t('process')" :lstData="lstProcess2" v-model="itemProcess2" :text_all="$t('all')" />
								</v-col>
								<v-col md="2">
									<BaseInput :label="$t('item_mold')" v-model="txtItemMold1" @keyPressEnter="onClick01('search1')" />
								</v-col>
							</v-row>
							<v-row dense>
								<v-col md="2" class="pt-2">
									Good : {{ this.txtGood1.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) }}
								</v-col>
								<v-col md="2" class="pt-2">
									NG Others : {{ this.txtNgOthers1.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) }}
								</v-col>
								<v-col md="2" class="pt-2">
									Plan Time : {{ Math.round(parseInt(this.txtPlanTime1),2) }}
								</v-col>
								<v-col md="2" class="pt-2">
									None Time : {{ Math.round(parseInt(this.txtNoneTime1),2) }}
								</v-col>
								<v-col md="2">
									<BaseSelect item-value="CODE" item-text="NAME" :label="$t('set_other_info')" :lstData="lstSetOtherInfo1" v-model="itemSetOtherInfo1" disableSearch />
								</v-col>
								<v-col md="1">
									<BaseInput :label="$t('value')" v-model="txtValOtherInfo1" @keyPressEnter="onClick01('set1')" number :precision="2"  />
								</v-col>
								<v-col md="1">
									<div class="d-flex justify-center">
										<BaseButton icon_type="set" :btn_text="$t('set')" :disabled="isProcessing" @onclick="onClick01('set1')" />
									</div>
								</v-col>
							</v-row>
							<v-row dense>
								<BaseGridView column-resizing-mode="widget" ref="grdDetail" :height="heightGrdTab1" :header="headerGrdTab1" sel_procedure="LG_SEL_4075010_1" :filter_paras="[itemLine1,itemLine2,itemProcess1,itemProcess2,txtDate1,itemShift1,txtItemMold1,itemOrdType1]" upd_procedure="LG_UPD_4075010_1" :update_paras="['PK','WORK_DT','WORK_SHIFT','WP_PK','LINE_PK','ITEM_PK','ITEM_CODE','ITEM_NAME','REVISION_NO','LOT_NO','WI_QTY','GOOD_QTY','NG_QTY','EMP_NM','MACHINE_CT','TOTAL_CT','MACHINE_STD_TIME','TOTAL_STD_TIME','WORK_TIME','NONE_WORK_TIME','TLG_MA_MOLD_PK','MOLD_CODE','ACT_CAVITY','ATT2','ATT3','ATT4','ATT5','OPERATING_RATE','PERFORMANCE_OEE','OK_QTY_RATE','ATT1','WI_NO','TLG_WI_PLAN_PK','REF_TABLE_NAME','REF_TABLE_PK','CHARGER']" selectionmode="multiplerows" :autocheckbox='false' @cellDblClick="onDblClickCell1" @cellClick="onClickCell1" @onAfterLoadData="onAfterLoadData1" />
							</v-row>
						</BaseTab>
						<BaseTab :name="$t('summary_data')">
							<v-row dense>
								<v-col md="2">
									<BaseSelect item-value="PK" item-text="TEXT" :label="$t('factory')" :lstData="lstFactory2" v-model="itemFactory2" :text_all="$t('all')" disableSearch />
								</v-col>
								<v-col md="1">
									<BaseDatePicker :label="$t('date')" v-model="txtDate2" today />
								</v-col>
								<v-col md="1">
									<BaseSelect item-value="CODE" item-text="NAME" :label="$t('shift')" :lstData="lstShift2" v-model="itemShift2" :text_all="$t('all')" disableSearch />
								</v-col>
								<v-col md="1">
									<BaseSelect item-value="CODE" item-text="NAME" :label="$t('ord_type')" :lstData="lstOrdType2" v-model="itemOrdType2" :text_all="$t('all')" disableSearch />
								</v-col>
								<v-col offset-md="5" md="2">
									<div class="d-flex justify-end">
										<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search2')" />
									</div>
								</v-col>
							</v-row>
							<v-row dense>
								<v-col md="2">
									<BaseSelect item-value="PK" item-text="TEXT" :label="$t('line')" :lstData="lstLine3" v-model="itemLine3" :text_all="$t('all')" />
								</v-col>
								<v-col md="2">
									<BaseSelect item-value="PK" item-text="TEXT" :label="$t('line')" :lstData="lstLine4" v-model="itemLine4" :text_all="$t('all')" />
								</v-col>
								<v-col md="2">
									<BaseSelect item-value="PK" item-text="TEXT" :label="$t('process')" :lstData="lstProcess3" v-model="itemProcess3" :text_all="$t('all')" disableSearch />
								</v-col>
								<v-col md="2">
									<BaseSelect item-value="PK" item-text="TEXT" :label="$t('process')" :lstData="lstProcess4" v-model="itemProcess4" :text_all="$t('all')" />
								</v-col>
								<v-col md="2">
									<BaseInput :label="$t('item_mold')" v-model="txtItemMold2" @keyPressEnter="onClick01('search2')" />
								</v-col>
							</v-row>
							<v-row dense>
								<v-col md="2" class="pt-2">
									Good : {{ this.txtGood2.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) }}
								</v-col>
								<v-col md="2" class="pt-2">
									NG Others : {{ this.txtNgOthers2.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) }}
								</v-col>
								<v-col md="2" class="pt-2">
									Plan Time : {{ parseFloat(this.txtPlanTime2).toFixed(2) }}
								</v-col>
								<v-col md="2" class="pt-2">
									None Time : {{ parseFloat(this.txtNoneTime2).toFixed(2) }}
								</v-col>
							</v-row>
							<v-row dense>
								<BaseGridView column-resizing-mode="widget" ref="grdSum1" :height="heightGrdSum1" :header="headerGrdSum1" sel_procedure="LG_SEL_4075010_TAB02" :filter_paras="[itemLine3,itemLine4,itemProcess3,itemProcess4,txtDate2,itemShift2,txtItemMold2,itemOrdType2]" upd_procedure="" :update_paras="['PK']" selectionmode="singlerow" :autocheckbox='false' @cellClick="onClickCell2" @onAfterLoadData="onAfterLoadData2" />
							</v-row>
							<v-row dense>
								<v-col md="2" class="pt-2">
									Good : {{ this.txtGood3.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) }}
								</v-col>
								<v-col md="2" class="pt-2">
									NG Others : {{ this.txtNgOthers3.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) }}
								</v-col>
								<v-col md="2" class="pt-2">
									Plan Time : {{ parseFloat(this.txtPlanTime3).toFixed(2) }}
								</v-col>
								<v-col md="2" class="pt-2">
									None Time : {{ parseFloat(this.txtNoneTime3).toFixed(2) }}
								</v-col>
								<v-col md="2">
									<BaseSelect item-value="CODE" item-text="NAME" :label="$t('set_other_info')" :lstData="lstSetOtherInfo2" v-model="itemSetOtherInfo2" disableSearch />
								</v-col>
								<v-col md="1">
									<BaseInput :label="$t('value')" v-model="txtValOtherInfo2" @keyPressEnter="onClick01('set2')" number :precision="2"  />
								</v-col>
								<v-col md="1">
									<div class="d-flex justify-center">
										<BaseButton icon_type="set" :btn_text="$t('set')" :disabled="isProcessing" @onclick="onClick01('set2')" />
										<BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick01('sav2')" />
									</div>
								</v-col>
							</v-row>
							<v-row dense>
								<BaseGridView column-resizing-mode="widget" ref="grdSum2" :height="heightGrdSum2" :header="headerGrdSum2" sel_procedure="LG_SEL_4075010_TAB02_02" :filter_paras="[txtItemPK,txtLinePK,txtWorkProcessPK,txtWorkDate,txtWorkShift,txtMoldPK,itemOrdType2]" upd_procedure="LG_UPD_4075010_1" :update_paras="['PK','WORK_DT','WORK_SHIFT','WP_PK','LINE_PK','ITEM_PK','ITEM_CODE','ITEM_NAME','REVISION_NO','LOT_NO','WI_QTY','GOOD_QTY','NG_QTY','EMP_NM','MACHINE_CT','TOTAL_CT','MACHINE_STD_TIME','TOTAL_STD_TIME','WORK_TIME','NONE_WORK_TIME','TLG_MA_MOLD_PK','MOLD_CODE','ACT_CAVITY','ATT2','ATT3','ATT4','ATT5','OPERATING_RATE','PERFORMANCE_OEE','OK_QTY_RATE','ATT1','WI_NO','TLG_WI_PLAN_PK','REF_TABLE_NAME','REF_TABLE_PK','CHARGER']" selectionmode="multiplerows" :autocheckbox='false' @onAfterLoadData="onAfterLoadData3" />
							</v-row>
						</BaseTab>
					</BaseTabs>
				</v-col>
				</v-row>
				<dialogConfirm ref="dialogConfirmCopy" @onConfirm="onClick01('agree_confirm_copy')"></dialogConfirm>
				<dialogConfirm ref="refConfirmSet01" @onConfirm="onClick01('agree_confirm_set01')"></dialogConfirm>
				<dialogConfirm ref="refConfirmSet02" @onConfirm="onClick01('agree_confirm_set02')"></dialogConfirm>
				<dialogAddNew ref="dialogAddNew" @callBackData="onReceive01"></dialogAddNew>
				<dialogGetItemFrWI ref="refGetItemFrWI" :txtWIPK="txtWIPK" @callBackData="onReceive02"></dialogGetItemFrWI>
				<dialogEmpName ref="refEmpName" :objSend="objSend1" ></dialogEmpName>
				<dialogNonTime ref="refNonTime" :objSend="objSend2" ></dialogNonTime>
				<dialogMoldCode ref="refMoldCode" :objSend="objSend1" @callBackData="onReceive03"></dialogMoldCode>
				<dialogGetWINo ref="refGetWINo" :objSend="objSend1" @callBackData="onReceive04"></dialogGetWINo>
			</v-container>
	</template>
	
	<script>
	import moment from "moment";
	import dialogConfirm from "@/components/dialog/ConfirmDialog";
	import dialogAddNew from "@/components/dialog/get-item-from-wi";
	import dialogGetItemFrWI from "@/pages/40/75/4075010_1";
	import dialogEmpName from "@/pages/40/75/4075010_2";
	import dialogNonTime from "@/pages/40/75/4075010_3";
	import dialogMoldCode from "@/pages/40/75/4075010_4";
	import dialogGetWINo from "@/pages/40/75/4075010_5";

	
	export default {
		layout: "default",
		middleware: "user",
	
		components: {dialogConfirm,dialogAddNew,dialogGetItemFrWI,dialogEmpName,dialogNonTime,dialogMoldCode,dialogGetWINo},
	
		data: () => ({
			txtWorkDate: "",
			txtWorkShift: "",
			txtItemPK: "",
			txtWorkProcessPK: "",
			txtLinePK: "",
			txtMoldPK: "",
			objSend2:{},
			objSend1:{},
			row01:{},
			txtWIPK:null,
			txtGood1:0,
			txtNgOthers1:0,
			txtPlanTime1:0,
			txtNoneTime1:0,
			txtGood2:0,
			txtNgOthers2:0,
			txtPlanTime2:0,
			txtNoneTime2:0,
			txtGood3:0,
			txtNgOthers3:0,
			txtPlanTime3:0,
			txtNoneTime3:0,
			lstFactory1             :[],
			itemFactory1            :"",
			lstFactory2             :[],
			itemFactory2            :"",
			txtDate1                :"",
			txtDate2                :"",
			lstShift1               :[],
			itemShift1              :"",
			lstShift2               :[],
			itemShift2              :"",
			lstOrdType1             :[],
			itemOrdType1            :"",
			lstOrdType2             :[],
			itemOrdType2            :"",
			lstLine1               :[],
			itemLine1              :"",
			lstLine2               :[],
			itemLine2              :"",
			lstLine3               :[],
			itemLine3              :"",
			lstLine4               :[],
			itemLine4              :"",
			lstProcess1            :[],
			itemProcess1           :"",
			lstProcess2            :[],
			itemProcess2           :"",
			lstProcess3            :[],
			itemProcess3           :"",
			lstProcess4            :[],
			itemProcess4           :"",
			txtItemMold1            :"",
			txtItemMold2            :"",
			lstSetOtherInfo1       :[],
			itemSetOtherInfo1      :"",
			txtValOtherInfo1       :"",
			lstSetOtherInfo2       :[],
			itemSetOtherInfo2      :"",
			txtValOtherInfo2       :"",
			headerGrdTab1          :[],
			headerGrdSum1          :[],
			headerGrdSum2          :[],
			currentDate: moment(new Date()).format("YYYYMMDD"),
			dialogIsShow: false,
			itemCell: {},
		}),
	
		async created() {
			await this.getDataList();
			this.initHeader();
			// this.txtMoney.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, })
			// this.showNotification("warning", this.$t("no_data_to_export"), '', 3000);
		},
	
		watch: {
			itemProcess1(val){
				this.onReloadProcess2(val)
			},
			itemLine1(val){
				this.onReloadLine2(val)
			},
		},
	
		mounted() {
		},
	
		computed: {
			user() {
				return this.$store.getters["auth/user"];
			},
			heightGrdTab1() {
				if (this.windowHeight <= 768) {
					return this.windowHeight * 0.38;
				} else {
					return this.windowHeight * 0.7;
				}
			},
			heightGrdSum1() {
				if (this.windowHeight <= 768) {
					return this.windowHeight * 0.38;
				} else {
					return this.windowHeight * 0.32;
				}
			},
			heightGrdSum2() {
				if (this.windowHeight <= 768) {
					return this.windowHeight * 0.38;
				} else {
					return this.windowHeight * 0.32;
				}
			},
		},
	
		methods: {
			async onReceive03(data){
				if(data){
					this.$refs.grdDetail.setCellValue("MOLD_CODE", data.MOLD_CODE, this.row01.PK, "PK")
					this.$refs.grdDetail.setCellValue("TLG_MA_MOLD_PK", data.PK, this.row01.PK, "PK")
				}
			},
			async onReceive04(data){
				if(data){
					this.$refs.grdDetail.setCellValue("WI_NO", data.WI_NO, this.row01.PK, "PK")
					this.$refs.grdDetail.setCellValue("TLG_WI_PLAN_PK", data.WI_PK, this.row01.PK, "PK")
					this.$refs.grdDetail.setCellValue("REF_TABLE_NAME", data.TABLE_NAME, this.row01.PK, "PK")
					this.$refs.grdDetail.setCellValue("REF_TABLE_PK", data.WI_PK, this.row01.PK, "PK")
				}
			},
			async onReceive02(data){
				if(data){
					this.$refs.grdDetail.setCellValue("REVISION_NO", data.REVISION_NO, this.row01.PK, "PK")
				}
			},
			async onReceive01(data){
				if(data){
					if(data.length>0){
						data.forEach(ee1 => {
							let obj = {
								WORK_DT: this.txtDate1,
								WORK_SHIFT: ee1.WORK_SHIFT,
								LINE_PK: ee1.TLG_PB_LINE_PK,
								WP_PK: ee1.TLG_PB_WORK_PROCESS_PK,
								WI_NO: ee1.WI_NO,
								TLG_WI_PLAN_PK: ee1.WI_PK,
								ITEM_CODE: ee1.ITEM_CODE,
								ITEM_NAME: ee1.ITEM_NAME,
								ITEM_PK: ee1.ITEM_PK,
								GOOD_QTY: ee1.WI_QTY,
								REF_TABLE_NAME: ee1.TABLE_NAME,
								REF_TABLE_PK: ee1.WI_PK,
								REVISION_NO: ee1.REVISION_NO,
								MACHINE_STD_TIME: ee1.ATT01,
								TOTAL_STD_TIME: ee1.ATT02,
								PK: null
							}
							this.$refs.grdDetail.addRowStruct(obj)
						});
					}
				}
			},
			async onAfterLoadData3(data){
				if(data){
					if(data.length>0){
						let sum1=0, sum2=0, sum3=0, sum4=0;
						data.forEach(ee1 => {
							sum1+=ee1.GOOD_QTY
							sum2+=ee1.NG_QTY
							sum3+=ee1.WORK_TIME
							sum4+=ee1.NONE_WORK_TIME
						});
						this.txtGood3 = sum1
						this.txtNgOthers3 = sum2
						this.txtPlanTime3 = sum3
						this.txtNoneTime3 = sum4
					}
				}
			},
			async onAfterLoadData2(data){
				if(data){
					if(data.length>0){
						let sum1=0, sum2=0, sum3=0, sum4=0;
						data.forEach(ee1 => {
							sum1+=ee1.GOOD_QTY
							sum2+=ee1.NG_QTY
							sum3+=ee1.WORK_TIME
							sum4+=ee1.NONE_WORK_TIME
						});
						this.txtGood2 = sum1
						this.txtNgOthers2 = sum2
						this.txtPlanTime2 = sum3
						this.txtNoneTime2 = sum4
					}
				}
			},
			async onAfterLoadData1(data){
				if(data){
					if(data.length>0){
						let sum1=0, sum2=0, sum3=0, sum4=0;
						data.forEach(ee1 => {
							sum1+=ee1.GOOD_QTY
							sum2+=ee1.NG_QTY
							sum3+=ee1.WORK_TIME
							sum4+=ee1.NONE_WORK_TIME
						});
						this.txtGood1 = sum1
						this.txtNgOthers1 = sum2
						this.txtPlanTime1 = sum3
						this.txtNoneTime1 = sum4
					}
				}
			},
			async onReloadProcess2(val){
				const dso1 = { type: "list", selpro: "LG_PRO_4075010_PROCESS", para: [val] };
				const result2 = await this._dsoCall(dso1, "select", false);
				if(result2){
					if(result2.length>0){
						this.lstProcess2 = result2	
					}
				}
			},
			async onReloadLine2(val){
				const dso1 = { type: "list", selpro: "LG_PRO_4075010_LINE", para: [val] };
				const result2 = await this._dsoCall(dso1, "select", false);
				if(result2){
					if(result2.length>0){
						this.lstLine2 = result2
					}
				}
			},
			onChangeTab(){

			},
			onClickCell2(cell) {
				let obj = cell.data 
				this.txtWorkDate = obj.WORK_DT.replaceAll("-","")
				this.txtWorkShift = obj.WORK_SHIFT
				this.txtItemPK = obj.ITEM_PK
				this.txtWorkProcessPK = obj.WP_PK
				this.txtLinePK = obj.LINE_PK
				this.txtMoldPK = obj.TLG_MA_MOLD_PK
				this.$refs.grdSum2.loadData()
			},
			onClickCell1(cell) {
			},
			onDblClickCell1(row) {
				let name_field = row.column.datafield
				this.row01 = row.data
				if(!this.row01.PK){
					this.showNotification("warning",this.$("please_save_first"),'',3000)
					return
				}
				switch (name_field) {
					case "REVISION_NO":
						this.txtWIPK = row.data.TLG_WI_PLAN_PK
						this.$refs.refGetItemFrWI.dialogIsShow = true
						break;
					case "EMP_NM":
						if (!this.row01.WORK_DT) {
							this.showNotification("warning", this.$t("please_select_production_date"), '', 3000)
							break
						}
						if (!this.row01.WORK_SHIFT) {
							this.showNotification("warning", this.$t("please_select_work_shift"), '', 3000)
							break
						}
						if (!this.row01.LINE_PK) {
							this.showNotification("warning", this.$t("please_select_production_line"), '', 3000)
							break
						}
						let str01 = this.row01.WORK_DT.replaceAll('-', '');
						this.objSend1 = {
							WORK_DT: str01,
							WORK_SHIFT: this.row01.WORK_SHIFT,
							LINE_PK: this.row01.LINE_PK,
							WP_PK: this.row01.WP_PK,
							ITEM_PK: this.row01.ITEM_PK,
						}
						this.$refs.refEmpName.dialogIsShow = true
						break;
					case "NONE_WORK_TIME":
						if(this.row01.PK){
							let str02 = this.row01.WORK_DT.replaceAll('-', '');
							this.objSend2 = {
								WORK_DT: str02,
								WORK_SHIFT: this.row01.WORK_SHIFT,
								LINE_PK: this.row01.LINE_PK,
								WP_PK: this.row01.WP_PK,
								ITEM_PK: this.row01.ITEM_PK,
								DETAIL_PK: this.row01.PK,
							}
							this.$refs.refNonTime.dialogIsShow = true
						}
						break;
					case "MOLD_CODE":
						if (!this.row01.ITEM_PK) {
							this.showNotification("warning", this.$t("please_select_production_item"), '', 3000)
							break
						}
						this.objSend1 = {
							ITEM_PK: this.row01.ITEM_PK,
						}
						this.$refs.refMoldCode.dialogIsShow = true
						break;
					case "WI_NO":
						this.objSend1 = {
							LINE_GRP_PK: this.itemLine1,
							WORK_PROCESS_PK: this.row01.WP_PK,
							LINE_PK: this.row01.LINE_PK,
							FACTORY_PK: this.itemFactory1,
						}
						this.$refs.refGetWINo.dialogIsShow = true
						break;
					default:
						break;
				}
			},
			async loadDataSearch(){
				const dso = { type: "list", selpro: "LG_SEL_EXPORT_INV_1", para: [this.modelSearch.TCO_COMPANY_PK ] };
				let result = await this._dsoCall(dso, "select", false);
				if(result.length>0){
					result.forEach(ee1 => {
						ee1.TR_AMOUNT = ee1.TR_AMOUNT == null ? "" : Math.round(ee1.TR_AMOUNT * 100000) / 100000
					});
					this.$refs.grdSeach.setDataSource(result)
				}
			},
			onCopyRow(action) {
				let obj01 = this.$refs.grdDetail.getSelectedRows()
				if(obj01){
					if(obj01.length>0){
						this.$refs.grdDetail.addRowStruct(obj01[0]);
					}else{
						this.showNotification("warning", this.$t("no_row_selected"), '',3000);
					}
				}else{
					this.showNotification("warning", this.$t("no_row_selected"), '',3000);
				}
			},
			onSetTime2() {
				if(this.txtValOtherInfo2=="") {
					this.showNotification("warning", this.$t("pls_input_time_to_set"), '', 3000);
					return
				}
				let selRows = this.$refs.grdSum2.getSelectedRows()
				if(selRows.length==0){
					this.showNotification("warning", this.$t("pls_select_rows_to_set"), '', 3000);
					return
				}
				if(selRows.length>0){
					this.$refs.refConfirmSet02.showConfirm(this.$t("do_you_want_to_set?"));
				}
			},
			onSetTime1() {
				if(this.txtValOtherInfo1=="") {
					this.showNotification("warning", this.$t("pls_input_time_to_set"), '', 3000);
					return
				}
				let selRows = this.$refs.grdDetail.getSelectedRows()
				if(selRows.length==0){
					this.showNotification("warning", this.$t("pls_select_rows_to_set"), '', 3000);
					return
				}
				if(selRows.length>0){
					this.$refs.refConfirmSet01.showConfirm(this.$t("do_you_want_to_set?"));
				}
			},
			onSet2() {
				let selRows = this.$refs.grdSum2.getSelectedRows()
				if(selRows.length>0){
					let totalQty = 0
					selRows.forEach(ee1 => {
						totalQty+= parseFloat(ee1.GOOD_QTY)
					});
					let colName = ""
					switch (this.itemSetOtherInfo2) {
						case "1":
							colName = "MACHINE_STD_TIME"
							break;
						case "2":
							colName = "TOTAL_STD_TIME"
							break;
						default:
							break;
					}
					let totalSetTime1 = parseFloat(this.txtValOtherInfo2)
					selRows.forEach((item,idx) => {
						let setTime1 = 0
							setTime1 = parseFloat(totalSetTime1*item.GOOD_QTY/totalQty).toFixed(2)
							this.$refs.grdSum2.setCellValue(colName, setTime1, item.PK, "PK")
					});
				}
			},
			onSet1() {
				let selRows = this.$refs.grdDetail.getSelectedRows()
				if(selRows.length>0){
					let totalQty = 0
					selRows.forEach(ee1 => {
						totalQty+= parseFloat(ee1.GOOD_QTY)
					});
					let colName = ""
					switch (this.itemSetOtherInfo1) {
						case "1":
							colName = "MACHINE_STD_TIME"
							break;
						case "2":
							colName = "TOTAL_STD_TIME"
							break;
						default:
							break;
					}
					let totalSetTime1 = parseFloat(this.txtValOtherInfo1)
					selRows.forEach((item,idx) => {
						let setTime1 = 0
							setTime1 = parseFloat(totalSetTime1*item.GOOD_QTY/totalQty).toFixed(2)
							this.$refs.grdDetail.setCellValue(colName, setTime1, item.PK, "PK")
					});
				}
			},
			onClick01(action) {
				switch (action) {
					case "set2":
						this.onSetTime2()
						break;
					case "set1":
						this.onSetTime1()
						break;
					case "add":
						this.$refs.dialogAddNew.dialogIsShow = true;
						break;
					case "sav2":
						this.$refs.grdSum2.saveData()
						break;
					case "save":
						this.$refs.grdDetail.saveData()
						break;
					case "delete":
						this.$refs.grdDetail.deleteRows()
						break;
					case "agree_confirm_set02":
						this.onSet2()
						break;
					case "agree_confirm_set01":
						this.onSet1()
						break;
					case "agree_confirm_copy":
						this.onCopyRow()
						break;
					case "copy":
						let obj01 = this.$refs.grdDetail.getSelectedRows()
						if(obj01){
							if(obj01.length>0){
								this.$refs.dialogConfirmCopy.showConfirm(this.$t("do_you_want_to_copy?"));
							}else{
								this.showNotification("warning", this.$t("no_row_selected"), '', 3000);
							}
						}else{
							this.showNotification("warning", this.$t("no_row_selected"), '', 3000);
						}
						break;
					case "search2":
						this.$refs.grdSum1.loadData();
						break;
					case "search1":
						this.$refs.grdDetail.loadData();
						break;
				}
			},
			async onGetProcess(code){
				const dso1 = { type: "list", selpro: "LG_GET_PROCESS", para: [code] };
				const result1 = await this._dsoCall(dso1, "select", false);
				return result1
			},
			async onGetLine(code){
				const dso1 = { type: "list", selpro: "LG_GET_LINE", para: [code] };
				const result1 = await this._dsoCall(dso1, "select", false);
				return result1
			},
			async onGetCommonCode(code){
				const dso = { type: "list", selpro: "LG_GET_COMMONCODE", para: [code] };
				const result = await this._dsoCall(dso, "select", false);
				return result
			},
			async getDataList() {
				this.lstFactory1 = await this._getFactoryByUsery(this.user.PK, this.user.PR_LEVEL);
				this.lstFactory2 = this.lstFactory1
        this.lstShift1 = await this.onGetCommonCode('LGPC0020')
        this.lstShift2 = this.lstShift1
        this.lstOrdType1 = await this.onGetCommonCode('LGSA1080')
        this.lstOrdType2 = this.lstOrdType1
        this.lstSetOtherInfo1 = await this.onGetCommonCode('LGWI0010')
        this.lstSetOtherInfo2 = this.lstSetOtherInfo1
				const result1 = await this.onGetLine(1);
				if(result1){
					if(result1.length>0){
						this.lstLine1 = result1	
						this.lstLine3 = result1	
					}
				}
				const result2 = await this.onGetLine(2);
				if(result2){
					if(result2.length>0){
						this.lstLine2 = result2	
						this.lstLine4 = result2	
					}
				}
				const result3 = await this.onGetProcess(1);
				if(result3){
					if(result3.length>0){
						this.lstProcess1 = result3	
						this.lstProcess3 = result3	
					}
				}
				const result4 = await this.onGetProcess(2);
				if(result4){
					if(result4.length>0){
						this.lstProcess2 = result4	
						this.lstProcess4 = result4	
					}
				}
			},
			initHeader() {
				this.headerGrdTab1 = [ 
					{ dataField: "PK", caption: this.$t("pk"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "WORK_DT", caption: this.$t("date"), width: 120, allowEditing: true, dataType: "date",}, 
					{ dataField: "WORK_SHIFT", caption: this.$t("shift"), width: 120, allowEditing: true, lookup: { dataSource: this.lstShift1, displayExpr: "NAME", valueExpr: "CODE", },}, 
					{ dataField: "WP_PK", caption: this.$t("w_process"), width: 120, allowEditing: true, lookup: { dataSource: this.lstProcess2, displayExpr: "TEXT", valueExpr: "PK", },}, 
					{ dataField: "LINE_PK", caption: this.$t("line"), width: 120, allowEditing: true, lookup: { dataSource: this.lstLine2, displayExpr: "TEXT", valueExpr: "PK", },}, 
					{ dataField: "ITEM_PK", caption: this.$t("itempk"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "ITEM_CODE", caption: this.$t("item_code"), width: 120, allowEditing: false, }, 
					{ dataField: "ITEM_NAME", caption: this.$t("item_name"), width: 120, allowEditing: false, }, 
					{ dataField: "REVISION_NO", caption: this.$t("lot_revision"), width: 120, allowEditing: false, }, 
					{ dataField: "LOT_NO", caption: this.$t("lot_no"), width: 120, allowEditing: false, }, 
					{ dataField: "WI_QTY", caption: this.$t("wi_qty"), width: 120, allowEditing: false, formatFloat: 0, dataType: "number",}, 
					{ dataField: "GOOD_QTY", caption: this.$t("good_qty"), width: 120, allowEditing: true, formatFloat: 0, dataType: "number", cellclassname: "cellIncorrect",}, 
					{ dataField: "NG_QTY", caption: this.$t("ng"), width: 120, allowEditing: true, formatFloat: 0, dataType: "number", cellclassname: "cellIncorrect",}, 
					{ dataField: "EMP_NM", caption: this.$t("emp_name"), width: 120, allowEditing: false, }, 
					{ dataField: "MACHINE_CT", caption: this.$t("machine_ct"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "TOTAL_CT", caption: this.$t("machine_worker_ct"), width: 120, allowEditing: true, hidden: true,}, 
					{ dataField: "MACHINE_STD_TIME", caption: this.$t("machine_st_h"), width: 120, allowEditing: true, formatFloat: 2, dataType: "number",}, 
					{ dataField: "TOTAL_STD_TIME", caption: this.$t("machine_worker_st_h"), width: 120, allowEditing: true, formatFloat: 2, dataType: "number",}, 
					{ dataField: "WORK_TIME", caption: this.$t("work_time"), width: 120, allowEditing: true, formatFloat: 2, dataType: "number",hidden: true,}, 
					{ dataField: "NONE_WORK_TIME", caption: this.$t("none_time"), width: 120, allowEditing: false, formatFloat: 2, dataType: "number",}, 
					{ dataField: "TLG_MA_MOLD_PK", caption: this.$t("tlg_ma_mold_pk"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "MOLD_CODE", caption: this.$t("mold_code"), width: 120, allowEditing: false, }, 
					{ dataField: "ACT_CAVITY", caption: this.$t("act_cavity"), width: 120, allowEditing: true, }, 
					{ dataField: "ATT2", caption: this.$t("att02"), width: 120, allowEditing: true, hidden: true,}, 
					{ dataField: "ATT3", caption: this.$t("att03"), width: 120, allowEditing: true, hidden: true,}, 
					{ dataField: "ATT4", caption: this.$t("att04"), width: 120, allowEditing: true, hidden: true,}, 
					{ dataField: "ATT5", caption: this.$t("att05"), width: 120, allowEditing: true, hidden: true,}, 
					{ dataField: "OPERATING_RATE", caption: this.$t("operating_rate"), width: 120, allowEditing: false, }, 
					{ dataField: "PERFORMANCE_OEE", caption: this.$t("performance_oee"), width: 120, allowEditing: false, }, 
					{ dataField: "OK_QTY_RATE", caption: this.$t("ok_qty_rate"), width: 120, allowEditing: false, }, 
					{ dataField: "ATT1", caption: this.$t("att01"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "WI_NO", caption: this.$t("wi_no"), width: 120, allowEditing: false, }, 
					{ dataField: "TLG_WI_PLAN_PK", caption: this.$t("tlg_wi_plan_pk"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "REF_TABLE_NAME", caption: this.$t("ref_table_name"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "REF_TABLE_PK", caption: this.$t("ref_table_pk"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "CHARGER", caption: this.$t("charger"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "SCAN_YN", caption: this.$t("scan_yn"), width: 120, allowEditing: false, }, 
				]
				this.headerGrdSum2 = [ 
					{ dataField: "PK", caption: this.$t("pk"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "WORK_DT", caption: this.$t("date"), width: 120, allowEditing: true, dataType: "date",}, 
					{ dataField: "WORK_SHIFT", caption: this.$t("shift"), width: 120, allowEditing: true, lookup: { dataSource: this.lstShift1, displayExpr: "NAME", valueExpr: "CODE", },}, 
					{ dataField: "WP_PK", caption: this.$t("w_process"), width: 120, allowEditing: true, lookup: { dataSource: this.lstProcess2, displayExpr: "TEXT", valueExpr: "PK", },}, 
					{ dataField: "LINE_PK", caption: this.$t("line"), width: 120, allowEditing: true, lookup: { dataSource: this.lstLine2, displayExpr: "TEXT", valueExpr: "PK", },}, 
					{ dataField: "ITEM_PK", caption: this.$t("itempk"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "ITEM_CODE", caption: this.$t("item_code"), width: 120, allowEditing: false, }, 
					{ dataField: "ITEM_NAME", caption: this.$t("item_name"), width: 120, allowEditing: false, }, 
					{ dataField: "REVISION_NO", caption: this.$t("lot_revision"), width: 120, allowEditing: false, }, 
					{ dataField: "LOT_NO", caption: this.$t("lot_no"), width: 120, allowEditing: false, }, 
					{ dataField: "WI_QTY", caption: this.$t("wi_qty"), width: 120, allowEditing: false, formatFloat: 0, dataType: "number",}, 
					{ dataField: "GOOD_QTY", caption: this.$t("good_qty"), width: 120, allowEditing: true, formatFloat: 0, dataType: "number", cellclassname: "cellIncorrect",}, 
					{ dataField: "NG_QTY", caption: this.$t("ng"), width: 120, allowEditing: true, formatFloat: 0, dataType: "number", cellclassname: "cellIncorrect",}, 
					{ dataField: "EMP_NM", caption: this.$t("emp_name"), width: 120, allowEditing: false, }, 
					{ dataField: "MACHINE_CT", caption: this.$t("machine_ct"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "TOTAL_CT", caption: this.$t("machine_worker_ct"), width: 120, allowEditing: true, hidden: true,}, 
					{ dataField: "MACHINE_STD_TIME", caption: this.$t("machine_st_h"), width: 120, allowEditing: true, formatFloat: 2, dataType: "number",}, 
					{ dataField: "TOTAL_STD_TIME", caption: this.$t("machine_worker_st_h"), width: 120, allowEditing: true, formatFloat: 2, dataType: "number",}, 
					{ dataField: "WORK_TIME", caption: this.$t("work_time"), width: 120, allowEditing: true, formatFloat: 2, dataType: "number",hidden: true,}, 
					{ dataField: "NONE_WORK_TIME", caption: this.$t("none_time"), width: 120, allowEditing: false, formatFloat: 2, dataType: "number",}, 
					{ dataField: "TLG_MA_MOLD_PK", caption: this.$t("tlg_ma_mold_pk"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "MOLD_CODE", caption: this.$t("mold_code"), width: 120, allowEditing: false, }, 
					{ dataField: "ACT_CAVITY", caption: this.$t("act_cavity"), width: 120, allowEditing: true, }, 
					{ dataField: "ATT2", caption: this.$t("att02"), width: 120, allowEditing: true, hidden: true,}, 
					{ dataField: "ATT3", caption: this.$t("att03"), width: 120, allowEditing: true, hidden: true,}, 
					{ dataField: "ATT4", caption: this.$t("att04"), width: 120, allowEditing: true, hidden: true,}, 
					{ dataField: "ATT5", caption: this.$t("att05"), width: 120, allowEditing: true, hidden: true,}, 
					{ dataField: "OPERATING_RATE", caption: this.$t("operating_rate"), width: 120, allowEditing: false, }, 
					{ dataField: "PERFORMANCE_OEE", caption: this.$t("performance_oee"), width: 120, allowEditing: false, }, 
					{ dataField: "OK_QTY_RATE", caption: this.$t("ok_qty_rate"), width: 120, allowEditing: false, }, 
					{ dataField: "ATT1", caption: this.$t("att01"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "WI_NO", caption: this.$t("wi_no"), width: 120, allowEditing: false, }, 
					{ dataField: "TLG_WI_PLAN_PK", caption: this.$t("tlg_wi_plan_pk"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "REF_TABLE_NAME", caption: this.$t("ref_table_name"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "REF_TABLE_PK", caption: this.$t("ref_table_pk"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "CHARGER", caption: this.$t("charger"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "SCAN_YN", caption: this.$t("scan_yn"), width: 120, allowEditing: false, }, 
				]
				this.headerGrdSum1 = [ 
					{ dataField: "PK", caption: this.$t("pk"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "WORK_DT", caption: this.$t("date"), width: 120, allowEditing: true, dataType: "date",}, 
					{ dataField: "WORK_SHIFT", caption: this.$t("shift"), width: 120, allowEditing: true, lookup: { dataSource: this.lstShift1, displayExpr: "NAME", valueExpr: "CODE", },}, 
					{ dataField: "WP_PK", caption: this.$t("w_process"), width: 120, allowEditing: true, lookup: { dataSource: this.lstProcess2, displayExpr: "TEXT", valueExpr: "PK", },}, 
					{ dataField: "LINE_PK", caption: this.$t("line"), width: 120, allowEditing: true, lookup: { dataSource: this.lstLine2, displayExpr: "TEXT", valueExpr: "PK", },}, 
					{ dataField: "ITEM_PK", caption: this.$t("itempk"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "ITEM_CODE", caption: this.$t("item_code"), width: 120, allowEditing: false, }, 
					{ dataField: "ITEM_NAME", caption: this.$t("item_name"), width: 120, allowEditing: false, }, 
					{ dataField: "REVISION_NO", caption: this.$t("lot_revision"), width: 120, allowEditing: false, }, 
					{ dataField: "LOT_NO", caption: this.$t("lot_no"), width: 120, allowEditing: false, }, 
					{ dataField: "WI_QTY", caption: this.$t("wi_qty"), width: 120, allowEditing: false, formatFloat: 0, dataType: "number",}, 
					{ dataField: "GOOD_QTY", caption: this.$t("good_qty"), width: 120, allowEditing: true, formatFloat: 0, dataType: "number", cellclassname: "cellIncorrect",}, 
					{ dataField: "NG_QTY", caption: this.$t("ng"), width: 120, allowEditing: true, formatFloat: 0, dataType: "number", cellclassname: "cellIncorrect",}, 
					{ dataField: "EMP_NM", caption: this.$t("emp_name"), width: 120, allowEditing: false, }, 
					{ dataField: "MACHINE_CT", caption: this.$t("machine_ct"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "TOTAL_CT", caption: this.$t("machine_worker_ct"), width: 120, allowEditing: true, hidden: true,}, 
					{ dataField: "MACHINE_STD_TIME", caption: this.$t("machine_st_h"), width: 120, allowEditing: true, formatFloat: 2, dataType: "number",}, 
					{ dataField: "TOTAL_STD_TIME", caption: this.$t("machine_worker_st_h"), width: 120, allowEditing: true, formatFloat: 2, dataType: "number",}, 
					{ dataField: "WORK_TIME", caption: this.$t("work_time"), width: 120, allowEditing: true, formatFloat: 2, dataType: "number",hidden: true,}, 
					{ dataField: "NONE_WORK_TIME", caption: this.$t("none_time"), width: 120, allowEditing: false, formatFloat: 2, dataType: "number",}, 
					{ dataField: "TLG_MA_MOLD_PK", caption: this.$t("tlg_ma_mold_pk"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "MOLD_CODE", caption: this.$t("mold_code"), width: 120, allowEditing: false, }, 
					{ dataField: "ACT_CAVITY", caption: this.$t("act_cavity"), width: 120, allowEditing: true, }, 
					{ dataField: "ATT2", caption: this.$t("att02"), width: 120, allowEditing: true, hidden: true,}, 
					{ dataField: "ATT3", caption: this.$t("att03"), width: 120, allowEditing: true, hidden: true,}, 
					{ dataField: "ATT4", caption: this.$t("att04"), width: 120, allowEditing: true, hidden: true,}, 
					{ dataField: "ATT5", caption: this.$t("att05"), width: 120, allowEditing: true, hidden: true,}, 
					{ dataField: "OPERATING_RATE", caption: this.$t("operating_rate"), width: 120, allowEditing: false, }, 
					{ dataField: "PERFORMANCE_OEE", caption: this.$t("performance_oee"), width: 120, allowEditing: false, }, 
					{ dataField: "OK_QTY_RATE", caption: this.$t("ok_qty_rate"), width: 120, allowEditing: false, }, 
					{ dataField: "ATT1", caption: this.$t("att01"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "WI_NO", caption: this.$t("wi_no"), width: 120, allowEditing: false, }, 
					{ dataField: "TLG_WI_PLAN_PK", caption: this.$t("tlg_wi_plan_pk"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "REF_TABLE_NAME", caption: this.$t("ref_table_name"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "REF_TABLE_PK", caption: this.$t("ref_table_pk"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "CHARGER", caption: this.$t("charger"), width: 120, allowEditing: false, hidden: true,}, 
					{ dataField: "SCAN_YN", caption: this.$t("scan_yn"), width: 120, allowEditing: false, }, 
				]
			},
		},
	};
	</script>
	
	<style scoped>
	.cellIncorrect {
		background-color: #fefe98 !important;
	}
	</style>
	