<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
  <v-row no-gutters class="pl-1 pr-1 pb-2">
    <v-col cols="12">
      <v-row class="pb-2">
        <v-col cols="1"></v-col>
        <v-col cols="2">
          <BaseCardLabel :title="$t('today')">
            <template v-slot:append>
              <DatePicker :isClearable="true" :defaultType="'today'" :isDisabled="true" :inputValue="get_today" @returnValue="get_today = $event"></DatePicker>
            </template>
          </BaseCardLabel>
        </v-col>
        <v-col cols="2">
          <BaseCardLabel :title="$t('do')" :value='TOP_BAR_DATA.C_DO' />
        </v-col>
        <v-col cols="2">
          <BaseCardLabel :title="$t('di')" :value='TOP_BAR_DATA.C_DI' />
        </v-col>
        <v-col cols="2">
          <BaseCardLabel :title="$t('picking')" :value='TOP_BAR_DATA.C_PICKING' />
        </v-col>
        <v-col cols="2">
          <BaseCardLabel :title="$t('out_completion')" :value='TOP_BAR_DATA.C_OUT_COMPLETION' />
        </v-col>
        <v-col cols="1" class="d-flex align-center pl-0">
          <div class="d-flex">
            <BaseButton icon_type="sync" :btn_text="$t('refresh_data')" @onclick="On_Click('REFRESH_DATA')" />
          </div>
        </v-col>
      </v-row>
      <v-row no-gutters class="pb-2">
        <v-col cols="12">
          <v-card>
            <v-row dense class="pl-5 pr-5">
							<v-col cols="2" offset="4">
								<v-row justify="end" class="mr-1">
									<GwImportExcelFile :label="$t('import_do_v2')" :impTempFile="imp_template_file" :impProc="imp_store_prod" :impStartRow="3" :impEndCol="impEndCol" :impAddParam="[imp_execkey]" @onAfterImport="onAfterImport"></GwImportExcelFile>
								</v-row>
							</v-col>
              <v-col cols="4">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('SEARCH')" />
                  <BaseButton icon_type="add_new" :btn_text="$t('new')" @onclick="On_Click('ADD_POP')" />
                  <BaseButton icon_type="update" :btn_text="$t('update')" @onclick="On_Click('MODIFY_POP')" />
                  <BaseButton icon_type="sync" :btn_text="$t('sync_data')" @onclick="On_Click('SYNC_DATA')" />
                  <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="On_Click('PRINT')" />
                </v-row>
              </v-col>
              <v-col cols="2">
                <BaseSelect :label="$t('list_report')" v-model="fReports" :lstData="lstReportList" item-text="NAME" item-value="CODE" />
              </v-col>
            </v-row>
            <v-row class="pl-5 pr-5">
              <v-col cols="2">
                <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
              </v-col>
              <v-col cols="2">
                <BaseSelect :label="$t('biz_center')" v-model="sel_Biz" :lstData="cbo_Biz" item-text="TEXT" item-value="PK" />
              </v-col>
              <v-col cols="2">
                <v-text-field clearable dense hide-details :label="$t('do_no')" v-model="txt_dono" @keypress.enter="On_Click('SEARCH')"></v-text-field>
              </v-col>
              <v-col cols="2">
                <v-text-field clearable dense hide-details :label="$t('ro_no')" v-model="txt_rono" @keypress.enter="On_Click('SEARCH')"></v-text-field>
              </v-col>
              <v-col cols="2">
                <v-text-field clearable dense hide-details :label="$t('truck_cont_no')" v-model="txt_truck_no" @keypress.enter="On_Click('SEARCH')"></v-text-field>
              </v-col>
              <v-col cols="1">
                <BaseSelect :label="$t('origin')" v-model="sel_origin" :lstData="cbo_origin" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
              </v-col>

              <v-col cols="1">
                <BaseSelect :label="$t('outgoing_type')" v-model="sel_outgoing" :lstData="cbo_outgoing" item-text="NAME" item-value="CODE" />
              </v-col>

            </v-row>
            <v-row class="pl-5 pr-5">
              <v-col cols="1">
                <date-picker :defaultType="'startOfMonth'" :isClearable="true" :isDisabled="false" :label="$t('do_from')" @returnValue="dt_dofr = $event"></date-picker>
              </v-col>
              <v-col cols="1">
                <date-picker :isClearable="true" :isDisabled="false" :label="$t('do_to')" @returnValue="dt_doto = $event"></date-picker>
              </v-col>
              <v-col cols="1">
                <date-picker :defaultType="''" :isClearable="true" :isDisabled="false" :label="$t('out_plan_from')" @returnValue="dt_outplan_fr = $event"></date-picker>
              </v-col>
              <v-col cols="1">
                <date-picker :defaultType="''" :isClearable="true" :isDisabled="false" :label="$t('out_plan_to')" @returnValue="dt_outplan_to = $event"></date-picker>
              </v-col>
              <v-col cols="2">
                <v-text-field dense :readonly="true" hide-details :label="$t('consignor')" v-model="txt_consignor" @keypress.enter="On_Click('SEARCH')">
                  <template v-slot:append>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="On_Click('CONSIGNOR')">mdi-window-restore</v-icon>
                      </template>
                    </v-tooltip>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="txt_consignor = '', txt_consignor_id = '', txt_consignor_pk = ''">mdi-eraser</v-icon>
                      </template>
                    </v-tooltip>
                  </template>
                </v-text-field>
              </v-col>
              <v-col cols="1">
                <BaseSelect :label="$t('partner_type')" v-model="sel_partner" :lstData="cbo_partner" item-text="NAME" item-value="CODE" />
              </v-col>
							<v-col cols="1">
								<v-text-field clearable dense hide-details :label="$t('item')" v-model="txtItem" @keypress.enter="On_Click('SEARCH')"></v-text-field>
							</v-col>
              <v-col cols="1">
                <BaseSelect :label="$t('scan_yn')" v-model="sel_scan_yn" :lstData="cbo_scan_yn" item-text="NAME" item-value="CODE" />
              </v-col>
              <v-col cols="1">
                <BaseSelect :label="$t('slip_status')" v-model="sel_status" :lstData="cbo_status" item-text="NAME" item-value="CODE" />
              </v-col>
              <v-col cols="1">
                <BaseSelect :label="$t('storage_type')" v-model="sel_storage_type" :lstData="cbo_storage_type" item-text="TEXT" item-value="PK" />
              </v-col>
              <v-col cols="1">
                <BaseSelect :label="$t('do_out_type')" v-model="sel_do_out_type" :lstData="cbo_do_out_type" item-text="NAME" item-value="CODE" />
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
      <v-row dense>
        <v-col cols="12" class=" pt-1">
          <DataGridView ref="grid_data" :header="headerDetail" 
						sel_procedure="CW_SEL_CS40010_01_NOCACHE" 
						:filter_paras="[sel_Company, txt_dono, txt_rono, sel_origin, txt_consignor,txt_consignor_pk, sel_partner, dt_dofr, dt_doto, sel_scan_yn,sel_outgoing, sel_status, dt_outplan_fr, dt_outplan_to, sel_Biz, txt_truck_no, sel_storage_type, sel_do_out_type, txtItem]" :max_height="limitHeight" @is_process="isProcessing = $event" select_mode="Multiple" @cellDblClick="On_Click('MODIFY_POP')" />
        </v-col>
      </v-row>
    </v-col>
  </v-row>
  <!-- ================================================================= POPUP ======================================================================================= -->
  <confirm-dialog ref="confirmDialog" @onConfirm="On_Click('AGREE_CONFIRM')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
  <dynamic-dialog ref="dlg_pop" :companyPK="Number(sel_Company)" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG"></dynamic-dialog>
  <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />

  <form-entry ref="refFormEntry" @callBackData="callBackData" />
  <GwLoading :visible="showLoading" />
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import DynamicDialog from "@/components/dialog/DynamicDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from '@/components/control/DatePicker';
import PartnerDialog from "@/components/dialog/CWPartnerDialog";
import FormEntry from "@/pages/CS/40/CS40010_POP00";

/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: {
    ConfirmDialog,
    AlertDialog,
    DynamicDialog,
    DatePicker,
    PartnerDialog,
    FormEntry

  },
  /*############### data ####################*/
  data: () =>
    ({
			impEndCol: 58,
      imp_template_file: 'report/CS/40/rpt_CS40010_imp_02.xlsx',
      imp_store_prod: 'CW_PRO_CS40010_IMP_2',
      imp_execkey: '',
			headerDetail: [],
      showLoading: false,
      dynamicHeader: [],
      codeLabel: "",
      nameLabel: "",
      dialogTitle: "",
      procedure: "",
      moreParas: null,
      autoSearch: false,
      action_dlg: "",
      sel_Company: "",
      cbo_Company: [],

      sel_storage_type: "",
      cbo_storage_type: [],

      sel_do_out_type: "",
      cbo_do_out_type: [],

      get_today: "",
      get_do: "",
      get_di: "",
      get_picking: "",
      get_out_completion: "",

      txt_dono: "",
      txt_rono: "",
      txt_truck_no: "",
      cbo_origin: [],
      sel_origin: "",
      txt_consignor: "",
      txt_consignor_id: "",
      txt_consignor_pk: "",
      txt_blno: "",
      dt_dofr: "",
      dt_doto: "",
      cbo_partner: [],
      sel_partner: "",
      cbo_outgoing: [],
      sel_outgoing: "",
      cbo_status: [],
      sel_status: "",
      dt_outplan_fr: "",
      dt_outplan_to: "",
      txt_item: "",
      txt_remark: "",

      dxg_data: [],
      p_cbo_out_status: [],
      dlg_get_do: false,
      dxg_getro: [],
      dxg_detail: [],

      cbo_version: [],
      sel_version: "",

      TOP_BAR_PARAM: ["C_DO", "C_DI", "C_PICKING", "C_OUT_COMPLETION"],
      TOP_BAR_DATA: null,

      select_data_grid: [],

      tlg_do_m_pk: "",
      tlg_do_m_version: "",

      btn_revision: true,
      btn_save: true,
      btn_confirm: true,
      btn_cancel: true,
      btn_delete: true,
      btn_upload: true,
      btn_GetDO: true,
      btn_save_file: true,

      dlg_upload_file: false,
      file_upload: [],
      file_remark: "",

      sel_Biz: "",
      cbo_Biz: [],

      ro_pk: "0",
      item_rows: "",
      btn_save_detail: true,
      btn_delete_detail: true,
      cbo_outgoing: [],
      lstStorageType: [],

      sel_scan_yn: "",
      cbo_scan_yn: [],

			txtItem: "",

      lstReportList: [],
      fReports: "",

      isRefresh: 0,
      objClick: "",
    }),
  /*############### created #######################*/
  created() {
		this.imp_execkey = this._uniqueID();
    this.cbo_storage_type = [
			{ PK: "", TEXT: this.$t('all') }, 
			{ PK: "MAN", TEXT: this.$t('manual') }, 
			{ PK: "AUTO", TEXT: this.$t('auto') }
		];
    this.TOP_BAR_DATA = this._initArray(this.TOP_BAR_PARAM);
    this.TOP_BAR_DATA = { C_DO: 0, C_DI: 0, C_PICKING: 0, C_OUT_COMPLETION: 0 };
    this.cbo_scan_yn = [
			{ CODE: "", NAME: this.$t("all") }, 
			{ CODE: "Y", NAME: this.$t("yes") }, 
			{ CODE: "N", NAME: this.$t("no") }, 
		];
    this.getCompanyList();
    this.getReportList();
		this.initHeader();
  },
  /*############### watch ######################*/
  watch: {
    sel_Company(val) {
      if (val) {
        this.getCommonCode("PARTNER_TYPE");
        this.getCommonCode("STATUS");
        this.getCommonCode("OUT_TYPE");
        this.getCommonCode("ORIGIN");
        this.getCommonCode("STORAGE_TYPE");
        this.getCommonCode("DO_OUT_TYPE");
        this.getBizCenter();
        this.On_TopBar();
      }
    },

    sel_version(val) {
      if (val) {
        this.On_CrtPop(val)
      }
    },
    dlg_get_do(val) {
      if (val) {
        setTimeout(() => {
          this.$refs.gridPopD.Clear();
          this.$refs.gridPopM.Clear();
          this.item_rows = "";
        }, 100);
      }
    }

  },
  /*############### computed ######################*/
  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    limitHeight() {
      return (this.windowHeight - 370)
    },
    scroll_height() {
      return (this.windowHeight / 2) + 20
    },
    limitHeightp() {
      return (this.windowHeight - 400)
    },
    limitHeight3() {
      return (this.windowHeight - 650)
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    }
  },
  mounted() {
    this.sel_Company = this.user.TCO_COMPANY_PK;
    this.get_today = this._CurrentDate("");
  },
  methods: {
		async onMake1DI(key){
			const dso3 = { type: 'process', updpro: 'CW_PRO_CS40010_5', para: [key]}
			const res3 = await this._dsoCall(dso3, 'process', false)
			if(res3){
				if(res3.length>0){
					this.showNotification("success",this.$t("create_di_completed!"),"",3000)
					this.imp_execkey = this._uniqueID();
				}else{
					this.showNotification("danger",this.$t("create_di_error!"),"",5000)
				}
			}
		},
		async onConfirmDO(key){
			const dso2 = { type: 'process', updpro: 'CW_PRO_CS40010_4', para: [this.sel_Company, key, 'Y']}
			const res2 = await this._dsoCall(dso2, 'process', false)
			if(res2){
				if(res2.length>0){
					this.showNotification("success",this.$t("confirm_do_completed!"),"",3000)
					this.onMake1DI(res2[0].PK)
				}else{
					this.showNotification("danger",this.$t("confirm_do_error!"),"",5000)
				}
			}
		},
		async onAfterImport(){ // đọc data excel và tạo các phiếu DO
			const dso1 = { type: 'process', updpro: 'CW_PRO_CS40010_1', para: [this.imp_execkey], }
			const res1 = await this._dsoCall(dso1, 'process', false)
			if(res1){
				if(res1.length>0){
					// 341570849576878,341570849576954,341570849576930,341570849576942,341570849576898,341570849576918,341570849577006,341570849576974,341570849576986
					this.showNotification("success",this.$t("created_do_completed!"),"",3000)
					this.onConfirmDO(res1[0].PK)
				}else{
					this.showNotification("danger",this.$t("created_do_error!"),"",5000)
				}
			}
		},
		initHeader(){
			this.headerDetail = [
				{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
				{ dataField: 'REVISION', caption: this.$t('version'), allowEditing: false },
				{ dataField: 'SLIP_STATUS_NM', caption: this.$t('status'), allowEditing: false },
				{ dataField: 'DO_NO', caption: this.$t('do_no'), allowEditing: false },
				{ dataField: 'DO_DATE2', caption: this.$t('do_date'), allowEditing: false },
				{ dataField: 'OUT_PLAN_DATE2', caption: this.$t('out_plan_date'), allowEditing: false },
				{ dataField: 'RO_NO', caption: this.$t('ro_no'), allowEditing: false },
				{ dataField: 'RO_DATE', caption: this.$t('ro_date'), allowEditing: false },
				{ dataField: 'DO_CONSIGNOR_ID', caption: this.$t('consignor_code'), allowEditing: false },
				{ dataField: 'DO_CONSIGNOR_NM', caption: this.$t('consignor_name'), allowEditing: false },
				{ dataField: 'TRUCK_NO', caption: this.$t('truck_cont_no'), allowEditing: false },
				{ dataField: 'DO_OUT_TYPE', caption: this.$t('do_out_type'), allowEditing: false },
				{ dataField: 'OUT_STATUS', caption: this.$t('outgoting_status'), allowEditing: false },
				{ dataField: 'OUT_TYPE', caption: this.$t('outgoting_type'), allowEditing: false },
				{ dataField: 'STORAGE_TYPE', caption: this.$t('storage_type'), allowEditing: false },
				{ dataField: 'PALLET_COUNT', caption: this.$t('pallet_count'), allowEditing: false, formatFloat: '0', summaryType: 'sum' },
				{ dataField: 'WEIGHT_UNIT', caption: this.$t('w_count'), allowEditing: false, visible: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
				{ dataField: 'QTY', caption: this.$t('count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },
				{ dataField: 'TOTAL_WEIGHT', caption: this.$t('qty_kg'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, summaryType: 'sum' },
				{ dataField: 'SCAN_COUNT', caption: this.$t('scan_pallet'), allowEditing: false, formatFloat: '0', summaryType: 'sum', width: 80 },
				{ dataField: 'SCAN_QTY', caption: this.$t('scan_box'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum', width: 80 },
				{ dataField: 'SCAN_TOTAL_WEIGHT', caption: this.$t('scan_total_weight'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, summaryType: 'sum', width: 110 },
				{ dataField: 'ITEM_COUNT', caption: this.$t('item_count'), allowEditing: false },
				{ dataField: 'R_DESCRIPTION', caption: this.$t('remark'), allowEditing: false },
				{ dataField: 'TRUCK_IO_TIME', caption: this.$t('truck_in_out_time'), allowEditing: false },
				{ dataField: 'BL_NO', caption: this.$t('bl_no'), allowEditing: false },
				{ dataField: 'CN_NO', caption: this.$t('cn_no'), allowEditing: false },
				{ dataField: 'ORIGIN', caption: this.$t('origin'), allowEditing: false },
				{ dataField: 'R_FR_DT', caption: this.$t('start_time'), allowEditing: false },
				{ dataField: 'R_TO_DT', caption: this.$t('end_time'), allowEditing: false },
				{ dataField: 'R_DOCK', caption: this.$t('dock'), allowEditing: false },
				{ dataField: 'TEMP', caption: this.$t('temperature'), allowEditing: false },
				{ dataField: 'R_SEAL', caption: this.$t('seal_no'), allowEditing: false },
				{ dataField: 'SERVICE_NAME', caption: this.$t('item_service_name'), allowEditing: false },
				{ dataField: 'ELECTRICITY_CHARGE', caption: this.$t('electricity_charge'), allowEditing: false },
				{ dataField: 'MADE_BY', caption: this.$t('made_by'), allowEditing: false },
				{ dataField: 'SYNC_YN', caption: this.$t('sync_yn'), allowEditing: false }
			]
		},
    callBackData(obj) {
      if (obj == 1) {
        this.On_Click('SEARCH');
        // this.onClickButton("btnSearch");
        // this.onChangeField('viewDataByDate');
      }
    },

    async getReportList() {
      const dso = {
        type: "list",
        selpro: "CW_GET_REPORT_LIST_01",
        para: ["LGCM0050", "CS40010"] //type array[]
      };
      this.lstReportList = await this._dsoCall(dso, "select", false);
      if (this.lstReportList.length > 0) {
        this.fReports = this.lstReportList[0].CODE;
      }
    },

    async getCompanyList() {
      const dso = {
        type: "list",
        selpro: "sys_sel_list_company",
        para: [this.user.PK]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.cbo_Company = result;
      }
    },
    async getBizCenter() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: [this.sel_Company],
      };

      const result = await this._dsoCall(dso, "select", false);

      if (result) {
        this.cbo_Biz = result;
      }

    },
    On_Click(obj) {
      this.action_dlg = obj;
      switch (obj) {
        case "CONSIGNOR":
          this.$refs.partnerDialog.dialogIsShow = true
          break;
        case "CONSIGNOR_POP":
          this.$refs.partnerDialog.dialogIsShow = true
          break;
        case "ADD_POP":

          this.On_Click("NEW");
          this.$refs.refFormEntry.DLG_NEW_UPDATE = true;
          //this.DLG_NEW_UPDATE = true;

          break;
        case "MODIFY_POP":

          this.select_data_grid = this.$refs.grid_data.getSelectRowsData();

          if (this.select_data_grid.length == 0) {
            this.$refs.alertDialog.showAlert("warning", "Error", "PLS_CHOOSE_ONE_ROW_TO_UPDATE");
            return;
          }
          this.$refs.refFormEntry.tlg_do_m_pk = this.select_data_grid[0].PK;
          this.$refs.refFormEntry.tlg_do_m_version = this.select_data_grid[0].REVISION;
          this.$refs.refFormEntry.tlg_do_m_his_pk = this.select_data_grid[0].TLG_DO_M_HIS_PK;
          this.$refs.refFormEntry.DLG_NEW_UPDATE = true;

          // this.tlg_do_m_pk = this.select_data_grid[0].PK;
          // this.tlg_do_m_version = this.select_data_grid[0].REVISION;
          // this.tlg_do_m_his_pk = this.select_data_grid[0].TLG_DO_M_HIS_PK;
          //alert(this.tlg_do_m_pk)
          //console.log(this.select_data_grid);
          //this.Get_VersionByDO(this.tlg_do_m_pk, this.tlg_do_m_his_pk);
          //this.On_GridDetailPop(this.tlg_do_m_his_pk);

          // this.DLG_NEW_UPDATE = true;
          // this.On_CrtPop(this.tlg_do_m_his_pk);
          break;
        case "SEARCH":
          this.On_GridSearch();
          break;

        case "SYNC_DATA":

          // this.select_data_grid = this.$refs.grid_data.getSelectRowsData();
          // this.isRefresh = 0;
          // if (this.select_data_grid.length == 0) {
          //   this.$refs.alertDialog.showAlert("warning", "Error", "PLS_CHOOSE_ONE_DO_TO_SYNC");
          //   return;
          // }
          // var list_do = this.select_data_grid;

          // list_do.forEach(item => {
          //   this.On_SyncData(item.PK)
          // });
          this.On_SyncData('')

          break;
        case "REFRESH_DATA":
          this.On_RefreshData('');
          break;

        case "PRINT":
          this.select_data_grid2 = this.$refs.grid_data.getSelectRowsData();
          if (this.select_data_grid2.length == 0) {
            this.$refs.alertDialog.showAlert("warning", "Error", "PLS_CHOOSE_ONE_DO_TO_PRINT");
            return;
          }
          // if (this.select_data_grid2[0].OUT_STATUS != "COMPLETE")
          // {
          //   return;
          // }      
          this.onReport(this.select_data_grid2[0].PK, this.select_data_grid2[0].TCO_BUSPLACE_PK)
          break;

        case 'AGREE_CONFIRM':
          switch (this.objClick) {
            case "MAKE_DI":
              this.onMakeDI();
              break;
          }
          break;
      }
    },
    async getCommonCode(obj) {
      var Param = [];
      switch (obj) {
        case "PARTNER_TYPE":
          this.Param = "CODC0010";
          break;
        case "ORIGIN":
          this.Param = "LGCM0210";
          break;
        case "STATUS":
          this.Param = "CS0004";
          break;
        case "OUT_TYPE":
          this.Param = "CS0002";
          break;
        case "OUT_GOING":
          this.Param = "CS0001";
          break;
        case "STORAGE_TYPE":
          this.Param = "LGIN0220";
          break;
        case "DO_OUT_TYPE":
          this.Param = "CS0044";
          break;

      }
      const result = await this._getCommonCode(this.Param, this.sel_Company);
      var para = {
        CODE: "",
        NAME: this.$t('select_all')
      };
      //console.log(result)
      if (result.length > 0) {
        switch (obj) {
          case "PARTNER_TYPE":
            var push_result = result;
            push_result.unshift(para);
            this.cbo_partner = push_result;
            this.sel_partner = "";
            break;
          case "ORIGIN":
            //var push_result = result;
            //    push_result.push(para);
            this.cbo_origin = result;
            //this.sel_origin = 'ALL'; 
            break;
          case "STATUS":
            var push_result = result;
            push_result.unshift(para);
            this.cbo_status = push_result;
            this.sel_status = "";
            break;
          case "OUT_TYPE":
            var push_result = result;
            push_result.unshift(para);
            this.cbo_outgoing = push_result;
            this.sel_outgoing = "";

            break;
          case "OUT_GOING":
            this.p_cbo_out_status = result;
            break;
          case "STORAGE_TYPE":
            this.lstStorageType = result;

            break;
          case "DO_OUT_TYPE":
            var push_result = result;
            push_result.unshift(para);
            this.cbo_do_out_type = push_result;
            this.sel_do_out_type = "";
            break;
        }
      }
    },
    CallBack_DLG() {

    },
    handleReturnedPartner(data) {
      switch (this.action_dlg) {
        case "CONSIGNOR":
          this.txt_consignor_pk = `${data.PK}`;
          this.txt_consignor_id = `${data.PARTNER_ID}`;
          this.txt_consignor = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
          this.sel_partner = `${data.PARTNER_TYPE}`;
          break;

      }

    },
    async On_TopBar() {
      var sp = "CW_SEL_CS40010_SUM_NOCACHE";
      var param = [this.sel_Company, this.get_today];
      const dso = {
        type: 'control',
        selpro: sp,
        para: param
      }
      const result = await this._dsoCall(dso, 'select', false)
      //console.log(result);
      if (result) {
        this.TOP_BAR_DATA = result;
      }
    },
    async On_GridSearch() {
      //console.log(this.$refs)
      this.$refs.grid_data.loadData();
      /*this.sp = "CW_SEL_CS40010_01";  
      const dso = 
      { 

type: 'grid',  

selpro: this.sp, 

para: [this.sel_Company, this.txt_dono, this.txt_rono, this.sel_origin, this.txt_consignor, 

 this.txt_consignor_pk, this.sel_partner, this.dt_dofr, this.dt_doto, this.txt_blno, 

 this.sel_outgoing, this.sel_status, this.dt_outplan_fr, this.dt_outplan_to, this.txt_item, this.txt_remark]
      };
      const result = await this._dsoCall(dso, 'select', false) ; 
      //console.log(result);
      if(result) 
      	{  

this.dxg_data = result;    
      	}  */
    },
    On_SelGridSearch(e) {
      //console.log(e);
      /*if(e.rowType == 'data')
      { 

this.select_data_grid = e.data; 
      }*/

    },

    async On_SyncData(P_PK) {
      const dso = {
        type: "process",
        updpro: "CW_DO_SYNC",
        para: [P_PK]
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result) {
        this.showNotification("success", "Information", this.$t("success"));
        this.$refs.grid_data.loadData();
      }
    },

    async On_RefreshData() {
      this.showLoading = true;
      if (await this._dsoCall({
          type: "process",
          updpro: "CW_GET_WMS_DI_F",
          para: [null]
        }, "process", false)) {
        this.showNotification("success", "Information", this.$t("success"));
      }
      this.showLoading = false;
    },

    async onReport(PK, TCO_BUSPLACE_PK) {
      let p_param = [PK];
      let report_no = this.fReports;
      let report_path = "";
      let report_name = "";
      let excel = [];
      let report_name_ext = "pdf";

      switch (report_no) {
        case "06": {
          report_path = "report/CS/40/rpt_CS40010_06.xlsx";
          report_name = "CS40010_06." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{ range: "A1:Z3", proc: "CW_RPT_BUSPLACE_INFO", params: [TCO_BUSPLACE_PK] }, //header
                { range: "A4:Z28", proc: "CW_RPT_CS40010_01_1", params: [...p_param] }, //master
              ],
              insertRows: [{ startRow: 17, proc: "CW_RPT_CS40010_06_2", params: [...p_param], stringColumns: ["ITEM_CODE", "ITEM_NAME"], }],
            },
          ];
        }
        break;
        case "01": {
          report_path = "report/CS/40/rpt_CS40010_01.xlsx";
          report_name = "rpt_CS40010_01." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{ range: "A1:Z3", proc: "CW_RPT_BUSPLACE_INFO", params: [TCO_BUSPLACE_PK] }, //header
                { range: "A4:Z25", proc: "CW_RPT_CS40010_01_1", params: [...p_param] }, //master
              ],
              insertRows: [{ startRow: 17, proc: "CW_RPT_CS40010_01_2", params: [...p_param], stringColumns: ["ITEM_CODE", "ITEM_NAME"], }],
            },
          ];
        }
        break;
      case "05": {
        report_path = "report/CS/40/rpt_CS40010_05.xlsx";
        report_name = "rpt_CS40010_05." + report_name_ext;

        excel = [
          //sheet1
          {
            sheet: 1,
            insertRange: [{ range: "A1:Z3", proc: "CW_RPT_BUSPLACE_INFO", params: [TCO_BUSPLACE_PK] }, //header
              { range: "A4:Z25", proc: "CW_RPT_CS40010_01_1", params: [...p_param] }, //master
            ],
            insertRows: [{ startRow: 17, proc: "CW_RPT_CS40010_01_2", params: [...p_param], stringColumns: ["ITEM_CODE", "ITEM_NAME"], }],
          },
        ];
      }
      break;

      case "02": {
        report_path = "report/CS/40/rpt_CS40010_02.xlsx";
        report_name = "rpt_CS40010_02." + report_name_ext;

        excel = [
          //sheet1
          {
            sheet: 1,
            insertRange: [{ range: "A1:Z3", proc: "CW_RPT_BUSPLACE_INFO", params: [TCO_BUSPLACE_PK] }, //header
              { range: "A4:Z25", proc: "CW_RPT_CS40010_01_1", params: [...p_param] }, //master
            ],
            insertRows: [{ startRow: 17, proc: "CW_RPT_CS40010_02_2", params: [...p_param], stringColumns: ["ITEM_CODE", "ITEM_NAME"], }],
          },
        ];
      }
      break;

      case "03": {
        report_path = "report/CS/40/rpt_CS40010_03.xlsx";
        report_name = "rpt_CS40010_03." + report_name_ext;

        excel = [
          //sheet1
          {
            sheet: 1,
            insertRange: [{ range: "A1:Z3", proc: "CW_RPT_BUSPLACE_INFO", params: [TCO_BUSPLACE_PK] }, //header
              { range: "A4:Z25", proc: "CW_RPT_CS40010_03_1", params: [...p_param] }, //master
            ],
            insertRows: [{
              startRow: 17,
              proc: "CW_RPT_CS40010_03_2_NOCACHE",
              params: [...p_param],
              stringColumns: ["ITEM_CODE", "ITEM_NAME"],
              subStyle: {
                font: {
                  bold: true,
                },
                fill: {
                  type: 'pattern',
                  pattern: 'solid',
                  fgColor: {
                    argb: 'FFE599'
                  },
                  bgColor: {
                    argb: 'FFE599'
                  }
                }
              }
            }],
          },
        ];

        break;
      }
      case "04": {
        report_name_ext = "xlsx";
        report_path = "report/CS/40/rpt_CS40010_03.xlsx";
        report_name = "rpt_CS40010_03." + report_name_ext;

        excel = [
          //sheet1
          {
            sheet: 1,
            insertRange: [{ range: "A1:Z3", proc: "CW_RPT_BUSPLACE_INFO", params: [TCO_BUSPLACE_PK] }, //header
              { range: "A4:Z25", proc: "CW_RPT_CS40010_03_1", params: [...p_param] }, //master
            ],
            insertRows: [{
              startRow: 17,
              proc: "CW_RPT_CS40010_03_2_NOCACHE",
              params: [...p_param],
              stringColumns: ["ITEM_CODE", "ITEM_NAME"],
              subStyle: {
                font: {
                  bold: true,
                },
                fill: {
                  type: 'pattern',
                  pattern: 'solid',
                  fgColor: {
                    argb: 'FFE599'
                  },
                  bgColor: {
                    argb: 'FFE599'
                  }
                }
              }
            }],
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
          excel: JSON.stringify(excel),
          convert: report_name_ext
        }
      });

      if (res) {
        this._ExcelSaveAs(res, report_name);
      } else {
        this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
      }

    },

  }
};
</script>
