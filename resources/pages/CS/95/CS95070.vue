<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-row no-gutters>
    <v-col md="12">
      <v-card class="pa-2 py-0 rounded" outlined tile>
        <v-row align="center" justify="space-between">
          <v-col md="1" class="pt-3">
          </v-col>
          <v-col md="2" class="pt-3">
            <date-picker :inputValue="P_SHOW_DATE" :label="$t('date')" @returnValue="P_SHOW_DATE = $event" placeholder=" " outlined></date-picker>
          </v-col>
          <v-col md="2" class="pt-3">
            <v-text-field v-model="modelShow.TOTAL" :label="$t('total')" readonly dense hide-details outlined filled />
          </v-col>
          <v-col md="2" class="pt-3">
            <v-text-field v-model="modelShow.PROCESSING" :label="$t('save')" readonly dense hide-details outlined filled />
          </v-col>
          <v-col md="2" class="pt-3">
            <v-text-field v-model="modelShow.CAN_GO_OUT" :label="$t('cancel')" readonly dense hide-details outlined filled />
          </v-col>
          <v-col md="2" class="pt-3">
            <v-text-field v-model="modelShow.COMPLETED" :label="$t('complete')" readonly dense hide-details outlined filled />
          </v-col>
          <v-col md="1" class="pt-3">
          </v-col>
        </v-row>

      </v-card>
      <v-card class="pa-2 py-0 rounded" outlined tile>
        <v-row class="pt-1" align="center" justify="space-between">
          <v-col md="4" class="pt-2">
            <BaseSelect :label="$t('company')" v-model="fCOMPANY_PK" :lstData="lstCompany" item-text="TEXT" item-value="PK" disableSearch />
          </v-col>
          <v-col md="2" class="pt-2">
            <BaseSelect :label="$t('biz_center')" v-model="fBIZCENTER_PK" :lstData="lstBiz" item-text="TEXT" item-value="PK" disableSearch />
          </v-col>
          <v-col md="2" class="pt-2" align="center">
            <i style="color:red; ">{{$t('rows')}} : {{this.itemsCount}} </i>
          </v-col>
          <v-col md="4" class="pt-2" align="right" justify="space-between">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="masterSearch" />
              <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" @onclick="masterAddNew" />
              <BaseButton icon_type="update" :btn_text="$t('update')" :disabled="isProcessing" @onclick="masterUpdate" />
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
            <BaseDatePicker :label="$t('slip_date_from')" v-model="fSLIP_DATE_FROM" default />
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
            <BaseInput v-model="fRO_NO" :label="$t('ro_no')" @keyPressEnter="masterSearch" />
          </v-col>
          <v-col md="1" class="pt-0">
            <BaseDatePicker :label="$t('ro_date_from')" v-model="fRO_DATE_FROM"  />
          </v-col>
          <v-col md="1" class="pt-0">
            <BaseDatePicker :label="$t('ro_date_to')" v-model="fRO_DATE_TO"  />
          </v-col>
          <v-col md="2" class="pt-0" align="right" justify="space-between">
            <BaseInput v-model="fORD_SLIP_NO" :label="$t('ord_slip_no')" @keyPressEnter="masterSearch" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput v-model="fCONSIGNOR" :label="$t('consignor')" @keyPressEnter="masterSearch" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput v-model="fVENDOR" :label="$t('vendor')" @keyPressEnter="masterSearch" />
          </v-col>
          <v-col md="1" class="pt-0">
            <BaseInput v-model="fSTORE" :label="$t('store')" @keyPressEnter="masterSearch" />
          </v-col>
          <v-col md="1" class="pt-0" align="right" justify="space-between">
            <BaseInput v-model="fITEM_SEARCH" :label="$t('item')" @keyPressEnter="masterSearch" />
          </v-col>                   
        </v-row>
      </v-card>

      <v-row class="pt-1" align="center" justify="space-between">
        <v-col md="12" class="pt-0">
          <DataGridView ref="grdMaster" :header="header1" sel_procedure="CW_SEL_CS95070_1_NOCACHE" upd_procedure="CW_UPD_CS95070_1" :filter_paras="[ fCOMPANY_PK, fBIZCENTER_PK, fSLIP_NO, fSLIP_DATE_FROM, fSLIP_DATE_TO, fTRUCK_TYPE, fSLIP_STATUS, fTRUCK_NO, fDRIVE_NAME, fREMARK, fRO_NO, fRO_DATE_FROM, fRO_DATE_TO, fCONSIGNOR, fSTORE, fITEM_SEARCH, fVENDOR,fORD_SLIP_NO ]" :update_paras="[ 'PK', 'DATE_IN', 'TIME_IN', 'DATE_OUT', 'TIME_OUT', 'DESCRIPTION' ]" :max_height="limitHeight" @is_process="isProcessing = $event" @setDataSource="onAfterLoadGrid(1)" @onRowPrepared="onRowPrepared" @cellDblClick="cellDblClick1" />
        </v-col>
      </v-row>

      <AlertDialog ref="alertDialog" />
      <ConfirmDialog ref="confirmDialog" :dialogInfo="[$t('do_you_want_delete')]" @onConfirm="onDelete()" />
      <ConfirmDialog ref="confirmDialog2" :dialogInfo="[$t('do_you_want_confirm_this_slip')]" @onConfirm="onCONFIRM()" />
      <ConfirmDialog ref="confirmDialog3" :dialogInfo="[$t('do_you_want_cancel_this_slip')]" @onConfirm="onCANCEL()" />
      <AlertDialog ref="alertDialog" />

      <form-entry ref="refFormEntry" @callBackData="callBackData" />
    </v-col>
  </v-row>

</v-container>
</template>
<script>
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import FormEntry from "@/pages/CS/95/CS95070_POP01";

export default {
  layout: "default",
  middleware: "user",
  components: {
    AlertDialog,
    ConfirmDialog,
    FormEntry
  },
  data: () => ({
		header1:[],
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
    fRO_DATE_FROM: null,
    fRO_DATE_TO: null,
    fITEM_SEARCH: null,
    fRO_NO: null,
		fORD_SLIP_NO: null,
    fVENDOR: null,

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
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.67;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  created() {
    
    this.loadCommentCode();
    this.onDashBoard([this._CurrentDate()]);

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
    P_SHOW_DATE(val)
    {
       this.onDashBoard([val]);
    }
  },

  methods: {
		cellDblClick1(){
			let row = this.$refs.grdMaster.getSelectRowsData()[0];
			this.$refs.refFormEntry.modelMaster01.PK = row.PK;
			this.$refs.refFormEntry.dialogIsShow = true;
		},
		initHeader(){
			this.header1 = [ 
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
        { dataField: 'CONSIGNOR', caption: this.$t('consignor'), allowEditing: false, width: 150 },  
				{ dataField: 'SLIP_DATE', caption: this.$t('slip_date'), allowEditing: false, dataType: 'date' },
				{ dataField: 'SLIP_NO', caption: this.$t('slip_no'), allowEditing: false },
        { dataField: 'CFM_SLIP_NO', caption: this.$t('cfm_slip_no'), allowEditing: false },
        { dataField: 'STORE_NAME', caption: this.$t('store_name'), allowEditing: false },
        { dataField: 'VEN_NM', caption: this.$t('vendor_name'), allowEditing: false },
        { dataField: 'RO_NO', caption: this.$t('ro_no'), allowEditing: false },
        { dataField: 'RO_DATE', caption: this.$t('ro_date'), allowEditing: false, visible: true },
				{ dataField: 'TRUCK_NO', caption: this.$t('truck_no'), allowEditing: false, },
        { dataField: 'TRUCK_NO_D', caption: this.$t('truck_no'), allowEditing: false },
				{ dataField: 'DRIVER_NAME', caption: this.$t('drive_name'), allowEditing: false },
				{ dataField: 'TRUCK_TYPE', caption: this.$t('truck_type'), allowEditing: false },
				{ dataField: 'SLIP_STATUS', caption: this.$t('slip_status'), allowEditing: false, lookup: { dataSource: this.lstSlipStatus, displayExpr: 'NAME', valueExpr: 'CODE', }, },				      
				{ dataField: 'QTY', caption: this.$t('qty'), allowEditing: true, formatFloat: this.f_num2, summaryType: 'sum' },
				{ dataField: 'TOTAL_WEIGHT', caption: this.$t('total_weight'), allowEditing: false, formatFloat: this.f_num3, summaryType: 'sum'},
				{ dataField: 'DELI_CBM', caption: this.$t('deli_cbm'), allowEditing: false, formatFloat: this.f_num6, summaryType: 'sum' },
				{ dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: false, },
				{ dataField: 'CRT_BY', caption: this.$t('create_by'), allowEditing: false },
				{ dataField: 'CONFIRM_BY', caption: this.$t('confirm_by'), allowEditing: false },
				{ dataField: 'PK', caption: this.$t('pk'), visible: false, }, 
			]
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
        selpro: "CW_SEL_CS95070_2_NOCACHE",
        para: _param,
      };
      let rData = await this._dsoCall(dso, "select", false);
      this.modelShow = {...rData,};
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
      this.$refs.refFormEntry.lstCompany = [...this.lstCompany];

      const dso2 = {
        type: "list",
        selpro: "CW_SEL_CS95070_0_NOCACHE",
        para: param,
      };
      let result = await this._dsoCall(dso2, "select", false);
      this.lstTruckType = result;
      this.$refs.refFormEntry.lstTruckType = [...result];
  
      let lstCommoncode = await this._getCommonCode2(
         ["CS0004","CS0001"],
         this.user.TCO_COMPANY_PK
      );
      this.lstSlipStatus = lstCommoncode[0];
      this.$refs.refFormEntry.lstSlipStatus = [...lstCommoncode[0]];
      this.$refs.refFormEntry.lstOutStatus = [...lstCommoncode[1]];
      // this.$refs.refFormEntry.lstStorageType = [...lstCommoncode[2]];
      // this.$refs.refFormEntry.lstTruckType = [...lstCommoncode[3]];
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

    onSaveData()
    {      
      this.$refs.grdMaster.saveData();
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

    masterAddNew() {
      this.$refs.refFormEntry.lstCompany = this.lstCompany;
      this.$refs.refFormEntry.lstSlipStatus = this.lstSlipStatus;
      this.$refs.refFormEntry.lstTruckType = this.lstTruckType;
      this.$refs.refFormEntry.dialogIsShow = true;
			
    },
    masterCellDblClickData()
    {
      this.masterUpdate();
    },
    masterUpdate() {
      if (this.$refs.grdMaster.getSelectRowsData().length > 0) {
        let row = this.$refs.grdMaster.getSelectRowsData()[0];
        this.$refs.refFormEntry.modelMaster01.PK = row.PK;
				this.$refs.refFormEntry.lstCompany = this.lstCompany;
				this.$refs.refFormEntry.lstSlipStatus = this.lstSlipStatus;
				this.$refs.refFormEntry.lstTruckType = this.lstTruckType;
        this.$refs.refFormEntry.dialogIsShow = true;
      }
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

      async onReport(PK, TCO_BUSPLACE_PK,type) {
        let report_no = "01";
        let report_path = "";
        let report_name = "";
        let excel = [];
        switch(report_no) { 
          case "01": {
            report_path = "report/CS/95/rpt_CS95070_01.xlsx"; 
            report_name = "rpt_CS95070_01."+type; 
            excel = [
              {
                sheet: 1,
                insertRows: [ 
									{ startRow: 5, proc: "CW_RPT_CS95070_01_2_NOCACHE", params: [PK], } 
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
  },
};
</script>
