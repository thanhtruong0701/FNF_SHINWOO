<template>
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
            <i style="color:red; ">{{$t('rows')}} : {{this.itemsCount}} </i>
          </v-col>
          <v-col md="2" class="pt-2" align="center">
            <!-- <BaseSelect :label="$t('list_report')" v-model="fReports" :lstData="lstReportList" item-text="NAME" item-value="CODE" />     -->
          </v-col>

          <v-col md="2" class="pt-2" align="right" justify="space-between">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="masterSearch" />
              <!-- <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="masterPrint" />               -->
              <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="masterPrint('xlsx')" />
              <BaseButton icon_type="pdf" :btn_text="$t('pdf')" :disabled="isProcessing" @onclick="masterPrint('pdf')" />
            </v-row>
          </v-col>
        </v-row>

        <v-row class="pt-0" align="center" justify="space-between">
          <v-col md="2" class="pt-0">
            <BaseInput v-model="fSLIP_NO" :label="$t('slip_no')" @keyPressEnter="masterSearch" />
          </v-col>
          <v-col md="1" class="pt-0">
            <BaseDatePicker :label="$t('slip_date_from')" v-model="fSLIP_DATE_FROM" start />
          </v-col>
          <v-col md="1" class="pt-0">
            <BaseDatePicker :label="$t('slip_date_to')" v-model="fSLIP_DATE_TO" default />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput v-model="fTRUCK_NO" :label="$t('truck_no')" @keyPressEnter="masterSearch" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput v-model="fDRIVE_NAME" :label="$t('drive_name')" @keyPressEnter="masterSearch" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput v-model="fREMARK" :label="$t('remark')" @keyPressEnter="masterSearch" />
          </v-col>

          <v-col md="1" class="pt-0">
            <BaseSelect :label="$t('truck_type')" v-model="fTRUCK_TYPE" :lstData="lstTruckType" item-text="TEXT" item-value="PK" :text_all="$t('all')" />
          </v-col>
          <v-col md="1" class="pt-0">
            <BaseSelect :label="$t('slip_satus')" v-model="fSLIP_STATUS" :lstData="lstSlipStatus" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
          </v-col>
        </v-row>
        <v-row class="pt-0" align="center" justify="space-between">
          <v-col md="2" class="pt-0">
            <BaseInput v-model="fDO_NO" :label="$t('do_no')" @keyPressEnter="masterSearch" />
          </v-col>
          <v-col md="1" class="pt-0">
            <BaseDatePicker :label="$t('do_date_from')" v-model="fDO_DATE_FROM" start />
          </v-col>
          <v-col md="1" class="pt-0">
            <BaseDatePicker :label="$t('do_date_to')" v-model="fDO_DATE_TO" default />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput v-model="fCONSIGNOR" :label="$t('consignor')" @keyPressEnter="masterSearch" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput v-model="fSTORE" :label="$t('store')" @keyPressEnter="masterSearch" />
          </v-col>
          <v-col md="2" class="pt-0" align="right" justify="space-between">
            <BaseInput v-model="fITEM_SEARCH" :label="$t('item')" @keyPressEnter="masterSearch" />
          </v-col>
          <v-col md="2" class="pt-0" align="right" justify="space-between">
            <BaseInput v-model="fRO_NO" :label="$t('ro_no')" @keyPressEnter="masterSearch" />
          </v-col>
        </v-row>
				<v-row class="pt-0">
					<v-col offset-md="7" md="1" class="pt-0">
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
						<BaseInput :label="$t('trip')" v-model="modelSet.P_TRIP" v-show="chk1==3"/>
						<BaseInput :label="$t('truck_no')" v-model="modelSet.P_TRUCK_NO_D" v-show="chk1==1"/>
						<BaseInput :label="$t('invoice_number')" v-model="modelSet.P_INVOICE_NUMBER" v-show="chk1==7"/>
						<BaseSelect :label="$t('truck_type_detail')" v-model="modelSet.P_TLG_WMS_TD_TRUCK_TYPE_PK" :lstData="lstTruckType" item-text="TEXT" item-value="PK" v-show="chk1==2"/>
						<BaseSelect :label="$t('transport_name')" v-model="modelSet.P_TRANS_TCO_BUSPARTNER_PK" :lstData="lstTransportPartner" item-text="PARTNER_NAME1" item-value="PK" v-show="chk1==4"/>
					</v-col>
					<v-col md="2" class="pt-0">
						<v-row justify="end" class="mr-1">
							<BaseButton icon_type="move_down" :btn_text="$t('set_data')" :disabled="isProcessing" @onclick="onClickButton('btnSetData1')" />
							<BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSaveData1')" />
						</v-row>
					</v-col>
        </v-row>
      </v-card>

      <v-row class="pt-1" align="center" justify="space-between">
        <v-col md="12" class="pt-0">
          <DataGridView ref="grdMaster" :header="header1" sel_procedure="CW_SEL_CS95040_1_NOCACHE" upd_procedure="CW_UPD_CS95040_1" :filter_paras="filterPara1" :update_paras="[ 'TLG_WMS_TD_DELIVERY_D_PK', 'TLG_WMS_TD_TRUCK_TYPE_PK', 'TRUCK_NO_D', 'TRIP', 'TRANS_TCO_BUSPARTNER_PK','TCS_ITEM_PK','INVOICE_NUMBER' ]" :max_height="limitHeight" @is_process="isProcessing = $event" @setDataSource="onAfterLoadGrid(1)" @onRowPrepared="onRowPrepared" select_mode="Multiple" />
        </v-col>
      </v-row>
      <AlertDialog ref="alertDialog" />
			<free-item2-dialog ref="refItemService" @callBackData="callBackFreeItem2" ></free-item2-dialog>
    </v-col>
  </v-row>

</v-container>
</template>
<script>
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import FreeItem2Dialog from  '@/pages/CS/30/CS30010_POP03';

export default {
  layout: "default",
  middleware: "user",
  components: {
    AlertDialog,
    FreeItem2Dialog,
    ConfirmDialog
  },
  data: () => ({
		lstTransportPartner:[],
		chk1:1,
    dataList: {
      lstColumns: [],
      lstPackingType1: [],
      lstYesNo2: [],
    },
    modelSet: {
      lstColumns: "",
      P_TCS_ITEM_PK : "",
      P_TCS_ITEM_NM : "",
      P_TLG_WMS_TD_TRUCK_TYPE_PK : "",
      P_TLG_WMS_TD_TRUCK_TYPE_NM : "",
      P_TRUCK_NO_D: "",
      P_INVOICE_NUMBER: "",
      P_TRIP: "",
      P_TRANS_TCO_BUSPARTNER_PK: "",
    },
		header1: [],
    isRefresh: 0,
    P_MAPPING_PK: "",
    P_TLG_TRUCK_IO_M_PK: "",
    P_SHOW_DATE: "",
    modelShow:{
      TOTAL:0,
      WAITING:0,
      PROCESSING:0,
      CAN_GO_OUT:0,
      COMPLETED:0,
    },

    lstCompany: [],
    lstBiz: [],
    lstStatus: [],
    lstSlipStatus: [],

    lstStorageType: [],
    lstTruckType: [],

    lstReportList: [],
    fReports: "",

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
    fTRUCK_TYPE: null,
    
    P_TRUCK_GROUP: null,

    fSTORE: null,
    fDO_NO: null,
    fDO_DATE_FROM: null,
    fDO_DATE_TO: null,
    fITEM_SEARCH: null,
    fRO_NO: null,

    lstBiz2: [],

    isNoAllowEdit: false,
    stockStorageName: null,
    stockLocID: null,

    locatoinStorageName: null,
    locatoinLocID: null,

    itemsCount: 0,
    old_mdata: {},

    f_num1: 0,
    f_num3: 0,
    f_num2: 0,
    f_num4: 0,
    f_num5: 0,
    f_num6: 0,
  }),

  computed: {
		filterPara1(){
			return [ this.fCOMPANY_PK, this.fBIZCENTER_PK, this.fSLIP_NO, this.fSLIP_DATE_FROM, this.fSLIP_DATE_TO, this.fTRUCK_TYPE, this.fSLIP_STATUS, this.fTRUCK_NO, this.fDRIVE_NAME, this.fREMARK, this.fDO_NO, this.fDO_DATE_FROM, this.fDO_DATE_TO, this.fCONSIGNOR, this.fSTORE, this.fITEM_SEARCH, this.fRO_NO ]
		},
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.75;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  created() {
		this.dataList.lstColumns = [
			{ CODE: "TCS_ITEM_PK", NAME: this.$t("item_service") }, 
			{ CODE: "TRANS_TCO_BUSPARTNER_PK", NAME: this.$t("transport_name") }, 
			{ CODE: "TLG_WMS_TD_TRUCK_TYPE_PK", NAME: this.$t("truck_type") }, 
			{ CODE: "INVOICE_NUMBER", NAME: this.$t("invoice_number") }, 
			{ CODE: "TRUCK_NO_D", NAME: this.$t("truck_no") }, 
			{ CODE: "TRIP", NAME: this.$t("trip") }, 
		];
    
    this.loadCommentCode();
    this.getReportList();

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
				case 'INVOICE_NUMBER':
					this.chk1=7
					break;
				case 'TRUCK_NO_D':
					this.chk1=1
					break;
				case 'TRIP':
					this.chk1=3
					break;
				default:
					break;
			}
    },
    fCOMPANY_PK(val) {
      this.loadBizCenterSearch();
    },   
    P_SHOW_DATE(val)
    {
       this.onDashBoard([val]);
    }
  },

  methods: {
		callBackFreeItem2(item) {
      if (item) {
				this.modelSet.P_TCS_ITEM_NM = item.ITEM_CODE + '-' + item.ITEM_NAME
				this.modelSet.P_TCS_ITEM_PK = item.TLG_IT_ITEM_PK
      }
    },
		onPopItemSvc(){
			if (this.$refs.grdMaster.getSelectRowsData().length<=0) {
				this.showNotification("warning",this.$t("please_choose_one_item!"),"",3000)
				return
			}
			this.$refs.refItemService.P_TCO_COMPANY_PK = 0
			this.$refs.refItemService.P_TCO_BUSPLACE_PK = this.$refs.grdMaster.getSelectRowsData()[0].TCO_BUSPLACE_PK
			this.$refs.refItemService.P_TCO_BUSPARTNER_PK = this.$refs.grdMaster.getSelectRowsData()[0].TCO_BUSPARTNER_PK
			this.$refs.refItemService.dialogIsShow = true
		},
		onReset1(){
			this.modelSet.P_TCS_ITEM_NM = ''
			this.modelSet.P_TCS_ITEM_PK = null
		},
		onClickButton(key){
			switch (key) {
				case "btnSaveData1":
					this.$refs.grdMaster.saveData()
					break;
				case "btnSetData1":
          let updateValue1 = "";
          let updateValue2 = "";
          let updateValue3 = "";
          let colindex1 = this.modelSet.lstColumns;
          switch (this.modelSet.lstColumns) {
						case 'TCS_ITEM_PK':
							updateValue1 = this.modelSet.P_TCS_ITEM_PK;
							updateValue2 = this.modelSet.P_TCS_ITEM_NM;
							break;
						case 'TRANS_TCO_BUSPARTNER_PK':
							updateValue1 = this.modelSet.P_TRANS_TCO_BUSPARTNER_PK;
							break;
						case 'TLG_WMS_TD_TRUCK_TYPE_PK':
							updateValue1 = this.modelSet.P_TLG_WMS_TD_TRUCK_TYPE_PK;
							updateValue3 = this.lstTruckType.find(x => x.PK === this.modelSet.P_TLG_WMS_TD_TRUCK_TYPE_PK).TEXT;
							break;
						case 'INVOICE_NUMBER':
							updateValue1 = this.modelSet.P_INVOICE_NUMBER;
							break;
						case 'TRUCK_NO_D':
							updateValue1 = this.modelSet.P_TRUCK_NO_D;
							break;
						case 'TRIP':
							updateValue1 = this.modelSet.P_TRIP;
							break;
						default:
							break;
          }

          let selectRows1 = this.$refs.grdMaster.getSelectRowsData().length;
          if (selectRows1 > 0) {
            for (let i = 0; i < selectRows1; i++) {
              let pk = this.$refs.grdMaster.getSelectRowsData()[i].TLG_WMS_TD_DELIVERY_D_PK;
              this.$refs.grdMaster.setCellValue(colindex1, updateValue1, pk,"TLG_WMS_TD_DELIVERY_D_PK");
              if(this.modelSet.lstColumns == 'TCS_ITEM_PK') this.$refs.grdMaster.setCellValue('TCS_ITEM_NM', updateValue2, pk,"TLG_WMS_TD_DELIVERY_D_PK");
              if(this.modelSet.lstColumns == 'TLG_WMS_TD_TRUCK_TYPE_PK') this.$refs.grdMaster.setCellValue('TLG_WMS_TD_TRUCK_TYPE_NM', updateValue3, pk,"TLG_WMS_TD_DELIVERY_D_PK");
            }
          }
          break;
				default:
					break;
			}
		},
    async getReportList() {
      const dso = {
        type: "list",
        selpro: "CW_GET_REPORT_LIST_01",
        para: ["LGCM0050", "CS95040"] //type array[]
      };
      this.dataList.lstReportList = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstReportList.length > 0) {
        this.fReports = this.dataList.lstReportList[0].CODE;
      }
    },

    onRowPrepared(e) {      
      if(e.rowType === "data") {
        // if(e.data.SLIP_STATUS === '1') {
        //   //e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#FFE599";          
        // }
        // else 
        if(e.data.SLIP_STATUS === '3') {
          //e.rowElement.style.fontWeight = "bold"
           e.rowElement.style.background = "#8CC5E3";
        }
        // else if(e.data.SLIP_STATUS === '3') {
        //   //e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#FF3333";
        // }
      }
    },

    callBackData(obj) {        
        if (obj == 1)
        {
          this.masterSearch();         
        }       
    },

    onAfterLoadGrid(id) {
      this.itemsCount = this.$refs.grdMaster.getDataSource().length;
    },

    async onDashBoard(_param) {
      const dso = {
        type: "control",
        selpro: "CW_SEL_CS95040_2_NOCACHE",
        para: _param,
      };
      let rData = await this._dsoCall(dso, "select", false);
      this.modelShow = {...rData,};
    },
   
    async loadCommentCode() {
      this.isProcessing = true;
			const dso1 = { type: "list", selpro: "CW_SEL_BUSPARTNER_DIALOG_V1", para: [this.fCOMPANY_PK,"","","Y"] };
			const res1 = await this._dsoCall(dso1, "select", false);
			this.lstTransportPartner = res1
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: [this.user.PK],
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);

      const dso2 = {
        type: "list",
        selpro: "CW_SEL_CS95040_0_NOCACHE",
        para: [this.user.PK],
      };
      let result2 = await this._dsoCall(dso2, "select", false);
      this.lstTruckType = result2;
  
      let lstCommoncode = await this._getCommonCode2( ["CS0004"], this.user.TCO_COMPANY_PK );
      this.lstSlipStatus = lstCommoncode[0];
			this.initHeader();
    },
		initHeader(){
			this.header1 = [ 
				{ dataField: 'SEQ',caption: this.$t('no'),allowEditing: false,},
				{ dataField: 'CONSIGNOR',caption: this.$t('consignor'),allowEditing: false,width: 250},
				{ dataField: 'STORE_ID',caption: this.$t('store_id'),allowEditing: false,visible: false,width: 200},
				{ dataField: 'STORE_NAME',caption: this.$t('store_name'),allowEditing: false,width: 200},
				{ dataField: 'DO_NO',caption: this.$t('do_no'),allowEditing: false},
				{ dataField: 'DO_DATE',caption: this.$t('do_date'),allowEditing: false,dataType: 'date'},
				{ dataField: 'SLIP_DATE',caption: this.$t('deli_date'),allowEditing: false,dataType: 'date'},
				{ dataField: 'SLIP_NO',caption: this.$t('deli_no'),allowEditing: false},
				{ dataField: 'TLG_WMS_TD_TRUCK_TYPE_NM',caption: this.$t('truck_type'),allowEditing: true},
				{ dataField: 'TRUCK_NO_D',caption: this.$t('truck_no'),allowEditing: true, },
        { dataField: 'TRIP', caption: this.$t('trip'), allowEditing: true, },  
        { dataField: 'TRANS_TCO_BUSPARTNER_PK', caption: this.$t('transport_vendor'), allowEditing: true,  lookup: { dataSource: this.lstTransportPartner, displayExpr: "PARTNER_NAME1", valueExpr: "PK", }, width: 300},
        { dataField: 'TCS_ITEM_NM', caption: 'item_service', },
				{ dataField: 'DRIVER_NAME',caption: this.$t('drive_name'),allowEditing: false},
				{ dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, },
				{ dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false,width: 200 },
				{ dataField: 'QTY', caption: this.$t('qty'), allowEditing: true, formatFloat: this.f_num2, summaryType: 'sum' },
				{ dataField: 'TOTAL_WEIGHT', caption: this.$t('total_weight'), allowEditing: false, formatFloat: this.f_num3, summaryType: 'sum' },
				{ dataField: 'DELI_CBM', caption: this.$t('deli_cbm'), allowEditing: false, formatFloat: this.f_num6, summaryType: 'sum' },
				{ dataField: 'SLIP_STATUS',caption: this.$t('slip_status'),allowEditing: false, 
					lookup: { dataSource: this.lstSlipStatus, displayExpr: 'NAME', valueExpr: 'CODE', }, 
				},
				{ dataField: 'DESCRIPTION',caption: this.$t('description'),allowEditing: false},
				{ dataField: 'INVOICE_NUMBER',caption: this.$t('invoice_number'),allowEditing: true},
				{ dataField: 'TLG_WMS_TD_DELIVERY_D_PK',caption: this.$t('TLG_WMS_TD_DELIVERY_D_PK'),allowEditing: false, visible: false, },
				{ dataField: 'TCO_BUSPARTNER_PK',caption: this.$t('TCO_BUSPARTNER_PK'),allowEditing: false, visible: false, }, 
				{ dataField: 'TCO_BUSPLACE_PK',caption: this.$t('TCO_BUSPLACE_PK'),allowEditing: false, visible: false, },
        { dataField: 'TCS_ITEM_PK', caption: 'TCS_ITEM_PK', visible: false, },
				{ dataField: 'TLG_WMS_TD_TRUCK_TYPE_PK',caption: this.$t('TLG_WMS_TD_TRUCK_TYPE_PK'),allowEditing: true, visible: false,},
			]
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

    onSaveData()
    {      
      this.$refs.grdMaster.saveData();
    },
		async onReport(PK, TCO_BUSPLACE_PK,type) {
			let report_no = "01";
			let report_path = "";
			let report_name = "";
			let excel = [];
			switch(report_no) { 
				case "01": {
					report_path = "report/CS/95/rpt_CS95030_01.xlsx"; 
					report_name = "rpt_CS95030_01."+type; 
					excel = [
						{
							sheet: 1,
							insertRows: [ 
								{ startRow: 5, proc: "CW_RPT_CS95030_01_2_NOCACHE", params: [PK], } 
							],
						},
					];
					break;
				}
				default: report_path=""; break;
			}
			if(!report_path) {
				this.showNotification( "danger", this.$t("please_select_report"), "", 4000 );
				return;
			}
			const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel) ,convert:type } }  );
			if(res){
				this._ExcelSaveAs(res, report_name);
			} else {
				this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
			}
		},

    masterPrint(type) {
       let selectRows = this.$refs.grdMaster.getSelectRowsData().length;
				if (selectRows == 0)
				{
					this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
					return;
				}
				this.onReport(this.$refs.grdMaster.getSelectRowsData()[0].PK, this.$refs.grdMaster.getSelectRowsData()[0].TCO_BUSPLACE_PK,type);      
    },

    masterCellDblClickData()
    {
      this.masterUpdate();
    },
    masterSearch() {
      this.$refs.grdMaster.loadData();
     
    },


    masterDelete() {
      if (this.$refs.grdMaster.getSelectRowsData().length == 0)
           {
             this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
             return;
           }       
      this.$refs.confirmDialog.dialogIsShow = true;
    },
    onDelete() {
      this.$refs.grdMaster.deleteRows2();
    },

      async onReport(PK, TAC_ABPL_PK) {
        let p_param = [PK];
        let report_no = "01";
        let report_path = "";
        let report_name = "";      
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/70/rpt_CS95040_01.xlsx"; 
            report_name = "rpt_CS95040_01.xlsx"; 


            excel = [
              //sheet1
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:P3", proc: "CW_RPT_BUSPLACE_INFO", params: [TAC_ABPL_PK]  },//header
                  { range: "A5:P17", proc: "CW_RPT_CS95040_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 15, proc: "CW_RPT_CS95040_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"],
                  }
                ],
              },
            ];

            break;
          }

          default: report_path=""; break;
        }

        if(!report_path) {
          this.showNotification(
              "danger",
              this.$t("please_select_report"),
              "",
              4000
            );
          return;
        }

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
        if(res){
          this._ExcelSaveAs(res, report_name);         
        } else {
          
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }

      },

  },
};
</script>
