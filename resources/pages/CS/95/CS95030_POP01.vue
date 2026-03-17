<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-dialog id="truck_delivery" max-width="1600" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('truck_delivery') }}
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-text class="pa-0">
        <v-container>
          <v-card class="pa-2 pt-0" v-show="true">
            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="4" class="pt-3">
                <BaseSelect :label="$t('company')" v-model="modelMaster01.TCO_COMPANY_PK" :lstData="lstCompany" item-text="TEXT" item-value="PK" disableSearch />
              </v-col>
              <v-col md="2" class="pt-3">
                <BaseSelect :label="$t('biz_center')" v-model="modelMaster01.TCO_BUSPLACE_PK" :lstData="lstBiz2" item-text="TEXT" item-value="PK" disableSearch />
              </v-col>
              <v-col md="1" class="pt-3" align="center">
              </v-col>
              <v-col md="5" class="pt-3" align="right" justify="space-between">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="add_new" :btn_text="$t('new')" @onclick="onClickButton('masterAddNew')" />
                  <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('masterSave01')" :disabled="(modelMaster01.SLIP_STATUS == '3')" />
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButton('masterDelete01')" :disabled="(modelMaster01.SLIP_STATUS == '3')" />
                  <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="onClickButton('masterComfirm01')" :disabled="(modelMaster01.SLIP_STATUS == '3')" />
                  <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="onClickButton('masterCancel01')" :disabled="!(modelMaster01.SLIP_STATUS == '3')" />
                </v-row>
              </v-col>
            </v-row>
            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster01.SLIP_NO" :label="$t('slip_no')" readonly>
                </BaseInput>
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseDatePicker v-model="modelMaster01.SLIP_DATE" :label="$t('slip_date')" default />
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseSelect :label="$t('slip_status')" v-model="modelMaster01.SLIP_STATUS" :lstData="lstSlipStatus" item-text="NAME" item-value="CODE" readonly />
              </v-col>

              <v-col md="2" class="pt-0">
                <BaseSelect :label="$t('truck_type')" v-model="modelMaster01.TLG_WMS_TD_TRUCK_TYPE_PK" :lstData="lstTruckType" item-text="TEXT" item-value="PK" :readonly="itemsCount > 0" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster01.TRUCK_NO" :label="$t('truck_no')" />
              </v-col>

              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster01.DRIVER_NAME" :label="$t('driver_name')" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster01.CONTACT_NO" :label="$t('contact_no')" />
              </v-col>
            </v-row>
            <v-row class="pt-0" align="center" justify="space-between">
              <v-col md="3" class="pt-0">
                <BaseInput v-model="modelMaster01.TRUCK_COMMENT" :label="$t('truck_comment')" />
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseSelect :label="$t('trans_fee_yn')" v-model="modelMaster01.FEE_YN" :lstData="lstYesNo" item-text="NAME" item-value="CODE" disableSearch />
              </v-col>
              <v-col md="4" class="pt-0">
                <BaseInput v-model="modelMaster01.DESCRIPTION" :label="$t('remark')" />
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster01.TLG_WMS_VENDOR_NM" :label="$t('vendor')" readonly>
                  <template v-slot:append>
                    <BaseButton icon_type="reset" onlyIcon :disabled="false" @onclick="onClearVendor()" />
                    <BaseButton icon_type="find" onlyIcon :disabled="false" @onclick="onClick01('vendor')" />
                  </template>
                </BaseInput>
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelMaster01.CREATE_BY" :label="$t('created_by')" readonly />
              </v-col>
            </v-row>
            <v-row dense>
              <BaseTabs @tabchanged="onChangeTab" ref="tabs">
                <BaseTab :name="$t('delivery_detail')">
                  <v-row v-show="selectedIndex01 == 0" class="pt-0">
                    <v-col md="3" class="pt-0" align="right" justify="space-between">
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <BaseSelect :label="$t('columns_set')" v-model="modelSet.lstColumns" :lstData="dataList.lstColumns" item-text="NAME" item-value="CODE" disableSearch />
                    </v-col>
                    <v-col md="2" class="pt-0">
											<BaseInput :label="$t('item_services')" v-model="modelSet.P_TCS_ITEM_NM" @dblClick="onPopItemSvc()" v-show="chk1==6" readonly>
												<template v-slot:append>
													<v-tooltip bottom>
														<template v-slot:activator="{ on }">
															<v-icon v-on="on" :color="currentTheme" @click="onPopItemSvc()">mdi-window-restore</v-icon>
														</template>
													</v-tooltip>
													<v-tooltip bottom>
														<template v-slot:activator="{ on }">
															<v-icon v-on="on" color="error" @click="onReset1()">mdi-eraser</v-icon>
														</template>
													</v-tooltip>
												</template>
											</BaseInput>
											<BaseInput :label="$t('trip')" v-model="modelSet.P_TRIP" @keyPressEnter="onClickButton('btnSearch')" v-show="chk1==5"/>
											<BaseInput :label="$t('truck_no')" v-model="modelSet.P_TRUCK_NO" @keyPressEnter="onClickButton('btnSearch')" v-show="chk1==1"/>
											<BaseSelect :label="$t('truck_type')" v-model="modelSet.P_TRUCK_TYPE_PK" :lstData="lstTruckType" item-text="TEXT" item-value="PK" v-show="chk1==2"/>
											<BaseSelect :label="$t('transport_name')" v-model="modelSet.P_TRANS_TCO_BUSPARTNER_PK" :lstData="lstTransportPartner" item-text="PARTNER_NAME1" item-value="PK" v-show="chk1==4"/>
											<BaseDatePicker :label="$t('apply_date')" v-model="modelSet.P_DATE_APPLY_ETA" default v-show="chk1==3"/>
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <v-row justify="end" class="mr-1">
                        <BaseButton icon_type="move_down" :btn_text="$t('set_data')" :disabled="isProcessing" @onclick="onClickButton('btnSetData1')" />
                      </v-row>
                    </v-col>
                    <v-col md="4" class="pt-0" align="right" >
                      <v-row justify="end" class="mr-1">
                        <BaseButton icon_type="find" :btn_text="$t('get_request')" @onclick="onClickButton('detailRowAddNewReq')" :disabled="!(modelMaster01.SLIP_STATUS != '3' && _hasValue(modelMaster01.PK))" />
                        <BaseButton icon_type="find" :btn_text="$t('get_do')" @onclick="onClickButton('detailRowAddNewDo')" :disabled="!(modelMaster01.SLIP_STATUS != '3' && _hasValue(modelMaster01.PK))" />
                        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('detailRowSave01')" :disabled="!(modelMaster01.SLIP_STATUS != '3' && _hasValue(modelMaster01.PK))" />
                        <BaseButton icon_type="delete" :btn_text="$t('delete_detail')" @onclick="onClickButton('detailRowDelete01')" :disabled="!(modelMaster01.SLIP_STATUS != '3' && _hasValue(modelMaster01.PK))" />
                      </v-row>
                    </v-col>
                  </v-row>
                  <v-row class="px-0 py-0" align="center" justify="space-between">
                    <v-col md="12" class="pt-0">
                      <DataGridView ref="grdDetail1" :header="header1" :filter_paras="filterPara1" sel_procedure="CW_SEL_CS95030_POP01_2_NOCACHE" upd_procedure="CW_UPD_CS95030_POP01_2" :update_paras="['PK', 'SEQ', 'TRUCK_NO_D', 'STORE_ID', 'DO_NO', 'DO_DATE', 'ITEM_CODE', 'ITEM_NAME', 'WEIGHT_UNIT', 'QTY', 'TOTAL_WEIGHT', 'UNIT_CBM', 'DELI_CBM', 'LOT_NO', 'EXPIRE_DATE', 'MANU_DATE', 'P_SIZE', 'DESCRIPTION', 'TLG_IT_ITEM_PK', 'TLG_WMS_TD_DELIVERY_M_PK', 'TLG_DO_M_PK', 'TLG_DO_D_PK', 'TLG_RO_M_PK', 'TLG_RO_D_PK', 'TCO_BUSPARTNER_PK', 'TLG_WMS_TD_ITEM_CBM_PK', 'TLG_WMS_TD_STORE_PK', 'TLG_WMS_TD_REQ_M_PK', 'TLG_WMS_TD_REQ_D_PK' , 'TRIP' , 'ETA' , 'ETD' ,'TLG_WMS_TD_TRUCK_TYPE_PK','TRANS_TCO_BUSPARTNER_PK','TCS_ITEM_PK' ]" :max_height="limitHeight" @row-updated="onCheckUpdatedGrd01" @is_process="isProcessing = $event" select_mode="MultipleHideBox" @onAfterLoadData="onAfterLoadData3" />
                    </v-col>
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('print_delivery_note')">
									<v-row dense>
										<v-col  md="1">
											<div class="d-flex justify-end" >
												<BaseButton icon_type="delete" :btn_text="$t('delete_store')" :disabled="isProcessing||TLG_WMS_TD_STORE_PK == null" @onclick="onClick01('delete_store_detail')" v-show="modelMaster01.SLIP_STATUS==1"/>
											</div>
										</v-col>
										<v-col offset-md="3" md="1" class="pt-0" >
                      <BaseSelect :label="$t('columns_set')" v-model="modelSet.lstColumns" :lstData="dataList.lstColumns" item-text="NAME" item-value="CODE" disableSearch v-show="modelMaster01.SLIP_STATUS==1"/>
                    </v-col>
                    <v-col md="2" class="pt-0">
											<div v-show="modelMaster01.SLIP_STATUS==1">
												<BaseInput v-model="modelSet.P_TRIP" :label="$t('trip')" @keyPressEnter="onClickButton('btnSearch')" v-show="chk1==5"/>
												<BaseInput v-model="modelSet.P_TRUCK_NO" :label="$t('truck_no')" @keyPressEnter="onClickButton('btnSearch')" v-show="chk1==1"/>
												<BaseSelect :label="$t('transport_name')" v-model="modelSet.P_TRANS_TCO_BUSPARTNER_PK" :lstData="lstTransportPartner" item-text="PARTNER_NAME1" item-value="PK" v-show="chk1==4"/>
												<BaseSelect :label="$t('TLG_WMS_TD_TRUCK_TYPE_PKetail')" v-model="modelSet.P_TRUCK_TYPE_PK" :lstData="lstTruckType" item-text="TEXT" item-value="PK" v-show="chk1==2"/>
												<BaseDatePicker :label="$t('apply_date')" v-model="modelSet.P_DATE_APPLY_ETA" default v-show="chk1==3" />
											</div>
                    </v-col>
                    <v-col md="2" class="pt-0">
                      <v-row justify="end" class="mr-1" v-show="modelMaster01.SLIP_STATUS==1">
                        <BaseButton icon_type="move_down" :btn_text="$t('set_data')" :disabled="isProcessing" @onclick="onClickButton('upd_truck_no')" />
												<BaseButton icon_type="delete" :btn_text="$t('delete_detail')" :disabled="isProcessing||TLG_WMS_TD_STORE_PK == null" @onclick="onClick01('delete_detail')" />
                      </v-row>
                    </v-col>
										<v-col md="1" class="pt-0">
											<BaseSelect :label="$t('type_report')" v-model="itemTypeReport1" :lstData="lstTypeReport1" item-text="NAME" item-value="CODE" disableSearch />
										</v-col>
										<v-col  md="2">
											<div class="d-flex justify-end">
												<BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing||TLG_WMS_TD_STORE_PK == null" @onclick="onReport2('xlsx')" />
												<BaseButton icon_type="pdf" :btn_text="$t('pdf')" :disabled="isProcessing||TLG_WMS_TD_STORE_PK == null" @onclick="onReport2('pdf')" />
											</div>
										</v-col>
									</v-row>
                  <v-row class="px-0 py-0" align="center" justify="space-between">
                    <v-col md="4" class="pt-0">
                      <DataGridView ref="grdDetail2" :header="header2" :filter_paras="filterPara2" sel_procedure="CW_SEL_CS95030_10_1_NOCACHE" upd_procedure="" :update_paras="[ ]" :max_height="limitHeight" select_mode="Single" @cellClick="onCellClickgrdDetail2" @onAfterLoadData="onAfterLoadData1" />
                    </v-col>
                    <v-col md="8" class="pt-0">
                      <DataGridView ref="grdDetail3" :header="header3" :filter_paras="filterPara3" sel_procedure="CW_SEL_CS95030_10_2_NOCACHE" upd_procedure="CW_UPD_CS95030_POP01_3" :update_paras="[ 'PK','TRUCK_NO_D','TLG_WMS_TD_TRUCK_TYPE_PK','TRIP','TRANS_TCO_BUSPARTNER_PK' ]" :max_height="limitHeight" @onAfterLoadData="onAfterLoadData2" select_mode="Multiple" />
                    </v-col>
                  </v-row>
                </BaseTab>
              </BaseTabs>
            </v-row>
          </v-card>
        </v-container>
      </v-card-text>
    </v-card>
  </v-dialog>
  <AlertDialog ref="alertDialog" />
  <confirm-dialog ref="confirmDialogAll" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <confirm-dialog ref="confirmDeleteStore" @onConfirm="onClick01('cfg_del_store_detail')"></confirm-dialog>
  <confirm-dialog ref="confirmDeleteDetail" @onConfirm="onClick01('cfg_del_detail')"></confirm-dialog>
  <confirm-dialog ref="confirmUpdTruckNo" @onConfirm="onClickButton('btnSetData2')"></confirm-dialog>
  <partner-dialog ref="refConsignorDialog" @callBackData="callBackData" />
  <employee-dialog ref="refEmployeeDialog" @callBackData="callBackData"></employee-dialog>
  <PopGetDODialog ref="refPopGetDODialog" @callBackData="callBackDOItem" />
  <PopGetReqDialog ref="refPopGetReqDialog" @callBackData="callBackReqDialog" />
	<free-item2-dialog ref="refItemService" @callBackData="callBackFreeItem2" ></free-item2-dialog>
  <DynamicDialog ref="refDynamicDialog" :companyPK="user.TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="receiveData01" :dialogKey="dialogKey" :multiSelectMode="multiSelectMode"></DynamicDialog>
</v-container>
</template>

<script>
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import PartnerDialog from '@/components/dialog/CWPartnerDialog';
import EmployeeDialog from "@/components/dialog/EmployeeDialog";
import PopGetDODialog from '@/pages/CS/95/CS95030_POP02';
import FreeItem2Dialog from  '@/pages/CS/30/CS30010_POP03';
import PopGetReqDialog from '@/pages/CS/95/CS95030_POP04';
import DynamicDialog from '@/components/dialog/DynamicDialog';

export default {
  layout: "default",
  middleware: "user",

  components: {
    AlertDialog,
    ConfirmDialog,
    PartnerDialog,
    EmployeeDialog,
    PopGetDODialog,
    FreeItem2Dialog,
    PopGetReqDialog,
    DynamicDialog,
  },

  data: () => ({
		lstTransportPartner:[],
		SLIP_NO:"",
		DELI_DETAIL_NO:"",
		chk1:1,
		itemTypeReport1:"",
		lstTypeReport1:[],
		multiSelectMode: false,
    dialogKey: 0,
    moreParas: null,
    autoSearch: false,
    procedure: "",
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
    dynamicHeader: [],
    dataList: {
      lstColumns: [],
      lstPackingType1: [],
      lstYesNo2: [],
    },
    modelSet: {
      lstColumns: "",
      P_TCS_ITEM_PK: null,
    	P_TCS_ITEM_NM: "",
      P_TRANS_TCO_BUSPARTNER_PK: null,
      P_TRUCK_TYPE_PK: null,
      P_USE_YN: "",
      P_TRIP: "",
      P_TRUCK_NO: "",
      P_GROSS_WEIGHT: "",
      P_PACKING_TYPE: "",
      P_DATE_APPLY_ETA: "",
      P_REMARK: "",
    },
		TLG_WMS_TD_DELIVERY_D_PK: null,
		TLG_WMS_TD_STORE_PK: null,
    header1: [],
    header2: [],
    header3: [],
    isRefresh: 0,
    dialogIsShow: false,
    selectedIndex01: 0,
    lstCompany: [],
    lstVehicleType: [],
    lstMoveStatus: [],

    lstDockNo: [],
    lstSlipStatus: [],
    lstTruckType: [],
    lstYesNo: [],
    lstOutStatus: [],

    lstBiz2: [],

    currDate: '',

    modelMaster01: {
      _rowstatus: "",
      PK: null,
      TCO_COMPANY_PK: null,
      TCO_BUSPLACE_PK: null,
      SLIP_NO: null,
      SLIP_DATE: null,
      TLG_WMS_TD_TRUCK_TYPE_PK: null,
      DATE_IN: null,
      TIME_IN: null,
      DATE_OUT: null,
      TIME_OUT: null,
      CREATE_BY: null,
      TRUCK_NO: null,
      DRIVER_NAME: null,
      CONTACT_NO: null,
      SLIP_STATUS: '1',
      TRUCK_COMMENT: null,
      DESCRIPTION: null,
      FEE_YN: 'Y',
      TLG_WMS_VENDOR_NM: "",
      TLG_WMS_VENDOR_PK: null,
    },

    // modelSet: {
    //   STORE_ID: "",
    //   STORE_NAME: "",
    //   STORE_PK: ""
    // },

    pop2Company: null,
    pop2BizCenter: null,
    pop2SlipNo: null,
    pop2DateForm: null,
    pop2DateTo: null,
    pop2TruckNo: null,
    pop2SlipType: null,

    pop2MasterData: {
      MASTER_SLIP_PK: 0,
    },

    itemsCount: 0,
    old_mdata: {},
    objClick: "",

    f_num1: 0,
    f_num2: 0,
    f_num3: 0,
    f_num4: 0,
    f_num5: 0,
    f_num6: 0,
  }),
  created() {
		this.lstTypeReport1 = [
			{CODE:"01",NAME:"DELI-LOTTERIA"},
			{CODE:"02",NAME:"DELI-LOTTE MART"},
		]
		this.dataList.lstColumns = [
			{ CODE: "TCS_ITEM_PK", NAME: this.$t("item_services") }, 
			{ CODE: "TRANS_TCO_BUSPARTNER_PK", NAME: this.$t("transport_name") }, 
			{ CODE: "TLG_WMS_TD_TRUCK_TYPE_PK", NAME: this.$t("truck_type") }, 
			{ CODE: "TRUCK_NO_D", NAME: this.$t("truck_no") }, 
			{ CODE: "TRIP", NAME: this.$t("trip") }, 
			{ CODE: "ETA", NAME: this.$t("eta") },
			{ CODE: "ETD", NAME: this.$t("etd") },
		];
    this.lstYesNo = [
			{ CODE: "Y", NAME: this.$t("yes") }, 
			{ CODE: "N", NAME: this.$t("no") }
		];
    this.f_num1 = this.cwCommonParam.CW_F_NUM1;
    this.f_num2 = this.cwCommonParam.CW_F_NUM2;
    this.f_num3 = this.cwCommonParam.CW_F_NUM3;
    this.f_num4 = this.cwCommonParam.CW_F_NUM4;
    this.f_num5 = this.cwCommonParam.CW_F_NUM5;
    this.f_num6 = this.cwCommonParam.CW_F_NUM6;
    this.currDate = this._CurrentDate();
		this.loadData1()
  },

  computed: {
    filterPara1() {
      return [this.modelMaster01.PK]
    },
    filterPara2() {
      return [this.modelMaster01.PK]
    },
    filterPara3() {
      return [this.modelMaster01.PK,this.TLG_WMS_TD_STORE_PK]
    },
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.65;
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    }

  },

  mounted() {
		// let test1 =  this.encodeToCode128("TDCW240400019")
		// console.log('1 ',test1);
  },

  watch: {
		"modelSet.lstColumns"(val) {
			switch (val) {
				case 'TCS_ITEM_PK':
					this.chk1=6
					break;
				case 'TRANS_TCO_BUSPARTNER_PK':
					this.chk1=4
					break;
				case 'TLG_WMS_TD_TRUCK_TYPE_PK':
					this.chk1=2
					break;
				case 'TRUCK_NO_D':
					this.chk1=1
					break;
				case 'TRIP':
					this.chk1=5
					break;
				case 'ETD':
				case 'ETA':
					this.chk1=3
					break;
				default:
					break;
			}
    },
    "modelMaster01.TCO_COMPANY_PK"(val) {
      this.loadBizCenterMaster();
    },
    dialogIsShow(val) {
      if (val) {
        this.isRefresh = 0;
        if (!this._hasValue(this.modelMaster01.PK)) {
          this.masterAddNew();
        } else {
          this.$nextTick(() => {
            this.onControl01();
          });
        }
				this.initHeader();
      } else {
        this.modelMaster01.PK = "";
        this.modelSet.P_TRUCK_NO = "";
        this.modelSet.P_DATE_APPLY_ETA = "";
        this.$emit("callBackData", this.isRefresh);
      }
    },

  },

  methods: {
		callBackFreeItem2(item) {
      if (item) {
				this.modelSet.P_TCS_ITEM_NM = item.ITEM_CODE + '-' + item.ITEM_NAME
				this.modelSet.P_TCS_ITEM_PK = item.TLG_IT_ITEM_PK
      }
    },
		onReset1(){
			this.modelSet.P_TCS_ITEM_NM = ''
			this.modelSet.P_TCS_ITEM_PK = null
		},
		onPopItemSvc(){
			if (this.$refs.grdDetail1.getSelectRowsData().length<=0) {
				this.showNotification("warning",this.$t("please_choose_one_item!"),"",3000)
				return
			}
			this.$refs.refItemService.P_TCO_COMPANY_PK = this.modelMaster01.TCO_COMPANY_PK
			this.$refs.refItemService.P_TCO_BUSPLACE_PK = this.modelMaster01.TCO_BUSPLACE_PK
			this.$refs.refItemService.P_TCO_BUSPARTNER_PK = this.$refs.grdDetail1.getSelectRowsData()[0].TCO_BUSPARTNER_PK
			this.$refs.refItemService.dialogIsShow = true
		},
		async loadData1(){
			const dso1 = { type: "list", selpro: "CW_SEL_BUSPARTNER_DIALOG_V1", para: [this.modelMaster01.TCO_COMPANY_PK,"","","Y"] };
			const res1 = await this._dsoCall(dso1, "select", false);
			this.lstTransportPartner = res1
			this.initHeader();
		},
		onlyUnique(value, index, self) {
      return self.indexOf(value) === index;
    },
		async onAfterLoadData3(data){
			let arr01 = []
			data.forEach(ee1 => {
				arr01.push(ee1.STORE_NAME)
			});
			const uniqueStore = arr01.filter(this.onlyUnique)
			for (let index = 0; index < uniqueStore.length; index++) {
				const ee1 = uniqueStore[index];
				let obj = {
					
				}
			}
		},
		async onAfterLoadData2(data){
			let chk1 = false
			data.forEach(ee1 => {
				ee1._rowstatus = ""
				if(!ee1.ITEM_CODE_BC128){
					chk1 = true
					ee1.ITEM_CODE_BC128 = this.encodeToCode128(ee1.ITEM_CODE2)
					ee1._rowstatus = "u"
				}
			});
			const dso1 = {
				type: 'grid',
				selpro: 'CW_SEL_CS95030_10_2_NOCACHE',
				updpro: 'CW_UPD_CS95050_POP01_3',
				para: this.filterPara3,
				elname: ["_rowstatus","PK","ITEM_CODE_BC128"], // type array, an item is string datafield.
				data: data // type array/obj, an item is obj
			}
			const res1 = chk1 ? await this._dsoCall(dso1, 'update', false) : 0
			if(chk1) this.$refs.grdDetail3.setDataSource(res1);
		},
		onAfterLoadData1(data){
			data.forEach(ee1 => {
				ee1._rowstatus = ""
				ee1.DELI_DETAIL_NO = this.encodeToCode128(ee1.DELI_DETAIL_NO2)
				ee1.SLIP_NO = this.encodeToCode128(ee1.SLIP_NO2)
			});
			this.$refs.grdDetail2.setDataSource(data);
		},
		encodeToCode128(text, codeABC = "B") {
			var startCode = String.fromCharCode(codeABC.toUpperCase().charCodeAt() + 138);
			var stop = String.fromCharCode(206);
			text = codeABC == 'C' && this.toSetC(text) || text;
			var check = this.checkSum128(text, startCode.charCodeAt(0) - 100);
			text = text.replace(" ", String.fromCharCode(194));
			return startCode + text + check + stop;
		},
		checkSum128(data, startCode) {
			var sum = startCode;
			for (var i = 0; i < data.length; i++) {
				var code = data.charCodeAt(i);
				var value = code > 199 ? code - 100 : code - 32;
				sum += (i + 1) * (value);
			}

			var checksum = (sum % 103) + 32;
			if (checksum > 126) checksum = checksum + 68;
			return String.fromCharCode(checksum);
		},
		toSetC(text) {
			return text.match(/\d{2}/g).map((ascii, index) => {
				var codeC = Number(ascii);
				var charCode = codeC > 94 ? codeC + 100 : codeC + 32;
				return String.fromCharCode(charCode)
			}).join('');
		},
		async receiveData01(data, key){
			switch (key) {
				case 1:
					if(data){
						this.modelMaster01.TLG_WMS_VENDOR_PK = data.PK
						this.modelMaster01.TLG_WMS_VENDOR_NM = data.VEN_CD + " * "+ data.VEN_NM
					}	
					break;
			
				default:
					break;
			}
		},
		async onClick01(key){
			switch (key) {
				case 'cfg_del_detail':
					this.$refs.grdDetail3.deleteRows()
					this.$refs.grdDetail3.saveData()
					setTimeout(() => {
						this.$refs.grdDetail3.loadData()
					}, 300);
					break;
				case 'cfg_del_store_detail':
					let row1 = this.$refs.grdDetail2.getSelectRowsData()[0]
					let STORE_PK1 = row1.TLG_WMS_TD_STORE_PK
					const dso1 = { type: 'process', updpro: 'CW_PRO_CS95030_POP01_1', para: [this.modelMaster01.PK, STORE_PK1], }
					const res1 = await this._dsoCall(dso1, 'process', false)
					if(res1){
						this.$refs.grdDetail3.Clear()
						this.$refs.grdDetail2.loadData()
					}
					break;
				case 'delete_detail':
					if(this.$refs.grdDetail3.getSelectRowsData().length==0){
						this.showNotification( "warning", this.$t("please_select_one_item!"), "", 3000 );
						return
					}
					this.$refs.confirmDeleteDetail.showConfirm(this.$t("do_you_want_delete"));
					break;
				case 'delete_store_detail':
					if(this.$refs.grdDetail2.getSelectRowsData().length==0){
						this.showNotification( "warning", this.$t("please_select_one_store!"), "", 3000 );
						return
					}
					this.$refs.confirmDeleteStore.showConfirm(this.$t("do_you_want_delete"));
					break;
				case 'vendor':
						this.dynamicHeader = [
							{ dataField: "VEN_CD", caption: this.$t("vendor_nm"), }, 
							{ dataField: "VEN_NM", caption: this.$t("vendor_cd"), }, 
							{ dataField: "PK", caption: this.$t("pk"), visible: false}, 
						];
						this.dialogTitle = this.$t("select_vendor");
						this.codeLabel = this.$t("vendor_code");
						this.nameLabel = this.$t("vendor_code");
						this.procedure = "CW_SEL_CS95050_POP01_4_NOCACHE";
						this.autoSearch = true;
						this.dialogKey = 1
						this.multiSelectMode = false
						this.$refs.refDynamicDialog.dialogIsShow = true;
          break;
			
				default:
					break;
			}
		},
		onClearVendor(){
			this.modelMaster01.TLG_WMS_VENDOR_NM = ""
			this.modelMaster01.TLG_WMS_VENDOR_PK = null
		},
		async onReport2(type){
        let report_no = this.itemTypeReport1;
        let report_path = "";
        let report_name = "";
        let excel = [];
        switch(report_no) { 
          case "01": 
						report_path = "report/CS/95/rpt_CS95030_02.xlsx"; 
						report_name = "rpt_CS95030_02."+type; 
						excel = [
							{
								sheet: 1,
								insertRange: [
									{ range: "A1:E3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelMaster01.TCO_BUSPLACE_PK], imageColumns: ["COM_PIC"]},//header
									{ range: "F1:M13", proc: "CW_RPT_CS95030_02_1_NOCACHE", params: [this.TLG_WMS_TD_DELIVERY_D_PK, this.TLG_WMS_TD_STORE_PK,this.SLIP_NO]  },//master
									{ range: "J17:M19", proc: "CW_RPT_CS95030_02_3_NOCACHE", params: [this.modelMaster01.PK, this.TLG_WMS_TD_STORE_PK]  },//total amt
								],
								insertRows: [ 
									{ startRow: 16, proc: "CW_RPT_CS95030_02_2_NOCACHE", params: [this.modelMaster01.PK, this.TLG_WMS_TD_STORE_PK], } 
								],
							},
						];
						break;
          case "02": 
						report_path = "report/CS/95/rpt_CS95030_03.xlsx"; 
						report_name = "rpt_CS95030_03."+type; 
						excel = [
							{
								sheet: 1,
								insertRange: [
									{ range: "C4:C5", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelMaster01.TCO_BUSPLACE_PK], imageColumns: ["COM_PIC"]},//HEADER
									{ range: "C9:C10", proc: "CW_RPT_CS95030_03_1_NOCACHE", params: [this.TLG_WMS_TD_DELIVERY_D_PK, this.TLG_WMS_TD_STORE_PK,this.DELI_DETAIL_NO,this.SLIP_NO]  },//master LEFT
									{ range: "I1:P10", proc: "CW_RPT_CS95030_03_1_NOCACHE", params: [this.TLG_WMS_TD_DELIVERY_D_PK, this.TLG_WMS_TD_STORE_PK,this.DELI_DETAIL_NO,this.SLIP_NO]  },//master RIGHT
									{ range: "L16:M16", proc: "CW_RPT_CS95030_03_3_NOCACHE", params: [this.modelMaster01.PK, this.TLG_WMS_TD_STORE_PK]  },//TOTAL AMT
								],
								insertRows: [ 
									{ startRow: 15, proc: "CW_RPT_CS95030_03_2_NOCACHE", params: [this.modelMaster01.PK, this.TLG_WMS_TD_STORE_PK], 
										total: [
											{ column: "VEN_CD", isDisplay: false, type: "SUM", text: "VEN_CD", isMerge: true, },
											{ column: "VEN_NM", isDisplay: false, type: "SUM", text: "VEN_NM", isMerge: true, },
											{ column: "VEN_PO_NO", isDisplay: false, type: "SUM", text: "VEN_PO_NO", isMerge: true, },
											{ column: "INVOICE_NUMBER", isDisplay: false, type: "SUM", text: "INVOICE_NUMBER", isMerge: true, },
											{ column: null, isDisplay: false, type: "SUM", text: "Total", isMerge: true, isGrandTotal: true, },
										],
									} 
								],
							},
						];
						break;
          default: report_path=""; break;
        }
        if(!report_path) {
          this.showNotification( "danger", this.$t("please_select_report"), "", 4000 );
          return;
        }
        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel), convert: type  } }  );
        if(res){
          this._ExcelSaveAs(res, report_name);
        } else {
          this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
        }
		},
		onSearchAll(){},
		onCellClickgrdDetail2(row){
			this.TLG_WMS_TD_STORE_PK = row.data.TLG_WMS_TD_STORE_PK
			this.TLG_WMS_TD_DELIVERY_D_PK = row.data.TLG_WMS_TD_DELIVERY_D_PK
			this.DELI_DETAIL_NO = row.data.DELI_DETAIL_NO
			this.SLIP_NO = row.data.SLIP_NO
			this.$refs.grdDetail3.loadData()
		},
    onChangeTab(val) {
			switch (val) {
				case 1:
					this.$refs.grdDetail2.loadData()
					this.TLG_WMS_TD_STORE_PK = null
					break;
				case 2:
					this.$refs.grdDetail1.loadData()
				break
				default:
					break;
			}
    },
    initHeader() {
      this.header1 = [
        { dataField: 'PK', caption: this.$t('pk'), visible: false, },
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: true, },
        { dataField: 'PARTNER_NAME', caption: this.$t('consignor'), allowEditing: false, },  
        { dataField: 'ETA', caption: this.$t('eta'), allowEditing: true, dataType: 'date',},  
        { dataField: 'ETD', caption: this.$t('etd'), allowEditing: true, dataType: 'date',},  
        { dataField: 'TLG_WMS_TD_TRUCK_TYPE_PK', caption: this.$t('truck_type'), allowEditing: true, lookup: { dataSource: this.lstTruckType, displayExpr: "TEXT", valueExpr: "PK", }, }, 
        { dataField: 'TRUCK_NO_D', caption: this.$t('truck_no'), allowEditing: true, bgColor: 'yellow' },
        { dataField: 'TRIP', caption: this.$t('trip'), allowEditing: true, },  
        { dataField: 'TRANS_TCO_BUSPARTNER_PK', caption: this.$t('transport_vendor'), allowEditing: true,  lookup: { dataSource: this.lstTransportPartner, displayExpr: "PARTNER_NAME1", valueExpr: "PK", }, },
        { dataField: 'TCS_ITEM_NM', caption: this.$t('tcs_item_nm'), allowEditing: false, },
        { dataField: 'STORE_ID', caption: this.$t('store_id'), allowEditing: false, bgColor: 'yellow' },
        { dataField: 'STORE_NAME', caption: this.$t('store_name'), allowEditing: false, bgColor: 'yellow' },
        { dataField: 'DO_NO', caption: this.$t('do_no'), allowEditing: false, },
        { dataField: 'DO_DATE', caption: this.$t('do_date'), allowEditing: false, },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },
        { dataField: 'WEIGHT_UNIT', caption: this.$t('weight_unit'), allowEditing: false, formatFloat: this.f_num1, },
        { dataField: 'QTY', caption: this.$t('qty'), allowEditing: true, formatFloat: this.f_num2,  bgColor: 'yellow', summaryType: 'sum' },
        { dataField: 'QTY_REJECT', caption: this.$t('qty_reject'), allowEditing: false, formatFloat: this.f_num2, summaryType: 'sum' },
        { dataField: 'TOTAL_WEIGHT', caption: this.$t('total_weight'), allowEditing: false, formatFloat: this.f_num3, },
        { dataField: 'UNIT_CBM', caption: this.$t('unit_cbm'), allowEditing: true, formatFloat: this.f_num6,  bgColor: 'yellow' },
        { dataField: 'DELI_CBM', caption: this.$t('deli_cbm'), allowEditing: false, formatFloat: this.f_num6, },
        { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false, },        
        { dataField: 'EXPIRE_DATE', caption: this.$t('expire_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'MANU_DATE', caption: this.$t('manu_date'), allowEditing: false, dataType: 'date', },
        { dataField: 'P_SIZE', caption: this.$t('p_size'), allowEditing: false, },        
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true,  bgColor: 'yellow'},
        { dataField: 'RO_NO', caption: this.$t('ro_no'), allowEditing: false,visible: false },        
        { dataField: 'TLG_IT_ITEM_PK', caption: this.$t('tlg_it_item_pk'), visible: false, },
        { dataField: 'TLG_WMS_TD_DELIVERY_M_PK', caption: this.$t('tlg_do_di_m_pk'), visible: false, },
        { dataField: 'TLG_DO_M_PK', caption: 'tlg_do_m_pk', visible: false, },
        { dataField: 'TLG_DO_D_PK', caption: 'tlg_do_d_pk', visible: false, },        
        { dataField: 'TLG_RO_M_PK', caption: 'tlg_ro_m_pk', visible: false, },
        { dataField: 'TLG_RO_D_PK', caption: 'tlg_ro_d_pk', visible: false, },   
        { dataField: 'TCO_BUSPARTNER_PK', caption: 'tlg_do_d_pk', visible: false, },        
        { dataField: 'TLG_WMS_TD_ITEM_CBM_PK', caption: 'tlg_ro_m_pk', visible: false, },
        { dataField: 'TLG_WMS_TD_STORE_PK', caption: 'tlg_ro_d_pk', visible: false, },  
        { dataField: 'TLG_WMS_TD_REQ_M_PK', caption: 'TLG_WMS_TD_REQ_M_PK', visible: false, },
        { dataField: 'TLG_WMS_TD_REQ_D_PK', caption: 'TLG_WMS_TD_REQ_D_PK', visible: false, },
        { dataField: 'TCS_ITEM_PK', caption: 'TCS_ITEM_PK', visible: false, },
      ]
			this.header3 = [
        { dataField: 'PK', caption: this.$t('pk'), visible: false, },
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, },
        { dataField: 'STORE_ID', caption: this.$t('store_id'), allowEditing: false,visible: false},
				{ dataField: 'TLG_WMS_TD_TRUCK_TYPE_PK', caption: this.$t('truck_type'), allowEditing: true, lookup: { dataSource: this.lstTruckType, displayExpr: "TEXT", valueExpr: "PK", }, }, 
        { dataField: 'TRUCK_NO_D', caption: this.$t('truck_no'), allowEditing: false},
				{ dataField: 'TRIP', caption: this.$t('trip'), allowEditing: true, },  
				{ dataField: 'TRANS_TCO_BUSPARTNER_PK', caption: this.$t('transport_vendor'), allowEditing: true,  lookup: { dataSource: this.lstTransportPartner, displayExpr: "PARTNER_NAME1", valueExpr: "PK", }, },
        // { dataField: 'TCS_ITEM_NM', caption: this.$t('tcs_item_nm'), allowEditing: false, },
        { dataField: 'STORE_NAME', caption: this.$t('store_name'), allowEditing: false, visible: false},
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, },
        { dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.f_num2, summaryType: 'sum'  },
        { dataField: 'WEIGHT_UNIT', caption: this.$t('weight_unit'), allowEditing: false, formatFloat: this.f_num6 },
        { dataField: 'TOTAL_WEIGHT', caption: this.$t('total_weight'), allowEditing: false, formatFloat: this.f_num6, summaryType: 'sum'  },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true, bgColor: 'yellow'},
        { dataField: 'TLG_WMS_TD_REQ_M_PK', caption: this.$t('tlg_do_di_m_pk'), visible: false, },
        { dataField: 'TLG_WMS_TD_STORE_PK', caption: 'tlg_ro_d_pk', visible: false, },
        { dataField: 'TLG_IT_ITEM_PK', caption: this.$t('tlg_it_item_pk'), visible: false, }, 
        { dataField: 'ITEM_CODE_BC128', caption: 'item_code_bc128', visible: false, }, 
        { dataField: 'ITEM_CODE2', caption: 'item_code2', visible: false, }, 
        // { dataField: 'TCS_ITEM_PK', caption: 'TCS_ITEM_PK', visible: false, },
      ]
      this.header2 = [
        { dataField: 'STORE_ID', caption: this.$t('store_id'), allowEditing: false, width: 80,},
        { dataField: 'STORE_NAME', caption: this.$t('store_name'), allowEditing: false, width: 150, },
        { dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, formatFloat: this.f_num2  },
        { dataField: 'TLG_WMS_TD_STORE_PK', caption: 'tlg_wms_td_store_pk', visible: false, },
        { dataField: 'TLG_WMS_TD_DELIVERY_D_PK', caption: 'tlg_wms_td_delivery_d_pk', visible: false, },
        { dataField: 'DELI_DETAIL_NO2', caption: 'deli_detail_no2', visible: false, },
        { dataField: 'DELI_DETAIL_NO', caption: 'deli_detail_no', visible: false, },
      ]
    },


    onCheckUpdatedGrd01(e, colName) {
      this.InputProcess(e.data, colName);
    },

    InputProcess(item, col) {
      let dTOTAL_WEIGHT = 0;
      let dDELI_CBM = 0;

      if (col == "QTY") {
        dTOTAL_WEIGHT = Number(item.WEIGHT_UNIT) * Number(item.QTY);
        dDELI_CBM = Number(item.UNIT_CBM) * Number(item.QTY);
        item.TOTAL_WEIGHT = dTOTAL_WEIGHT;
        item.DELI_CBM = dDELI_CBM;
      } else if (col == "UNIT_CBM") {
        dDELI_CBM = Number(item.UNIT_CBM) * Number(item.QTY);
        item.DELI_CBM = dDELI_CBM;
      }
    },

    onPopup(obj) {
      this.objClick = obj;
      switch (obj) {
        case 'CUSTOMER01':
          this.$refs.refConsignorDialog.dialogIsShow = true;
          break;
        case 'CHARGER':
          this.$refs.refEmployeeDialog.multiSelectMode = false;
          this.$refs.refEmployeeDialog.dialogIsShow = true;
          break;
      }
    },
    onClearData(obj) {
      switch (obj) {
        case 'CUSTOMER01':
          this.modelMaster01.TCO_BUSPARTNER_PK = "";
          this.modelMaster01.CONSIGNOR_NM = "";
          break;
        case 'CHARGER':
          this.modelMaster02.IO_CHARGER_PK = "";
          this.modelMaster02.IO_CHARGER_NM = "";
          break;
      }

    },
    callBackData(item) {
      if (item) {
        if (this.objClick == 'CUSTOMER01') {
          this.modelMaster01.TCO_BUSPARTNER_PK = item.PK;
          this.modelMaster01.CONSIGNOR_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        }
      }
    },

    callBackDOItem(objData) {
      if (objData) {
        var objDataDetail = this.$refs.grdDetail1.getDataSource();

        objData.forEach(item => {
          var p_status = "I";
          objDataDetail.forEach((row) => {
            if (item.TLG_DO_D_PK == row.TLG_DO_D_PK && item.TLG_WMS_TD_STORE_PK == row.TLG_WMS_TD_STORE_PK) {
              p_status = "U";
              row.QTY = row.QTY + item.BALANCE;
              row._rowstatus = 'u';
            }
          });
          if (p_status == 'I') {

            let insertRow = {};
            insertRow.PK = this._uniqueID();
            insertRow.TLG_WMS_TD_DELIVERY_M_PK = this.modelMaster01.PK;
            insertRow.TLG_DO_D_PK = item.TLG_DO_D_PK;
            insertRow.TLG_DO_M_PK = item.TLG_DO_M_PK;
            insertRow.TLG_RO_M_PK = item.TLG_RO_M_PK;
            insertRow.TLG_RO_D_PK = item.TLG_RO_D_PK;
            insertRow.TCO_BUSPARTNER_PK = item.TCO_BUSPARTNER_PK;
            insertRow.TLG_WMS_TD_ITEM_CBM_PK = item.TLG_WMS_TD_ITEM_CBM_PK;
            insertRow.TLG_WMS_TD_STORE_PK = item.TLG_WMS_TD_STORE_PK;
            insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;

            insertRow.SEQ = this.$refs.grdDetail1.getDataSource().length + 1;
            insertRow.PARTNER_NAME = item.PARTNER_NAME;
            insertRow.STORE_ID = item.STORE_ID;
            insertRow.TRIP = 1;
            insertRow.DO_NO = item.DO_NO;
            insertRow.DO_DATE = item.DO_DATE;
            insertRow.CATEROGY = item.CATEROGY;
            insertRow.ITEM_CODE = item.ITEM_CODE;
            insertRow.ITEM_NAME = item.ITEM_NAME;
            insertRow.UOM = item.UOM;
            insertRow.WEIGHT_UNIT = item.WEIGHT_UNIT;
            insertRow.QTY = item.BALANCE_QTY;
            insertRow.TOTAL_WEIGHT = item.WEIGHT_UNIT * item.BALANCE_QTY;

            insertRow.UNIT_CBM = item.UNIT_CBM;
            insertRow.DELI_CBM = item.DELI_CBM;

            insertRow.LOT_NO = item.LOT_NO;
            insertRow.EXPIRE_DATE = item.EXPIRE_DATE;
            insertRow.MANU_DATE = item.MANUFACT_DATE;
            insertRow.P_SIZE = item.P_SIZE;

            insertRow.DESCRIPTION = "";
            insertRow.RO_NO = item.RO_NO;

            this.InputProcess(insertRow, 'QTY')

            this.$refs.grdDetail1.addRowStruct(insertRow);

          }

        });
      }
    },

    callBackReqDialog(objData) {
      if (objData) {

        var objDataDetail = this.$refs.grdDetail1.getDataSource();

        objData.forEach(item => {
          var p_status = "I";
          objDataDetail.forEach((row) => {
            if (item.TLG_DO_D_PK == row.TLG_DO_D_PK && item.TLG_WMS_TD_STORE_PK == row.TLG_WMS_TD_STORE_PK && item.TLG_WMS_TD_REQ_D_PK == row.TLG_WMS_TD_REQ_D_PK) {
              p_status = "U";
              row.QTY = row.QTY + item.BALANCE_QTY;
              row._rowstatus = 'u';
            }
          });
          if (p_status == 'I') {

            let insertRow = {};
            insertRow.PK = this._uniqueID();
            insertRow.TLG_WMS_TD_DELIVERY_M_PK = this.modelMaster01.PK;
            insertRow.TLG_DO_D_PK = item.TLG_DO_D_PK;
            insertRow.TLG_DO_M_PK = item.TLG_DO_M_PK;
            insertRow.TLG_RO_M_PK = item.TLG_RO_M_PK;
            insertRow.TLG_RO_D_PK = item.TLG_RO_D_PK;
            insertRow.TCO_BUSPARTNER_PK = item.TCO_BUSPARTNER_PK;
            insertRow.TLG_WMS_TD_ITEM_CBM_PK = item.TLG_WMS_TD_ITEM_CBM_PK;
            insertRow.TLG_WMS_TD_STORE_PK = item.TLG_WMS_TD_STORE_PK;
            insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
            insertRow.TLG_WMS_TD_REQ_M_PK = item.TLG_WMS_TD_REQ_M_PK;
            insertRow.TLG_WMS_TD_REQ_D_PK = item.TLG_WMS_TD_REQ_D_PK;

            insertRow.SEQ = this.$refs.grdDetail1.getDataSource().length + 1;
            insertRow.PARTNER_NAME = item.PARTNER_NAME;
            insertRow.TRIP = 1;
            insertRow.TRUCK_NO_D = item.TRUCK_NO;
            insertRow.STORE_ID = item.STORE_ID;
            insertRow.DO_NO = item.DO_NO;
            insertRow.DO_DATE = item.DO_DATE;
            insertRow.CATEROGY = item.CATEROGY;
            insertRow.ITEM_CODE = item.ITEM_CODE;
            insertRow.ITEM_NAME = item.ITEM_NAME;
            insertRow.UOM = item.UOM;
            insertRow.WEIGHT_UNIT = item.WEIGHT_UNIT;
            insertRow.QTY = item.BALANCE_QTY;
            insertRow.TOTAL_WEIGHT = item.WEIGHT_UNIT * item.BALANCE_QTY;

            insertRow.UNIT_CBM = item.UNIT_CBM;
            insertRow.DELI_CBM = item.DELI_CBM;

            insertRow.LOT_NO = item.LOT_NO;
            insertRow.EXPIRE_DATE = item.EXPIRE_DATE;
            insertRow.MANU_DATE = item.MANUFACT_DATE;
            insertRow.P_SIZE = item.P_SIZE;

            insertRow.DESCRIPTION = "";
            insertRow.RO_NO = item.RO_NO;

            this.InputProcess(insertRow, 'QTY')

            this.$refs.grdDetail1.addRowStruct(insertRow);

          }

        });
      }
    },

    async loadBizCenterMaster() {
      this.isProcessing = true;
      let param = [this.modelMaster01.TCO_COMPANY_PK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz2 = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    hideMasterLayoutDetail(val) {

      this.itemsCount = 0;
      this.modelMaster01._rowstatus = "i";
      this.modelMaster01.PK = null;
      this.modelMaster01.SLIP_NO = '';
      this.modelMaster01.SLIP_DATE = this.currDate;
      //this.modelMaster01.TLG_WMS_TD_TRUCK_TYPE_PK = null;  
      this.modelMaster01.DATE_IN = null;
      this.modelMaster01.TIME_IN = null;
      this.modelMaster01.DATE_OUT = null;
      this.modelMaster01.TIME_OUT = null;
      this.modelMaster01.CREATE_BY = null;
      // this.modelMaster01.VEHICLE_TYPE = null;
      this.modelMaster01.TRUCK_NO = null;
      this.modelMaster01.DRIVER_NAME = null;
      this.modelMaster01.CONTACT_NO = null;
      this.modelMaster01.SLIP_STATUS = null;
      this.modelMaster01.TRUCK_COMMENT = null;
      this.modelMaster01.DESCRIPTION = null;
      this.modelMaster01.FEE_YN = 'Y';
      this.modelMaster01.VENDOR = null;

      if (this.$refs.grdDetail1) {
        this.$refs.grdDetail1.Clear();
      }

    },

    async onControl01(type = "select") {
			this.$refs.grdDetail2.Clear()
			this.$refs.grdDetail3.Clear()
      if (type == "update") {
        if (this.modelMaster01.PK) {
          this.modelMaster01._rowstatus = "u";
        } else {
          this.modelMaster01._rowstatus = "i";
        }
      }

      if (type == "delete") {
        this.modelMaster01._rowstatus = "d";
      }

      const dso = {
        type: "control",
        selpro: "CW_SEL_CS95030_POP01_1_NOCACHE",
        updpro: "CW_UPD_CS95030_POP01_1",
        para: [this.modelMaster01.PK],
        elname: [ "_rowstatus", "PK", "TCO_COMPANY_PK", "TCO_BUSPLACE_PK", "SLIP_NO", "SLIP_DATE", "TLG_WMS_TD_TRUCK_TYPE_PK", "DATE_IN", "TIME_IN", "DATE_OUT", "TIME_OUT ", "TRUCK_NO", "DRIVER_NAME", "CONTACT_NO", "SLIP_STATUS", "TRUCK_COMMENT", "DESCRIPTION", "FEE_YN", "TLG_WMS_VENDOR_PK" ],
        data: this.modelMaster01,
      };

      //"update"
      let row = await this._dsoCall(
        dso,
        type == "select" ? "select" : "update",
        false
      );
      if (row) {
        // let oldPK =

        this.modelMaster01 = {
          ...row,
        };

        if (type === "select") {
          this.$refs.grdDetail1.loadData();
          this.$refs.grdDetail2.loadData();
        } else if (type === "update") {
          //update parent pk  all row
          this.isRefresh = 1;
          let newPK = this.modelMaster01.PK;
          this.$refs.grdDetail1.setValueColumnIfNull("P_TLG_TRUCK_IO_M_PK", newPK);
          this.$refs.grdDetail1.saveData();
        } else if (type === "delete") {
          this.isRefresh = 1;
          //update status   all row
          //this.$refs.grdStorage.saveData()
          this.modelMaster01.PK = "";
          this.$refs.grdDetail1.Clear();

        }
      }
    },

    masterAddNew() {
      this.hideMasterLayoutDetail();
    },

    masterSave01() {
      this.onControl01("update");
    },

    async onProcess01(p_action) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS95030_01_CONFIRM",
        para: [p_action, this.modelMaster01.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success", "success", "", 5000);
        this.isRefresh = 1;
        this.onControl01();
      }
    },

    onMasterDelete() {
      this.onControl01("delete");
    },

    onClickButton(obj) {
      if (obj != 'btnAgreeCF') {
        this.objClick = obj;
      }

      switch (obj) {
				case "upd_truck_no":
					if(this.$refs.grdDetail3.getSelectRowsData().length==0){
						this.showNotification( "warning", this.$t("please_select_one_item!"), "", 3000 );
						return
					}
					this.$refs.confirmUpdTruckNo.showConfirm(this.$t("do_you_want_update_truck_no?"));
					break;
				case "btnSetData2":
          let updateValue2 = "";
          let updateValue4 = "";
          let colindex2 = this.modelSet.lstColumns;
          switch (this.modelSet.lstColumns) {
						case 'TCS_ITEM_PK':
							updateValue2 = this.modelSet.P_TCS_ITEM_PK;
							updateValue4 = this.modelSet.P_TCS_ITEM_NM;
							break;
						case 'TRANS_TCO_BUSPARTNER_PK':
							updateValue2 = this.modelSet.P_TRANS_TCO_BUSPARTNER_PK;
							break;
						case 'TLG_WMS_TD_TRUCK_TYPE_PK':
							updateValue2 = this.modelSet.P_TRUCK_TYPE_PK;
							break;
						case 'TRUCK_NO_D':
							updateValue2 = this.modelSet.P_TRUCK_NO;
							break;
						case 'TRIP':
							updateValue2 = this.modelSet.P_TRIP;
							break;
						default:
							break;
          }
          let selectRows2 = this.$refs.grdDetail3.getSelectRowsData().length;
          if (selectRows2 > 0) {
            for (let i = 0; i < selectRows2; i++) {
              let pk = this.$refs.grdDetail3.getSelectRowsData()[i].PK;
              this.$refs.grdDetail3.setCellValue(colindex2, updateValue2, pk);
							if(this.modelSet.lstColumns=='TCS_ITEM_PK') this.$refs.grdDetail3.setCellValue('TCS_ITEM_NM', updateValue4, pk);
            }
						this.$refs.grdDetail3.saveData()
          }
          break;
				case "btnSetData1":
          let updateValue1 = "";
          let updateValue3 = "";
          let colindex1 = this.modelSet.lstColumns;
          switch (this.modelSet.lstColumns) {
						case 'TCS_ITEM_PK':
							updateValue1 = this.modelSet.P_TCS_ITEM_PK;
							updateValue3 = this.modelSet.P_TCS_ITEM_NM;
							break;
						case 'TRANS_TCO_BUSPARTNER_PK':
							updateValue1 = this.modelSet.P_TRANS_TCO_BUSPARTNER_PK;
							break;
						case 'TLG_WMS_TD_TRUCK_TYPE_PK':
							updateValue1 = this.modelSet.P_TRUCK_TYPE_PK;
							break;
						case 'TRUCK_NO_D':
							updateValue1 = this.modelSet.P_TRUCK_NO;
							break;
						case 'TRIP':
							updateValue1 = this.modelSet.P_TRIP;
							break;
						case 'ETA':
							updateValue1 = this.modelSet.P_DATE_APPLY_ETA;
							break
						case 'ETD':
							updateValue1 = this.modelSet.P_DATE_APPLY_ETA;
							break
						default:
							break;
          }

          let selectRows1 = this.$refs.grdDetail1.getSelectRowsData().length;
          if (selectRows1 > 0) {
            for (let i = 0; i < selectRows1; i++) {
              let pk = this.$refs.grdDetail1.getSelectRowsData()[i].PK;
              this.$refs.grdDetail1.setCellValue(colindex1, updateValue1, pk);
							if(this.modelSet.lstColumns=='TCS_ITEM_PK') this.$refs.grdDetail1.setCellValue('TCS_ITEM_NM', updateValue3, pk);
            }
          }
          break;
        case "masterAddNew":
          this.masterAddNew();
          break;
        case "masterSave01":
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_save"));
          break;
        case "masterDelete01":
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_delete"));
          break;
        case "masterComfirm01":
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_confirm_this_slip"));
          break;
        case "masterCancel01":
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_cancel_this_slip"));
          break;
        case "masterOutGo01":
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_allow_out_go"));
          break;

        case "masterSave02":
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_save"));
          break;
        case "masterComfirm02":
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_confirm_this_slip"));
          break;
        case "masterCancel02":
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_cancel_this_slip"));
          break;

        case "detailRowAddNewReq":
          this.$refs.refPopGetReqDialog.dataGrid1 = [];
          this.$refs.refPopGetReqDialog.dataGrid2 = [];
          this.$refs.refPopGetReqDialog.modelSearch.P_TCO_COMPANY_PK = this.modelMaster01.TCO_COMPANY_PK;
          this.$refs.refPopGetReqDialog.modelSearch.P_TCO_BUSPLACE_PK = this.modelMaster01.TCO_BUSPLACE_PK;
          this.$refs.refPopGetReqDialog.dataList.lstOutStatus = this.lstOutStatus;
          // this.$refs.refPopGetDODialog.modelSearch.P_CONSIGNOR = this.modelMaster01.DO_CONSIGNOR_NM;
          //this.$refs.refPopGetDODialog.modelSearch.P_STORAGE_TYPE = this.POP_DATA.STORAGE_TYPE;
          this.$refs.refPopGetReqDialog.POP_DATA.PK = this.modelMaster01.PK;
          this.$refs.refPopGetReqDialog.dialogIsShow = true;
          break;
        case "detailRowAddNewDo":
          this.$refs.refPopGetDODialog.dataGrid1 = [];
          this.$refs.refPopGetDODialog.dataGrid2 = [];
          this.$refs.refPopGetDODialog.modelSearch.P_TCO_COMPANY_PK = this.modelMaster01.TCO_COMPANY_PK;
          this.$refs.refPopGetDODialog.modelSearch.P_TCO_BUSPLACE_PK = this.modelMaster01.TCO_BUSPLACE_PK;
          this.$refs.refPopGetDODialog.dataList.lstOutStatus = this.lstOutStatus;
          // this.$refs.refPopGetDODialog.modelSearch.P_CONSIGNOR = this.modelMaster01.DO_CONSIGNOR_NM;
          //this.$refs.refPopGetDODialog.modelSearch.P_STORAGE_TYPE = this.POP_DATA.STORAGE_TYPE;
          this.$refs.refPopGetDODialog.POP_DATA.PK = this.modelMaster01.PK;
          this.$refs.refPopGetDODialog.dialogIsShow = true;
          break;
        case "detailRowSave01":
          this.$refs.grdDetail1.saveData();
          break;
        case "detailRowDelete01":
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_delete"));
          break;

        case "detailRowSave02":
          this.$refs.grdDetail2.saveData();
          break;

        case "btnAgreeCF":
          switch (this.objClick) {
            case "masterSave01":
              this.masterSave01();
              break;
            case "masterDelete01":
              this.onMasterDelete();
              break;
            case "masterComfirm01":
              this.onProcess01("CONFIRM");
              break;
            case "masterCancel01":
              this.onProcess01("CANCEL");
              break;
            case "masterOutGo01":
              this.onProcess01("OUT_GO");
              break;

            case "detailRowDelete01":
              this.$refs.grdDetail1.deleteRows();
              //this.$refs.grdDetail1.saveData();          
              break;

          }

          break;
      }
    },

    async onReport1(PK, TCO_BUSPLACE_PK) {
      let p_param = [PK];
      let report_no = "01";
      let report_path = "";
      let report_name = "";
      let excel = [];

      switch (report_no) {
        case "01": {
          report_path = "report/CS/70/rpt_CS90050_01.xlsx";
          report_name = "rpt_CS90050_01.xlsx";

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{ range: "A1:P3", proc: "CW_RPT_BUSPLACE_INFO", params: [TCO_BUSPLACE_PK] }, //header
                { range: "A5:P17", proc: "CW_RPT_CS90050_01_1_NOCACHE", params: [...p_param] }, //master
              ],
              insertRows: [{ startRow: 15, proc: "CW_RPT_CS90050_01_2_NOCACHE", params: [...p_param], stringColumns: ["ITEM_CODE", "ITEM_NAME"], }],
            },
          ];

          break;
        }

        default:
          report_path = "";
          break;
      }

      if (!report_path) {
        this.showNotification( "danger", this.$t("please_select_report"), "", 4000 );
        return;
      }

      const res = await this.$axios.$get('/dso/makereport', {
        responseType: "blob",
        params: {
          template: report_path,
          excel: JSON.stringify(excel)
        }
      });
      if (res) {
        this._ExcelSaveAs(res, report_name);
      } else {
        this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
      }

    },

  },
};
</script>
