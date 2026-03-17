<template>
<div>
  <v-dialog id="get_data_do_dialog" max-width="1700" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("get_data_do") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-text class="pa-0">
        <v-container>
					<v-row dense>
						<v-col md="4">
							<v-row dense>
								<v-col md="3" >
									<BaseInput v-model="modelSearch.P_DO_NO" :label="$t('do_no')" @keyPressEnter="" />
								</v-col>
								<v-col md="3" >
									<BaseDatePicker :label="$t('do_date_from')" v-model="modelSearch.P_DO_DATE_FROM" default />
								</v-col>
								<v-col md="3" >
									<BaseDatePicker :label="$t('do_date_to')" v-model="modelSearch.P_DO_DATE_TO" default />
								</v-col>
								<v-col md="3">
									<BaseSelect :label="$t('out_status')" v-model="modelSearch.P_DO_OUT_STATUS" :lstData="dataList.lstOutStatus" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
								</v-col>
							</v-row>
							<v-row dense>
								<v-col md="3">
									<BaseInput :label="$t('consignor')" v-model="modelSearch.P_DO_CONSIGNOR" @keyPressEnter="onClick01('search')" />
								</v-col>
								<v-col md="3">
									<BaseInput :label="$t('ro_no')" v-model="modelSearch.P_DO_RO_NO" @keyPressEnter="onClick01('search')" />									
								</v-col>
								<v-col md="3">
									<BaseInput :label="$t('item')" v-model="modelSearch.P_DO_ITEM_SEARCH" @keyPressEnter="onClick01('search')" />									
								</v-col>
								<v-col md="3">
									<div class="d-flex justify-center">
										<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search')" />
									</div>
								</v-col>
							</v-row>
							<v-row dense>
								<v-col md="12" >
									<DataGridView column-resizing-mode="widget" ref="grdSearch1" 
										:header="header0" select_mode="Single" :auto_load="false" :max_height="heightGrdSearch1" 
										sel_procedure="CW_SEL_CS95030_POP02_01_NOCACHE" 
										:filter_paras="[
											modelSearch.P_TCO_COMPANY_PK, modelSearch.P_TCO_BUSPLACE_PK,
											modelSearch.P_DO_NO,modelSearch.P_DO_DATE_FROM, modelSearch.P_DO_DATE_TO, modelSearch.P_DO_OUT_STATUS,
											modelSearch.P_DO_CONSIGNOR, modelSearch.P_DO_RO_NO, modelSearch.P_DO_ITEM_SEARCH
										]" 
										@cellClick="OnCellClickSearch"
										 />
								</v-col>
							</v-row>
						</v-col>
						<v-col md="8">
							<v-row class="pt-1" align="center" dense >
								<v-col md="3" >
									<BaseInput :label="$t('do_no')" v-model="modelSearch.DO_NO" readonly/>
								</v-col>
								<v-col md="3" >
									<BaseInput :label="$t('do_date')" v-model="modelSearch.DO_DATE" readonly/>
								</v-col>
								<v-col md="6" >
									<BaseInput :label="$t('consignor')" v-model="modelSearch.DO_CONSIGNOR" readonly/>
								</v-col>								
							</v-row>
							<v-row class="pt-0" align="center" dense >
								<v-col md="3" >
									<BaseInput :label="$t('ro_no')" v-model="modelSearch.P_RO_NO" @keyPressEnter="onClickButton('btnSearch')" />
								</v-col>								
								<v-col md="3" >
									<BaseInput :label="$t('item')" v-model="modelSearch.P_ITEM_SEARCH" @keyPressEnter="onClickButton('btnSearch')" />
								</v-col>								
								<v-col md="1" align="left">
									<v-btn icon tile dark :color="currentTheme" @click="onClickButton('btnSearch')" :title="$t('btn_search')" :loading="isProcessing">
										<v-icon>mdi-magnify</v-icon>
									</v-btn>
								</v-col>
								<v-col md="5" class="pt-0" align="right" justify="space-between">  
									<BaseInput
										v-model="modelSearch.STORE_NAME"
										:label="$t('store_name')"                     
										readonly
										@keyPressEnter="onSearchAll"
										>
										<template v-slot:append>
											<BaseButton icon_type="find" onlyIcon @onclick="onShowStore" />
											<BaseButton icon_type="reset" onlyIcon @onclick="onClearStore" />
											<BaseButton icon_type="set" onlyIcon @onclick="onSetStore" />
										</template>
									
									</BaseInput>                                
							</v-col>
							</v-row>
							
							<v-row dense align="start" justify="center">
								<v-col cols="12" >
									<DataGridView column-resizing-mode="widget" ref="grdFreeItemSearch" sel_procedure="CW_SEL_CS95030_POP02_02_NOCACHE" upd_procedure="" 
										@setDataSource="onAfterLoad" 
										select_mode="Multiple" 
										@cellDblClick="onRowDblClickGrd1" 
										:auto_load="false" 
										:max_height="limitHeightGrd1" 
										:filter_paras="[ modelSearch.P_TLG_DO_M_PK, modelSearch.P_RO_NO, modelSearch.P_LOT_NO, modelSearch.P_ITEM_SEARCH]" 
										 :update_paras="[ 'PK' ]" 
										 :header="header1" />
								</v-col>
							</v-row>
							<v-row dense align="start" justify="center">
								<v-col md="2" >
									DO QTY: {{ this.txtQty1.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) }}
								</v-col>
								<v-col md="3" >
									DELI QTY: {{ this.txtQty2.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) }}
								</v-col>
								<v-col md="2" >
									POP SELECT QTY: {{ this.txtQty3.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) }}
								</v-col>
								<v-col md="3" >
									BALANCE QTY: {{ this.txtQty4.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, }) }}
								</v-col>
								<v-col md="2"  align="right">
									<v-btn icon tile dark color="warning" @click="onClickButton('btnSelectItemStock')" :title="$t('btn_select')">
										<v-icon>mdi-hand</v-icon>
									</v-btn>
									<v-btn icon tile dark color="error" @click="onClickButton('btnRemoveItemStock')" :title="$t('btn_remove')">
										<v-icon>mdi-delete</v-icon>
									</v-btn>
									<v-btn icon tile dark color="success" @click="onClickButton('btnGetItemStock')" :title="$t('btn_get')">
										<v-icon>mdi-check</v-icon>
									</v-btn>
								</v-col>
							</v-row>
							<v-row dense align="start" justify="center">
								<v-col cols="12" >
									<DataGridView column-resizing-mode="widget" ref="grdFreeItemSelect" select_mode="MultipleHideBox" 
									@cellDblClick="onRowDblClickGrd2" :auto_load="false" :max_height="limitHeightGrd2" 
									:filter_paras="[ ]" :update_paras="[ 'PK' ]" :header="header2" 
									@row-updated="onCheckUpdatedGrd02" 
									/>
								</v-col>
							</v-row>
						</v-col>
					</v-row>
					
        </v-container>
      </v-card-text>
    </v-card>
  </v-dialog>

  <alert-dialog ref="alertDialog"></alert-dialog>
  <GetStoreDialog ref="refGetStoreDialog" @callBackData="callBackStoreData"></GetStoreDialog>

</div>
</template>

<script>

import AlertDialog from '@/components/dialog/AlertDialog'
import GetStoreDialog from '@/pages/CS/95/CS95030_POP03';

export default {
  name: 'pre_imp_do_dialog',
  components: {
    GetStoreDialog,
    AlertDialog
  },
  data: () => ({
		chkNull1: true,
		txtPK1:0,
		txtQty1:0,
		txtQty2:0,
		txtQty3:0,
		txtQty4:0,
		POP_DATA:{
			DO_PK: 0,
			PK: 0,
		},
		itemName: "",
		imp_execkey1: "",
		imp_execkey2: null,
		impEndCol: 5,
	
		header1: [],
		header2: [],
		header0: [],
    dialogIsShow: false,
    dataList: {
		lstOutStatus: [],
      lstItemGrp: [],
      lstStorageType: [],
      lstFifo: [
				{ CODE: 1, NAME: 'FEFO' },
				{ CODE: 2, NAME: 'FIFO' }
			]
    },

    modelSearch: {
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_TCO_BUSPARTNER_PK: "",
      P_ITEMGRP_PK: "",      
      P_RO_NO: "",
      P_ITEM_SEARCH: "",
      P_LOT_NO: "",
      P_EXP_DATE: "",
      P_STORAGE_TYPE: 'MAN',
      P_FIFO: 2,
      P_ITEM_PK: null,
	  P_TLG_DO_M_PK: null,

	  P_DO_NO: "",
	  P_DO_DATE_FROM: null,
	  P_DO_DATE_TO: null,
	  P_DO_OUT_STATUS: null,
	  P_DO_CONSIGNOR: "",
	  P_DO_RO_NO: "",
	  P_DO_ITEM_SEARCH: null,
	
	  DO_NO: "",
	  DO_DATE: null,
	  DO_CONSIGNOR: "",

	  STORE_ID: "",
	  STORE_NAME: "",
	  STORE_PK: "",
	 
    },

    dataGrid1: [],
    dataGrid2: [],

	cellDblClickGrdDetail: {},
	objClick: "", 
  }),
  watch: {
    txtQty1(val) {
			this.onCalculateTxtQty4()
		},
    txtQty2(val) {
			this.onCalculateTxtQty4()
		},
    txtQty3(val) {
			this.onCalculateTxtQty4()
		},
    dialogIsShow(val) {
      if (val === false) {
        this.$refs.grdFreeItemSearch.Clear();
        this.$refs.grdFreeItemSelect.Clear();
        this.$refs.grdSearch1.Clear();
				this.txtQty1 = 0;
				this.txtQty2 = 0;
				this.txtQty3 = 0;
				this.txtQty4 = 0;
		this.modelSearch.STORE_ID = null;
		this.modelSearch.STORE_NAME = null;
		this.modelSearch.STORE_PK = null;

		this.modelSearch.DO_NO = null;
		this.modelSearch.DO_DATE = null;
		this.modelSearch.DO_CONSIGNOR = null;
		this.modelSearch.P_TCO_BUSPARTNER_PK = null;
      } else {
        if (this.dataList.lstItemGrp.length == 0) {
          this.LG_LST_FREEITEM_DIALOG(["ITEMGRP", this.P_TCO_COMPANY_PK, this.user.PK, '']);
        }
        this.dataGrid1 = [];
        this.dataGrid2 = [];
      }
    },
  },
  mounted() {

  },
  computed: {
   
    user() {
      return this.$store.getters["auth/user"]
    },
    heightGrdSearch1() {
      return 700
    },
    limitHeightGrd1() {
      return 350
    },
    limitHeightGrd2() {
      return 350
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    }
  },
  created() {
		this.initHeader()   
	},
  methods: {
		onSearchAll(){},
		async onClick01(obj){
			switch (obj) {
				
				case 'search':
						this.$refs.grdSearch1.loadData();
					break;
			
				default:
					break;
			}
		},
		// async onClick01(data) {
		// 	const dso1 = { type: "list", selpro: "LG_SEL_CS40011_20_NOCACHE", para: [this.imp_execkey2, this.itemName] };
		// 	const res1 = await this._dsoCall(dso1, "select", false);
		// 	if(res1){
		// 		if(res1.length>0){
		// 			this.$refs.grdSearch1.setDataSource(res1)
		// 		}
		// 	}
		// },
		onShowStore() {      
			this.objClick = 'STORE_M'
            this.$refs.refGetStoreDialog.P_TCO_BUSPARTNER_PK = this.modelSearch.P_TCO_BUSPARTNER_PK;
            this.$refs.refGetStoreDialog.P_CONSIGNOR_NM = this.modelSearch.DO_CONSIGNOR;        
            this.$refs.refGetStoreDialog.dialogIsShow = true;                                              
		},
		onClearStore() {      
			this.modelSearch.STORE_ID = "";
			this.modelSearch.STORE_ID = "";
			this.modelSearch.STORE_PK = "";
		}, 
		onSetStore() {      
			this.$refs.grdFreeItemSearch.setCellSelected("TLG_WMS_TD_STORE_PK",this.modelSearch.STORE_PK);
			this.$refs.grdFreeItemSearch.setCellSelected("STORE_ID",this.modelSearch.STORE_ID);
		}, 

		callBackStoreData(item) {
		if (item) {
			if ( this.objClick == 'STORE_D')
			{
			//this.$refs.grdFreeItemSearch.setCellValue("TCS_ITEM_PK",item.TLG_IT_ITEM_PK,this.cellDblClickGrdDetail.data.TLG_RO_IN_REQ_DD_PK, "TLG_RO_IN_REQ_DD_PK");
			//this.$refs.grdFreeItemSearch.setCellValue("TCS_ITEM_NM",item.ITEM_CODE + '-' + item.ITEM_NAME,this.cellDblClickGrdDetail.data.TLG_RO_IN_REQ_DD_PK, "TLG_RO_IN_REQ_DD_PK");
			}
			else if (this.objClick == 'STORE_M')                                       
			{			
				this.modelSearch.STORE_ID = item[0].STORE_ID;
				this.modelSearch.STORE_NAME = item[0].STORE_ID + '-' + item[0].STORE_NAME;
				this.modelSearch.STORE_PK = item[0].PK;
			}
		}
		},

		onUpdateData(){			
			this.$refs.grdSearch1.setCellValue("POP_SELECT_QTY",this.txtQty3,this.modelSearch.P_TLG_DO_M_PK ,"PK")
			this.$refs.grdSearch1.setCellValue("BALANCE_QTY",this.txtQty4,this.modelSearch.P_TLG_DO_M_PK,"PK")
		},
		onCalculateTxtQty4(){
			let chk1 = this.txtQty4
			this.txtQty4 = Number(this.txtQty1) - Number(this.txtQty2) - Number(this.txtQty3)
			if(chk1!==this.txtQty4) this.onUpdateData()
		},
		OnCellClickSearch(row){
			let obj = row.data
			this.modelSearch.DO_NO = obj.DO_NO;
			this.modelSearch.DO_DATE = obj.DO_DATE;
			this.modelSearch.P_TCO_BUSPARTNER_PK = obj.TCO_BUSPARTNER_PK;
			this.modelSearch.DO_CONSIGNOR = obj.PARTNER_NAME;
			this.modelSearch.P_TLG_DO_M_PK = obj.PK;
			
			this.txtQty1 = Number(obj.DO_QTY);
			this.txtQty2 = Number(obj.DELI_QTY);
			this.txtQty3 = 0;
			//this.txtQty4 = 0
			// this.txtPK1 = Number(obj.PK)
			// if(obj.TLG_IT_ITEM_PK) this.chkNull1 = false
			// else this.chkNull1 = true
			this.onClickButton('btnSearch')
		},

		async onAfterImport(fileName){
			const dso1 = { type: 'process', updpro: 'CW_PRO_CS40011_20_2', para: [fileName, this.POP_DATA.PK, this.imp_execkey1], }
			const res1 = await this._dsoCall(dso1, 'process', false)
			if(res1){
				if(res1.length>0){
					this.$refs.grdSearch1.loadData();
				}
			}
		},
		initHeader(){
			this.header1 = [
				{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
				{ dataField: 'PARTNER_NAME', caption: this.$t('consignor'), allowEditing: false, visible: false },
				{ dataField: 'STORE_ID', caption: this.$t('store_id'), allowEditing: false,  bgColor: 'yellow' },
				{ dataField: 'DO_NO', caption: this.$t('do_no'), allowEditing: false },
				{ dataField: 'DO_DATE', caption: this.$t('do_date'), allowEditing: false, dataType: 'date', visible: false },
				{ dataField: 'RO_NO', caption: this.$t('ro_no'), allowEditing: false },
				{ dataField: 'RO_DATE', caption: this.$t('ro_date'), allowEditing: false, dataType: 'date', visible: false },
				{ dataField: 'CATEROGY', caption: this.$t('category'), allowEditing: false, visible: false },				
				{ dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
				{ dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
				{ dataField: 'UOM', caption: this.$t('unit'), allowEditing: false, visible: false },
				{ dataField: 'WEIGHT_UNIT', caption: this.$t('weight_unit'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
				{ dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum'},
				{ dataField: 'TOTAL_WEIGHT', caption: this.$t('total_weight'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 , summaryType: 'sum'},
				{ dataField: 'DELI_QTY', caption: this.$t('deli_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },				
				{ dataField: 'BALANCE_QTY', caption: this.$t('balance_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum',  bgColor: 'yellow' },
				{ dataField: 'BAL_TOTAL_WEIGHT', caption: this.$t('bal_total_weight'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 , summaryType: 'sum'},
				{ dataField: 'UNIT_CBM', caption: this.$t('unit_cbm'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM6, },
        		{ dataField: 'DELI_CBM', caption: this.$t('deli_cbm'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM6, },
				{ dataField: 'P_SIZE', caption: this.$t('size'), allowEditing: false },
				{ dataField: 'LOT_NO', caption: this.$t('serial_no_lot_no'), allowEditing: false },
				{ dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: false, dataType: 'date' },
				{ dataField: 'MANU_DATE', caption: this.$t('manu_date'), allowEditing: false, dataType: 'date' },
				{ dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: true },
				{ dataField: 'TRUCK_NO_D', caption: this.$t('truck_cont_no'), allowEditing: false },
				{ dataField: 'CONS_ORDER_NO', caption: this.$t('cons_order_no'), allowEditing: false },
				{ dataField: 'CONS_ITEM_STATUS', caption: this.$t('cons_item_status'), allowEditing: false },

				{ dataField: 'PK', caption: 'pk', visible: false, },
				{ dataField: 'TLG_IT_ITEM_PK', caption: 'tlg_it_item_pk', visible: false, },				
				{ dataField: 'TLG_DO_M_PK', caption: 'tlg_do_m_pk', visible: false, },
				{ dataField: 'TLG_DO_D_PK', caption: 'tlg_do_d_pk', visible: false, },        
				{ dataField: 'TLG_RO_M_PK', caption: 'tlg_ro_m_pk', visible: false, },
				{ dataField: 'TLG_RO_D_PK', caption: 'tlg_ro_d_pk', visible: false, },   
				{ dataField: 'TCO_BUSPARTNER_PK', caption: 'tlg_do_d_pk', visible: false, },        
				{ dataField: 'TLG_WMS_TD_ITEM_CBM_PK', caption: 'tlg_ro_m_pk', visible: false, },
				{ dataField: 'TLG_WMS_TD_STORE_PK', caption: 'tlg_ro_d_pk', visible: false, },  
				]
			this.header2 = [
				{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
				{ dataField: 'PARTNER_NAME', caption: this.$t('consignor'), allowEditing: false, visible: false },
				{ dataField: 'STORE_ID', caption: this.$t('store_id'), allowEditing: false, bgColor: 'yellow' },
				{ dataField: 'DO_NO', caption: this.$t('do_no'), allowEditing: false },
				{ dataField: 'DO_DATE', caption: this.$t('do_date'), allowEditing: false, dataType: 'date', visible: false },
				{ dataField: 'RO_NO', caption: this.$t('ro_no'), allowEditing: false },
				{ dataField: 'RO_DATE', caption: this.$t('ro_date'), allowEditing: false, dataType: 'date', visible: false },
				{ dataField: 'CATEROGY', caption: this.$t('category'), allowEditing: false, visible: false },				
				{ dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
				{ dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
				{ dataField: 'UOM', caption: this.$t('unit'), allowEditing: false, visible: false },
				{ dataField: 'WEIGHT_UNIT', caption: this.$t('weight_unit'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1, width: 50 },
				{ dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum'},
				{ dataField: 'TOTAL_WEIGHT', caption: this.$t('total_weight'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 , summaryType: 'sum'},
				{ dataField: 'DELI_QTY', caption: this.$t('deli_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },
				{ dataField: 'BALANCE_QTY', caption: this.$t('balance_qty'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum',  bgColor: 'yellow' },
				{ dataField: 'BAL_TOTAL_WEIGHT', caption: this.$t('bal_total_weight'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 , summaryType: 'sum'},
				{ dataField: 'UNIT_CBM', caption: this.$t('unit_cbm'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM6,  bgColor: 'yellow'  },
        		{ dataField: 'DELI_CBM', caption: this.$t('deli_cbm'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM6, },
				{ dataField: 'P_SIZE', caption: this.$t('size'), allowEditing: false },
				{ dataField: 'LOT_NO', caption: this.$t('serial_no_lot_no'), allowEditing: false },
				{ dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: false, dataType: 'date' },
				{ dataField: 'MANU_DATE', caption: this.$t('manu_date'), allowEditing: false, dataType: 'date' },
				{ dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: true },
				{ dataField: 'TRUCK_NO_D', caption: this.$t('truck_cont_no'), allowEditing: false },
				{ dataField: 'CONS_ORDER_NO', caption: this.$t('cons_order_no'), allowEditing: false },
				{ dataField: 'CONS_ITEM_STATUS', caption: this.$t('cons_item_status'), allowEditing: false },

				{ dataField: 'PK', caption: 'pk', visible: false, },
				{ dataField: 'TLG_IT_ITEM_PK', caption: 'tlg_it_item_pk', visible: false, },				
				{ dataField: 'TLG_DO_M_PK', caption: 'tlg_do_m_pk', visible: false, },
				{ dataField: 'TLG_DO_D_PK', caption: 'tlg_do_d_pk', visible: false, },        
				{ dataField: 'TLG_RO_M_PK', caption: 'tlg_ro_m_pk', visible: false, },
				{ dataField: 'TLG_RO_D_PK', caption: 'tlg_ro_d_pk', visible: false, },   
				{ dataField: 'TCO_BUSPARTNER_PK', caption: 'tlg_do_d_pk', visible: false, },        
				{ dataField: 'TLG_WMS_TD_ITEM_CBM_PK', caption: 'tlg_ro_m_pk', visible: false, },
				{ dataField: 'TLG_WMS_TD_STORE_PK', caption: 'tlg_ro_d_pk', visible: false, },
			]
			this.header0 = [
				{ dataField: 'PK', caption: this.$t('pk'), allowEditing: false, visible: false},
				{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, formatFloat: '0' },
				{ dataField: 'PARTNER_ID', caption: this.$t('consignor_id'), allowEditing: false, },
				{ dataField: 'DO_NO', caption: this.$t('do_no'), allowEditing: false, width: 120,},
				{ dataField: 'DO_DATE', caption: this.$t('do_date'), allowEditing: false, dataType: 'date' },							
				{ dataField: 'DO_QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },				
				{ dataField: 'DELI_QTY', caption: this.$t('deli_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },
				{ dataField: 'POP_SELECT_QTY', caption: this.$t('select_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },
				{ dataField: 'BALANCE_QTY', caption: this.$t('balance_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },				
				{ dataField: 'OUT_STATUS', caption: this.$t('out_status'), allowEditing: false},
				
			]
		},
    onAfterLoad() {

    },

	onCheckUpdatedGrd02(e, colName) {
      this.InputProcess(e.data, colName);
    },

    InputProcess(item, col) {
      let dTOTAL_WEIGHT = 0;
      let dDELI_CBM = 0;

      if (col == "BALANCE_QTY") {
        dTOTAL_WEIGHT = Number(item.WEIGHT_UNIT) * Number(item.BALANCE_QTY);
        dDELI_CBM = Number(item.UNIT_CBM) * Number(item.BALANCE_QTY);
        item.BAL_TOTAL_WEIGHT = dTOTAL_WEIGHT;
        item.DELI_CBM = dDELI_CBM;
      }
      else if (col == "UNIT_CBM") {
        dDELI_CBM = Number(item.UNIT_CBM) * Number(item.BALANCE_QTY);
        item.DELI_CBM = dDELI_CBM;
      }
    },

    onClickButton(obj) {
      switch (obj) {
        case 'btnSearch':
          this.$refs.grdFreeItemSearch.loadData();
          break;
        case 'btnSelectItemStock':
          var arrRowSelected = this.$refs.grdFreeItemSearch.getSelectRowsData();
          for (var i = 0; i < arrRowSelected.length; i++) {
            this.onAddGrd1(arrRowSelected[i]);
          }
          break;
        case 'btnGetItemStock':
          this.callBackData(this.$refs.grdFreeItemSelect.getDataSource());
          break;
        case 'btnRemoveItemStock':
          this.$refs.grdFreeItemSelect.deleteRows();
          break;
      }
    },
    onRowDblClickGrd1(_even) {
      this.onAddGrd1(_even.data);
    },

    onAddGrd1(entry) {
      let idx = this.$refs.grdFreeItemSelect.getDataSource().findIndex((d) => d["PK"] == entry.PK);
      if (idx >= 0) {
        this.$refs.alertDialog.showAlert("warning", "warning", this.$t("duplicate_data"));
      } else {
		this.$refs.grdFreeItemSelect.addRowStruct(entry);
		this.txtQty3 += Number(entry.BALANCE_QTY);
				// let arr1 = this.$refs.grdSearch1.getDataSource()
				
				// if(this.modelSearch.P_ITEM_PK) {
				// 	obj.P_COUNT = entry.P_COUNT>this.txtQty1?this.txtQty1:entry.P_COUNT 
				// 	this.txtQty3 += Number(entry.P_COUNT>this.txtQty1?this.txtQty1:entry.P_COUNT)
				// } else {
				// 	obj.P_COUNT = entry.P_COUNT
				// 	this.txtQty1 += Number(entry.P_COUNT)
				// 	this.txtQty3 += Number(entry.P_COUNT)
				// }	
      }
    },

    onRowDblClickGrd2(_event) {
      this.$refs.grdFreeItemSelect.deleteRows();
			setTimeout(() => {
				let arr1 = this.$refs.grdFreeItemSelect.getDataSource()
				this.txtQty3 = 0
				if(arr1.length>0){
					arr1.forEach(ee1 => {
						//this.txtQty3 += Number(ee1.QTY)
						this.txtQty3 += Number(entry.BALANCE_QTY);
					});
				}
			}, 250);
			
    },
    getPositionRow(_Grid, _data) {
      var rowIdx = -1;
      if (_Grid == "GRID_SEARCH") {
        rowIdx = this.$refs.grdFreeItemSearch.instance.getRowIndexByKey(_data);
      } else if (_Grid == "GRID_SELECTED") {
        rowIdx = this.$refs.grdFreeItemSelect.instance.getRowIndexByKey(_data);
      }
      return rowIdx;
    },
    objRowSelected(rowData) {
      let rowSelected = {};
      let lstColumn = Object.keys(rowData);
      for (let i = 0; i < lstColumn.length; i++) {
        rowSelected[lstColumn[i]] = rowData[lstColumn[i]];
      }
      return rowSelected;
    },
    isExists_old(rowSelected) {
      let rowIdx = this.getPositionRow('GRID_SELECTED', rowSelected);
      if (rowIdx != -1) {
        this.$refs.alertDialog.showAlert("error", "Error", "DUPLICATE_DATA");
        return true;
      }
      return false;
    },
    setColorRow(isMarked, idx) {
      if (isMarked) {
        this.$refs.grdFreeItemSearch.instance.getRowElement(idx)[0].style.backgroundColor = "#ff5252";
      } else {
        this.$refs.grdFreeItemSearch.instance.getRowElement(idx)[0].style.backgroundColor = "";
      }
    },

    hasValueContain(value) {
      if (!this._hasValue(value)) {
        return "";
      }
      return value;
    },
    callBackData(_data) {
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
      //this.dataGrid1 = [];
      //this.dataGrid2 = [];
    },
    async LG_LST_FREEITEM_DIALOG(_param) {
      const dso = {
        type: 'list',
        selpro: 'LG_LST_FREEITEM_DIALOG',
        para: _param
      }
      switch (_param[0]) {
        case 'ITEMGRP':
          this.dataList.lstItemGrp = await this._dsoCall(dso, 'select', false);
          this.dataList.lstItemGrp.unshift({ CODEKEY: "", CODEDESC: "All" });
          if (this.dataList.lstItemGrp.length > 0) {
            this.gw_ItemGrp_PK.value = this.dataList.lstItemGrp[0].CODEKEY;
          }
          break;
      }
    },
  }
}
</script>
