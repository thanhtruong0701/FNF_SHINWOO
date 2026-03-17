<template>
	<v-container fluid class="pa-0" v-resize="onResize">
    <v-row lign="center" justify="space-between" no-gutters>
			<v-col :md="isShowLeft ? 6 : 0" class="pa-1" v-show="isShowLeft">
				<v-card  class="pa-0" outlined tile>
					<v-row align="center" justify="space-between" no-gutters>
						<v-col md="8" class="px-1 py-2">
							<BaseSelect :label="$t('measure_type')" v-model="MEASURE_TYPE" :lstData="lstMeasureType" item-text="CODEDESC" item-value="CODEKEY" text_all="ALL" :key_all="''" />	
						</v-col>
						<v-col md="4" class="px-1 py-2">
							<v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onClickButton('btnSearch')">
								<v-icon>mdi-magnify</v-icon>
							</v-btn>
							<v-btn icon tile color="success" :disabled="isProcessing" @click="onClickButton('btnAddNew')" dark>
								<v-icon>mdi-plus-thick</v-icon>
							</v-btn>
							<v-btn icon tile color="success" :disabled="isProcessing" @click="onClickButton('btnSave')" dark>
								<v-icon>mdi-content-save</v-icon>
							</v-btn>
							<v-btn icon tile color="error" :disabled="isProcessing" @click="onClickButton('btnDelete')" dark>
								<v-icon>mdi-delete</v-icon>
							</v-btn>
						</v-col>
					</v-row>
					<v-row align="center" justify="space-between" no-gutters>
						<v-col md="12" class="pa-1">
							<BaseGridView
								ref='refGrdMaster'
								:setting="false"
								selectionmode="multiplerows"
								:height="windowHeight - 160"
								:header="headerGrdMaster"
								@cellClick="onCellClickGrd1"
								sel_procedure="LG_SEL_8030060_MST_NOCACHE"
								upd_procedure="LG_UPD_8030060"
								:filter_paras="[
									MEASURE_TYPE
								]"
								:update_paras="[
									'PK', 'UOM_CODE', 'UOM_NM', 'UOM_LNM', 'UOM_FNM', 'MEASURE_TYPE'
								]"
							/>
						</v-col>
					</v-row>
				</v-card>
      </v-col>
			<v-col :md="isShowLeft ? 6 : 12" class="pa-1">
				<v-card class="pa-0" outlined tile >
					<v-row align="center" justify="space-between" no-gutters>
						<v-col md="1" class="px-1 py-2" align="left">
							<v-btn icon tile color="success" @click="isShowLeft = !isShowLeft" >
								<v-icon>{{ isShowLeft == true ? 'mdi-menu-left' : 'mdi-menu-right' }} </v-icon>
							</v-btn>
						</v-col>
						<v-col md="6" class="px-1 py-2" align="center"><label id="lblName" style="color:red"></label></v-col>
						<v-col md="3" class="px-1 py-2" align="right">
							<v-btn icon tile color="success" :disabled="isProcessing" @click="onClickButton('btnAddNew2')" dark>
								<v-icon>mdi-plus-thick</v-icon>
							</v-btn>
							<v-btn icon tile color="success" :disabled="isProcessing" @click="onClickButton('btnSave2')" dark>
								<v-icon>mdi-content-save</v-icon>
							</v-btn>
							<v-btn icon tile color="error" :disabled="isProcessing" @click="onClickButton('btnDelete2')" dark>
								<v-icon>mdi-delete</v-icon>
							</v-btn>
						</v-col>
					</v-row>
					<v-row align="center" justify="space-between" no-gutters>
						<v-col md="12" class="pa-1">
							
							<BaseGridView
								ref='refGrdDetail'
								:setting="true"
								:height="windowHeight - 160"
								:header="headerGrdDetail"
								selectionmode="multiplerows"
								sel_procedure="LG_SEL_8030060_2_NOCACHE"
								upd_procedure="lg_upd_8030060_2"
								:filter_paras="[
									this.MASTER_PK
								]"
								:update_paras="[
									'PK', 'TRANUOM_CODE', 'TRAN_RATE', 'UOM_CODE', 'TLG_IT_UOM_PK', 'DESCRIPTION', 'DEFAULT_YN'
								]"
							/>
						</v-col>
					</v-row>
				</v-card>
      </v-col>
    </v-row>
		
		<partner-dialog ref="refPartnerDialog" @callBackData="callBackPartner" />
		<color-dialog ref="refColorDialog" @callBackData="callBackColor" />
		<parent-spec-group ref="refParentSpecGrp"  @callBackData="callBackParentSpecGrp" />
		<parent-spec-group ref="refParentSpecGrp1"  @callBackData="callBackParentSpecGrp1" />
		<parent-spec-group ref="refParentSpecGrp2"  @callBackData="callBackParentSpecGrp2" />
		<parent-spec-group ref="refParentSpecGrp3"  @callBackData="callBackParentSpecGrp3" />
		<parent-spec-group ref="refParentSpecGrp4"  @callBackData="callBackParentSpecGrp4" />
		<delete-confirm-dialog ref="refDeleteConfirm" :dialogInfo="[$t('do_you_want_delete'),'warning']" @onConfirm="onDelete()" />
  </v-container>
</template>

<script>
import CellGridTextField from '@/components/table/CellGridTextField'
import CellGridSelect from '@/components/table/CellGridSelect'
import CellGridCheckbox from '@/components/table/CellGridCheckbox'
import CellGridDatePicker from '@/components/table/CellGridDatePicker'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'
import PartnerDialog from '@/components/dialog/PartnerDialog'
import ColorDialog from '@/components/dialog/ColorDialog'
import ParentSpecGroup from '@/components/part/80/30/8030020_parent_sgrp'
export default{
	layout: "default",
	middleware: "user",
	components: { CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker,
								'delete-confirm-dialog': ConfirmDialog,
								'partner-dialog': PartnerDialog,
								'color-dialog': ColorDialog,
								'parent-spec-group': ParentSpecGroup},
	data: () => ({color : "",
	lstMeasureType: [],	
	lstMeasureType2: [],
	lstConversion:[],
	MEASURE_TYPE:'',
	MASTER_PK:'',
	
	modelMaster:{PK: "", UOM_CODE: "", UNIT_NM: "", FN1: "", FN2: "", MEASURE_TYPE: "", TRAN_RATE:"",DESCRIPTION:""},
	
	dsGrdSearch: [],
	dsGrdDetail: [],
	isShowLeft: true,
	}),
	created() {
		/*TODO: */
		
  },
	computed: {
    user() { return this.$store.getters["auth/user"] },
	limitHeightGrdSearh() { return this.windowHeight-150 },
	headerGrdMaster() {
		return [
			
			{dataField: "UOM_CODE", caption: this.$t("unit_code"), allowEditing: true,},
			{dataField: "UOM_NM", caption: this.$t("unit_name"), allowEditing: true,},
			{dataField: "UOM_LNM", caption: this.$t("f_name_01"), allowEditing: true,},
			{dataField: "UOM_FNM", caption: this.$t("f_name_02"), allowEditing: true,},
			
			{dataField: "MEASURE_TYPE", allowEditing: true, caption: this.$t("measure_type"), lookup: {displayExpr: 'CODEDESC', valueExpr: 'CODEKEY', dataSource: this.lstMeasureType2,},},
		]
	  },
	  headerGrdDetail() {
		return [
			
			{dataField: "TRANUOM_CODE", allowEditing: true, caption: this.$t("conversion_to"), lookup: {displayExpr: 'CODEDESC', valueExpr: 'CODEKEY', dataSource: this.lstConversion,},},
			{dataField: "TRAN_RATE", caption: this.$t("conversion_factor"), allowEditing: true,dataType: "number", formatFloat: 0,},
			{dataField: "UOM_CODE", caption: "uom_code", allowEditing: false, visible: false},
			{dataField: "TLG_IT_UOM_PK", caption: "TLG_IT_UOM_PK", allowEditing: true, visible: false},
			{dataField: "DESCRIPTION", caption: this.$t("desc"), allowEditing: true,},
			{dataField: "DEFAULT_YN", caption: this.$t("default_YN"), allowEditing: true, dataType: "checkbox"},
		]
	  },	  
	},
	mounted() {
		/*TODO: */
		this.DSO_LST_8030060( ["MEASURE_TYPE",""]);
		this.DSO_LST_8030060( ["UOM",""]);
	},
	methods: {

		
		onClickButton(obj){
			switch(obj){
				case 'btnSearch':
				
					this.$refs.refGrdMaster.loadData();
					break;
				case 'btnSearchDetail':
					if(this._hasValue(this.modelSearch.SPECGRP_PK)){
						this.$refs.refGrdDetail.loadData();
					}
					break;
				case 'btnAddNew':
					this.$refs.refGrdMaster.addRowStruct({
						PK: "",
						UNIT_CD: this.modelMaster.UOM_CODE,
						UNIT_NM: this.modelMaster.UNIT_NM,
						FN1: this.modelMaster.FN1,
						FN2: this.modelMaster.FN2,
						MEASURE_TYPE: ''
					})
					break;
				case 'btnSave':
					this.$refs.refGrdMaster.saveData();
				break;
				case 'btnDelete':
					this.$refs.refGrdMaster.deleteRows();
					this.$refs.refGrdMaster.saveData();
				break;
				case 'btnAddNew2':
				if(this._hasValue(this.MASTER_PK)){
					this.$refs.refGrdDetail.addRowStruct({
						 PK: "",
						 TRANUOM_CODE: "",
						 TRAN_RATE: this.modelMaster.TRAN_RATE,
						 DESCRIPTION: this.modelMaster.DESCRIPTION,
						 DEFAULT_YN: '',
						UOM_CODE:  this.modelMaster.UOM_CODE,
						TLG_IT_UOM_PK: this.MASTER_PK
					})
					
				}
				else
				{
					alert('Please select a Unit Code to add new !!');
				}

				break;
				case 'btnSave2':
					this.$refs.refGrdDetail.saveData();
				break;
				case 'btnDelete2':
					this.$refs.refGrdDetail.deleteRows();
					this.$refs.refGrdDetail.saveData();
				break;
			}
		},
		
		/*NOTE: */
		async onCellClickGrd1(_event) {
			if(_event.data){
				this.MASTER_PK = _event.data.PK;
				this.modelMaster.UOM_CODE = _event.data.UOM_CODE;
				
				document.getElementById('lblName').innerHTML=_event.data.UOM_CODE;
				await this.$nextTick();
				this.$refs.refGrdDetail.loadData();;
			}
			
		},

		
		/*NOTE: */
		
		/*NOTE: */
		async DSO_LST_8030060(_param) {
			const dso = {
				type: 'list',
				selpro: 'LG_LST_8030060_NOCACHE',
				para: _param
			}
			switch(_param[0]){
       
				case 'MEASURE_TYPE':
					this.lstMeasureType = await this._dsoCall(dso, 'select', false);
					this.lstMeasureType2 = [...this.lstMeasureType];
				break;
				case 'UOM':
					this.lstConversion = await this._dsoCall(dso, 'select', false);
					//this.lstMeasureType2 = [...this.lstMeasureType];
				break;
			}
		}
		
	}
}
</script>
