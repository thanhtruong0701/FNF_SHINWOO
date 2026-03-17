<template>
	<v-container fluid class="pa-2" v-resize="onResize">
		<v-row dense>
			<v-col md="2">
				<BaseDatePicker :label="$t('ord_date')" v-model="modelMaster.ORDER_DT" today readonly />
			</v-col>
			<v-col md="2">
				<BaseInput :label="$t('get_m_order')" v-model="modelMaster.SLIP_NO" @dblClick="onGetMasterOrder()">
					<template v-slot:append>
						<v-tooltip bottom>
							<template v-slot:activator="{ on }">
								<v-icon v-on="on" :color="currentTheme" @click="onGetMasterOrder()">mdi-window-restore</v-icon>
							</template>
						</v-tooltip>
					</template>
				</BaseInput>
			</v-col>
			<v-col md="3">
				<div class="d-flex justify-center">
					<BaseButton icon_type="process" :btn_text="$t('edit_order')" :disabled="isProcessing" @onclick="onEditOrder()" />
					<BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="isProcessing" @onclick="onConfirmOrder()" />
					<BaseButton icon_type="update" :btn_text="$t('update')" :disabled="isProcessing" @onclick="OnSave('MASTER')" />
				</div>
			</v-col>
		</v-row>
		<v-row dense>
			<v-col md="12">
				<BaseTabs @tabchanged="onChangeTab" ref="tabs">
					<BaseTab eager :name="$t('delivery')">
						<v-row dense>
							<v-col md="6">
								<BaseInput :label="$t('deli_to')" v-model="modelMaster.DELI_TO_NAME" @dblClick="onShowDeliTo()" readonly>
									<template v-slot:append>
										<v-tooltip bottom>
											<template v-slot:activator="{ on }">
												<v-icon v-on="on" :color="currentTheme" @click="onShowDeliTo()">mdi-window-restore</v-icon>
											</template>
										</v-tooltip>
									</template>
								</BaseInput>
							</v-col>
							<v-col md="6">
								<BaseInput :label="$t('bill_to')" v-model="modelMaster.BILL_TO_NAME" @dblClick="onShowBillTo()" readonly>
									<template v-slot:append>
										<v-tooltip bottom>
											<template v-slot:activator="{ on }">
												<v-icon v-on="on" :color="currentTheme" @click="onShowBillTo()">mdi-window-restore</v-icon>
											</template>
										</v-tooltip>
									</template>
								</BaseInput>
							</v-col>
						</v-row>
						<v-row dense>
							<v-col md="4">
								<BaseSelect @iconclick="onClickLabel('deli_method')" :label="$t('deli_method')" v-model="modelMaster.DELI_METHOD" :lstData="dataList.DELI_METHOD" item-text="NAME" item-value="CODE" :icon="true" disableSearch />
							</v-col>
							<v-col md="4">
								<BaseSelect @iconclick="onClickLabel('deli_term')" :label="$t('deli_term')" v-model="modelMaster.DELI_TERM" :lstData="dataList.DELI_TERM" item-text="NAME" item-value="CODE" :icon="true" disableSearch />
							</v-col>
							<v-col md="4">
								<BaseInput :label="$t('deli_loc')" v-model="modelMaster.DELI_LOC" @dblClick="onShowDeliLoc()" readonly>
									<template v-slot:append>
										<v-tooltip bottom>
											<template v-slot:activator="{ on }">
												<v-icon v-on="on" :color="currentTheme" @click="onShowBillTo()">mdi-window-restore</v-icon>
											</template>
										</v-tooltip>
									</template>
								</BaseInput>
							</v-col>
						</v-row>
						<v-row dense>
							<v-col md="4">
								<BaseSelect @iconclick="onClickLabel('ex_nation')" :label="$t('ex_nation')" v-model="modelMaster.EX_NATION" :lstData="dataList.EX_NATION" item-text="NAME" item-value="CODE" :icon="true" disableSearch />
							</v-col>
							<v-col md="4">
								<BaseSelect @iconclick="onClickLabel('dest_nation')" :label="$t('dest_nation')" v-model="modelMaster.DEST_NATION" :lstData="dataList.DEST_NATION" item-text="NAME" item-value="CODE" :icon="true" disableSearch />
							</v-col>
							<v-col md="4">
								<BaseInput :label="$t('po_num')" v-model="modelMaster.PO_NO" @keyPressEnter="onClick01('search')" />
							</v-col>
						</v-row>
						<v-row dense>
							<v-col md="4">
								<BaseSelect @iconclick="onClickLabel('ex_port')" :label="$t('ex_port')" v-model="modelMaster.EX_PORT" :lstData="dataList.EX_PORT" item-text="NAME" item-value="CODE" :icon="true" disableSearch />
							</v-col>
						</v-row>
						<v-row dense></v-row>
					</BaseTab>
					<BaseTab eager :name="$t('sales_term')">
						
					</BaseTab>
					<BaseTab eager :name="$t('extension_info')">
						
					</BaseTab>
					<BaseTab eager :name="$t('remark')">
						
					</BaseTab>
				</BaseTabs>
			</v-col>
		</v-row>
		<v-row dense>

		</v-row>
		<!-- <GetMstOrder ref="refGetMOrder" @callBackData="onReceiveMOrder"></GetMstOrder> -->
	</v-container>
</template>

<script>
// import 
export default {
	layout: "default",
  middleware: "user",

  components: {
		// GetMstOrder: GetMstOrder,
	},

  data: () => ({
		dtOrderDate:"",
		txtSoNo:"",
		dataList:{
			DELI_METHOD:[],
			DELI_TERM:[],
		},
		modelMaster:{
			_rowstatus:"",
			PK:"",
			TLG_CO_SALEORDER_M_PK:"",
			ORDER_DT:"",
			SLIP_NO:"",
			TLG_IT_STITEM_PK:"",
			ITEM_CODE:"",
			ITEM_NAME:"",
			BILL_TO_PK:"",
			BILL_TO_ID:"",
			BILL_TO_NAME:"",
			DELI_TO_PK:"",
			DELI_TO_ID:"",
			DELI_TO_NAME:"",
			DELI_METHOD:"",
			DELI_TERM:"",
			DELI_LOC_PK:"",
			DELI_LOC:"",
			EX_NATION:"",
			DEST_NATION:"",
			PO_NO:"",
			EX_PORT:"",
			DEST_PORT:"",
			PO_DATE:"",
			ORDER_TYPE:"",
			PRICE_TYPE:"",
			PAY_FORM:"",
			PAY_TERM:"",
			EMP_PK:"",
			EMP_ID:"",
			EMP_NM:"",
			ORD_AMT:"",
			TAX_AMT:"",
			TOTAL_AMT:"",
			TAX_RATE:"",
			CCY_UNIT:"",
			EXCHANGE_RATE:"",
			SALE_REP:"",
			BUY_REP:"",
			ORD_PRIORITY:"",
			SALE_TYPE:"",
			STOCK_TYPE:"",
			DESCRIPTION:"",
			ATT01:"",
			ATT02:"",
			CONTRACT_NO:"",
			CONTRACT_DATE:"",
			ATT05:"",
			ATT06:"",
			ATT07:"",
			ATT08:"",
			ATT09:"",
			ATT10:"",
			ATT11:"",
			ATT12:"",
			ETD:"",
			ETA:"",
			DISCOUNT_AMOUNT:"",
			DISCOUNT_RATE:"",
			PRODUCTION_MARKS:"",
			MARKING_MARKS:"",
			FINISHING_MARKS:"",
			PACKING_MARKS:"",
			SHIPPING_MARKS:"",
			TLG_PR_FACTORY_PK:"",
		},
  }),
	computed: {
		user() {
      return this.$store.getters["auth/user"];
    },
	},
	watch: {},
	async created() {},
	async mounted() {},
	methods: {
		onClickLabel(key){
			switch (key) {
				case 'ex_port':
					break;
				case 'dest_nation':
					break;
				case 'ex_nation':
					break;
				case 'deli_method':
					break;
				case 'deli_term':
					break;
			
				default:
					break;
			}
		},
		onShowDeliLoc(){},
		onShowBillTo(){},
		onShowDeliTo(){},
		onChangeTab(key){},
		async onUpdMaster(action){
			this.modelMaster._rowstatus = action.toString().toUpperCase()
			const dso = {
        type: "control",
        selpro: "LG_SEL_2013010_1_NOCACHE",
        updpro: "LG_UPD_2013010_1",
        para: [this.modelMaster.PK],
        elname: [ "_rowstatus", "PK", "TLG_CO_SALEORDER_M_PK", "ORDER_DT", "SLIP_NO", "TLG_IT_STITEM_PK", "ITEM_CODE", "ITEM_NAME", "BILL_TO_PK", "BILL_TO_ID", "BILL_TO_NAME", "DELI_TO_PK", "DELI_TO_ID", "DELI_TO_NAME", "DELI_METHOD", "DELI_TERM", "DELI_LOC_PK", "DELI_LOC", "EX_NATION", "DEST_NATION", "PO_NO", "EX_PORT", "DEST_PORT", "PO_DATE", "ORDER_TYPE", "PRICE_TYPE", "PAY_FORM", "PAY_TERM", "EMP_PK", "EMP_ID", "EMP_NM", "ORD_AMT", "TAX_AMT", "TOTAL_AMT", "TAX_RATE", "CCY_UNIT", "EXCHANGE_RATE", "SALE_REP", "BUY_REP", "ORD_PRIORITY", "SALE_TYPE", "STOCK_TYPE", "DESCRIPTION", "ATT01", "ATT02", "CONTRACT_NO", "CONTRACT_DATE", "ATT05", "ATT06", "ATT07", "ATT08", "ATT09", "ATT10", "ATT11", "ATT12", "ETD", "ETA", "DISCOUNT_AMOUNT", "DISCOUNT_RATE", "PRODUCTION_MARKS", "MARKING_MARKS", "FINISHING_MARKS", "PACKING_MARKS", "SHIPPING_MARKS", "TLG_PR_FACTORY_PK", ],
        data: this.modelMaster,
      };
      const row = await this._dsoCall(dso, action, false);
		},
		onReceiveMOrder(data){
			if(data){
				this.txtSOMasterPK = ''
				this.txtMasterPK = ''
				this.$refs.grdService.Clear()
				this.$refs.grdDetail.Clear()
				this.txtSoNo = data.OBJ02
				this.dtOrderDate = data.OBJ03
				if (data.OBJ04 == '2') //de revision nhung chua confirm
				{
					this.txtMasterPK = data.OBJ01
					this.txtSOMasterPK = data.OBJ05
					this.onUpdMaster('select')
				}
				else {
					this.txtSOMasterPK = data.OBJ05
				}
			}
		},
		onGetMasterOrder(){
			this.$refs.refGetMOrder.dialogIsShow = true
		},
		onEditOrder(){},
		onConfirmOrder(){},
		OnSave(key){
			switch (key) {
				case 'MASTER':
					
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