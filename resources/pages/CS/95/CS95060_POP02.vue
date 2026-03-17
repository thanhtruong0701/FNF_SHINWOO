<template>
	<v-dialog id="truck_delivery_entry" max-width="1600" v-model="dialogIsShow">
		<v-card>
			<v-card-title class="headline primary-gradient white--text py-2">{{ $t('get_item_from_req_deli') }}
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-text class="pa-0">
				<v-container fluid class="px-0 pt-0" v-resize="onResize">
					<v-row no-gutters>
						<v-col md="12">
							<v-card class="pa-2 py-0 rounded" outlined tile>
								<v-row class="pt-1" align="center" justify="space-between">
									<v-col md="4" class="pt-2">
										<BaseSelect :label="$t('company')" v-model="fCOMPANY_PK" :lstData="lstCompany" item-text="TEXT" item-value="PK" />
									</v-col>
									<v-col md="2" class="pt-2">
										<BaseSelect :label="$t('biz_center')" v-model="fBIZCENTER_PK" :lstData="lstBiz" item-text="TEXT" item-value="PK" />
									</v-col>
									<v-col md="2" class="pt-2" align="center">
									</v-col>
									<v-col md="4" class="pt-2" align="right" justify="space-between">
										<v-row justify="end" class="mr-1">
											<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="masterSearch()" />
										</v-row>
									</v-col>
								</v-row>
								<v-row class="pt-0" align="center" justify="space-between">
									<v-col md="2" class="pt-0">
										<BaseInput v-model="fSLIP_NO" :label="$t('slip_no')" @keyPressEnter="masterSearch()" />
									</v-col>
									<v-col md="1" class="pt-0">
										<BaseDatePicker :label="$t('slip_date_from')" v-model="fSLIP_DATE_FROM" default />
									</v-col>
									<v-col md="1" class="pt-0">
										<BaseDatePicker :label="$t('slip_date_to')" v-model="fSLIP_DATE_TO" default />
									</v-col>
									<v-col md="2" class="pt-0">
										<BaseInput v-model="fREMARK" :label="$t('remark')" @keyPressEnter="masterSearch()" />
									</v-col>
									<v-col md="2" class="pt-0">
										<BaseInput v-model="fSTORE" :label="$t('store')" @keyPressEnter="masterSearch()" />
									</v-col>
									<v-col md="2" class="pt-0" align="right" justify="space-between">
										<BaseInput v-model="fITEM_SEARCH" :label="$t('item')" @keyPressEnter="masterSearch()" />
									</v-col>
									<v-col md="1" class="pt-0">
										<BaseSelect :label="$t('DELI_STATUS')" v-model="fDELI_STATUS" :lstData="lstDeliStatus" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
									</v-col>
									<v-col md="1" class="pt-0">
										<BaseSelect :label="$t('slip_satus')" v-model="fSLIP_STATUS" :lstData="lstSlipStatus" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
									</v-col>
								</v-row>
							</v-card>
				
							<v-row class="pt-1" align="center" justify="space-between">
								<v-col md="12" class="pt-0">
									<DataGridView ref="grdMaster" :header="header1" sel_procedure="CW_SEL_CS95060_20_1_NOCACHE" upd_procedure="CW_SEL_CS95060_20_1_NOCACHE" :filter_paras="filterPara1" :update_paras="[ 'PK', ]" :max_height="limitHeight" @cellClick="onCellClick1" select_mode="Single"/>
								</v-col>
							</v-row>
							<v-row class="pt-1">
								<v-row justify="end" class="mr-1">
									<BaseButton icon_type="select" :btn_text="$t('select')" :disabled="isProcessing" @onclick="onSelectRows()" />
								</v-row>
							</v-row>
							<v-row class="pt-1" align="center" justify="space-between">
								<v-col md="12" class="pt-0">
									<DataGridView ref="grdDetail" :header="header2" sel_procedure="CW_SEL_CS95060_20_2_NOCACHE" upd_procedure="CW_SEL_CS95060_20_2_NOCACHE" :filter_paras="filterPara2" :update_paras="[ 'PK', ]" :max_height="limitHeight" select_mode="Multiple"/>
								</v-col>
							</v-row>
						</v-col>
					</v-row>
				</v-container>
			</v-card-text>
		</v-card>
	</v-dialog>
	
	</template>
	
	<script>
	
	export default {
		layout: "default",
		middleware: "user",
		components: {
		},
		data: () => ({
			dialogIsShow:false,
			header1: [],
			header2: [],
	
			lstCompany: [],
			lstBiz: [],
			lstSlipStatus: [],
	
			lstStorageType: [],
			lstDeliStatus: [],
	
			fCOMPANY_PK: null,
			fBIZCENTER_PK: null,
			fSLIP_DATE_FROM: null,
			fSLIP_DATE_TO: null,
			fSLIP_NO: null,
			fCONSIGNOR: null,
			fDRIVE_NAME: null,
			fTO_LOCATION: null,
			fRO_NO_DETAIL: null,
			fTRUCK_NO: null,
			fREMARK: null,
			fStatus: null,
			fSLIP_STATUS: null,
			fDELI_STATUS: null,
	
			fSTORE: null,
			fDO_NO: null,
			fDO_DATE_FROM: null,
			fDO_DATE_TO: null,
			fITEM_SEARCH: null,
			fRO_NO: null,
	
			lstBiz2: [],
	
			f_num1: 0,
			f_num3: 0,
			f_num2: 0,
			f_num4: 0,
			f_num5: 0,
			f_num6: 0,
			modelMaster01: {
				PK: "",
				STORE_PK: "",
			}
		}),
	
		computed: {
			filterPara2() {
				return [ this.modelMaster01.PK, this.modelMaster01.STORE_PK ]
			},
			filterPara1() {
				return [ this.fCOMPANY_PK, this.fBIZCENTER_PK, this.fSLIP_NO, this.fSLIP_DATE_FROM, this.fSLIP_DATE_TO, this.fDELI_STATUS, this.fSLIP_STATUS, this.fTRUCK_NO, this.fDRIVE_NAME, this.fREMARK, this.fDO_NO, this.fDO_DATE_FROM, this.fDO_DATE_TO, this.fCONSIGNOR, this.fSTORE, this.fITEM_SEARCH, this.fRO_NO ]
			},
			user() {
				return this.$store.getters["auth/user"];
			},
			limitHeight() {
				return this.windowHeight * 0.27;
			},
			cwCommonParam() {
				return {
					...this.$store.getters["auth/cwCommonParam"]
				}
			}
		},
		created() {
			this.loadCommentCode();
			this.f_num1 = this.cwCommonParam.CW_F_NUM1;
			this.f_num2 = this.cwCommonParam.CW_F_NUM2;
			this.f_num3 = this.cwCommonParam.CW_F_NUM3;
			this.f_num4 = this.cwCommonParam.CW_F_NUM4;
			this.f_num5 = this.cwCommonParam.CW_F_NUM5;
			this.f_num6 = this.cwCommonParam.CW_F_NUM6;
		},
	
		mounted() {
	
		},
	
		watch: {
			fCOMPANY_PK(val) {
				this.loadBizCenterSearch();
			},
		},
	
		methods: {
			onSelectRows(){
				let arr01 = this.$refs.grdDetail.getSelectRowsData()
				if(arr01.length>0) {
					this.$emit("callBackData", arr01)
					this.dialogIsShow = false
				}
				else this.showNotification("warning",this.$t("please_choose_item_to_get!"),3000)
			},
			onCellClick1(row){
				this.modelMaster01.PK = row.data.PK
				this.$refs.grdDetail.loadData()
			},
			initHeader() {
				this.header2 = [ 
					{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, },       
					{ dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
					{ dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },  
					{ dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.f_num2, summaryType: 'sum'  },
					{ dataField: 'UNIT_CBM', caption: this.$t('unit_cbm'), allowEditing: false, formatFloat: this.f_num6 },
					{ dataField: 'DELI_CBM', caption: this.$t('deli_cbm'), allowEditing: false, formatFloat: this.f_num6, summaryType: 'sum'  },
					{ dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true, bgColor: 'yellow'},
					{ dataField: 'TLG_WMS_TD_REQ_M_PK', caption: this.$t('tlg_do_di_m_pk'), visible: false, },        
					{ dataField: 'TLG_WMS_TD_STORE_PK', caption: 'tlg_ro_d_pk', visible: false, },   
					{ dataField: 'TLG_IT_ITEM_PK', caption: this.$t('tlg_it_item_pk'), visible: false, },
					{ dataField: 'TLG_WMS_TD_REQ_D_PK', caption: this.$t('pk'), visible: false, }, 
					{ dataField: 'ORD_SLIP_NO', caption: this.$t('ord_slip_no'), visible: false, }, 
				]
				this.header1 = [ 
					{ dataField: 'SLIP_DATE', caption: this.$t('slip_date'), allowEditing: false, dataType: 'date' },
					{ dataField: 'SLIP_NO', caption: this.$t('slip_no'), allowEditing: false },
					{ dataField: 'SLIP_STATUS', caption: this.$t('slip_status'), allowEditing: false, lookup: { dataSource: this.lstSlipStatus, displayExpr: 'NAME', valueExpr: 'CODE', }, },
					{ dataField: 'DELI_STATUS', caption: this.$t('deli_status'), allowEditing: false, lookup: { dataSource: this.lstDeliStatus, displayExpr: 'NAME', valueExpr: 'CODE', }, },
					{ dataField: 'QTY', caption: this.$t('qty'), allowEditing: true, formatFloat: this.f_num2, },
					{ dataField: 'DELI_CBM', caption: this.$t('deli_cbm'), allowEditing: false, formatFloat: this.f_num6, },
					{ dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: false, },
					{ dataField: 'CRT_BY', caption: this.$t('create_by'), allowEditing: false },
					{ dataField: 'CONFIRM_BY', caption: this.$t('confirm_by'), allowEditing: false },
					{ dataField: 'PK', caption: this.$t('pk'), visible: false, }, 
				]
			},
	
			async loadCommentCode() {
				this.isProcessing = true;
				let param = [this.user.PK];
				const dso = {
					type: "list",
					selpro: "SYS_SEL_LIST_COMPANY",
					para: param,
				};
				this.lstCompany = await this._dsoCall(dso, "select", false);
				let lstCommoncode = await this._getCommonCode2(
					["CS0004", "CS0001"],
					this.user.TCO_COMPANY_PK
				);
				this.lstSlipStatus = lstCommoncode[0];
				this.lstDeliStatus = lstCommoncode[1];
				this.initHeader()
			},
			
			async loadBizCenterSearch() {
				this.isProcessing = true;
				let param = [this.fCOMPANY_PK];
				const dso = {
					type: "grid",
					selpro: "LG_SEL_WMS_BIZ",
					para: param,
				};
				this.lstBiz = await this._dsoCall(dso, "select", false);
				this.isProcessing = false;
			},

			masterSearch() {
				this.$refs.grdMaster.loadData();
			},
	
		},
	};
	</script>
	