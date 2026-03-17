<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-row no-gutters>
    <v-col md="12">
      <v-card class="pa-2 py-0 rounded" outlined tile>
        <v-row class="pt-1" align="center" justify="space-between">
          <v-col md="4" class="pt-2">
            <BaseSelect :label="$t('company')" v-model="fCOMPANY_PK" :lstData="lstCompany" item-text="TEXT" item-value="PK" disableSearch />
          </v-col>
          <v-col md="2" class="pt-2">
            <BaseSelect :label="$t('biz_center')" v-model="fBIZCENTER_PK" :lstData="lstBiz" item-text="TEXT" item-value="PK" disableSearch />
          </v-col>
          <v-col md="2" class="pt-2" align="center">
            <!-- <i style="color:red; ">{{$t('rows')}} : {{this.itemsCount}} </i> -->
          </v-col>
          <v-col md="4" class="pt-2" align="right" justify="space-between">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="masterSearch()" />
              <BaseButton icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="masterAddNew()" />
              <BaseButton icon_type="update" :btn_text="$t('update')" :disabled="isProcessing" @onclick="masterUpdate()" />
            </v-row>
          </v-col>
        </v-row>

        <v-row class="pt-0" >
          <v-col md="2" class="pt-0">
						<BaseInput v-model="fCONSIGNOR" :label="$t('consignor')" @keyPressEnter="masterSearch()" />
          </v-col>
          <v-col md="1" class="pt-0">
            <BaseDatePicker :label="$t('slip_date_from')" v-model="fSLIP_DATE_FROM" default />
          </v-col>
          <v-col md="1" class="pt-0">
            <BaseDatePicker :label="$t('slip_date_to')" v-model="fSLIP_DATE_TO" default />
          </v-col>
          <v-col md="2" class="pt-0">
						<BaseInput v-model="fSLIP_NO" :label="$t('slip_no')" @keyPressEnter="masterSearch()" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput v-model="fORD_SLIP_NO" :label="$t('ord_slip_no')" @keyPressEnter="masterSearch()" />
          </v-col>
          <v-col md="1" class="pt-0">
            <BaseSelect :label="$t('slip_satus')" v-model="fSLIP_STATUS" :lstData="lstSlipStatus" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
          </v-col>
        </v-row>
      </v-card>

      <v-row class="pt-1" align="center" justify="space-between">
        <v-col md="12" class="pt-0">
          <DataGridView ref="grdMaster" :header="header1" sel_procedure="CW_SEL_CS95060_1_NOCACHE" upd_procedure="CW_UPD_CS95060_1" :filter_paras="filterPara1" :update_paras="[ 'PK', 'DATE_IN', 'TIME_IN', 'DATE_OUT', 'TIME_OUT', 'DESCRIPTION' ]" :max_height="limitHeight" @is_process="isProcessing = $event"  @cellDblClick="cellDblClick1"/>
        </v-col>
      </v-row>

      <form-entry ref="refFormEntry" @callBackData="callBackData" />
    </v-col>
  </v-row>

</v-container>
</template>

<script>
import FormEntry from "@/pages/CS/95/CS95060_POP01";

export default {
  layout: "default",
  middleware: "user",
  components: {
    FormEntry
  },
  data: () => ({
    header1: [],

    lstCompany: [],
    lstBiz: [],
    lstSlipStatus: [],

    lstTruckType: [],

    fCOMPANY_PK: null,
    fBIZCENTER_PK: null,
    fSLIP_DATE_FROM: null,
    fSLIP_DATE_TO: null,
    fSLIP_NO: null,
    fCONSIGNOR: null,
    fORD_SLIP_NO: null,
    fSLIP_STATUS: null,

    f_num1: 0,
    f_num3: 0,
    f_num2: 0,
    f_num4: 0,
    f_num5: 0,
    f_num6: 0,
  }),

  computed: {
    filterPara1() {
			return [ this.fCOMPANY_PK, this.fBIZCENTER_PK, this.fCONSIGNOR, this.fSLIP_DATE_FROM, this.fSLIP_DATE_TO, this.fSLIP_NO, this.fORD_SLIP_NO, this.fSLIP_STATUS ]
		},
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.67;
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
		cellDblClick1(){
			if (this.$refs.grdMaster.getSelectRowsData().length > 0) {
        let row = this.$refs.grdMaster.getSelectRowsData()[0];
        this.$refs.refFormEntry.modelMaster01.PK = row.PK;
        this.$refs.refFormEntry.dialogIsShow = true;
      }
		},
		masterUpdate() {
      if (this.$refs.grdMaster.getSelectRowsData().length > 0) {
        let row = this.$refs.grdMaster.getSelectRowsData()[0];
        this.$refs.refFormEntry.modelMaster01.PK = row.PK;
        this.$refs.refFormEntry.dialogIsShow = true;
      }
    },
    initHeader() {
			// PK, TCO_COMPANY_PK, TCO_BUSPLACE_PK, TCO_BUSPARTNER_PK, TLG_WMS_VENDOR_PK, TLG_WMS_TD_STORE_PK, GMD_INF_DSCH_PK, TCO_COMPANY_NAME, TCO_BUSPLACE_NAME, TCO_BUSPARTNER_NAME, VEN_CD, STORE_ID, SLIP_NO, SLIP_DATE, SLIP_STATUS, ORD_SLIP_NO, SCH_SEQ, CTR_CD, STR_CD, SCH_DY, SCH_TM, FLD_SP, EXEC_KEY, CRT_BY, CRT_DT, MOD_BY, MOD_DT, PROCESS_YN, PROCESS_DATE, PROCESS_STATUS, PROCESS_NOTE
      this.header1 = [ 
      	{ dataField: 'PK', caption: this.$t('PK'), visible: false, }, 
      	{ dataField: 'TCO_COMPANY_PK', caption: this.$t('TCO_COMPANY_PK'), visible: false, }, 
      	{ dataField: 'TCO_BUSPLACE_PK', caption: this.$t('TCO_BUSPLACE_PK'), visible: false, }, 
      	{ dataField: 'TCO_BUSPARTNER_PK', caption: this.$t('TCO_BUSPARTNER_PK'), visible: false, }, 
      	{ dataField: 'TLG_WMS_VENDOR_PK', caption: this.$t('TLG_WMS_VENDOR_PK'), visible: false, }, 
      	{ dataField: 'TLG_WMS_TD_STORE_PK', caption: this.$t('TLG_WMS_TD_STORE_PK'), visible: false, }, 
      	{ dataField: 'GMD_INF_DSCH_PK', caption: this.$t('GMD_INF_DSCH_PK'), visible: false, }, 
				{ dataField: 'TCO_COMPANY_NAME', caption: this.$t('company_name'), allowEditing: false },
				{ dataField: 'TCO_BUSPLACE_NAME', caption: this.$t('busplace_name'), allowEditing: false },
				{ dataField: 'TCO_BUSPARTNER_NAME', caption: this.$t('buspartner_name'), allowEditing: false },
				{ dataField: 'VEN_CD', caption: this.$t('ven_cd'), allowEditing: false },
				{ dataField: 'STORE_ID', caption: this.$t('store_id'), allowEditing: false },
				{ dataField: 'SLIP_NO', caption: this.$t('slip_no'), allowEditing: false },
      	{ dataField: 'SLIP_DATE', caption: this.$t('slip_date'), allowEditing: false, dataType: 'date' },
      	{ dataField: 'SLIP_STATUS', caption: this.$t('slip_status'), allowEditing: false, lookup: { dataSource: this.lstSlipStatus, displayExpr: 'NAME', valueExpr: 'CODE', }, },
				{ dataField: 'ORD_NO_STR_CD', caption: this.$t('ord_no_str_cd'), allowEditing: false },
				{ dataField: 'ORD_SLIP_NO', caption: this.$t('ord_slip_no'), allowEditing: false },			
				{ dataField: 'DELI_REQ_NO', caption: this.$t('deli_req_no'), allowEditing: false },			
				{ dataField: 'SCH_SEQ', caption: this.$t('sch_seq'), allowEditing: false },
				{ dataField: 'CTR_CD', caption: this.$t('ctr_cd'), allowEditing: false },
				{ dataField: 'STR_CD', caption: this.$t('str_cd'), allowEditing: false },
				{ dataField: 'SCH_DY', caption: this.$t('sch_dy'), allowEditing: false },
				{ dataField: 'SCH_TM', caption: this.$t('sch_tm'), allowEditing: false },
				{ dataField: "FLD_SP", caption: this.$t("field seperator"),  allowEditing: false, }, 
				{ dataField: "EXEC_KEY", caption: this.$t("exec_key"),  allowEditing: false,visible: false, }, 
				{ dataField: 'CRT_BY', caption: this.$t('create_by'), allowEditing: false },
				{ dataField: "CRT_DT", caption: this.$t("crt_dt"),  allowEditing: false,visible: false, }, 
				{ dataField: 'MOD_BY', caption: this.$t('mod_by'), allowEditing: false },
				{ dataField: "MOD_DT", caption: this.$t("mod_dt"),  allowEditing: false,visible: false, }, 
				{ dataField: "PROCESS_YN", caption: this.$t("process_yn"),  allowEditing: false,visible: true, dataType: "checkbox", }, 
				{ dataField: "PROCESS_DATE", caption: this.$t("process_date"),  allowEditing: false,visible: true, dataType: "date", }, 
				{ dataField: "PROCESS_STATUS", caption: this.$t("process_status"),  allowEditing: false,visible: true, }, 
				{ dataField: "PROCESS_NOTE", caption: this.$t("process_note"),  allowEditing: false,visible: true, }, 
      ]
    },

    callBackData(obj) {
      if (obj == 1) {
        this.masterSearch();
      }
    },

    async loadCommentCode() {
      this.isProcessing = true;
      let param = [this.user.PK];
      const dso = { type: "list", selpro: "SYS_SEL_LIST_COMPANY", para: param, };
      this.lstCompany = await this._dsoCall(dso, "select", false);
      this.$refs.refFormEntry.lstCompany = [...this.lstCompany];
      let lstCommoncode = await this._getCommonCode2( ["CS0004" ],
        this.user.TCO_COMPANY_PK
      );
      this.lstSlipStatus = lstCommoncode[0];
      this.initHeader()
    },

    async loadBizCenterSearch() {
      this.isProcessing = true;
      let param = [this.fCOMPANY_PK];
      const dso = { type: "grid", selpro: "LG_SEL_WMS_BIZ", para: param, };
      this.lstBiz = await this._dsoCall(dso, "select", false);
      this.isProcessing = false;
    },

    masterAddNew() {
      this.$refs.refFormEntry.lstCompany = this.lstCompany;
      this.$refs.refFormEntry.dialogIsShow = true;
    },
    masterSearch() {
      this.$refs.grdMaster.loadData();
    },
  },
};
</script>
