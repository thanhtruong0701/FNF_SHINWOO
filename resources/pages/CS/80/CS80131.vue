<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
			<BaseTabs @tabchanged="onChangeTab" ref="tabs">
				<BaseTab :name="$t('normal')">
					<v-col md="12" class="pa-1">
						<v-row no-gutters>
							<v-col md="12" class="pa-0">
								<v-card class="pa-2 pt-0">
									<v-row align="center" justify="space-between" no-gutters>
										<v-col md="12">
											<v-row class="pt-1" align="center" justify="space-between">
												<v-col md="4" class="pt-2">
													<v-select v-model="modelSearch.P_TCO_COMPANY_PK" :label="$t('company')" :items="dataList.lstCompany1" item-value="PK" item-text="TEXT" @change="onChangeField('lstCompany1')" dense hide-details />
												</v-col>
												<v-col md="2" class="pt-0">
													<v-select v-model="modelSearch.P_TAC_ABPL_PK" :label="$t('biz_center')" :items="dataList.lstBizCenter1" item-value="PK" item-text="TEXT" dense hide-details />
												</v-col>
												<v-col md="3" class="pt-0">
													<v-text-field v-model="modelSearch.P_CONSIGNOR_NAME" :label="$t('consignor')" :readonly="_hasValue(modelSearch.P_CONSIGNOR_PK)" dense hide-details @keypress.enter="onClickButton('btnSearch')">
														<template v-slot:append>
															<BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />
															<BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
														</template>
													</v-text-field>
												</v-col>
												<v-col md="1" class="pt-0">
													<BaseSelect :label="$t('partner_type')" v-model="modelSearch.P_PARTNER_TYPE" :lstData="dataList.lstPartnerType" item-text="NAME" item-value="CODE" :readonly="_hasValue(modelSearch.P_CONSIGNOR_PK)" />
												</v-col>
			
												<v-col md="2" class="pt-0">
													<v-select v-model="modelSearch.P_TRANS_TYPE" :label="$t('trans_type')" :items="dataList.lstTransType" item-value="PK" item-text="TEXT" dense hide-details />
												</v-col>
			
											</v-row>
											<v-row class="pt-0" align="center" justify="space-between">
												<v-col md="2" class="pt-0">
													<v-text-field v-model="modelSearch.P_SLIP_NO" :label="$t('slip_no')" clearable dense hide-details @keypress.enter="onClickButton('btnSearch')" />
												</v-col>
												<v-col md="2" class="pt-0">
													<date-picker :inputValue="modelSearch.P_SLIP_DATE_FR" :label="$t('slip_date_from')" @returnValue="modelSearch.P_SLIP_DATE_FR = $event" :isClearable="true" :defaultType="''" placeholder=" "></date-picker>
												</v-col>
												<v-col md="2" class="pt-0">
													<date-picker :inputValue="modelSearch.P_SLIP_DATE_TO" :label="$t('slip_date_to')" @returnValue="modelSearch.P_SLIP_DATE_TO = $event" :isClearable="true" :defaultType="''" placeholder=" "></date-picker>
												</v-col>
			
												<v-col md="2" class="pt-0">
													<v-text-field v-model="modelSearch.P_RO_NO" :label="$t('ro_do_no')" clearable dense hide-details @keypress.enter="onClickButton('btnSearch')" />
												</v-col>
												<v-col md="2" class="pt-0">
													<v-text-field v-model="modelSearch.P_TRUCK_NO" :label="$t('truck_no')" clearable dense hide-details @keypress.enter="onClickButton('btnSearch')" />
												</v-col>
												<v-col md="2" class="pt-0">
													<v-select v-model="modelSearch.P_VIEW_TYPE" :label="$t('view_detail_type')" :items="dataList.lstViewType" item-value="PK" item-text="TEXT" dense hide-details />
												</v-col>
			
											</v-row>
											<v-row class="pt-1" align="center" justify="space-between">
												<v-col md="4" class="pt-0">
													<v-select v-model="modelSearch.P_TLG_IT_ITEMGRP_PK" :label="$t('category')" :items="dataList.lstItemGrp" item-value="CODEKEY" item-text="CODEDESC" dense hide-details />
												</v-col>
												<v-col md="2" class="pt-0">
													<v-text-field v-model="modelSearch.P_ITEM" :label="$t('item')" clearable dense hide-details @keypress.enter="onClickButton('btnSearch')" />
												</v-col>
												<v-col md="2" class="pt-0">
													<v-text-field v-model="modelSearch.P_SERVICE" :label="$t('service_id_name')" clearable dense hide-details @keypress.enter="onClickButton('btnSearch')" />
												</v-col>
												<v-col md="2" class="pt-0">
													<v-text-field v-model="modelSearch.P_REMARK" :label="$t('remark')" clearable dense hide-details @keypress.enter="onClickButton('btnSearch')" />
												</v-col>
												<v-col md="2" class="pt-0" align="right" justify="space-between">
													<v-row justify="end" class="mr-1">
														<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')" />
														<BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onClickButton('btnPrint2')" />
														<BaseButton icon_type="pdf" :btn_text="$t('pdf')" :disabled="isProcessing" @onclick="onClickButton('btnPrint1')" />
													</v-row>
												</v-col>
											</v-row>
										</v-col>
									</v-row>
								</v-card>
							</v-col>
						</v-row>
						<v-row align="center" justify="space-between" class="pa-0">
							<v-col cols="12" class="pt-0">
								<DataGridView column-resizing-mode="widget" ref="grdDetail01" sel_procedure="CW_SEL_CS80131_1_NOCACHE" @setDataSource="onAfterLoad" select_mode="MultipleHideBox" :auto_load="false" :max_height="limitHeight2" @onRowPrepared="onRowPrepared" :filter_paras="filterPara1" :update_paras="[ 'PK' ]" :header="header1"/>
							</v-col>
						</v-row>
					</v-col>
				</BaseTab>
				<BaseTab :name="$t('import')">
					<v-row dense>
						<v-col md="2" class="pt-0" align="right" justify="space-between">
							<v-row justify="begin" class="mr-1" v-if="txtConsignorPK!=null">
								<GwImportExcelFile :label="$t('import_excel')" :impTempFile="imp_template_file" :impProc="imp_store_prod" :impStartRow="12" :impEndCol="impEndCol" :impAddParam="[imp_execkey1,txtConsignorPK]" @onAfterImport="onAfterImport"></GwImportExcelFile>
							</v-row>
							<v-row dense v-else>
								<p>{{ this.$t('please_select_one_consignor') }}</p>
							</v-row>
						</v-col>
						<v-col md="1">
							<div class="d-flex justify-center">
								<BaseButton icon_type="view_file" :btn_text="$t('view_file')" :disabled="isProcessing" @onclick="onViewFile()" />
							</div>
						</v-col>
						<v-col md="1">
							<BaseCheckbox :label="$t('search_all')" true-value="Y" false-value="N" v-model="checkAllYn" />
						</v-col>
						<v-col cols="3">
							<v-text-field dense :readonly="true" hide-details :label="$t('consignor')" v-model="txtConsignorName">
								<template v-slot:append>
									<v-tooltip bottom>
										<template v-slot:activator="{ on }">
											<v-icon v-on="on" :color="currentTheme" @click="onClick01('consignor')">mdi-window-restore</v-icon>
										</template>
									</v-tooltip>
									<v-tooltip bottom>
										<template v-slot:activator="{ on }">
											<v-icon v-on="on" :color="currentTheme" @click="txtConsignorName = '', txtConsignorPK = null">mdi-eraser</v-icon>
										</template>
									</v-tooltip>
								</template>
							</v-text-field>
						</v-col>
						<v-col md="1">
							<BaseInput :label="$t('item_code_name')" v-model="txtItem" @keyPressEnter="onClick01('search')" />
						</v-col>
						<v-col md="1">
							<BaseInput :label="$t('truck_no')" v-model="txtTruckNo" @keyPressEnter="onClick01('search')" />
						</v-col>
						<v-col md="1">
							<BaseInput :label="$t('po_no')" v-model="txtPONo" @keyPressEnter="onClick01('search')" />
						</v-col>
						<v-col md="2">
							<div class="d-flex justify-center">
								<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search')" />
							</div>
						</v-col>
					</v-row>
					<v-row dense>
						<DataGridView column-resizing-mode="widget" ref="grdImport" :header="headerGrdImport" :filterRow="true" select_mode="Single" :auto_load="false" :max_height="heightGrdImport" sel_procedure="LG_SEL_CS80131_IMP_NOCACHE" upd_procedure="LG_SEL_CS80131_IMP_NOCACHE" :filter_paras="[ imp_execkey2,txtItem,txtTruckNo,txtPONo,checkAllYn,txtConsignorPK ]" @onAfterLoadData="onAfterLoadData" pager="true"/>
					</v-row>
				</BaseTab>
			</BaseTabs>
    </v-row>
  
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <partner-dialog ref="refConsignor1" @callBackData="callBackDat2" />
    <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
  	<ViewFile ref="refViewFile" @callBackData="onReceive01"></ViewFile>
  
  </v-container>
  </template>
  
  <script>
  import ConfirmDialog from "@/components/dialog/ConfirmDialog";
  import AlertDialog from "@/components/dialog/AlertDialog";
  import DateControlPicker from '@/components/control/DateControl';
  import DatePicker from "@/components/control/DatePicker";
  import DataGridView from "@/components/control/DataGridView";
	import ViewFile from '@/pages/CS/80/CS80131_POP1';
  import PartnerDialog from '@/components/dialog/CWPartnerDialog';
  
  export default {
    layout: "default",
    middleware: "user",
  
    components: {
      "date-picker": DatePicker,
      'date-control': DateControlPicker,
      DataGridView,
      ConfirmDialog,
      AlertDialog,
			ViewFile,
      PartnerDialog
    },
    data: () => ({
			txtConsignorPK:null,
			txtConsignorName:"",
			checkAllYn:'N',
			headerGrdImport: [],
			impEndCol: 23,
			imp_template_file: 'report/CS/80/rpt_CS80131_imp_01.xlsx',
			imp_store_prod: 'CW_PRO_CS80131_IMP_1',
			imp_execkey1:'',
			imp_execkey2:'',
			header1: [],
      dataList: {
        lstCompany1: [],
        lstBizCenter1: [],
        lstPartnerType01: [],
        lstItemGrp: [],
        lstViewType: [],
        lstTransType: [],
        selectList: [],
        selectedDatas: [],
        lstPartnerType: [],
      },
      selectedTab: "1",
      isShowItem: true,
  
      chkCheckAll1: false,
      returnRows: 0,
  
      modelSearch: {
        P_TCO_COMPANY_PK: "",
        P_TAC_ABPL_PK: "",
        P_CONSIGNOR_PK: "",
        P_CONSIGNOR_NAME: "",
        P_SLIP_NO: "",
        P_SLIP_DATE_FR: "",
        P_SLIP_DATE_TO: "",
        P_DR_DATE_FR: "",
        P_DR_DATE_TO: "",
        P_PARTNER_TYPE: "",
        P_TLG_IT_ITEMGRP_PK: "",
        P_ITEM: "",
        P_SERVICE: "",
        P_RO_NO: "",
        P_VIEW_TYPE: "1",
        P_TRANS_TYPE: "",
        P_TRUCK_NO: "",
        P_REMARK: "",
      },
  
      objClick: "",
  
      cellDblClickGrdDetail: {}
    }),
    created() {
			this.imp_execkey1 = this._uniqueID();
      this.dataList.lstViewType = [
        { PK: "1", TEXT: this.$t("show_item") }, 
        { PK: "0", TEXT: this.$t("dont_show_item") }
      ];
      this.dataList.lstTransType = [
        { PK: "", TEXT: this.$t("all") }, 
        { PK: "RR", TEXT: this.$t("rr") }, 
        { PK: "DR", TEXT: this.$t("dr") }, 
        { PK: "ADD", TEXT: this.$t("add_service_charge") }
      ];
      this.SYS_SEL_LIST_COMPANY([this.user.PK]);
      this.LG_LST_FREEITEM_DIALOG(["ITEMGRP", this.user.TCO_COMPANY_PK, this.user.PK, '']);
      this.getListCodes();
      this.getPartnerTypeList();
    },
  
    watch: {
      "modelSearch.P_VIEW_TYPE"(val) {
  
        this.isShowItem = (val == "1");
        this.$refs.grdDetail01.reRender();
        //  alert(this.isShowItem);
      }
    },
    mounted() {
  
    },
    computed: {
			filterPara1(){
				return [ this.modelSearch.P_TCO_COMPANY_PK, this.modelSearch.P_TAC_ABPL_PK, this.modelSearch.P_CONSIGNOR_PK, this.modelSearch.P_CONSIGNOR_NAME, this.modelSearch.P_SLIP_NO, this.modelSearch.P_SLIP_DATE_FR, this.modelSearch.P_SLIP_DATE_TO, this.modelSearch.P_RO_NO, this.modelSearch.P_TLG_IT_ITEMGRP_PK, this.modelSearch.P_ITEM, this.modelSearch.P_SERVICE, this.modelSearch.P_VIEW_TYPE, this.modelSearch.P_TRANS_TYPE, this.modelSearch.P_TRUCK_NO, this.modelSearch.P_REMARK, this.modelSearch.P_PARTNER_TYPE ]
			},
      user() {
        return this.$store.getters["auth/user"];
      },
      limitHeight1() {
        return this.windowHeight - 390;
      },
      heightGrdImport() {
        return this.windowHeight - 230;
      },
      limitHeight2() {
        return this.windowHeight - 230;
      },
      cwCommonParam() {
        return {
          ...this.$store.getters["auth/cwCommonParam"]
        }
      }
    },
    methods: {
			onClick01(obj){
				switch (obj) {
					case 'consignor':
						this.$refs.refConsignor1.dialogIsShow = true
						break;
					case 'search':
						this.$refs.grdImport.loadData()
						break;
					case 'del_exec_key':
						this.imp_execkey1 = ''
						break;
				
					default:
						break;
				}
			},
			onReceive01(data) {
				this.imp_execkey2 = data[0].EXEC_KEY
				this.$refs.grdImport.loadData()
			},
			onViewFile() {
				this.$refs.refViewFile.USER_ID = this.user.USER_ID
				this.$refs.refViewFile.dialogIsShow = true
			},
			onAfterLoadData(){
				this.imp_execkey1 = this._uniqueID()
			},
			async onAfterImport(fileName){
				const dso1 = { type: 'process', updpro: 'CW_PRO_CS80131_IMP_2', para: [fileName, this.imp_execkey1], }
				const res1 = await this._dsoCall(dso1, 'process', false)
				if(res1){
					if(res1.length>0){
						this.imp_execkey2 = this.imp_execkey1
						this.$refs.grdImport.loadData();
					}
				}
			},
			onChangeTab(val){
				console.log('1 ',val);
			},
			initHeader(){
				this.headerGrdImport = [
					{ dataField: 'TCO_BUSPARTNER_NM',caption: this.$t('consignor_name'), allowEditing: false },
					{ dataField: 'ETD',caption: this.$t('etd'), allowEditing: false },
					{ dataField: 'ETA',caption: this.$t('eta'), allowEditing: false },
					{ dataField: 'RECEIVED_DATE',caption: this.$t('received_date'), allowEditing: false },
					{ dataField: 'LOCATION',caption: this.$t('location'), allowEditing: false },
					{ dataField: 'SUPPLIER_CODE',caption: this.$t('item_code'), allowEditing: false },
					{ dataField: 'SUPPLIER_NAME',caption: this.$t('item_name'), allowEditing: false },
					{ dataField: 'TRUCK_NO',caption: this.$t('truck_no'), allowEditing: false },
					{ dataField: 'UOM',caption: this.$t('uom'), allowEditing: false },
					{ dataField: 'QTY',caption: this.$t('cnts_qty'), allowEditing: false, dataType: "number", formatFloat: 2, summaryType: 'sum'},
					{ dataField: 'WEIGHT_KG',caption: this.$t('qty_kg'), allowEditing: false, dataType: "number", formatFloat: 2, summaryType: 'sum'},
					{ dataField: 'CBM',caption: this.$t('cbm'), allowEditing: false, dataType: "number", formatFloat: 2, summaryType: 'sum'},
					{ dataField: 'CBM_QUY_DOI',caption: this.$t('cbm_quy_doi'), allowEditing: false, dataType: "number", formatFloat: 2, summaryType: 'sum'},
					{ dataField: 'TRUCK_TYPE',caption: this.$t('truck_type'), allowEditing: false },
					{ dataField: 'COMBINE_WITH',caption: this.$t('combine_with'), allowEditing: false },
					{ dataField: 'QTY_2',caption: this.$t('qty'), allowEditing: false, summaryType: 'sum'},
					{ dataField: 'CBM_CHARGE',caption: this.$t('cbm_charge'), allowEditing: false, summaryType: 'sum'},
					{ dataField: 'HANDING_PRICE',caption: this.$t('handing_price'), allowEditing: false, dataType: "number", formatFloat: 2, summaryType: 'sum', visible: false},
					{ dataField: 'TRANS_UNIT_COST',caption: this.$t('trans_unit_cost'), allowEditing: false, dataType: "number", formatFloat: 2, visible: false },
					{ dataField: 'TRANS_COST',caption: this.$t('trans_cost'), allowEditing: false, dataType: "number", formatFloat: 2, visible: false},
					{ dataField: 'TOTAL_TRANS',caption: this.$t('total_trans'), allowEditing: false, dataType: "number", formatFloat: 2 , visible: false},
					{ dataField: 'NO_INV',caption: this.$t('no_inv'), allowEditing: false },
					{ dataField: 'VALUE_OF_INV',caption: this.$t('value_of_inv'), allowEditing: false, visible: false},
					{ dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false },
				]
				this.header1 = [
					{dataField: 'PARTNER_ID',caption: this.$t('consignor_id'), allowEditing: false },
					{dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false },
					{dataField: 'SLIP_DATE2',caption: this.$t('slip_date'), allowEditing: false,},
					{dataField: 'SLIP_NO',caption: this.$t('slip_no'), allowEditing: false },
					{dataField: 'RO_NO',caption: this.$t('ro_do_no'), allowEditing: false },
					{dataField: 'REF_NO',caption: this.$t('ref_no'), allowEditing: false },
					{dataField: 'TRUCK_NO',caption: this.$t('truck_no'), allowEditing: false },
					{dataField: 'SERVICE_TYPE',caption: this.$t('service_type'), allowEditing: false}, 
					{dataField: 'SERVICE_CODE',caption: this.$t('service_code'), allowEditing: false}, 
					{dataField: 'SERVICE_NAME',caption: this.$t('service_name') , allowEditing: false },
					{dataField: 'SERVICE_UOM',caption: this.$t('service_uom') , allowEditing: false },
					{dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false, visible: this.isShowItem }, 
					{dataField: 'ITEM_NAME',caption: this.$t('item_name') , allowEditing: false, visible: this.isShowItem },
					{dataField: 'QTY',caption: this.$t('p_count'), allowEditing: false, formatFloat: '2', summaryType: 'sum' },
					{dataField: 'TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, summaryType: 'sum'  }, 
					{dataField: 'PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4, summaryType: 'sum' },
					{dataField: 'ITEM_UOM',caption: this.$t('item_uom') , allowEditing: false, visible: this.isShowItem },
					{dataField: 'S_FR_DT2',  caption: this.$t('from_dt') , allowEditing: false},
					{dataField: 'S_FR_TIME',  caption: this.$t('from_time') , allowEditing: false, dataType: 'time'},
					{dataField: 'S_TO_DT2',  caption: this.$t('to_date') , allowEditing: false},
					{dataField: 'S_TO_TIME',  caption: this.$t('to_time') , allowEditing: false, dataType: 'time'},
					{dataField: 'SLIP_STATUS',caption: 'slip_status', allowEditing: false},
					{dataField: 'REMARK',caption: 'remark', allowEditing: false},
					{dataField: 'CRT_BY',caption: this.$t('crt_by'), allowEditing: false }
				]
			},
      async getPartnerTypeList() {
        this.dataList.lstPartnerType = await this._getCommonCodePar('CODC0010', '1');
        this.dataList.lstPartnerType.unshift({
          CODE: '',
          NAME: this.$t('all')
        });
				this.initHeader()
      },
  
      onAfterLoad() {
        //this.returnRows = this.$refs.grdDetail01.getDataSource().length;
      },
  
      onCellDbClick(_event) {
        this.modelSearch.P_CONSIGNOR_PK = _event.data.TCO_BUSPARTNER_PK;
        this.modelSearch.P_CONSIGNOR_NAME = _event.data.PARTNER_NAME;
        this.$refs.grdDetail02.loadData();
  
      },
  
      onRowPrepared(e) {
        if (e.rowType === "data") {
          if (e.data.ISTOTAL === 1) {
            e.rowElement.style.fontWeight = "bold"
            e.rowElement.style.background = "#FFECD9";
          }
        }
      },
  
      onClickButton(obj) {
        switch (obj) {
          case "btnSearch":
            this.$refs.grdDetail01.loadData();
            break;
          case "btnAddNew":
            this.$refs.refFormEntry.dialogIsShow = true;
            break;
          case "btnEdit":
            let selectRows = this.$refs.grdDetail01.getSelectRowsData().length;
            if (selectRows == 0) {
              this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
              return;
            }
            this.$refs.refFormEntry.modelMaster.PK = this.$refs.grdDetail01.getSelectRowsData()[0].PK;
            this.$refs.refFormEntry.modelMaster.TLG_DO_M_HIS_PK = this.$refs.grdDetail01.getSelectRowsData()[0].TLG_DO_M_HIS_PK;
            this.$refs.refFormEntry.dialogIsShow = true;
            break;
          case "btnSave":
            this.objClick = "btnSave";
            this.$refs.confirmDialog.showConfirm(
              this.$t("do_you_want_save")
            );
            break;
          case "btnDelete":
  
            if (this.$refs.grdDetail01.getSelectRowsData().length == 0) {
              this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
              return;
            }
            this.objClick = "btnDelete";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"), "warning");
            break;
          case "btnPrint1":
            if (!this._hasValue(this.modelSearch.P_CONSIGNOR_PK)) {
              this.showNotification("danger", this.$t("please_select_one_consignor"), "", 4000);
              return;
            }
            this.onReport('pdf');
            break;
          case "btnPrint2":
            if (!this._hasValue(this.modelSearch.P_CONSIGNOR_PK)) {
              this.showNotification("danger", this.$t("please_select_one_consignor"), "", 4000);
              return;
            }
            this.onReport('xlsx');
            break;
          case "btnSync":
            let selectRows2 = this.$refs.grdDetail01.getSelectRowsData().length;
            if (selectRows2 == 0) {
              this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
              return;
            }
            this.objClick = "btnSync";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_sync_data"));
            break;
          case "btnAgreeCF":
            if (this.objClick == "btnSave") {
              this.$refs.grdDetail01.saveData();
            } else if (this.objClick == "btnDelete") {
              this.$refs.grdDetail01.deleteRows2();
            } else if (this.objClick == "btnSync") {
              this.syncData();
            }
  
            break;
        }
      },
  
      onChangeField(obj) {
        switch (obj) {
          case "lstCompany1":
            this.LG_SEL_WMS_BIZ([
              this.modelSearch.P_TCO_COMPANY_PK
            ]);
            break;
        }
      },
  
      /*NOTE: */
      async SYS_SEL_LIST_COMPANY(_param) {
        const dso = {
          type: "list",
          selpro: "SYS_SEL_LIST_COMPANY",
          para: _param,
        };
        this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
        if (this.dataList.lstCompany1.length > 0) {
          this.modelSearch.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];
        }
        this.onChangeField("lstCompany1");
      },
      /*NOTE: */
      async LG_SEL_WMS_BIZ(_param) {
        const dso = {
          type: "list",
          selpro: "LG_SEL_WMS_BIZ",
          para: _param,
        };
        this.dataList.lstBizCenter1 = await this._dsoCall(dso, "select", false);
        if (this.dataList.lstBizCenter1.length > 0) {
          this.modelSearch.P_TAC_ABPL_PK = this.dataList.lstBizCenter1[0]["PK"];
        }
        //this.$refs.grdDetail01.reRender(); 
      },
      async getListCodes() {
        let lstCommoncode = await this._getCommonCode2(['CODC0010'], this.user.TCO_COMPANY_PK);
        this.dataList.lstPartnerType01 = lstCommoncode[0];
        this.dataList.lstPartnerType01.unshift({
          CODE: "",
          NAME: "All"
        });
  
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
            this.dataList.lstItemGrp.unshift({
              CODEKEY: "",
              CODEDESC: "All"
            });
            if (this.dataList.lstItemGrp.length > 0) {
              this.modelSearch.P_TLG_IT_ITEMGRP_PK = this.dataList.lstItemGrp[0].CODEKEY;
            }
            break;
        }
      },
  
      onPopup(obj) {
        this.objClick = obj;
        switch (obj) {
          case 'CUSTOMER01':
            this.$refs.delitoDialog.dialogIsShow = true;
            break;
        }
      },
      callBackDat2(item) {
        if (item) {
					this.txtConsignorPK = item.PK;
					this.txtConsignorName = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        }
      },
      callBackData(item) {
        if (item) {
          if (this.objClick == 'CUSTOMER01') {
            this.modelSearch.P_CONSIGNOR_PK = item.PK;
            this.modelSearch.P_CONSIGNOR_NAME = item.PARTNER_ID + " - " + item.PARTNER_NAME;
            this.modelSearch.P_PARTNER_TYPE = item.PARTNER_TYPE;
          }
        }
      },
  
      onClearData(obj) {
        switch (obj) {
          case 'CUSTOMER01':
            this.modelSearch.P_CONSIGNOR_PK = "";
            this.modelSearch.P_CONSIGNOR_NAME = "";
            break;
        }
  
      },
  
      async onReport(type) {
        let p_param = [this.modelSearch.P_TCO_COMPANY_PK,
          this.modelSearch.P_TAC_ABPL_PK,
          this.modelSearch.P_CONSIGNOR_PK,
          this.modelSearch.P_CONSIGNOR_NAME,
          this.modelSearch.P_SLIP_NO,
          this.modelSearch.P_SLIP_DATE_FR,
          this.modelSearch.P_SLIP_DATE_TO,
          this.modelSearch.P_RO_NO,
          this.modelSearch.P_TLG_IT_ITEMGRP_PK,
          this.modelSearch.P_ITEM,
          this.modelSearch.P_SERVICE,
          this.modelSearch.P_VIEW_TYPE,
          this.modelSearch.P_TRANS_TYPE,
          this.modelSearch.P_TRUCK_NO,
          this.modelSearch.P_PARTNER_TYPE
        ];
  
        let report_no = "01";
        let report_path = "";
        let report_name = "";
        let excel = [];
        let report_name_ext = type;
  
        switch (report_no) {
          case "01": {
            report_path = "report/CS/80/rpt_CS80131_01.xlsx";
            report_name = "rpt_CS80131_01." + report_name_ext;
  
            excel = [
              //sheet1
              {
                sheet: 1,
                insertRange: [{ range: "A1:K3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch.P_TAC_ABPL_PK],imageColumns: ["COM_PIC"] }, //header
                  { range: "A4:K7", proc: "CW_RPT_CS80131_01_1_NOCACHE", params: [...p_param] }, //master
                ],
                insertRows: [{ startRow: 9, proc: "CW_RPT_CS80131_01_2_NOCACHE", params: [...p_param], stringColumns: ["RO_NO", "RO_DATE"], subStyle: { font: { bold: true } } }],
              },
            ];
  
            break;
          }
  
          default:
            report_path = "";
            break;
        }
  
        if (!report_path) {
          this.showNotification(
            "danger",
            this.$t("please_select_report"),
            "",
            4000
          );
          return;
        }
  
        const res = await this.$axios.$get('/dso/makereport', {
          responseType: "blob",
          params: {
            template: report_path,
            excel: JSON.stringify(excel),
            convert: report_name_ext
          }
        });
        if (res) {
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
  
    }
  };
  </script>
  
  <style>
  .btn {
    min-width: 100px; min-height: 30px; max-width: 100px; max-height: 30px;
  }
  </style>
  